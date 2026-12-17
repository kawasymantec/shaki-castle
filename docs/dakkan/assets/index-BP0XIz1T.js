(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();const f1="180",B2=0,Su=1,H2=2,Rd=1,Cd=2,yr=3,Nr=0,Zn=1,Tn=2,es=0,Io=1,cc=2,wu=3,Eu=4,V2=5,Rs=100,G2=101,W2=102,X2=103,q2=104,Y2=200,j2=201,$2=202,K2=203,Zl=204,Jl=205,Z2=206,J2=207,Q2=208,t3=209,e3=210,n3=211,i3=212,r3=213,s3=214,Ql=0,tf=1,ef=2,Xo=3,nf=4,rf=5,sf=6,of=7,Pd=0,o3=1,a3=2,ns=0,c3=1,l3=2,f3=3,Dd=4,u3=5,h3=6,d3=7,Tu="attached",p3="detached",Ld=300,qo=301,Yo=302,af=303,cf=304,Uc=306,os=1e3,Ls=1001,lf=1002,gi=1003,m3=1004,i0=1005,Si=1006,nl=1007,Zr=1008,Gi=1009,Ud=1010,Id=1011,Ia=1012,u1=1013,Vs=1014,rr=1015,js=1016,h1=1017,d1=1018,Na=1020,Nd=35902,Fd=35899,zd=1021,Od=1022,wi=1023,Fa=1026,za=1027,p1=1028,m1=1029,kd=1030,g1=1031,_1=1033,X0=33776,q0=33777,Y0=33778,j0=33779,ff=35840,uf=35841,hf=35842,df=35843,pf=36196,mf=37492,gf=37496,_f=37808,xf=37809,vf=37810,Mf=37811,yf=37812,bf=37813,Sf=37814,wf=37815,Ef=37816,Tf=37817,Af=37818,Rf=37819,Cf=37820,Pf=37821,Df=36492,Lf=36494,Uf=36495,If=36283,Nf=36284,Ff=36285,zf=36286,g3=3200,_3=3201,x1=0,x3=1,Rr="",Hn="srgb",jo="srgb-linear",lc="linear",Ie="srgb",eo=7680,Au=519,v3=512,M3=513,y3=514,Bd=515,b3=516,S3=517,w3=518,E3=519,Ru=35044,Cu="300 es",sr=2e3,fc=2001;class ia{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const r=i[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Pu=1234567;const Sa=Math.PI/180,Oa=180/Math.PI;function $s(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]+"-"+zn[t&255]+zn[t>>8&255]+"-"+zn[t>>16&15|64]+zn[t>>24&255]+"-"+zn[e&63|128]+zn[e>>8&255]+"-"+zn[e>>16&255]+zn[e>>24&255]+zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]).toLowerCase()}function me(n,t,e){return Math.max(t,Math.min(e,n))}function v1(n,t){return(n%t+t)%t}function T3(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function A3(n,t,e){return n!==t?(e-n)/(t-n):0}function wa(n,t,e){return(1-e)*n+e*t}function R3(n,t,e,i){return wa(n,t,1-Math.exp(-e*i))}function C3(n,t=1){return t-Math.abs(v1(n,t*2)-t)}function P3(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function D3(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function L3(n,t){return n+Math.floor(Math.random()*(t-n+1))}function U3(n,t){return n+Math.random()*(t-n)}function I3(n){return n*(.5-Math.random())}function N3(n){n!==void 0&&(Pu=n);let t=Pu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function F3(n){return n*Sa}function z3(n){return n*Oa}function O3(n){return(n&n-1)===0&&n!==0}function k3(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function B3(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function H3(n,t,e,i,r){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+i)/2),f=o((t+i)/2),u=s((t-i)/2),h=o((t-i)/2),d=s((i-t)/2),p=o((i-t)/2);switch(r){case"XYX":n.set(a*f,c*u,c*h,a*l);break;case"YZY":n.set(c*h,a*f,c*u,a*l);break;case"ZXZ":n.set(c*u,c*h,a*f,a*l);break;case"XZX":n.set(a*f,c*p,c*d,a*l);break;case"YXY":n.set(c*d,a*f,c*p,a*l);break;case"ZYZ":n.set(c*p,c*d,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function er(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ne(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const En={DEG2RAD:Sa,RAD2DEG:Oa,generateUUID:$s,clamp:me,euclideanModulo:v1,mapLinear:T3,inverseLerp:A3,lerp:wa,damp:R3,pingpong:C3,smoothstep:P3,smootherstep:D3,randInt:L3,randFloat:U3,randFloatSpread:I3,seededRandom:N3,degToRad:F3,radToDeg:z3,isPowerOfTwo:O3,ceilPowerOfTwo:k3,floorPowerOfTwo:B3,setQuaternionFromProperEuler:H3,normalize:Ne,denormalize:er};class Lt{constructor(t=0,e=0){Lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class hs{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let c=i[r+0],l=i[r+1],f=i[r+2],u=i[r+3];const h=s[o+0],d=s[o+1],p=s[o+2],_=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=u;return}if(a===1){t[e+0]=h,t[e+1]=d,t[e+2]=p,t[e+3]=_;return}if(u!==_||c!==h||l!==d||f!==p){let g=1-a;const m=c*h+l*d+f*p+u*_,M=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){const T=Math.sqrt(b),E=Math.atan2(T,m*M);g=Math.sin(g*E)/T,a=Math.sin(a*E)/T}const x=a*M;if(c=c*g+h*x,l=l*g+d*x,f=f*g+p*x,u=u*g+_*x,g===1-a){const T=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=T,l*=T,f*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],f=i[r+3],u=s[o],h=s[o+1],d=s[o+2],p=s[o+3];return t[e]=a*p+f*u+c*d-l*h,t[e+1]=c*p+f*h+l*u-a*d,t[e+2]=l*p+f*d+a*h-c*u,t[e+3]=f*p-a*u-c*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(r/2),u=a(s/2),h=c(i/2),d=c(r/2),p=c(s/2);switch(o){case"XYZ":this._x=h*f*u+l*d*p,this._y=l*d*u-h*f*p,this._z=l*f*p+h*d*u,this._w=l*f*u-h*d*p;break;case"YXZ":this._x=h*f*u+l*d*p,this._y=l*d*u-h*f*p,this._z=l*f*p-h*d*u,this._w=l*f*u+h*d*p;break;case"ZXY":this._x=h*f*u-l*d*p,this._y=l*d*u+h*f*p,this._z=l*f*p+h*d*u,this._w=l*f*u-h*d*p;break;case"ZYX":this._x=h*f*u-l*d*p,this._y=l*d*u+h*f*p,this._z=l*f*p-h*d*u,this._w=l*f*u+h*d*p;break;case"YZX":this._x=h*f*u+l*d*p,this._y=l*d*u+h*f*p,this._z=l*f*p-h*d*u,this._w=l*f*u-h*d*p;break;case"XZY":this._x=h*f*u-l*d*p,this._y=l*d*u-h*f*p,this._z=l*f*p+h*d*u,this._w=l*f*u+h*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],u=e[10],h=i+a+u;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(f-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+f)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=i*f+o*a+r*l-s*c,this._y=r*f+o*c+s*a-i*l,this._z=s*f+o*l+i*c-r*a,this._w=o*f-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,a),u=Math.sin((1-e)*f)/l,h=Math.sin(e*f)/l;return this._w=o*u+this._w*h,this._x=i*u+this._x*h,this._y=r*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,i=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Du.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*i),f=2*(a*e-s*r),u=2*(s*i-o*e);return this.x=e+c*l+o*u-a*f,this.y=i+c*f+a*l-s*u,this.z=r+c*u+s*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return il.copy(this).projectOnVector(t),this.sub(il)}reflect(t){return this.sub(il.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const il=new N,Du=new hs;class pe{constructor(t,e,i,r,s,o,a,c,l){pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l)}set(t,e,i,r,s,o,a,c,l){const f=this.elements;return f[0]=t,f[1]=r,f[2]=a,f[3]=e,f[4]=s,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],u=i[7],h=i[2],d=i[5],p=i[8],_=r[0],g=r[3],m=r[6],M=r[1],b=r[4],x=r[7],T=r[2],E=r[5],R=r[8];return s[0]=o*_+a*M+c*T,s[3]=o*g+a*b+c*E,s[6]=o*m+a*x+c*R,s[1]=l*_+f*M+u*T,s[4]=l*g+f*b+u*E,s[7]=l*m+f*x+u*R,s[2]=h*_+d*M+p*T,s[5]=h*g+d*b+p*E,s[8]=h*m+d*x+p*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-i*s*f+i*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],u=f*o-a*l,h=a*c-f*s,d=l*s-o*c,p=e*u+i*h+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return t[0]=u*_,t[1]=(r*l-f*i)*_,t[2]=(a*i-r*o)*_,t[3]=h*_,t[4]=(f*e-r*c)*_,t[5]=(r*s-a*e)*_,t[6]=d*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(rl.makeScale(t,e)),this}rotate(t){return this.premultiply(rl.makeRotation(-t)),this}translate(t,e){return this.premultiply(rl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const rl=new pe;function Hd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ka(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function V3(){const n=ka("canvas");return n.style.display="block",n}const Lu={};function Ba(n){n in Lu||(Lu[n]=!0,console.warn(n))}function G3(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const Uu=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function W3(){const n={enabled:!0,workingColorSpace:jo,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ie&&(r.r=Pr(r.r),r.g=Pr(r.g),r.b=Pr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(r.r=No(r.r),r.g=No(r.g),r.b=No(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Rr?lc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ba("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ba("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[jo]:{primaries:t,whitePoint:i,transfer:lc,toXYZ:Uu,fromXYZ:Iu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:Uu,fromXYZ:Iu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),n}const Ee=W3();function Pr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function No(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let no;class X3{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{no===void 0&&(no=ka("canvas")),no.width=t.width,no.height=t.height;const r=no.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=no}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ka("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Pr(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Pr(e[i]/255)*255):e[i]=Pr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let q3=0;class M1{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:q3++}),this.uuid=$s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(sl(r[o].image)):s.push(sl(r[o]))}else s=sl(r);i.url=s}return e||(t.images[this.uuid]=i),i}}function sl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?X3.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Y3=0;const ol=new N;class Un extends ia{constructor(t=Un.DEFAULT_IMAGE,e=Un.DEFAULT_MAPPING,i=Ls,r=Ls,s=Si,o=Zr,a=wi,c=Gi,l=Un.DEFAULT_ANISOTROPY,f=Rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y3++}),this.uuid=$s(),this.name="",this.source=new M1(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ol).x}get height(){return this.source.getSize(ol).y}get depth(){return this.source.getSize(ol).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ld)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case os:t.x=t.x-Math.floor(t.x);break;case Ls:t.x=t.x<0?0:1;break;case lf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case os:t.y=t.y-Math.floor(t.y);break;case Ls:t.y=t.y<0?0:1;break;case lf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Ld;Un.DEFAULT_ANISOTROPY=1;class Pe{constructor(t=0,e=0,i=0,r=1){Pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s;const c=t.elements,l=c[0],f=c[4],u=c[8],h=c[1],d=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(f-h)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(l+1)/2,x=(d+1)/2,T=(m+1)/2,E=(f+h)/4,R=(u+_)/4,S=(p+g)/4;return b>x&&b>T?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=E/i,s=R/i):x>T?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=E/r,s=S/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=R/s,r=S/s),this.set(i,r,s,e),this}let M=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(h-f)*(h-f));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(u-_)/M,this.z=(h-f)/M,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class j3 extends ia{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);const r={width:t,height:e,depth:i.depth},s=new Un(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Si,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new M1(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fr extends j3{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Vd extends Un{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=gi,this.minFilter=gi,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class $3 extends Un{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=gi,this.minFilter=gi,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ri{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ci):Ci.fromBufferAttribute(s,o),Ci.applyMatrix4(t.matrixWorld),this.expandByPoint(Ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),r0.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),r0.copy(i.boundingBox)),r0.applyMatrix4(t.matrixWorld),this.union(r0)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ci),Ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fa),s0.subVectors(this.max,fa),io.subVectors(t.a,fa),ro.subVectors(t.b,fa),so.subVectors(t.c,fa),Vr.subVectors(ro,io),Gr.subVectors(so,ro),_s.subVectors(io,so);let e=[0,-Vr.z,Vr.y,0,-Gr.z,Gr.y,0,-_s.z,_s.y,Vr.z,0,-Vr.x,Gr.z,0,-Gr.x,_s.z,0,-_s.x,-Vr.y,Vr.x,0,-Gr.y,Gr.x,0,-_s.y,_s.x,0];return!al(e,io,ro,so,s0)||(e=[1,0,0,0,1,0,0,0,1],!al(e,io,ro,so,s0))?!1:(o0.crossVectors(Vr,Gr),e=[o0.x,o0.y,o0.z],al(e,io,ro,so,s0))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const gr=[new N,new N,new N,new N,new N,new N,new N,new N],Ci=new N,r0=new Ri,io=new N,ro=new N,so=new N,Vr=new N,Gr=new N,_s=new N,fa=new N,s0=new N,o0=new N,xs=new N;function al(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){xs.fromArray(n,s);const a=r.x*Math.abs(xs.x)+r.y*Math.abs(xs.y)+r.z*Math.abs(xs.z),c=t.dot(xs),l=e.dot(xs),f=i.dot(xs);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const K3=new Ri,ua=new N,cl=new N;class ds{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):K3.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ua.subVectors(t,this.center);const e=ua.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(ua,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ua.copy(t.center).add(cl)),this.expandByPoint(ua.copy(t.center).sub(cl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const _r=new N,ll=new N,a0=new N,Wr=new N,fl=new N,c0=new N,ul=new N;class y1{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_r)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=_r.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_r.copy(this.origin).addScaledVector(this.direction,e),_r.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){ll.copy(t).add(e).multiplyScalar(.5),a0.copy(e).sub(t).normalize(),Wr.copy(this.origin).sub(ll);const s=t.distanceTo(e)*.5,o=-this.direction.dot(a0),a=Wr.dot(this.direction),c=-Wr.dot(a0),l=Wr.lengthSq(),f=Math.abs(1-o*o);let u,h,d,p;if(f>0)if(u=o*c-a,h=o*a-c,p=s*f,u>=0)if(h>=-p)if(h<=p){const _=1/f;u*=_,h*=_,d=u*(u+o*h+2*a)+h*(o*u+h+2*c)+l}else h=s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*c)+l;else h=-s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*c)+l;else h<=-p?(u=Math.max(0,-(-o*s+a)),h=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+h*(h+2*c)+l):h<=p?(u=0,h=Math.min(Math.max(-s,-c),s),d=h*(h+2*c)+l):(u=Math.max(0,-(o*s+a)),h=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+h*(h+2*c)+l);else h=o>0?-s:s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ll).addScaledVector(a0,h),d}intersectSphere(t,e){_r.subVectors(t.center,this.origin);const i=_r.dot(this.direction),r=_r.dot(_r)-i*i,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(i=(t.min.x-h.x)*l,r=(t.max.x-h.x)*l):(i=(t.max.x-h.x)*l,r=(t.min.x-h.x)*l),f>=0?(s=(t.min.y-h.y)*f,o=(t.max.y-h.y)*f):(s=(t.max.y-h.y)*f,o=(t.min.y-h.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-h.z)*u,c=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,c=(t.min.z-h.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,_r)!==null}intersectTriangle(t,e,i,r,s){fl.subVectors(e,t),c0.subVectors(i,t),ul.crossVectors(fl,c0);let o=this.direction.dot(ul),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wr.subVectors(this.origin,t);const c=a*this.direction.dot(c0.crossVectors(Wr,c0));if(c<0)return null;const l=a*this.direction.dot(fl.cross(Wr));if(l<0||c+l>o)return null;const f=-a*Wr.dot(ul);return f<0?null:this.at(f/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ae{constructor(t,e,i,r,s,o,a,c,l,f,u,h,d,p,_,g){ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l,f,u,h,d,p,_,g)}set(t,e,i,r,s,o,a,c,l,f,u,h,d,p,_,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=f,m[10]=u,m[14]=h,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ae().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/oo.setFromMatrixColumn(t,0).length(),s=1/oo.setFromMatrixColumn(t,1).length(),o=1/oo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const h=o*f,d=o*u,p=a*f,_=a*u;e[0]=c*f,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=h-_*l,e[9]=-a*c,e[2]=_-h*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){const h=c*f,d=c*u,p=l*f,_=l*u;e[0]=h+_*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*f,e[9]=-a,e[2]=d*a-p,e[6]=_+h*a,e[10]=o*c}else if(t.order==="ZXY"){const h=c*f,d=c*u,p=l*f,_=l*u;e[0]=h-_*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*f,e[9]=_-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const h=o*f,d=o*u,p=a*f,_=a*u;e[0]=c*f,e[4]=p*l-d,e[8]=h*l+_,e[1]=c*u,e[5]=_*l+h,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const h=o*c,d=o*l,p=a*c,_=a*l;e[0]=c*f,e[4]=_-h*u,e[8]=p*u+d,e[1]=u,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=d*u+p,e[10]=h-_*u}else if(t.order==="XZY"){const h=o*c,d=o*l,p=a*c,_=a*l;e[0]=c*f,e[4]=-u,e[8]=l*f,e[1]=h*u+_,e[5]=o*f,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*f,e[10]=_*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Z3,t,J3)}lookAt(t,e,i){const r=this.elements;return li.subVectors(t,e),li.lengthSq()===0&&(li.z=1),li.normalize(),Xr.crossVectors(i,li),Xr.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),Xr.crossVectors(i,li)),Xr.normalize(),l0.crossVectors(li,Xr),r[0]=Xr.x,r[4]=l0.x,r[8]=li.x,r[1]=Xr.y,r[5]=l0.y,r[9]=li.y,r[2]=Xr.z,r[6]=l0.z,r[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],u=i[5],h=i[9],d=i[13],p=i[2],_=i[6],g=i[10],m=i[14],M=i[3],b=i[7],x=i[11],T=i[15],E=r[0],R=r[4],S=r[8],y=r[12],v=r[1],C=r[5],L=r[9],I=r[13],z=r[2],F=r[6],O=r[10],$=r[14],B=r[3],Y=r[7],ot=r[11],lt=r[15];return s[0]=o*E+a*v+c*z+l*B,s[4]=o*R+a*C+c*F+l*Y,s[8]=o*S+a*L+c*O+l*ot,s[12]=o*y+a*I+c*$+l*lt,s[1]=f*E+u*v+h*z+d*B,s[5]=f*R+u*C+h*F+d*Y,s[9]=f*S+u*L+h*O+d*ot,s[13]=f*y+u*I+h*$+d*lt,s[2]=p*E+_*v+g*z+m*B,s[6]=p*R+_*C+g*F+m*Y,s[10]=p*S+_*L+g*O+m*ot,s[14]=p*y+_*I+g*$+m*lt,s[3]=M*E+b*v+x*z+T*B,s[7]=M*R+b*C+x*F+T*Y,s[11]=M*S+b*L+x*O+T*ot,s[15]=M*y+b*I+x*$+T*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],u=t[6],h=t[10],d=t[14],p=t[3],_=t[7],g=t[11],m=t[15];return p*(+s*c*u-r*l*u-s*a*h+i*l*h+r*a*d-i*c*d)+_*(+e*c*d-e*l*h+s*o*h-r*o*d+r*l*f-s*c*f)+g*(+e*l*u-e*a*d-s*o*u+i*o*d+s*a*f-i*l*f)+m*(-r*a*f-e*c*u+e*a*h+r*o*u-i*o*h+i*c*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],u=t[9],h=t[10],d=t[11],p=t[12],_=t[13],g=t[14],m=t[15],M=u*g*l-_*h*l+_*c*d-a*g*d-u*c*m+a*h*m,b=p*h*l-f*g*l-p*c*d+o*g*d+f*c*m-o*h*m,x=f*_*l-p*u*l+p*a*d-o*_*d-f*a*m+o*u*m,T=p*u*c-f*_*c-p*a*h+o*_*h+f*a*g-o*u*g,E=e*M+i*b+r*x+s*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/E;return t[0]=M*R,t[1]=(_*h*s-u*g*s-_*r*d+i*g*d+u*r*m-i*h*m)*R,t[2]=(a*g*s-_*c*s+_*r*l-i*g*l-a*r*m+i*c*m)*R,t[3]=(u*c*s-a*h*s-u*r*l+i*h*l+a*r*d-i*c*d)*R,t[4]=b*R,t[5]=(f*g*s-p*h*s+p*r*d-e*g*d-f*r*m+e*h*m)*R,t[6]=(p*c*s-o*g*s-p*r*l+e*g*l+o*r*m-e*c*m)*R,t[7]=(o*h*s-f*c*s+f*r*l-e*h*l-o*r*d+e*c*d)*R,t[8]=x*R,t[9]=(p*u*s-f*_*s-p*i*d+e*_*d+f*i*m-e*u*m)*R,t[10]=(o*_*s-p*a*s+p*i*l-e*_*l-o*i*m+e*a*m)*R,t[11]=(f*a*s-o*u*s-f*i*l+e*u*l+o*i*d-e*a*d)*R,t[12]=T*R,t[13]=(f*_*r-p*u*r+p*i*h-e*_*h-f*i*g+e*u*g)*R,t[14]=(p*a*r-o*_*r-p*i*c+e*_*c+o*i*g-e*a*g)*R,t[15]=(o*u*r-f*a*r+f*i*c-e*u*c-o*i*h+e*a*h)*R,this}scale(t){const e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,f=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,f*a+i,f*c-r*o,0,l*c-r*a,f*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,f=o+o,u=a+a,h=s*l,d=s*f,p=s*u,_=o*f,g=o*u,m=a*u,M=c*l,b=c*f,x=c*u,T=i.x,E=i.y,R=i.z;return r[0]=(1-(_+m))*T,r[1]=(d+x)*T,r[2]=(p-b)*T,r[3]=0,r[4]=(d-x)*E,r[5]=(1-(h+m))*E,r[6]=(g+M)*E,r[7]=0,r[8]=(p+b)*R,r[9]=(g-M)*R,r[10]=(1-(h+_))*R,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let s=oo.set(r[0],r[1],r[2]).length();const o=oo.set(r[4],r[5],r[6]).length(),a=oo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Pi.copy(this);const l=1/s,f=1/o,u=1/a;return Pi.elements[0]*=l,Pi.elements[1]*=l,Pi.elements[2]*=l,Pi.elements[4]*=f,Pi.elements[5]*=f,Pi.elements[6]*=f,Pi.elements[8]*=u,Pi.elements[9]*=u,Pi.elements[10]*=u,e.setFromRotationMatrix(Pi),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=sr,c=!1){const l=this.elements,f=2*s/(e-t),u=2*s/(i-r),h=(e+t)/(e-t),d=(i+r)/(i-r);let p,_;if(c)p=s/(o-s),_=o*s/(o-s);else if(a===sr)p=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===fc)p=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=sr,c=!1){const l=this.elements,f=2/(e-t),u=2/(i-r),h=-(e+t)/(e-t),d=-(i+r)/(i-r);let p,_;if(c)p=1/(o-s),_=o/(o-s);else if(a===sr)p=-2/(o-s),_=-(o+s)/(o-s);else if(a===fc)p=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const oo=new N,Pi=new ae,Z3=new N(0,0,0),J3=new N(1,1,1),Xr=new N,l0=new N,li=new N,Nu=new ae,Fu=new hs;class Wi{constructor(t=0,e=0,i=0,r=Wi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],f=r[9],u=r[2],h=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fu.setFromEuler(this),this.setFromQuaternion(Fu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wi.DEFAULT_ORDER="XYZ";class Gd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Q3=0;const zu=new N,ao=new hs,xr=new ae,f0=new N,ha=new N,tm=new N,em=new hs,Ou=new N(1,0,0),ku=new N(0,1,0),Bu=new N(0,0,1),Hu={type:"added"},nm={type:"removed"},co={type:"childadded",child:null},hl={type:"childremoved",child:null};class _n extends ia{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Q3++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_n.DEFAULT_UP.clone();const t=new N,e=new Wi,i=new hs,r=new N(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ae},normalMatrix:{value:new pe}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=_n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ao.setFromAxisAngle(t,e),this.quaternion.multiply(ao),this}rotateOnWorldAxis(t,e){return ao.setFromAxisAngle(t,e),this.quaternion.premultiply(ao),this}rotateX(t){return this.rotateOnAxis(Ou,t)}rotateY(t){return this.rotateOnAxis(ku,t)}rotateZ(t){return this.rotateOnAxis(Bu,t)}translateOnAxis(t,e){return zu.copy(t).applyQuaternion(this.quaternion),this.position.add(zu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ou,t)}translateY(t){return this.translateOnAxis(ku,t)}translateZ(t){return this.translateOnAxis(Bu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xr.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?f0.copy(t):f0.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xr.lookAt(ha,f0,this.up):xr.lookAt(f0,ha,this.up),this.quaternion.setFromRotationMatrix(xr),r&&(xr.extractRotation(r.matrixWorld),ao.setFromRotationMatrix(xr),this.quaternion.premultiply(ao.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hu),co.child=t,this.dispatchEvent(co),co.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nm),hl.child=t,this.dispatchEvent(hl),hl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xr.multiply(t.parent.matrixWorld)),t.applyMatrix4(xr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hu),co.child=t,this.dispatchEvent(co),co.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,t,tm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),u=o(t.shapes),h=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}_n.DEFAULT_UP=new N(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Di=new N,vr=new N,dl=new N,Mr=new N,lo=new N,fo=new N,Vu=new N,pl=new N,ml=new N,gl=new N,_l=new Pe,xl=new Pe,vl=new Pe;class Ii{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Di.subVectors(t,e),r.cross(Di);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Di.subVectors(r,e),vr.subVectors(i,e),dl.subVectors(t,e);const o=Di.dot(Di),a=Di.dot(vr),c=Di.dot(dl),l=vr.dot(vr),f=vr.dot(dl),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const h=1/u,d=(l*c-a*f)*h,p=(o*f-a*c)*h;return s.set(1-d-p,p,d)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Mr)===null?!1:Mr.x>=0&&Mr.y>=0&&Mr.x+Mr.y<=1}static getInterpolation(t,e,i,r,s,o,a,c){return this.getBarycoord(t,e,i,r,Mr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Mr.x),c.addScaledVector(o,Mr.y),c.addScaledVector(a,Mr.z),c)}static getInterpolatedAttribute(t,e,i,r,s,o){return _l.setScalar(0),xl.setScalar(0),vl.setScalar(0),_l.fromBufferAttribute(t,e),xl.fromBufferAttribute(t,i),vl.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(_l,s.x),o.addScaledVector(xl,s.y),o.addScaledVector(vl,s.z),o}static isFrontFacing(t,e,i,r){return Di.subVectors(i,e),vr.subVectors(t,e),Di.cross(vr).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),vr.subVectors(this.a,this.b),Di.cross(vr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ii.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ii.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return Ii.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return Ii.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ii.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,s=this.c;let o,a;lo.subVectors(r,i),fo.subVectors(s,i),pl.subVectors(t,i);const c=lo.dot(pl),l=fo.dot(pl);if(c<=0&&l<=0)return e.copy(i);ml.subVectors(t,r);const f=lo.dot(ml),u=fo.dot(ml);if(f>=0&&u<=f)return e.copy(r);const h=c*u-f*l;if(h<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(lo,o);gl.subVectors(t,s);const d=lo.dot(gl),p=fo.dot(gl);if(p>=0&&d<=p)return e.copy(s);const _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(i).addScaledVector(fo,a);const g=f*p-d*u;if(g<=0&&u-f>=0&&d-p>=0)return Vu.subVectors(s,r),a=(u-f)/(u-f+(d-p)),e.copy(r).addScaledVector(Vu,a);const m=1/(g+_+h);return o=_*m,a=h*m,e.copy(i).addScaledVector(lo,o).addScaledVector(fo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qr={h:0,s:0,l:0},u0={h:0,s:0,l:0};function Ml(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class wt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ee.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=Ee.workingColorSpace){if(t=v1(t,1),e=me(e,0,1),i=me(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Ml(o,s,t+1/3),this.g=Ml(o,s,t),this.b=Ml(o,s,t-1/3)}return Ee.colorSpaceToWorking(this,r),this}setStyle(t,e=Hn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Hn){const i=Wd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}copyLinearToSRGB(t){return this.r=No(t.r),this.g=No(t.g),this.b=No(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Hn){return Ee.workingToColorSpace(On.copy(this),t),Math.round(me(On.r*255,0,255))*65536+Math.round(me(On.g*255,0,255))*256+Math.round(me(On.b*255,0,255))}getHexString(t=Hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(On.copy(this),e);const i=On.r,r=On.g,s=On.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(On.copy(this),e),t.r=On.r,t.g=On.g,t.b=On.b,t}getStyle(t=Hn){Ee.workingToColorSpace(On.copy(this),t);const e=On.r,i=On.g,r=On.b;return t!==Hn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(qr),this.setHSL(qr.h+t,qr.s+e,qr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(qr),t.getHSL(u0);const i=wa(qr.h,u0.h,e),r=wa(qr.s,u0.s,e),s=wa(qr.l,u0.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new wt;wt.NAMES=Wd;let im=0;class Ks extends ia{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=Io,this.side=Nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zl,this.blendDst=Jl,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=Xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Au,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Io&&(i.blending=this.blending),this.side!==Nr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Zl&&(i.blendSrc=this.blendSrc),this.blendDst!==Jl&&(i.blendDst=this.blendDst),this.blendEquation!==Rs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Au&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==eo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==eo&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==eo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class as extends Ks{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=Pd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Cr=rm();function rm(){const n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(i[c]=0,i[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,r[c]=24,r[c|256]=24):(i[c]=31744,i[c|256]=64512,r[c]=13,r[c|256]=13)}const s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,f=0;for(;(l&8388608)===0;)l<<=1,f-=8388608;l&=-8388609,f+=947912704,s[c]=l|f}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function fi(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=me(n,-65504,65504),Cr.floatView[0]=n;const t=Cr.uint32View[0],e=t>>23&511;return Cr.baseTable[e]+((t&8388607)>>Cr.shiftTable[e])}function h0(n){const t=n>>10;return Cr.uint32View[0]=Cr.mantissaTable[Cr.offsetTable[t]+(n&1023)]+Cr.exponentTable[t],Cr.floatView[0]}const hn=new N,d0=new Lt;let sm=0;class Wn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ru,this.updateRanges=[],this.gpuType=rr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)d0.fromBufferAttribute(this,e),d0.applyMatrix3(t),this.setXY(e,d0.x,d0.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=er(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ne(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=er(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=er(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=er(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=er(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),r=Ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),r=Ne(r,this.array),s=Ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ru&&(t.usage=this.usage),t}}class b1 extends Wn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Xd extends Wn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class om extends Wn{constructor(t,e,i){super(new Uint16Array(t),e,i),this.isFloat16BufferAttribute=!0}getX(t){let e=h0(this.array[t*this.itemSize]);return this.normalized&&(e=er(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=fi(e),this}getY(t){let e=h0(this.array[t*this.itemSize+1]);return this.normalized&&(e=er(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=fi(e),this}getZ(t){let e=h0(this.array[t*this.itemSize+2]);return this.normalized&&(e=er(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=fi(e),this}getW(t){let e=h0(this.array[t*this.itemSize+3]);return this.normalized&&(e=er(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=fi(e),this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array)),this.array[t+0]=fi(e),this.array[t+1]=fi(i),this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),r=Ne(r,this.array)),this.array[t+0]=fi(e),this.array[t+1]=fi(i),this.array[t+2]=fi(r),this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),r=Ne(r,this.array),s=Ne(s,this.array)),this.array[t+0]=fi(e),this.array[t+1]=fi(i),this.array[t+2]=fi(r),this.array[t+3]=fi(s),this}}class ye extends Wn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let am=0;const yi=new ae,yl=new _n,uo=new N,ui=new Ri,da=new Ri,yn=new N;class un extends ia{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hd(t)?Xd:b1)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new pe().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,e,i){return yi.makeTranslation(t,e,i),this.applyMatrix4(yi),this}scale(t,e,i){return yi.makeScale(t,e,i),this.applyMatrix4(yi),this}lookAt(t){return yl.lookAt(t),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ye(i,3))}else{const i=Math.min(t.length,e.count);for(let r=0;r<i;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const s=e[i];ui.setFromBufferAttribute(s),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const i=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];da.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(ui.min,da.min),ui.expandByPoint(yn),yn.addVectors(ui.max,da.max),ui.expandByPoint(yn)):(ui.expandByPoint(da.min),ui.expandByPoint(da.max))}ui.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)yn.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(yn));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)yn.fromBufferAttribute(a,l),c&&(uo.fromBufferAttribute(t,l),yn.add(uo)),r=Math.max(r,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<i.count;S++)a[S]=new N,c[S]=new N;const l=new N,f=new N,u=new N,h=new Lt,d=new Lt,p=new Lt,_=new N,g=new N;function m(S,y,v){l.fromBufferAttribute(i,S),f.fromBufferAttribute(i,y),u.fromBufferAttribute(i,v),h.fromBufferAttribute(s,S),d.fromBufferAttribute(s,y),p.fromBufferAttribute(s,v),f.sub(l),u.sub(l),d.sub(h),p.sub(h);const C=1/(d.x*p.y-p.x*d.y);isFinite(C)&&(_.copy(f).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(f,-p.x).multiplyScalar(C),a[S].add(_),a[y].add(_),a[v].add(_),c[S].add(g),c[y].add(g),c[v].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let S=0,y=M.length;S<y;++S){const v=M[S],C=v.start,L=v.count;for(let I=C,z=C+L;I<z;I+=3)m(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const b=new N,x=new N,T=new N,E=new N;function R(S){T.fromBufferAttribute(r,S),E.copy(T);const y=a[S];b.copy(y),b.sub(T.multiplyScalar(T.dot(y))).normalize(),x.crossVectors(E,y);const C=x.dot(c[S])<0?-1:1;o.setXYZW(S,b.x,b.y,b.z,C)}for(let S=0,y=M.length;S<y;++S){const v=M[S],C=v.start,L=v.count;for(let I=C,z=C+L;I<z;I+=3)R(t.getX(I+0)),R(t.getX(I+1)),R(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Wn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const r=new N,s=new N,o=new N,a=new N,c=new N,l=new N,f=new N,u=new N;if(t)for(let h=0,d=t.count;h<d;h+=3){const p=t.getX(h+0),_=t.getX(h+1),g=t.getX(h+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),a.add(f),c.add(f),l.add(f),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)r.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(a,c){const l=a.array,f=a.itemSize,u=a.normalized,h=new l.constructor(c.length*f);let d=0,p=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*f;for(let m=0;m<f;m++)h[p++]=l[d++]}return new Wn(h,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new un,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,i);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let f=0,u=l.length;f<u;f++){const h=l[f],d=t(h,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let u=0,h=l.length;u<h;u++){const d=l[u];f.push(d.toJSON(t.data))}f.length>0&&(r[c]=f,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const r=t.attributes;for(const l in r){const f=r[l];this.setAttribute(l,f.clone(e))}const s=t.morphAttributes;for(const l in s){const f=[],u=s[l];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,f=o.length;l<f;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gu=new ae,vs=new y1,p0=new ds,Wu=new N,m0=new N,g0=new N,_0=new N,bl=new N,x0=new N,Xu=new N,v0=new N;class Ke extends _n{constructor(t=new un,e=new as){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){x0.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const f=a[c],u=s[c];f!==0&&(bl.fromBufferAttribute(u,t),o?x0.addScaledVector(bl,f):x0.addScaledVector(bl.sub(e),f))}e.add(x0)}return e}raycast(t,e){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),p0.copy(i.boundingSphere),p0.applyMatrix4(s),vs.copy(t.ray).recast(t.near),!(p0.containsPoint(vs.origin)===!1&&(vs.intersectSphere(p0,Wu)===null||vs.origin.distanceToSquared(Wu)>(t.far-t.near)**2))&&(Gu.copy(s).invert(),vs.copy(t.ray).applyMatrix4(Gu),!(i.boundingBox!==null&&vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){const g=h[p],m=o[g.materialIndex],M=Math.max(g.start,d.start),b=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=M,T=b;x<T;x+=3){const E=a.getX(x),R=a.getX(x+1),S=a.getX(x+2);r=M0(this,m,t,i,l,f,u,E,R,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{const p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const M=a.getX(g),b=a.getX(g+1),x=a.getX(g+2);r=M0(this,o,t,i,l,f,u,M,b,x),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){const g=h[p],m=o[g.materialIndex],M=Math.max(g.start,d.start),b=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let x=M,T=b;x<T;x+=3){const E=x,R=x+1,S=x+2;r=M0(this,m,t,i,l,f,u,E,R,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{const p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const M=g,b=g+1,x=g+2;r=M0(this,o,t,i,l,f,u,M,b,x),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}}}function cm(n,t,e,i,r,s,o,a){let c;if(t.side===Zn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,t.side===Nr,a),c===null)return null;v0.copy(a),v0.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(v0);return l<e.near||l>e.far?null:{distance:l,point:v0.clone(),object:n}}function M0(n,t,e,i,r,s,o,a,c,l){n.getVertexPosition(a,m0),n.getVertexPosition(c,g0),n.getVertexPosition(l,_0);const f=cm(n,t,e,i,m0,g0,_0,Xu);if(f){const u=new N;Ii.getBarycoord(Xu,m0,g0,_0,u),r&&(f.uv=Ii.getInterpolatedAttribute(r,a,c,l,u,new Lt)),s&&(f.uv1=Ii.getInterpolatedAttribute(s,a,c,l,u,new Lt)),o&&(f.normal=Ii.getInterpolatedAttribute(o,a,c,l,u,new N),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new N,materialIndex:0};Ii.getNormal(m0,g0,_0,h.normal),f.face=h,f.barycoord=u}return f}class pr extends un{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],f=[],u=[];let h=0,d=0;p("z","y","x",-1,-1,i,e,t,o,s,0),p("z","y","x",1,-1,i,e,-t,o,s,1),p("x","z","y",1,1,t,i,e,r,o,2),p("x","z","y",1,-1,t,i,-e,r,o,3),p("x","y","z",1,-1,t,e,i,r,s,4),p("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(f,3)),this.setAttribute("uv",new ye(u,2));function p(_,g,m,M,b,x,T,E,R,S,y){const v=x/R,C=T/S,L=x/2,I=T/2,z=E/2,F=R+1,O=S+1;let $=0,B=0;const Y=new N;for(let ot=0;ot<O;ot++){const lt=ot*C-I;for(let Pt=0;Pt<F;Pt++){const Ot=Pt*v-L;Y[_]=Ot*M,Y[g]=lt*b,Y[m]=z,l.push(Y.x,Y.y,Y.z),Y[_]=0,Y[g]=0,Y[m]=E>0?1:-1,f.push(Y.x,Y.y,Y.z),u.push(Pt/R),u.push(1-ot/S),$+=1}}for(let ot=0;ot<S;ot++)for(let lt=0;lt<R;lt++){const Pt=h+lt+F*ot,Ot=h+lt+F*(ot+1),K=h+(lt+1)+F*(ot+1),et=h+(lt+1)+F*ot;c.push(Pt,Ot,et),c.push(Ot,K,et),B+=6}a.addGroup(d,B,y),d+=B,h+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function $o(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function qn(n){const t={};for(let e=0;e<n.length;e++){const i=$o(n[e]);for(const r in i)t[r]=i[r]}return t}function lm(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function qd(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}const Yd={clone:$o,merge:qn};var fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Jn extends Ks{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fm,this.fragmentShader=um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$o(t.uniforms),this.uniformsGroups=lm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class jd extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=sr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Yr=new N,qu=new Lt,Yu=new Lt;class pi extends jd{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yr.x,Yr.y).multiplyScalar(-t/Yr.z),Yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yr.x,Yr.y).multiplyScalar(-t/Yr.z)}getViewSize(t,e){return this.getViewBounds(t,qu,Yu),e.subVectors(Yu,qu)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Sa*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ho=-90,po=1;class hm extends _n{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new pi(ho,po,t,e);r.layers=this.layers,this.add(r);const s=new pi(ho,po,t,e);s.layers=this.layers,this.add(s);const o=new pi(ho,po,t,e);o.layers=this.layers,this.add(o);const a=new pi(ho,po,t,e);a.layers=this.layers,this.add(a);const c=new pi(ho,po,t,e);c.layers=this.layers,this.add(c);const l=new pi(ho,po,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===sr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===fc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,r),t.render(e,f),t.setRenderTarget(u,h,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class $d extends Un{constructor(t=[],e=qo,i,r,s,o,a,c,l,f){super(t,e,i,r,s,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class dm extends Fr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new $d(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pr(5,5,5),s=new Jn({name:"CubemapFromEquirect",uniforms:$o(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zn,blending:es});s.uniforms.tEquirect.value=e;const o=new Ke(r,s),a=e.minFilter;return e.minFilter===Zr&&(e.minFilter=Si),new hm(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}}class Gn extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pm={type:"move"};class Sl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,i),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pm)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Gn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class S1{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new wt(t),this.density=e}clone(){return new S1(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Kd extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ju=new N,$u=new Pe,Ku=new Pe,mm=new N,Zu=new ae,y0=new N,wl=new ds,Ju=new ae,El=new y1;class gm extends Ke{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tu,this.bindMatrix=new ae,this.bindMatrixInverse=new ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ri),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,y0),this.boundingBox.expandByPoint(y0)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ds),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,y0),this.boundingSphere.expandByPoint(y0)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wl.copy(this.boundingSphere),wl.applyMatrix4(r),t.ray.intersectsSphere(wl)!==!1&&(Ju.copy(r).invert(),El.copy(t.ray).applyMatrix4(Ju),!(this.boundingBox!==null&&El.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,El)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Pe,e=this.geometry.attributes.skinWeight;for(let i=0,r=e.count;i<r;i++){t.fromBufferAttribute(e,i);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Tu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===p3?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,r=this.geometry;$u.fromBufferAttribute(r.attributes.skinIndex,t),Ku.fromBufferAttribute(r.attributes.skinWeight,t),ju.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=Ku.getComponent(s);if(o!==0){const a=$u.getComponent(s);Zu.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(mm.copy(ju).applyMatrix4(Zu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Zd extends _n{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ic extends Un{constructor(t=null,e=1,i=1,r,s,o,a,c,l=gi,f=gi,u,h){super(null,o,a,c,l,f,r,s,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Qu=new ae,_m=new ae;class w1{constructor(t=[],e=[]){this.uuid=$s(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new ae)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new ae;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:_m;Qu.multiplyMatrices(a,e[s]),Qu.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new w1(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new Ic(e,t,t,wi,rr);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const r=this.bones[e];if(r.name===t)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,r=t.bones.length;i<r;i++){const s=t.bones[i];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Zd),this.bones.push(o),this.boneInverses.push(new ae().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let r=0,s=e.length;r<s;r++){const o=e[r];t.bones.push(o.uuid);const a=i[r];t.boneInverses.push(a.toArray())}return t}}class th extends Wn{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Tl=new N,xm=new N,vm=new pe;class jr{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=Tl.subVectors(i,e).cross(xm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Tl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||vm.getNormalMatrix(t),r=this.coplanarPoint(Tl).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ms=new ds,Mm=new Lt(.5,.5),b0=new N;class ra{constructor(t=new jr,e=new jr,i=new jr,r=new jr,s=new jr,o=new jr){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=sr,i=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],f=s[4],u=s[5],h=s[6],d=s[7],p=s[8],_=s[9],g=s[10],m=s[11],M=s[12],b=s[13],x=s[14],T=s[15];if(r[0].setComponents(l-o,d-f,m-p,T-M).normalize(),r[1].setComponents(l+o,d+f,m+p,T+M).normalize(),r[2].setComponents(l+a,d+u,m+_,T+b).normalize(),r[3].setComponents(l-a,d-u,m-_,T-b).normalize(),i)r[4].setComponents(c,h,g,x).normalize(),r[5].setComponents(l-c,d-h,m-g,T-x).normalize();else if(r[4].setComponents(l-c,d-h,m-g,T-x).normalize(),e===sr)r[5].setComponents(l+c,d+h,m+g,T+x).normalize();else if(e===fc)r[5].setComponents(c,h,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(t){Ms.center.set(0,0,0);const e=Mm.distanceTo(t.center);return Ms.radius=.7071067811865476+e,Ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(b0.x=r.normal.x>0?t.max.x:t.min.x,b0.y=r.normal.y>0?t.max.y:t.min.y,b0.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(b0)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ym extends Ks{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const eh=new ae,Of=new y1,S0=new ds,w0=new N;class bm extends _n{constructor(t=new un,e=new ym){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),S0.copy(i.boundingSphere),S0.applyMatrix4(r),S0.radius+=s,t.ray.intersectsSphere(S0)===!1)return;eh.copy(r).invert(),Of.copy(t.ray).applyMatrix4(eh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){const h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=h,_=d;p<_;p++){const g=l.getX(p);w0.fromBufferAttribute(u,g),nh(w0,g,c,r,t,e,this)}}else{const h=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=h,_=d;p<_;p++)w0.fromBufferAttribute(u,p),nh(w0,p,c,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function nh(n,t,e,i,r,s,o){const a=Of.distanceSqToPoint(n);if(a<e){const c=new N;Of.closestPointToPoint(n,c),c.applyMatrix4(i);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class E1 extends Un{constructor(t,e,i,r,s,o,a,c,l){super(t,e,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class T1 extends Un{constructor(t,e,i=Vs,r,s,o,a=gi,c=gi,l,f=Fa,u=1){if(f!==Fa&&f!==za)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:u};super(h,r,s,o,a,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new M1(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Jd extends Un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class A1 extends un{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);const s=[],o=[],a=[],c=[],l=new N,f=new Lt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){const d=i+u/e*r;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[h]/t+1)/2,f.y=(o[h+1]/t+1)/2,c.push(f.x,f.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(a,3)),this.setAttribute("uv",new ye(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new A1(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class hr extends un{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const f=[],u=[],h=[],d=[];let p=0;const _=[],g=i/2;let m=0;M(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(d,2));function M(){const x=new N,T=new N;let E=0;const R=(e-t)/i;for(let S=0;S<=s;S++){const y=[],v=S/s,C=v*(e-t)+t;for(let L=0;L<=r;L++){const I=L/r,z=I*c+a,F=Math.sin(z),O=Math.cos(z);T.x=C*F,T.y=-v*i+g,T.z=C*O,u.push(T.x,T.y,T.z),x.set(F,R,O).normalize(),h.push(x.x,x.y,x.z),d.push(I,1-v),y.push(p++)}_.push(y)}for(let S=0;S<r;S++)for(let y=0;y<s;y++){const v=_[y][S],C=_[y+1][S],L=_[y+1][S+1],I=_[y][S+1];(t>0||y!==0)&&(f.push(v,C,I),E+=3),(e>0||y!==s-1)&&(f.push(C,L,I),E+=3)}l.addGroup(m,E,0),m+=E}function b(x){const T=p,E=new Lt,R=new N;let S=0;const y=x===!0?t:e,v=x===!0?1:-1;for(let L=1;L<=r;L++)u.push(0,g*v,0),h.push(0,v,0),d.push(.5,.5),p++;const C=p;for(let L=0;L<=r;L++){const z=L/r*c+a,F=Math.cos(z),O=Math.sin(z);R.x=y*O,R.y=g*v,R.z=y*F,u.push(R.x,R.y,R.z),h.push(0,v,0),E.x=F*.5+.5,E.y=O*.5*v+.5,d.push(E.x,E.y),p++}for(let L=0;L<r;L++){const I=T+L,z=C+L;x===!0?f.push(z,z+1,I):f.push(z+1,z,I),S+=3}l.addGroup(m,S,x===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class kr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let r=0;const s=i.length;let o;e?o=e:o=t*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);const f=i[r],h=i[r+1]-f,d=(o-f)/h;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new Lt:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new N,r=[],s=[],o=[],a=new N,c=new ae;for(let d=0;d<=t;d++){const p=d/t;r[d]=this.getTangentAt(p,new N)}s[0]=new N,o[0]=new N;let l=Number.MAX_VALUE;const f=Math.abs(r[0].x),u=Math.abs(r[0].y),h=Math.abs(r[0].z);f<=l&&(l=f,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),h<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(me(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(me(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(c.makeRotationAxis(r[p],d*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Qd extends kr{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Lt){const i=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*f-d*u+this.aX,l=h*u+d*f+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Sm extends Qd{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function R1(){let n=0,t=0,e=0,i=0;function r(s,o,a,c){n=s,t=a,e=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,f,u){let h=(o-s)/l-(a-s)/(l+f)+(a-o)/f,d=(a-o)/f-(c-o)/(f+u)+(c-a)/u;h*=f,d*=f,r(o,a,h,d)},calc:function(s){const o=s*s,a=o*s;return n+t*s+e*o+i*a}}}const E0=new N,Al=new R1,Rl=new R1,Cl=new R1;class C1 extends kr{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new N){const i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,f;this.closed||a>0?l=r[(a-1)%s]:(E0.subVectors(r[0],r[1]).add(r[0]),l=E0);const u=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?f=r[(a+2)%s]:(E0.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=E0),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Al.initNonuniformCatmullRom(l.x,u.x,h.x,f.x,p,_,g),Rl.initNonuniformCatmullRom(l.y,u.y,h.y,f.y,p,_,g),Cl.initNonuniformCatmullRom(l.z,u.z,h.z,f.z,p,_,g)}else this.curveType==="catmullrom"&&(Al.initCatmullRom(l.x,u.x,h.x,f.x,this.tension),Rl.initCatmullRom(l.y,u.y,h.y,f.y,this.tension),Cl.initCatmullRom(l.z,u.z,h.z,f.z,this.tension));return i.set(Al.calc(c),Rl.calc(c),Cl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new N().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ih(n,t,e,i,r){const s=(i-t)*.5,o=(r-e)*.5,a=n*n,c=n*a;return(2*e-2*i+s+o)*c+(-3*e+3*i-2*s-o)*a+s*n+e}function wm(n,t){const e=1-n;return e*e*t}function Em(n,t){return 2*(1-n)*n*t}function Tm(n,t){return n*n*t}function Ea(n,t,e,i){return wm(n,t)+Em(n,e)+Tm(n,i)}function Am(n,t){const e=1-n;return e*e*e*t}function Rm(n,t){const e=1-n;return 3*e*e*n*t}function Cm(n,t){return 3*(1-n)*n*n*t}function Pm(n,t){return n*n*n*t}function Ta(n,t,e,i,r){return Am(n,t)+Rm(n,e)+Cm(n,i)+Pm(n,r)}class Dm extends kr{constructor(t=new Lt,e=new Lt,i=new Lt,r=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new Lt){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ta(t,r.x,s.x,o.x,a.x),Ta(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Lm extends kr{constructor(t=new N,e=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new N){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ta(t,r.x,s.x,o.x,a.x),Ta(t,r.y,s.y,o.y,a.y),Ta(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Um extends kr{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Im extends kr{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nm extends kr{constructor(t=new Lt,e=new Lt,i=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Lt){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Ea(t,r.x,s.x,o.x),Ea(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tp extends kr{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Ea(t,r.x,s.x,o.x),Ea(t,r.y,s.y,o.y),Ea(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fm extends kr{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){const i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],f=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(ih(a,c.x,l.x,f.x,u.x),ih(a,c.y,l.y,f.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new Lt().fromArray(r))}return this}}var zm=Object.freeze({__proto__:null,ArcCurve:Sm,CatmullRomCurve3:C1,CubicBezierCurve:Dm,CubicBezierCurve3:Lm,EllipseCurve:Qd,LineCurve:Um,LineCurve3:Im,QuadraticBezierCurve:Nm,QuadraticBezierCurve3:tp,SplineCurve:Fm});class uc extends un{constructor(t=[new Lt(0,-.5),new Lt(.5,0),new Lt(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=me(r,0,Math.PI*2);const s=[],o=[],a=[],c=[],l=[],f=1/e,u=new N,h=new Lt,d=new N,p=new N,_=new N;let g=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,d.x=m*1,d.y=-g,d.z=m*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(p)}for(let M=0;M<=e;M++){const b=i+M*f*r,x=Math.sin(b),T=Math.cos(b);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*x,u.y=t[E].y,u.z=t[E].x*T,o.push(u.x,u.y,u.z),h.x=M/e,h.y=E/(t.length-1),a.push(h.x,h.y);const R=c[3*E+0]*x,S=c[3*E+1],y=c[3*E+0]*T;l.push(R,S,y)}}for(let M=0;M<e;M++)for(let b=0;b<t.length-1;b++){const x=b+M*t.length,T=x,E=x+t.length,R=x+t.length+1,S=x+1;s.push(T,E,S),s.push(R,S,E)}this.setIndex(s),this.setAttribute("position",new ye(o,3)),this.setAttribute("uv",new ye(a,2)),this.setAttribute("normal",new ye(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new uc(t.points,t.segments,t.phiStart,t.phiLength)}}class _i extends un{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(r),l=a+1,f=c+1,u=t/a,h=e/c,d=[],p=[],_=[],g=[];for(let m=0;m<f;m++){const M=m*h-o;for(let b=0;b<l;b++){const x=b*u-s;p.push(x,-M,0),_.push(0,0,1),g.push(b/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){const b=M+l*m,x=M+l*(m+1),T=M+1+l*(m+1),E=M+1+l*m;d.push(b,x,E),d.push(x,T,E)}this.setIndex(d),this.setAttribute("position",new ye(p,3)),this.setAttribute("normal",new ye(_,3)),this.setAttribute("uv",new ye(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _i(t.width,t.height,t.widthSegments,t.heightSegments)}}class Za extends un{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const f=[],u=new N,h=new N,d=[],p=[],_=[],g=[];for(let m=0;m<=i;m++){const M=[],b=m/i;let x=0;m===0&&o===0?x=.5/e:m===i&&c===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const E=T/e;u.x=-t*Math.cos(r+E*s)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(r+E*s)*Math.sin(o+b*a),p.push(u.x,u.y,u.z),h.copy(u).normalize(),_.push(h.x,h.y,h.z),g.push(E+x,1-b),M.push(l++)}f.push(M)}for(let m=0;m<i;m++)for(let M=0;M<e;M++){const b=f[m][M+1],x=f[m][M],T=f[m+1][M],E=f[m+1][M+1];(m!==0||o>0)&&d.push(b,x,E),(m!==i-1||c<Math.PI)&&d.push(x,T,E)}this.setIndex(d),this.setAttribute("position",new ye(p,3)),this.setAttribute("normal",new ye(_,3)),this.setAttribute("uv",new ye(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Za(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class hc extends un{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],c=[],l=[],f=new N,u=new N,h=new N;for(let d=0;d<=i;d++)for(let p=0;p<=r;p++){const _=p/r*s,g=d/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),h.subVectors(u,f).normalize(),c.push(h.x,h.y,h.z),l.push(p/r),l.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=r;p++){const _=(r+1)*d+p-1,g=(r+1)*(d-1)+p-1,m=(r+1)*(d-1)+p,M=(r+1)*d+p;o.push(_,g,M),o.push(g,m,M)}this.setIndex(o),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Nc extends un{constructor(t=new tp(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new N,c=new N,l=new Lt;let f=new N;const u=[],h=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(d,2));function _(){for(let b=0;b<e;b++)g(b);g(s===!1?e:0),M(),m()}function g(b){f=t.getPointAt(b/e,f);const x=o.normals[b],T=o.binormals[b];for(let E=0;E<=r;E++){const R=E/r*Math.PI*2,S=Math.sin(R),y=-Math.cos(R);c.x=y*x.x+S*T.x,c.y=y*x.y+S*T.y,c.z=y*x.z+S*T.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=f.x+i*c.x,a.y=f.y+i*c.y,a.z=f.z+i*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=e;b++)for(let x=1;x<=r;x++){const T=(r+1)*(b-1)+(x-1),E=(r+1)*b+(x-1),R=(r+1)*b+x,S=(r+1)*(b-1)+x;p.push(T,E,S),p.push(E,R,S)}}function M(){for(let b=0;b<=e;b++)for(let x=0;x<=r;x++)l.x=b/e,l.y=x/r,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Nc(new zm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class dc extends Ks{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=x1,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Om extends Ks{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=g3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class km extends Ks{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Bm extends Ks{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new wt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=x1,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Pl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Hm{constructor(t,e,i){const r=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){a++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){const u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=l.length;u<h;u+=2){const d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Vm=new Hm;class P1{constructor(t){this.manager=t!==void 0?t:Vm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}P1.DEFAULT_MATERIAL_NAME="__DEFAULT";const mo=new WeakMap;class Gm extends P1{constructor(t){super(t)}load(t,e,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Pl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let u=mo.get(o);u===void 0&&(u=[],mo.set(o,u)),u.push({onLoad:e,onError:r})}return o}const a=ka("img");function c(){f(),e&&e(this);const u=mo.get(this)||[];for(let h=0;h<u.length;h++){const d=u[h];d.onLoad&&d.onLoad(this)}mo.delete(this),s.manager.itemEnd(t)}function l(u){f(),r&&r(u),Pl.remove(`image:${t}`);const h=mo.get(this)||[];for(let d=0;d<h.length;d++){const p=h[d];p.onError&&p.onError(u)}mo.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Pl.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}}class Wm extends P1{constructor(t){super(t)}load(t,e,i,r){const s=new Un,o=new Gm(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},i,r),s}}class ep extends _n{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Xm extends ep{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Dl=new ae,rh=new N,sh=new N;class qm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.mapType=Gi,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ra,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;rh.setFromMatrixPosition(t.matrixWorld),e.position.copy(rh),sh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sh),e.updateMatrixWorld(),Dl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Dl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class D1 extends jd{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ym extends qm{constructor(){super(new D1(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jm extends ep{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new Ym}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class $m extends un{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Km extends pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function oh(n,t,e,i){const r=Zm(i);switch(e){case zd:return n*t;case p1:return n*t/r.components*r.byteLength;case m1:return n*t/r.components*r.byteLength;case kd:return n*t*2/r.components*r.byteLength;case g1:return n*t*2/r.components*r.byteLength;case Od:return n*t*3/r.components*r.byteLength;case wi:return n*t*4/r.components*r.byteLength;case _1:return n*t*4/r.components*r.byteLength;case X0:case q0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Y0:case j0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uf:case df:return Math.max(n,16)*Math.max(t,8)/4;case ff:case hf:return Math.max(n,8)*Math.max(t,8)/2;case pf:case mf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case gf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _f:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xf:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case vf:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Mf:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case yf:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case bf:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Sf:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case wf:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ef:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Tf:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Af:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Rf:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Cf:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Pf:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Df:case Lf:case Uf:return Math.ceil(n/4)*Math.ceil(t/4)*16;case If:case Nf:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ff:case zf:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zm(n){switch(n){case Gi:case Ud:return{byteLength:1,components:1};case Ia:case Id:case js:return{byteLength:2,components:1};case h1:case d1:return{byteLength:2,components:4};case Vs:case u1:case rr:return{byteLength:4,components:1};case Nd:case Fd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:f1}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=f1);function np(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Jm(n){const t=new WeakMap;function e(a,c){const l=a.array,f=a.usage,u=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,f),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const f=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,f);else{u.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<u.length;d++){const p=u[h],_=u[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++h,u[h]=_)}u.length=h+1;for(let d=0,p=u.length;d<p;d++){const _=u[d];n.bufferSubData(l,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t4=`#ifdef USE_ALPHAHASH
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
#endif`,e4=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n4=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i4=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r4=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s4=`#ifdef USE_AOMAP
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
#endif`,o4=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a4=`#ifdef USE_BATCHING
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
#endif`,c4=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,l4=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f4=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u4=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h4=`#ifdef USE_IRIDESCENCE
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
#endif`,d4=`#ifdef USE_BUMPMAP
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
#endif`,p4=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m4=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g4=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_4=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x4=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,v4=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,M4=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,y4=`#if defined( USE_COLOR_ALPHA )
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
#endif`,b4=`#define PI 3.141592653589793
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
} // validated`,S4=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,w4=`vec3 transformedNormal = objectNormal;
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
#endif`,E4=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T4=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A4=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R4=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C4="gl_FragColor = linearToOutputTexel( gl_FragColor );",P4=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D4=`#ifdef USE_ENVMAP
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
#endif`,L4=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,U4=`#ifdef USE_ENVMAP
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
#endif`,I4=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N4=`#ifdef USE_ENVMAP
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
#endif`,F4=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z4=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O4=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k4=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B4=`#ifdef USE_GRADIENTMAP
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
}`,H4=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V4=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G4=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W4=`uniform bool receiveShadow;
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
#endif`,X4=`#ifdef USE_ENVMAP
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
#endif`,q4=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y4=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j4=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$4=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,K4=`PhysicalMaterial material;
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
#endif`,Z4=`struct PhysicalMaterial {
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
}`,J4=`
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
#endif`,Q4=`#if defined( RE_IndirectDiffuse )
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cg=`#if defined( USE_POINTS_UV )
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
#endif`,lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`#ifdef USE_MORPHTARGETS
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
#endif`,mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yg=`#ifdef USE_NORMALMAP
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
#endif`,bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Eg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zg=`float getShadowMask() {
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
}`,Og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hg=`#ifdef USE_SKINNING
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
#endif`,Vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qg=`uniform sampler2D t2D;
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
}`,t5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e5=`#ifdef ENVMAP_TYPE_CUBE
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
}`,n5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i5=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r5=`#include <common>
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
}`,s5=`#if DEPTH_PACKING == 3200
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
}`,o5=`#define DISTANCE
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
}`,a5=`#define DISTANCE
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
}`,c5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l5=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f5=`uniform float scale;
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
}`,u5=`uniform vec3 diffuse;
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
}`,h5=`#include <common>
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
}`,d5=`uniform vec3 diffuse;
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
}`,p5=`#define LAMBERT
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
}`,m5=`#define LAMBERT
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
}`,g5=`#define MATCAP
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
}`,_5=`#define MATCAP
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
}`,x5=`#define NORMAL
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
}`,v5=`#define NORMAL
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
}`,M5=`#define PHONG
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
}`,y5=`#define PHONG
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
}`,b5=`#define STANDARD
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
}`,S5=`#define STANDARD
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
}`,w5=`#define TOON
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
}`,E5=`#define TOON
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
}`,T5=`uniform float size;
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
}`,A5=`uniform vec3 diffuse;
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
}`,R5=`#include <common>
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
}`,C5=`uniform vec3 color;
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
}`,P5=`uniform float rotation;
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
}`,D5=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:Qm,alphahash_pars_fragment:t4,alphamap_fragment:e4,alphamap_pars_fragment:n4,alphatest_fragment:i4,alphatest_pars_fragment:r4,aomap_fragment:s4,aomap_pars_fragment:o4,batching_pars_vertex:a4,batching_vertex:c4,begin_vertex:l4,beginnormal_vertex:f4,bsdfs:u4,iridescence_fragment:h4,bumpmap_pars_fragment:d4,clipping_planes_fragment:p4,clipping_planes_pars_fragment:m4,clipping_planes_pars_vertex:g4,clipping_planes_vertex:_4,color_fragment:x4,color_pars_fragment:v4,color_pars_vertex:M4,color_vertex:y4,common:b4,cube_uv_reflection_fragment:S4,defaultnormal_vertex:w4,displacementmap_pars_vertex:E4,displacementmap_vertex:T4,emissivemap_fragment:A4,emissivemap_pars_fragment:R4,colorspace_fragment:C4,colorspace_pars_fragment:P4,envmap_fragment:D4,envmap_common_pars_fragment:L4,envmap_pars_fragment:U4,envmap_pars_vertex:I4,envmap_physical_pars_fragment:X4,envmap_vertex:N4,fog_vertex:F4,fog_pars_vertex:z4,fog_fragment:O4,fog_pars_fragment:k4,gradientmap_pars_fragment:B4,lightmap_pars_fragment:H4,lights_lambert_fragment:V4,lights_lambert_pars_fragment:G4,lights_pars_begin:W4,lights_toon_fragment:q4,lights_toon_pars_fragment:Y4,lights_phong_fragment:j4,lights_phong_pars_fragment:$4,lights_physical_fragment:K4,lights_physical_pars_fragment:Z4,lights_fragment_begin:J4,lights_fragment_maps:Q4,lights_fragment_end:tg,logdepthbuf_fragment:eg,logdepthbuf_pars_fragment:ng,logdepthbuf_pars_vertex:ig,logdepthbuf_vertex:rg,map_fragment:sg,map_pars_fragment:og,map_particle_fragment:ag,map_particle_pars_fragment:cg,metalnessmap_fragment:lg,metalnessmap_pars_fragment:fg,morphinstance_vertex:ug,morphcolor_vertex:hg,morphnormal_vertex:dg,morphtarget_pars_vertex:pg,morphtarget_vertex:mg,normal_fragment_begin:gg,normal_fragment_maps:_g,normal_pars_fragment:xg,normal_pars_vertex:vg,normal_vertex:Mg,normalmap_pars_fragment:yg,clearcoat_normal_fragment_begin:bg,clearcoat_normal_fragment_maps:Sg,clearcoat_pars_fragment:wg,iridescence_pars_fragment:Eg,opaque_fragment:Tg,packing:Ag,premultiplied_alpha_fragment:Rg,project_vertex:Cg,dithering_fragment:Pg,dithering_pars_fragment:Dg,roughnessmap_fragment:Lg,roughnessmap_pars_fragment:Ug,shadowmap_pars_fragment:Ig,shadowmap_pars_vertex:Ng,shadowmap_vertex:Fg,shadowmask_pars_fragment:zg,skinbase_vertex:Og,skinning_pars_vertex:kg,skinning_vertex:Bg,skinnormal_vertex:Hg,specularmap_fragment:Vg,specularmap_pars_fragment:Gg,tonemapping_fragment:Wg,tonemapping_pars_fragment:Xg,transmission_fragment:qg,transmission_pars_fragment:Yg,uv_pars_fragment:jg,uv_pars_vertex:$g,uv_vertex:Kg,worldpos_vertex:Zg,background_vert:Jg,background_frag:Qg,backgroundCube_vert:t5,backgroundCube_frag:e5,cube_vert:n5,cube_frag:i5,depth_vert:r5,depth_frag:s5,distanceRGBA_vert:o5,distanceRGBA_frag:a5,equirect_vert:c5,equirect_frag:l5,linedashed_vert:f5,linedashed_frag:u5,meshbasic_vert:h5,meshbasic_frag:d5,meshlambert_vert:p5,meshlambert_frag:m5,meshmatcap_vert:g5,meshmatcap_frag:_5,meshnormal_vert:x5,meshnormal_frag:v5,meshphong_vert:M5,meshphong_frag:y5,meshphysical_vert:b5,meshphysical_frag:S5,meshtoon_vert:w5,meshtoon_frag:E5,points_vert:T5,points_frag:A5,shadow_vert:R5,shadow_frag:C5,sprite_vert:P5,sprite_frag:D5},Tt={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Ji={basic:{uniforms:qn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:qn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new wt(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:qn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:qn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:qn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new wt(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:qn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:qn([Tt.points,Tt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:qn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:qn([Tt.common,Tt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:qn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:qn([Tt.sprite,Tt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:qn([Tt.common,Tt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:qn([Tt.lights,Tt.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Ji.physical={uniforms:qn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};const T0={r:0,b:0,g:0},ys=new Wi,L5=new ae;function U5(n,t,e,i,r,s,o){const a=new wt(0);let c=s===!0?0:1,l,f,u=null,h=0,d=null;function p(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?e:t).get(x)),x}function _(b){let x=!1;const T=p(b);T===null?m(a,c):T&&T.isColor&&(m(T,1),x=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,x){const T=p(x);T&&(T.isCubeTexture||T.mapping===Uc)?(f===void 0&&(f=new Ke(new pr(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:$o(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,R,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),ys.copy(x.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),f.material.uniforms.envMap.value=T,f.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(L5.makeRotationFromEuler(ys)),f.material.toneMapped=Ee.getTransfer(T.colorSpace)!==Ie,(u!==T||h!==T.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,u=T,h=T.version,d=n.toneMapping),f.layers.enableAll(),b.unshift(f,f.geometry,f.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Ke(new _i(2,2),new Jn({name:"BackgroundMaterial",uniforms:$o(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Nr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(T.colorSpace)!==Ie,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||h!==T.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=T,h=T.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,x){b.getRGB(T0,qd(n)),i.buffers.color.setClear(T0.r,T0.g,T0.b,x,o)}function M(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,m(a,c)},render:_,addToRenderList:g,dispose:M}}function I5(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(v,C,L,I,z){let F=!1;const O=u(I,L,C);s!==O&&(s=O,l(s.object)),F=d(v,I,L,z),F&&p(v,I,L,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,x(v,C,L,I),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return n.createVertexArray()}function l(v){return n.bindVertexArray(v)}function f(v){return n.deleteVertexArray(v)}function u(v,C,L){const I=L.wireframe===!0;let z=i[v.id];z===void 0&&(z={},i[v.id]=z);let F=z[C.id];F===void 0&&(F={},z[C.id]=F);let O=F[I];return O===void 0&&(O=h(c()),F[I]=O),O}function h(v){const C=[],L=[],I=[];for(let z=0;z<e;z++)C[z]=0,L[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:I,object:v,attributes:{},index:null}}function d(v,C,L,I){const z=s.attributes,F=C.attributes;let O=0;const $=L.getAttributes();for(const B in $)if($[B].location>=0){const ot=z[B];let lt=F[B];if(lt===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(lt=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(lt=v.instanceColor)),ot===void 0||ot.attribute!==lt||lt&&ot.data!==lt.data)return!0;O++}return s.attributesNum!==O||s.index!==I}function p(v,C,L,I){const z={},F=C.attributes;let O=0;const $=L.getAttributes();for(const B in $)if($[B].location>=0){let ot=F[B];ot===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(ot=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(ot=v.instanceColor));const lt={};lt.attribute=ot,ot&&ot.data&&(lt.data=ot.data),z[B]=lt,O++}s.attributes=z,s.attributesNum=O,s.index=I}function _(){const v=s.newAttributes;for(let C=0,L=v.length;C<L;C++)v[C]=0}function g(v){m(v,0)}function m(v,C){const L=s.newAttributes,I=s.enabledAttributes,z=s.attributeDivisors;L[v]=1,I[v]===0&&(n.enableVertexAttribArray(v),I[v]=1),z[v]!==C&&(n.vertexAttribDivisor(v,C),z[v]=C)}function M(){const v=s.newAttributes,C=s.enabledAttributes;for(let L=0,I=C.length;L<I;L++)C[L]!==v[L]&&(n.disableVertexAttribArray(L),C[L]=0)}function b(v,C,L,I,z,F,O){O===!0?n.vertexAttribIPointer(v,C,L,z,F):n.vertexAttribPointer(v,C,L,I,z,F)}function x(v,C,L,I){_();const z=I.attributes,F=L.getAttributes(),O=C.defaultAttributeValues;for(const $ in F){const B=F[$];if(B.location>=0){let Y=z[$];if(Y===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(Y=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(Y=v.instanceColor)),Y!==void 0){const ot=Y.normalized,lt=Y.itemSize,Pt=t.get(Y);if(Pt===void 0)continue;const Ot=Pt.buffer,K=Pt.type,et=Pt.bytesPerElement,H=K===n.INT||K===n.UNSIGNED_INT||Y.gpuType===u1;if(Y.isInterleavedBufferAttribute){const G=Y.data,st=G.stride,xt=Y.offset;if(G.isInstancedInterleavedBuffer){for(let ut=0;ut<B.locationSize;ut++)m(B.location+ut,G.meshPerAttribute);v.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ut=0;ut<B.locationSize;ut++)g(B.location+ut);n.bindBuffer(n.ARRAY_BUFFER,Ot);for(let ut=0;ut<B.locationSize;ut++)b(B.location+ut,lt/B.locationSize,K,ot,st*et,(xt+lt/B.locationSize*ut)*et,H)}else{if(Y.isInstancedBufferAttribute){for(let G=0;G<B.locationSize;G++)m(B.location+G,Y.meshPerAttribute);v.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let G=0;G<B.locationSize;G++)g(B.location+G);n.bindBuffer(n.ARRAY_BUFFER,Ot);for(let G=0;G<B.locationSize;G++)b(B.location+G,lt/B.locationSize,K,ot,lt*et,lt/B.locationSize*G*et,H)}}else if(O!==void 0){const ot=O[$];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(B.location,ot);break;case 3:n.vertexAttrib3fv(B.location,ot);break;case 4:n.vertexAttrib4fv(B.location,ot);break;default:n.vertexAttrib1fv(B.location,ot)}}}}M()}function T(){S();for(const v in i){const C=i[v];for(const L in C){const I=C[L];for(const z in I)f(I[z].object),delete I[z];delete C[L]}delete i[v]}}function E(v){if(i[v.id]===void 0)return;const C=i[v.id];for(const L in C){const I=C[L];for(const z in I)f(I[z].object),delete I[z];delete C[L]}delete i[v.id]}function R(v){for(const C in i){const L=i[C];if(L[v.id]===void 0)continue;const I=L[v.id];for(const z in I)f(I[z].object),delete I[z];delete L[v.id]}}function S(){y(),o=!0,s!==r&&(s=r,l(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:S,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function N5(n,t,e){let i;function r(l){i=l}function s(l,f){n.drawArrays(i,l,f),e.update(f,i,1)}function o(l,f,u){u!==0&&(n.drawArraysInstanced(i,l,f,u),e.update(f,i,u))}function a(l,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,u);let d=0;for(let p=0;p<u;p++)d+=f[p];e.update(d,i,1)}function c(l,f,u,h){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],f[p],h[p]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,f,0,h,0,u);let p=0;for(let _=0;_<u;_++)p+=f[_]*h[_];e.update(p,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function F5(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==wi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const S=R===js&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Gi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==rr&&!S)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const u=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:T,maxSamples:E}}function z5(n){const t=this;let e=null,i=0,r=!1,s=!1;const o=new jr,a=new pe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const d=u.length!==0||h||i!==0||r;return r=h,i=u.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,d){const p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!r||p===null||p.length===0||s&&!g)s?f(null):l();else{const M=s?0:i,b=M*4;let x=m.clippingState||null;c.value=x,x=f(p,h,b,d);for(let T=0;T!==b;++T)x[T]=e[T];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(u,h,d,p){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=c.value,p!==!0||g===null){const m=d+_*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,x=d;b!==_;++b,x+=4)o.copy(u[b]).applyMatrix4(M,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function O5(n){let t=new WeakMap;function e(o,a){return a===af?o.mapping=qo:a===cf&&(o.mapping=Yo),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===af||a===cf)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new dm(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const wo=4,ah=[.125,.215,.35,.446,.526,.582],Cs=20,Ll=new D1,ch=new wt;let Ul=null,Il=0,Nl=0,Fl=!1;const Es=(1+Math.sqrt(5))/2,go=1/Es,lh=[new N(-Es,go,0),new N(Es,go,0),new N(-go,0,Es),new N(go,0,Es),new N(0,Es,-go),new N(0,Es,go),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],k5=new N;class fh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){const{size:o=256,position:a=k5}=s;Ul=this._renderer.getRenderTarget(),Il=this._renderer.getActiveCubeFace(),Nl=this._renderer.getActiveMipmapLevel(),Fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ul,Il,Nl),this._renderer.xr.enabled=Fl,t.scissorTest=!1,A0(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qo||t.mapping===Yo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ul=this._renderer.getRenderTarget(),Il=this._renderer.getActiveCubeFace(),Nl=this._renderer.getActiveMipmapLevel(),Fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:js,format:wi,colorSpace:jo,depthBuffer:!1},r=uh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uh(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=B5(s)),this._blurMaterial=H5(s,t,e)}return r}_compileMaterial(t){const e=new Ke(this._lodPlanes[0],t);this._renderer.compile(e,Ll)}_sceneToCubeUV(t,e,i,r,s){const c=new pi(90,1,e,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(ch),u.toneMapping=ns,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const _=new as({name:"PMREM.Background",side:Zn,depthWrite:!1,depthTest:!1}),g=new Ke(new pr,_);let m=!1;const M=t.background;M?M.isColor&&(_.color.copy(M),t.background=null,m=!0):(_.color.copy(ch),m=!0);for(let b=0;b<6;b++){const x=b%3;x===0?(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+f[b],s.y,s.z)):x===1?(c.up.set(0,0,l[b]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+f[b],s.z)):(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+f[b]));const T=this._cubeSize;A0(r,x*T,b>2?T:0,T,T),u.setRenderTarget(r),m&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=M}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===qo||t.mapping===Yo;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hh());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ke(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;A0(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Ll)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=lh[(r-s-1)%lh.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new Ke(this._lodPlanes[r],l),h=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Cs-1),_=s/p,g=isFinite(s)?1+Math.floor(f*_):Cs;g>Cs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Cs}`);const m=[];let M=0;for(let R=0;R<Cs;++R){const S=R/_,y=Math.exp(-S*S/2);m.push(y),R===0?M+=y:R<g&&(M+=2*y)}for(let R=0;R<m.length;R++)m[R]=m[R]/M;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:b}=this;h.dTheta.value=p,h.mipInt.value=b-i;const x=this._sizeLods[r],T=3*x*(r>b-wo?r-b+wo:0),E=4*(this._cubeSize-x);A0(e,T,E,3*x,2*x),c.setRenderTarget(e),c.render(u,Ll)}}function B5(n){const t=[],e=[],i=[];let r=n;const s=n-wo+1+ah.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let c=1/a;o>n-wo?c=ah[o-n+wo-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),f=-l,u=1+l,h=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,p=6,_=3,g=2,m=1,M=new Float32Array(_*p*d),b=new Float32Array(g*p*d),x=new Float32Array(m*p*d);for(let E=0;E<d;E++){const R=E%3*2/3-1,S=E>2?0:-1,y=[R,S,0,R+2/3,S,0,R+2/3,S+1,0,R,S,0,R+2/3,S+1,0,R,S+1,0];M.set(y,_*p*E),b.set(h,g*p*E);const v=[E,E,E,E,E,E];x.set(v,m*p*E)}const T=new un;T.setAttribute("position",new Wn(M,_)),T.setAttribute("uv",new Wn(b,g)),T.setAttribute("faceIndex",new Wn(x,m)),t.push(T),r>wo&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function uh(n,t,e){const i=new Fr(n,t,e);return i.texture.mapping=Uc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function A0(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function H5(n,t,e){const i=new Float32Array(Cs),r=new N(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:L1(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function hh(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:L1(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function dh(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:L1(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function L1(){return`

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
	`}function V5(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===af||c===cf,f=c===qo||c===Yo;if(l||f){let u=t.get(a);const h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new fh(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||f&&d&&r(d)?(e===null&&(e=new fh(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0;const l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function G5(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&Ba("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function W5(n,t,e,i){const r={},s=new WeakMap;function o(u){const h=u.target;h.index!==null&&t.remove(h.index);for(const p in h.attributes)t.remove(h.attributes[p]);h.removeEventListener("dispose",o),delete r[h.id];const d=s.get(h);d&&(t.remove(d),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(u,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,e.memory.geometries++),h}function c(u){const h=u.attributes;for(const d in h)t.update(h[d],n.ARRAY_BUFFER)}function l(u){const h=[],d=u.index,p=u.attributes.position;let _=0;if(d!==null){const M=d.array;_=d.version;for(let b=0,x=M.length;b<x;b+=3){const T=M[b+0],E=M[b+1],R=M[b+2];h.push(T,E,E,R,R,T)}}else if(p!==void 0){const M=p.array;_=p.version;for(let b=0,x=M.length/3-1;b<x;b+=3){const T=b+0,E=b+1,R=b+2;h.push(T,E,E,R,R,T)}}else return;const g=new(Hd(h)?Xd:b1)(h,1);g.version=_;const m=s.get(u);m&&t.remove(m),s.set(u,g)}function f(u){const h=s.get(u);if(h){const d=u.index;d!==null&&h.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:f}}function X5(n,t,e){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,d){n.drawElements(i,d,s,h*o),e.update(d,i,1)}function l(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,s,h*o,p),e.update(d,i,p))}function f(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,i,1)}function u(h,d,p,_){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<h.length;m++)l(h[m]/o,d[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,s,h,0,_,0,p);let m=0;for(let M=0;M<p;M++)m+=d[M]*_[M];e.update(m,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function q5(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Y5(n,t,e){const i=new WeakMap,r=new Pe;function s(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0;let h=i.get(a);if(h===void 0||h.count!==u){let y=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",y)};h!==void 0&&h.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let b=0;d===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let x=a.attributes.position.count*b,T=1;x>t.maxTextureSize&&(T=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const E=new Float32Array(x*T*4*u),R=new Vd(E,x,T,u);R.type=rr,R.needsUpdate=!0;const S=b*4;for(let v=0;v<u;v++){const C=g[v],L=m[v],I=M[v],z=x*T*4*v;for(let F=0;F<C.count;F++){const O=F*S;d===!0&&(r.fromBufferAttribute(C,F),E[z+O+0]=r.x,E[z+O+1]=r.y,E[z+O+2]=r.z,E[z+O+3]=0),p===!0&&(r.fromBufferAttribute(L,F),E[z+O+4]=r.x,E[z+O+5]=r.y,E[z+O+6]=r.z,E[z+O+7]=0),_===!0&&(r.fromBufferAttribute(I,F),E[z+O+8]=r.x,E[z+O+9]=r.y,E[z+O+10]=r.z,E[z+O+11]=I.itemSize===4?r.w:1)}}h={count:u,texture:R,size:new Lt(x,T)},i.set(a,h),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];const p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function j5(n,t,e,i){let r=new WeakMap;function s(c){const l=i.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==l&&(t.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return u}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}const ip=new Un,ph=new T1(1,1),rp=new Vd,sp=new $3,op=new $d,mh=[],gh=[],_h=new Float32Array(16),xh=new Float32Array(9),vh=new Float32Array(4);function sa(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let s=mh[r];if(s===void 0&&(s=new Float32Array(r),mh[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function xn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function vn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Fc(n,t){let e=gh[t];e===void 0&&(e=new Int32Array(t),gh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function $5(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function K5(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;n.uniform2fv(this.addr,t),vn(e,t)}}function Z5(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;n.uniform3fv(this.addr,t),vn(e,t)}}function J5(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;n.uniform4fv(this.addr,t),vn(e,t)}}function Q5(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(xn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,i))return;vh.set(i),n.uniformMatrix2fv(this.addr,!1,vh),vn(e,i)}}function t_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(xn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,i))return;xh.set(i),n.uniformMatrix3fv(this.addr,!1,xh),vn(e,i)}}function e_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(xn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(xn(e,i))return;_h.set(i),n.uniformMatrix4fv(this.addr,!1,_h),vn(e,i)}}function n_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function i_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;n.uniform2iv(this.addr,t),vn(e,t)}}function r_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;n.uniform3iv(this.addr,t),vn(e,t)}}function s_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;n.uniform4iv(this.addr,t),vn(e,t)}}function o_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function a_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;n.uniform2uiv(this.addr,t),vn(e,t)}}function c_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;n.uniform3uiv(this.addr,t),vn(e,t)}}function l_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;n.uniform4uiv(this.addr,t),vn(e,t)}}function f_(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(ph.compareFunction=Bd,s=ph):s=ip,e.setTexture2D(t||s,r)}function u_(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||sp,r)}function h_(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||op,r)}function d_(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||rp,r)}function p_(n){switch(n){case 5126:return $5;case 35664:return K5;case 35665:return Z5;case 35666:return J5;case 35674:return Q5;case 35675:return t_;case 35676:return e_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return r_;case 35669:case 35673:return s_;case 5125:return o_;case 36294:return a_;case 36295:return c_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return d_}}function m_(n,t){n.uniform1fv(this.addr,t)}function g_(n,t){const e=sa(t,this.size,2);n.uniform2fv(this.addr,e)}function __(n,t){const e=sa(t,this.size,3);n.uniform3fv(this.addr,e)}function x_(n,t){const e=sa(t,this.size,4);n.uniform4fv(this.addr,e)}function v_(n,t){const e=sa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function M_(n,t){const e=sa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function y_(n,t){const e=sa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function b_(n,t){n.uniform1iv(this.addr,t)}function S_(n,t){n.uniform2iv(this.addr,t)}function w_(n,t){n.uniform3iv(this.addr,t)}function E_(n,t){n.uniform4iv(this.addr,t)}function T_(n,t){n.uniform1uiv(this.addr,t)}function A_(n,t){n.uniform2uiv(this.addr,t)}function R_(n,t){n.uniform3uiv(this.addr,t)}function C_(n,t){n.uniform4uiv(this.addr,t)}function P_(n,t,e){const i=this.cache,r=t.length,s=Fc(e,r);xn(i,s)||(n.uniform1iv(this.addr,s),vn(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||ip,s[o])}function D_(n,t,e){const i=this.cache,r=t.length,s=Fc(e,r);xn(i,s)||(n.uniform1iv(this.addr,s),vn(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||sp,s[o])}function L_(n,t,e){const i=this.cache,r=t.length,s=Fc(e,r);xn(i,s)||(n.uniform1iv(this.addr,s),vn(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||op,s[o])}function U_(n,t,e){const i=this.cache,r=t.length,s=Fc(e,r);xn(i,s)||(n.uniform1iv(this.addr,s),vn(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||rp,s[o])}function I_(n){switch(n){case 5126:return m_;case 35664:return g_;case 35665:return __;case 35666:return x_;case 35674:return v_;case 35675:return M_;case 35676:return y_;case 5124:case 35670:return b_;case 35667:case 35671:return S_;case 35668:case 35672:return w_;case 35669:case 35673:return E_;case 5125:return T_;case 36294:return A_;case 36295:return R_;case 36296:return C_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return U_}}class N_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=p_(e.type)}}class F_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=I_(e.type)}}class z_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],i)}}}const zl=/(\w+)(\])?(\[|\.)?/g;function Mh(n,t){n.seq.push(t),n.map[t.id]=t}function O_(n,t,e){const i=n.name,r=i.length;for(zl.lastIndex=0;;){const s=zl.exec(i),o=zl.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Mh(e,l===void 0?new N_(a,n,t):new F_(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new z_(a),Mh(e,u)),e=u}}}class $0{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);O_(s,o,this)}}setValue(t,e,i,r){const s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&i.push(o)}return i}}function yh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const k_=37297;let B_=0;function H_(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const bh=new pe;function V_(n){Ee._getMatrix(bh,Ee.workingColorSpace,n);const t=`mat3( ${bh.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(n)){case lc:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Sh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+H_(n.getShaderSource(t),a)}else return s}function G_(n,t){const e=V_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function W_(n,t){let e;switch(t){case c3:e="Linear";break;case l3:e="Reinhard";break;case f3:e="Cineon";break;case Dd:e="ACESFilmic";break;case h3:e="AgX";break;case d3:e="Neutral";break;case u3:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const R0=new N;function X_(){Ee.getLuminanceCoefficients(R0);const n=R0.x.toFixed(4),t=R0.y.toFixed(4),e=R0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function Y_(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function j_(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(t,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function xa(n){return n!==""}function wh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Eh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const $_=/^[ \t]*#include +<([\w\d./]+)>/gm;function kf(n){return n.replace($_,Z_)}const K_=new Map;function Z_(n,t){let e=de[t];if(e===void 0){const i=K_.get(t);if(i!==void 0)e=de[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return kf(e)}const J_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Th(n){return n.replace(J_,Q_)}function Q_(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ah(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function t6(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Rd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Cd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===yr&&(t="SHADOWMAP_TYPE_VSM"),t}function e6(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case qo:case Yo:t="ENVMAP_TYPE_CUBE";break;case Uc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function n6(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Yo&&(t="ENVMAP_MODE_REFRACTION"),t}function i6(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Pd:t="ENVMAP_BLENDING_MULTIPLY";break;case o3:t="ENVMAP_BLENDING_MIX";break;case a3:t="ENVMAP_BLENDING_ADD";break}return t}function r6(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function s6(n,t,e,i){const r=n.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=t6(e),l=e6(e),f=n6(e),u=i6(e),h=r6(e),d=q_(e),p=Y_(s),_=r.createProgram();let g,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(xa).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(xa).join(`
`),m.length>0&&(m+=`
`)):(g=[Ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),m=[Ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ns?"#define TONE_MAPPING":"",e.toneMapping!==ns?de.tonemapping_pars_fragment:"",e.toneMapping!==ns?W_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,G_("linearToOutputTexel",e.outputColorSpace),X_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xa).join(`
`)),o=kf(o),o=wh(o,e),o=Eh(o,e),a=kf(a),a=wh(a,e),a=Eh(a,e),o=Th(o),a=Th(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=M+g+o,x=M+m+a,T=yh(r,r.VERTEX_SHADER,b),E=yh(r,r.FRAGMENT_SHADER,x);r.attachShader(_,T),r.attachShader(_,E),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function R(C){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(_)||"",I=r.getShaderInfoLog(T)||"",z=r.getShaderInfoLog(E)||"",F=L.trim(),O=I.trim(),$=z.trim();let B=!0,Y=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,T,E);else{const ot=Sh(r,T,"vertex"),lt=Sh(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+ot+`
`+lt)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||$==="")&&(Y=!1);Y&&(C.diagnostics={runnable:B,programLog:F,vertexShader:{log:O,prefix:g},fragmentShader:{log:$,prefix:m}})}r.deleteShader(T),r.deleteShader(E),S=new $0(r,_),y=j_(r,_)}let S;this.getUniforms=function(){return S===void 0&&R(this),S};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(_,k_)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=B_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=E,this}let o6=0;class a6{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new c6(t),e.set(t,i)),i}}class c6{constructor(t){this.id=o6++,this.code=t,this.usedTimes=0}}function l6(n,t,e,i,r,s,o){const a=new Gd,c=new a6,l=new Set,f=[],u=r.logarithmicDepthBuffer,h=r.vertexTextures;let d=r.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,v,C,L,I){const z=L.fog,F=I.geometry,O=y.isMeshStandardMaterial?L.environment:null,$=(y.isMeshStandardMaterial?e:t).get(y.envMap||O),B=$&&$.mapping===Uc?$.image.height:null,Y=p[y.type];y.precision!==null&&(d=r.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const ot=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,lt=ot!==void 0?ot.length:0;let Pt=0;F.morphAttributes.position!==void 0&&(Pt=1),F.morphAttributes.normal!==void 0&&(Pt=2),F.morphAttributes.color!==void 0&&(Pt=3);let Ot,K,et,H;if(Y){const Re=Ji[Y];Ot=Re.vertexShader,K=Re.fragmentShader}else Ot=y.vertexShader,K=y.fragmentShader,c.update(y),et=c.getVertexShaderID(y),H=c.getFragmentShaderID(y);const G=n.getRenderTarget(),st=n.state.buffers.depth.getReversed(),xt=I.isInstancedMesh===!0,ut=I.isBatchedMesh===!0,pt=!!y.map,Wt=!!y.matcap,U=!!$,Kt=!!y.aoMap,Ut=!!y.lightMap,kt=!!y.bumpMap,ht=!!y.normalMap,Gt=!!y.displacementMap,Mt=!!y.emissiveMap,Ft=!!y.metalnessMap,Te=!!y.roughnessMap,Le=y.anisotropy>0,D=y.clearcoat>0,w=y.dispersion>0,q=y.iridescence>0,rt=y.sheen>0,ft=y.transmission>0,nt=Le&&!!y.anisotropyMap,Bt=D&&!!y.clearcoatMap,vt=D&&!!y.clearcoatNormalMap,Xt=D&&!!y.clearcoatRoughnessMap,Yt=q&&!!y.iridescenceMap,gt=q&&!!y.iridescenceThicknessMap,Ct=rt&&!!y.sheenColorMap,te=rt&&!!y.sheenRoughnessMap,jt=!!y.specularMap,At=!!y.specularColorMap,he=!!y.specularIntensityMap,k=ft&&!!y.transmissionMap,_t=ft&&!!y.thicknessMap,bt=!!y.gradientMap,Nt=!!y.alphaMap,dt=y.alphaTest>0,ct=!!y.alphaHash,Ht=!!y.extensions;let le=ns;y.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(le=n.toneMapping);const Oe={shaderID:Y,shaderType:y.type,shaderName:y.name,vertexShader:Ot,fragmentShader:K,defines:y.defines,customVertexShaderID:et,customFragmentShaderID:H,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:ut,batchingColor:ut&&I._colorsTexture!==null,instancing:xt,instancingColor:xt&&I.instanceColor!==null,instancingMorph:xt&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:G===null?n.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:jo,alphaToCoverage:!!y.alphaToCoverage,map:pt,matcap:Wt,envMap:U,envMapMode:U&&$.mapping,envMapCubeUVHeight:B,aoMap:Kt,lightMap:Ut,bumpMap:kt,normalMap:ht,displacementMap:h&&Gt,emissiveMap:Mt,normalMapObjectSpace:ht&&y.normalMapType===x3,normalMapTangentSpace:ht&&y.normalMapType===x1,metalnessMap:Ft,roughnessMap:Te,anisotropy:Le,anisotropyMap:nt,clearcoat:D,clearcoatMap:Bt,clearcoatNormalMap:vt,clearcoatRoughnessMap:Xt,dispersion:w,iridescence:q,iridescenceMap:Yt,iridescenceThicknessMap:gt,sheen:rt,sheenColorMap:Ct,sheenRoughnessMap:te,specularMap:jt,specularColorMap:At,specularIntensityMap:he,transmission:ft,transmissionMap:k,thicknessMap:_t,gradientMap:bt,opaque:y.transparent===!1&&y.blending===Io&&y.alphaToCoverage===!1,alphaMap:Nt,alphaTest:dt,alphaHash:ct,combine:y.combine,mapUv:pt&&_(y.map.channel),aoMapUv:Kt&&_(y.aoMap.channel),lightMapUv:Ut&&_(y.lightMap.channel),bumpMapUv:kt&&_(y.bumpMap.channel),normalMapUv:ht&&_(y.normalMap.channel),displacementMapUv:Gt&&_(y.displacementMap.channel),emissiveMapUv:Mt&&_(y.emissiveMap.channel),metalnessMapUv:Ft&&_(y.metalnessMap.channel),roughnessMapUv:Te&&_(y.roughnessMap.channel),anisotropyMapUv:nt&&_(y.anisotropyMap.channel),clearcoatMapUv:Bt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:vt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Yt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:te&&_(y.sheenRoughnessMap.channel),specularMapUv:jt&&_(y.specularMap.channel),specularColorMapUv:At&&_(y.specularColorMap.channel),specularIntensityMapUv:he&&_(y.specularIntensityMap.channel),transmissionMapUv:k&&_(y.transmissionMap.channel),thicknessMapUv:_t&&_(y.thicknessMap.channel),alphaMapUv:Nt&&_(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ht||Le),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(pt||Nt),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:st,skinning:I.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:Pt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:pt&&y.map.isVideoTexture===!0&&Ee.getTransfer(y.map.colorSpace)===Ie,decodeVideoTextureEmissive:Mt&&y.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(y.emissiveMap.colorSpace)===Ie,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Tn,flipSided:y.side===Zn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ht&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&y.extensions.multiDraw===!0||ut)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function m(y){const v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)v.push(C),v.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(M(v,y),b(v,y),v.push(n.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function M(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function b(y,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),y.push(a.mask)}function x(y){const v=p[y.type];let C;if(v){const L=Ji[v];C=Yd.clone(L.uniforms)}else C=y.uniforms;return C}function T(y,v){let C;for(let L=0,I=f.length;L<I;L++){const z=f[L];if(z.cacheKey===v){C=z,++C.usedTimes;break}}return C===void 0&&(C=new s6(n,v,y,s),f.push(C)),C}function E(y){if(--y.usedTimes===0){const v=f.indexOf(y);f[v]=f[f.length-1],f.pop(),y.destroy()}}function R(y){c.remove(y)}function S(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:T,releaseProgram:E,releaseShaderCache:R,programs:f,dispose:S}}function f6(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function u6(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Rh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ch(){const n=[];let t=0;const e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(u,h,d,p,_,g){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:h,material:d,groupOrder:p,renderOrder:u.renderOrder,z:_,group:g},n[t]=m):(m.id=u.id,m.object=u,m.geometry=h,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=_,m.group=g),t++,m}function a(u,h,d,p,_,g){const m=o(u,h,d,p,_,g);d.transmission>0?i.push(m):d.transparent===!0?r.push(m):e.push(m)}function c(u,h,d,p,_,g){const m=o(u,h,d,p,_,g);d.transmission>0?i.unshift(m):d.transparent===!0?r.unshift(m):e.unshift(m)}function l(u,h){e.length>1&&e.sort(u||u6),i.length>1&&i.sort(h||Rh),r.length>1&&r.sort(h||Rh)}function f(){for(let u=t,h=n.length;u<h;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:f,sort:l}}function h6(){let n=new WeakMap;function t(i,r){const s=n.get(i);let o;return s===void 0?(o=new Ch,n.set(i,[o])):r>=s.length?(o=new Ch,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function d6(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new wt};break;case"SpotLight":e={position:new N,direction:new N,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function p6(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let m6=0;function g6(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _6(n){const t=new d6,e=p6(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);const r=new N,s=new ae,o=new ae;function a(l){let f=0,u=0,h=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,p=0,_=0,g=0,m=0,M=0,b=0,x=0,T=0,E=0,R=0;l.sort(g6);for(let y=0,v=l.length;y<v;y++){const C=l[y],L=C.color,I=C.intensity,z=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=L.r*I,u+=L.g*I,h+=L.b*I;else if(C.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(C.sh.coefficients[O],I);R++}else if(C.isDirectionalLight){const O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const $=C.shadow,B=e.get(C);B.shadowIntensity=$.intensity,B.shadowBias=$.bias,B.shadowNormalBias=$.normalBias,B.shadowRadius=$.radius,B.shadowMapSize=$.mapSize,i.directionalShadow[d]=B,i.directionalShadowMap[d]=F,i.directionalShadowMatrix[d]=C.shadow.matrix,M++}i.directional[d]=O,d++}else if(C.isSpotLight){const O=t.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(L).multiplyScalar(I),O.distance=z,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,i.spot[_]=O;const $=C.shadow;if(C.map&&(i.spotLightMap[T]=C.map,T++,$.updateMatrices(C),C.castShadow&&E++),i.spotLightMatrix[_]=$.matrix,C.castShadow){const B=e.get(C);B.shadowIntensity=$.intensity,B.shadowBias=$.bias,B.shadowNormalBias=$.normalBias,B.shadowRadius=$.radius,B.shadowMapSize=$.mapSize,i.spotShadow[_]=B,i.spotShadowMap[_]=F,x++}_++}else if(C.isRectAreaLight){const O=t.get(C);O.color.copy(L).multiplyScalar(I),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=O,g++}else if(C.isPointLight){const O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){const $=C.shadow,B=e.get(C);B.shadowIntensity=$.intensity,B.shadowBias=$.bias,B.shadowNormalBias=$.normalBias,B.shadowRadius=$.radius,B.shadowMapSize=$.mapSize,B.shadowCameraNear=$.camera.near,B.shadowCameraFar=$.camera.far,i.pointShadow[p]=B,i.pointShadowMap[p]=F,i.pointShadowMatrix[p]=C.shadow.matrix,b++}i.point[p]=O,p++}else if(C.isHemisphereLight){const O=t.get(C);O.skyColor.copy(C.color).multiplyScalar(I),O.groundColor.copy(C.groundColor).multiplyScalar(I),i.hemi[m]=O,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=h;const S=i.hash;(S.directionalLength!==d||S.pointLength!==p||S.spotLength!==_||S.rectAreaLength!==g||S.hemiLength!==m||S.numDirectionalShadows!==M||S.numPointShadows!==b||S.numSpotShadows!==x||S.numSpotMaps!==T||S.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=x+T-E,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,S.directionalLength=d,S.pointLength=p,S.spotLength=_,S.rectAreaLength=g,S.hemiLength=m,S.numDirectionalShadows=M,S.numPointShadows=b,S.numSpotShadows=x,S.numSpotMaps=T,S.numLightProbes=R,i.version=m6++)}function c(l,f){let u=0,h=0,d=0,p=0,_=0;const g=f.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const b=l[m];if(b.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),u++}else if(b.isSpotLight){const x=i.spot[d];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),d++}else if(b.isRectAreaLight){const x=i.rectArea[p];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),o.identity(),s.copy(b.matrixWorld),s.premultiply(g),o.extractRotation(s),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){const x=i.point[h];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(g),h++}else if(b.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:i}}function Ph(n){const t=new _6(n),e=[],i=[];function r(f){l.camera=f,e.length=0,i.length=0}function s(f){e.push(f)}function o(f){i.push(f)}function a(){t.setup(e)}function c(f){t.setupView(e,f)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function x6(n){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new Ph(n),t.set(r,[a])):s>=o.length?(a=new Ph(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const v6=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M6=`uniform sampler2D shadow_pass;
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
}`;function y6(n,t,e){let i=new ra;const r=new Lt,s=new Lt,o=new Pe,a=new Om({depthPacking:_3}),c=new km,l={},f=e.maxTextureSize,u={[Nr]:Zn,[Zn]:Nr,[Tn]:Tn},h=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:v6,fragmentShader:M6}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const p=new un;p.setAttribute("position",new Wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ke(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rd;let m=this.type;this.render=function(E,R,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const y=n.getRenderTarget(),v=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),L=n.state;L.setBlending(es),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const I=m!==yr&&this.type===yr,z=m===yr&&this.type!==yr;for(let F=0,O=E.length;F<O;F++){const $=E[F],B=$.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const Y=B.getFrameExtents();if(r.multiply(Y),s.copy(B.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/Y.x),r.x=s.x*Y.x,B.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/Y.y),r.y=s.y*Y.y,B.mapSize.y=s.y)),B.map===null||I===!0||z===!0){const lt=this.type!==yr?{minFilter:gi,magFilter:gi}:{};B.map!==null&&B.map.dispose(),B.map=new Fr(r.x,r.y,lt),B.map.texture.name=$.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();const ot=B.getViewportCount();for(let lt=0;lt<ot;lt++){const Pt=B.getViewport(lt);o.set(s.x*Pt.x,s.y*Pt.y,s.x*Pt.z,s.y*Pt.w),L.viewport(o),B.updateMatrices($,lt),i=B.getFrustum(),x(R,S,B.camera,$,this.type)}B.isPointLightShadow!==!0&&this.type===yr&&M(B,S),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(y,v,C)};function M(E,R){const S=t.update(_);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Fr(r.x,r.y)),h.uniforms.shadow_pass.value=E.map.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(R,null,S,h,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(R,null,S,d,_,null)}function b(E,R,S,y){let v=null;const C=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)v=C;else if(v=S.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const L=v.uuid,I=R.uuid;let z=l[L];z===void 0&&(z={},l[L]=z);let F=z[I];F===void 0&&(F=v.clone(),z[I]=F,R.addEventListener("dispose",T)),v=F}if(v.visible=R.visible,v.wireframe=R.wireframe,y===yr?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:u[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,S.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const L=n.properties.get(v);L.light=S}return v}function x(E,R,S,y,v){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===yr)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const I=t.update(E),z=E.material;if(Array.isArray(z)){const F=I.groups;for(let O=0,$=F.length;O<$;O++){const B=F[O],Y=z[B.materialIndex];if(Y&&Y.visible){const ot=b(E,Y,y,v);E.onBeforeShadow(n,E,R,S,I,ot,B),n.renderBufferDirect(S,null,I,ot,E,B),E.onAfterShadow(n,E,R,S,I,ot,B)}}}else if(z.visible){const F=b(E,z,y,v);E.onBeforeShadow(n,E,R,S,I,F,null),n.renderBufferDirect(S,null,I,F,E,null),E.onAfterShadow(n,E,R,S,I,F,null)}}const L=E.children;for(let I=0,z=L.length;I<z;I++)x(L[I],R,S,y,v)}function T(E){E.target.removeEventListener("dispose",T);for(const S in l){const y=l[S],v=E.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}const b6={[Ql]:tf,[ef]:sf,[nf]:of,[Xo]:rf,[tf]:Ql,[sf]:ef,[of]:nf,[rf]:Xo};function S6(n,t){function e(){let k=!1;const _t=new Pe;let bt=null;const Nt=new Pe(0,0,0,0);return{setMask:function(dt){bt!==dt&&!k&&(n.colorMask(dt,dt,dt,dt),bt=dt)},setLocked:function(dt){k=dt},setClear:function(dt,ct,Ht,le,Oe){Oe===!0&&(dt*=le,ct*=le,Ht*=le),_t.set(dt,ct,Ht,le),Nt.equals(_t)===!1&&(n.clearColor(dt,ct,Ht,le),Nt.copy(_t))},reset:function(){k=!1,bt=null,Nt.set(-1,0,0,0)}}}function i(){let k=!1,_t=!1,bt=null,Nt=null,dt=null;return{setReversed:function(ct){if(_t!==ct){const Ht=t.get("EXT_clip_control");ct?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),_t=ct;const le=dt;dt=null,this.setClear(le)}},getReversed:function(){return _t},setTest:function(ct){ct?G(n.DEPTH_TEST):st(n.DEPTH_TEST)},setMask:function(ct){bt!==ct&&!k&&(n.depthMask(ct),bt=ct)},setFunc:function(ct){if(_t&&(ct=b6[ct]),Nt!==ct){switch(ct){case Ql:n.depthFunc(n.NEVER);break;case tf:n.depthFunc(n.ALWAYS);break;case ef:n.depthFunc(n.LESS);break;case Xo:n.depthFunc(n.LEQUAL);break;case nf:n.depthFunc(n.EQUAL);break;case rf:n.depthFunc(n.GEQUAL);break;case sf:n.depthFunc(n.GREATER);break;case of:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Nt=ct}},setLocked:function(ct){k=ct},setClear:function(ct){dt!==ct&&(_t&&(ct=1-ct),n.clearDepth(ct),dt=ct)},reset:function(){k=!1,bt=null,Nt=null,dt=null,_t=!1}}}function r(){let k=!1,_t=null,bt=null,Nt=null,dt=null,ct=null,Ht=null,le=null,Oe=null;return{setTest:function(Re){k||(Re?G(n.STENCIL_TEST):st(n.STENCIL_TEST))},setMask:function(Re){_t!==Re&&!k&&(n.stencilMask(Re),_t=Re)},setFunc:function(Re,mr,$i){(bt!==Re||Nt!==mr||dt!==$i)&&(n.stencilFunc(Re,mr,$i),bt=Re,Nt=mr,dt=$i)},setOp:function(Re,mr,$i){(ct!==Re||Ht!==mr||le!==$i)&&(n.stencilOp(Re,mr,$i),ct=Re,Ht=mr,le=$i)},setLocked:function(Re){k=Re},setClear:function(Re){Oe!==Re&&(n.clearStencil(Re),Oe=Re)},reset:function(){k=!1,_t=null,bt=null,Nt=null,dt=null,ct=null,Ht=null,le=null,Oe=null}}}const s=new e,o=new i,a=new r,c=new WeakMap,l=new WeakMap;let f={},u={},h=new WeakMap,d=[],p=null,_=!1,g=null,m=null,M=null,b=null,x=null,T=null,E=null,R=new wt(0,0,0),S=0,y=!1,v=null,C=null,L=null,I=null,z=null;const F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,$=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(B)[1]),O=$>=1):B.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),O=$>=2);let Y=null,ot={};const lt=n.getParameter(n.SCISSOR_BOX),Pt=n.getParameter(n.VIEWPORT),Ot=new Pe().fromArray(lt),K=new Pe().fromArray(Pt);function et(k,_t,bt,Nt){const dt=new Uint8Array(4),ct=n.createTexture();n.bindTexture(k,ct),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<bt;Ht++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(_t,0,n.RGBA,1,1,Nt,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(_t+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return ct}const H={};H[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),H[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),H[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(n.DEPTH_TEST),o.setFunc(Xo),kt(!1),ht(Su),G(n.CULL_FACE),Kt(es);function G(k){f[k]!==!0&&(n.enable(k),f[k]=!0)}function st(k){f[k]!==!1&&(n.disable(k),f[k]=!1)}function xt(k,_t){return u[k]!==_t?(n.bindFramebuffer(k,_t),u[k]=_t,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=_t),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=_t),!0):!1}function ut(k,_t){let bt=d,Nt=!1;if(k){bt=h.get(_t),bt===void 0&&(bt=[],h.set(_t,bt));const dt=k.textures;if(bt.length!==dt.length||bt[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,Ht=dt.length;ct<Ht;ct++)bt[ct]=n.COLOR_ATTACHMENT0+ct;bt.length=dt.length,Nt=!0}}else bt[0]!==n.BACK&&(bt[0]=n.BACK,Nt=!0);Nt&&n.drawBuffers(bt)}function pt(k){return p!==k?(n.useProgram(k),p=k,!0):!1}const Wt={[Rs]:n.FUNC_ADD,[G2]:n.FUNC_SUBTRACT,[W2]:n.FUNC_REVERSE_SUBTRACT};Wt[X2]=n.MIN,Wt[q2]=n.MAX;const U={[Y2]:n.ZERO,[j2]:n.ONE,[$2]:n.SRC_COLOR,[Zl]:n.SRC_ALPHA,[e3]:n.SRC_ALPHA_SATURATE,[Q2]:n.DST_COLOR,[Z2]:n.DST_ALPHA,[K2]:n.ONE_MINUS_SRC_COLOR,[Jl]:n.ONE_MINUS_SRC_ALPHA,[t3]:n.ONE_MINUS_DST_COLOR,[J2]:n.ONE_MINUS_DST_ALPHA,[n3]:n.CONSTANT_COLOR,[i3]:n.ONE_MINUS_CONSTANT_COLOR,[r3]:n.CONSTANT_ALPHA,[s3]:n.ONE_MINUS_CONSTANT_ALPHA};function Kt(k,_t,bt,Nt,dt,ct,Ht,le,Oe,Re){if(k===es){_===!0&&(st(n.BLEND),_=!1);return}if(_===!1&&(G(n.BLEND),_=!0),k!==V2){if(k!==g||Re!==y){if((m!==Rs||x!==Rs)&&(n.blendEquation(n.FUNC_ADD),m=Rs,x=Rs),Re)switch(k){case Io:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cc:n.blendFunc(n.ONE,n.ONE);break;case wu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Io:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}M=null,b=null,T=null,E=null,R.set(0,0,0),S=0,g=k,y=Re}return}dt=dt||_t,ct=ct||bt,Ht=Ht||Nt,(_t!==m||dt!==x)&&(n.blendEquationSeparate(Wt[_t],Wt[dt]),m=_t,x=dt),(bt!==M||Nt!==b||ct!==T||Ht!==E)&&(n.blendFuncSeparate(U[bt],U[Nt],U[ct],U[Ht]),M=bt,b=Nt,T=ct,E=Ht),(le.equals(R)===!1||Oe!==S)&&(n.blendColor(le.r,le.g,le.b,Oe),R.copy(le),S=Oe),g=k,y=!1}function Ut(k,_t){k.side===Tn?st(n.CULL_FACE):G(n.CULL_FACE);let bt=k.side===Zn;_t&&(bt=!bt),kt(bt),k.blending===Io&&k.transparent===!1?Kt(es):Kt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);const Nt=k.stencilWrite;a.setTest(Nt),Nt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Mt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?G(n.SAMPLE_ALPHA_TO_COVERAGE):st(n.SAMPLE_ALPHA_TO_COVERAGE)}function kt(k){v!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),v=k)}function ht(k){k!==B2?(G(n.CULL_FACE),k!==C&&(k===Su?n.cullFace(n.BACK):k===H2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):st(n.CULL_FACE),C=k}function Gt(k){k!==L&&(O&&n.lineWidth(k),L=k)}function Mt(k,_t,bt){k?(G(n.POLYGON_OFFSET_FILL),(I!==_t||z!==bt)&&(n.polygonOffset(_t,bt),I=_t,z=bt)):st(n.POLYGON_OFFSET_FILL)}function Ft(k){k?G(n.SCISSOR_TEST):st(n.SCISSOR_TEST)}function Te(k){k===void 0&&(k=n.TEXTURE0+F-1),Y!==k&&(n.activeTexture(k),Y=k)}function Le(k,_t,bt){bt===void 0&&(Y===null?bt=n.TEXTURE0+F-1:bt=Y);let Nt=ot[bt];Nt===void 0&&(Nt={type:void 0,texture:void 0},ot[bt]=Nt),(Nt.type!==k||Nt.texture!==_t)&&(Y!==bt&&(n.activeTexture(bt),Y=bt),n.bindTexture(k,_t||H[k]),Nt.type=k,Nt.texture=_t)}function D(){const k=ot[Y];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ft(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Bt(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function vt(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xt(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Yt(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ct(k){Ot.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Ot.copy(k))}function te(k){K.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),K.copy(k))}function jt(k,_t){let bt=l.get(_t);bt===void 0&&(bt=new WeakMap,l.set(_t,bt));let Nt=bt.get(k);Nt===void 0&&(Nt=n.getUniformBlockIndex(_t,k.name),bt.set(k,Nt))}function At(k,_t){const Nt=l.get(_t).get(k);c.get(_t)!==Nt&&(n.uniformBlockBinding(_t,Nt,k.__bindingPointIndex),c.set(_t,Nt))}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},Y=null,ot={},u={},h=new WeakMap,d=[],p=null,_=!1,g=null,m=null,M=null,b=null,x=null,T=null,E=null,R=new wt(0,0,0),S=0,y=!1,v=null,C=null,L=null,I=null,z=null,Ot.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:G,disable:st,bindFramebuffer:xt,drawBuffers:ut,useProgram:pt,setBlending:Kt,setMaterial:Ut,setFlipSided:kt,setCullFace:ht,setLineWidth:Gt,setPolygonOffset:Mt,setScissorTest:Ft,activeTexture:Te,bindTexture:Le,unbindTexture:D,compressedTexImage2D:w,compressedTexImage3D:q,texImage2D:Yt,texImage3D:gt,updateUBOMapping:jt,uniformBlockBinding:At,texStorage2D:vt,texStorage3D:Xt,texSubImage2D:rt,texSubImage3D:ft,compressedTexSubImage2D:nt,compressedTexSubImage3D:Bt,scissor:Ct,viewport:te,reset:he}}function w6(n,t,e,i,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Lt,f=new WeakMap;let u;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,w){return d?new OffscreenCanvas(D,w):ka("canvas")}function _(D,w,q){let rt=1;const ft=Le(D);if((ft.width>q||ft.height>q)&&(rt=q/Math.max(ft.width,ft.height)),rt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const nt=Math.floor(rt*ft.width),Bt=Math.floor(rt*ft.height);u===void 0&&(u=p(nt,Bt));const vt=w?p(nt,Bt):u;return vt.width=nt,vt.height=Bt,vt.getContext("2d").drawImage(D,0,0,nt,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+nt+"x"+Bt+")."),vt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),D;return D}function g(D){return D.generateMipmaps}function m(D){n.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(D,w,q,rt,ft=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let nt=w;if(w===n.RED&&(q===n.FLOAT&&(nt=n.R32F),q===n.HALF_FLOAT&&(nt=n.R16F),q===n.UNSIGNED_BYTE&&(nt=n.R8)),w===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.R8UI),q===n.UNSIGNED_SHORT&&(nt=n.R16UI),q===n.UNSIGNED_INT&&(nt=n.R32UI),q===n.BYTE&&(nt=n.R8I),q===n.SHORT&&(nt=n.R16I),q===n.INT&&(nt=n.R32I)),w===n.RG&&(q===n.FLOAT&&(nt=n.RG32F),q===n.HALF_FLOAT&&(nt=n.RG16F),q===n.UNSIGNED_BYTE&&(nt=n.RG8)),w===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.RG8UI),q===n.UNSIGNED_SHORT&&(nt=n.RG16UI),q===n.UNSIGNED_INT&&(nt=n.RG32UI),q===n.BYTE&&(nt=n.RG8I),q===n.SHORT&&(nt=n.RG16I),q===n.INT&&(nt=n.RG32I)),w===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),q===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),q===n.UNSIGNED_INT&&(nt=n.RGB32UI),q===n.BYTE&&(nt=n.RGB8I),q===n.SHORT&&(nt=n.RGB16I),q===n.INT&&(nt=n.RGB32I)),w===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),q===n.UNSIGNED_INT&&(nt=n.RGBA32UI),q===n.BYTE&&(nt=n.RGBA8I),q===n.SHORT&&(nt=n.RGBA16I),q===n.INT&&(nt=n.RGBA32I)),w===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(nt=n.R11F_G11F_B10F)),w===n.RGBA){const Bt=ft?lc:Ee.getTransfer(rt);q===n.FLOAT&&(nt=n.RGBA32F),q===n.HALF_FLOAT&&(nt=n.RGBA16F),q===n.UNSIGNED_BYTE&&(nt=Bt===Ie?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function x(D,w){let q;return D?w===null||w===Vs||w===Na?q=n.DEPTH24_STENCIL8:w===rr?q=n.DEPTH32F_STENCIL8:w===Ia&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Vs||w===Na?q=n.DEPTH_COMPONENT24:w===rr?q=n.DEPTH_COMPONENT32F:w===Ia&&(q=n.DEPTH_COMPONENT16),q}function T(D,w){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==gi&&D.minFilter!==Si?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function E(D){const w=D.target;w.removeEventListener("dispose",E),S(w),w.isVideoTexture&&f.delete(w)}function R(D){const w=D.target;w.removeEventListener("dispose",R),v(w)}function S(D){const w=i.get(D);if(w.__webglInit===void 0)return;const q=D.source,rt=h.get(q);if(rt){const ft=rt[w.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&y(D),Object.keys(rt).length===0&&h.delete(q)}i.remove(D)}function y(D){const w=i.get(D);n.deleteTexture(w.__webglTexture);const q=D.source,rt=h.get(q);delete rt[w.__cacheKey],o.memory.textures--}function v(D){const w=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(w.__webglFramebuffer[rt]))for(let ft=0;ft<w.__webglFramebuffer[rt].length;ft++)n.deleteFramebuffer(w.__webglFramebuffer[rt][ft]);else n.deleteFramebuffer(w.__webglFramebuffer[rt]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[rt])}else{if(Array.isArray(w.__webglFramebuffer))for(let rt=0;rt<w.__webglFramebuffer.length;rt++)n.deleteFramebuffer(w.__webglFramebuffer[rt]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let rt=0;rt<w.__webglColorRenderbuffer.length;rt++)w.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[rt]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const q=D.textures;for(let rt=0,ft=q.length;rt<ft;rt++){const nt=i.get(q[rt]);nt.__webglTexture&&(n.deleteTexture(nt.__webglTexture),o.memory.textures--),i.remove(q[rt])}i.remove(D)}let C=0;function L(){C=0}function I(){const D=C;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),C+=1,D}function z(D){const w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function F(D,w){const q=i.get(D);if(D.isVideoTexture&&Ft(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&q.__version!==D.version){const rt=D.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(q,D,w);return}}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+w)}function O(D,w){const q=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){H(q,D,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+w)}function $(D,w){const q=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){H(q,D,w);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+w)}function B(D,w){const q=i.get(D);if(D.version>0&&q.__version!==D.version){G(q,D,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+w)}const Y={[os]:n.REPEAT,[Ls]:n.CLAMP_TO_EDGE,[lf]:n.MIRRORED_REPEAT},ot={[gi]:n.NEAREST,[m3]:n.NEAREST_MIPMAP_NEAREST,[i0]:n.NEAREST_MIPMAP_LINEAR,[Si]:n.LINEAR,[nl]:n.LINEAR_MIPMAP_NEAREST,[Zr]:n.LINEAR_MIPMAP_LINEAR},lt={[v3]:n.NEVER,[E3]:n.ALWAYS,[M3]:n.LESS,[Bd]:n.LEQUAL,[y3]:n.EQUAL,[w3]:n.GEQUAL,[b3]:n.GREATER,[S3]:n.NOTEQUAL};function Pt(D,w){if(w.type===rr&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Si||w.magFilter===nl||w.magFilter===i0||w.magFilter===Zr||w.minFilter===Si||w.minFilter===nl||w.minFilter===i0||w.minFilter===Zr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,Y[w.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Y[w.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Y[w.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,ot[w.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,ot[w.minFilter]),w.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,lt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===gi||w.minFilter!==i0&&w.minFilter!==Zr||w.type===rr&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ot(D,w){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",E));const rt=w.source;let ft=h.get(rt);ft===void 0&&(ft={},h.set(rt,ft));const nt=z(w);if(nt!==D.__cacheKey){ft[nt]===void 0&&(ft[nt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ft[nt].usedTimes++;const Bt=ft[D.__cacheKey];Bt!==void 0&&(ft[D.__cacheKey].usedTimes--,Bt.usedTimes===0&&y(w)),D.__cacheKey=nt,D.__webglTexture=ft[nt].texture}return q}function K(D,w,q){return Math.floor(Math.floor(D/q)/w)}function et(D,w,q,rt){const nt=D.updateRanges;if(nt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,q,rt,w.data);else{nt.sort((gt,Ct)=>gt.start-Ct.start);let Bt=0;for(let gt=1;gt<nt.length;gt++){const Ct=nt[Bt],te=nt[gt],jt=Ct.start+Ct.count,At=K(te.start,w.width,4),he=K(Ct.start,w.width,4);te.start<=jt+1&&At===he&&K(te.start+te.count-1,w.width,4)===At?Ct.count=Math.max(Ct.count,te.start+te.count-Ct.start):(++Bt,nt[Bt]=te)}nt.length=Bt+1;const vt=n.getParameter(n.UNPACK_ROW_LENGTH),Xt=n.getParameter(n.UNPACK_SKIP_PIXELS),Yt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let gt=0,Ct=nt.length;gt<Ct;gt++){const te=nt[gt],jt=Math.floor(te.start/4),At=Math.ceil(te.count/4),he=jt%w.width,k=Math.floor(jt/w.width),_t=At,bt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,he),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),e.texSubImage2D(n.TEXTURE_2D,0,he,k,_t,bt,q,rt,w.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,vt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Yt)}}function H(D,w,q){let rt=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(rt=n.TEXTURE_3D);const ft=Ot(D,w),nt=w.source;e.bindTexture(rt,D.__webglTexture,n.TEXTURE0+q);const Bt=i.get(nt);if(nt.version!==Bt.__version||ft===!0){e.activeTexture(n.TEXTURE0+q);const vt=Ee.getPrimaries(Ee.workingColorSpace),Xt=w.colorSpace===Rr?null:Ee.getPrimaries(w.colorSpace),Yt=w.colorSpace===Rr||vt===Xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let gt=_(w.image,!1,r.maxTextureSize);gt=Te(w,gt);const Ct=s.convert(w.format,w.colorSpace),te=s.convert(w.type);let jt=b(w.internalFormat,Ct,te,w.colorSpace,w.isVideoTexture);Pt(rt,w);let At;const he=w.mipmaps,k=w.isVideoTexture!==!0,_t=Bt.__version===void 0||ft===!0,bt=nt.dataReady,Nt=T(w,gt);if(w.isDepthTexture)jt=x(w.format===za,w.type),_t&&(k?e.texStorage2D(n.TEXTURE_2D,1,jt,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,jt,gt.width,gt.height,0,Ct,te,null));else if(w.isDataTexture)if(he.length>0){k&&_t&&e.texStorage2D(n.TEXTURE_2D,Nt,jt,he[0].width,he[0].height);for(let dt=0,ct=he.length;dt<ct;dt++)At=he[dt],k?bt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,At.width,At.height,Ct,te,At.data):e.texImage2D(n.TEXTURE_2D,dt,jt,At.width,At.height,0,Ct,te,At.data);w.generateMipmaps=!1}else k?(_t&&e.texStorage2D(n.TEXTURE_2D,Nt,jt,gt.width,gt.height),bt&&et(w,gt,Ct,te)):e.texImage2D(n.TEXTURE_2D,0,jt,gt.width,gt.height,0,Ct,te,gt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){k&&_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,jt,he[0].width,he[0].height,gt.depth);for(let dt=0,ct=he.length;dt<ct;dt++)if(At=he[dt],w.format!==wi)if(Ct!==null)if(k){if(bt)if(w.layerUpdates.size>0){const Ht=oh(At.width,At.height,w.format,w.type);for(const le of w.layerUpdates){const Oe=At.data.subarray(le*Ht/At.data.BYTES_PER_ELEMENT,(le+1)*Ht/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,le,At.width,At.height,1,Ct,Oe)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,At.width,At.height,gt.depth,Ct,At.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,jt,At.width,At.height,gt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?bt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,At.width,At.height,gt.depth,Ct,te,At.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,jt,At.width,At.height,gt.depth,0,Ct,te,At.data)}else{k&&_t&&e.texStorage2D(n.TEXTURE_2D,Nt,jt,he[0].width,he[0].height);for(let dt=0,ct=he.length;dt<ct;dt++)At=he[dt],w.format!==wi?Ct!==null?k?bt&&e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,At.width,At.height,Ct,At.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,jt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?bt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,At.width,At.height,Ct,te,At.data):e.texImage2D(n.TEXTURE_2D,dt,jt,At.width,At.height,0,Ct,te,At.data)}else if(w.isDataArrayTexture)if(k){if(_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,jt,gt.width,gt.height,gt.depth),bt)if(w.layerUpdates.size>0){const dt=oh(gt.width,gt.height,w.format,w.type);for(const ct of w.layerUpdates){const Ht=gt.data.subarray(ct*dt/gt.data.BYTES_PER_ELEMENT,(ct+1)*dt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ct,gt.width,gt.height,1,Ct,te,Ht)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Ct,te,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,jt,gt.width,gt.height,gt.depth,0,Ct,te,gt.data);else if(w.isData3DTexture)k?(_t&&e.texStorage3D(n.TEXTURE_3D,Nt,jt,gt.width,gt.height,gt.depth),bt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Ct,te,gt.data)):e.texImage3D(n.TEXTURE_3D,0,jt,gt.width,gt.height,gt.depth,0,Ct,te,gt.data);else if(w.isFramebufferTexture){if(_t)if(k)e.texStorage2D(n.TEXTURE_2D,Nt,jt,gt.width,gt.height);else{let dt=gt.width,ct=gt.height;for(let Ht=0;Ht<Nt;Ht++)e.texImage2D(n.TEXTURE_2D,Ht,jt,dt,ct,0,Ct,te,null),dt>>=1,ct>>=1}}else if(he.length>0){if(k&&_t){const dt=Le(he[0]);e.texStorage2D(n.TEXTURE_2D,Nt,jt,dt.width,dt.height)}for(let dt=0,ct=he.length;dt<ct;dt++)At=he[dt],k?bt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Ct,te,At):e.texImage2D(n.TEXTURE_2D,dt,jt,Ct,te,At);w.generateMipmaps=!1}else if(k){if(_t){const dt=Le(gt);e.texStorage2D(n.TEXTURE_2D,Nt,jt,dt.width,dt.height)}bt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,te,gt)}else e.texImage2D(n.TEXTURE_2D,0,jt,Ct,te,gt);g(w)&&m(rt),Bt.__version=nt.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function G(D,w,q){if(w.image.length!==6)return;const rt=Ot(D,w),ft=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+q);const nt=i.get(ft);if(ft.version!==nt.__version||rt===!0){e.activeTexture(n.TEXTURE0+q);const Bt=Ee.getPrimaries(Ee.workingColorSpace),vt=w.colorSpace===Rr?null:Ee.getPrimaries(w.colorSpace),Xt=w.colorSpace===Rr||Bt===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);const Yt=w.isCompressedTexture||w.image[0].isCompressedTexture,gt=w.image[0]&&w.image[0].isDataTexture,Ct=[];for(let ct=0;ct<6;ct++)!Yt&&!gt?Ct[ct]=_(w.image[ct],!0,r.maxCubemapSize):Ct[ct]=gt?w.image[ct].image:w.image[ct],Ct[ct]=Te(w,Ct[ct]);const te=Ct[0],jt=s.convert(w.format,w.colorSpace),At=s.convert(w.type),he=b(w.internalFormat,jt,At,w.colorSpace),k=w.isVideoTexture!==!0,_t=nt.__version===void 0||rt===!0,bt=ft.dataReady;let Nt=T(w,te);Pt(n.TEXTURE_CUBE_MAP,w);let dt;if(Yt){k&&_t&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,he,te.width,te.height);for(let ct=0;ct<6;ct++){dt=Ct[ct].mipmaps;for(let Ht=0;Ht<dt.length;Ht++){const le=dt[Ht];w.format!==wi?jt!==null?k?bt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ht,0,0,le.width,le.height,jt,le.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ht,he,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ht,0,0,le.width,le.height,jt,At,le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ht,he,le.width,le.height,0,jt,At,le.data)}}}else{if(dt=w.mipmaps,k&&_t){dt.length>0&&Nt++;const ct=Le(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,he,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(gt){k?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Ct[ct].width,Ct[ct].height,jt,At,Ct[ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,he,Ct[ct].width,Ct[ct].height,0,jt,At,Ct[ct].data);for(let Ht=0;Ht<dt.length;Ht++){const Oe=dt[Ht].image[ct].image;k?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ht+1,0,0,Oe.width,Oe.height,jt,At,Oe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ht+1,he,Oe.width,Oe.height,0,jt,At,Oe.data)}}else{k?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,jt,At,Ct[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,he,jt,At,Ct[ct]);for(let Ht=0;Ht<dt.length;Ht++){const le=dt[Ht];k?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ht+1,0,0,jt,At,le.image[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ht+1,he,jt,At,le.image[ct])}}}g(w)&&m(n.TEXTURE_CUBE_MAP),nt.__version=ft.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function st(D,w,q,rt,ft,nt){const Bt=s.convert(q.format,q.colorSpace),vt=s.convert(q.type),Xt=b(q.internalFormat,Bt,vt,q.colorSpace),Yt=i.get(w),gt=i.get(q);if(gt.__renderTarget=w,!Yt.__hasExternalTextures){const Ct=Math.max(1,w.width>>nt),te=Math.max(1,w.height>>nt);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,nt,Xt,Ct,te,w.depth,0,Bt,vt,null):e.texImage2D(ft,nt,Xt,Ct,te,0,Bt,vt,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),Mt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,ft,gt.__webglTexture,0,Gt(w)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,ft,gt.__webglTexture,nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(D,w,q){if(n.bindRenderbuffer(n.RENDERBUFFER,D),w.depthBuffer){const rt=w.depthTexture,ft=rt&&rt.isDepthTexture?rt.type:null,nt=x(w.stencilBuffer,ft),Bt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=Gt(w);Mt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt,nt,w.width,w.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt,nt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,nt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Bt,n.RENDERBUFFER,D)}else{const rt=w.textures;for(let ft=0;ft<rt.length;ft++){const nt=rt[ft],Bt=s.convert(nt.format,nt.colorSpace),vt=s.convert(nt.type),Xt=b(nt.internalFormat,Bt,vt,nt.colorSpace),Yt=Gt(w);q&&Mt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt,Xt,w.width,w.height):Mt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt,Xt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Xt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ut(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const rt=i.get(w.depthTexture);rt.__renderTarget=w,(!rt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),F(w.depthTexture,0);const ft=rt.__webglTexture,nt=Gt(w);if(w.depthTexture.format===Fa)Mt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0);else if(w.depthTexture.format===za)Mt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function pt(D){const w=i.get(D),q=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){const rt=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),rt){const ft=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,rt.removeEventListener("dispose",ft)};rt.addEventListener("dispose",ft),w.__depthDisposeCallback=ft}w.__boundDepthTexture=rt}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const rt=D.texture.mipmaps;rt&&rt.length>0?ut(w.__webglFramebuffer[0],D):ut(w.__webglFramebuffer,D)}else if(q){w.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[rt]),w.__webglDepthbuffer[rt]===void 0)w.__webglDepthbuffer[rt]=n.createRenderbuffer(),xt(w.__webglDepthbuffer[rt],D,!1);else{const ft=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=w.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,nt)}}else{const rt=D.texture.mipmaps;if(rt&&rt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),xt(w.__webglDepthbuffer,D,!1);else{const ft=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,nt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(D,w,q){const rt=i.get(D);w!==void 0&&st(rt.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&pt(D)}function U(D){const w=D.texture,q=i.get(D),rt=i.get(w);D.addEventListener("dispose",R);const ft=D.textures,nt=D.isWebGLCubeRenderTarget===!0,Bt=ft.length>1;if(Bt||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=w.version,o.memory.textures++),nt){q.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer[vt]=[];for(let Xt=0;Xt<w.mipmaps.length;Xt++)q.__webglFramebuffer[vt][Xt]=n.createFramebuffer()}else q.__webglFramebuffer[vt]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer=[];for(let vt=0;vt<w.mipmaps.length;vt++)q.__webglFramebuffer[vt]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Bt)for(let vt=0,Xt=ft.length;vt<Xt;vt++){const Yt=i.get(ft[vt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&Mt(D)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let vt=0;vt<ft.length;vt++){const Xt=ft[vt];q.__webglColorRenderbuffer[vt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[vt]);const Yt=s.convert(Xt.format,Xt.colorSpace),gt=s.convert(Xt.type),Ct=b(Xt.internalFormat,Yt,gt,Xt.colorSpace,D.isXRRenderTarget===!0),te=Gt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,Ct,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,q.__webglColorRenderbuffer[vt])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),xt(q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(nt){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),Pt(n.TEXTURE_CUBE_MAP,w);for(let vt=0;vt<6;vt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Xt=0;Xt<w.mipmaps.length;Xt++)st(q.__webglFramebuffer[vt][Xt],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt);else st(q.__webglFramebuffer[vt],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);g(w)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let vt=0,Xt=ft.length;vt<Xt;vt++){const Yt=ft[vt],gt=i.get(Yt);let Ct=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ct=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ct,gt.__webglTexture),Pt(Ct,Yt),st(q.__webglFramebuffer,D,Yt,n.COLOR_ATTACHMENT0+vt,Ct,0),g(Yt)&&m(Ct)}e.unbindTexture()}else{let vt=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(vt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,rt.__webglTexture),Pt(vt,w),w.mipmaps&&w.mipmaps.length>0)for(let Xt=0;Xt<w.mipmaps.length;Xt++)st(q.__webglFramebuffer[Xt],D,w,n.COLOR_ATTACHMENT0,vt,Xt);else st(q.__webglFramebuffer,D,w,n.COLOR_ATTACHMENT0,vt,0);g(w)&&m(vt),e.unbindTexture()}D.depthBuffer&&pt(D)}function Kt(D){const w=D.textures;for(let q=0,rt=w.length;q<rt;q++){const ft=w[q];if(g(ft)){const nt=M(D),Bt=i.get(ft).__webglTexture;e.bindTexture(nt,Bt),m(nt),e.unbindTexture()}}}const Ut=[],kt=[];function ht(D){if(D.samples>0){if(Mt(D)===!1){const w=D.textures,q=D.width,rt=D.height;let ft=n.COLOR_BUFFER_BIT;const nt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Bt=i.get(D),vt=w.length>1;if(vt)for(let Yt=0;Yt<w.length;Yt++)e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer);const Xt=D.texture.mipmaps;Xt&&Xt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Yt=0;Yt<w.length;Yt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),vt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[Yt]);const gt=i.get(w[Yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,gt,0)}n.blitFramebuffer(0,0,q,rt,0,0,q,rt,ft,n.NEAREST),c===!0&&(Ut.length=0,kt.length=0,Ut.push(n.COLOR_ATTACHMENT0+Yt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Ut.push(nt),kt.push(nt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,kt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ut))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),vt)for(let Yt=0;Yt<w.length;Yt++){e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Yt,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[Yt]);const gt=i.get(w[Yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Yt,n.TEXTURE_2D,gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const w=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Gt(D){return Math.min(r.maxSamples,D.samples)}function Mt(D){const w=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ft(D){const w=o.render.frame;f.get(D)!==w&&(f.set(D,w),D.update())}function Te(D,w){const q=D.colorSpace,rt=D.format,ft=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==jo&&q!==Rr&&(Ee.getTransfer(q)===Ie?(rt!==wi||ft!==Gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),w}function Le(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=$,this.setTextureCube=B,this.rebindTextures=Wt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=Mt}function E6(n,t){function e(i,r=Rr){let s;const o=Ee.getTransfer(r);if(i===Gi)return n.UNSIGNED_BYTE;if(i===h1)return n.UNSIGNED_SHORT_4_4_4_4;if(i===d1)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ud)return n.BYTE;if(i===Id)return n.SHORT;if(i===Ia)return n.UNSIGNED_SHORT;if(i===u1)return n.INT;if(i===Vs)return n.UNSIGNED_INT;if(i===rr)return n.FLOAT;if(i===js)return n.HALF_FLOAT;if(i===zd)return n.ALPHA;if(i===Od)return n.RGB;if(i===wi)return n.RGBA;if(i===Fa)return n.DEPTH_COMPONENT;if(i===za)return n.DEPTH_STENCIL;if(i===p1)return n.RED;if(i===m1)return n.RED_INTEGER;if(i===kd)return n.RG;if(i===g1)return n.RG_INTEGER;if(i===_1)return n.RGBA_INTEGER;if(i===X0||i===q0||i===Y0||i===j0)if(o===Ie)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===X0)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===q0)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Y0)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===j0)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===X0)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===q0)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Y0)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===j0)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ff||i===uf||i===hf||i===df)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ff)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===df)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pf||i===mf||i===gf)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===pf||i===mf)return o===Ie?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===gf)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===_f||i===xf||i===vf||i===Mf||i===yf||i===bf||i===Sf||i===wf||i===Ef||i===Tf||i===Af||i===Rf||i===Cf||i===Pf)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===_f)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xf)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vf)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mf)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yf)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bf)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sf)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wf)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ef)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tf)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Af)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rf)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cf)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Pf)return o===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Df||i===Lf||i===Uf)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Df)return o===Ie?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===If||i===Nf||i===Ff||i===zf)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===If)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Nf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ff)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Na?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const T6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A6=`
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

}`;class R6{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Jd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Jn({vertexShader:T6,fragmentShader:A6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ke(new _i(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class C6 extends ia{constructor(t,e){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,f=null,u=null,h=null,d=null,p=null;const _=typeof XRWebGLBinding<"u",g=new R6,m={},M=e.getContextAttributes();let b=null,x=null;const T=[],E=[],R=new Lt;let S=null;const y=new pi;y.viewport=new Pe;const v=new pi;v.viewport=new Pe;const C=[y,v],L=new Km;let I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let G=T[H];return G===void 0&&(G=new Sl,T[H]=G),G.getTargetRaySpace()},this.getControllerGrip=function(H){let G=T[H];return G===void 0&&(G=new Sl,T[H]=G),G.getGripSpace()},this.getHand=function(H){let G=T[H];return G===void 0&&(G=new Sl,T[H]=G),G.getHandSpace()};function F(H){const G=E.indexOf(H.inputSource);if(G===-1)return;const st=T[G];st!==void 0&&(st.update(H.inputSource,H.frame,l||o),st.dispatchEvent({type:H.type,data:H.inputSource}))}function O(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",$);for(let H=0;H<T.length;H++){const G=E[H];G!==null&&(E[H]=null,T[H].disconnect(G))}I=null,z=null,g.reset();for(const H in m)delete m[H];t.setRenderTarget(b),d=null,h=null,u=null,r=null,x=null,et.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(b=t.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",O),r.addEventListener("inputsourceschange",$),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,xt=null,ut=null;M.depth&&(ut=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=M.stencil?za:Fa,xt=M.stencil?Na:Vs);const pt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(pt),r.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),x=new Fr(h.textureWidth,h.textureHeight,{format:wi,type:Gi,depthTexture:new T1(h.textureWidth,h.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const st={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,st),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Fr(d.framebufferWidth,d.framebufferHeight,{format:wi,type:Gi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),et.setContext(r),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(H){for(let G=0;G<H.removed.length;G++){const st=H.removed[G],xt=E.indexOf(st);xt>=0&&(E[xt]=null,T[xt].disconnect(st))}for(let G=0;G<H.added.length;G++){const st=H.added[G];let xt=E.indexOf(st);if(xt===-1){for(let pt=0;pt<T.length;pt++)if(pt>=E.length){E.push(st),xt=pt;break}else if(E[pt]===null){E[pt]=st,xt=pt;break}if(xt===-1)break}const ut=T[xt];ut&&ut.connect(st)}}const B=new N,Y=new N;function ot(H,G,st){B.setFromMatrixPosition(G.matrixWorld),Y.setFromMatrixPosition(st.matrixWorld);const xt=B.distanceTo(Y),ut=G.projectionMatrix.elements,pt=st.projectionMatrix.elements,Wt=ut[14]/(ut[10]-1),U=ut[14]/(ut[10]+1),Kt=(ut[9]+1)/ut[5],Ut=(ut[9]-1)/ut[5],kt=(ut[8]-1)/ut[0],ht=(pt[8]+1)/pt[0],Gt=Wt*kt,Mt=Wt*ht,Ft=xt/(-kt+ht),Te=Ft*-kt;if(G.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Te),H.translateZ(Ft),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),ut[10]===-1)H.projectionMatrix.copy(G.projectionMatrix),H.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{const Le=Wt+Ft,D=U+Ft,w=Gt-Te,q=Mt+(xt-Te),rt=Kt*U/D*Le,ft=Ut*U/D*Le;H.projectionMatrix.makePerspective(w,q,rt,ft,Le,D),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function lt(H,G){G===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(G.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let G=H.near,st=H.far;g.texture!==null&&(g.depthNear>0&&(G=g.depthNear),g.depthFar>0&&(st=g.depthFar)),L.near=v.near=y.near=G,L.far=v.far=y.far=st,(I!==L.near||z!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,z=L.far),L.layers.mask=H.layers.mask|6,y.layers.mask=L.layers.mask&3,v.layers.mask=L.layers.mask&5;const xt=H.parent,ut=L.cameras;lt(L,xt);for(let pt=0;pt<ut.length;pt++)lt(ut[pt],xt);ut.length===2?ot(L,y,v):L.projectionMatrix.copy(y.projectionMatrix),Pt(H,L,xt)};function Pt(H,G,st){st===null?H.matrix.copy(G.matrixWorld):(H.matrix.copy(st.matrixWorld),H.matrix.invert(),H.matrix.multiply(G.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(G.projectionMatrix),H.projectionMatrixInverse.copy(G.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Oa*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(H){c=H,h!==null&&(h.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(H){return m[H]};let Ot=null;function K(H,G){if(f=G.getViewerPose(l||o),p=G,f!==null){const st=f.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let xt=!1;st.length!==L.cameras.length&&(L.cameras.length=0,xt=!0);for(let U=0;U<st.length;U++){const Kt=st[U];let Ut=null;if(d!==null)Ut=d.getViewport(Kt);else{const ht=u.getViewSubImage(h,Kt);Ut=ht.viewport,U===0&&(t.setRenderTargetTextures(x,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(x))}let kt=C[U];kt===void 0&&(kt=new pi,kt.layers.enable(U),kt.viewport=new Pe,C[U]=kt),kt.matrix.fromArray(Kt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Kt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),U===0&&(L.matrix.copy(kt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),xt===!0&&L.cameras.push(kt)}const ut=r.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const U=u.getDepthInformation(st[0]);U&&U.isValid&&U.texture&&g.init(U,r.renderState)}if(ut&&ut.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let U=0;U<st.length;U++){const Kt=st[U].camera;if(Kt){let Ut=m[Kt];Ut||(Ut=new Jd,m[Kt]=Ut);const kt=u.getCameraImage(Kt);Ut.sourceTexture=kt}}}}for(let st=0;st<T.length;st++){const xt=E[st],ut=T[st];xt!==null&&ut!==void 0&&ut.update(xt,G,l||o)}Ot&&Ot(H,G),G.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:G}),p=null}const et=new np;et.setAnimationLoop(K),this.setAnimationLoop=function(H){Ot=H},this.dispose=function(){}}}const bs=new Wi,P6=new ae;function D6(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,qd(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,M,b,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),f(g,m)):m.isMeshStandardMaterial?(s(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,x)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),_(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,M,b):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Zn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Zn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const M=t.get(m),b=M.envMap,x=M.envMapRotation;b&&(g.envMap.value=b,bs.copy(x),bs.x*=-1,bs.y*=-1,bs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),g.envMapRotation.value.setFromMatrix4(P6.makeRotationFromEuler(bs)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,M,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function L6(n,t,e,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,b){const x=b.program;i.uniformBlockBinding(M,x)}function l(M,b){let x=r[M.id];x===void 0&&(p(M),x=f(M),r[M.id]=x,M.addEventListener("dispose",g));const T=b.program;i.updateUBOMapping(M,T);const E=t.render.frame;s[M.id]!==E&&(h(M),s[M.id]=E)}function f(M){const b=u();M.__bindingPointIndex=b;const x=n.createBuffer(),T=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,x),x}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const b=r[M.id],x=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,R=x.length;E<R;E++){const S=Array.isArray(x[E])?x[E]:[x[E]];for(let y=0,v=S.length;y<v;y++){const C=S[y];if(d(C,E,y,T)===!0){const L=C.__offset,I=Array.isArray(C.value)?C.value:[C.value];let z=0;for(let F=0;F<I.length;F++){const O=I[F],$=_(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,L+z,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,z),z+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,b,x,T){const E=M.value,R=b+"_"+x;if(T[R]===void 0)return typeof E=="number"||typeof E=="boolean"?T[R]=E:T[R]=E.clone(),!0;{const S=T[R];if(typeof E=="number"||typeof E=="boolean"){if(S!==E)return T[R]=E,!0}else if(S.equals(E)===!1)return S.copy(E),!0}return!1}function p(M){const b=M.uniforms;let x=0;const T=16;for(let R=0,S=b.length;R<S;R++){const y=Array.isArray(b[R])?b[R]:[b[R]];for(let v=0,C=y.length;v<C;v++){const L=y[v],I=Array.isArray(L.value)?L.value:[L.value];for(let z=0,F=I.length;z<F;z++){const O=I[z],$=_(O),B=x%T,Y=B%$.boundary,ot=B+Y;x+=Y,ot!==0&&T-ot<$.storage&&(x+=T-ot),L.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=$.storage}}}const E=x%T;return E>0&&(x+=T-E),M.__size=x,M.__cache={},this}function _(M){const b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function g(M){const b=M.target;b.removeEventListener("dispose",g);const x=o.indexOf(b.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function m(){for(const M in r)n.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:c,update:l,dispose:m}}class U6{constructor(t={}){const{canvas:e=V3(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),_=new Int32Array(4);let g=null,m=null;const M=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=Hn;let E=0,R=0,S=null,y=-1,v=null;const C=new Pe,L=new Pe;let I=null;const z=new wt(0);let F=0,O=e.width,$=e.height,B=1,Y=null,ot=null;const lt=new Pe(0,0,O,$),Pt=new Pe(0,0,O,$);let Ot=!1;const K=new ra;let et=!1,H=!1;const G=new ae,st=new N,xt=new Pe,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pt=!1;function Wt(){return S===null?B:1}let U=i;function Kt(A,V){return e.getContext(A,V)}try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${f1}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),U===null){const V="webgl2";if(U=Kt(V,A),U===null)throw Kt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ut,kt,ht,Gt,Mt,Ft,Te,Le,D,w,q,rt,ft,nt,Bt,vt,Xt,Yt,gt,Ct,te,jt,At,he;function k(){Ut=new G5(U),Ut.init(),jt=new E6(U,Ut),kt=new F5(U,Ut,t,jt),ht=new S6(U,Ut),kt.reversedDepthBuffer&&h&&ht.buffers.depth.setReversed(!0),Gt=new q5(U),Mt=new f6,Ft=new w6(U,Ut,ht,Mt,kt,jt,Gt),Te=new O5(x),Le=new V5(x),D=new Jm(U),At=new I5(U,D),w=new W5(U,D,Gt,At),q=new j5(U,w,D,Gt),gt=new Y5(U,kt,Ft),vt=new z5(Mt),rt=new l6(x,Te,Le,Ut,kt,At,vt),ft=new D6(x,Mt),nt=new h6,Bt=new x6(Ut),Yt=new U5(x,Te,Le,ht,q,d,c),Xt=new y6(x,q,kt),he=new L6(U,Gt,kt,ht),Ct=new N5(U,Ut,Gt),te=new X5(U,Ut,Gt),Gt.programs=rt.programs,x.capabilities=kt,x.extensions=Ut,x.properties=Mt,x.renderLists=nt,x.shadowMap=Xt,x.state=ht,x.info=Gt}k();const _t=new C6(x,U);this.xr=_t,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const A=Ut.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ut.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(A){A!==void 0&&(B=A,this.setSize(O,$,!1))},this.getSize=function(A){return A.set(O,$)},this.setSize=function(A,V,Z=!0){if(_t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=A,$=V,e.width=Math.floor(A*B),e.height=Math.floor(V*B),Z===!0&&(e.style.width=A+"px",e.style.height=V+"px"),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(O*B,$*B).floor()},this.setDrawingBufferSize=function(A,V,Z){O=A,$=V,B=Z,e.width=Math.floor(A*Z),e.height=Math.floor(V*Z),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(lt)},this.setViewport=function(A,V,Z,tt){A.isVector4?lt.set(A.x,A.y,A.z,A.w):lt.set(A,V,Z,tt),ht.viewport(C.copy(lt).multiplyScalar(B).round())},this.getScissor=function(A){return A.copy(Pt)},this.setScissor=function(A,V,Z,tt){A.isVector4?Pt.set(A.x,A.y,A.z,A.w):Pt.set(A,V,Z,tt),ht.scissor(L.copy(Pt).multiplyScalar(B).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(A){ht.setScissorTest(Ot=A)},this.setOpaqueSort=function(A){Y=A},this.setTransparentSort=function(A){ot=A},this.getClearColor=function(A){return A.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor(...arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,Z=!0){let tt=0;if(A){let W=!1;if(S!==null){const mt=S.texture.format;W=mt===_1||mt===g1||mt===m1}if(W){const mt=S.texture.type,Rt=mt===Gi||mt===Vs||mt===Ia||mt===Na||mt===h1||mt===d1,zt=Yt.getClearColor(),Dt=Yt.getClearAlpha(),Qt=zt.r,ie=zt.g,$t=zt.b;Rt?(p[0]=Qt,p[1]=ie,p[2]=$t,p[3]=Dt,U.clearBufferuiv(U.COLOR,0,p)):(_[0]=Qt,_[1]=ie,_[2]=$t,_[3]=Dt,U.clearBufferiv(U.COLOR,0,_))}else tt|=U.COLOR_BUFFER_BIT}V&&(tt|=U.DEPTH_BUFFER_BIT),Z&&(tt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Yt.dispose(),nt.dispose(),Bt.dispose(),Mt.dispose(),Te.dispose(),Le.dispose(),q.dispose(),At.dispose(),he.dispose(),rt.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",$i),_t.removeEventListener("sessionend",_u),ms.stop()};function bt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const A=Gt.autoReset,V=Xt.enabled,Z=Xt.autoUpdate,tt=Xt.needsUpdate,W=Xt.type;k(),Gt.autoReset=A,Xt.enabled=V,Xt.autoUpdate=Z,Xt.needsUpdate=tt,Xt.type=W}function dt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ct(A){const V=A.target;V.removeEventListener("dispose",ct),Ht(V)}function Ht(A){le(A),Mt.remove(A)}function le(A){const V=Mt.get(A).programs;V!==void 0&&(V.forEach(function(Z){rt.releaseProgram(Z)}),A.isShaderMaterial&&rt.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,Z,tt,W,mt){V===null&&(V=ut);const Rt=W.isMesh&&W.matrixWorld.determinant()<0,zt=I2(A,V,Z,tt,W);ht.setMaterial(tt,Rt);let Dt=Z.index,Qt=1;if(tt.wireframe===!0){if(Dt=w.getWireframeAttribute(Z),Dt===void 0)return;Qt=2}const ie=Z.drawRange,$t=Z.attributes.position;let _e=ie.start*Qt,Ue=(ie.start+ie.count)*Qt;mt!==null&&(_e=Math.max(_e,mt.start*Qt),Ue=Math.min(Ue,(mt.start+mt.count)*Qt)),Dt!==null?(_e=Math.max(_e,0),Ue=Math.min(Ue,Dt.count)):$t!=null&&(_e=Math.max(_e,0),Ue=Math.min(Ue,$t.count));const Qe=Ue-_e;if(Qe<0||Qe===1/0)return;At.setup(W,tt,zt,Z,Dt);let Be,Fe=Ct;if(Dt!==null&&(Be=D.get(Dt),Fe=te,Fe.setIndex(Be)),W.isMesh)tt.wireframe===!0?(ht.setLineWidth(tt.wireframeLinewidth*Wt()),Fe.setMode(U.LINES)):Fe.setMode(U.TRIANGLES);else if(W.isLine){let Zt=tt.linewidth;Zt===void 0&&(Zt=1),ht.setLineWidth(Zt*Wt()),W.isLineSegments?Fe.setMode(U.LINES):W.isLineLoop?Fe.setMode(U.LINE_LOOP):Fe.setMode(U.LINE_STRIP)}else W.isPoints?Fe.setMode(U.POINTS):W.isSprite&&Fe.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Ba("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Fe.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Ut.get("WEBGL_multi_draw"))Fe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Zt=W._multiDrawStarts,Xe=W._multiDrawCounts,we=W._multiDrawCount,ai=Dt?D.get(Dt).bytesPerElement:1,to=Mt.get(tt).currentProgram.getUniforms();for(let ci=0;ci<we;ci++)to.setValue(U,"_gl_DrawID",ci),Fe.render(Zt[ci]/ai,Xe[ci])}else if(W.isInstancedMesh)Fe.renderInstances(_e,Qe,W.count);else if(Z.isInstancedBufferGeometry){const Zt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Xe=Math.min(Z.instanceCount,Zt);Fe.renderInstances(_e,Qe,Xe)}else Fe.render(_e,Qe)};function Oe(A,V,Z){A.transparent===!0&&A.side===Tn&&A.forceSinglePass===!1?(A.side=Zn,A.needsUpdate=!0,n0(A,V,Z),A.side=Nr,A.needsUpdate=!0,n0(A,V,Z),A.side=Tn):n0(A,V,Z)}this.compile=function(A,V,Z=null){Z===null&&(Z=A),m=Bt.get(Z),m.init(V),b.push(m),Z.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),A!==Z&&A.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();const tt=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const mt=W.material;if(mt)if(Array.isArray(mt))for(let Rt=0;Rt<mt.length;Rt++){const zt=mt[Rt];Oe(zt,Z,W),tt.add(zt)}else Oe(mt,Z,W),tt.add(mt)}),m=b.pop(),tt},this.compileAsync=function(A,V,Z=null){const tt=this.compile(A,V,Z);return new Promise(W=>{function mt(){if(tt.forEach(function(Rt){Mt.get(Rt).currentProgram.isReady()&&tt.delete(Rt)}),tt.size===0){W(A);return}setTimeout(mt,10)}Ut.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Re=null;function mr(A){Re&&Re(A)}function $i(){ms.stop()}function _u(){ms.start()}const ms=new np;ms.setAnimationLoop(mr),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(A){Re=A,_t.setAnimationLoop(A),A===null?ms.stop():ms.start()},_t.addEventListener("sessionstart",$i),_t.addEventListener("sessionend",_u),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(V),V=_t.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,V,S),m=Bt.get(A,b.length),m.init(V),b.push(m),G.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),K.setFromProjectionMatrix(G,sr,V.reversedDepth),H=this.localClippingEnabled,et=vt.init(this.clippingPlanes,H),g=nt.get(A,M.length),g.init(),M.push(g),_t.enabled===!0&&_t.isPresenting===!0){const mt=x.xr.getDepthSensingMesh();mt!==null&&tl(mt,V,-1/0,x.sortObjects)}tl(A,V,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(Y,ot),pt=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,pt&&Yt.addToRenderList(g,A),this.info.render.frame++,et===!0&&vt.beginShadows();const Z=m.state.shadowsArray;Xt.render(Z,A,V),et===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=g.opaque,W=g.transmissive;if(m.setupLights(),V.isArrayCamera){const mt=V.cameras;if(W.length>0)for(let Rt=0,zt=mt.length;Rt<zt;Rt++){const Dt=mt[Rt];vu(tt,W,A,Dt)}pt&&Yt.render(A);for(let Rt=0,zt=mt.length;Rt<zt;Rt++){const Dt=mt[Rt];xu(g,A,Dt,Dt.viewport)}}else W.length>0&&vu(tt,W,A,V),pt&&Yt.render(A),xu(g,A,V);S!==null&&R===0&&(Ft.updateMultisampleRenderTarget(S),Ft.updateRenderTargetMipmap(S)),A.isScene===!0&&A.onAfterRender(x,A,V),At.resetDefaultState(),y=-1,v=null,b.pop(),b.length>0?(m=b[b.length-1],et===!0&&vt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function tl(A,V,Z,tt){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||K.intersectsSprite(A)){tt&&xt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(G);const Rt=q.update(A),zt=A.material;zt.visible&&g.push(A,Rt,zt,Z,xt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||K.intersectsObject(A))){const Rt=q.update(A),zt=A.material;if(tt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),xt.copy(A.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),xt.copy(Rt.boundingSphere.center)),xt.applyMatrix4(A.matrixWorld).applyMatrix4(G)),Array.isArray(zt)){const Dt=Rt.groups;for(let Qt=0,ie=Dt.length;Qt<ie;Qt++){const $t=Dt[Qt],_e=zt[$t.materialIndex];_e&&_e.visible&&g.push(A,Rt,_e,Z,xt.z,$t)}}else zt.visible&&g.push(A,Rt,zt,Z,xt.z,null)}}const mt=A.children;for(let Rt=0,zt=mt.length;Rt<zt;Rt++)tl(mt[Rt],V,Z,tt)}function xu(A,V,Z,tt){const W=A.opaque,mt=A.transmissive,Rt=A.transparent;m.setupLightsView(Z),et===!0&&vt.setGlobalState(x.clippingPlanes,Z),tt&&ht.viewport(C.copy(tt)),W.length>0&&e0(W,V,Z),mt.length>0&&e0(mt,V,Z),Rt.length>0&&e0(Rt,V,Z),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function vu(A,V,Z,tt){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[tt.id]===void 0&&(m.state.transmissionRenderTarget[tt.id]=new Fr(1,1,{generateMipmaps:!0,type:Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float")?js:Gi,minFilter:Zr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));const mt=m.state.transmissionRenderTarget[tt.id],Rt=tt.viewport||C;mt.setSize(Rt.z*x.transmissionResolutionScale,Rt.w*x.transmissionResolutionScale);const zt=x.getRenderTarget(),Dt=x.getActiveCubeFace(),Qt=x.getActiveMipmapLevel();x.setRenderTarget(mt),x.getClearColor(z),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),pt&&Yt.render(Z);const ie=x.toneMapping;x.toneMapping=ns;const $t=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),m.setupLightsView(tt),et===!0&&vt.setGlobalState(x.clippingPlanes,tt),e0(A,Z,tt),Ft.updateMultisampleRenderTarget(mt),Ft.updateRenderTargetMipmap(mt),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let _e=!1;for(let Ue=0,Qe=V.length;Ue<Qe;Ue++){const Be=V[Ue],Fe=Be.object,Zt=Be.geometry,Xe=Be.material,we=Be.group;if(Xe.side===Tn&&Fe.layers.test(tt.layers)){const ai=Xe.side;Xe.side=Zn,Xe.needsUpdate=!0,Mu(Fe,Z,tt,Zt,Xe,we),Xe.side=ai,Xe.needsUpdate=!0,_e=!0}}_e===!0&&(Ft.updateMultisampleRenderTarget(mt),Ft.updateRenderTargetMipmap(mt))}x.setRenderTarget(zt,Dt,Qt),x.setClearColor(z,F),$t!==void 0&&(tt.viewport=$t),x.toneMapping=ie}function e0(A,V,Z){const tt=V.isScene===!0?V.overrideMaterial:null;for(let W=0,mt=A.length;W<mt;W++){const Rt=A[W],zt=Rt.object,Dt=Rt.geometry,Qt=Rt.group;let ie=Rt.material;ie.allowOverride===!0&&tt!==null&&(ie=tt),zt.layers.test(Z.layers)&&Mu(zt,V,Z,Dt,ie,Qt)}}function Mu(A,V,Z,tt,W,mt){A.onBeforeRender(x,V,Z,tt,W,mt),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(x,V,Z,tt,A,mt),W.transparent===!0&&W.side===Tn&&W.forceSinglePass===!1?(W.side=Zn,W.needsUpdate=!0,x.renderBufferDirect(Z,V,tt,W,A,mt),W.side=Nr,W.needsUpdate=!0,x.renderBufferDirect(Z,V,tt,W,A,mt),W.side=Tn):x.renderBufferDirect(Z,V,tt,W,A,mt),A.onAfterRender(x,V,Z,tt,W,mt)}function n0(A,V,Z){V.isScene!==!0&&(V=ut);const tt=Mt.get(A),W=m.state.lights,mt=m.state.shadowsArray,Rt=W.state.version,zt=rt.getParameters(A,W.state,mt,V,Z),Dt=rt.getProgramCacheKey(zt);let Qt=tt.programs;tt.environment=A.isMeshStandardMaterial?V.environment:null,tt.fog=V.fog,tt.envMap=(A.isMeshStandardMaterial?Le:Te).get(A.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Qt===void 0&&(A.addEventListener("dispose",ct),Qt=new Map,tt.programs=Qt);let ie=Qt.get(Dt);if(ie!==void 0){if(tt.currentProgram===ie&&tt.lightsStateVersion===Rt)return bu(A,zt),ie}else zt.uniforms=rt.getUniforms(A),A.onBeforeCompile(zt,x),ie=rt.acquireProgram(zt,Dt),Qt.set(Dt,ie),tt.uniforms=zt.uniforms;const $t=tt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&($t.clippingPlanes=vt.uniform),bu(A,zt),tt.needsLights=F2(A),tt.lightsStateVersion=Rt,tt.needsLights&&($t.ambientLightColor.value=W.state.ambient,$t.lightProbe.value=W.state.probe,$t.directionalLights.value=W.state.directional,$t.directionalLightShadows.value=W.state.directionalShadow,$t.spotLights.value=W.state.spot,$t.spotLightShadows.value=W.state.spotShadow,$t.rectAreaLights.value=W.state.rectArea,$t.ltc_1.value=W.state.rectAreaLTC1,$t.ltc_2.value=W.state.rectAreaLTC2,$t.pointLights.value=W.state.point,$t.pointLightShadows.value=W.state.pointShadow,$t.hemisphereLights.value=W.state.hemi,$t.directionalShadowMap.value=W.state.directionalShadowMap,$t.directionalShadowMatrix.value=W.state.directionalShadowMatrix,$t.spotShadowMap.value=W.state.spotShadowMap,$t.spotLightMatrix.value=W.state.spotLightMatrix,$t.spotLightMap.value=W.state.spotLightMap,$t.pointShadowMap.value=W.state.pointShadowMap,$t.pointShadowMatrix.value=W.state.pointShadowMatrix),tt.currentProgram=ie,tt.uniformsList=null,ie}function yu(A){if(A.uniformsList===null){const V=A.currentProgram.getUniforms();A.uniformsList=$0.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function bu(A,V){const Z=Mt.get(A);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function I2(A,V,Z,tt,W){V.isScene!==!0&&(V=ut),Ft.resetTextureUnits();const mt=V.fog,Rt=tt.isMeshStandardMaterial?V.environment:null,zt=S===null?x.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:jo,Dt=(tt.isMeshStandardMaterial?Le:Te).get(tt.envMap||Rt),Qt=tt.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ie=!!Z.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),$t=!!Z.morphAttributes.position,_e=!!Z.morphAttributes.normal,Ue=!!Z.morphAttributes.color;let Qe=ns;tt.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Qe=x.toneMapping);const Be=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Fe=Be!==void 0?Be.length:0,Zt=Mt.get(tt),Xe=m.state.lights;if(et===!0&&(H===!0||A!==v)){const Xn=A===v&&tt.id===y;vt.setState(tt,A,Xn)}let we=!1;tt.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==Xe.state.version||Zt.outputColorSpace!==zt||W.isBatchedMesh&&Zt.batching===!1||!W.isBatchedMesh&&Zt.batching===!0||W.isBatchedMesh&&Zt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Zt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Zt.instancing===!1||!W.isInstancedMesh&&Zt.instancing===!0||W.isSkinnedMesh&&Zt.skinning===!1||!W.isSkinnedMesh&&Zt.skinning===!0||W.isInstancedMesh&&Zt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Zt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Zt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Zt.instancingMorph===!1&&W.morphTexture!==null||Zt.envMap!==Dt||tt.fog===!0&&Zt.fog!==mt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==vt.numPlanes||Zt.numIntersection!==vt.numIntersection)||Zt.vertexAlphas!==Qt||Zt.vertexTangents!==ie||Zt.morphTargets!==$t||Zt.morphNormals!==_e||Zt.morphColors!==Ue||Zt.toneMapping!==Qe||Zt.morphTargetsCount!==Fe)&&(we=!0):(we=!0,Zt.__version=tt.version);let ai=Zt.currentProgram;we===!0&&(ai=n0(tt,V,W));let to=!1,ci=!1,la=!1;const qe=ai.getUniforms(),vi=Zt.uniforms;if(ht.useProgram(ai.program)&&(to=!0,ci=!0,la=!0),tt.id!==y&&(y=tt.id,ci=!0),to||v!==A){ht.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),qe.setValue(U,"projectionMatrix",A.projectionMatrix),qe.setValue(U,"viewMatrix",A.matrixWorldInverse);const ei=qe.map.cameraPosition;ei!==void 0&&ei.setValue(U,st.setFromMatrixPosition(A.matrixWorld)),kt.logarithmicDepthBuffer&&qe.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&qe.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),v!==A&&(v=A,ci=!0,la=!0)}if(W.isSkinnedMesh){qe.setOptional(U,W,"bindMatrix"),qe.setOptional(U,W,"bindMatrixInverse");const Xn=W.skeleton;Xn&&(Xn.boneTexture===null&&Xn.computeBoneTexture(),qe.setValue(U,"boneTexture",Xn.boneTexture,Ft))}W.isBatchedMesh&&(qe.setOptional(U,W,"batchingTexture"),qe.setValue(U,"batchingTexture",W._matricesTexture,Ft),qe.setOptional(U,W,"batchingIdTexture"),qe.setValue(U,"batchingIdTexture",W._indirectTexture,Ft),qe.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&qe.setValue(U,"batchingColorTexture",W._colorsTexture,Ft));const Mi=Z.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&gt.update(W,Z,ai),(ci||Zt.receiveShadow!==W.receiveShadow)&&(Zt.receiveShadow=W.receiveShadow,qe.setValue(U,"receiveShadow",W.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(vi.envMap.value=Dt,vi.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&V.environment!==null&&(vi.envMapIntensity.value=V.environmentIntensity),ci&&(qe.setValue(U,"toneMappingExposure",x.toneMappingExposure),Zt.needsLights&&N2(vi,la),mt&&tt.fog===!0&&ft.refreshFogUniforms(vi,mt),ft.refreshMaterialUniforms(vi,tt,B,$,m.state.transmissionRenderTarget[A.id]),$0.upload(U,yu(Zt),vi,Ft)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&($0.upload(U,yu(Zt),vi,Ft),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&qe.setValue(U,"center",W.center),qe.setValue(U,"modelViewMatrix",W.modelViewMatrix),qe.setValue(U,"normalMatrix",W.normalMatrix),qe.setValue(U,"modelMatrix",W.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const Xn=tt.uniformsGroups;for(let ei=0,el=Xn.length;ei<el;ei++){const gs=Xn[ei];he.update(gs,ai),he.bind(gs,ai)}}return ai}function N2(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function F2(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(A,V,Z){const tt=Mt.get(A);tt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Mt.get(A.texture).__webglTexture=V,Mt.get(A.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:Z,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){const Z=Mt.get(A);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};const z2=U.createFramebuffer();this.setRenderTarget=function(A,V=0,Z=0){S=A,E=V,R=Z;let tt=!0,W=null,mt=!1,Rt=!1;if(A){const Dt=Mt.get(A);if(Dt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(U.FRAMEBUFFER,null),tt=!1;else if(Dt.__webglFramebuffer===void 0)Ft.setupRenderTarget(A);else if(Dt.__hasExternalTextures)Ft.rebindTextures(A,Mt.get(A.texture).__webglTexture,Mt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const $t=A.depthTexture;if(Dt.__boundDepthTexture!==$t){if($t!==null&&Mt.has($t)&&(A.width!==$t.image.width||A.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(A)}}const Qt=A.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Rt=!0);const ie=Mt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ie[V])?W=ie[V][Z]:W=ie[V],mt=!0):A.samples>0&&Ft.useMultisampledRTT(A)===!1?W=Mt.get(A).__webglMultisampledFramebuffer:Array.isArray(ie)?W=ie[Z]:W=ie,C.copy(A.viewport),L.copy(A.scissor),I=A.scissorTest}else C.copy(lt).multiplyScalar(B).floor(),L.copy(Pt).multiplyScalar(B).floor(),I=Ot;if(Z!==0&&(W=z2),ht.bindFramebuffer(U.FRAMEBUFFER,W)&&tt&&ht.drawBuffers(A,W),ht.viewport(C),ht.scissor(L),ht.setScissorTest(I),mt){const Dt=Mt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+V,Dt.__webglTexture,Z)}else if(Rt){const Dt=V;for(let Qt=0;Qt<A.textures.length;Qt++){const ie=Mt.get(A.textures[Qt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Qt,ie.__webglTexture,Z,Dt)}}else if(A!==null&&Z!==0){const Dt=Mt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Dt.__webglTexture,Z)}y=-1},this.readRenderTargetPixels=function(A,V,Z,tt,W,mt,Rt,zt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Mt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Rt!==void 0&&(Dt=Dt[Rt]),Dt){ht.bindFramebuffer(U.FRAMEBUFFER,Dt);try{const Qt=A.textures[zt],ie=Qt.format,$t=Qt.type;if(!kt.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!kt.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-tt&&Z>=0&&Z<=A.height-W&&(A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+zt),U.readPixels(V,Z,tt,W,jt.convert(ie),jt.convert($t),mt))}finally{const Qt=S!==null?Mt.get(S).__webglFramebuffer:null;ht.bindFramebuffer(U.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(A,V,Z,tt,W,mt,Rt,zt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Mt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Rt!==void 0&&(Dt=Dt[Rt]),Dt)if(V>=0&&V<=A.width-tt&&Z>=0&&Z<=A.height-W){ht.bindFramebuffer(U.FRAMEBUFFER,Dt);const Qt=A.textures[zt],ie=Qt.format,$t=Qt.type;if(!kt.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!kt.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _e=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,_e),U.bufferData(U.PIXEL_PACK_BUFFER,mt.byteLength,U.STREAM_READ),A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+zt),U.readPixels(V,Z,tt,W,jt.convert(ie),jt.convert($t),0);const Ue=S!==null?Mt.get(S).__webglFramebuffer:null;ht.bindFramebuffer(U.FRAMEBUFFER,Ue);const Qe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await G3(U,Qe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,_e),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,mt),U.deleteBuffer(_e),U.deleteSync(Qe),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,Z=0){const tt=Math.pow(2,-Z),W=Math.floor(A.image.width*tt),mt=Math.floor(A.image.height*tt),Rt=V!==null?V.x:0,zt=V!==null?V.y:0;Ft.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,Rt,zt,W,mt),ht.unbindTexture()};const O2=U.createFramebuffer(),k2=U.createFramebuffer();this.copyTextureToTexture=function(A,V,Z=null,tt=null,W=0,mt=null){mt===null&&(W!==0?(Ba("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=W,W=0):mt=0);let Rt,zt,Dt,Qt,ie,$t,_e,Ue,Qe;const Be=A.isCompressedTexture?A.mipmaps[mt]:A.image;if(Z!==null)Rt=Z.max.x-Z.min.x,zt=Z.max.y-Z.min.y,Dt=Z.isBox3?Z.max.z-Z.min.z:1,Qt=Z.min.x,ie=Z.min.y,$t=Z.isBox3?Z.min.z:0;else{const Mi=Math.pow(2,-W);Rt=Math.floor(Be.width*Mi),zt=Math.floor(Be.height*Mi),A.isDataArrayTexture?Dt=Be.depth:A.isData3DTexture?Dt=Math.floor(Be.depth*Mi):Dt=1,Qt=0,ie=0,$t=0}tt!==null?(_e=tt.x,Ue=tt.y,Qe=tt.z):(_e=0,Ue=0,Qe=0);const Fe=jt.convert(V.format),Zt=jt.convert(V.type);let Xe;V.isData3DTexture?(Ft.setTexture3D(V,0),Xe=U.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ft.setTexture2DArray(V,0),Xe=U.TEXTURE_2D_ARRAY):(Ft.setTexture2D(V,0),Xe=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,V.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,V.unpackAlignment);const we=U.getParameter(U.UNPACK_ROW_LENGTH),ai=U.getParameter(U.UNPACK_IMAGE_HEIGHT),to=U.getParameter(U.UNPACK_SKIP_PIXELS),ci=U.getParameter(U.UNPACK_SKIP_ROWS),la=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Be.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Be.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Qt),U.pixelStorei(U.UNPACK_SKIP_ROWS,ie),U.pixelStorei(U.UNPACK_SKIP_IMAGES,$t);const qe=A.isDataArrayTexture||A.isData3DTexture,vi=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){const Mi=Mt.get(A),Xn=Mt.get(V),ei=Mt.get(Mi.__renderTarget),el=Mt.get(Xn.__renderTarget);ht.bindFramebuffer(U.READ_FRAMEBUFFER,ei.__webglFramebuffer),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,el.__webglFramebuffer);for(let gs=0;gs<Dt;gs++)qe&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.get(A).__webglTexture,W,$t+gs),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.get(V).__webglTexture,mt,Qe+gs)),U.blitFramebuffer(Qt,ie,Rt,zt,_e,Ue,Rt,zt,U.DEPTH_BUFFER_BIT,U.NEAREST);ht.bindFramebuffer(U.READ_FRAMEBUFFER,null),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||Mt.has(A)){const Mi=Mt.get(A),Xn=Mt.get(V);ht.bindFramebuffer(U.READ_FRAMEBUFFER,O2),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,k2);for(let ei=0;ei<Dt;ei++)qe?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mi.__webglTexture,W,$t+ei):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Mi.__webglTexture,W),vi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xn.__webglTexture,mt,Qe+ei):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Xn.__webglTexture,mt),W!==0?U.blitFramebuffer(Qt,ie,Rt,zt,_e,Ue,Rt,zt,U.COLOR_BUFFER_BIT,U.NEAREST):vi?U.copyTexSubImage3D(Xe,mt,_e,Ue,Qe+ei,Qt,ie,Rt,zt):U.copyTexSubImage2D(Xe,mt,_e,Ue,Qt,ie,Rt,zt);ht.bindFramebuffer(U.READ_FRAMEBUFFER,null),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else vi?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Xe,mt,_e,Ue,Qe,Rt,zt,Dt,Fe,Zt,Be.data):V.isCompressedArrayTexture?U.compressedTexSubImage3D(Xe,mt,_e,Ue,Qe,Rt,zt,Dt,Fe,Be.data):U.texSubImage3D(Xe,mt,_e,Ue,Qe,Rt,zt,Dt,Fe,Zt,Be):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,mt,_e,Ue,Rt,zt,Fe,Zt,Be.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,mt,_e,Ue,Be.width,Be.height,Fe,Be.data):U.texSubImage2D(U.TEXTURE_2D,mt,_e,Ue,Rt,zt,Fe,Zt,Be);U.pixelStorei(U.UNPACK_ROW_LENGTH,we),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ai),U.pixelStorei(U.UNPACK_SKIP_PIXELS,to),U.pixelStorei(U.UNPACK_SKIP_ROWS,ci),U.pixelStorei(U.UNPACK_SKIP_IMAGES,la),mt===0&&V.generateMipmaps&&U.generateMipmap(Xe),ht.unbindTexture()},this.initRenderTarget=function(A){Mt.get(A).__webglFramebuffer===void 0&&Ft.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ft.setTextureCube(A,0):A.isData3DTexture?Ft.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ft.setTexture2DArray(A,0):Ft.setTexture2D(A,0),ht.unbindTexture()},this.resetState=function(){E=0,R=0,S=null,ht.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}}const pa=new N;function bi(n,t,e,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;pa.copy(t),pa[i]=0,pa.normalize();const l=.5*o/(o+a),f=1-pa.angleTo(n)/c;return Math.sign(pa[e])===1?f*l:a/(o+a)+l+l*(1-f)}class zc extends pr{constructor(t=1,e=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new N,l=new N,f=new N(t,e,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,_=new N,g=.5/o;for(let m=0,M=0;m<u.length;m+=3,M+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[m+0]=f.x*Math.sign(c.x)+l.x*s,u[m+1]=f.y*Math.sign(c.y)+l.y*s,u[m+2]=f.z*Math.sign(c.z)+l.z*s,h[m+0]=l.x,h[m+1]=l.y,h[m+2]=l.z,Math.floor(m/p)){case 0:_.set(1,0,0),d[M+0]=bi(_,l,"z","y",s,i),d[M+1]=1-bi(_,l,"y","z",s,e);break;case 1:_.set(-1,0,0),d[M+0]=1-bi(_,l,"z","y",s,i),d[M+1]=1-bi(_,l,"y","z",s,e);break;case 2:_.set(0,1,0),d[M+0]=1-bi(_,l,"x","z",s,t),d[M+1]=bi(_,l,"z","x",s,i);break;case 3:_.set(0,-1,0),d[M+0]=1-bi(_,l,"x","z",s,t),d[M+1]=1-bi(_,l,"z","x",s,i);break;case 4:_.set(0,0,1),d[M+0]=1-bi(_,l,"x","y",s,t),d[M+1]=1-bi(_,l,"y","x",s,e);break;case 5:_.set(0,0,-1),d[M+0]=bi(_,l,"x","y",s,t),d[M+1]=1-bi(_,l,"y","x",s,e);break}}static fromJSON(t){return new zc(t.width,t.height,t.depth,t.segments,t.radius)}}const xe=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),{sin:oe,cos:Ge,PI:Eo}=Math,jn=[-1,1],Qi=(n,t,e)=>e<=0?n:e>=1?t:[n,t,e],Dh=(n,t)=>{for(let e=1;e<t.length;e++){const[i,...r]=t[e-1],[s,...o]=t[e];if(n<=s){const a=xe((n-i)/(s-i));return r.map((c,l)=>c+(o[l]-c)*a)}}return t.at(-1).slice(1)};function I6(){const n=[],t=[],e=[],i=[],r=[],s=[[],[],[]],o=[],a={},c={},l=[],f=[],u=[],h=[],d=[];function p(S,y,v,C,L=0){const I=new Zd;I.name=S;const z=a[y];I.position.set(v,C,L),z&&(I.position.sub(z.userData.rest),z.add(I)),I.userData.rest=new N(v,C,L),a[S]=I,c[S]=o.length,o.push(I)}p("hips",null,0,.945),p("spine","hips",0,1.075),p("chest","spine",0,1.292),p("neck","chest",0,1.538,-.018),p("head","neck",0,1.615,-.036);for(const S of jn)p("arm"+S,"chest",S*.221,1.456),p("elbow"+S,"arm"+S,S*.28,1.148,.023),p("hand"+S,"elbow"+S,S*.302,.902,-.06),p("thigh"+S,"hips",S*.096,.945),p("knee"+S,"thigh"+S,S*.114,.512,-.027),p("foot"+S,"knee"+S,S*.133,.102,.008);function _(S,y,v,C,L,I=0,z=0){const F=n.length/3;n.push(S,y,v),t.push(I,1-z),typeof L=="number"&&(L=new wt(L)),e.push(L.r,L.g,L.b);const[O,$,B]=Array.isArray(C)?C:[C,C,0];return i.push(c[O],c[$],0,0),r.push(1-B,B,0,0),F}function g(S,y,v,C){s[S]??=[],s[S].push(y,v,C)}function m(S,y,v,C,L){g(S,y,v,C),g(S,C,L,y)}function M(S,y,v,C,L,I,z=[],F){const O=n.length/3;S.applyMatrix4(new ae().makeRotationFromEuler(new Wi(...z)));const $=S.attributes.position,B=new wt(I);for(let Y=0;Y<$.count;Y++){const ot=y+$.getX(Y),lt=v+$.getY(Y),Pt=C+$.getZ(Y),Ot=F?F(ot,lt,Pt):[0,0];_(ot,lt,Pt,L,B,Ot[0],Ot[1])}if(S.index)for(const Y of S.index.array)s[F?.slot??(F?0:2)].push(Y+O);else for(let Y=0;Y<$.count;Y++)s[F?.slot??(F?0:2)].push(Y+O);S.dispose()}function b(S,y,v,C,L,I,z,F,O=[],$,B=12){M(new Za(1,B,Math.max(6,B/2)).scale(C,L,I),S,y,v,z,F,O,$)}function x(S,y,v,C,L,I,z,F,O=.008,$=[],B){M(O?new zc(C,L,I,1,O):new pr(C,L,I),S,y,v,z,F,$,B)}function T(S,y,v,C){const L=new C1(S.map(I=>new N(...I)));M(new Nc(L,Math.max(6,S.length*2),y,5),0,0,0,v,C)}function E(S,y,v,C=12,L=.002,I=1){const z=new wt(v);for(const F of[!1,!0]){const O=n.length/3;for(const[$,B]of S.entries()){const[Y,ot,lt,Pt,Ot,K,et,H,G,st,xt=1]=B;for(let ut=0;ut<=C;ut++){const pt=Eo*(ut/C-.5)+(F?Eo:0),Wt=oe(pt),U=Ge(pt),Kt=L*(.72*oe(pt*3+Y*49)+.6*Ge(Y*77-2*pt)+.38*oe(7*pt+Y*27)),Ut=Wt*(F?1:-1)*I,kt=z.clone().multiplyScalar(xt*(.81+.19*Math.abs(U))*(1+Kt*13)),ht=(F?G:et)+(F?st:H)*Ut;if(_(ot+Wt*(Pt+Kt),Y,lt-U*(Ot+Kt),y(Y,Wt),kt,ht/1254,K/1254),$&&ut){const Gt=O+$*(C+1)+ut;m(0,Gt-C-2,Gt-1,Gt,Gt-C-1)}}}}}function R(S){const y=new un;for(const[L,I,z]of[["position",n,3],["color",e,3],["uv",t,2],["skinWeight",r,4]])y.setAttribute(L,new ye(I,z));y.setAttribute("skinIndex",new b1(i,4));let v=0;for(const[L,I]of s.entries())y.addGroup(v,I.length,L),v+=I.length;if(y.setIndex(s.flat()),y.computeVertexNormals(),d.length){y.morphTargetsRelative=!0;const L=new Float32Array(n.length),I=[new Wn(L,3)];for(const z of[l,f,u,h]){if(!z.length)continue;const F=new Float32Array(n.length);for(const[O,$,B,Y]of z)F.set([$,B,Y],O*3);I.push(new Wn(F,3))}for(const[z,F]of d)for(let O=0;O<3;O++){const $=z*3+O,B=F*3+O,Y=n[B]-n[$];L[$]=Y*(u.length?.86:.98),u.length&&(L[B]=-Y*.14,I[1].array[$]=I[1].array[B]=0,I[3].array[$]=Y*.032,I[3].array[B]=-Y*.148)}y.morphAttributes.position=I}y.computeBoundingSphere();const C=new gm(y,S);return C.add(a.hips),C.updateMatrixWorld(!0),C.bind(new w1(o)),C.boundingSphere=new ds(new N(0,.99,0),1.36),C.receiveShadow=!0,C}return{brow:l,smile:f,cheek:u,jaw:h,lids:d,rig:a,vertex:_,pill:b,cord:T,pad:x,cloth:E,tri:g,quad:m,mesh:R}}function N6(n){return n<1.06?Qi("hips","spine",(n-.94)/.12):n<1.4?Qi("spine","chest",(n-1.12)/.255):"chest"}function F6(n,t){const{pad:e,cord:i}=n,r="chest",s=[4866368,4014393,4339255,3554113,5588538][t],o=2763826,a=2040101,c=.57+t*.016,l=Math.cos(c),f=Math.sin(c),u=(p,_,g)=>[.024+l*p-f*_,1.23+f*p+l*_,g-.218],h=(p,_,g,m,M,b,x,T=.004)=>{e(...u(p,_,g),m,M,b,r,x,T,[0,0,c])},d=[[.126,1.455,.092],[.162,1.506,.017],[.165,1.494,-.056],[.166,1.426,-.132],u(.156,0,0),u(.026,-.012,.04),u(-.205,.024,0),[-.206,1.152,-.16],[-.194,1.292,-.102],[-.16,1.41,-.09],[-.141,1.5,-.05],[-.127,1.515,.037],[-.088,1.403,.142]];for(const p of jn)i(d.map(([_,g,m])=>[_+p*.009,g,m]),.0105,r,s);for(const p of jn)i(d.map(([_,g,m])=>[_+p*.016,g,m-.006]),.002,r,7956822);h(.013,.006,0,.63,.062,.059,a,.012),h(.018,.014,-.004,.294,.107,.073,o,.011),h(.239,.008,0,.198,.083,.065,s,.012),h(.31,-.01,0,.069,.113,.071,o,.012),h(.342,-.008,0,.019,.112,.064,a,.008),h(-.198,.019,0,.17,.074,.066,3554365,.014),h(-.334,.019,0,.174,.029,.035,o,.009),h(-.419,.019,0,.087,.041,.041,a,.007),h(-.046,-.083,0,.072,.136,.052,3749944,.009),h(-.048,-.15,0,.075,.021,.052,a),h(.096,-.075,0,.052,.109,.043,a,.01),h(.014,.076,0,.229,.027,.05,2105636),h(.025,.103,0,.083,.044,.044,3422007,.01),h(.02,.018,-.042,.176,.043,.009,3750459),h(.019,.022,-.049,.132,.017,.005,a),h(-.039,.023,-.052,.015,.011,.004,11898459),h(.232,.019,-.035,.121,.038,.009,a);for(let p=0;p<6;p++)h(-.24+.019*p,.018,-.034,.009,.041,.008,a);for(let p=0;p<4;p++)h(-.072+.018*p,-.093,-.025,.004,.082,.005,o,.001);for(const p of jn)h(.02+p*.118,.028,-.045,.009,.008,.006,6907488),h(.25+p*.019,.018,-.04,.005,.037,.003,s,.001)}const Zs=()=>new N,Li=Zs(),ma=Zs(),Ol=Zs(),Lh=Zs(),kl=Zs(),Uh=Zs(),C0=Zs(),P0=new hs,z6=new hs;function O6(n,t,e,i,r,s,o,a){const c=n>0?0:s,l=a*.003;n>0?Li.set(.153+l,1.244+r*.014,-.263):Li.set(-.197+l,1.073+r*.01,-.251),c>0&&Li.lerp(C0.set(-.163,1.565,-.081),c),Li.y+=.003*Math.sin(o),Li.sub(t.userData.rest);const f=e.position.length(),u=i.position.length(),h=Math.min(f+u-.001,Li.length()),d=(f*f+h*h-u*u)/(2*h),p=Math.sqrt(Math.max(0,f*f-d*d));Li.normalize(),ma.set(n*(.42+.28*r+c*.35),-1,.25-c*.85),ma.addScaledVector(Li,-ma.dot(Li)).normalize(),Ol.copy(Li).multiplyScalar(d).addScaledVector(ma,p),Lh.copy(Li).multiplyScalar(h).sub(Ol),kl.copy(e.position).normalize(),Uh.copy(i.position).normalize(),t.quaternion.setFromUnitVectors(kl,Ol.normalize()),P0.copy(t.quaternion).invert(),e.quaternion.setFromUnitVectors(Uh,Lh.normalize().applyQuaternion(P0)),P0.premultiply(z6.copy(e.quaternion).invert()),C0.set(-n*.92,n===1?.22:.59,-.11),c>0&&C0.lerp(ma.set(.33,1,.42),c),i.quaternion.setFromUnitVectors(kl.set(-.31*n,-.84,-.28).normalize(),C0.normalize().applyQuaternion(P0))}const De=.36,Ce=3.46,Dn=De+Ce,Se=10.5,ke=18,fn={axis:1.32,wall:3.74,depth:.76,pier:.76},Ko=[{width:1.64,spring:1.72,rise:.76},{width:1.58,spring:1.7,rise:.77}],Dr=Se+fn.axis,pc=ke+fn.axis;function D0(n,t,e,i,r,s){const o=2*r,a=o/s.reduce((f,u)=>f+u),c=[-r],l=s.map((f,u)=>{const h=f*a,d=c[u]+h/2;c.push(c[u]+h);const p=n==="north"&&u===2,_=h<3;return{center:d,span:h,small:_,landing:p,solidBelow:n==="north"&&_}});return{name:n,x:t,z:e,angle:i,length:o,bays:l,piers:c}}const Br=[D0("north",0,-ke,0,Se,[4.55,4.55,2.8,3.55,2,3.55]),D0("east",Se,0,-Math.PI/2,ke,[19,38,18,35,37,35,37,37,35,18,38]),D0("south",0,ke,Math.PI,Se,[1,1,1,1,1]),D0("west",-Se,0,Math.PI/2,ke,[39,18,34,36,36,36,36,36,33,39])],Zo=Br.find(n=>n.name==="west").bays[0],be={north:ke-Zo.span+fn.pier/2,south:ke-fn.pier/2,center:-Zo.center,front:-Se-fn.depth/2,back:-Se-fn.wall,returnX:-Se-3.02};function U1(n,t){const{axis:e,depth:i,pier:r,wall:s}=fn,o=Ko[t].width/2,a=[],c=(l,f,u,h,d)=>a.push({x:l,width:f,near:u,far:h,kind:d});for(const l of n.piers){c(l,r,-i/2,e-o,"front");const f=!t&&n.bays[0]===Zo&&l===n.piers[0];c(l,r,e+o,f?13.52-Se:s,"back")}if(!t)for(const l of n.bays)l.solidBelow&&c(l.center,l.span-r,-i/2,i/2,"wall");return a}const fe={z:8.1,rx:6.5,rz:5.9,deckX:3.65,deckZ:3.2,bridge:.83,rise:.46,run:.92},sn={x:0,foot:-11.3,top:-17.54,half:1.02,steps:21},Ye={inner:1.04,outer:6.69,north:-10.02,south:1.32,bevel:1.06},Oc=[[-2.45,-14.15],[2.16,-14.63]],ap=[[-3.74,-3.32,3.28],[3.79,-4.66,3.92]],cp=[[4.15,15.46],[7.24,1.61],[5.87,-8.53]];function I1(n){return Math.max(0,Ye.north+Ye.bevel-n)}const Ih=Br.find(n=>n.name==="north").bays,N1=Ih[Ih.findIndex(n=>n.landing)+1],ce={x:N1.center,z:-ke-fn.wall-.34,half:.79,height:2.09},on=[-23.92,-26.59,-29.26,-31.93],Lr={pier:1.53,thickness:.62,wall:3.54,rise:.414,tread:.255},Fo=Lr.pier-Lr.thickness/2,Ha=on.slice(1).map((n,t)=>(n+on[t])/2),Vt=ce.x,ue=-34.55,Vn=2.12,Ni=1.25,Oi=ue+Ni,nn=ue-Ni,Fi=Vt+9.22,an=Vt-Vn,kc=an-3.72,oa=kc-2.16,Rn=oa-4.03,Ur=(kc+oa)/2,lp=2/3,rn=Ni*lp,To=ue+rn,zo={x:Ur,z:To+1.66,half:1.74,depth:3.32},We={x:Vt-.89,half:1.1*lp,end:nn-7.75},dn={x:Vt+1.01,half:.89,end:nn-9.25,steps:4,rise:.147,tread:.34},Aa=.174,Sr=[0,12*Aa,25*Aa],Me=.66,nr=[Rn-5.4,ue],Bc=Math.PI/6,Nh=3.6,Gs=[nr[0],ue+7.3],Va=Array.from({length:9},(n,t)=>{const e=Bc*t/8;return[Gs[0]-Nh*(1-Math.cos(e)),Gs[1]+Nh*Math.sin(e)]}),va=[[Rn,ue],nr,...Va],mc=Va.at(-1),Qn=Math.PI-Bc,gc=Math.cos(Qn),_c=Math.sin(Qn),Ln=.78,mi=-33.8;function zr(n,t){return[mc[0]+gc*(n-Ln)+_c*(t-mi),mc[1]-_c*(n-Ln)+gc*(t-mi)]}function ti(n,t){const e=n-mc[0],i=t-mc[1];return[Ln+gc*e-_c*i,mi+_c*e+gc*i]}const L0=zr(0,0),k6=[[Vt,ce.z],[Vt,ue],[an,ue],[Ur,ue],...va],Ze={open:!1,progress:0};function F1({x:n,z:t,floor:e}){if(e>1||Math.abs(n-Vt)>1.48)return!1;const i=ce.z-t;return i>=-3.36&&i<2.92}function fp(n){const t=ce.z-n;return t<=-.315||t>=ce.half+.31}function B6(n){return!F1(n)||!fp(n.z)||Ze.progress!==Number(Ze.open)?!1:(Ze.open=!Ze.open,!0)}function H6(n){const t=Number(Ze.open);return Ze.progress===t?!1:(Ze.progress=Math.min(1,Math.max(0,Ze.progress+(t?1:-1)*n/.74)),!0)}const wr=(n,t,e)=>Math.abs(n-t)<=e,Ao=n=>Math.max(0,Math.min(1,n));function up(n,t,e=.23){if(n>Rn+e)return!1;if(wr(n,nr[0],Me-e)&&wr(t,ue,Me-e))return!0;for(let i=1;i<va.length;i++){const[r,s]=va[i-1],o=va[i][0]-r,a=va[i][1]-s,c=Ao(((n-r)*o+(t-s)*a)/(o*o+a*a));if(Math.hypot(n-r-o*c,t-s-a*c)<=Me-e)return!0}return!1}function V6(n,t,e){const{pier:i,thickness:r,wall:s,tread:o}=Lr;if(!(n>s-e||t>on[0]-r/2-e||t<on.at(-1)+r/2+e)&&!(n<i+r/2+e&&on.some(a=>Math.abs(t-a)<r/2+e))){if(n>=Fo)return-.414;if(Ha.some(a=>Math.abs(t-a)<.52))return-.414*Ao((n-Fo+o)/o)}}function G6(n,t){const e=Math.abs(n-Vt),i=ce.z-t,r=.23;if(t>=on.at(-1)-Lr.thickness/2-r&&t<=on[0]+Lr.thickness/2+r&&e>Fo-r&&e<Lr.wall+.5)return V6(e,t,r);if(t>Oi-r&&n>an)return e>Vn-r||i<r&&e>ce.half-r||!fp(t)&&(Ze.progress!==Number(Ze.open)||!Ze.open&&Math.abs(i)<.324||Ze.open&&Math.abs(e-ce.half)<.313)?void 0:0;if(t<nn+r&&n>=an)return wr(n,We.x,We.half-r)&&t>=We.end-.96?Sr[2]*Ao((nn-t)/7.75):wr(n,dn.x,dn.half-r)&&t>=dn.end+.55?-dn.steps*dn.rise*Ao((nn-t)/(dn.steps*dn.tread)):void 0;if(n>=an&&n<=Fi-r&&wr(t,ue,Ni-r))return n<an+r&&!wr(t,ue,rn-r)?void 0:0;if(n>=Rn&&n<an){if(wr(n,Ur,.69-r)&&t>=To-r&&t<To+.46||wr(n,Ur,zo.half-r)&&t>=To+.46&&t<To+zo.depth-r)return Sr[1];const s=n<Rn+r?Me:rn;return wr(t,ue,s-r)?Sr[1]*Ao((an-n)/3.72)+(Sr[2]-Sr[1])*Ao((oa-n)/4.03):void 0}if(up(n,t))return Sr[2]}function W6(n,t){return n<=Rn?"暗い地下通路":t<on[0]&&t>on.at(-1)&&Math.abs(n-Vt)<Lr.wall?"地下への柱廊":t>To&&n<an?"踊り場の小部屋":n<=an?n<=kc&&n>=oa?"踊り場":"左の下り階段":t<nn?n<Vt+.17?"正面の下り階段":"階段脇の通路":n>Vt+Vn?"右の袋小路":t<on.at(-1)-.46?"柱廊の分岐":t>ce.z?"地下への両開き扉":"地下への柱廊"}const Ai=(n,t,e,i)=>({x:n,z:t,w:e,d:i}),z1=(n,t,e,i,r)=>({...Ai((n+e)/2,(t+i)/2,e-n,i-t),title:r}),Hc=-45.45,Js=De-Sr[2],Jo=z1(Ln-Me-.16,Hc,1.6,mi,"地下通路"),pn={x:Ln,z:Hc,w:.94,sill:1.87,top:2.3,reach:3.22,drift:.04},zi=z1(1.6,-46.4,19.6,-40,"地下牢"),Jr=z1(19.6,-46.4,26.4,-40,"拷問室"),ne=Ai(1.6,-43.2,.18,1.8),Vc=ne.z+ne.d/2,X6=Ai(ne.x+ne.d/2,Vc,ne.d,ne.w),Oo=Ai(7,-40.83,2.72,1.07),hp=Ai(6.73,-41.92,.68,.68),ko=Ai(23.54,-43.04,.64,.64),dr=Array.from({length:5},(n,t)=>{const e=3.4+t*3.6,i=-46.4,r=t===4?-1:1;return{...Ai(e,i-1.8,3.6,3.6),title:t===4?"和田の牢":"牢室",wada:t===4,side:r,front:{x:e,z:i},opening:Ai(e+r*.92,i,1.28,.14),bars:Ai(e-r*.64,i,1.84,.14)}}),dp=[Jo,zi,...dr,Jr],O1=(n,t)=>dp.find(e=>Math.abs(n-e.x)<=e.w/2+1e-6&&Math.abs(t-e.z)<=e.d/2+1e-6);function Qs(n,t){if(n<Rn&&t<0)return O1(...ti(n,t))}const K0=(n,t,e)=>Ai((n+t)/2,e,t-n,.32),Ss=(n,t,e)=>Ai(n,(t+e)/2,.32,e-t),Gc=Array.from({length:6},(n,t)=>Ai(1.6+t*3.6,-46.4,.48,.5)),Er=K0(-.2,1.6,Hc),k1=[Ss(Ln-Me-.16,Hc,mi),Er,Ss(ne.x,-46.4,ne.z-ne.d/2),Ss(ne.x,Vc,mi),...Gc.map(n=>Ss(n.x,-50,-46.4)),K0(1.44,19.76,-50),K0(1.6,26.56,-40),Ss(19.6,-46.4,-44.3),Ss(19.6,-42.1,-40),K0(19.6,26.56,-46.4),Ss(26.4,-46.4,-40)],q6=[...k1,...Gc,...dr.map(n=>n.bars),Oo,hp,ko];ne.z,ne.z;const pp={value:new N},mp={value:new wt},gp={value:new wt},_p={value:new wt};let Ro;function Y6(n,t){Ro=n,pp.value.copy(Ro.position).normalize(),mp.value.copy(Ro.color).multiplyScalar(Ro.intensity/Math.PI),gp.value.copy(t.color).multiplyScalar(t.intensity/Math.PI),_p.value.copy(t.groundColor).multiplyScalar(t.intensity/Math.PI)}const xp=new Ic(new Uint8Array([255,255,255,255]),1,1);xp.needsUpdate=!0;function j6(n,t,e,i){const r=new Jn({vertexColors:!0,side:n.side,uniforms:{sunDir:pp,sunlight:mp,sky:gp,ground:_p,glow:e,outdoorLights:i,albedo:{value:n.map||xp},tint:{value:n.color.clone().multiplyScalar(1-n.metalness)},threshold:{value:n.alphaTest},shadow:{value:null},lightMatrix:{value:null},fog:{value:t.color},density:{value:0}},vertexShader:`
      attribute vec2 lamp;
      uniform vec3 sunDir,sunlight,sky,ground,tint;
      uniform float glow,outdoorLights;
      uniform mat4 lightMatrix;
      varying vec2 st;
      varying vec3 lit,ambient,shadowPos;
      void main(){
        st=uv;
        float energy=mix(lamp.y,lamp.x,outdoorLights);
        vec3 n=normalize(normal), base=tint*color;
        lit=base*sunlight*(energy<0.?0.:max(0.,dot(n,sunDir)));
        ambient=base*(mix(ground,sky,n.y*.5+.5)+vec3(1.,.395,.09)*(energy<0.?-energy:energy*glow));
        shadowPos=(lightMatrix*vec4(position+n*.031,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      #include <packing>
      uniform sampler2D albedo,shadow;
      uniform float threshold,density;
      uniform vec3 fog;
      varying vec2 st;
      varying vec3 lit,ambient,shadowPos;
      void main(){
        vec4 c=texture2D(albedo,st);
        if(c.a<threshold)discard;
        float shade=step(shadowPos.z-.0002,unpackRGBAToDepth(texture2D(shadow,shadowPos.xy)));
        if(any(lessThan(shadowPos.xy,vec2(0.)))||any(greaterThan(shadowPos,vec3(1.)))) shade=1.;
        float d=density/gl_FragCoord.w;
        gl_FragColor=vec4(mix(fog,c.rgb*(ambient+lit*shade),exp(-d*d)),1.);
      }`});return n.alphaTest&&(r.map=n.map,r.alphaTest=n.alphaTest),r.onBeforeRender=()=>{r.uniforms.shadow.value=Ro.shadow.map.texture,r.uniforms.lightMatrix.value=Ro.shadow.matrix,r.uniforms.density.value=t.density},r}function U0(n,t){let e=Math.imul(n,522133279)^Math.imul(t,1821285621);return e=Math.imul(e^e>>>16,73244475),((e^e>>>16)>>>0)/4294967296}function Bl(n,t){const e=Math.floor(n),i=Math.floor(t),r=n-e,s=t-i,o=r*r*(3-2*r),a=s*s*(3-2*s);return(U0(e,i)*(1-o)+U0(e+1,i)*o)*(1-a)+(U0(e,i+1)*(1-o)+U0(e+1,i+1)*o)*a}const Ki=n=>Math.max(0,Math.min(1,n)),$6=new Set(["brick","rubble","wall","rock","stone","blocks"]),K6=new Set(["flag","tile","pave"]);function Z6({name:n,zone:t,p:e,n:i,color:r}){const s=n==="wood"||n==="door",o=K6.has(n),a=n==="roof";if(!s&&!o&&!a&&!$6.has(n))return;const c=t==="outside",l=c||t==="approach";for(let f=0;f<e.length;f+=3){const u=e[f],h=e[f+1],d=e[f+2],p=Bl(u*.65+h*.19,d*.65-h*.31),_=Bl(u*3.72+h*.13,d*3.72+h*.24),g=Bl(u*8.3-h*4.7,d*8.3+h*5.8),m=Math.max(Math.abs(u)-Se,Math.abs(d)-ke),b=c&&m>-.48&&h>Dn-.12?Dn:h<0&&!l?Js:De,x=Math.max(0,h-b),T=Ki(1-x/(.13+p*.47)),E=l?c?Ki(.92-m*.44):.87:.14,R=p*.58+_*.28+g*.14;let S=1,y=0,v=0;if(s)v=(.09+.47*E)*R,S=(.72+.76*R)*(1-.32*T)+v*(.74+.91*Ki(i[f+1])),n==="door"&&(S*=1.24);else if(a)S=.64+.61*R,y=.32*Ki((.51-R)*3);else if(o){const C=Ki(1-Math.abs(m+.42)*1.56);S=.52+.94*R+.19*(g-.5),y=(C+.35*E)*Ki((.57-R)*3.5)*.45}else{const C=c&&Math.abs(u)<fe.rx+.6&&Math.abs(d-fe.z)<fe.rz+.6,I=(C?Ki((.64-h)*3.8):T)*Ki(1.43-1.77*R)*(C?.94:.67),z=E*Ki(1-i[f+1])*Ki(.48-_)*(.35+p);S=(.65+.81*R+.27*(g-.5))*(1-I*.64)*(1-z),y=I*(C?.74:.42)+.29*z}r[f]*=S*(1-.52*y),r[f+1]*=S*(1-.21*y+.56*v),r[f+2]*=S*(1-.61*y+1.12*v)}}const J6=17+Math.SQRT2*(fn.axis-2),Xi={x:-Dr,z:pc,angle:-Math.PI/4,join:J6},Ga=Math.cos(Xi.angle),Wa=Math.sin(Xi.angle),Fh=4.83,xc={x:Xi.x-Ga*Fh,z:Xi.z+Wa*Fh};function ri(n,t){const e=t-Xi.join;return[xc.x+Ga*n+Wa*e,xc.z-Wa*n+Ga*e]}function ji(n,t){const e=n-xc.x,i=t-xc.z;return[Ga*e-Wa*i,Xi.join+Wa*e+Ga*i]}function B1(n,t){const[e,i]=ri(0,0);n(e,0,i,Xi.angle,t)}const He={x:-.78,z:29.76,width:1.32},An={z:24.97,apothem:4.28,stairDepth:.59,stairWidth:1.14},In=An.z-An.apothem,vc=An.z+An.apothem,cr={x:0,z:An.z,r:1.09},Z0=An.apothem*Math.tan(Math.PI/8),vp=[be.returnX,be.south],[Mp,Xa]=ji(...vp),cs={startLeft:ri(-Z0,In),startRight:ri(Z0,In),bend:ri(-Z0,In-2.72),archLeft:ri(Mp-3.08,Xa),archRight:vp,archDepth:Xa,rearLeft:[be.back,be.north],frontLeft:[be.front,be.north],frontRight:[be.front,be.south]},{startLeft:yp,startRight:bp,bend:Bf,archLeft:H1,archRight:Sp,rearLeft:wp,frontLeft:Q6,frontRight:tx}=cs,I0=[yp,Bf,H1,wp,Q6,tx,Sp,bp],Ra=[[yp,Bf,1.22,.57],[Bf,H1,1.14,.55],[Sp,bp,1.38,.53]],ex=[...Ra,[H1,wp]];function Wc(n,t){let e=!1;for(let i=0;i<I0.length;i++){const[r,s]=I0[i],[o,a]=I0[(i+1)%I0.length];s>t!=a>t&&n<r+(t-s)*(o-r)/(a-s)&&(e=!e)}return e}function nx(n,t){for(const[[e,i],[r,s]]of ex){const o=r-e,a=s-i,c=Math.max(0,Math.min(1,((n-e)*o+(t-i)*a)/(o*o+a*a)));if((n-e-c*o)**2+(t-i-c*a)**2<.23**2)return!1}return!0}function V1(n){return .014+.346*Math.min(1,Math.max(0,(n-Xa)/(In-Xa)))}const G1=Array.from({length:8},(n,t)=>{const e=-t*Math.PI/4;return{angle:e,nx:Math.sin(e),nz:Math.cos(e),shop:t%4!==0}});function ix(n){const t=n*Math.tan(Math.PI/8);return G1.map(({nx:e,nz:i})=>[-n*e-t*i,An.z-n*i+t*e])}const ki={top:32.1,count:8,rise:.164,tread:.38,half:2.64},Xc=ki.top+ki.count*ki.tread,Qr={x:4.52,z:45.91,w:3.63,d:1.82},lr={start:48,end:69.7,half:3.4,grade:.082},$r=.36-ki.count*ki.rise;function Ps(n){return n<Xc?.36-Math.max(0,n-ki.top)*ki.rise/ki.tread:$r-Math.max(0,n-lr.start)*lr.grade}function rx(n,t){const e=Math.abs(n);if(t<In+.24)return e<Z0-.24;if(t<vc-.24){if(Math.hypot(n-cr.x,t-cr.z)<=cr.r+.24||n<-1.2&&n>-1.82&&t>He.z-He.width-.25)return!1;const i=t-An.z;for(const{nx:r,nz:s,shop:o}of G1){if(!o)continue;const a=An.apothem+n*r+i*s,c=Math.abs(n*s-i*r);if(a<(c<An.stairWidth/2+.23?An.stairDepth+.23:.59))return!1}return!0}return t<=30.26?Math.abs(n-He.x)<He.width/2-.23:t<ki.top?e<4.62&&Math.hypot(e-4.18,t-30.75)>.72:t<Xc+.21?e<ki.half-.24:t>lr.end?!1:t>=lr.start-.31?e<lr.half-.83:Math.abs(n-Qr.x)<Qr.w/2+.28&&Math.abs(t-Qr.z)<Qr.d/2+.26?!1:e<(t>39.1?5.82:9.56)}const sx=[[He.x,65.5],[He.x,45.73],[He.x,Xc],[He.x,He.z]],ox=[[He.x,28.54],[-1.79,cr.z+1.37],[-1.79,cr.z-.97],[0,cr.z-2.95],[.12,In-.59],[Mp-1.54,Xa]],ax=[[be.back+.78,be.center],[-Dr,be.center],[-Dr,-pc],[Vt,-pc],[Vt,-21.46]],Us=[...[...sx,...ox].map(([n,t])=>ri(n,t)),...ax,...k6,zr(Ln,ne.z)];function Ep([n,t],[e,i],r,s){const o=[new N(n,r,t),new N(e,r,i),new N(e,s,i),new N(n,s,t)],a=new Ri().setFromPoints(o),c=new ra;function l(f,u){if(!u.intersectsBox(a))return null;for(let h=0;h<4;h++)c.planes[h].setFromCoplanarPoints(f,o[(h+1)%4],o[h]);return c.planes[4].copy(u.planes[4]),c.planes[5].copy(u.planes[5]),c}return l}const[cx,lx]=cs.archLeft,[fx,ux]=cs.archRight,hx=Ep([cx-.12,lx-.12],[fx+.12,ux+.12],-.12,3.25),dx=Ep(zr(ne.x,ne.z-ne.d/2-.2),zr(ne.x,ne.z+ne.d/2+.2),-4.15,-1.34);function px(n,t,e,i,r){const s=t.position,o=r>cs.archDepth+.25&&r<He.z-.23&&(r>=In||Wc(s.x,s.z)),a=r>He.z+.24,c=(o||a)&&hx(s,e),l=s.y<0&&s.z<0&&ti(s.x,s.z)[0]<ne.x-.24,f=l&&dx(s,e);for(const{mesh:u,layer:h,bounds:d,zone:p}of n)if(!(p==="panel"||p==="firstLeaf"||p==="secondLeaf")&&(u.layers.mask=h,!(!u.visible||!(t.layers.mask&h)))){if(!(i&&u.castShadow)){const _=p==="outside"&&(o||a&&d.max.y<7),g=p==="cellar"&&l&&ti(d.max.x,d.max.z)[0]>ne.x+.2;if(!e.intersectsBox(d)||_&&!c?.intersectsBox(d)||g&&!f?.intersectsBox(d)){p==="outside"||p==="gate"||p==="stairwell"?u.layers.set(6):u.layers.disableAll();continue}}u.renderOrder=u.name==="leaf"?-1:-90+Math.min(88,Math.floor(d.distanceToPoint(s)/3))}}const J=Math.PI,ge=2*J,{sin:X,cos:j,sqrt:Tp,abs:Jt,min:Or,max:ls,pow:zh}=Math;let qa=69971;const mx=()=>(qa=Math.imul(1664525,qa)+1013904223>>>0)/4294967296,It=(n,t)=>n+(t-n)*mx(),Ve=(n,t=0,e=1)=>Or(ls(n,t),e),Mn=new Kd,gx=new Wm,cn={},Is={},W1={},Ap={},X1=[],Co={value:1},or={value:1},qc={value:0},Mc={tile:[128/255,17,.012,.66],flag:[170/255,3.4,.011,.36],pave:[165/255,2.4,.009,.22]},Rp={};function Cp(n){return globalThis.shakiArt?.[n]??"./art/"+n}async function Ya(n,t=!0){let e=await gx.loadAsync(Cp(n));return t&&(e.colorSpace=Hn),e.wrapS=e.wrapT=os,e.anisotropy=1,e}function kn(n,t,e,i=!1,r=!1){const s=new dc({vertexColors:!0,...e});return s.onBeforeCompile=o=>{if(o.uniforms.uGlow=Co,o.uniforms.uOutdoorLights=or,o.uniforms.uSoftShadows=Lp,o.fragmentShader=o.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
      #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
        uniform bool uSoftShadows;
        float sunShadow(sampler2D tex, vec2 size, float intensity, float bias, float radius, vec4 pos) {
          // The cellar is covered, including portions beyond the solar shadow map.
          if(vLamp<0.) return 0.;
          if(uSoftShadows) return getShadow(tex,size,intensity,bias,radius,pos);
          vec3 p=pos.xyz/pos.w;
          if(any(lessThan(p.xy,vec2(0.)))||any(greaterThan(p,vec3(1.)))) return 1.;
          vec2 uv = p.xy*size-.5, f = fract(uv);
          vec2 a = (floor(uv)+.5)/size, b = a+1./size;
          float z = p.z+bias;
          return mix(
            mix(texture2DCompare(tex,a,z),texture2DCompare(tex,vec2(b.x,a.y),z),f.x),
            mix(texture2DCompare(tex,vec2(a.x,b.y),z),texture2DCompare(tex,b,z),f.x),f.y);
        }
      #endif`).replace("#include <lights_fragment_begin>",de.lights_fragment_begin.replace("getShadow( directionalShadowMap","sunShadow( directionalShadowMap")),o.vertexShader=`attribute vec2 lamp; uniform float uOutdoorLights; varying float vLamp;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLamp = mix(lamp.y,lamp.x,uOutdoorLights);`),o.fragmentShader=`uniform float uGlow; varying float vLamp;
`+o.fragmentShader,(n==="leaf"||n==="blade")&&(o.uniforms.uWind=qc,o.vertexShader=`uniform float uWind;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        float sway=smoothstep(.1,4.,position.y)${n==="blade"?"*uv.y":""};
        transformed.x+=sway*.048*sin(position.z*1.7+position.y*1.47+uWind*1.3);
        transformed.z+=sway*.025*cos(position.x+uWind*.88);
      `)),i&&(o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
        vec3 surfaceData = texture2D(normalMap,vNormalMapUv).rgb;
        float roughnessFactor = clamp(roughness * surfaceData.b,0.18,1.);
      `).replace("#include <normal_fragment_maps>",`
        vec2 nXY=surfaceData.rg*2.-1.;
        normal=normalize(tbn*vec3(nXY*normalScale,sqrt(max(.04,1.-dot(nXY,nXY)))));
      `)),i&&Mc[n]){const[a,c,l,f]=Mc[n];o.uniforms.stoneHeight={value:Rp[n]},o.uniforms.stoneInfo={value:new Pe(a,c,l/t,f)},o.fragmentShader=`uniform sampler2D stoneHeight; uniform vec4 stoneInfo;
`+o.fragmentShader.replace("#include <normal_fragment_begin>","").replace("#include <map_fragment>",`
            #include <normal_fragment_begin>
            float relief = clamp((texture2D(stoneHeight,vMapUv).r-stoneInfo.x)*stoneInfo.y,-0.68,0.45);
            vec3 eye = normalize(vViewPosition)*tbn;
            vec2 stoneUv = vMapUv + eye.xy*relief*stoneInfo.z/max(0.48,eye.z);
            vec3 worn = texture2D(map,stoneUv).rgb;
            ${n==="tile"?"worn = worn*1.64 + vec3(.173,.127,.089);":""}
            diffuseColor.rgb *= worn*(1.0+stoneInfo.w*relief);
          `).replace("texture2D(normalMap,vNormalMapUv)","texture2D(normalMap,stoneUv)")}r&&(o.fragmentShader=o.fragmentShader.replace("#include <metalnessmap_fragment>",`
        float wetness=smoothstep(.18,.54,texture2D(map,vMapUv*.165).r+0.17);
        roughnessFactor=mix(roughnessFactor,.21,wetness*.8);
        #include <metalnessmap_fragment>`)),o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`
      outgoingLight+=(vLamp<0.?-vLamp:vLamp*uGlow)*(diffuseColor.rgb+0.01)*vec3(1.,.395,.09);
      #include <opaque_fragment>`)},s.customProgramCacheKey=()=>["tile","leaf","blade"].includes(n)?n:(i?"p":"s")+(r?"w":"d"),s.name=n,cn[n]=s,W1[n]=t,s}async function _x(n){const t={rubble:[2.6,16775409,1.05,1],wall:[3.1,14603467,.9,1],blocks:[2.4,16774630,.92,1],brick:[1.52,14929337,1,.95],roof:[3.6,9790800,.7,.98],rock:[2,15655897,.85,1],door:[2.3,12683876,.66,1],flag:[2.5,16774885,.72,.78],pave:[2.15,16181976,.83,.84],tile:[4.68,16774628,1.21,.94],bark:[1.9,10387550,.96,1],grass:[4.5,9092181,.7,1]};await Promise.all(Object.entries(t).map(async([e,[i,r,s,o]])=>{const[a,c]=await Promise.all([Ya(e+".webp"),Ya(e+"-n.jpg",!1)]);!n&&["pave","flag","tile","rubble","brick"].includes(e)&&(a.anisotropy=2),kn(e,i,{map:a,normalMap:c,normalScale:new Lt(s,s),color:r,roughness:o},!0,e==="pave"||e==="flag")})),kn("wood",1.5,{map:cn.door.map,color:10179370,roughness:.71}),kn("iron",1,{color:2300953,metalness:.52,roughness:.47}),kn("gold",1,{color:13210188,metalness:.45,roughness:.42}),kn("clay",1.1,{map:cn.rock.map,color:12473641,roughness:.79}),kn("stone",2,{map:cn.rock.map,color:13417888,roughness:.84}),kn("shade",1,{color:1116936}),kn("lit",1,{color:16768417,emissive:16756564}),kn("opal",1,{color:16768661,emissive:16761207,emissiveIntensity:2.84,roughness:.28}),kn("skylight",1,{color:0,emissive:13429503}),kn("glass",.36,{side:Tn,color:4400925,emissive:16676387}),await Promise.all(Object.keys(Mc).map(async e=>{const i=new Uint8Array(await(await fetch(Cp(e+".h"))).arrayBuffer());Ap[e]=i;const r=new Ic(i,256,256,p1);r.flipY=!0,r.wrapS=r.wrapT=os,r.generateMipmaps=!0,r.minFilter=Zr,r.magFilter=Si,r.needsUpdate=!0,Rp[e]=r}))}let Tr=[0,0,0,1,0];function at(n,t,e,i,r){const s=Tr;Tr=[...Hr(n,t,e),Tr[3]*j(i)-Tr[4]*X(i),Tr[3]*X(i)+Tr[4]*j(i)],r(),Tr=s}function Hr(n,t,e){let[i,r,s,o,a]=Tr;return[i+o*n+a*e,r+t,s+o*e-a*n]}const yc=new Map,q1=[];let je="outside";const Pp=n=>n==="outside"||n==="approach";function Nn(n,t,e,i,r=!0){const[s,o,a]=Hr(n,t,e);X1.push({x:s,y:o,z:a,power:i,halo:r,outdoor:Pp(je)})}function Dp(n){try{je="gate",n()}finally{je="outside"}}function xx(n){const t=qa;try{je="approach",n()}finally{je="outside",qa=t}}const Y1=new Gn,Hf=[new Gn,new Gn],Ma={panel:Y1,firstLeaf:Hf[0],secondLeaf:Hf[1]};function vx(n,t){const e=je;je="slider"+n;const i=new Gn;Ma[je]=i,Mn.add(i);try{t()}finally{je=e}return i}function Mx(n,t,e,i,r){try{je="stairwell",n(),je="firstLeaf",r(-1),je="secondLeaf",r(1),je="descent",i(),je="cellar",at(L0[0],0,L0[1],Qn,t),je="panel",at(L0[0],0,L0[1],Qn,e)}finally{qa=2642401869,je="outside"}}const Lp={value:!0};let bc=0;function yx(n){if(bc!==n){bc=n;for(const{mesh:t,full:e,balanced:i,lite:r,material:s,quick:o}of q1)t.material=n===2?o:s,t.geometry=n===0?e:n===1?i:r,t.visible=t.geometry.index.count>0}}const bx=new Set(["brick","rubble","wood","iron","gold","tile","leaf","blade"]);function Sx(n,t,e){return je==="cellar"?ti(t,e)[0]>1.85?1:0:je==="descent"?t<-8.7?-2:t<.8?-1:0:je==="outside"&&(n==="stone"||n==="rock")?Jt(t)<fe.rx+.6&&Jt(e-fe.z)<fe.rz+.6?1:0:bx.has(n)?je==="outside"?Math.floor(t/15)+10*Math.floor((e+8)/16):je==="approach"?Math.floor(t/22):0:0}const Hl=new wt;function Et(n,t,e,i,r=1,{preserveProfile:s=!1,fan:o=!1}={}){const a=i(0,0),[c,,l]=Hr(a[0],a[1],a[2]),f=je+n+":"+Sx(n,c,l);let u=yc.get(f);u||(u={name:n,zone:je,p:[],n:[],uv:[],color:[],i:[],light:[]},yc.set(f,u));const[h,d,p,_,g]=Tr,{p:m,n:M,uv:b,color:x,i:T}=u,E=m.length/3;typeof r=="number"?Hl.setRGB(r,r,r):Hl.set(r);const{r:R,g:S,b:y}=Hl,v=W1[n]||1,C=T.length;for(let Y=0;Y<=e;Y++)for(let ot=0;ot<=t;ot++){let[lt,Pt,Ot,K,et,H,G,st,xt=1]=ot||Y?i(ot/t,Y/e):a;if(m.push(h+_*lt+g*Ot,d+Pt,p+_*Ot-g*lt),b.push(K/v,et/v),M.push(_*H+g*st,G,_*st-g*H),x.push(xt*R,xt*S,xt*y),Y<e&&ot<t){let ut=E+Y*(t+1)+ot;T.push(ut,ut+1,ut+t+1),(!o||Y<e-1)&&T.push(ut+t+1,ut+1,ut+t+2)}}if(s){for(let Y=C;Y<T.length;Y++)u.light.push(T[Y]);return}if(n==="blade"&&t===1&&e===1||n==="gold")return;const L=E*3,I=m.length-3,z=L+Math.floor(t/2)*3,F=Jt(m[z]-m[L])+Jt(m[z+2]-m[L+2])+Jt(m[z+1]-m[L+1]),O=Jt(m[I]-m[L])+Jt(m[I+1]-m[L+1])+Jt(m[I+2]-m[L+2]);if(n==="leaf"&&E%12!==0||n==="wood"&&O<.32||n==="iron"&&O<.28||t>3&&O+F<.22&&n!=="opal"&&n!=="clay")return;const $=n==="pave"?6:t>=6?t>15&&t%3===0?3:2:1,B=n==="pave"?6:e>=3?2:1;for(let Y=0;Y<e;Y+=B)for(let ot=0;ot<t;ot+=$){const lt=E+Y*(t+1)+ot,Pt=lt+Or(t-ot,$),Ot=Or(e-Y,B)*(t+1);u.light.push(lt,Pt,lt+Ot),(!o||Y+B<e)&&u.light.push(lt+Ot,Pt,Pt+Ot)}}function qi(n,t,e,i,r,s,o=1,a=1,c=1){Et(n,a,c,(l,f)=>[t+r*(l-.5),e+s*(f-.5),i,t+r*(l-.5),e+s*(f-.5),0,0,1],o)}function Up(n,t,e,i,r,s=1){const o=Ap[n];if(!r||!o)return[t,e,i,t,-i,0,1,0,s];const a=256/W1[n],c=Math.floor(t*a),l=Math.floor(i*a),f=Math.ceil(a*.091),[u,h]=Mc[n],d=(R,S)=>Ve((o[(S&255)*256+(R&255)]/255-u)*h,-.48,.48),p=d(c-f,l),_=d(c+f,l),g=d(c,l-f),m=d(c,l+f),M=.58*d(c,l)+.105*(p+_+g+m),b=r*a/(2*f),x=(p-_)*b,T=(g-m)*b,E=1/Math.sqrt(1+x*x+T*T);return[t,e+r*M,i,t,-i,x*E,E,T*E,s*(1+M*.24)]}function Kn(n,t,e,i,r,s,o=1,a=0,c=0){Et(n,a?Math.ceil(r/a):1,a?Math.ceil(s/a):1,(l,f)=>{const u=t+r*(l-.5),h=i-s*(f-.5),d=Ve(Or(r*l,r*(1-l),s*f,s*(1-f))/.21);return Up(n,u,e,h,c*d)},o)}function P(n,t,e,i,r,s,o,a=1,c=0,l=1){const f=r/2,u=s/2,h=o/2,d=p=>c?Math.ceil(p/c):1;for(let p of[-1,1])Et(n,d(r),d(s),(_,g)=>[t+p*(_-.5)*r,e+(g-.5)*s,i+p*h,(p*t+r*_)*l,(e+s*g)*l,0,0,p],a),Et(n,d(o),d(s),(_,g)=>[t+p*f,e+(g-.5)*s,i-p*(_-.5)*o,(-p*i+o*_)*l,(e+s*g)*l,p,0,0],a),Et(n,d(r),d(o),(_,g)=>[t+r*(_-.5),e+p*u,i-p*(g-.5)*o,(t+r*_)*l,(-p*i+o*g)*l,0,p,0],a)}function qt(n,t,e,i,r,s,o=r,a=10,c=1,l=!0){if(Et(n,a,1,(f,u)=>{const h=f*ge,d=r+(o-r)*u;return[t+d*X(h),e+s*u,i+d*j(h),f*ge*r,u*s,X(h),(r-o)/s,j(h)]},c),l)for(let f of[-1,1])Et(n,a,1,(u,h)=>{const d=u*ge*f,p=(f===1?o:r)*(1-h);return[t+p*X(d),e+(f===1?s:0),i+p*j(d),p*X(d),p*j(d),0,f,0]},c,{fan:!0})}function wx(n,t,e,i,r){const[s,o]=ti(n,e),a=s-pn.x,c=o-pn.z;if(Jt(a)>.95||c>8||c<-.2)return;const l=t-Js;let f=15*Math.exp(-.44*c-.45*Jt(l-1.92))*Ve((8-c)/2);if(l<.06){const u=Jt(a-pn.drift*c),h=Ve((pn.w/2+.06-u)/.14)*Ve((.52-Jt(c-pn.reach))/.26),d=Ve(Jt(u-pn.w/6)/.067);f+=28*h*(.13+.87*d)}i[r]*=1+.56*f,i[r+1]*=1+1.35*f,i[r+2]*=1+2.36*f}function Ex(){for(const r of["lit","glass"]){const s=cn[r];if(!s||Is[r])continue;const o=s.clone();o.onBeforeCompile=s.onBeforeCompile,o.customProgramCacheKey=s.customProgramCacheKey,Is[r]=o}const n=(r,s)=>Math.floor(r/4)+64*Math.floor(s/4),t=new Map,e=[];for(const r of X1){const s=n(r.x,r.z);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){const c=s+o+64*a;t.has(c)||t.set(c,[]),t.get(c).push(r)}}const i=new Map;for(const[r,s]of yc){const o=s.name;Z6(s);const a=s.zone.startsWith("slider"),c=new un;for(const[x,T,E]of[["position",s.p,3],["normal",s.n,3],["uv",s.uv,2]])c.setAttribute(x,new ye(T,E));const l=Pp(s.zone),f=s.zone==="stairwell"||s.zone==="firstLeaf"||s.zone==="secondLeaf",u=s.p.length/3,h=new om(u*2,2);for(let x=0;x<u;x++){const T=3*x,E=s.p[T],R=s.p[T+1],S=s.p[T+2],y=s.zone==="approach"?.06:Ve(ls(Jt(E)-Se+.1,Jt(S)-ke+.1)/4),v=a||s.zone==="cellar"||s.zone==="panel"||s.zone==="descent"||s.zone==="stairwell"&&S<ce.z-.04,C=v?.138:1-y*.61,L=zh(Ve(1-Jt(R-.38)/.75),3);let I=C*(1-.44*L*y);if(o==="brick"||o==="rubble"){I*=1-.34*Ve((R-8)*1.6);const Y=Jt(E)-Se,ot=Jt(S)-ke,lt=ls(Y,ot);if((s.zone==="outside"||s.zone==="gate")&&lt>-.48&&lt<3.82&&R>=.35&&R<7.3){const Pt=-(Y>ot?Math.sign(E)*s.n[T]:Math.sign(S)*s.n[T+2]),Ot=Ve((lt+.38)*2);I*=1+Ot*(.57*Pt+Or(0,s.n[T+1])*.46-.12),o==="brick"&&(s.color[T]*=.78,s.color[T+1]*=1.13,s.color[T+2]*=1.38)}}if(o==="grass"&&(I*=.57),o==="iron"&&v&&(I=a||s.zone==="cellar"||s.zone==="panel"||S<-30?.67:1.91),o!=="lit")for(let Y=0;Y<3;Y++)s.color[T+Y]*=I;(s.zone==="cellar"||s.zone==="panel")&&wx(E,R,S,s.color,T);const z=f&&S>ce.z;let F=0,O=0;for(const Y of t.get(n(E,S))??e){if(l&&!Y.outdoor||z&&Y.z<ce.z)continue;const ot=Y.x-E,lt=Y.z-S;if(Jt(ot)>4||Jt(lt)>4)continue;const Pt=Y.y-R,Ot=ot*ot+Pt*Pt+lt*lt;if(Ot>16)continue;const K=ot*s.n[T]+Pt*s.n[T+1]+lt*s.n[T+2],et=Y.power*zh(1-Ot/16,2)*(.14+.86*Ve(K/Tp(Ot+.001)))/(.26+Ot);F+=et,Y.outdoor||(O+=et)}const $=v?-6.3:1+.83*y,B=v?-.36:0;h.setXY(x,F*$+B,O*$+B)}c.setAttribute("color",new ye(s.color,3)),c.setAttribute("lamp",h),c.setIndex(s.i);const d=new Ke(c,l&&Is[o]?Is[o]:cn[o]),p=new un;for(const[x,T]of Object.entries(c.attributes))p.setAttribute(x,T);p.setIndex(s.light);const _=["leaf","blade","iron","gold","lit","kilim","glass"].includes(o)?c:p,g=d.material;let m=g;!Ma[s.zone]&&!["pave","flag","tile","lit","opal","transom","glass","skylight"].includes(o)&&(i.has(g)||i.set(g,j6(g,Mn.fog,Co,or)),m=i.get(g)),s.zone==="gate"&&d.layers.set(5),f&&d.layers.set(1),s.zone==="approach"&&d.layers.set(3),s.zone==="outside"&&["bark","leaf","blade","grass"].includes(o)&&d.layers.set(4),(a||s.zone==="cellar"||s.zone==="panel"||s.zone==="descent")&&d.layers.set(2),d.name=o,d.castShadow=s.zone!=="cellar"&&s.zone!=="descent"&&!Ma[s.zone]&&!["glass","lit","shade","grass","tile","flag","pave","blade","gold"].includes(o),d.receiveShadow=!0,c.computeBoundingBox();const M=c.boundingBox;(o==="leaf"||o==="blade")&&M.expandByScalar(.06),a&&M.expandByScalar(1.45),d.boundingSphere=M.getBoundingSphere(new ds);const b=d.layers.mask;q1.push({mesh:d,full:c,balanced:_,lite:p,material:g,quick:m,bounds:M,layer:b,zone:a?"cellar":s.zone}),d.matrixAutoUpdate=!1,Ma[s.zone]?Ma[s.zone].add(d):Mn.add(d),yc.delete(r)}}function Tx(n,t,e,i){px(q1,n,t,e,i)}function ee(n){const t=X(n*13.731)*43758.5453;return t-Math.floor(t)}function j1(n,t,e,i,r,s,o,a){const[c,l,f]=Hr(t,0,e),u=c*2.37+f*5.43+l*4.1,h=n==="brick",d=h?5:6,p=(b,x)=>{const T=u+b*107;if(x===0||x===d)return[.001,0,x===0?-.019:r];const E=r*(.26+ee(T-4)*.5),R=Math.min(1,Math.min(i,s)/.56),S=R*(.08+.1*ee(T-5)),y=h?r*x/d:[0,E*.48,E-S,E-.34*S,E+.15*S,E+S][x],v=(h?+(x===2):[0,0,0,1,.61,0][x])*ee(T-3)**1.6,C=h?.011+.02*ee(T+x):.016+.028*ee(T+x);return[R*(C+v*(h?.054:.108)),v,y]},_=Array.from({length:4},(b,x)=>Array.from({length:d+1},(T,E)=>p(x,E))),g=([b,x])=>b*(.293+.33*x),m=_.map(b=>Math.max(...b.map(g))+Math.min(.021,.05*i,.05*s));let M=1.7*ee(u);for(let b=0;b<4;b++){const x=b%2?s:i,T=b%2?i:s,E=x>1?4:3,R=(b+1)%4,S=m[b],y=m[R];at(t,0,e,b*J/2,()=>{Et(n,E,d,(v,C)=>{const L=Math.round(C*d),I=v===0||v===1,z=_[v===0?b:R][L],F=z[1],O=g(z),$=I?v===0?O:x-O:S+(E*v-1)/(E-2)*(x-S-y),B=_[b][L][2],Y=_[R][L][2],ot=B+(Y-B)*Ve((E*v-1)/(E-2)),lt=I?(2*v-1)*Math.SQRT1_2:0,Pt=(.56+.44*Ve(ot/.27))*(I?1.19-.84*F:1);return[$-x/2,ot,T/2-(I?O:0),(M+$)*a,(ot+ee(u+1))*a,lt,I?(L===3?.53:-.68)*F:0,I?Math.SQRT1_2:1,Pt]},o,{preserveProfile:!h})}),M+=x}}function ps(n,t,e,i,r,s,o,a=!1){const[c,l,f]=Hr(n,t,e),u=c*3.67+l*4.31+f*5.97,h=Math.max(2,Math.floor(i/.49+ee(u))),d=r/2,p=_=>i*(_/h-.5)+(_&&_<h?(ee(u+_)-.5)*.13:0);at(n,t,e,a?J:0,()=>{P("blocks",0,-(s+.062)/2,0,i,s-.062,r,o*1.04,s>.35?0:.34);for(let _=0;_<h;_++){const g=p(_),m=p(_+1),M=u+_*17,b=o*(.91+ee(M)*.26),x=ee(M-2)<.45,T=.18+.64*ee(M-3),E=.076+.076*ee(M-4),R=.021+.018*ee(M-5),S=(C,L)=>{const I=g+(m-g)*C,z=C===0||C===1,F=Math.max(0,1-(2*I/i)**2)**2,O=z?-.009:.005*(ee(M+1)-.5),$=O-.011*F,B=d+.015-.009*F+(z?-.009:.006*ee(M+C)),Y=.014+.011*F+(z?0:.008*ee(M-C)),ot=x?Ve(1-Math.abs(T-C)/E):0,lt=ot*R,[Pt,Ot,K,et,H]=[[-.073,d-.004,-.85,.53,.45],[-.058,B,-.14,.99,.77],[Math.max(-.055,$-Y-lt),B-.3*lt,.24,.97,1-ot*.48],[$-Y*.29-lt*.79,B-Y*.29-lt,.71,.71,1.08-ot*.73],[$-lt*.32,B-Y-1.67*lt,.996,.09,1.09-ot*.37],[$*.72,0,1,.025,1],[O,-d-.003,1,0,.68]][Math.round(L*6)],G=z?C===0?-.43:.43:-.045*X(I*5);return[I,Pt,Ot,I+ee(M),-Ot+Pt+ee(M+2),G*K,K,et,H*(z?.41:1)]},y=x?[0,.026,T-E,T,T+.42*E,T+E,.974,1]:[0,.026,.5,.974,1],v=y.length-1;Et("rock",v,6,(C,L)=>S(y[Math.round(C*v)],L),b,{preserveProfile:!0});for(const C of[-1,1])(C<0?_!==0:_!==h-1)||Et("rock",1,6,(L,I)=>{const[z,F,O]=S(C<0?0:1,I),$=C<0?L:1-L;return[z,-.073+$*(F+.073),-d+$*(O+d),O*$,F*$,C,0,0]},b*.8,{preserveProfile:!0})}})}function xi(n,t,e,i,r,s,o,a=1){const[c,l,f]=Hr(t,e,i),u=c*8.19+l*5.47+f*3.67,h=n==="wood",d=h?1:Math.max(1,Math.round(r/.91)),p=m=>r*(m/d-.5)+(m&&m<d?.21*(ee(u+m)-.5):0),_=s/2,g=o/2;for(let m=0;m<d;m++){const M=u+m*19,b=p(m),x=p(m+1)-b,T=Math.min(.012,s*.12,o*.09),E=x*(.22+.56*ee(M+1)),R=Math.min(.069+.057*ee(M+2),x*.16),S=ee(M+3)<.5,y=!h&&ee(M+4)>.56,v=Math.min(s*.44,o*.36,.057)*(.52+.48*ee(M+5)),C=Math.min(.017,x*.07),L=h?[0,E,x]:y?[0,C,E-R,E-R*.27,E,E+R*.76,x-C,x]:[0,C,x-C,x],I=L.map((F,O)=>{const $=F===0||F===x,B=y&&(O===3||O===4)?O===3?.67:1:0,Y=T*(.55+.6*ee(M+6+F)),ot=Y+(S?v*B:0),lt=Y+(S?0:v*B),Pt=$?h?.78:.49:1,Ot=_+($?-T*.59:T*(ee(M-1)-.52)*.72)-B*v*.37,K=g-($?.42*T:0),et=h?1.18:1.02;return[[K,-_,.96,-.3,.63],[K-ot*.21,Ot-ot,.99,.14,1-(S?.8*B:0)],[K-ot,Ot-(S?.37*B*v:0),.14,.99,et-(S?.81*B:0)],[-K+lt,Ot-(S?0:.37*B*v),-.14,.99,et-(S?0:.81*B)],[-K+lt*.21,Ot-lt,-.99,.14,1-(S?0:.8*B)],[-K,-_,-.96,-.3,.63],[K,-_,0,-1,.46]].map(([H,G,st,xt,ut],pt)=>[t+b+F,e+G,i+H,F+ee(M+8),(pt<3?G-_:_-G)+g-H+ee(M+9),$?F===0?-.33:.33:0,xt,st,ut*Pt])}),z=a*(.78+.32*ee(M-2));Et(n,L.length-1,6,(F,O)=>I[Math.round(F*(L.length-1))][Math.round(O*6)],z,{preserveProfile:!0});for(const F of[-1,1]){if(F<0?m>0:m<d-1)continue;const O=I.at(F<0?0:-1);Et(n,1,2,($,B)=>{const[Y,ot,lt]=O[$===0==F>0?B*2:5-B*2];return[Y,ot,lt,lt-i,ot-e,F,0,0]},z*.76,{preserveProfile:!0})}}}const Vf=Br.find(n=>n.name==="south").bays.at(-1),yt={x:-Vf.center,front:ke+fn.wall+.34,half:Vf.span/2-.18,depth:4.6,opening:1.18,height:2.18},ya={u:0,d:4.16,w:3.8,depth:.8},ar={u:1.43,d:2.08,w:.94,depth:3.36},Ns={u:-1.54,d:2.08,w:.72,depth:3.36},Ax=[ya,ar,Ns],ja={u:.64,d:2.35,w:.7,depth:.7},Rx=[...Ax,ja],mn={open:!1,progress:0},_o=.23,$1=yt.opening/2,Yc=Math.PI/2+.345,Ip=yt.opening*Math.sin(Yc);function Np(n){return-$1+Math.min(Ip,Math.max(0,n))/Math.tan(Yc)}function K1({x:n,z:t,floor:e}){return e<1&&Math.abs(n-yt.x)<yt.half&&t>=yt.front-.17&&t<yt.front+yt.depth}function Fp({x:n,z:t,floor:e,yaw:i}){const r=t-yt.front;return e>=1||e<0||Math.abs(n-yt.x)>1.35?!1:r>-3.22&&r<=-.3||r>.3&&r<3&&Math.cos(i)>.18}function zp(n,t){const e=t-yt.front;return e>-.3&&e<yt.opening+.29&&yt.x-n>Np(e)-.3&&yt.x-n<$1+.3}function Cx(n){return!Fp(n)||zp(n.x,n.z)||mn.progress!==Number(mn.open)?!1:(mn.open=!mn.open,!0)}function Px(n){const t=Number(mn.open);return mn.progress===t?!1:(mn.progress=Math.max(0,Math.min(1,mn.progress+(t?1:-1)*n/.65)),!0)}function Dx(n,t){const e=yt.x-n,i=t-yt.front;if(Math.abs(e)>yt.half-_o||i>yt.depth-_o||i<_o&&Math.abs(e)>$1-_o)return!1;if(mn.progress!==Number(mn.open)){if(zp(n,t))return!1}else if(mn.open){if(i<Ip+.26&&Math.abs(e-Np(i))<.32)return!1}else if(Math.abs(i)<.31)return!1;return!Rx.some(r=>Math.abs(e-r.u)<r.w/2+_o&&Math.abs(i-r.d)<r.depth/2+_o)}const ws=Dn+Ce,aa=[-1,1];function Yi(n,t,e,i=1,r=1.5,s=!1){Nn(n,t,e,r);const o=i;s&&(P("iron",n,t-.17*o,e-.23*o,.08*o,.08*o,.5*o),P("iron",n,t-.17*o,e-.4*o,.18*o,.4*o,.08*o)),qt("iron",n,t-.29*o,e,.07*o,.1*o,.195*o,8),Et("lit",8,1,(a,c)=>{let l=a*ge,f=(.136+.042*c)*o;return[n+X(l)*f,t+(.4*c-.19)*o,e+j(l)*f,a,c,X(l),-.12,j(l)]}),qt("iron",n,t+.2*o,e,.235*o,.068*o,.204*o,8);for(let a of[-.19,.187])qt("gold",n,t+a*o,e,(.164+.104*a)*o,.023*o,(.164+.104*a)*o,8);qt("iron",n,t+.265*o,e,.2*o,.14*o,.042*o,8),qt("gold",n,t+.395*o,e,.05*o,.093*o,.014*o,8);for(let a=0;a<4;a++){let c=ge*(a+.5)/4;qt("iron",n+.155*o*X(c),t-.205*o,e+.155*o*j(c),.019*o,.42*o,.021*o,5,1,!1)}}function Lx(n,t,e){qt("iron",n,t,e,.155,.2,.126,8),qt("iron",n,t+.2,e,.09,2.2,.047,10);for(const i of[.24,.36,1.68,2.21])qt("gold",n,t+i,e,.086,.035,.088,8);Yi(n,t+2.57,e,1.17,3.5)}function Je(n,t,e,i,r,s="rubble",o=1,a=.19,c="brick",l=!0,f=1){const u=n>1.52?20:14,h=It(0,5),d=a&&c!=="iron",p=(g,m)=>!d||g===0||g===1||!l&&m<0?0:ee(41*h+Math.round(g*u)+m*103)**8,_=Math.min(.058,a*.38);for(let g of l?aa:[1])Et(s,u,3,(m,M)=>{const b=(1-M)*_*p(m,g),x=J*(m-.5),T=g*X(x)*(n+b),E=t+(e+b)*j(x),R=E+(i-E)*M;return[T,R,g*r/2,(T+h)*f,R*f,0,0,g,1-.22*M**4]},o),a&&Et(c,u,d?2:1,(m,M)=>{const b=J*(m-.5),x=41*h+m*u+g*103,T=p(m,g),E=M===0&&d,R=E?_*T:M===.5?Math.min(.023,a*.18)+a*.57*T:M*a*(d?.89+.15*ee(x+33):1),S=X(b)*(n+R),y=t+(e+R)*j(b),v=r/2+(E?.003:d?.016+.014*ee(x-44):.016),C=E?-.8:M===.5?-.12:0,L=E?.85-T*.58:1-T*.47;return[g*S,y,g*v,R*1.1,n*J*m*1.36*f+h,g*X(b)*C,j(b)*C,E?g*.6:g,L]},o.isColor?o.clone().multiplyScalar(1.14):1.14*o);Et("brick",u,Math.ceil(r/.85),(g,m)=>{const M=(g-.5)*J,b=m===1?p(g,1):m===0?p(1-g,-1):0;return[X(M)*(n+b*_),t+(e+b*_)*j(M),r*(m-.5),J*n*g*f+h,m*r*f,-X(M),-j(M),0,1-b*.35]},o.isColor?o.clone().multiplyScalar(.7):.7*o)}function Op(n,t,e,i=1.3,r=2.55){at(n,t,e,0,()=>{const s=i/2;P("shade",0,r/2,0,i+.13,r+.06,.02),qi("door",0,r*.5,.083,i,r,1.24,4,6);for(let o of aa){P("wood",o*(s+.045),r*.5,.1,.105,r+.08,.16),P("wood",o*s*.5,.2,.102,s-.02,.13,.04);for(const a of[.43,r-.49])P("iron",o*s*.66,a,.137,s*.68,.055,.042),P("gold",o*s*.39,a,.16,.05,.056,.015);P("gold",o*.092,1.04,.156,.068,.12,.074)}xi("wood",0,r,.09,i+.18,.116,.14),P("wood",0,r*.5,.09,.044,r,.06,.65),xi("blocks",0,.04,.16,i+.26,.08,.37,1.27)})}function Oh(n,t,e){at(n,t,e,0,()=>{P("wood",0,0,.03,.85,1.21,.08),qi("glass",0,0,.08,.74,1.08);for(let i=-2;i<=2;i++)P("iron",i*.136,0,.108,.026,1.07,.035);for(let i of[-.36,0,.36])P("iron",0,i,.108,.76,.027,.034);xi("stone",0,-.633,.08,.97,.096,.27,.91)})}function kp(n=4,t=1,e=1){P("wood",0,.078,0,n-.54,.125,.18,.71*t),xi("wood",0,1.026*e,0,n-.5,.095,.17,t),P("wood",0,.959*e,0,n-.5,.046,.105,.71*t);const i=Math.max(3,Math.round((n-.96)/.216));for(let r=0;r<=i;r++){const s=(n-.96)*(r/i-.5);qt("wood",s,.114,0,.041,.956*e-.114,.042,7,It(.7,1.1)*t,!1);for(let o of[.22,.77])qt("wood",s,o*e,0,.057,.07,.057,6,t,!1);qt("wood",s,.37*e,0,.057,.22,.04,7,.96*t,!1)}}function Ux(n,t,e){const{span:i,center:r,small:s,landing:o,solidBelow:a}=n,{pier:c,depth:l,wall:f}=fn,u=(i-c)/2,h=!t&&n===N1;at(r,De+Ce*t,0,0,()=>{if((t||!a)&&(Je(u,s?1.9:1.56,s?.63:1.35,Ce,l,"rubble",1.66,.165,"brick",!0,1.25),t&&!o&&kp(i),t&&a&&Et("shade",16,1,(d,p)=>[.143*p*X(ge*d),2.947+.143*p*j(ge*d),l/2+.01,d,p,0,0,1])),!(!t&&n===Zo)){if(!t&&n===Vf){const{opening:d,height:p}=yt;for(const _ of aa)P("rubble",_*(i+d)/4,Ce/2,-f-.17,(i-d)/2,Ce,.34,1.19,.65),P("wood",_*(d+.09)/2,p/2,-f-.13,.12,p+.1,.49);P("rubble",0,(p+Ce)/2,-f-.17,d,Ce-p,.34,1.19,.65),P("wood",0,p+.05,-f-.13,d+.25,.128,.49),P("blocks",0,.018,-f-.11,d+.23,.05,.61),Oh(-1.04,1.34,-f+.02)}else h||(P(t?"brick":"rubble",0,Ce/2,-f-.17,i,Ce,.34,t?1.36:1.19,.65,t?2.05:1),(!s||o)&&(Op(0,0,-f+.02,1.05,2.14),i>=3.74&&Oh((e+t)%2===0?-1.04:1.04,1.34,-f+.02)));if(Et("brick",12,4,(d,p)=>{const _=(d-.5)*J;return[u*X(_),2.53+.61*j(_),p*(f-l/2+.06)-f-.03,(2*u+.49)*d*1.9,6.55*p,-X(_)*.61/u,-j(_),0,.79+p*.48]},.83),t){P("rubble",0,Ce+.065,0,i,.15,.75,1.26);const d=Math.round(i/.46);for(let p=0;p<d;p++)P("wood",i*((p+.5)/d-.5),Ce+.18,.41,.121,.16,.84,.84)}}})}function Ix(n,t){const{pier:e,depth:i}=fn,{width:r,spring:s,rise:o}=Ko[t];for(const{x:a,width:c,near:l,far:f,kind:u}of U1(n,t)){const d=u==="front"&&n.x!==0&&Jt(a)>(n.length-e)/2?e/2:l,p=f-d,_=-(d+f)/2;if(u==="wall"){P("rubble",a,Ce/2,_,c,Ce,p,1.61,.4);continue}const g=s;j1(t?"brick":"rubble",a,_,c,g,p,t?1.48:1.56,t?2.05:.89),P("brick",a,(Ce+g)/2,_,c,Ce-g,p,1.36,.36,2.05)}n.piers.forEach((a,c)=>{at(a,0,-1.32,J/2,()=>{Je(r/2,s,o,Ce,e,"brick",1.27,.17,"brick",!0,2.05)});const l=t?1.575:s;qi("rubble",a,(Ce+l)/2,i/2+.005,e,Ce-l,1.66,2,6);const f=c===0||c===n.piers.length-1;if(!(f&&n.x!==0)){if(t)for(const[u,h]of[[1.49,.804],[1.56,.856]])P("brick",a,u,0,h,.067,h,1.52);!f&&(c+t)%3===1?Yi(a,1.48,i/2+.35,.83,1.56,!0):!f&&(c+t)%3===2&&!(n.name==="north"&&Jt(a)<2)&&at(a+e/2,1.82,-1.32-1.35,J/2,()=>Yi(0,0,.317,.74,1.88,!0))}})}function Nx(n){const{length:t,bays:e}=n,i=e.length;for(let r=0;r<=1;r++){e.forEach((c,l)=>Ux(c,r,l));const s=De+Ce*r;at(0,s,0,0,()=>Ix(n,r));const o=!r&&e[0]===Zo?Zo.span-fn.pier/2:0,a=t-o;if(P("blocks",o/2,s-.17,-1.7,a,.32,4.18,.89,.98),Et("tile",Math.ceil(a/.217),19,(c,l)=>{const f=(c-.5)*a+o/2,u=.38-4.2*l;let h=t;for(const x of n.piers)h=Math.min(h,Jt(f-x));const d=Ve((h-.22)/1.05),p=Ko[r].width/2,_=Jt(u+fn.axis),g=Ve(Math.max(h-fn.pier/2,p-_)/.28),m=Ve(Math.min(a*c,a*(1-c),4.2*l,4.2*(1-l))/.25),M=Ve(1-(_/p)**2),b=(.78+d*.86)*(1.28-.39*l)*(.56+.44*g);return Up("tile",f,s-.002*M*m,u,.013*m,b)}),P("wood",o/2,s-.04,.421,a,.085,.09,.93,.62),n.x===0)for(let c of aa){const[l,,f]=Hr(c*(t/2+fn.axis),0,-1.32),u=r===0&&Jt(l-Xi.x)<.01&&Jt(f-Xi.z)<.01,h=u?13.52-Se:4,d=c*(t/2+h/2);P("blocks",d,s-.18,-2.07,h,.34,4.16),Kn("tile",d,s,-2.03,h,4.08,1.12,.25,.013),P("rubble",d,s+Ce*.5,-3.96,h+.09,Ce,.392,.86),P("rubble",c*(t/2+h-.04),s+Ce*.5,-2,.4,Ce,4,.86),P("brick",d,s+Ce-.32,-2,h,.6,4,.45),u||(Op(d,s,-3.74,1.06,2.13),r&&Yi(d+1.14,s+1.84,-3.4,.81,1.67,!0))}}P("wood",0,ws+.21,0,t,.29,.78,.66),P("wood",0,ws+.351,.59,t+1.5,.07,.77,.82),P("wood",0,ws+.285,.873,t+1.62,.24,.14),P("wood",0,ws+.401,.928,t+1.78,.054,.115,.62),P("wood",0,ws+.166,.8,t+1.57,.043,.112,1.4),Et("roof",i,1,(r,s)=>{const o=(r-.5)*(t-1.83+12*s+3.66);return[o,ws+.386+s*3.15,.915-6*s,o,6.77*s,0,.885,.465]},1.13),P("blocks",0,ws+3.54,-5.09,t+10.16,.161,.24,.62)}function Fx(n,t){const[r,,s]=Hr(0,0,0),o=r*3.1+s*2.9,a=[[-.13,-.004,-1,0],[-.13,.045,-.98,.2],[-.109,.069,-.15,.98],[.109,.069,.15,.98],[.13,.045,.98,.2],[.13,-.004,1,0]];for(const c of aa){Et("rubble",t,6,(f,u)=>{const h=c>0?f:1-f,d=n*(1-h),p=(Dn*h+.387+.03)*u-.03;return[c*.1175,p,d,-c*d,p,c,0,0,.91+.33*u]});const l=c>0?.387:.387+Dn;at(0,0,c>0?n:0,c>0?0:J,()=>{qi("rubble",0,(l-.03)/2,0,.1175*2,l+.03,1.14),Et("rock",3,1,(f,u)=>{const[h,d]=a[1+Math.round(3*f)];return[h,l+d*u,0,h,d*u,0,0,1]},"#c2c8a4")})}Et("rock",5,t,(c,l)=>{const[f,u,h,d]=a[Math.round(5*c)],p=(ee(o+l*t*3+c)-.5)*X(J*l),_=ee(o+Math.round(l*t)+(f>0?42:0))**9*X(J*l),g=u>0&&u<.06?_:0,m=n*(1-l);return[f-Math.sign(f)*g*.017,.387+u+Dn*l+p*.012-g*.038,m,.38*c,-m,h,d,d*Dn/n,1+p*.33-.47*g]},"#c2c8a4",{preserveProfile:!0})}function zx(){const{foot:n,top:t,half:e,steps:i}=sn,r=n-t,s=r/i;for(let o=0;o<i;o++){const a=Dn*(o+1)/i,c=r-(o+.5)*s;ps(0,a,c,e*2-.355,s,a,1.13)}for(const o of aa){const a=o*(e-.06);at(a,0,0,0,()=>Fx(r,i));for(let c=0;c<=5;c++){const l=.02+.96*(c/5);P("wood",a,.706+Dn*l,r*(1-l),.086,.618,.093,1.33)}Et("wood",8,1,(c,l)=>{const f=ge*c;return[a+.059*X(f),1.04+l*Dn+.066*j(f),r*(1-l),c*.45,l*7.5,X(f),j(f),j(f)*Dn/r]})}P("blocks",0,Dn-.15,-.32,e*2,.26,.64)}function Ox(){for(const n of Br)at(n.x,0,n.z,n.angle,()=>Nx(n));at(sn.x,0,sn.top,0,zx)}function Po(n,t,e,i,r,s=3){const[o,a]=e;return{id:n,level:s,title:t,x:o,z:a,yaw:i-Xi.angle,pitch:r}}Po("dome","ドーム天井",ri(0,An.z+2.67),0,.826,1);Po("passage","中庭へのアーチ",ri(-.39,In+1.44),.138,-.011,1);function Ts(n,t,e,i,r,s){const[o,a]=zr(e,i);return{id:n,title:t,level:0,x:o,z:a,yaw:r-Qn,pitch:s}}const kx=[{id:"fork",pin:[Vt,ue],level:5,title:"柱廊の分岐",x:Vt,z:ue+1.83,yaw:0,pitch:-.102},{id:"landing",pin:[Ur,ue-.31],level:5,title:"踊り場",x:Ur,z:ue,yaw:-2.328,pitch:-.19},{id:"side-room",pin:[Ur,zo.z+.64],level:5,title:"踊り場の小部屋",x:zo.x,z:zo.z-.58,yaw:J-.39,pitch:-.13},{id:"dead-end",pin:[Fi-1.7,ue],level:5,title:"右の袋小路",x:Vt+2.48,z:ue,yaw:J/2,pitch:-.095},{id:"ahead",pin:[We.x-.32,We.end+3.79],level:5,title:"正面の階段",x:We.x,z:ue,yaw:0,pitch:-.38},{id:"beyond",pin:[dn.x+.37,dn.end+2],level:5,title:"階段脇の通路",x:dn.x,z:ue,yaw:0,pitch:-.144},{id:"dark",level:5,title:"暗い地下通路",x:Rn-.512,z:ue,yaw:-J/2-.137,pitch:-.085},{id:"bend",pin:Va[4],level:5,title:"右に曲がる所",x:Gs[0],z:Gs[1]-1.2,yaw:-J+Bc*.43,pitch:-.102}];nr[0],nr[1]+2.364,-J,nr[0]+3.122,-J/2-.045,Vt-.704,Vt+2.36,Ha[1],-J/2,Rn+.38,J/2,Ur-.38,-J/2,Ts("window","明かり取りの窓",Ln,ne.z+1.55,0,.055),ce.z-3.74,-J/2,nr[0]+.967,nr[1],-J*.663;const J0=[Po("entrance","城門前",Us[1],0,.16),Po("village","オルコ村の坂道",Us[0],0,.093),Po("well","井戸の前",ri(1.08,49.98),.62,-.025),{id:"garden",level:1,title:"中庭",x:-8.97,z:16.19,yaw:.711,pitch:-.045},{id:"water",level:1,title:"水盤のテラス",x:0,z:fe.z+1.87,yaw:0,pitch:.014},{id:"west",level:1,title:"西回廊",x:-Dr,z:fe.z,yaw:0,pitch:-.093},{id:"arch",level:1,title:"東回廊",x:Dr,z:17.49,yaw:0,pitch:-.093},Po("gate","大門の間",ri(-.42,28.94),.066,.11,1),{id:"stairs",level:1,title:"地下への両開き扉",x:Vt,z:-pc,yaw:0,pitch:-.027},...kx,{id:"monitor",level:1,title:"監視室",x:yt.x+.68,z:yt.front+ar.d,yaw:-J/2,pitch:-.2},{id:"view",level:2,title:"二階の回廊",x:-Dr,z:17.43,yaw:0,pitch:-.107},{id:"north",level:2,title:"北のバルコニー",x:-8.25,z:-18.48,yaw:J-.446,pitch:-.246},Ts("corridor","地下通路",Ln,mi-.83,0,-.07),Ts("door","牢屋の扉",Ln,ne.z,J/2,-.084),Ts("jail","地下牢",3.03,-42.96,.957,-.198),Ts("cell","牢室",10.43,-49,3.42,-.085),Ts("wada","和田の牢",17.45,-48.72,3.58,-.1),Ts("chamber","拷問室",20.39,-43.68,1.78,-.204)],it={...J0[0],floor:Ps(ji(J0[0].x,J0[0].z)[1])},ln={open:!1,progress:0};function Bp(){const[n,t]=ti(it.x,it.z),e=n-ne.x;return Math.abs(t-ne.z)<2.14&&Math.abs(e)<3.55&&(e<=-.3||e>ne.d+.34)}ne.x-.395;function Bx(){return!Bp()||ln.progress!==Number(ln.open)?!1:(ln.open=!ln.open,!0)}function Hx(n){const t=Number(ln.open);return ln.progress===t?!1:(ln.progress=Ve(ln.progress+Math.sign(t-ln.progress)*n*1.86),!0)}function Vx(n,t){if(ln.progress!==Number(ln.open))return n>ne.x-.31&&n<ne.x+ne.d+.32&&Jt(t-ne.z)<ne.d/2+.33;const e=ln.open?X6:ne;return Jt(n-e.x)<e.w/2+.23&&Jt(t-e.z)<e.d/2+.23}const Hp=[];function jc(n,t,e,i,r=Hp){r.push([n-e/2-.23,n+e/2+.23,t-i/2-.23,t+i/2+.23])}const Gx=[0,1].map(n=>{const t=[];for(const e of Br){const i=Math.round(j(e.angle)),r=Math.round(X(e.angle));for(const{x:s,width:o,near:a,far:c}of U1(e,n)){const l=(a+c)/2;jc(e.x+i*s-r*l,e.z-r*s-i*l,r?c-a:o,r?o:c-a,t)}}return t});for(const[n,t]of cp)for(const e of[-1,1])jc(e*n,t,.28,.28);for(const[n,t]of Oc)jc(n,t,1.12,1.12);const Vp=[];for(const{x:n,z:t,w:e,d:i}of q6)jc(n,t,e,i,Vp);function Z1(n,t){return Jt(n-sn.x)<sn.half+.21&&t>=sn.top&&t<=sn.foot}function Gp(n,t,e=!1){const[i,r]=ti(n,t);if(O1(i,r))return e&&(Vx(i,r)||Gf(Vp,i,r))?void 0:De-Sr[2];const s=G6(n,t);if(s!==void 0)return De-s}function Ja(n,t){if(t<-21.25||Qs(n,t))return Gp(n,t);if(n<-Se+.74||t>Xi.z){const[,s]=ji(n,t);if(s>=In)return Ps(s);if(n<be.returnX&&Wc(n,t))return V1(s);if(n>=be.returnX&&n<-Se+.74&&t>=be.north&&t<=be.south){const o=Or(t-be.north,be.south-t);return Ve((-Se+.74-n)/.52)*(.014+(De-.014)*Ve(1-o/.36))}}if(Z1(n,t))return Dn*Ve((sn.foot-t)/(sn.foot-sn.top));const e=Jt(n),i=Jt(t-fe.z),r=Or(Se-e,ke-Jt(t));return r<.74?De*Ve((.74-r)/.52):e<fe.bridge||i<fe.bridge||e<fe.deckX&&i<fe.deckZ?fe.rise*Ve(1-ls(e-fe.rx,i-fe.rz)/fe.run):0}function Wx(n,t){const e=Jt(n),i=Jt(t-fe.z);if(t>=Ye.north-.23&&t<=Ye.south+.23){const r=I1(ls(t,Ye.north));if(e>Ye.inner+r-.23&&e<Ye.outer-r+.23)return!1}return e<fe.rx+.2&&i<fe.rz+.2?e<fe.bridge-.19||i<fe.bridge-.19||e<fe.deckX-.37&&i<fe.deckZ-.37:!0}function Gf(n,t,e){for(const[i,r,s,o]of n)if(t>i&&t<r&&e>s&&e<o)return!0;return!1}function J1(n,t,e){const i=Jt(n),r=Jt(t);if(e<1&&t>ke+3.25&&Jt(n-yt.x)<yt.half)return Dx(n,t)?De:void 0;if(t<-21.25||Qs(n,t)){if(e>1)return;const o=Gp(n,t,!0);return o!==void 0&&Jt(e-o)<.48?o:void 0}else{const[o,a]=ji(n,t);if(e<1&&a>=In){if(!rx(o,a))return}else if(e<1&&n<be.returnX+.46){if(!nx(n,t)||!Wc(n,t)&&(t>be.south||i>Se+3.23))return}else if(i>Se+3.23||t>ke+3.25)return}let s=Ja(n,t);if(Z1(n,t)){if(Jt(n-sn.x)>sn.half-.35)return}else if(e>2){if(!(t<sn.top&&Jt(n-sn.x)<sn.half-.35)&&i<Se+.4&&r<ke+.39)return;s=Dn}else if(!Wx(n,t))return;if(!(Jt(s-e)>.48)&&!Gf(Hp,n,t)&&!((i>Se-.7||r>ke-.7)&&r<ke+4.1&&i<Se+4.1&&Gf(Gx[s>2?1:0],n,t)))return s}function Wp(n){Ze.open=n.level===0||n.level===5,Ze.progress=Number(Ze.open),ln.open=n.level===0&&ti(n.x,n.z)[0]>ne.x,ln.progress=Number(ln.open),Object.assign(it,n),it.floor=n.level===2?Dn:Ja(n.x,n.z),mn.open=K1(it),mn.progress=Number(mn.open)}function Xx(){let n=0,t=0;return(e,i,r=!1)=>(r&&(n=t=0),e>0?(n+=e*7.6,t=Or(1,t+i/.1)):(t=ls(0,t-i/.12),t||(n=0)),t?.022*t*X(n):0)}function qx(n,t,e){const i=it,r=Math.ceil(Math.hypot(n,t)/.06),s=j(Qn),o=X(Qn);for(let a=0;a<r;a++){const c=Qs(i.x,i.z),l=c?s*n-o*t:n,f=c?o*n+s*t:t;for(const u of[0,1]){const h=u?0:l/r,d=u?f/r:0,p=i.x+(c?s*h+o*d:h),_=i.z+(c?s*d-o*h:d),g=J1(p,_,i.floor);g!==void 0&&(!e||e(p,_,g))&&Object.assign(i,{x:p,z:_,floor:g})}}}function Yx(){const{x:n,z:t,floor:e}=it;if(K1(it))return"監視室";const i=Qs(n,t);if(i)return i.title;if(t<-21.25)return W6(n,t);if(F1(it))return"地下への両開き扉";const[r,s]=ji(n,t);return s>=lr.start&&r>.8&&s<51.5||s>43&&s<lr.start&&r>2.15?"井戸の前":s>=lr.start?"オルコ村の坂道":s>Xc?"城門前":s>30.12?"門前の石段":s>29.35?"くぐり戸":s>In+1.55||s>In&&Jt(r)>1.56?"大門の間":e<1&&n<-Se&&(s>In||Wc(n,t))?"中庭へのアーチ":Z1(n,t)?"中庭の石階段":e>3?t<-18.2&&Jt(n)<Se?"北のバルコニー":"二階の回廊":Jt(t)>ke-.46?t<0?"北回廊":"南回廊":Jt(n)>Se-.36?n<0?"西回廊":"東回廊":Jt(n)<fe.rx+.16&&Jt(t-fe.z)<fe.rz+.16?"水盤のテラス":"中庭"}const kh=[0];for(let n=1;n<Us.length;n++){const[t,e]=Us[n];kh.push(kh[n-1]+Math.hypot(t-Us[n-1][0],e-Us[n-1][1]))}const Xp=[],qp=[],Yp=[],Q1=(n,t,e,i,r,s=!1)=>n.push({a:t-i*.5,b:t+i*.5,c:e-r*.5,d:e+r*.5,low:s}),Qo=(n,t,e,i,r)=>Q1(Xp,n,t,e,i,r),gn=(n,t,e,i)=>Qo((n+e)/2,(t+i)/2,Math.abs(e-n)||.19,Math.abs(i-t)||.19);for(const n of Br){const t=Math.round(Math.cos(n.angle)),e=Math.round(Math.sin(n.angle));for(const{x:i,width:r,near:s,far:o}of U1(n,0)){const a=(s+o)/2;Qo(n.x+t*i-e*a,n.z-e*i-t*a,e?o-s:r,e?r:o-s)}}const fs=Se+fn.wall,Ws=ke+fn.wall;gn(fs,-Ws,fs,Ws);gn(-fs,-Ws,-fs,be.north);gn(-fs,-Ws,Vt-ce.half,ce.z);gn(Vt+ce.half,-Ws,fs,ce.z);gn(-fs,Ws,yt.x-yt.opening/2,yt.front);gn(yt.x+yt.opening/2,Ws,fs,yt.front);gn(yt.x-yt.half,yt.front+yt.depth,yt.x+yt.half,yt.front+yt.depth);for(const[n,t]of Oc)Qo(n,t,.63,.63);for(const[n,t]of ap)Qo(n,t,.31,.31);for(const n of[-1,1]){gn(yt.x+n*yt.half,yt.front,yt.x+n*yt.half,yt.front+yt.depth),Qo(n*(Ye.inner+Ye.outer)/2,(Ye.north+Ye.south)/2,Ye.outer-Ye.inner,Ye.south-Ye.north,!0);const t=Vt+n*Vn,{pier:e,thickness:i,wall:r}=Lr;for(const[s,o]of on.entries()){const c=s===0||s===on.length-1?r-e+i/2:i;Qo(Vt+n*(e+(c-i)/2),o,c,i)}gn(Vt+n*r,on[0],Vt+n*r,on.at(-1)),gn(t,ce.z,t,on[0]),gn(t,on.at(-1),t,Oi)}gn(an,Oi,an,ue+rn);gn(an,ue-rn,an,nn);for(const n of[-1,1])gn(an,ue+n*rn,an-4.6,ue+n*rn);gn(Vt+Vn,Oi,Fi,Oi);gn(Vt+Vn,nn,Fi,nn);gn(Fi,nn,Fi,Oi);for(const n of[We,dn]){for(const t of[-1,1])gn(n.x+t*n.half,nn,n.x+t*n.half,n.end);gn(n.x-n.half,n.end,n.x+n.half,n.end)}for(const{x:n,z:t,w:e,d:i}of[...k1,...Gc])Q1(qp,n,t,e,i);const tu=([n,t],[e,i])=>Yp.push([n,t,e-n,i-t]);for(const[n,t]of Ra)tu(n,t);tu(cs.archLeft,cs.rearLeft);const Bh=ix(An.apothem).map(n=>ri(...n));for(let n=0;n<8;n++)n%4&&tu(Bh[n],Bh[(n+1)%8]);function Hh(n,t,e,i,r,s,o){const a=1/(i||1e-10),c=1/(r||1e-10);for(const l of n){if(l.low&&!o)continue;const f=((a>0?l.a:l.b)-t)*a,u=((a>0?l.b:l.a)-t)*a;if(u<0||f>=s)continue;const h=Math.max(0,f,((c>0?l.c:l.d)-e)*c);h<s&&h<=u&&h<=((c>0?l.d:l.c)-e)*c&&(s=h)}return s}function xo(n,t,e,i,r,s,o,a,c){const l=i*c-r*a;if(Math.abs(l)<1e-10)return n;const f=((s-t)*c-(o-e)*a)/l;if(f<0||f>=n)return n;const u=((s-t)*r-(o-e)*i)/l;return u>=-.005&&u<=1.005?f:n}const Vh=n=>n*n*(3-2*n)*Math.PI/2;function jx(n){const t=Xp.slice(),e=qp.slice();for(const i of n)Q1(i.inside?e:t,i.u,i.v,i.w,i.d,i.h<1.6);return function(i,r,s,o,a,c,l){if(l){const f=Vh(ln.progress);return a=xo(a,i,r,s,o,ne.x,Vc,ne.d*Math.sin(f),-ne.d*Math.cos(f)),Hh(e,i,r,s,o,a,c)}if(Math.abs(r-ce.z)<a+1){const f=Vh(Ze.progress);for(const u of[-1,1])a=xo(a,i,r,s,o,Vt+u*ce.half,ce.z,-u*ce.half*Math.cos(f),-.79*Math.sin(f))}if(r+a>yt.front-1){const f=mn.progress*Yc;a=xo(a,i,r,s,o,yt.x+yt.opening/2,yt.front,-Math.cos(f)*yt.opening,Math.sin(f)*yt.opening)}if(i-a<-13&&r+a>11)for(const f of Yp)a=xo(a,i,r,s,o,...f);if(r-a<sn.foot&&r+a>sn.top&&Math.abs(i)<a+sn.half){const f=c?-12.94:-14.1;a=xo(a,i,r,s,o,-1.02,f,2*sn.half,0);for(const u of[-1,1])a=xo(a,i,r,s,o,u*sn.half,f,0,sn.top-f)}return Hh(t,i,r,s,o,a,c)}}const tn=(n,t,e,i,r,s=!1)=>{const[o,a]=s?zr(n,t):[n,t];return{x:o,z:a,w:e,d:i,h:r,floor:s?Js:Ja(o,a),rot:s?Qn:0,inside:s,u:n,v:t}},$c=[tn(-9,11.2,1.62,1.06,1.3),tn(-8.81,4.45,1.45,1.12,2.18),tn(-12.96,1.05,1.02,1.48,1.28),tn(-9.05,-4.1,1.53,1.02,1.32),tn(-12.96,-10.7,1.08,1.43,2.12),tn(-6.25,-12.5,1.86,1.12,1.27),tn(6.45,-13.1,1.55,1.26,2.14),tn(9.5,2.83,.89,1.38,1.3),tn(-3.14,-20.48,1.24,1.18,1.32),tn(1.92,-20.26,.92,1.06,2.05),tn(4.12,-19.86,.82,1.36,1.35),tn(Vt+1.81,-25.97,.78,.91,1.36),tn(Vt+1.74,-27.925,.91,2.07,2.09),tn(Vt+1.82,-29.99,.8,.97,1.4),tn(Vt-.91,Ha[0]-.68,.52,1.04,1.3),tn(Vt+.91,Ha[2]+.65,.52,.96,1.3),tn(4.32,-44.35,1.52,1.23,1.32,!0),tn(9.38,-41.4,1.18,1.46,2.13,!0),tn(7.83,-44.65,2.12,1.31,1.34,!0),tn(15.14,-44.58,1.84,1.34,1.32,!0),tn(12.18,-44.54,1.52,1.19,1.33,!0),tn(17.72,-42,1.14,1.2,1.27,!0)],ks={x:Rn-2.45,z:ue,y:Js},Sc=(n,t,e=0)=>Math.abs(t-ue)<.83&&Math.abs(n-ks.x)<.46+e;function $x(n,t,e,i=0){if(Math.abs(e.x-n)>2.2||Math.abs(e.z-t)>2.2)return!1;const[r,s]=e.inside?ti(n,t):[n,t];return Math.abs(r-e.u)<e.w/2+i&&Math.abs(s-e.v)<e.d/2+i}const jp=(n,t,e)=>$c.some(i=>Math.abs(e-i.floor)<.65&&$x(n,t,i,.24)),$p={left:-51,top:-47,step:.16,w:430,h:658},{left:Kx,top:Zx,step:Gh,w:Wf,h:Kp}=$p,Wh=new Uint8Array(Wf*Kp);function Jx(){const n=[Ze,ln,mn],t=n.map(e=>({...e}));for(const e of n)e.open=!0,e.progress=1;for(let e=0;e<Kp;e++){const i=Zx+e*Gh;for(let r=0;r<Wf;r++){const s=Kx+r*Gh;let o=Ja(s,i);o===void 0||J1(s,i,o)===void 0||(Wh[r+e*Wf]=1)}}return n.forEach((e,i)=>Object.assign(e,t[i])),Wh}const Xh=jx($c);function Zp(n,t,e,i){if(n.floor<-3&&Qs(n.x,n.z)){const[r,s]=ti(n.x,n.z);return Xh(r,s,Math.sin(t+Qn),-Math.cos(t+Qn),e,i,!0)}return Xh(n.x,n.z,Math.sin(t),-Math.cos(t),e,i,!1)}const se=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),Fn=(n,t)=>Math.atan2(t.x-n.x,n.z-t.z),Bi=n=>Math.atan2(Math.sin(n),Math.cos(n));function Bo(n,t,e=!1){if(Math.abs(n.floor-t.floor)>1.25)return!1;const i=se(n,t);return Zp(n,Fn(n,t),i,e)>=i}const vo=Jx(),eu=(n,t,e)=>Math.max(t,Math.min(n,e)),Xs=n=>({x:n.x,z:n.z,floor:n.floor}),Qx=(n,t)=>Math.abs(Bi(Fn(n,t)-n.yaw)),$a=(n,t,e)=>n.yaw+=eu(Bi(t-n.yaw),-e,e),Xf=(n,t,e,i=!1)=>$a(n,Fn(n,t),e*(i?5.7:3.15)),Jp=(n,t,e)=>({x:n.x+e*Math.sin(t),z:n.z-e*Math.cos(t)}),Qa=(n,t)=>{const e=J1(t.x,t.z,n.floor);return e===void 0||jp(t.x,t.z,e)||Math.abs(e-n.a.floor)>.62?!1:(t.floor=e,!0)};function Q0(n,t){const e=Math.ceil(se(n,t)/.118);let i=n;for(let r=1;r<=e;r++){const s={x:n.x+(t.x-n.x)*r/e,z:n.z+(t.z-n.z)*r/e};if(!Qa({a:n.a,floor:i.floor},s))return!1;i=s}return!0}function Kc(n,t){if(Q0(n,t))return[t];const e=new Set([0]);let i={...Xs(n),a:n.a,i:0,j:0,d:se(n,t),len:0,cost:0},r=[i];for(let o=0;r.length&&o<440;o++){let a=0;for(let l=1;l<r.length;l++)r[l].cost<r[a].cost&&(a=l);const c=r[a];if(r[a]=r[r.length-1],r.pop(),c.d<i.d&&(i=c),c.d<.45&&Q0(c,t)){i={...t,parent:c};break}for(let l=-1;l<=1;l++)for(let f=-1;f<=1;f++){const u=c.i+l,h=c.j+f,d=u+256*h;if(e.has(d))continue;const p={x:n.x+.3*u,z:n.z+.3*h,i:u,j:h,a:n.a,parent:c};!Qa(c,p)||!Q0(c,p)||(e.add(d),p.d=se(p,t),p.len=c.len+(l*f?.4243:.3),p.cost=p.len+1.1*p.d,r.push(p))}}const s=[];for(let o=i;o.parent;o=o.parent)s.push(Xs(o));return s.reverse()}function nu(n,t,e,i,r){const s=se(n,t);if(s<.026)return!0;if(Xf(n,t,i,n.task!=="patrol"),Qx(n,t)>.44)return!1;const o=Math.min(e*i,s),a=Jp(n,Fn(n,t),o);return!Qa(n,a)||r.some(c=>se(c,a)<.56&&Math.abs(c.floor-a.floor)<1.05&&se(c,a)<se(c,n))?!1:(Object.assign(n,a),n.stride+=o*5.02,n.walking=!0,n.pace=e,s-o<.016)}function iu(n,t,e,i){return n.path.length?(nu(n,n.path[0],e,t,i)&&n.path.shift(),!n.path.length):!0}function Qp(n){Object.assign(n,{task:"patrol",head:0,pitch:0,path:[],home:null,mark:null,age:0,seen:0,alert:0,stun:0,divert:0,search:0,relayed:!1,visibleTarget:"",intent:"巡回",gaze:n.yaw,memory:0,probe:null,signal:0,cause:"",predicted:null,focus:0,inspect:0,pathTimer:0,searchYaw:0,contact:null,velocity:{x:0,z:0},stride:n.stride||0,pace:0})}function tv(n){const t=n.home||Xs(n);Qp(n),n.stun=4.1,n.task="stunned",n.intent="足止め",n.walking=!1,n.home=t}function ru(n,t,e,i){n.home||(n.home=Xs(n)),n.mark=Xs(t),n.task=e,n.age=0,n.look=se(n,t)>.1?Fn(n,t):n.gaze,n.probe=null,n.inspect=0,n.pathTimer=0,n.search=i,n.path=[],e!=="track"&&(n.path=Kc(n,n.mark))}function ev(n,t){const e=Fn(n,t)+Math.PI;let i=Xs(n);for(let r=1;r<=12;r++){const s=Jp(n,e+.27,r*.25);if(!Qa(n,s))break;i=s}ru(n,i,"bait",4.8),n.look=e+.27,n.divert=n.search,n.cause="",n.intent="物音を確認"}function qf(n,t,e=!1){const i=n.task==="track"&&n.alert>.2,r=i?n.predicted:null;ru(n,t,"check",e?5.7:5.3),n.probe=r,n.memory=Math.max(n.memory,i?11:6),n.search=Math.max(n.search,se(n,t)/1.65+3.4),n.focus=i?1:0,n.divert=0,n.intent=e?"応援":"捜索",n.alert=Math.max(n.alert,e?.18:.1)}function t2(n){n.task="return",n.path=Kc(n,n.home),n.intent="持ち場へ",n.age=n.search=n.divert=0,n.mark=null,n.focus=0,n.contact=null,n.probe=null}function nv(n,t,e,i){if(n.intent=n.kind===2?"見張り":"巡回",n.kind===2)$a(n,Math.PI+1.55*Math.sin((t+1.6)*.49),e*3.1);else if(n.rest>0){n.rest=Math.max(0,n.rest-e);const r=Fn(n.a,n.b)+(n.dir<0?Math.PI:0),s=n.kind===4?-Math.PI/2*n.dir:n.kind===3?1.62:Math.sin(n.rest*2.8)*.6;$a(n,r+(n.rest>(n.kind===3?.14:.7)?s:0),e*3.1)}else{const r=n.dir>0?n.b:n.a;nu(n,r,n.speed,e,i)&&(n.dir*=-1,n.rest=n.wait)}n.pos=se(n.a,n)/se(n.a,n.b)}const iv=Math.PI/180,e2=n=>(n.task==="track"||n.task==="check"?112:103)*iv;function Yf(n,t,e=0){const i=n.task==="track"||n.task==="check",r=n.radius*(t?.79:1)*(i?1.12:1),s=e2(n);if(e<=n.half)return r;if(e>s+1e-6)return 0;const o=t?3.65:4.65,a=(e-n.half)/(s-n.half);return o+(r-o)*(1-a*a)}function qh(n,t,e,i){const r=se(n,t);if(Math.abs(n.floor-t.floor)>1.25||r>Yf(n,!1)+.18)return;const s=Fn(n,t),o=Math.abs(Bi(s-n.gaze)),a=r<1.04,c=i&&!e&&r<3.45,l=a||r<=Yf(n,e,o);if(!l&&!c)return;let f=l&&Bo(n,t,e)?1:0;if(l&&!f&&r>.72)for(const p of[-.155,.155]){const _={x:t.x+Math.cos(s)*p,z:t.z+Math.sin(s)*p,floor:t.floor};if(Bo(n,_,e)){f=.48;break}}if(!f)return c&&Bo(n,t)?{target:t,low:e,d:r,score:0}:void 0;const u=!a&&o>n.half,d=(a?4.4:r<2.2?3.32:r<5.5?3.32-(r-2.2)*.59:Math.max(.53,1.38-(r-5.5)*.142))*f*(u?.52:1)*(i&&!a?1.12:1)*(e&&!a?.76:1);return{target:t,low:e,d:r,score:d,edge:u,coverage:f}}function rv(n,t){let e=!1;for(const i of t)i===n||i.stun||i.divert||i.task!=="patrol"||se(n,i)>13.6||Math.abs(n.floor-i.floor)>1||!Bo(n,i)||(qf(i,n.mark,!0),i.cause="仲間の合図",e=!0);n.signal=e?.95:0,n.relayed=!0}function sv(n,t,e,i,r,s,o){const{target:a,d:c,low:l,score:f,edge:u,coverage:h}=t;if(n.task!=="track"||n.contact!==a){const g=n.task==="check"&&n.age<1.35?n.cause:"";ru(n,a,"track",4.3),n.velocity={x:0,z:0},n.contact=a,n.cause=g||(h<1?"物陰の人影":u?"視界の端の人影":"正面の人影"),n.seen=0}if(e>0&&n.seen)for(const g of["x","z"]){const m=eu((a[g]-n.mark[g])/e,-3.5,3.5);n.velocity[g]+=(m-n.velocity[g])*(1-Math.exp(-e*13))}n.mark=Xs(a),n.look=Fn(n,a),n.seen+=e,n.divert=0,n.visibleTarget=a===r?"自分":"ナギ";const d=Math.hypot(n.velocity.x,n.velocity.z);if(n.predicted=null,d>.48){const g={...n.mark};for(let m=.25;m<=1.8;m+=.25){const M={x:n.mark.x+n.velocity.x*m/d,z:n.mark.z+n.velocity.z*m/d};if(!Qa(n,M))break;Object.assign(g,M)}se(g,n.mark)>.35&&(n.predicted=g)}n.intent=n.alert>.44?"追跡":u?"振り向く":"注視",n.pitch=Math.atan2(n.floor-a.floor+(l?.69:.04),Math.max(.7,c));const p=n.alert,_=n.memory>0&&n.seen<.6?1.28:1;n.alert=Math.min(1,p+e*f*_*(i.assist?.55:1)),i.grace>0&&(n.alert=Math.min(n.alert,.56)),p<.32&&n.alert>=.32&&i.seen++,n.alert>.43&&!n.relayed&&rv(n,s),n.seen>.17&&c>1.1?(n.pathTimer-=e,n.pathTimer<=0&&(n.pathTimer=.34,n.path=Q0(n,a)?[]:Kc(n,a)),n.path.length?iu(n,e,2.18,o):!nu(n,a,n.kind===2?1.86:2.4,e,o)&&!n.walking&&Xf(n,a,e,!0)):Xf(n,a,e,!0),n.alert>=1&&(i.clue={視界の端の人影:"視界の端で人影に気づき、振り向いた。",物陰の人影:"物陰からはみ出した体の一部に気づいた。",足音:"近くの足音に反応して振り向いた。",仲間の合図:"仲間の合図で捜索に加わった。",正面の人影:"正面から姿が見えていた。"}[n.cause]||"",i.reason=n.name+"に"+(a===r?"見つかった":"ナギが見つかった"),i.mode="lost")}function ov(n,t,e){const i=n.task==="bait";if(n.search=Math.max(0,n.search-t),n.divert=i?n.search:0,n.age<.24)$a(n,n.look,5.7*t);else if(iu(n,t,i?1.39:1.88,e))if(n.inspect===0&&(n.search=Math.max(n.search,i?1.25:n.focus?3.1:2.35),n.searchYaw=n.look),n.inspect+=t,n.probe&&n.inspect>.27)n.look=Fn(n,n.probe),n.path=Kc(n,n.probe),n.probe=null,n.inspect=0,n.intent="進行方向を確認";else{const r=i?.76:1.36;$a(n,n.searchYaw+Math.sin(n.inspect*2.64)*r,3.5*t)}n.age>.98&&(n.alert=Math.max(i?0:.09,n.alert-(n.focus?.135:.24)*t)),n.search||t2(n)}function av(n,t,e,i,r,s,o){const a=e.back?[i,r]:[i];if(n.active=a.some(h=>se(n,h)<32),n.age+=t,n.memory=Math.max(0,n.memory-t),n.signal=Math.max(0,n.signal-t),n.walking=!1,n.pace=0,n.visibleTarget="",n.stun>0){n.stun=Math.max(0,n.stun-t),n.stun||t2(n);return}let c;if(n.active&&(c=qh(n,i,e.crouch,o),e.back)){const h=qh(n,r,r.low,r.walking);h&&(!c||h.score>c.score)&&(c=h)}c?.score?sv(n,c,t,e,i,s,a):(n.pitch*=Math.exp(-t*5),n.seen=0,n.task==="track"&&qf(n,n.mark),c&&(n.task!=="check"||n.age>.7&&se(n.mark,c.target)>1.2)&&(n.task!=="bait"||c.d<2.65)&&(qf(n,c.target),n.cause="足音",n.intent="足音を確認"),n.task==="check"||n.task==="bait"?ov(n,t,a):(n.alert=Math.max(0,n.alert-t*.42),n.task==="return"?iu(n,t,1.5,a)&&(n.task="patrol",n.home=null,n.relayed=!1,n.contact=null,n.cause=""):nv(n,e.seconds,t,a)));const l=n.task==="track"||n.task==="check"&&n.age<.48,f=e.seconds+n.kind*1.91,u=l?eu(Bi(n.look-n.yaw),-1,1):n.walking?.21*Math.sin(f*1.74)+.095*Math.sin(f*3.32):.21*Math.sin(f*2.1);n.head+=(u-n.head)*(1-Math.exp(-t*(l?17:7))),n.gaze=n.yaw+n.head}const Bn=([n,t])=>({x:n,z:t,floor:Ja(n,t)}),fr=(n,t)=>Bn(zr(n,t)),qs=dr[3].opening,su=fr(qs.x,-45.76),n2=fr(qs.x,-47.2),jf=Bn(ri(2.02,45.91)),ze=[jf,...Us.slice(1).map(Bn),fr(3.5,-43.2),fr(10.8,-43.2),fr(qs.x,-43.2),su],cv=["井戸前","城門前","門前の石段","くぐり戸","八角堂","水鉢の左","水鉢の左","石のアーチ","中庭へ","中庭へ","西回廊","西回廊","北西の角","北回廊","両開き扉","北の扉","柱廊の分岐","左階段","踊り場","階段の下","アーチ窓",...Array(9).fill("地下通路"),"牢の入口","看守の机","格子の前","四番の牢","ナギ"],Hi=[],us=[],ve={},Q={mode:"start",assist:!1};let Ar=[],Fs,wc=0;const ou=n=>({x:n.x,z:n.z,floor:n.floor,yaw:n.yaw,low:n.low});function lv(){Hi.length=0;function n(t,e,i,r,s,o,a,c,l){const f={name:t,a:e,b:i,pos:r,dir:1,speed:s,wait:o,radius:a,half:c*Math.PI/360,kind:l,yaw:Fn(e,i),rest:0,stride:0,walking:!1};Object.assign(f,{x:e.x+(i.x-e.x)*r,z:e.z+(i.z-e.z)*r,floor:e.floor}),Qp(f),Hi.push(f)}if(n("西の巡回兵",Bn([-11.82,11.4]),Bn([-11.82,-14.8]),.2,1.3,2.1,12.6,114,0),n("中庭の遊撃兵",Bn([8.26,-14.45]),Bn([8.26,13.5]),.38,1.94,.8,15,120,1),n("北扉の番兵",Bn([5.94,-19.32]),Bn([6.94,-19.32]),0,0,0,13.2,116,2),n("柱廊の巡回兵",Bn([Vt,-25.2]),Bn([Vt,-31.75]),.76,1.05,2.4,10.2,120,3),n("看守",fr(5,-43.14),fr(17.98,-43.14),.8,1.03,3.1,11.8,118,4),Q.back)for(const t of Hi)t.speed&&(t.dir=-1,t.yaw+=Math.PI,t.gaze=t.yaw)}function ii(n,t=3){Q.notice=n,Q.ttl=t}function Zi(n,t,e,i,r=!1){n<=Q.check||(Q.check=n,Fs={id:n,at:t,next:e,label:i,low:r,back:Q.back,charge:Q.charge,bells:Q.bells,used:us.map(s=>s.used)},n&&ii("記録　"+i,2))}function i2(){const{at:n,next:t,back:e,id:i,low:r}=Fs;Wp({...n,level:i===4||i===5||i===6?0:i===2||i===3||i===7?5:1,yaw:Fn(n,t),pitch:-.062}),(i===5||i===6)&&(ln.open=!0,ln.progress=1),e&&(Ze.open=!0,Ze.progress=1),Object.assign(Q,{mode:"play",back:e,crouch:r,eye:Number(r),bells:Fs.bells,charge:Fs.charge,check:i,hold:!1,ttl:0,clue:"",near:null,watch:null,alert:0,grace:i?1.65:0,instant:!0}),Object.assign(ve,e?ou(it):n2,{rescuedAt:null,yaw:-Qn+Math.PI,low:e&&r,stride:0,walking:!1}),Ar=[],us.forEach((o,a)=>o.used=Fs.used[a]),lv(),wc=0}function $f(){Object.assign(Q,{reason:"",lowGate:!1,mode:"start",check:-1,seconds:0,back:!1,charge:1,bells:0,escapes:0,retries:0,diversions:0,seen:0}),us.splice(0,us.length,{...Bn([-11.83,14.96]),used:!1},{...Bn([Vt,-23.42]),used:!1}),Zi(0,ze[2],ze[3],"城門前"),i2(),Q.mode="start"}function fv(){Q.retries++,i2(),ii(Fs.label+"から再開")}function Yh(){return Fs.label}function jh(){if(Sc(it.x,it.z,.08)&&Q.crouch){ii("梁を抜けるまでは低い姿勢で",1.6);return}Q.crouch=!Q.crouch}function $h(){Q.back&&(Q.hold=!Q.hold,ii(Q.hold?"ナギがここで待つ":"ナギが合流する",1.7))}function Kh(){if(!Q.bells){ii("小鈴を持っていない",1.7);return}const n=Hi.filter(t=>!t.stun&&!t.divert&&t.alert<.48&&se(it,t)<12&&Math.abs(t.floor-it.floor)<1.15&&Bo(it,t)).sort((t,e)=>se(it,t)-se(it,e))[0];if(!n){ii("近くに誘える相手がいない",1.8);return}ev(n,it),Q.bells--,Q.diversions++,ii(n.name+"の近くで小鈴が鳴った",2)}function uv(n,t,e){if(jp(n,t,e))return!1;for(const i of Hi){if(i.stun||Math.abs(i.floor-e)>1)continue;const r=Math.hypot(n-i.x,t-i.z);if(r<.57&&r<se(it,i))return!1}if(Sc(n,t)&&!Q.crouch)return!1;if(!Q.back&&e<-3.6&&n<-22){const[i,r]=ti(n,t);if(Math.abs(i-qs.x)<1.2&&r<qs.z+.27)return!1}return!0}function hv(n,t){qx(n,t,uv)}function r2(){const n=Hi.find(t=>t.alert>.02&&se(it,t)<2.12&&!t.stun&&Bo(it,t,Q.crouch));return n&&Q.charge?["escape","押し返す",n]:!Q.back&&se(it,su)<1.68&&Math.abs(ti(it.x,it.z)[0]-qs.x)<1.35?["save","ナギを救出"]:!Ze.open&&F1(it)&&it.z>ce.z?["gate","北の扉を開く"]:!ln.open&&Bp()&&it.floor<-3.5?["door","牢の扉を開く"]:!mn.open&&Fp(it)?["watch","監視室を開く"]:null}function Zh(){const n=r2();if(n)switch(n[0]){case"gate":B6(it)||ii("扉から半歩離れる",1);break;case"door":Bx()||ii("扉から半歩離れる",1);break;case"watch":Cx(it)||ii("扉から半歩離れる",1);break;case"escape":tv(n[2]),Q.charge=0,Q.escapes++,ii("道が空いた。今のうちに移動",2.2);break;case"save":Q.back=!0,Q.charge=1,Q.hold=!1,Object.assign(ve,n2,{yaw:Math.PI-Qn,low:!1,rescuedAt:Q.seconds}),Ar=[{...fr(qs.x,-46.4),low:!1},ou(it)],Zi(5,su,fr(3.04,-45.76),"四番の牢",!0),ii("ナギを救出。二人で井戸へ戻る",4)}}function s2(n=it){let t=1e9,e=0,i=0;for(let o=0;o<ze.length-1;o++){const a=ze[o],c=ze[o+1],l=c.x-a.x,f=c.z-a.z,u=Math.min(1,Math.max(0,((n.x-a.x)*l+(n.z-a.z)*f)/(l*l+f*f))),h=Math.hypot(n.x-a.x-u*l,n.z-a.z-u*f);h<t&&(t=h,e=o,i=o+u)}const r=Q.back?-1:1;let s=Q.back?e:e+1;for(;ze[s+r]&&se(n,ze[s])<1.08;)s+=r;return n.z>-21.3&&n.x>-10.8&&n.x<14&&n.z<18.2&&(s=Q.back?11:13,n.z<-18&&(Q.back?s=12:Math.abs(n.x-Vt)<1.42&&(s=15))),{progress:i,target:ze[s],name:cv[s],id:s}}function o2(){return Q.back?Q.check<6?"ナギと牢を出る":Q.check===6?"通路を戻り階段へ":Q.check===7?"北の扉から中庭へ":Q.check===8?"南西の大門へ":"井戸で合流":Q.check>=4?"四番の牢でナギを救出":Q.check===3?"地下通路から牢へ":Q.check===2?"柱廊の先を左へ":Q.check===1?"北回廊の扉へ":"大門から城内へ"}function dv(){const n=it.x,t=it.z;Q.back?(Qs(it.x,it.z)&&se(it,ze[30])<3.2&&ti(it.x,it.z)[0]<1.41&&se(it,ve)<3.2&&Zi(6,fr(Ln,ne.z+1.7),ze[29],"地下通路"),n>Rn-.27&&n<Rn+3&&Math.abs(t-ue)<1&&se(it,ve)<3.2&&Zi(7,ze[19],ze[18],"帰りの階段"),n>0&&t>-22&&t<-18&&se(it,ve)<3.2&&Zi(8,Bn([-1.22,ze[12].z]),ze[12],"北回廊",!0),se(it,ze[11])<4.3&&se(it,ve)<3.2&&Zi(9,ze[10],ze[9],"西回廊出口"),se(it,jf)<1.42&&se(ve,jf)<2.12&&(Q.mode="won")):(n>-13.05&&t>0&&Zi(1,ze[10],ze[11],"西回廊入口"),Ze.open&&t<-23&&n>0&&Zi(2,Bn([Vt-1.8,-23.24]),Bn([Vt,-23.5]),"北の扉",!0),n<Rn+.34&&it.floor<-3.4&&Zi(3,ze[19],ze[20],"階段下"),se(it,ze[30])<3.2&&Zi(4,ze[30],ze[31],"牢の入口"))}function pv(n,t){if(!Q.back)return;const e=Ar.at(-1)??ve;if((se(e,it)>.079||e.low!==Q.crouch)&&Ar.push({...ou(it),low:Q.crouch}),ve.walking=!1,Q.hold)return;const i=se(it,ve);if(!(i>1.24||Ar.length>18||!t&&wc>.6&&i>.93)){ve.low=Q.crouch||Sc(ve.x,ve.z);return}let s=n*(i>2.8?4.4:3.36);for(;Ar.length&&s>0;){const o=Ar[0],a=se(ve,o);if(a>.001){const c=Math.min(s/a,1);ve.yaw=Fn(ve,o),ve.low=o.low||Sc(ve.x,ve.z);for(const l of["x","z","floor"])ve[l]+=(o[l]-ve[l])*c;ve.stride+=Math.min(s,a)*5.2,ve.walking=!0}if(a<=s&&Ar.shift(),s-=a,Ar.length<12&&se(it,ve)<.87)break}}function mv(n,t){if(Q.mode==="play"){Q.seconds+=n,Q.ttl-=n,Q.grace=Math.max(0,Q.grace-n),wc=t>0?0:wc+n,Q.eye+=((Q.crouch?1:0)-Q.eye)*(1-Math.exp(-n*15)),pv(n,t);for(const e of us)!e.used&&se(it,e)<1.12&&(Q.bells++,e.used=!0,ii("小鈴を拾った　·　近くの敵の気を引ける"));Q.watch=null,Q.alert=0;for(const e of Hi)if(av(e,n,Q,it,ve,Hi,t>n*.42),e.alert>Q.alert&&(Q.alert=e.alert,Q.watch=e),Q.mode==="lost")break;Q.mode==="play"&&(dv(),Q.near=r2(),Q.lowGate=se(ks,it)<2.55)}}$f();const N0=3550760,Mo=11832151;function gv(n,t){const{cloth:e,pad:i,pill:r,cord:s}=n,o=t===5,a=o?375:350,c=o?877:905,l=[12634323,11189687,10200247,13683407,14995893,15267071][t],u=[1,.985,1.02,1.03,.98,.878][t],h=[[.822,.143,.091,-.005,557,535,116,.71],[.848,.177,.112,0,540,514,124,.93],[.917,.188,.131,.01,498,482,124,.87],[.952,.192,.146,.008,481,466,126,.83],[.967,.203,.157,.004,468,454,126,1],[1.007,.196,.146,0,430,430,122,1],[1.029,.189,.143,0,414,402,114,.79],[1.055,.182,.133,0,398,386,110,.72],[1.081,.18,.137,.002,381,371,112,.87],[1.14,.174,.129,.004,336,336,111,.97],[1.204,.181,.135,.003,284,282,108,.99],[1.276,.191,.145,.001,238,233,112,1],[1.35,.209,.154,-.003,188,180,115,.98],[1.406,.221,.138,-.002,148,135,120,1],[1.46,.24,.122,0,110,100,135,.96],[1.496,.221,.11,-.002,88,88,122,.98],[1.526,.145,.094,-.005,63,65,60,.93],[1.55,.104,.086,-.01,48,47,47,.81],[1.593,.092,.083,-.015,18,20,46,.84],[1.593,.058,.055,-.015,19,22,38,.49]];e(h.map(([p,_,g,m,M,b,x,T])=>[o&&p>1.526?1.526+(p-1.526)*.3:p,0,m,_*u,g*(o?.87:1),o?Math.max(75,b):M,a,o?x*.79:x,c,o?x*.8:x*.98,T]),N6,l,22,.0022);const d=p=>(_,g)=>{const[m,M]=Dh(g,h.map(b=>[b[0],o?b[5]:b[4],b[6]]));return[((p?c:a)+(p?1:-1)*_*(p?660:695))/1254,m/1254]};if(o){const p=(_,g,m)=>[(354+_*440)/1254,(86+oe(g*61)*10+oe(55*m)*5)/1254];for(let _=0;_<3;_++)r(0,1.477+_*.027,-.012,.126-_*.007,.03,.12-_*.008,"chest",_%2?11530222:15204351,[-.02,0,_%2?.09:-.09],p,20);r(0,1.439,.115,.147,.112,.062,"chest",15134203,[0,0,0],d(!0),18),i(-.072,1.328,-.134,.089,.287,.039,"chest",15073279,.012,[.02,-.11,-.14],(_,g)=>[(438-(_+.072)*526)/1254,(82+(1.484-g)*676)/1254])}else{for(const p of jn){for(const[_,g,m,M]of[[1.233,.145,.161,"chest"],[1.112,.111,.149,"spine"]])i(p*.103,_,-m+.019,.119,g,.075,M,16513268,.015,[0,p*-.135,0],d(!1)),i(p*.103,_+.022,-m-.015,.114,.038,.013,M,15262423,.005,[.03,-p*.135,0],d(!1)),i(p*.103,_+.008,-m-.027,.022,.017,.008,M,Mo,.002,[0,-p*.135,0]),i(p*.103,_+.009,-m-.032,.015,.009,.004,M,N0,0);if(i(p*.166,.978,-.091,.079,.119,.075,"hips",N0,.013,[.036,-p*.55,0]),i(p*.154,.995,-.131,.066,.044,.015,"hips",5719608,.005,[.066,-p*.46,0]),r(p*.154,.99,-.143,.005,.005,.004,"hips",Mo),s([[p*.179,1.398,.082],[p*.165,1.503,.036],[p*.141,1.509,-.054],[p*.114,1.424,-.127],[p*.101,1.298,-.154]],.011,"chest",3486513),t===2){i(p*.155,1.506,0,.127,.016,.084,"chest",7617589,.006,[0,0,-p*.15]);for(let _=0;_<3;_++)i(p*(.136+_*.02),1.52-_*.003,0,.01,.007,.061,"chest",Mo,0)}}i(0,1.245,.155,.21,.342,.11,"chest",16249584,.028,[0,0,0],d(!0)),i(0,1.261,.214,.141,.24,.033,"chest",14540771,.014,[0,0,0],d(!0)),i(0,1.356,.234,.111,.015,.007,"chest",9717570,.003),i(0,.996,-.153,.069,.056,.018,"hips",Mo,.004),i(0,.996,-.164,.055,.041,.007,"hips",N0,.003)}for(const p of jn){const _="arm"+p,g="elbow"+p,m="hand"+p,M="thigh"+p,b="knee"+p,x="foot"+p,T=v=>v>1.398?Qi(_,"chest",xe((v-1.404)*3.9)):v>1.056?Qi(g,_,(v-1.089)/.112):Qi(m,g,(v-.875)/.073);e([[.89,.305,-.062,.044,.047,541,201,24,.88],[.904,.304,-.06,.049,.051,532,201,26,1],[.929,.302,-.051,.05,.05,518,201,26,.86],[.951,.301,-.041,.049,.05,502,202,25,.71],[.976,.3,-.031,.053,.057,477,203,26,.98],[1.022,.297,-.014,.055,.062,445,206,27,.93],[1.081,.288,.003,.062,.069,400,211,29,.96],[1.12,.283,.016,.058,.066,366,214,30,.76],[1.153,.28,.019,.069,.066,349,218,29,.95],[1.179,.277,.016,.061,.066,327,220,29,.79],[1.218,.274,.012,.061,.065,298,223,30,1],[1.263,.27,.008,.067,.073,262,226,31,.95],[1.292,.267,.006,.072,.079,242,228,31,1],[1.323,.263,.004,.072,.081,223,231,32,.97],[1.366,.252,.002,.072,.087,189,235,32,.99],[1.426,.234,0,.08,.09,145,244,28,.98],[1.473,.219,-.002,.072,.078,113,253,21,1],[1.5,.209,-.001,.042,.051,96,255,16,.88],[1.51,.196,0,.002,.002,92,258,11,.8]].map(([v,C,L,I,z,F,O,$,B])=>{const Y=o?O:Dh(F,[[90,211],[150,193],[240,178],[340,165],[400,158],[540,146]])[0],ot=(o?375-Y:350-Y)*.989,lt=o?$*.62:$*.67;return[v,p*(C-(o?.022:.015)),L,I*(o?.81:.94),z*(o?.87:1),o?Math.max(F*.95,131):Math.max(125,F),(o?372:346)-p*ot,lt,c+p*ot,lt*.91,B]}),T,l,12,.0038),o||(e([[1.282,.256,.006,.073,.082],[1.287,.256,.006,.074,.083],[1.32,.249,.003,.074,.084],[1.324,.248,.003,.073,.082]].map(([v,C,L,I,z],F)=>[v,p*C,L,I,z,232,t===2?386:173,20,t===2?386:173,20,F===0||F===3?.68:1]),()=>_,t===2?16766328:16770017,12,0),i(p*.303,1.377,0,.015,.076,.069,_,3486512,.006,[0,0,p*.25]),i(p*.314,1.382,0,.004,.032,.032,_,Mo,0,[.785,0,p*.25]),i(p*.317,1.382,0,.004,.023,.023,_,5060903,0,[.785,0,p*.25]));const R=o?4142386:3288364;r(p*.283,.856,-.084,.033,.077,.052,m,R,[.32,0,0]),r(p*.268,.853,-.123,.018,.048,.02,m,R,[.72,0,p*-.21]);for(let v=0;v<4;v++){const C=.811+v*.004,L=[.033,.037,.036,.029][v],I=-.135+v*.022;r(p*.281,C,I,.014,L,.013,m,R,[.24,-.04,p*-.22]),r(p*.264,C-L-.009,I-.01,.012,.026,.012,m,R,[.25,0,-p*.78]),r(p*.305,.843+v*.004,I+.01,.013,.018,.011,m,4735810)}if(e([[.166,.132,.006,.065,.073,1097,251,36,.84],[.186,.132,.009,.069,.078,1085,251,35,1],[.207,.133,.009,.067,.072,1064,251,34,.78],[.237,.133,.009,.071,.078,1049,251,34,.98],[.279,.131,.007,.065,.078,1010,252,34,.97],[.349,.129,.008,.07,.088,941,254,36,1],[.411,.125,.004,.074,.083,886,258,39,.96],[.456,.121,-.009,.068,.08,836,258,40,.82],[.48,.118,-.023,.077,.081,820,258,41,.97],[.517,.115,-.029,.078,.085,796,258,43,1],[.546,.114,-.023,.079,.092,765,259,44,.98],[.571,.112,-.018,.078,.089,742,259,46,.87],[.63,.109,-.011,.087,.099,701,261,48,1],[.702,.107,-.002,.093,.11,646,264,54,.95],[.794,.101,0,.098,.119,569,274,58,.97],[.858,.095,.002,.101,.123,518,278,61,.78],[.924,.09,.006,.094,.128,484,281,57,.65],[.953,.088,.01,.064,.089,480,281,53,.6]].map(([v,C,L,I,z,F,O,$,B])=>{const Y=(350-O)*(o?.86:.927);return[v,C*p,L,I*(o?.95:1),z*(o?.92:1),o?F*1.011:F,(o?372:344)-p*Y,$*.74,(o?875:906)+p*(Y+1),$*.74,B]}),v=>v>.808?Qi(M,"hips",(v-.808)/.164):v>.24?Qi(b,M,(v-.461)/.111):Qi(x,b,(v-.11)/.08),l,14,.0036),!o){const v=(C,L,I)=>[(344-p*111-I*80)/1254,(631-(L-.697)*642)/1254];i(p*.199,.709,0,.057,.195,.144,M,14144720,.018,[.021,0,-p*.045],v),i(p*.224,.756,-.001,.018,.063,.146,M,12566980,.009,[0,0,0],v),r(p*.236,.741,0,.004,.009,.009,M,Mo),(t===3||t===1)&&i(p*.114,.509,-.103,.124,.134,.055,b,3553078,.024)}const y=o?13353910:12237502;e([[.02,.135,-.05,.069,.143,1232],[.054,.135,-.051,.067,.139,1217],[.08,.135,-.048,.063,.122,1197],[.119,.135,-.009,.056,.084,1156],[.18,.132,.006,.057,.067,1108],[.21,.132,.006,.049,.056,1105]].map(([v,C,L,I,z,F])=>[v,p*C,L,I,z,F,(o?370:343)-p*(o?86:91),21,(o?875:905)+p*(o?88:92),21]),()=>x,y,12,0),i(p*.135,.023,-.049,.137,.043,.286,x,1776411,.018);for(let v=0;v<3;v++)i(p*.135,.108+v*.021,-.105+v*.015,.069,.005,.012,x,N0,.002,[.12,0,v%2?.08:-.08])}}const _v=JSON.parse("[173,155,133,246,33,7,382,398,362,263,466,249,308,415,324,78,95,191,356,389,264,127,34,162,368,264,389,139,162,34,267,0,302,37,72,0,11,302,0,11,0,72,349,451,350,120,121,231,452,350,451,232,231,121,267,302,269,37,39,72,303,269,302,73,72,39,357,343,350,128,121,114,277,350,343,47,114,121,350,452,357,121,128,232,453,357,452,233,232,128,299,333,297,69,67,104,332,297,333,103,104,67,175,152,396,175,171,152,377,396,152,148,152,171,381,384,382,154,155,157,398,382,384,173,157,155,280,347,330,50,101,118,348,330,347,119,118,101,269,303,270,39,40,73,304,270,303,74,73,40,9,336,151,9,151,107,337,151,336,108,107,151,344,278,360,115,131,48,279,360,278,49,48,131,262,431,418,32,194,211,424,418,431,204,211,194,304,408,270,74,40,184,409,270,408,185,184,40,272,310,407,42,183,80,415,407,310,191,80,183,322,270,410,92,186,40,409,410,270,185,40,186,347,449,348,118,119,229,450,348,449,230,229,119,434,432,430,214,210,212,422,430,432,202,212,210,313,314,18,83,18,84,17,18,314,17,84,18,307,375,306,77,76,146,291,306,375,61,146,76,259,387,260,29,30,160,388,260,387,161,160,30,286,414,384,56,157,190,398,384,414,173,190,157,418,424,406,194,182,204,335,406,424,106,204,182,367,416,364,138,135,192,434,364,416,214,192,135,391,423,327,165,98,203,358,327,423,129,203,98,298,301,284,68,54,71,251,284,301,21,71,54,4,275,5,4,5,45,281,5,275,51,45,5,254,373,253,24,23,144,374,253,373,145,144,23,320,321,307,90,77,91,375,307,321,146,91,77,280,425,411,50,187,205,427,411,425,207,205,187,421,313,200,201,200,83,18,200,313,18,83,200,335,321,406,106,182,91,405,406,321,181,91,182,405,321,404,181,180,91,320,404,321,90,91,180,17,314,16,17,16,84,315,16,314,85,84,16,425,266,426,205,206,36,423,426,266,203,36,206,369,396,400,140,176,171,377,400,396,148,171,176,391,269,322,165,92,39,270,322,269,40,39,92,417,465,413,193,189,245,464,413,465,244,245,189,257,258,386,27,159,28,385,386,258,158,28,159,260,388,467,30,247,161,466,467,388,246,161,247,248,456,419,3,196,236,399,419,456,174,236,196,333,298,332,104,103,68,284,332,298,54,68,103,285,8,417,55,193,8,168,417,8,168,8,193,340,261,346,111,117,31,448,346,261,228,31,117,285,417,441,55,221,193,413,441,417,189,193,221,327,460,326,98,97,240,328,326,460,99,240,97,277,355,329,47,100,126,371,329,355,142,126,100,309,392,438,79,218,166,439,438,392,219,166,218,381,382,256,154,26,155,341,256,382,112,155,26,360,279,420,131,198,49,429,420,279,209,49,198,365,364,379,136,150,135,394,379,364,169,135,150,355,277,437,126,217,47,343,437,277,114,47,217,443,444,282,223,52,224,283,282,444,53,224,52,281,275,363,51,134,45,440,363,275,220,45,134,431,262,395,211,170,32,369,395,262,140,32,170,337,299,338,108,109,69,297,338,299,67,69,109,335,273,321,106,91,43,375,321,273,146,43,91,348,450,349,119,120,230,451,349,450,231,230,120,467,359,342,247,113,130,446,342,359,226,130,113,282,283,334,52,105,53,293,334,283,63,53,105,250,458,462,20,242,238,461,462,458,241,238,242,276,353,300,46,70,124,383,300,353,156,124,70,325,292,324,96,95,62,308,324,292,78,62,95,283,276,293,53,63,46,300,293,276,70,46,63,447,264,345,227,116,34,372,345,264,143,34,116,352,345,346,123,117,116,340,346,345,111,116,117,1,19,274,1,44,19,354,274,19,125,19,44,248,281,456,3,236,51,363,456,281,134,51,236,425,426,427,205,207,206,436,427,426,216,206,207,380,381,252,153,22,154,256,252,381,26,154,22,391,393,269,165,39,167,267,269,393,37,167,39,199,428,200,199,200,208,421,200,428,201,208,200,330,329,266,101,36,100,371,266,329,142,100,36,422,432,273,202,43,212,287,273,432,57,212,43,290,250,328,60,99,20,462,328,250,242,20,99,258,286,385,28,158,56,384,385,286,157,56,158,342,446,353,113,124,226,265,353,446,35,226,124,257,386,259,27,29,159,387,259,386,160,159,29,430,422,431,210,211,202,424,431,422,204,202,211,445,342,276,225,46,113,353,276,342,124,113,46,424,422,335,204,106,202,273,335,422,43,202,106,306,292,307,76,77,62,325,307,292,96,62,77,366,447,352,137,123,227,345,352,447,116,227,123,302,268,303,72,73,38,271,303,268,41,38,73,371,358,266,142,36,129,423,266,358,203,129,36,327,294,460,98,240,64,455,460,294,235,64,240,294,331,278,64,48,102,279,278,331,49,102,48,303,271,304,73,74,41,272,304,271,42,41,74,427,436,434,207,214,216,432,434,436,212,216,214,304,272,408,74,184,42,407,408,272,183,42,184,394,430,395,169,170,210,431,395,430,211,210,170,395,369,378,170,149,140,400,378,369,176,140,149,296,334,299,66,69,105,333,299,334,104,105,69,417,168,351,193,122,168,6,351,168,6,168,122,280,411,352,50,123,187,376,352,411,147,187,123,319,320,325,89,96,90,307,325,320,77,90,96,285,295,336,55,107,65,296,336,295,66,65,107,404,320,403,180,179,90,319,403,320,89,90,179,330,348,329,101,100,119,349,329,348,120,119,100,334,293,333,105,104,63,298,333,293,68,63,104,323,454,366,93,137,234,447,366,454,227,234,137,16,315,15,16,15,85,316,15,315,86,85,15,429,279,358,209,129,49,331,358,279,102,49,129,15,316,14,15,14,86,317,14,316,87,86,14,8,285,9,8,9,55,336,9,285,107,55,9,329,349,277,100,47,120,350,277,349,121,120,47,252,253,380,22,153,23,374,380,253,145,23,153,402,403,318,178,88,179,319,318,403,89,179,88,351,6,419,122,196,6,197,419,6,197,6,196,324,318,325,95,96,88,319,325,318,89,88,96,397,367,365,172,136,138,364,365,367,135,138,136,288,435,397,58,172,215,367,397,435,138,215,172,438,439,344,218,115,219,278,344,439,48,219,115,271,311,272,41,42,81,310,272,311,80,81,42,5,281,195,5,195,51,248,195,281,3,51,195,273,287,375,43,146,57,291,375,287,61,57,146,396,428,175,171,175,208,199,175,428,199,208,175,268,312,271,38,41,82,311,271,312,81,82,41,444,445,283,224,53,225,276,283,445,46,225,53,254,339,373,24,144,110,390,373,339,163,110,144,295,282,296,65,66,52,334,296,282,105,52,66,346,448,347,117,118,228,449,347,448,229,228,118,454,356,447,234,227,127,264,447,356,34,127,227,336,296,337,107,108,66,299,337,296,69,66,108,151,337,10,151,10,108,338,10,337,109,108,10,278,439,294,48,64,219,455,294,439,235,219,64,407,415,292,183,62,191,308,292,415,78,191,62,358,371,429,129,209,142,355,429,371,126,142,209,345,372,340,116,111,143,265,340,372,35,143,111,388,390,466,161,246,163,249,466,390,7,163,246,352,346,280,123,50,117,347,280,346,118,117,50,295,442,282,65,52,222,443,282,442,223,222,52,19,94,354,19,125,94,370,354,94,141,94,125,295,285,442,65,222,55,441,442,285,221,55,222,419,197,248,196,3,197,195,248,197,195,197,3,359,263,255,130,25,33,249,255,263,7,33,25,275,274,440,45,220,44,457,440,274,237,44,220,300,383,301,70,71,156,368,301,383,139,156,71,417,351,465,193,245,122,412,465,351,188,122,245,466,263,467,246,247,33,359,467,263,130,33,247,389,251,368,162,139,21,301,368,251,71,21,139,374,386,380,145,153,159,385,380,386,158,159,153,379,394,378,150,149,169,395,378,394,170,169,149,351,419,412,122,188,196,399,412,419,174,196,188,426,322,436,206,216,92,410,436,322,186,92,216,387,373,388,160,161,144,390,388,373,163,144,161,393,326,164,167,164,97,2,164,326,2,97,164,354,370,461,125,241,141,462,461,370,242,141,241,0,267,164,0,164,37,393,164,267,167,37,164,11,12,302,11,72,12,268,302,12,38,12,72,386,374,387,159,160,145,373,387,374,144,145,160,12,13,268,12,38,13,312,268,13,82,13,38,293,300,298,63,68,70,301,298,300,71,70,68,340,265,261,111,31,35,446,261,265,226,35,31,380,385,381,153,154,158,384,381,385,157,158,154,280,330,425,50,205,101,266,425,330,36,101,205,423,391,426,203,206,165,322,426,391,92,165,206,429,355,420,209,198,126,437,420,355,217,126,198,391,327,393,165,167,98,326,393,327,97,98,167,457,438,440,237,220,218,344,440,438,115,218,220,382,362,341,155,112,133,463,341,362,243,133,112,457,461,459,237,239,241,458,459,461,238,241,239,434,430,364,214,135,210,394,364,430,169,210,135,414,463,398,190,173,243,362,398,463,133,243,173,262,428,369,32,140,208,396,369,428,171,208,140,457,274,461,237,241,44,354,461,274,125,44,241,316,403,317,86,87,179,402,317,403,178,179,87,315,404,316,85,86,180,403,316,404,179,180,86,314,405,315,84,85,181,404,315,405,180,181,85,313,406,314,83,84,182,405,314,406,181,182,84,418,406,421,194,201,182,313,421,406,83,182,201,366,401,323,137,93,177,361,323,401,132,177,93,408,407,306,184,76,183,292,306,407,62,183,76,408,306,409,184,185,76,291,409,306,61,76,185,410,409,287,186,57,185,291,287,409,61,185,57,436,410,432,216,212,186,287,432,410,57,186,212,434,416,427,214,207,192,411,427,416,187,192,207,264,368,372,34,143,139,383,372,368,156,139,143,457,459,438,237,218,239,309,438,459,79,239,218,352,376,366,123,137,147,401,366,376,177,147,137,4,1,275,4,45,1,274,275,1,44,1,45,428,262,421,208,201,32,418,421,262,194,32,201,327,358,294,98,64,129,331,294,358,102,129,64,367,435,416,138,192,215,433,416,435,213,215,192,455,439,289,235,59,219,392,289,439,166,219,59,328,462,326,99,97,242,370,326,462,141,242,97,326,370,2,97,2,141,94,2,370,94,141,2,460,455,305,240,75,235,289,305,455,59,235,75,448,339,449,228,229,110,254,449,339,24,110,229,261,446,255,31,25,226,359,255,446,130,226,25,449,254,450,229,230,24,253,450,254,23,24,230,450,253,451,230,231,23,252,451,253,22,23,231,451,252,452,231,232,22,256,452,252,26,22,232,256,341,452,26,232,112,453,452,341,233,112,232,413,464,414,189,190,244,463,414,464,243,244,190,441,413,286,221,56,189,414,286,413,190,189,56,441,286,442,221,222,56,258,442,286,28,56,222,442,258,443,222,223,28,257,443,258,27,28,223,444,443,259,224,29,223,257,259,443,27,223,29,259,260,444,29,224,30,445,444,260,225,30,224,260,467,445,30,225,247,342,445,467,113,247,225,250,309,458,20,238,79,459,458,309,239,79,238,290,305,392,60,166,75,289,392,305,59,75,166,460,305,328,240,99,75,290,328,305,60,75,99,376,433,401,147,177,213,435,401,433,215,213,177,250,290,309,20,79,60,392,309,290,166,60,79,411,416,376,187,147,192,433,376,416,213,192,147,341,463,453,112,233,243,464,453,463,244,243,233,453,464,357,233,128,244,465,357,464,245,244,128,412,343,465,188,245,114,357,465,343,128,114,245,437,343,399,217,174,114,412,399,343,188,114,174,363,440,360,134,131,220,344,360,440,115,220,131,456,420,399,236,174,198,437,399,420,217,198,174,456,363,420,236,198,134,360,420,363,131,134,198,361,401,288,132,58,177,435,288,401,215,177,58,353,265,383,124,156,35,372,383,265,143,35,156,255,249,339,25,110,7,390,339,249,163,7,110,261,255,448,31,228,25,339,448,255,110,25,228,14,317,13,14,13,87,312,13,317,82,87,13,317,402,312,87,82,178,311,312,402,81,178,82,402,318,311,178,81,88,310,311,318,80,88,81,318,324,310,88,80,95,415,310,324,191,95,80]"),xv=[[356,389,251,284,332,297,338,10,109,67,103,54,21,162,127,234,93,132,58,172,136,150,149,176,148,152,377,400,378,379,365,397,288,361,323,454]],vv=JSON.parse("[[[399,650,-51],[397,575,-116],[398,593,-56],[378,498,-94],[397,552,-125],[396,521,-120],[396,445,-70],[253,431,18],[395,403,-63],[395,376,-72],[393,253,-56],[399,656,-47],[400,662,-39],[400,667,-26],[400,666,-24],[400,674,-26],[400,683,-30],[400,694,-26],[401,727,-3],[397,585,-104],[375,584,-73],[165,348,109],[311,448,-1],[290,451,0],[269,451,5],[243,440,21],[328,443,0],[272,398,-16],[298,399,-15],[250,403,-10],[238,410,0],[223,456,33],[318,769,26],[245,426,24],[157,444,129],[195,443,52],[293,547,-12],[375,644,-49],[378,661,-36],[352,651,-36],[337,658,-19],[359,662,-27],[345,665,-13],[306,691,17],[378,574,-114],[375,552,-123],[206,400,-1],[335,489,-23],[329,562,-59],[328,549,-53],[232,545,12],[376,523,-113],[257,385,-42],[227,389,-26],[185,312,61],[354,401,-57],[321,405,-7],[290,671,21],[174,657,212],[344,576,-48],[362,583,-51],[318,672,18],[323,670,12],[213,374,-16],[328,571,-45],[299,388,-53],[294,368,-59],[270,264,-28],[200,341,17],[284,312,-46],[193,389,17],[179,369,61],[376,654,-45],[356,657,-33],[341,661,-18],[350,580,-45],[320,671,15],[331,673,2],[325,670,12],[354,571,-81],[348,667,-8],[362,665,-17],[380,666,-24],[374,726,-3],[377,692,-26],[378,682,-29],[379,673,-24],[381,665,-22],[349,666,-7],[345,670,-10],[342,675,-12],[340,681,-8],[313,632,-15],[154,541,232],[398,590,-73],[337,668,3],[334,671,2],[369,591,-50],[337,584,-28],[365,587,-52],[314,502,-14],[281,518,-8],[325,559,-39],[219,283,12],[234,321,-17],[248,365,-39],[324,704,8],[346,374,-69],[336,310,-61],[327,255,-50],[253,448,13],[200,472,47],[339,438,3],[217,419,18],[349,475,-33],[341,556,-82],[177,488,72],[216,488,29],[244,496,10],[285,491,0],[314,480,-5],[335,471,-13],[376,450,-61],[181,536,71],[199,418,27],[386,585,-102],[336,512,-28],[150,439,204],[351,460,-17],[324,559,-16],[233,429,27],[341,541,-75],[161,597,228],[338,430,8],[358,530,-98],[221,715,103],[220,741,144],[160,539,151],[196,683,126],[167,402,100],[311,796,41],[388,590,-71],[318,529,-18],[178,446,74],[272,437,7],[289,437,2],[328,677,6],[186,582,84],[353,829,51],[282,796,90],[252,774,114],[394,310,-65],[402,832,45],[307,435,1],[323,432,3],[334,431,7],[183,413,49],[318,416,-1],[299,410,-7],[280,410,-6],[264,414,-1],[255,419,7],[155,389,161],[261,434,13],[398,612,-49],[331,619,-28],[344,572,-58],[370,612,-48],[396,421,-57],[249,747,83],[278,772,64],[352,810,22],[195,705,180],[332,424,4],[362,485,-62],[402,815,17],[315,816,66],[166,590,154],[363,665,-16],[360,671,-18],[358,678,-21],[357,688,-18],[346,717,0],[333,667,0],[330,666,-1],[326,665,-1],[298,650,2],[215,594,41],[363,461,-46],[353,420,-10],[340,420,-2],[337,668,3],[209,649,81],[371,424,-40],[331,742,14],[396,495,-102],[376,475,-80],[396,471,-85],[348,520,-57],[401,788,2],[401,756,0],[366,753,4],[281,701,32],[307,577,-10],[304,725,24],[261,575,-1],[289,601,-5],[243,612,21],[357,784,7],[336,531,-39],[259,720,55],[288,747,44],[264,674,32],[190,621,97],[236,676,55],[176,639,150],[273,632,8],[350,498,-44],[347,567,-86],[335,570,-61],[357,553,-105],[336,406,-19],[299,396,-27],[267,394,-27],[241,398,-19],[225,406,-4],[216,436,36],[156,491,141],[236,465,23],[258,471,10],[287,469,2],[313,463,0],[333,456,-4],[347,450,-5],[152,489,225],[336,576,-49],[362,507,-77],[363,569,-104],[374,580,-94],[362,572,-92],[343,582,-41],[378,583,-99],[381,587,-72],[345,432,4],[357,439,-9],[363,445,-26],[249,423,14],[231,418,14],[414,498,-93],[537,430,22],[420,583,-72],[618,344,114],[481,447,1],[501,449,2],[522,450,8],[547,439,25],[463,442,2],[518,398,-13],[492,399,-13],[538,402,-7],[551,409,3],[567,453,36],[483,766,27],[545,425,27],[629,439,134],[594,440,57],[501,545,-10],[423,644,-48],[421,661,-35],[446,650,-34],[462,657,-18],[440,662,-26],[455,664,-11],[494,689,19],[415,574,-114],[418,552,-123],[581,399,3],[457,488,-22],[466,561,-57],[466,548,-51],[562,541,16],[416,522,-112],[530,385,-40],[560,389,-22],[598,309,65],[436,402,-56],[470,405,-5],[510,669,23],[620,650,217],[451,574,-47],[434,581,-51],[483,670,20],[479,669,14],[572,374,-12],[467,569,-44],[489,389,-51],[494,369,-57],[514,263,-25],[583,338,21],[501,311,-43],[593,388,22],[605,366,66],[423,654,-44],[443,657,-31],[459,661,-17],[446,578,-44],[482,669,17],[471,672,4],[476,669,13],[441,569,-80],[452,666,-7],[437,665,-16],[419,666,-24],[428,725,-2],[423,692,-25],[423,682,-28],[422,672,-24],[419,665,-22],[452,666,-6],[456,669,-8],[459,675,-10],[462,681,-6],[485,630,-14],[636,535,237],[464,667,5],[467,670,3],[427,590,-50],[458,583,-26],[430,586,-51],[478,500,-12],[513,516,-5],[470,557,-37],[565,281,16],[550,320,-13],[538,366,-36],[476,703,10],[443,375,-68],[451,309,-60],[459,254,-49],[538,446,17],[591,469,51],[453,438,4],[571,418,22],[442,474,-32],[453,555,-81],[614,483,77],[576,484,33],[548,493,13],[508,489,2],[478,479,-3],[456,470,-11],[416,450,-61],[611,531,76],[588,416,31],[408,584,-102],[457,511,-27],[635,435,209],[440,459,-17],[471,557,-14],[556,428,31],[453,539,-73],[632,591,233],[453,430,9],[435,529,-97],[577,710,106],[578,736,147],[631,534,157],[600,677,130],[618,398,106],[492,793,43],[407,589,-71],[476,527,-16],[611,442,80],[518,436,10],[502,436,4],[474,675,8],[608,576,89],[451,828,52],[519,793,92],[548,769,116],[484,434,3],[468,431,5],[458,431,9],[604,410,53],[473,416,1],[491,410,-5],[510,410,-4],[525,413,2],[535,418,10],[629,384,166],[529,433,16],[466,617,-26],[450,571,-57],[427,612,-47],[550,742,86],[523,768,66],[451,809,22],[601,699,184],[460,424,5],[430,485,-62],[488,813,68],[627,585,160],[438,664,-15],[440,671,-17],[443,679,-20],[445,688,-17],[455,716,0],[468,667,1],[471,665,1],[474,664,1],[501,649,4],[580,590,45],[428,461,-45],[437,420,-9],[451,420,0],[463,667,4],[587,645,85],[420,424,-40],[469,740,15],[415,475,-80],[445,519,-56],[436,753,4],[519,698,34],[488,575,-8],[496,722,25],[534,572,1],[507,598,-3],[553,608,23],[446,783,8],[458,530,-38],[540,716,57],[513,743,46],[534,670,34],[605,615,102],[562,672,57],[619,633,155],[524,629,10],[443,497,-43],[446,565,-85],[460,569,-59],[437,552,-104],[454,406,-18],[491,396,-25],[522,394,-25],[547,397,-16],[563,405,0],[573,434,40],[633,486,147],[555,463,27],[533,469,13],[505,468,4],[478,462,2],[459,455,-2],[444,449,-4],[637,484,231],[459,574,-48],[430,506,-76],[431,568,-103],[421,579,-93],[432,571,-92],[453,581,-40],[416,582,-99],[414,587,-72],[446,432,6],[434,439,-8],[429,445,-25],[541,422,17],[559,417,17]],[[1162,662,-54],[1158,587,-111],[1160,608,-54],[1140,518,-88],[1158,567,-120],[1157,539,-113],[1157,468,-63],[1017,449,24],[1156,414,-55],[1156,385,-63],[1154,269,-48],[1162,670,-51],[1162,678,-43],[1162,684,-30],[1163,684,-30],[1163,694,-31],[1163,706,-34],[1163,719,-28],[1163,740,-3],[1159,598,-99],[1143,598,-69],[933,364,117],[1071,471,2],[1051,472,4],[1031,472,10],[1008,459,27],[1088,468,3],[1037,409,-9],[1062,412,-10],[1015,413,-2],[1002,421,7],[988,474,39],[1089,769,24],[1010,443,30],[927,459,135],[962,459,60],[1060,567,-10],[1141,657,-51],[1143,677,-39],[1120,665,-38],[1105,674,-23],[1127,679,-32],[1113,682,-18],[1075,705,13],[1143,587,-109],[1139,567,-117],[969,406,12],[1100,511,-20],[1103,583,-55],[1101,571,-50],[998,564,17],[1139,541,-106],[1017,388,-29],[988,393,-11],[951,327,71],[1112,412,-47],[1084,423,-4],[1061,685,16],[958,660,212],[1119,595,-47],[1133,600,-49],[1087,688,12],[1092,687,6],[976,378,-1],[1103,593,-43],[1057,393,-41],[1052,374,-47],[1033,280,-18],[964,351,29],[1045,324,-35],[957,395,30],[944,381,71],[1141,668,-48],[1123,673,-36],[1109,678,-22],[1123,599,-42],[1090,688,9],[1098,691,-3],[1095,687,5],[1125,586,-77],[1116,684,-13],[1130,683,-21],[1145,683,-28],[1137,739,-2],[1141,717,-27],[1141,704,-32],[1143,693,-29],[1145,683,-28],[1116,685,-13],[1112,689,-15],[1108,695,-16],[1105,702,-12],[1083,648,-17],[931,551,234],[1159,604,-70],[1106,686,-3],[1102,689,-4],[1137,608,-48],[1111,606,-26],[1135,605,-49],[1078,524,-11],[1044,539,-3],[1098,582,-37],[983,298,23],[996,332,-5],[1008,369,-26],[1092,717,5],[1103,383,-59],[1096,324,-52],[1089,271,-42],[1016,467,19],[965,490,53],[1100,464,5],[982,431,26],[1113,498,-29],[1111,574,-77],[945,504,78],[979,507,34],[1006,517,14],[1046,513,4],[1076,504,-2],[1097,495,-9],[1138,472,-54],[952,552,76],[965,430,36],[1150,597,-98],[1104,535,-26],[921,455,208],[1113,484,-14],[1096,582,-15],[998,445,34],[1111,560,-70],[941,604,229],[1100,457,10],[1124,548,-92],[1004,717,99],[1005,737,142],[935,552,155],[979,687,125],[935,416,108],[1085,789,40],[1153,603,-69],[1086,551,-16],[946,461,82],[1033,457,11],[1050,459,5],[1095,695,1],[960,595,87],[1122,816,50],[1062,786,88],[1036,766,111],[1155,324,-58],[1164,820,43],[1067,458,4],[1083,457,6],[1095,458,10],[950,424,58],[1081,438,2],[1063,429,-2],[1045,427,-1],[1028,430,5],[1019,435,13],[924,405,168],[1024,453,18],[1161,627,-49],[1102,636,-27],[1118,591,-55],[1136,628,-46],[1157,440,-50],[1030,746,80],[1056,767,61],[1120,804,20],[980,705,180],[1094,449,6],[1126,506,-57],[1163,808,15],[1090,803,65],[945,600,156],[1130,684,-21],[1126,690,-23],[1123,699,-25],[1121,711,-21],[1112,730,-2],[1103,684,-6],[1099,683,-6],[1095,682,-6],[1069,665,-2],[987,609,43],[1126,483,-40],[1114,441,-7],[1102,443,1],[1106,686,-3],[987,659,80],[1132,444,-35],[1099,750,13],[1157,515,-96],[1139,496,-73],[1157,492,-79],[1115,541,-53],[1163,788,1],[1163,763,0],[1130,761,4],[1054,712,28],[1078,598,-9],[1075,734,22],[1029,593,0],[1059,619,-5],[1014,627,20],[1123,785,7],[1106,553,-37],[1036,725,52],[1062,749,41],[1038,686,28],[968,632,98],[1013,685,51],[957,645,151],[1045,648,6],[1116,520,-41],[1118,583,-82],[1109,590,-58],[1124,569,-98],[1097,421,-16],[1060,406,-20],[1029,402,-18],[1004,406,-8],[988,415,7],[982,451,43],[928,505,146],[999,484,29],[1020,491,16],[1048,491,6],[1074,487,2],[1094,481,0],[1108,475,-2],[925,502,228],[1111,596,-46],[1127,527,-72],[1130,584,-98],[1141,594,-89],[1132,587,-88],[1117,603,-39],[1144,596,-95],[1147,601,-69],[1107,458,7],[1118,464,-6],[1125,468,-21],[1014,439,20],[995,432,21],[1174,518,-88],[1300,448,18],[1175,598,-70],[1385,361,110],[1247,470,-1],[1266,471,0],[1286,470,5],[1310,457,22],[1228,467,0],[1278,408,-14],[1253,412,-14],[1301,412,-7],[1314,420,2],[1331,472,33],[1238,769,22],[1307,442,25],[1394,456,127],[1358,457,53],[1260,567,-14],[1183,657,-52],[1181,677,-40],[1204,666,-39],[1219,675,-25],[1197,680,-33],[1211,683,-20],[1249,705,10],[1174,587,-109],[1177,567,-117],[1346,404,6],[1218,511,-22],[1217,583,-57],[1218,572,-52],[1324,563,11],[1175,540,-106],[1296,386,-33],[1326,391,-16],[1363,324,64],[1201,411,-49],[1231,422,-7],[1263,685,13],[1372,659,205],[1201,595,-48],[1187,600,-49],[1238,689,9],[1234,689,3],[1338,376,-7],[1217,593,-45],[1255,392,-44],[1259,373,-51],[1277,278,-22],[1349,349,23],[1265,323,-38],[1359,393,24],[1372,378,63],[1182,668,-48],[1201,673,-37],[1216,679,-24],[1196,599,-43],[1237,689,6],[1228,692,-6],[1231,689,3],[1194,586,-78],[1208,685,-15],[1195,684,-22],[1180,683,-29],[1188,738,-3],[1186,717,-28],[1185,705,-32],[1183,693,-29],[1180,684,-28],[1209,686,-14],[1214,690,-16],[1218,696,-18],[1221,703,-14],[1239,648,-20],[1396,549,226],[1220,687,-5],[1223,690,-6],[1183,608,-49],[1210,606,-28],[1185,605,-50],[1240,523,-13],[1275,538,-7],[1222,581,-39],[1329,295,17],[1315,329,-10],[1304,367,-31],[1233,718,3],[1208,383,-60],[1213,323,-54],[1220,270,-44],[1302,465,14],[1356,488,46],[1217,464,3],[1335,430,20],[1203,497,-30],[1207,574,-79],[1378,502,71],[1341,505,28],[1314,515,9],[1273,512,0],[1242,503,-5],[1220,494,-11],[1177,472,-55],[1372,550,69],[1353,428,30],[1168,597,-98],[1215,535,-28],[1402,452,199],[1203,483,-16],[1224,582,-17],[1319,444,29],[1207,560,-72],[1387,602,222],[1216,456,8],[1192,548,-93],[1325,717,94],[1325,737,136],[1391,549,147],[1350,686,118],[1384,414,101],[1243,788,37],[1166,603,-69],[1234,551,-19],[1375,459,75],[1283,456,6],[1267,458,1],[1232,696,-2],[1366,593,80],[1206,816,48],[1267,786,85],[1294,766,107],[1250,457,1],[1234,456,3],[1223,457,8],[1369,422,51],[1235,437,-1],[1253,428,-6],[1271,426,-5],[1287,429,0],[1297,434,8],[1396,401,159],[1293,452,13],[1219,636,-29],[1201,591,-57],[1185,628,-47],[1297,745,76],[1271,767,58],[1207,804,19],[1351,704,173],[1222,448,4],[1189,506,-59],[1239,803,62],[1383,598,149],[1196,684,-22],[1200,692,-24],[1204,701,-26],[1206,711,-22],[1213,730,-3],[1223,686,-8],[1227,684,-8],[1230,683,-9],[1254,666,-5],[1338,608,37],[1189,483,-41],[1201,441,-9],[1214,442,-1],[1219,687,-5],[1339,659,74],[1182,444,-36],[1227,749,11],[1176,496,-74],[1202,540,-55],[1196,761,3],[1271,711,24],[1242,598,-12],[1251,733,19],[1293,592,-4],[1263,619,-8],[1309,626,15],[1204,785,6],[1213,553,-39],[1290,725,48],[1265,748,38],[1286,685,24],[1359,630,91],[1313,685,46],[1371,644,144],[1277,647,2],[1201,520,-42],[1199,583,-83],[1210,590,-59],[1193,569,-99],[1218,421,-18],[1254,405,-23],[1285,401,-22],[1311,404,-13],[1327,413,1],[1336,450,37],[1396,503,138],[1320,483,23],[1298,490,11],[1270,490,2],[1243,485,-1],[1223,480,-3],[1208,474,-4],[1401,499,220],[1209,596,-48],[1189,526,-73],[1187,583,-99],[1177,593,-90],[1186,587,-89],[1204,603,-40],[1173,595,-95],[1172,601,-69],[1209,458,5],[1198,463,-8],[1191,468,-23],[1303,438,15],[1322,430,15]],[[320,433,-41],[322,373,-87],[321,389,-43],[308,320,-69],[322,357,-94],[321,336,-89],[321,283,-51],[213,272,15],[321,250,-45],[321,230,-51],[320,141,-37],[320,439,-38],[320,443,-32],[320,447,-23],[320,447,-23],[320,453,-24],[320,461,-27],[320,469,-24],[320,492,-7],[321,382,-78],[306,381,-55],[150,208,85],[258,284,1],[241,286,1],[225,287,5],[206,279,18],[271,280,1],[226,244,-10],[246,246,-9],[210,248,-5],[201,253,2],[191,290,26],[258,523,14],[207,268,20],[145,281,98],[171,279,41],[243,357,-10],[301,429,-39],[303,443,-30],[283,434,-30],[270,440,-17],[288,443,-24],[276,446,-13],[247,465,10],[308,373,-86],[306,357,-92],[176,244,2],[276,314,-16],[272,366,-45],[271,357,-40],[197,356,9],[307,337,-84],[213,232,-29],[191,235,-16],[166,181,49],[288,249,-40],[264,251,-3],[235,450,13],[153,443,156],[283,376,-37],[295,381,-40],[254,451,11],[257,450,7],[182,224,-8],[272,374,-35],[245,236,-37],[241,222,-41],[230,148,-16],[175,201,16],[238,182,-30],[167,236,16],[159,222,49],[301,436,-37],[286,439,-28],[273,443,-16],[287,379,-35],[256,450,9],[263,452,-1],[259,450,6],[290,371,-62],[278,447,-9],[290,446,-16],[304,446,-22],[299,492,-6],[301,468,-23],[302,460,-26],[303,453,-22],[304,446,-21],[278,448,-9],[275,451,-11],[273,455,-12],[271,460,-9],[256,420,-14],[141,356,174],[321,386,-56],[269,449,0],[266,451,-1],[300,387,-39],[278,383,-22],[297,384,-40],[259,324,-10],[233,336,-5],[269,365,-30],[192,161,13],[201,188,-9],[207,218,-26],[261,476,3],[281,229,-49],[277,181,-42],[272,142,-33],[213,284,11],[174,301,36],[280,276,3],[186,260,15],[287,304,-24],[281,361,-62],[158,314,55],[186,313,22],[206,320,8],[237,316,0],[260,308,-3],[276,301,-8],[307,287,-44],[161,350,53],[173,259,22],[313,381,-77],[277,331,-21],[138,279,154],[289,293,-12],[268,366,-13],[198,269,22],[281,350,-56],[145,398,170],[280,271,7],[294,342,-73],[186,485,73],[185,505,103],[147,354,113],[169,461,91],[151,249,78],[253,542,25],[315,385,-55],[263,344,-14],[159,281,58],[228,276,6],[241,277,3],[261,455,2],[164,385,62],[283,565,32],[231,544,62],[209,528,80],[320,182,-45],[320,567,27],[254,274,2],[268,272,4],[276,272,7],[162,255,39],[263,260,1],[248,256,-3],[234,256,-3],[221,259,1],[214,262,7],[142,239,123],[219,275,11],[321,404,-38],[271,409,-23],[283,373,-45],[299,404,-37],[321,266,-41],[207,508,57],[228,526,42],[283,552,9],[167,479,131],[275,267,4],[297,311,-46],[320,555,6],[255,556,43],[151,392,114],[290,447,-16],[288,451,-18],[286,457,-20],[284,465,-17],[278,485,-4],[266,448,-3],[263,447,-3],[261,446,-3],[243,434,-1],[185,394,29],[297,294,-33],[290,263,-6],[280,263,0],[269,449,0],[179,436,58],[304,268,-28],[267,504,6],[322,318,-75],[307,304,-58],[321,301,-62],[286,336,-43],[320,536,-5],[320,513,-5],[293,511,-2],[230,473,20],[254,379,-9],[247,492,14],[218,378,-2],[239,397,-5],[204,407,13],[286,534,-1],[277,344,-30],[214,488,37],[235,507,28],[218,453,20],[166,415,71],[197,455,37],[156,428,110],[226,421,4],[287,321,-32],[286,368,-65],[276,372,-47],[293,358,-78],[276,251,-12],[246,242,-18],[221,240,-18],[202,243,-12],[190,250,-1],[186,274,29],[144,317,106],[200,296,19],[217,301,9],[238,300,2],[259,295,1],[275,290,-1],[285,285,-2],[139,317,170],[277,376,-38],[297,327,-57],[297,369,-78],[305,378,-71],[297,372,-70],[282,381,-32],[308,379,-75],[310,383,-55],[285,272,5],[293,278,-5],[297,283,-18],[210,265,12],[196,260,12],[335,320,-69],[425,272,20],[337,381,-55],[482,207,91],[382,284,4],[397,286,4],[413,286,9],[432,278,22],[368,280,4],[412,244,-6],[392,246,-7],[428,247,-1],[437,252,6],[445,288,31],[381,521,16],[431,268,24],[488,280,105],[464,278,46],[397,357,-7],[339,429,-39],[337,442,-29],[357,434,-28],[369,440,-15],[351,444,-23],[363,445,-11],[391,465,12],[335,373,-86],[337,357,-92],[460,242,8],[364,314,-15],[370,366,-43],[370,357,-39],[441,355,13],[336,337,-83],[425,231,-25],[447,234,-12],[467,181,55],[353,248,-38],[375,251,-1],[403,449,15],[478,440,162],[358,376,-36],[347,381,-39],[385,450,13],[382,450,9],[455,223,-4],[370,373,-33],[394,235,-34],[398,221,-39],[406,148,-13],[459,201,22],[400,182,-27],[469,234,22],[475,221,55],[338,437,-36],[354,439,-26],[367,443,-15],[355,379,-34],[384,450,11],[376,452,1],[380,450,8],[352,370,-60],[361,447,-7],[349,446,-15],[335,446,-21],[340,491,-6],[338,468,-23],[338,460,-25],[337,452,-22],[335,447,-20],[361,447,-7],[364,450,-9],[367,455,-10],[369,459,-7],[384,419,-11],[490,354,180],[370,449,2],[373,451,0],[342,387,-38],[364,383,-21],[344,384,-39],[380,323,-8],[406,335,-2],[373,365,-28],[442,161,18],[435,187,-4],[431,217,-22],[377,475,5],[359,228,-47],[362,181,-40],[366,142,-31],[425,284,16],[461,300,42],[360,277,5],[451,259,21],[354,304,-22],[361,361,-60],[477,312,61],[451,312,27],[432,319,13],[402,315,4],[380,308,-1],[363,300,-7],[335,286,-43],[473,348,59],[463,258,28],[329,381,-77],[364,331,-19],[492,278,161],[352,293,-10],[373,365,-11],[439,269,27],[361,350,-55],[486,396,176],[360,271,9],[349,342,-72],[449,483,76],[449,502,107],[486,351,120],[465,458,96],[482,247,84],[386,540,27],[328,385,-54],[378,343,-12],[476,280,64],[411,276,10],[398,276,6],[379,455,4],[471,382,68],[355,565,33],[406,542,65],[427,526,83],[384,274,5],[372,272,6],[364,272,9],[473,254,45],[376,260,3],[390,256,0],[404,256,0],[416,258,5],[424,262,11],[489,238,130],[419,274,15],[369,409,-21],[358,373,-43],[342,404,-37],[429,505,61],[409,524,45],[356,552,10],[465,476,136],[365,266,6],[345,311,-45],[383,555,45],[482,390,120],[350,446,-14],[352,451,-16],[354,457,-18],[355,465,-16],[361,484,-2],[373,448,-1],[376,446,-1],[379,446,-1],[396,433,2],[452,392,34],[344,294,-32],[350,263,-4],[360,263,2],[370,448,2],[457,433,63],[337,268,-27],[372,503,8],[335,304,-58],[356,336,-41],[347,511,-2],[408,472,23],[386,379,-6],[391,490,16],[421,377,1],[401,397,-2],[434,405,17],[353,533,0],[365,344,-28],[423,485,40],[403,505,30],[420,451,24],[468,412,76],[440,453,41],[477,425,116],[412,420,7],[354,320,-31],[356,368,-64],[365,372,-45],[350,358,-78],[364,251,-11],[393,242,-15],[417,240,-14],[436,242,-7],[447,248,4],[450,273,34],[489,315,113],[437,296,23],[421,300,13],[400,299,6],[380,295,4],[365,289,1],[354,285,-1],[492,315,176],[364,376,-37],[346,326,-56],[346,369,-77],[338,377,-70],[345,372,-69],[360,381,-31],[334,379,-75],[333,383,-55],[355,272,6],[347,278,-4],[343,283,-17],[428,265,17],[442,260,17]],[[947,392,-59],[946,332,-94],[946,355,-54],[931,284,-64],[946,315,-98],[946,296,-88],[945,253,-35],[833,257,35],[944,222,-20],[944,202,-21],[944,124,12],[948,402,-58],[948,413,-53],[948,421,-45],[948,420,-44],[948,430,-47],[949,442,-51],[949,455,-49],[949,476,-34],[946,343,-86],[931,345,-63],[770,213,126],[876,268,17],[860,271,17],[844,271,22],[825,265,36],[890,264,18],[852,226,13],[871,227,13],[835,230,18],[825,237,25],[810,278,43],[885,505,-18],[827,254,41],[763,282,121],[792,270,62],[862,334,-10],[924,388,-57],[928,413,-51],[900,398,-47],[885,410,-34],[910,416,-43],[896,420,-31],[869,446,-10],[932,332,-92],[929,316,-95],[802,229,31],[895,292,-8],[888,335,-49],[887,327,-43],[815,338,12],[930,299,-83],[840,209,2],[817,216,15],[786,180,96],[913,222,-14],[887,233,18],[856,430,-5],[776,446,142],[901,344,-43],[917,349,-47],[872,431,-6],[877,430,-11],[808,207,26],[887,344,-41],[872,210,-8],[869,197,-9],[851,135,34],[797,192,56],[861,163,12],[792,224,47],[781,219,85],[925,401,-55],[905,407,-46],[891,415,-34],[906,347,-41],[874,430,-9],[883,433,-20],[879,429,-11],[911,335,-67],[901,424,-28],[914,421,-36],[930,420,-43],[926,475,-33],[926,454,-48],[927,441,-49],[929,429,-44],[930,420,-41],[901,424,-27],[897,429,-30],[893,435,-33],[890,442,-30],[874,393,-26],[760,364,180],[946,349,-65],[890,427,-18],[887,430,-20],[922,355,-49],[895,356,-30],[920,352,-49],[878,303,-3],[853,315,0],[884,337,-34],[812,153,63],[823,173,33],[834,197,8],[884,457,-20],[907,201,-18],[900,160,-1],[894,126,16],[832,270,29],[793,291,52],[899,260,21],[809,247,40],[908,280,-13],[900,326,-65],[775,306,69],[804,300,35],[825,303,19],[856,298,10],[878,290,7],[896,281,3],[929,257,-29],[777,340,59],[796,248,48],[938,342,-85],[895,306,-17],[758,288,179],[909,272,2],[883,340,-16],[819,256,44],[899,317,-57],[764,404,166],[900,254,26],[915,306,-73],[812,473,50],[812,499,76],[762,353,120],[792,454,73],[772,248,108],[880,526,-11],[940,349,-63],[881,320,-12],[778,276,79],[846,261,24],[859,261,20],[879,437,-17],[780,375,60],[912,553,-10],[859,532,27],[837,519,49],[944,160,-5],[950,555,-15],[873,259,19],[886,257,22],[895,256,26],[784,248,66],[885,245,21],[871,241,18],[857,240,18],[844,243,22],[836,247,28],[762,247,157],[838,259,30],[947,369,-51],[889,381,-35],[901,339,-49],[922,370,-50],[945,238,-21],[833,495,30],[855,511,10],[912,536,-29],[794,477,110],[896,250,24],[918,281,-37],[950,538,-34],[883,544,5],[766,390,112],[914,421,-35],[911,428,-38],[908,438,-41],[906,450,-40],[902,468,-29],[886,425,-20],[881,423,-20],[876,421,-20],[863,410,-15],[802,378,25],[919,268,-20],[911,243,15],[902,245,21],[890,426,-19],[800,423,45],[925,242,-8],[893,486,-22],[946,281,-70],[930,271,-48],[945,267,-52],[905,306,-40],[950,518,-40],[950,495,-37],[920,494,-33],[854,455,-1],[872,355,-14],[872,473,-11],[838,356,-6],[859,374,-13],[825,387,5],[915,516,-35],[893,317,-29],[839,471,13],[862,490,-1],[840,433,3],[784,405,62],[820,439,20],[775,425,99],[847,399,-7],[907,293,-26],[906,332,-70],[893,339,-52],[914,320,-81],[899,230,11],[872,221,8],[848,219,8],[828,224,15],[815,233,25],[807,263,50],[760,317,121],[820,283,34],[836,285,23],[857,284,16],[877,279,14],[894,273,13],[905,267,13],[759,326,186],[894,345,-44],[918,293,-52],[919,331,-83],[930,341,-78],[919,335,-75],[900,352,-39],[932,342,-83],[934,347,-63],[906,254,23],[914,258,12],[919,259,-2],[831,251,33],[818,245,34],[960,284,-64],[1058,258,34],[962,345,-63],[1117,211,125],[1015,269,16],[1031,271,17],[1047,271,21],[1065,265,36],[1000,265,18],[1037,226,12],[1019,228,13],[1054,230,17],[1065,237,24],[1080,276,43],[1013,504,-18],[1063,254,40],[1125,280,121],[1098,269,62],[1030,333,-10],[971,387,-57],[968,413,-51],[995,397,-47],[1010,408,-34],[986,415,-43],[1000,419,-31],[1027,445,-11],[960,332,-92],[962,316,-96],[1088,227,31],[996,291,-8],[1004,334,-49],[1005,327,-43],[1077,336,11],[961,298,-83],[1049,208,1],[1072,215,14],[1101,178,95],[977,221,-14],[1003,234,18],[1039,427,-5],[1117,443,142],[991,343,-44],[975,348,-48],[1024,429,-7],[1019,428,-11],[1081,206,25],[1005,343,-41],[1018,209,-8],[1021,197,-10],[1036,134,33],[1090,190,56],[1027,162,11],[1097,223,48],[1107,217,85],[970,400,-55],[991,407,-46],[1005,414,-34],[987,347,-41],[1022,429,-9],[1014,431,-20],[1017,428,-12],[981,334,-67],[996,423,-28],[983,421,-36],[966,420,-43],[973,474,-33],[972,454,-48],[970,441,-49],[969,428,-44],[966,420,-41],[996,423,-27],[1000,428,-30],[1004,434,-33],[1008,441,-30],[1020,392,-27],[1131,361,179],[1006,425,-18],[1010,428,-20],[971,355,-49],[998,355,-30],[973,352,-49],[1013,302,-3],[1039,314,0],[1008,336,-34],[1075,152,62],[1065,172,32],[1055,196,8],[1013,455,-20],[983,201,-18],[988,160,-1],[993,126,16],[1059,269,28],[1097,289,51],[991,261,20],[1081,246,39],[983,280,-13],[992,325,-65],[1115,303,68],[1087,298,34],[1066,301,18],[1036,297,10],[1013,290,7],[995,281,3],[961,257,-29],[1114,337,59],[1094,247,48],[954,342,-85],[997,305,-17],[1130,286,178],[982,272,2],[1009,339,-16],[1072,256,43],[993,317,-57],[1128,401,165],[990,256,26],[977,305,-73],[1083,471,49],[1083,497,75],[1129,349,119],[1102,450,73],[1116,246,108],[1019,525,-11],[953,348,-63],[1011,319,-12],[1111,274,79],[1044,261,24],[1031,262,20],[1018,435,-18],[1113,371,59],[988,552,-10],[1040,531,27],[1061,517,48],[1017,260,19],[1004,258,21],[995,257,25],[1105,246,66],[1005,246,21],[1019,242,17],[1033,241,18],[1046,244,22],[1054,248,27],[1126,244,156],[1052,260,29],[1004,380,-35],[991,339,-49],[972,370,-50],[1063,492,29],[1042,509,10],[988,535,-29],[1101,475,109],[994,251,24],[972,281,-37],[1016,543,5],[1126,387,111],[983,420,-35],[986,428,-38],[990,438,-41],[992,449,-40],[996,466,-29],[1011,424,-21],[1015,422,-21],[1020,419,-20],[1032,408,-15],[1090,375,24],[971,267,-20],[978,243,14],[988,245,21],[1005,425,-19],[1094,420,44],[964,242,-8],[1005,484,-22],[961,271,-48],[987,305,-40],[978,493,-34],[1043,453,-2],[1021,354,-14],[1026,471,-11],[1055,354,-6],[1035,372,-13],[1069,384,4],[985,515,-35],[999,316,-29],[1057,469,12],[1036,488,-1],[1055,430,3],[1109,401,61],[1075,436,20],[1118,421,99],[1047,397,-8],[984,293,-26],[986,331,-70],[999,338,-52],[978,319,-82],[991,230,11],[1018,221,7],[1042,219,8],[1062,224,14],[1075,232,25],[1083,262,49],[1129,314,121],[1071,282,34],[1055,284,23],[1034,283,15],[1013,279,14],[997,273,13],[985,267,12],[1131,323,185],[998,344,-44],[973,293,-52],[973,331,-83],[962,341,-78],[972,335,-75],[993,351,-39],[960,341,-83],[958,347,-63],[984,255,23],[976,258,12],[972,259,-2],[1059,251,33],[1073,245,34]],[[327,1062,-42],[327,1006,-85],[327,1022,-43],[313,950,-66],[326,989,-91],[326,966,-86],[326,912,-46],[220,900,18],[325,873,-39],[325,852,-43],[324,768,-29],[327,1068,-40],[327,1074,-34],[326,1079,-25],[327,1079,-24],[326,1085,-25],[326,1093,-28],[326,1102,-25],[327,1126,-7],[327,1014,-77],[312,1014,-54],[153,841,89],[262,913,3],[246,915,3],[231,915,7],[212,907,20],[275,911,4],[234,871,-6],[253,873,-6],[217,874,-2],[208,880,5],[196,920,28],[268,1155,11],[215,896,22],[147,913,100],[176,909,43],[250,990,-9],[310,1058,-40],[312,1074,-32],[294,1065,-31],[283,1073,-20],[299,1076,-26],[289,1078,-16],[259,1099,6],[314,1005,-84],[312,989,-89],[182,869,8],[281,945,-15],[280,1000,-44],[279,991,-39],[203,988,9],[312,968,-81],[219,853,-21],[197,858,-9],[169,812,56],[292,870,-34],[270,880,0],[248,1083,9],[162,1078,151],[292,1010,-37],[303,1015,-39],[271,1085,7],[274,1084,2],[187,847,-1],[280,1008,-35],[250,857,-30],[246,842,-34],[234,776,-8],[179,830,23],[242,808,-22],[172,862,22],[163,852,54],[310,1067,-38],[297,1071,-30],[286,1075,-19],[295,1013,-34],[272,1084,4],[279,1086,-5],[276,1084,2],[298,1005,-60],[291,1080,-12],[301,1079,-18],[313,1078,-23],[308,1125,-7],[310,1101,-24],[310,1092,-27],[312,1085,-24],[313,1078,-23],[292,1081,-12],[289,1084,-13],[286,1088,-15],[284,1093,-12],[265,1053,-16],[145,989,171],[327,1019,-55],[284,1082,-4],[282,1084,-5],[307,1021,-39],[286,1018,-22],[305,1018,-39],[265,956,-9],[240,968,-4],[277,999,-30],[196,790,21],[205,814,-1],[212,839,-19],[272,1109,0],[286,849,-41],[281,807,-34],[276,770,-25],[219,913,14],[179,932,38],[283,907,6],[192,888,19],[292,935,-21],[288,994,-60],[162,945,56],[191,944,24],[211,950,9],[242,947,2],[264,939,-2],[281,932,-6],[311,915,-40],[167,982,53],[178,887,26],[319,1014,-76],[283,963,-20],[140,912,155],[293,924,-9],[276,1000,-13],[204,898,25],[288,983,-54],[152,1031,166],[283,902,10],[299,973,-71],[197,1119,68],[195,1140,98],[151,986,112],[179,1095,87],[154,880,81],[262,1174,22],[321,1018,-54],[270,976,-13],[163,912,60],[234,904,9],[246,905,5],[277,1089,-2],[171,1017,60],[292,1198,28],[241,1177,58],[219,1163,75],[325,808,-37],[328,1200,24],[258,903,4],[271,902,6],[279,902,9],[166,884,43],[268,891,3],[254,887,-1],[241,887,0],[229,889,4],[222,892,10],[144,873,126],[226,902,13],[327,1036,-39],[280,1043,-23],[292,1007,-44],[307,1036,-37],[326,892,-36],[217,1141,53],[238,1159,38],[292,1185,7],[178,1114,126],[278,897,7],[302,941,-43],[328,1187,4],[264,1190,40],[157,1025,112],[302,1079,-18],[299,1084,-19],[297,1090,-21],[295,1098,-19],[288,1119,-6],[281,1081,-7],[279,1080,-7],[276,1079,-7],[254,1067,-4],[192,1026,28],[302,924,-29],[294,891,-3],[284,892,3],[284,1082,-4],[189,1069,55],[308,894,-24],[277,1137,4],[326,947,-72],[312,933,-55],[326,930,-59],[292,968,-41],[327,1168,-6],[328,1146,-6],[302,1144,-4],[241,1106,16],[262,1013,-9],[257,1124,11],[226,1010,-2],[248,1030,-6],[213,1039,12],[295,1166,-2],[284,977,-29],[225,1120,33],[246,1140,24],[230,1086,17],[174,1047,68],[208,1088,34],[164,1062,106],[236,1054,2],[293,952,-31],[293,1002,-64],[285,1006,-46],[299,990,-76],[280,877,-9],[252,867,-13],[228,865,-13],[209,868,-6],[197,876,4],[191,903,31],[147,949,106],[206,926,21],[222,931,11],[243,930,4],[263,926,2],[279,920,1],[289,916,0],[142,949,168],[286,1011,-37],[302,957,-54],[303,1003,-76],[311,1011,-69],[303,1005,-68],[290,1016,-31],[314,1013,-73],[316,1017,-54],[288,903,7],[297,907,-3],[302,912,-15],[218,894,15],[202,888,15],[339,950,-66],[429,899,19],[341,1014,-54],[493,838,92],[389,913,4],[404,914,5],[419,914,9],[437,906,22],[376,910,4],[416,870,-5],[397,873,-5],[432,873,0],[442,879,7],[453,917,30],[387,1154,12],[435,895,24],[500,910,103],[473,906,46],[402,988,-8],[343,1058,-40],[341,1073,-32],[360,1064,-30],[371,1071,-19],[354,1075,-26],[365,1077,-15],[395,1097,7],[339,1005,-84],[341,989,-89],[466,867,10],[370,945,-14],[373,999,-43],[373,990,-38],[448,985,11],[340,967,-80],[429,853,-20],[451,857,-7],[476,810,58],[358,871,-33],[380,879,1],[407,1081,10],[489,1074,154],[361,1009,-36],[350,1014,-39],[383,1082,7],[380,1082,3],[460,846,1],[373,1007,-34],[399,857,-29],[402,843,-33],[413,775,-7],[467,827,26],[405,807,-21],[475,859,25],[483,850,56],[343,1066,-38],[357,1070,-29],[368,1074,-19],[357,1012,-34],[382,1082,5],[375,1084,-4],[379,1082,2],[355,1004,-60],[362,1079,-11],[352,1078,-18],[340,1078,-23],[347,1124,-7],[343,1101,-24],[342,1092,-26],[342,1084,-23],[340,1078,-22],[362,1079,-11],[365,1082,-12],[367,1087,-14],[370,1091,-11],[389,1051,-15],[503,985,174],[370,1081,-3],[372,1083,-4],[346,1021,-38],[367,1017,-21],[348,1018,-39],[386,954,-8],[412,966,-3],[376,998,-29],[451,788,23],[442,812,1],[435,839,-17],[383,1108,0],[364,850,-41],[367,807,-33],[372,769,-24],[430,911,16],[470,929,40],[368,907,6],[457,886,21],[359,934,-21],[364,993,-59],[488,942,58],[459,941,26],[439,948,11],[409,945,3],[387,938,-1],[370,931,-6],[340,915,-40],[484,979,56],[470,885,29],[334,1013,-76],[369,962,-19],[506,908,157],[358,923,-9],[377,998,-12],[445,896,27],[364,982,-54],[499,1028,168],[368,901,10],[353,973,-70],[457,1116,69],[458,1137,99],[499,982,115],[474,1092,89],[493,877,84],[393,1173,22],[333,1018,-54],[383,975,-12],[485,909,63],[416,903,10],[404,903,6],[378,1087,-1],[481,1014,63],[363,1198,29],[414,1176,59],[435,1160,76],[391,903,5],[380,902,7],[372,902,10],[482,882,45],[382,891,4],[395,887,1],[409,886,1],[420,888,6],[427,891,11],[502,869,129],[424,901,15],[374,1041,-23],[361,1006,-43],[347,1036,-37],[437,1139,54],[416,1157,39],[363,1184,7],[475,1110,128],[372,897,8],[350,941,-42],[391,1189,41],[495,1022,114],[352,1078,-17],[355,1083,-18],[357,1090,-21],[358,1097,-18],[367,1118,-6],[373,1079,-6],[376,1078,-6],[378,1077,-6],[400,1065,-3],[460,1023,30],[349,923,-29],[357,891,-2],[366,892,4],[370,1080,-3],[464,1066,57],[343,894,-24],[377,1135,4],[340,933,-54],[360,967,-40],[353,1144,-4],[413,1104,17],[390,1011,-8],[397,1122,11],[426,1008,-1],[405,1028,-5],[440,1036,13],[359,1165,-2],[368,976,-28],[429,1118,34],[409,1138,25],[424,1083,18],[478,1044,70],[446,1085,35],[488,1058,109],[417,1051,3],[359,951,-30],[359,1001,-63],[368,1005,-45],[354,990,-76],[370,877,-8],[397,867,-12],[421,864,-12],[440,867,-5],[452,874,6],[457,901,33],[502,946,110],[444,924,22],[428,929,12],[407,929,6],[387,925,3],[372,920,2],[361,916,0],[506,946,171],[367,1010,-37],[350,956,-54],[350,1002,-76],[342,1010,-69],[349,1005,-68],[363,1015,-31],[339,1012,-73],[338,1017,-54],[362,903,8],[354,907,-2],[350,912,-14],[431,893,17],[447,887,17]],[[952,1072,-43],[951,1010,-90],[951,1025,-46],[935,951,-69],[951,992,-96],[950,969,-90],[948,910,-48],[836,896,21],[947,871,-38],[947,848,-43],[945,755,-24],[952,1076,-41],[952,1080,-35],[952,1083,-26],[952,1084,-27],[952,1090,-29],[953,1097,-33],[952,1105,-32],[953,1128,-17],[951,1019,-81],[933,1018,-57],[771,829,98],[881,908,6],[865,910,6],[849,911,10],[828,904,23],[894,904,6],[848,868,-3],[869,868,-2],[832,872,2],[823,878,9],[813,916,31],[889,1163,3],[829,893,26],[762,907,106],[792,907,47],[868,988,-9],[933,1069,-42],[935,1079,-33],[916,1073,-32],[904,1079,-20],[921,1080,-26],[910,1083,-16],[878,1102,4],[936,1010,-89],[934,992,-94],[802,872,10],[902,942,-14],[899,1000,-46],[899,989,-40],[819,986,10],[935,970,-85],[840,857,-21],[818,862,-8],[790,800,63],[915,869,-33],[887,874,4],[864,1086,8],[771,1083,154],[910,1010,-38],[923,1016,-41],[890,1088,7],[894,1087,2],[809,851,1],[899,1006,-36],[872,858,-29],[868,844,-32],[855,763,-2],[800,823,28],[863,799,-18],[793,864,25],[781,846,60],[934,1075,-39],[919,1077,-30],[907,1080,-20],[914,1014,-36],[892,1088,4],[898,1090,-7],[896,1087,1],[917,1007,-63],[912,1084,-12],[923,1082,-18],[937,1082,-24],[931,1128,-17],[934,1104,-31],[935,1096,-32],[936,1090,-27],[937,1084,-25],[912,1085,-13],[909,1088,-16],[907,1092,-19],[905,1097,-16],[883,1055,-16],[755,988,178],[951,1023,-58],[904,1086,-5],[901,1088,-7],[927,1023,-41],[905,1016,-23],[925,1020,-42],[885,952,-8],[858,965,-4],[896,997,-30],[817,778,28],[826,808,3],[834,843,-17],[892,1112,-5],[909,848,-40],[903,797,-30],[897,756,-19],[836,910,17],[795,929,41],[902,900,9],[809,887,22],[913,932,-21],[908,995,-63],[777,942,59],[807,941,26],[828,947,11],[860,943,3],[884,935,0],[901,927,-5],[933,913,-41],[780,980,56],[795,887,30],[942,1019,-80],[904,961,-20],[754,905,164],[914,919,-8],[895,997,-13],[820,895,29],[908,983,-57],[760,1034,170],[901,894,14],[921,974,-74],[810,1125,67],[808,1149,96],[763,985,117],[789,1101,87],[771,873,88],[883,1184,13],[944,1023,-57],[889,974,-13],[778,909,64],[851,900,12],[864,899,8],[896,1093,-4],[783,1018,63],[916,1210,18],[859,1188,51],[835,1173,71],[946,798,-34],[954,1212,13],[877,897,7],[889,895,10],[898,895,13],[784,882,47],[884,883,7],[870,879,3],[856,878,4],[844,882,8],[836,886,13],[761,863,135],[842,898,17],[951,1040,-41],[899,1045,-25],[910,1008,-45],[929,1040,-40],[948,891,-36],[833,1149,49],[856,1168,32],[916,1194,-3],[788,1121,126],[895,890,11],[924,940,-44],[954,1197,-7],[885,1201,31],[767,1027,115],[923,1084,-20],[921,1088,-23],[919,1094,-26],[917,1102,-25],[910,1121,-13],[901,1085,-7],[898,1085,-7],[896,1084,-7],[871,1070,-4],[805,1027,29],[923,921,-30],[914,886,1],[902,886,7],[904,1086,-4],[800,1072,55],[930,892,-23],[898,1142,-4],[949,949,-75],[934,933,-57],[949,930,-61],[913,967,-42],[953,1176,-17],[953,1150,-17],[925,1149,-14],[859,1111,14],[881,1012,-9],[877,1129,5],[842,1010,-3],[865,1031,-7],[827,1040,12],[919,1174,-13],[904,975,-29],[841,1126,30],[864,1147,19],[845,1089,16],[785,1050,70],[821,1092,33],[774,1066,109],[851,1056,1],[914,950,-31],[912,1004,-67],[903,1006,-47],[920,993,-80],[899,874,-5],[870,865,-10],[845,864,-11],[826,868,-5],[814,876,6],[808,901,35],[760,946,112],[823,923,24],[840,927,13],[862,925,6],[883,920,5],[898,915,3],[909,910,2],[754,946,177],[904,1010,-39],[924,957,-56],[924,1007,-80],[931,1015,-73],[923,1009,-72],[909,1015,-33],[935,1017,-78],[938,1020,-57],[907,896,11],[917,902,0],[923,908,-13],[832,890,19],[818,886,19],[963,951,-69],[1057,896,23],[969,1018,-57],[1118,827,101],[1014,907,7],[1029,909,7],[1045,910,12],[1065,903,25],[1000,904,7],[1043,868,-2],[1024,868,-1],[1060,872,3],[1069,878,11],[1081,914,34],[1016,1161,4],[1063,892,28],[1131,905,110],[1102,905,50],[1029,986,-8],[971,1068,-41],[969,1078,-32],[987,1072,-31],[998,1077,-20],[982,1080,-26],[993,1081,-15],[1024,1100,4],[965,1010,-88],[967,992,-94],[1089,871,12],[994,941,-14],[1001,998,-45],[1001,988,-40],[1078,984,12],[964,969,-84],[1051,857,-19],[1074,862,-6],[1100,798,66],[979,869,-32],[1006,874,5],[1037,1084,9],[1126,1079,157],[990,1010,-38],[979,1015,-41],[1012,1087,7],[1008,1086,3],[1082,851,3],[1002,1005,-35],[1020,859,-28],[1023,844,-31],[1035,763,0],[1090,821,30],[1028,799,-17],[1098,863,28],[1109,844,63],[970,1074,-39],[984,1076,-29],[996,1079,-19],[987,1012,-35],[1010,1086,5],[1004,1088,-6],[1006,1086,2],[984,1006,-62],[990,1083,-11],[980,1081,-18],[967,1082,-24],[973,1126,-17],[970,1103,-31],[970,1096,-32],[969,1089,-27],[967,1084,-25],[991,1084,-13],[993,1086,-15],[996,1091,-18],[999,1095,-15],[1018,1054,-15],[1139,985,181],[998,1085,-5],[1001,1087,-6],[974,1022,-41],[996,1015,-23],[976,1019,-42],[1012,950,-7],[1039,963,-2],[1004,995,-30],[1073,776,30],[1064,807,5],[1057,844,-15],[1010,1110,-4],[984,848,-40],[989,797,-30],[994,756,-18],[1058,908,19],[1100,927,44],[992,901,10],[1084,886,24],[983,931,-21],[992,994,-62],[1118,939,63],[1088,938,29],[1068,945,13],[1036,941,5],[1012,933,1],[995,926,-4],[963,913,-41],[1116,977,59],[1097,885,32],[960,1018,-80],[994,960,-19],[1137,902,166],[982,919,-7],[1005,996,-12],[1073,894,31],[991,982,-56],[1136,1031,173],[993,895,14],[978,974,-74],[1092,1123,68],[1092,1146,98],[1133,982,120],[1110,1098,89],[1121,871,91],[1022,1183,14],[958,1022,-57],[1009,972,-12],[1115,907,68],[1042,899,14],[1030,898,9],[1007,1091,-3],[1115,1014,65],[991,1209,18],[1045,1187,52],[1068,1171,72],[1016,897,8],[1004,895,11],[996,895,14],[1109,881,50],[1008,883,8],[1022,879,5],[1036,879,5],[1048,881,9],[1056,886,15],[1130,860,138],[1051,898,19],[1002,1043,-24],[990,1007,-45],[973,1039,-40],[1069,1147,51],[1047,1166,33],[991,1194,-3],[1111,1118,128],[998,890,12],[973,940,-44],[1020,1200,32],[1130,1024,118],[980,1083,-19],[983,1087,-22],[985,1093,-25],[986,1100,-24],[994,1120,-13],[1001,1084,-6],[1004,1083,-6],[1006,1082,-6],[1030,1068,-3],[1093,1024,31],[973,921,-29],[980,886,1],[991,886,8],[998,1084,-4],[1099,1070,57],[965,892,-22],[1005,1140,-4],[963,933,-57],[985,966,-41],[979,1149,-13],[1043,1109,15],[1019,1010,-8],[1026,1127,6],[1056,1008,-2],[1035,1029,-6],[1072,1038,13],[987,1173,-12],[994,974,-28],[1061,1124,31],[1039,1145,19],[1056,1087,17],[1113,1047,72],[1079,1090,35],[1124,1062,111],[1048,1054,2],[983,949,-31],[988,1003,-66],[997,1005,-47],[981,992,-80],[994,874,-4],[1022,865,-9],[1047,864,-9],[1065,868,-3],[1078,875,8],[1085,900,37],[1134,943,116],[1072,921,26],[1055,925,15],[1033,924,8],[1012,919,6],[997,914,4],[986,910,3],[1139,943,180],[996,1009,-38],[974,957,-56],[977,1006,-80],[970,1015,-73],[978,1009,-71],[992,1014,-32],[966,1017,-77],[964,1021,-57],[987,896,12],[978,902,1],[973,908,-13],[1060,889,21],[1075,885,21]]]"),F0={triangles:_v,loops:xv,profiles:vv},Mv=new Set([33,246,161,160,159,158,157,173,133,7,163,144,145,153,154,155,362,398,384,385,386,387,388,466,263,382,381,380,374,373,390,249]),a2=new Set([95,88,178,87,14,317,402,318,324]),c2=new Set([78,191,80,81,82,13,312,311,310,415,308,...a2]);function yv(n,t){const[e,i,r]=n;if(r>-.06)return;const s=Math.sign(e),o=Math.abs(e*1e3),a=(1.686-i)*1e3,c=(b,x,T,E)=>Math.exp(-(((o-b)/T)**2+((a-x)/E)**2)),l=c(17,-16,23,10),f=c(26,78,17,16),u=c(39,40,23,23),h=c(34,11,18,8);n[1]+=.0035*l+.0011*f,n[0]+=s*.0011*l;const d=Math.max(a-76,0),p=c2.has(t),_=a2.has(t),g=p?Number(_)*xe(1-((e*1e3+1)/21.5)**2):xe(d/8)*Math.exp(-((o/(23+.55*d))**2)),m=(p?!_:a<76)?c(0,77,14,9):0,M=c(22,78,14,12);return{smile:[s*.0036*f,f*(e>0?.007:.0062),.0016*f],cheek:[s*.0012*u,.0048*u+.0014*h+.001*l,-.0026*u],jaw:[-s*.0015*M,-.0054*g+8e-4*m,.0018*g-9e-4*M]}}function bv(n,t){const e=t===5,i=t===2,r=t===1||t===3,s=t===0||t===4,{pill:o,pad:a,cord:c,tri:l,quad:f,vertex:u}=n,h=F0.profiles[[2,3,0,4,5,1][t]],d=F0.loops[0],p=e||i,_=e?1159:396,g=e?441:425,m=[.976,1.02,1.03,1,1.015,1][t],M=e?317e-6:312e-6,b=K=>(h[33][K]+h[263][K])/2,x=(h[454][0]-h[234][0])/486,T=(h[152][1]-b(1))/407,E=p?(K,et)=>[K/1536,et/1024]:(K,et)=>[(b(0)+(K-_)*x)/1254,(b(1)+(et-g)*T)/1254],R=p?h:h.map(([K,et,H])=>[_+(K-b(0))/x,g+(et-b(1))/T,(H-b(2))/x+25]);n.paired=p,n.irises=[159,386].map((K,et)=>{const H=R[K],G=R[et===0?145:374],[st,xt]=E((H[0]+G[0])*.5,(H[1]+G[1])*.5);return new Lt(st,1-xt)}),n.eyeScale=new Lt(p?1536:1254/x,p?1024:1254/T);const S="head",y=new wt([16774125,16775926,16775412,16773089,16774641,16775667][t]),v=3421240,C=1645600,L=13605714,I=R.map(([K,et,H])=>[(_-K)*M*m,1.686+(g-et)*M,(H-207)*M-.034]);if(e)for(const K of I){const et=xe((Math.abs(K[0])-.031)/.026);K[0]*=1+et*.047*xe((1.758-K[1])/.064)+.04*xe((1.628-K[1])/.059),K[2]=-.099+(K[2]+.099)*.86}if(!e)for(const K of I){const et=xe((1.672-K[1])/.028);K[0]*=1-.105*et,K[2]+=(.024-K[2])*.31*et}function z(K,et,H,G=1){if(e){const st=xe((H-445)/120)*xe((Math.abs(et-_)-134)/57);et+=(_-et)*.13*st}return u(...K,S,y.clone().multiplyScalar(G),...E(et,H))}let F;for(let K=0;K<468;K++){const[et,H]=R[K],G=xe((H-690)/170),st=e&&yv(I[K],K),[xt,ut,pt]=I[K],Wt=xe((Math.abs(et-_)-200)/42),U=z(I[K],et,H,(1-.29*G-.17*Wt)*(s||r?.75+.25*xe((H-337)/127):1));if(K||(F=U),st&&(n.smile.push([U,...st.smile]),n.cheek.push([U,...st.cheek]),n.jaw.push([U,...st.jaw])),ut>1.661&&ut<1.74&&Math.abs(xt)<.064&&pt<-.079){const Kt=Math.exp(-(((ut-1.705)/.012)**2+((Math.abs(xt)-.024)/.027)**2));n.brow.push([U,-Math.sign(xt)*Kt*.0025,-.0054*Kt,-.0012*Kt])}}for(let K=0;K<F0.triangles.length;K+=3){const[et,H,G]=F0.triangles.slice(K,K+3),st=e&&([et,H,G].every(xt=>Mv.has(xt))||[et,H,G].every(xt=>c2.has(xt)));l(st?3:1,F+et,F+H,F+G)}const O=[246,161,160,159,158,157,173,398,384,385,386,387,388,466],$=[7,163,144,145,153,154,155,382,381,380,374,373,390,249];O.forEach((K,et)=>n.lids.push([F+K,F+$[et]]));let B=d.map(K=>F+K);for(let K=1;K<=4;K++){const et=K/4,H=d.map(G=>{const[st,xt,ut]=I[G],[pt,Wt]=R[G],U=xe((xt-1.692)*23),Kt=xe((1.625-xt)*17),Ut=[st*(1-.16*et*et+.04*oe(et*Eo)),xt+.038*et*U+.028*et*Kt,ut+et*(.052+.028*Kt-.023*U)],kt=e?.025*Kt:.094;return z(Ut,pt+(_-pt)*kt*et,Wt-(e?216:119)*et*U+15*et*Kt,.98-(e?.22+.39*Kt:.31)*et)});for(let G=0;G<H.length;G++){const st=(G+1)%H.length;f(1,B[st],B[G],H[G],H[st])}B=H}const Y=K=>Object.assign(K,{slot:1}),ot=Y((K,et,H)=>E(_+132*oe(K*20+H*15),111+29*oe(13*et+H*5))),lt=Y((K,et)=>e?E(_-K*1820,853+(1.556-et)*410):E(_+129*oe(K*23),859+25*Ge(et*41)));if(e){let K;for(const[et,H,G,st,xt]of[[1.461,.084,.078,-.009,.38],[1.497,.068,.069,-.009,.5],[1.524,.058,.061,-.009,.77],[1.551,.055,.059,-.01,.87],[1.578,.056,.06,-.011,.72],[1.601,.061,.062,-.01,.57],[1.636,.065,.067,-.006,.61],[1.674,.068,.069,-.003,.65]]){const ut=[],pt=et<1.54?Qi("chest","neck",(et-1.48)/.06):Qi("neck","head",(et-1.55)/.068);for(let Wt=0;Wt<32;Wt++){const U=2*Eo*Wt/32,Kt=Math.exp(-(((Ge(U)-.5+(et-1.55)*6)/.25)**2)),Ut=(H+.003*Kt)*oe(U),kt=st-(G+.003*Kt)*Ge(U),ht=1-.27*Math.max(0,Ge(U))*xe((et-1.53)/.045);ut.push(u(Ut,et,kt,pt,y.clone().multiplyScalar(xt*ht),...lt(Ut,et)))}if(K)for(let Wt=0;Wt<32;Wt++){const U=(Wt+1)%32;f(1,K[Wt],ut[Wt],ut[U],K[U])}K=ut}}else o(0,1.559,-.007,.068,.118,.069,"neck",11834752,[-.14,0,0],lt),o(0,1.671,.008,.074,.107,.077,S,12560793,[],lt,20);for(const K of jn){if(!e){const H=Y((G,st)=>E(392-K*(267+(G*K-.081)*1690),491+(1.667-st)*2500));o(K*.081*m,1.666,-.018,.015,.034,.021,S,13677209,[.24,0,K*.07],H);continue}let et;for(const[H,G,st]of[[.84,.067,.52],[1,.081,.75],[.88,.089,1],[.73,.087,.8],[.63,.083,.62],[.43,.086,.87],[0,.08,.48]]){const xt=[];for(let ut=0;ut<=20;ut++){const pt=Eo*ut/10,Wt=H*Ge(pt),U=H*oe(pt),Kt=_-K*((K===1?262:277)+19*Wt+11*U),Ut=[K*(G+.004*Wt+.003*U),1.663+.029*Wt,-.023+.006*Wt+.017*U*(1+.22*Wt)];xt.push(u(...Ut,S,y.clone().multiplyScalar(st*.8),...E(Kt,496-51*Wt))),et&&ut&&f(1,et[ut-1],et[ut],xt[ut],xt[ut-1])}et=xt}}let Pt;const Ot=e?56:32;for(let K=0;K<=12;K++){const et=[];for(let H=0;H<=Ot;H++){const G=2*Eo*H/Ot,st=Math.max(0,Ge(G)),xt=Math.max(0,-Ge(G)),ut=e?-.038*st+.018*oe(17*G+1)+.014*Ge(27*G):0,pt=(.012+K/12)*(1.61-.676*st**2+.55*xt+.025*oe(G*8)+ut),Wt=.031*Ge(G*8+K*.1)+.009*oe(G*17-K*.55),U=(1+(e?.28:1)*Wt)*oe(pt),Ut=(.09-(e?.013*xe((pt-1.08)*2)*oe(G)**8:0))*U**.81*oe(G),kt=1.686+.127*Ge(pt),ht=-.012-.108*U**.91*Ge(G);et.push(z([Ut,kt,ht],_+oe(G)*(e?-192*oe(pt):p?143:74),e?54+7.6*K+33*oe(G)**2:p?71+K*7+oe(G*4)*11:99+K*4+11*oe(G*4),p?.73:t===4?.32:.21)),H&&Pt&&f(1,Pt[H-1],et[H-1],et[H],Pt[H])}Pt=et}if(e){o(0,1.655,.096,.055,.055,.054,S,15325898,[-.2,0,0],ot,20);for(const K of jn){for(let et=0;et<10;et++){const H=et*.002;c([[K*(.061-H),1.768,-.051],[K*.082,1.722-H,-.037],[K*(.081+H*.15),1.698-H,.018],[K*.058,1.682-H,.072],[K*.01,1.657,.1]],.0024,S,et%2?2630947:1578777)}for(let et=0;et<4;et++){const H=.073+.0014*et,G=1.653-et*.006+.006*oe(2*et+K);c([[K*.052,1.755,-.07],[K*H,1.693,-.055+.0015*et],[K*(H+.003),G+.021,-.045+.004*oe(et+K)],[K*(H-.007+.004*Ge(et)),G,-.033+.005*Ge(et+K)]],55e-5+2e-4*(et%2),S,et%2?4799027:2826785)}}}else{const K=i?5516075:r?3423033:3422270;if(s){const G=t===4?7696749:2170398;for(const st of jn)o(st*.078,1.705,.006,.017,.036,.048,S,G,[.11,0,0],null,16)}if(r){o(0,1.758,-.008,.111,.092,.138,S,10000266,[-.068,0,0],(st,xt,ut)=>[(60*Math.sin(st*9)+350)/1254,(60*Math.sin(ut*7)+152+250*(xt-1.75))/1254],24);for(const st of jn){c([[st*.056,1.733,-.131],[st*.053,1.795,-.115],[st*.039,1.842,-.061],[st*.04,1.844,.003],[st*.046,1.826,.066],[st*.065,1.749,.106]],.0022,S,2763046),a(st*.103,1.75,.003,.02,.036,.126,S,2105632,.008,[.05,0,0]);for(let xt=-1;xt<=1;xt++)a(st*.114,1.751,xt*.032,.005,.019,.021,S,4605250,.002);o(st*.077,1.753,-.105,.0051,.0051,.0051,S,8812128)}o(0,1.729,-.011,.116,.016,.145,S,2369571,[-.062,0,0],null,22);for(const st of jn)o(st*.094,1.703,-.002,.014,.048,.068,S,K),a(st*.105,1.716,-.024,.012,.023,.084,S,1514013),c([[st*.088,1.716,-.058],[st*.078,1.631,-.038],[st*.042,1.561,-.055],[0,1.553,-.07]],.0065,S,2565919)}else i?(o(.015,1.781,-.016,.121,.062,.125,S,K,[.02,0,-.145],null,22),o(0,1.736,-.017,.099,.016,.124,S,C,[.04,0,.01],null,20)):(o(0,1.766,-.011,.097,.069,.117,S,K,[.11,0,0],null,24),o(0,1.736,-.023,.098,.024,.117,S,2237222,[.021,0,0],null,20),o(0,1.728,-.119,.089,.007,.071,S,C,[-.094,0,0],null,22),c([[-.086,1.725,-.133],[-.062,1.723,-.167],[0,1.72,-.186],[.062,1.723,-.167],[.086,1.725,-.133]],.0019,S,7953464));const et=r?1.766:1.767,H=r?-.147:i?-.141:-.128;a(0,et,H,.029,.029,.004,S,C,.002,[0,0,.785]),a(0,et,H-.003,.019,.019,.004,S,L,.001,[0,0,.785]),a(0,et,H-.006,.009,.009,.003,S,C,.001,[0,0,.785]);for(const G of jn)G===1&&!r||(o(G*.097,1.666,-.014,.019,.037,.033,S,C),o(G*.11,1.67,-.015,.009,.027,.024,S,v),c([[G*.1,1.7,-.025],[G*.108,1.707,-.059],[G*.095,1.736,-.06]],.004,S,v));c([[-.103,1.66,-.034],[-.095,1.633,-.081],[-.077,1.614,-.117],[-.042,1.61,-.131]],.0029,S,C),o(-.039,1.61,-.131,.012,.007,.007,S,3749944);{let Wt=function(ht,Gt,Mt=0){const Ft=oe(ht),Te=Ge(ht),Le=Math.max(Te,0),D=Le**7,w=1.523+Gt*(.123+pt)+(.018*D+.01*Ft*Ft-.004*oe(6*ht+t))*Gt+.003*oe(3*ht+t+Gt*2)+.005*Ft*(1-Gt),q=(1-Gt)**2,ft=(.0032*(oe(25*Gt+6*Ft+3*Le+t)+.42*Ge(46*Gt-5*Ft+t))+.003*oe(11*ht+3*Gt+t))*ut*(1-.72*Gt),nt=-.017-Te*(.104+.016*Gt-.041*q+.004*oe(ht*11+t+Gt*4)+ft+Mt)-.011*D*Gt;return[Ft*(.085*m+.004*Gt-.013*q+.0038*oe(Gt*14+t+Ft*3)+ft+Mt),w,nt]};const G=[4409676,4673093,3815485,3488578,5524546],st=[6710110,6908247,6836292,5594723,8745050],xt=new wt(G[t]),ut=[.91,1.18,.74,1.08,1.36][t],pt=[.007,.005,.009,.004,.006][t];let U;const Kt=42,Ut=24;for(let ht=0;ht<=Ut;ht++){const Gt=ht/Ut,Mt=[];for(let Ft=0;Ft<=Kt;Ft++){const Te=3.53*(Ft/Kt-.5),Le=xt.clone().multiplyScalar((.54+.31*Gt)*(.94+.25*oe(25*Gt+6*oe(Te)+3*Ge(Te)+t)+.08*Ge(13*Te+t+4*Gt)));Mt.push(u(...Wt(Te,Gt),S,Le)),ht&&Ft&&f(2,U[Ft-1],Mt[Ft-1],Mt[Ft],U[Ft])}U=Mt}const kt=ht=>Array.from({length:31},(Gt,Mt)=>Wt((Mt/30-.5)*3.53,ht,.001));c(kt(1),.00195,S,st[t]),c(kt(.951),84e-5,S,2631720);for(let ht=0;ht<=32;ht++){const Gt=(ht-16)*.044,Mt=Wt(Gt,.969,.0016);a(...Mt,.00195,56e-5,84e-5,S,t===2?11965308:9077366,0,[0,-Gt,.09*oe(5*Gt)])}for(const ht of jn){const Gt=Array.from({length:12},(Mt,Ft)=>Wt(ht*(.69+.5*Ft/11),Ft/11,.0018));c(Gt,.00145,S,st[t]),c([[ht*.084,1.65,-.059],[ht*.095,1.66,-.026],[ht*.095,1.69,.012],[ht*.074,1.666,.058]],.0041,S,2368808),c([[ht*.091,1.579,-.054],[ht*.094,1.592,.005],[ht*.065,1.613,.05]],.0038,S,2171428)}if(i||t===0){const ht=Array.from({length:11},(Gt,Mt)=>Wt(0,Mt*.1,.0018));c(ht,.00145,S,st[t])}}}}const{smoothstep:Bs,damp:z0}=En,Ui=(n,t,e,i,r)=>Bs(n,t,e)*(1-Bs(n,i,r));function Sv(n,t){const e=n.rescuedAt==null?1/0:t.seconds-n.rescuedAt,i=t.seconds,r=Math.max(t.watch?.visibleTarget?.78:0,Bs(t.alert,.09,.52)),s=1-r,o=Ui(e,0,.16,.34,.67),a=Ui(e,.22,.58,.69,1.19),c=Ui(e,1.54,1.9,2.04,2.52),l=Ui(e,.42,1.06,2.18,4.38),f=Ui(e,.58,1.22,2.42,4.08),u=Ui(e,.62,1.02,1.08,1.68),h=n.walking?.18:.46+.06*Math.sin(i*1.45),d=t.back?.035+(h-.035)*Bs(e,.42,1.32):.035,p=(i+.47*Math.sin(i*.48))%4.28,_=e<3.5?Math.max(Ui(e,.29,.382,.43,.6),Ui(e,2.63,2.7,2.73,2.86)):Ui(p,.57,.65,.68,.813);return{smile:(d+(1-d)*l)*s,cheek:(d*.75+(1-d*.75)*f)*s,brow:(t.back?.16*(1-Bs(e,0,.22)):.16)+.56*r-s*(.34*o+.11*l),jaw:s*(.25*o+.85*a+.31*c)+.23*r,blink:_,nod:s*(.119*u-.039*o),tilt:s*.066*f,breath:s*(.62*o-.84*a+.32*c),glanceDown:s*Ui(e,.26,.48,.62,.89),danger:r}}function wv(n,t,e){let i=0,r=0;return(s,o,{bodyYaw:a,d:c,bend:l,walking:f,dt:u,fresh:h})=>{const d=n.seconds,p=Bi(Fn(s,t)-a),_=s.floor+1.575-.45*l,g=Math.atan2(t.floor+1.64-n.eye*.69-_,Math.max(c-.1,.5)),m=(1-Bs(Math.abs(p),1.18,2.4))*(1-Bs(c,1.9,4.8)),M=(d+.35*Math.sin(d*.67))%5.64,x=.24*(Ui(M,.1,.22,.73,.92)*(1-o.cheek)*(1-o.danger))*Math.sin(d*.65)+.025*Math.sin(d*4.19),T=n.watch,E=T&&o.danger>0?xe(Bi(Fn(s,T)-a),-.98,.98)*o.danger:0,R=m*(1-o.danger)*(1-.54*f),S=xe(p,-1.06,1.06)*R+x+E,y=xe(S*.81-.052*f*Math.sin(s.stride),-.85,.85),v=xe(g,-.45,.39)*m-.055*f-.08*(1-m),C=v*.83-o.nod;i=h?y:z0(i,y,6.8,u),r=h?C:z0(r,C,9,u);const L=10.6*Math.sin(xe(S-i,-.49,.49)),I=xe(10.6*(v-r)-1.65*o.glanceDown,-2.5,2.5);return e.set(h?L:z0(e.x,L,33,u),h?I:z0(e.y,I,27,u),.36*R/Math.max(c,.56),o.blink),{yaw:i,pitch:r}}}function Ev(n,t,e){const i=new as({map:t,side:Tn});return i.customProgramCacheKey=()=>"nagi-eyes",i.onBeforeCompile=r=>{r.uniforms.look={value:n.glance},r.uniforms.lantern=e,r.vertexShader=`varying vec3 eyePoint;
`+r.vertexShader.replace("#include <morphtarget_vertex>",`#include <morphtarget_vertex>
       float side = sign(position.x);
       vec2 center = vec2(side * 34.1 + 0.55,1686.5);
       eyePoint = vec3(transformed.xy * 1000. - center,side);
       if(position.y < 1.65) {
         eyePoint = vec3(position.x*1000.+1., (position.y-transformed.y)*1000.,morphTargetInfluences[4]);
       }`),r.fragmentShader=`varying vec3 eyePoint;
      uniform vec4 look;
      uniform float lantern;
      `+r.fragmentShader.replace("#include <map_fragment>",`
        vec3 lightColor = mix(vec3(.4,.49,.66),vec3(1.32,1.1,.94),lantern);
        if(vMapUv.y < .41) {
          // The upper teeth catch a little indirect light on a deep breath.
          // The shadow below them follows the moving lip line.
          float x = abs(eyePoint.x);
          float y = eyePoint.y;
          float opening = eyePoint.z;
          float center = 1. - smoothstep(7.,17.,x);
          float edge = 1.25 - .035*x + .09*cos(.74*x);
          float enamel = (1.-smoothstep(edge-.46,edge+.46,y)) * center *
            smoothstep(.32,.81,opening) * smoothstep(-1.45,.45,y);
          vec3 inside = mix(vec3(.024,.005,.005),vec3(.086,.021,.019),
            smoothstep(1.9,4.8,y));
          diffuseColor.rgb = mix(inside,vec3(.27,.184,.132),enamel) * lightColor;
        } else {
          vec2 aim = look.xy - vec2(eyePoint.z * look.z,0.);
          vec2 q = eyePoint.xy - aim;
          float d = length(q);
          float aa = clamp(fwidth(d),.1,2.8);
          float lid = smoothstep(.0,.62,look.w);
          float shade = 1. - .44 * smoothstep(-1.,4.6,eyePoint.y);
          vec3 white = mix(vec3(.285,.224,.197),vec3(.15,.073,.051),
            smoothstep(7.,15.,abs(eyePoint.x)));

          // Use the brown iris from her portrait, sampling the lower
          // hemisphere to avoid carrying over a baked lid and reflection.
          vec2 center = vec2(eyePoint.z > 0. ? 1052. : 1263.,437.);
          vec2 irisUV = center + vec2(-q.x,abs(q.y)) * 2.85;
          vec3 brown = texture2D(map,vec2(irisUV.x/1536.,1.-irisUV.y/1024.)).rgb;
          vec3 iris = brown * vec3(1.17,1.04,.97) + vec3(.018,.008,.004);
          iris *= 1. - .71 * smoothstep(4.5,5.8,d);
          float pupil = mix(3.28,2.49,lantern);
          iris = mix(vec3(.004,.003,.004),iris,smoothstep(pupil-aa*.45,pupil+aa*.45,d));
          vec3 eye = mix(iris,white,smoothstep(6.06-aa*.6,6.06+aa*.6,d));
          // The reflected light moves more slowly than the pupil.
          vec2 glint = eyePoint.xy - aim*.43 - vec2(1.23,1.54);
          float spec = 1.-smoothstep(.14,.79 + .27*aa,length(glint));
          float wet = .058 * exp(-.32*abs(glint.x) - 1.1*abs(glint.y));
          diffuseColor.rgb = lightColor * ((1.-.85*lid)*shade*eye +
            (1.-lid) * (spec * .7 + wet));
        }`)},i}let Ca;async function Tv(){Ca=await Promise.all(["guard","nagi","portraits","patrol"].map(n=>Ya(n+".webp")));for(const n of Ca)n.anisotropy=4}function Vl(n,t,e,i){const r=new dc({map:n,vertexColors:!0,roughness:e,side:Tn}),s=i?.smile.length>0;return r.customProgramCacheKey=()=>s?"cast-nagi":i?"cast-face-3":"cast-cloth-3",r.onBeforeCompile=o=>{i&&!s&&(o.uniforms.eyes={value:i.irises},o.uniforms.eyeScale={value:i.eyeScale},o.uniforms.glance={value:i.glance},o.fragmentShader=`uniform vec2 eyes[2], eyeScale, glance;
`+o.fragmentShader.replace("#include <map_fragment>",`
        // A tiny independent saccade. The skin at the eyelid stays fixed.
        vec2 a=(vMapUv-eyes[0])*eyeScale;
        vec2 b=(vMapUv-eyes[1])*eyeScale;
        vec2 q=dot(a,a)<dot(b,b)?a:b;
        float aperture=1.-smoothstep(.48,1., length(q/vec2(41.,16.)));
        vec2 offset=aperture*glance;
        vec4 faceColor=texture2D(map, vMapUv+offset/eyeScale);
        float catchlight=1.-smoothstep(.45,3.25,length(q+offset-vec2(-4.,4.)));
        diffuseColor *= faceColor;
        diffuseColor.rgb+=catchlight*vec3(.24,.22,.18);
      `)),o.uniforms.lantern=t,s&&(o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
         vec3 albedo=texture2D(map,vMapUv,-.18).rgb;
         vec3 soft=texture2D(map,vMapUv,1.3).rgb;
         vec2 texel=vec2(1536.,1024.)*vec2(vMapUv.x,1.-vMapUv.y);
         float skin=smoothstep(183.,270.,texel.y);
         float closeUp=1.-smoothstep(1.1,2.2,length(vViewPosition));
         albedo+=clamp((albedo-soft)*.34,vec3(-.025),vec3(.025))*skin*closeUp;
         diffuseColor.rgb*=max(vec3(0.),albedo)*mix(vec3(1.),vec3(.86,.87,.91),skin);
      `),o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`vec3 bounce=mix(vec3(.42,.54,.72),vec3(1.16,1.09,1.06),lantern);
         outgoingLight=mix(outgoingLight,diffuseColor.rgb*bounce,.46);
         #include <opaque_fragment>`)),o.fragmentShader=`uniform float lantern;
`+o.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
   vec3 N=inverseTransformDirection(normal,viewMatrix);
   float key=pow(max(0.,dot(N,normalize(vec3(-.52,.63,-.54)))),1.2);
   float fill=max(0.,dot(N,normalize(vec3(.6,.55,.6))));
   float edge=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
   vec3 fire=vec3(1.,.63,.32)*(.34+1.68*key+.92*fill+.48*edge);
   vec3 dusk=vec3(.26,.3,.35)+edge*vec3(.17,.34,.63);
   totalEmissiveRadiance+=diffuseColor.rgb*mix(dusk,fire,lantern);
 `)},r}function Av(n,t){const e=n===5,i=new Gn,r=I6();gv(r,n),bv(r,n),e||F6(r,n),r.glance=e?new Pe:new Lt;const s=e?wv(Q,it,r.glance):null,o=r.rig,a=o.chest.position.y,c={value:0},l=[Vl(Ca[e?1:0],c,.83),Vl(Ca[r.paired?2:3],c,.64,r),Vl(null,c,.58)];e&&l.push(Ev(r,Ca[2],c));const f=r.mesh(l);f.castShadow=!1,i.add(f,t(1.25,1.08));const u=jn.map(()=>t(.33,.57));i.add(...u),i.traverse(R=>R.layers.set(1)),i.scale.setScalar([.993,.965,1.028,1,.98,.936][n]),i.visible=!1,Mn.add(i);let h=0,d=0,p=0,_=0,g=0,m=0,M=0,b=0,x=0,T=0;const E=En.damp;return(R,S)=>{const y=se(it,R),v=!i.visible||!S||i.userData.actor!==R||Q.seconds<S*1.5;if(i.visible=y<(e?22:29)&&Math.abs(R.floor-it.floor)<4.55&&(!e||y>.42),!i.visible)return;i.userData.actor=R,v&&(m=R.yaw,d=+!!R.walking,p=+!!R.low,h=R.stride,_=0,g=M=T=x=b=0);const C=R.floor<-2?1:xe((-R.z-19)*.3);c.value=(e?.21:.12)+(e?.79:.88)*C;const L=Q.seconds,I=L*2.78+n,z=oe(I),F=e?R.low?1.68:3.12:R.pace,O=f.morphTargetInfluences,$=m,B=e?Sv(R,Q):null;if(e){const{brow:ut,smile:pt,cheek:Wt,jaw:U,blink:Kt}=B;O[1]=v?ut:E(O[1],ut,12,S),O[2]=v?pt:E(O[2],pt,pt<O[2]?11:7,S),O[3]=v?Wt:E(O[3],Wt,8,S),O[4]=v?U:E(O[4],U,15,S);const Ut=.27*B.glanceDown+.07*(1-B.danger);O[0]=(Ut+(1-Ut)*Kt)*(1-.18*O[3])}else{const ut=(L+n*.73)%(3.16+.24*n);O[0]=xe(1-Math.abs(ut-.84)/.094);const pt=xe((R.alert||0)*2.6+ +(R.task==="check")*.48);O[1]=E(O[1],pt,12,S);const Wt=Bi(R.gaze-m),U=xe(Wt*9,-7,7)+1.8*oe(Math.floor(L*1.55+n)*3.42);r.glance.set(E(r.glance.x,U,25,S),E(r.glance.y,(R.pitch||0)*7,18,S))}M=E(M,+(!e&&(R.signal>.04||R.intent==="応援"&&R.age<1.1)),12,S),m+=xe(Bi(R.yaw-m),-S*4.35,S*4.35),i.position.set(R.x,R.floor+.004,R.z),i.rotation.y=-m,d=E(d,Number(R.walking),14,S),p=E(p,+!!R.low,12,S),g=E(g,e?Number(Q.back)*(.35+.65*Math.max(d,B.danger)):xe(R.alert*1.83+(R.search>0?.35:0)),6,S),T=E(T,+(R.stun>.4),9,S),h=R.stride;const Y=d*xe((F-1.4)/1.4),ot=S?xe((m-$)/S/4,-1,1):0;_=E(_,ot,9,S),b+=Math.abs(m-$)*4.52,x=E(x,xe(Math.abs(ot)*1.5)*(1-d),13,S);const lt=oe(h)*d,Pt=.043*_,Ot=1-d,K=xe(p+.84*T),et=e?s(R,B,{bodyYaw:m,d:y,bend:p,walking:d,dt:S,fresh:v}):null,H=e?et.yaw:xe(Bi(R.gaze-m),-1.04,1.04),G=.05+.13*Y+.12*g+.68*K,st=.5*(1-Ge(h*2))*d;o.hips.position.set(.016*d*Ge(h)+Ot*.012*oe(I*.45),.937-.051*st-.331*K-.018*g,.043*K),o.hips.rotation.set(0,.085*lt-.12*_,.021*lt),o.spine.rotation.set(-G*.46,-.12*lt-.22*H,-.027*lt-Pt+.017*Ge(I*.63)),e&&(o.chest.position.y=a+.009*B.breath+.002*z),o.chest.rotation.set(-G*.49+.013*z-.07*T,-.127*lt-.15*H,-.018*lt-.12*T),o.neck.rotation.set(G*.48-.012*z,-H*.21,Pt);const xt=e?-et.pitch:R.pitch||0;o.head.rotation.set(G*.46-xt-.38*T+.016*oe(I*.79),-.42*H-.02*oe(I),-.03*oe(I*.45)+(B?.tilt??0));for(const[ut,pt]of jn.entries()){const Wt=pt*oe(h),U=Math.max(0,pt*Ge(h)),Kt=Wt*d,Ut=U*d,kt=Math.max(0,pt*oe(b))*x,ht=pt*Ge(h)>0?Wt:2/Math.PI*Math.asin(Wt),Gt=e?R.low?.231:.302:.313,Mt=.045*Ot*pt+Gt*ht*d+.078*_*pt,Ft=.102+Ut*(.099+.041*Y)+.064*kt,Te=o.hips.position.y-Ft,Le=Math.sqrt(Te*Te+Mt*Mt),D=Math.acos(xe(Le/.847,.06,1)),w=Math.atan2(Mt,Te)+D;o["thigh"+pt].rotation.set(w-.062,0,.032*K*pt),o["knee"+pt].rotation.x=-2*D+.14,o["foot"+pt].rotation.set(D-Math.atan2(Mt,Te)-.078-.19*Ut,-pt*.12,0);const q=o["arm"+pt],rt=o["elbow"+pt],ft=o["hand"+pt],nt=Ot*(.65+oe(I*.31+pt)*.23)*(pt===-1?1:.44);q.rotation.set(.158*nt-.38*Kt-.19-.26*Y-.18*g+(e?.83*G:.16*K)-.035*pt*oe(I),-pt*(.065+g*.28),pt*(.035+.064*g+.09*K)),rt.rotation.set(.5*nt+.32+.45*Y+(e?.41:.62)*g+.11*Ut+.23*K,0,-pt*(g*.32+.085+.48*nt)),ft.rotation.set(.032+.072*oe(I+.45*pt),pt*.13,0),!e&&!R.stun&&O6(pt,q,rt,ft,g,M,I,n);const Bt=u[ut];Bt.position.set(pt*.134,.009,-Mt+.04*K),Bt.scale.setScalar(1-.5*Ut)}}}const ta=(n,t,e)=>new N(n,t,e),Zc=(n,t=1)=>new wt(n).multiplyScalar(t);function Rv(){const n=document.createElement("canvas");n.width=n.height=768;const t=n.getContext("2d");function e(s,o,a,c,l){let f=s+c*j(a),u=o+c*X(a);if(t.beginPath(),t.moveTo(s,o),t.lineTo(f,u),t.lineWidth=l*1.14+.8,t.strokeStyle=l>1?"#6e5b39":"#908553",t.stroke(),l>0)for(let h=0;h<6;h++){let d=It(.25,.4)+h*.118;e(s+(f-s)*d,o+(u-o)*d,a+It(.32,1.06)*(h%2?1:-1),c*It(.45,.73),l-1)}else for(let h=0;h<8;h++){const d=It(.15,1.14);t.save(),t.translate(s+(f-s)*d,o+(u-o)*d),t.rotate(a+It(.55,1.35)*(h%2?-1:1));const p=It(8,24),_=p*It(.25,.61),g=It(26,68)+(360-u)*.033;t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(p*.41,_,p,0),t.quadraticCurveTo(p*.57,-_,0,0),t.fillStyle="hsl("+It(64,91)+" 12% "+g+"%)",t.fill(),t.restore()}}for(let s=0;s<5;s++)e(384,429,ge*s/5-.16,It(140,183),2);const i=t.createRadialGradient(384,384,237,384,384,384);i.addColorStop(0,"white"),i.addColorStop(1,"transparent"),t.globalCompositeOperation="destination-in",t.fillStyle=i,t.fillRect(0,0,768,768);const r=new E1(n);r.colorSpace=Hn,r.anisotropy=2,kn("leaf",1,{map:r,alphaTest:.34,alphaToCoverage:!0,side:Tn,roughness:1}),kn("blade",1,{side:Tn,roughness:1})}function Kf(n,t,e,i,r,s=0){const o=t.clone().sub(n).normalize(),a=ta(0,0,1).cross(o).normalize(),c=o.clone().cross(a),l=n.distanceTo(t);Et("bark",r,s?4:1,(f,u)=>{const h=-ge*f,d=a.clone().multiplyScalar(X(h)).addScaledVector(c,j(h)),p=n.clone().lerp(t,u).addScaledVector(a,s*X(J*u)).addScaledVector(d,e+(i-e)*u);return[p.x,p.y,p.z,f*e*ge,u*l,d.x,d.y,d.z,1.58]})}function Ys(n,t,e,i,r,s,o=11,a=1){for(let c=0;c<o;c++){const l=It(0,ge),f=It(-.62,1.25),u=It(.1,.61),h=n+u*i*X(l),d=t+u*r*X(f),p=e+u*i*j(l);let _=It(0,ge),g=It(-1.2,1.2),m=i*It(1.03,1.71);Et("leaf",1,1,(M,b)=>{const x=m*(M-.5),T=m*r/i*(b-.5);return[h+x*j(_)+X(_)*T*X(g),d+T*j(g),p-x*X(_)+j(_)*T*X(g),M,b,X(l)*.67+(M-.5)*j(_),.45+.61*X(f)+b*.5,j(l)*.67-(M-.5)*X(_),.74+.48*b]},Zc(s,a*It(.71,1.64)*(1.1+X(f)*.44)))}}function Cv(n,t,e){const i=Or(.308,e*.027),r=n*1.6+t;function s(o){const a=i*X(J*o);return ta(n+a*.34*j(r+1.8*o)-i*.37*o,-.05+e*.46*o,t+a*.51*X(r+2.8*o)+i*.29*o)}return Et("bark",16,12,(o,a)=>{const c=a**1.35,l=s(c),f=o*ge,u=Math.exp(-l.y*3.2),h=X(5*f+r+1.9*c),d=1-.22*c-.78*c**7,p=i*d*(1+.043*h+u*(.54+.25*h)),_=f-(.13+.27*u)*j(5*f+r+1.9*c);return[l.x+X(f)*p,l.y,l.z+j(f)*p,o*1.9,l.y,X(_),.034+.5*u,j(_),1.88+.21*h-.4*u]}),s}function Ho(n,t,e,i,r){const s=Cv(n,t,e);for(let o=0;o<9;o++){const a=s(.52+.04*o),c=o*2.4+n,l=e*It(.43,.66),f=ta(n+X(c)*i*.37,l,t+j(c)*i*.37);Kf(a,f,e*(.015-o*6e-4),e*.008,8,e*.019*X(c));for(let u=0;u<3;u++){let h=c+It(-.81,.81),d=i*It(.54,1.05),p=It(.7,1.3);const _=ta(n+X(h)*d,l+e*It(.08,.28),t+j(h)*d);Kf(f,_,e*.009,e*.002,5),Ys(_.x,_.y,_.z,i*.55*p,e*.228*p,r,10,.94)}}Ys(n,e*.86,t,i*.65,e*.225,r,20,1.1)}function Pv(n,t,e){Et("bark",12,32,(i,r)=>{const s=ge*i,o=X(4*s+39*r)*j(3*s-61*r),a=r===1?0:.164-.028*X(J*r)+.029*o+.041*r**6,c=r*(e+.13)-.04+.034*X(J*r)*j(4*s+29*r);return[n+a*X(s),c,t+a*j(s),i*1.9,c,X(s),o*.45,j(s),1.98+.81*o]});for(let i=0;i<38;i++){const r=i/37,s=i*2.4+e,o=1.21-1.78*r+It(-.41,.41),a=It(.44,.94),c=ta(n,e-r*.29,t),l=a*j(o*.76+.15),f=ta(n+X(s)*l,c.y+a*X(o*.76+.15),t+j(s)*l);Kf(c,f,.037,.016,4);const u=Zc(r>.91?8222014:6852151,It(.44,.95)),h=.39*X(5.4*s),d=2.06+.34*j(2.2*s);for(let p=0;p<22;p++){const _=(.5-(p+.5)/22)*d,g=It(.89,1.24)*(1-.15*_*_),m=.24+.13*r+.14*j(3.65*p+s),M=.048*X(p*1.6+s);Et("blade",1,3,(b,x)=>{const T=_+(.5-b)*d/22*(1.12-x**4)+M*x*x,E=x*g,R=E*j(T),S=E*X(T),y=h*S+M*E,v=j(o)*R-X(o)*y,C=j(o-x*m),L=-X(o-x*m);return[f.x+X(s)*v+j(s)*S,f.y+X(o)*R+j(o)*y-m*E*E,f.z+j(s)*v-X(s)*S,b,x,X(s)*L,C,j(s)*L,(.52+.59*x)*(.76+.44*b+3*M)]},u)}}}function l2(n,t,e,i,r,s){for(let o=0;o<s;o++){let a=It(0,ge),c=It(.2,.86)*i;const l=n+c*X(a),f=t+It(.11,.75)*i,u=e+c*j(a);for(let h=0;h<3;h++){let d=It(0,ge),p=It(.012,.043);Et("blade",1,1,(_,g)=>[l+p*j(d)*(_-.5)*(.54+g),f+p*(g-.5),u+p*X(d)*(_-.5),_,g,X(a),.77,j(a),g+.4],Zc(r,It(1,2)))}}}function au(n,t,e,i){qt("clay",n,t,e,i*.61,i*1.24,i,10),qt("clay",n,t+i*1.16,e,i*1.08,i*.174,i*1.05,10),qt("shade",n,t+i*1.323,e,i*.96,.01,i*.96,10),Ys(n,t+i*1.55,e,i*1.51,i*1.56,9154351,15),l2(n,t+i*1.74,e,i*1.24,16336947,22)}function Dv(n,t,e,i){Ys(n,.22+e*.4,t,e*1.28,e,7575329,11),i&&l2(n,e*.55+.172,t,e,i,22)}function Lv(){for(const[n,t]of Oc)n<0?Ho(n,t,13.8,3.83,7838020):Ho(n,t,11.85,3.41,8890181);for(const[n,t,e]of ap)Pv(n,t,e)}function Uv(){Rv(),Lv();for(const n of[-1,1]){for(const t of[Ye.inner+.38,Ye.outer-.37])for(let e=0;e<21;e++){const i=Ye.south-.42-e*.49,r=n*(t+It(-.07,.07));Dv(r,i,It(.41,.69),[13575219,16767651,11933218,15958377,15476791][e%5])}for(let t=0;t<1400;t++){const e=It(Ye.north+.1,Ye.south-.1),i=I1(e)+.09,r=n*It(Ye.inner+i,Ye.outer-i),s=It(.041,.136),o=It(0,ge);let a=Zc(8361506,It(.4,1.18));for(let c=0;c<4;c++){let l=o+c*1.66;Et("blade",1,1,(f,u)=>{let h=(f-.5)*(.034-.032*u);return[r+h*j(l)+X(l)*u*.087,.088+s*u,e-h*X(l)+j(l)*u*.084,f,u,X(l),1,j(l),.18+u]},a)}}}for(const{x:n,z:t,angle:e,bays:i}of Br)at(n,Dn,t,e,()=>{for(const[r,{small:s,center:o,span:a}]of i.entries()){if(s||r%3!==0||r===0)continue;const c=o+a/2-.73;au(c,0,-.29,.26);for(let l=0;l<6;l++)Ys(c+.09+It(-.23,.22),.22-l*.194,.56,.323,.46,7639851,5)}})}function Ei(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const r=new E1(i);return r.colorSpace=Hn,r.anisotropy=4,r}function Iv(){const n=Ei(1024,512,r=>{for(let s=0;s<8;s++){const o=s*128,a=r.createRadialGradient(o+64,251,4,o+64,251,277);a.addColorStop(0,"#fffde6"),a.addColorStop(.46,"#f7c980"),a.addColorStop(.85,"#ae6334"),a.addColorStop(1,"#793d1b"),r.fillStyle=a,r.fillRect(o,0,128,512),r.strokeStyle=r.fillStyle="#1d120b",r.lineWidth=8,r.strokeRect(o+4,4,120,504);for(let c of[1,-1]){r.save(),r.translate(o+64,c===1?0:512),r.scale(1,c),r.beginPath(),r.moveTo(-62,140),r.bezierCurveTo(-60,65,-31,96,0,47),r.bezierCurveTo(31,96,60,65,62,140),r.stroke();for(let l of[-34,34])r.beginPath(),r.arc(l,42,18,0,ge),r.stroke();r.restore()}}});Object.assign(cn.lit,{map:n,emissiveMap:n});const t=Ei(256,256,r=>{r.fillStyle="#ffcd95",r.fillRect(0,0,256,256),r.strokeStyle="#26140e",r.lineWidth=9,r.translate(128,128);for(let s=0;s<4;s++)r.strokeRect(-128,-128,256,256),r.strokeRect(-79,-79,158,158),r.strokeRect(-34,-34,68,68),r.rotate(J/4)});t.wrapS=t.wrapT=os,cn.glass.emissiveMap=t;const e=Ei(1152,384,r=>{const s=r.createRadialGradient(350,320,10,500,260,780);s.addColorStop(0,"#ffc68b"),s.addColorStop(.58,"#ca9672"),s.addColorStop(1,"#604239"),r.fillStyle=s,r.fillRect(0,0,1152,384),r.strokeStyle="#21160f",r.lineWidth=4;for(let o=-1;o<=12;o++)for(let a=-1;a<=36;a++){r.beginPath();for(let c=0;c<8;c++){const l=J*(c+.5)/4;r.lineTo((a+.5)*32+17.34*j(l),(o+.5)*32+17.34*X(l))}r.closePath(),r.stroke(),r.lineWidth=2.4,r.strokeRect(a*32+9,o*32+9,14,14),r.lineWidth=4}});kn("transom",1,{map:e,emissiveMap:e,emissive:16767924,emissiveIntensity:.329,side:Tn});const i=Ei(512,512,r=>{r.fillStyle="#bcaa93",r.fillRect(0,0,512,512),r.globalAlpha=.26,r.drawImage(cn.rock.map.image,0,0,512,512),r.globalAlpha=.31,r.strokeStyle="#6c5945",r.lineWidth=.8;for(let s=0;s<6;s++)for(let o=-1;o<4;o++)r.strokeRect(o*128+s%2*64,s*512/6,128,512/6)});i.wrapS=i.wrapT=os,kn("sandstone",3.6,{map:i,roughness:.89}),cn.iron.map=cn.rock.map,cn.iron.color.set(5653814)}function Nv(){const n="#251c29",t="#f1c98e",e="#a31c1c",i="#245e61",r=Ei(512,768,s=>{s.fillStyle=n,s.fillRect(0,0,512,768);const o=(a,c,l,f,u)=>{s.fillStyle=f,s.beginPath();for(let h=0;h<16;h++){const d=h%2?l*.57:l;s.lineTo(a+d*X(h*J/8),c+d*j(h*J/8))}s.fill(),s.fillStyle=u,s.fillRect(a-l*.17,c-l*.17,l*.34,l*.34)};for(let[a,c,l]of[[6,t,7],[22,e,19],[39,t,3],[75,t,4],[92,e,24],[105,t,4]])s.strokeStyle=c,s.lineWidth=l,s.strokeRect(a,a,512-2*a,768-2*a);for(let a=0;a<17;a++)for(let c of[57,455])o(c,64+a*40,19,t,e);for(let a=0;a<9;a++)for(let c of[57,711])o(96+a*40,c,19,t,e);s.fillStyle=e,s.fillRect(108,108,296,552);for(let a of[247,521]){for(let[c,l]of[[135,t],[125,n],[104,i],[98,n],[70,e]]){s.beginPath(),s.fillStyle=l;for(let f=0;f<8;f++)s.lineTo(256+c*X(f*J/4),a+c*j(f*J/4));s.fill()}o(256,a,67,t,n);for(let c=0;c<8;c++)o(256+90*X(c*J/4),a+90*j(c*J/4),15,t,i)}for(let a of[143,369])for(let c of[145,384,623])o(a,c,33,t,n);for(let a=0;a<768;a+=2)s.fillStyle="rgba(10,0,0,"+It(.03,.35)+")",s.fillRect(0,a,512,1)});kn("kilim",1,{map:r,side:Tn})}function f2(n,t,e){Et("kilim",34,20,(i,r)=>{const s=i*ge;return[(i-.5)*n,1.1-t*(1-r)+.023*X(s*2.4)*(1-r),.144+.016*X(s*3)+.023*j(s*5)*(1.4-r),i,r,.31*X(s*5)-.23*j(s*3),0,1]},e),Et("kilim",22,6,(i,r)=>[(i-.5)*n,1.09+.041*X(r*J),.144+.016*X(i*ge*3)+.009*j(i*ge*5)-r*.28,i,1-r*.11,0,1,0],e);for(let i=0;i<57;i++){let r=i/56,s=r*ge;const o=It(.055,.105);Et("blade",1,1,(a,c)=>[(r-.5)*n+.012*a,1.11-t+.023*X(s*2.4)-o*c,.144+.016*X(s*3)+.0322*j(s*5),r,c,0,0,1],"#e2bf86")}}function Jh(n,t,e,i){let r=[[0,.196],[.06,.22],[.34,.31],[.49,.321],[.68,.28],[.82,.148],[.91,.126],[.928,.164],[1,.162]];for(let s=1;s<r.length;s++){const[o,a]=r[s-1],[c,l]=r[s];qt("clay",n,t+o*i,e,a*i,i*(c-o),l*i,16,s===7?1.5:.82,!1)}qt("shade",n,t+i,e,.133*i,.005,.135*i,16);for(let s of[.55,.583,.616])qt("gold",n,t+i*s,e,i*(.323-(s-.49)*.18),.014*i,i*(.323-(s-.49)*.18),16,1,!1)}function Fv(){Iv(),Nv();for(let[n,t,e,i,r]of[[0,5,1.86,1.91,1.24],[1,6,1.69,1.71,1.32],[1,1,1.52,1.99,.73],[2,3,2.14,1.82,.93],[3,3,1.71,1.85,1.32]]){const{x:s,z:o,angle:a,bays:c}=Br[n];at(s,Dn,o,a,()=>at(c[t].center,0,0,0,()=>f2(e,i,r)))}for(let[n,t]of[[4,-21.2],[-8,-21.12],[7.96,21.2],[-6.36,21.1]])Jh(n+1.13,De,t,1.05),Jh(n+.67,De,t-.14,.69)}const oi=[-1,1];function zv(){at(0,De,He.z,0,()=>{const t=He.width/2,e=He.x-t,i=He.x+t;for(const[r,s,o]of[[-2.2,e,0],[i,2.2,0],[e,i,2.24]])P("door",(r+s)/2,(3.93+o)/2,0,s-r,3.93-o,.215,1.16,.42);at(He.x,0,0,0,()=>Je(t,1.91,.335,2.25,.217,"door",1,.091,"iron"));for(const r of oi){for(let s=-8;s<=8;s++){const o=s*.256,a=o>e&&o<i?2.31:0;P("wood",o,(3.93+a)/2,r*.109,.012,3.93-a,.016,.47)}for(const s of[.32,1.47,2.57,3.55])for(const o of oi){const a=o===-1&&s<2.38?.7:2.14;P("iron",o*(2.17-a/2),s,r*.133,a,.098,.057,2.64);for(let c=0;c<a/.232;c++){const l=o*(2.066-.232*c);P("iron",l,s,r*.172,.059,.056,.052,5.6)}}P("iron",0,3.93/2,r*.134,.085,3.93,.065,2.32);for(const s of[e-.046,i+.046])P("iron",s,1.004,r*.115,.087,2.008,.068,2.5);for(const s of[-.23,.23])P("iron",s,2.39,r*.167,.198,.23,.055,2.8);for(let s=-7;s<=7;s++){const o=s*.277,a=2.69+2.15*Tp(1-(o/2.21)**2);a<3.94||P("iron",o,(3.94+a)/2,r*.01,.027,a-3.94,.037,2.4)}}P("wood",0,3.96,0,4.33,.16,.31,1.12),P("door",e-.064,1.008,-t,.13,2.016,2*t,.96,.29);for(const r of[.26,1.52,1.9])P("iron",e-.055,r,-t,.183,.071,2*t,2.12)})}function Ov(n,t,e,i,r,s,o){for(let a=0;a<4;a++){const c=a%2===0,l=c?i:r,f=c?r:i,u=c?i-2*o:0,h=c?r/2:o;at(n,t,e,a*J/2,()=>{for(const d of oi)Et(d===1?"roof":"wood",6,2,(p,_)=>{const g=d*(l+(u-l)*_)*(p-.5),m=Math.hypot(h,s);return[g,s*_,f/2-h*_,g,m*_,0,d*h/m,d*s/m]},d===1?1.02:.64);P("wood",0,-.046,f/2-.042,l,.139,.136,.65)})}i>2*o&&P("roof",n,t+s,e,i-2*o+.22,.16,.24,1.25)}function Pa(n,t,e,i,r,s=!1){P("wood",n,t,e,i+.18,r+.19,.1,.56),qi(s?"glass":"shade",n,t,e+.061,i,r,s?.55:.8);for(let o=-2;o<=2;o++)P("iron",n+i*o*.174,t,e+.094,.032,r,.033,2.35);for(const o of oi)P("wood",n,t+o*r*.48,e+.088,i+.09,.067,.09,.94);P("rock",n,t-r/2-.09,e+.09,i+.35,.14,.28,.98)}function kv(){for(const n of oi){P("rubble",n*3.88,3.8,29.86,3.36,6.91,.268,1.42,.63),P("blocks",n*2.35,1.698,30.046,.34,2.687,.257,1.11,.5);for(const t of[.51,2.98,3.116])xi("rock",n*2.35,t,30.095,.47,.15,.37,1.16);P("rubble",n*5.28,3.76,25.98,.53,7,7.75,1.29,.82),at(n*5.56,0,29.9,n*J/4,()=>{P("rubble",n*19.05,3.13,-.25,38.15,8.24,.56,1.27,1.02),P("brick",n*18.98,3.635,.048,38.16,.114,.166,1.12),P("wood",n*19.08,7.23,.24,38.73,.27,1.27,.63);for(let t=0;t<9;t++){const e=n*(2.51+t*3.73);Pa(e,1.88,.038,.68,1.24),Pa(e,5.29,.038,.64,1.65,t===2)}}),Et("roof",20,5,(t,e)=>{const i=(n>0?t:1-t)*27.86;return[n*(i+5.92*(1-e)),7.33+4.81*e,30.74-9.37*e-i,i,10.81*e,n*.318,.893,.318]},1.13),at(n*2.91,3.92,30.41,0,()=>Yi(0,0,0,1.17,2.35,!0))}Et("roof",14,6,(n,t)=>{const e=(n-.5)*11.84*(1-t);return[e,7.33+4.81*t,30.74-9.37*t,e,10.53*t,0,.89,.457]},1.22),P("rubble",0,6.235,29.86,4.41,2.06,.268,1.42,.5),at(0,De,29.968,0,()=>Je(2.19,2.7,2.145,5.19,.1,"rubble",1.42,0));for(let n=0;n<35;n++){const t=r=>J*((n+.02+.96*r)/35-.5),e=ee(n+48)**6,i=(r,s,o,a)=>Et("rock",4,2,(c,l)=>{const f=t(c),u=c===0||c===1,h=e*(1-l)*Math.max(0,1-2*Math.abs(c-.25)),d=r+l*s+h*.055,p=(u?.011:0)+h*.042;return[d*X(f),3.067+(d-.046)*j(f),o-p,n*.234+.21*c,l*s,u?(c-.5)*.55:0,-h*.6,1,u?.56:1-h*.5]},a);i(2.14,.235,30.092,It(.86,1.31)),i(2.37,.095,30.138,1.4),Et("blocks",2,1,(r,s)=>{const o=t(r),a=2.14-(1-s)*(1-Math.abs(2*r-1))*(.133-.08*e);return[a*X(o),3.067+(a-.046)*j(o),30.088,r*.25,s*.16,0,0,1]},.91)}Pa(-3.72,2.04,30,.77,.95);for(const n of oi)for(let t=0;t<6;t++)P("brick",-3.72+n*(t+.5)*.095,2.84-.054*t,30.1,.102,.18,.25,.97);for(const n of oi)at(n*.241,2.927,29.975,0,()=>{P("iron",0,.034,-.048,.155,.188,.061,2.97),Et("iron",14,5,(t,e)=>{const i=t*ge,r=e*ge,s=.117+.019*j(r);return[s*j(i),s*X(i)-.084,.019*X(r),.73*t,.122*e,j(i)*j(r),X(i)*j(r),X(r)]},3.18)});P("wood",0,7.16,30.19,11.94,.36,1.16,.55),P("wood",0,7.297,30.747,11.97,.11,.17,.83);for(let n=-9;n<=9;n++)P("wood",n*.594,7.006,30.09,.133,.18,1.16,.87)}function Bv(){const{top:n,half:t,tread:e,rise:i,count:r}=ki;Kn("flag",0,De,(He.z+n)/2,11.28,n-He.z,1.08,.34);for(let s=0;s<r;s++){const o=De-s*i,a=n+(s+.5)*e;ps(0,o,a,2*t,e,.222,1.14)}for(const s of oi){if(P("rubble",s*6.53,-.365,32.22,7.77,1.63,5.96,1.31,.77),P("blocks",s*6.53,.46,32.54,7.8,.2,5.43,1.11,.6),s<0)for(let o=0;o<11;o++){const a=s*It(3.25,8.85);Ys(a,.91,It(32.74,34.42),It(.56,.96),It(.5,.93),10137417,11)}s<0&&at(-9.31,.5,31.56,0,()=>Ho(0,0,5.74,2.35,10005828)),au(s*4.18,De,30.75,.44)}}function Hv(){at(Qr.x,$r,Qr.z,-J/2,()=>{const n=Qr.d/2,t=Qr.w/2;for(const e of oi)P("rubble",e*(n-.106),.4,0,.212,.38,t*2,1.28,.42),P("rock",e*(n-.11),.59,0,.24,.105,t*2+.07,1.3);P("blocks",0,.105,0,2*n,.21,2*t,1.19),P("shade",0,.207,0,1.42,.06,2*t-.11,.8),P("blocks",0,.267,t,.04+2*n,.54,.24,1.24);for(const e of oi)Et(e===1?"blocks":"brick",20,8,(i,r)=>{const s=J*(.5-i)*e,o=e===1?n:n-.165;return[o*X(s),.59+o*j(s),2*t*(r-.5),2.85*i,2*t*r,X(s)*e,j(s)*e,0]},e===1?1.1:.57);for(const e of oi)Et("rock",22,1,(i,r)=>{const s=J*(i-.5)*e,o=n-.165+.198*r;return[o*X(s),.59+o*j(s),t*e,2.8*i,.19*r,0,0,e]},1.61);P("rubble",0,.27,-t-.8,.43,.54,1.63,1.16)})}function O0(n,t,e){const i=t>5.3,r=["wall","rubble","blocks"][e%3],s=It(.88,1.47);P(r,0,(t-.8)/2,-2.71,n,t+.8,5.45,s,.89),P("rock",0,.08,.045,n,.32,.13,.67,.77);const o=e%2?-n*.233:n*.218;P("wood",o,1.16,.044,1.52,2.41,.134,.58);for(const c of oi){P("door",o+.31*c,1.1,.127,.59,2.19,.097,1.26,.58);for(const l of[.35,1.79])P("iron",o+.31*c,l,.197,.58,.074,.05,2.14);P("gold",o+.114*c,1.04,.224,.082,.122,.06)}if(P("blocks",o,0,.21,1.86,.245,.5,1.04),Pa(-o,1.63,.03,1.13,1.56,e%3!==1),i){P("wood",0,3.13,.1,n+.05,.177,.45,.9);const c=e%3===0,l=c?.68:.11;c&&P("door",0,4.46,.284,n-.46,2.59,.64,.91,.76);for(const f of[-1,0,1])Pa(f*n*.278,4.46,l,.934,1.46,(e+f)%2===0);if(e%2===0){P("wood",0,3.21,.692,n-.4,.177,1.16,.95),P("wood",0,4.19,1.21,n-.42,.085,.11,.92);for(let f=-9;f<=9;f++){const u=f*(n-.55)/18;P("door",u,3.71,1.21,.055,.97,.067,1.19),f%9===0&&P("wood",u,4.58,1.21,.124,2.68,.138,1.01)}at(.38,3.14,1.21,0,()=>f2(1.47,1.8,.94))}}P("wood",0,t-.03,.23,n+.08,.19,1.04,.6);for(let c=-5;c<=5;c++)P("wood",c*n/11,t-.16,.245,.088,.11,1.16,.95);Ov(0,t+.12,-2.16,n+.12,6.38,1.51,1.94),e%2===1&&Yi(o<0?-.12:.17,2.33,.415,.876,1.95,!0);const a=o<0?-1:1;au(a*(n/2-.49),0,.39,.24),e%3===0&&Ys(a*(n/2-.23),t-1.3,.23,1.02,1.93,8231737,13)}function Vv(){Et("pave",18,84,(n,t)=>{const e=(n-.5)*7.6,i=72-24*t;return[e,Ps(i),i,e,-i,0,1,lr.grade,.55+1.1*Math.sin(J*n)]},1.09);for(const n of oi){for(let t=0;t<4;t++){const e=51+t*6,i=n*(lr.half+(t%2===1?.19:.03));at(i,Ps(e),e,-n*J/2,()=>O0(6.02,[6,4.31,5.75,3.87][(t+(n>0?1:0))%4],t+(n>0?5:0)))}P("rubble",n*10.91,1.32,32.28,1.07,5.13,7.04,1.05,.79),P("rock",n*10.91,3.89,32.28,1.29,.17,7.06,.88);for(let t=0;t<2;t++)at(n*10.62,$r,38.65+t*6.24,-n*J/2,()=>O0(6.31,6.17-t*.71,t+(n>0?8:1)));at(n*6.35,$r,43.58,-n*J/2,()=>O0(8.92,n>0?4.46:5.1,n>0?6:7)),P("rubble",n*6.35,1.22,43.6,.17,4.4,8.91,1.34,.77);for(const t of[0,1.24,2.55])P("brick",n*6.23,t,43.58,.18,.129,8.93,.8);at(n*4.88,$r,48.16,J,()=>O0(3.23,n>0?4.8:5.99,n>0?7:6)),at(n*9.48,$r,46.98,0,()=>Ho(0,0,7.89,2.67,11112505));for(let t=0;t<5;t++)at(n*(10+t*2.48),$r-1.15,44+t*4.87,0,()=>Ho(0,0,It(9,14),3.15,9149763))}P("rubble",0,Ps(70.4)+.31,70.48,8.1,.83,.46,1.28,.68),P("rock",0,Ps(70.4)+.78,70.48,8.14,.157,.55);for(const n of oi)at(n*2.64,Ps(70.48)-.15,71,0,()=>Ho(0,0,6,1.93,12883766))}function Gv(){Kn("pave",0,$r,38.5,22,19,1.15,.414),kv(),Bv(),Hv(),Vv()}const yo=Math.tan(J/8),Wv=[[.061,-.061*yo],[.061,.061*yo],[.26,.26*yo],[.5,.5*yo],[.5,0],[.5,-.5*yo],[.26,-.26*yo]],Xv=[[.117,-.009],[.117,.009],[.26,.081],[.363,.036],[.421,0],[.363,-.036],[.26,-.081]],Qh=.031;function td(n,t,e){const s=ee(e)*2,o=.9+ee(e+1)*.36;for(let a=0;a<8;a++){const c=a*J/4,l=j(c),f=X(c),u=e+a*15,h=ee(u+4)**6,d=ee(u+13)<.5?3:5,p=(g,m,M)=>{const[b,x]=(M?Xv:Wv)[g],T=M&&g===d?h:0,E=M?(ee(u+g+7)-.5)*.012+T*.042:0,R=a%2&&g===4?M?.052:.086:0,S=b+(b-.26)*E*4+R,y=x+Math.sign(x)*E,v=(S*l-y*f)*t,C=(S*f+y*l)*.483,L=M?Qh-.004-T*.009:Qh,I=(M?.78-T*.43:1.08)*(1-.36*(C/.242)**6),z=M?1.96*(.26-S):0,F=M?-3.7*y:0;return[n+v,.824+C,m*L,v+s,C+ee(e+5),z*l-F*f,z*f+F*l,m,I]};Et("stone",3,7,(g,m)=>{const M=Math.round(m*7)%7;return p(M,g<.5?1:-1,g>0&&g<1)},o,{preserveProfile:!0});const _=(g,m,M)=>Et("stone",1,m,(b,x)=>{const T=g+Math.round(x*m),[E,R,S]=p(T,2*b-1,!1);return[E,R,S,x*.14+s,S,l*M,f*M,0,.46]},o,{preserveProfile:!0});_(0,1,-1),a%2&&_(3,2,1)}}function qv(n,t){const e=.077+ee(t)*.008,i=.123+ee(t+1)*.021,r=Math.floor(ee(t+2)*10);Et("stone",10,5,(s,o)=>{const a=ge*s,c=Math.round(s*10)%10,l=-.62+o*(J/2+.62),f=c===r?ee(t+3)**2*X(J*o):0,u=e*j(l)*(.98+.04*ee(t+c)-.29*f),h=1.191+i*(X(l)+.58)/1.58;return[n+u*X(a),h,u*j(a),e*a+ee(t-1),h,X(a)*j(l),X(l),j(a)*j(l),.75+.26*o-.44*f]},1.11,{preserveProfile:!0,fan:!0})}function Yv(n,t){const e=n/3;for(let i=0;i<=3;i++){const r=e*(i-1.5),[s,,o]=Hr(r,0,0),a=s*9.31+o*7.19;if((i!==0||t>0)&&(at(r,.449,0,0,()=>j1("rock",0,0,.157,.722,.157,1.04,1)),xi("stone",r,1.171,0,.181,.068,.181,1.08),qv(r,a)),i===3)continue;const c=r+e/2,l=e-.139;for(const f of[.538,1.111])xi("rock",c,f,0,l,.11,.139,f>1?1.03:.82);td(c-l/4,l/2,a),td(c+l/4,l/2,a+121)}}class Jc extends Ke{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new pi;const i=this,r=e.color!==void 0?new wt(e.color):new wt(8355711),s=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||Jc.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,f=new jr,u=new N,h=new N,d=new N,p=new ae,_=new N(0,0,-1),g=new Pe,m=new N,M=new N,b=new Pe,x=new ae,T=this.camera,E=new Fr(s,o,{samples:l,type:js}),R=new Jn({name:c.name!==void 0?c.name:"unspecified",uniforms:Yd.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});R.uniforms.tDiffuse.value=E.texture,R.uniforms.color.value=r,R.uniforms.textureMatrix.value=x,this.material=R,this.onBeforeRender=function(S,y,v){if(h.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(v.matrixWorld),p.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),m.subVectors(h,d),m.dot(u)>0===!0&&this.forceUpdate===!1)return;m.reflect(u).negate(),m.add(h),p.extractRotation(v.matrixWorld),_.set(0,0,-1),_.applyMatrix4(p),_.add(d),M.subVectors(h,_),M.reflect(u).negate(),M.add(h),T.position.copy(m),T.up.set(0,1,0),T.up.applyMatrix4(p),T.up.reflect(u),T.lookAt(M),T.far=v.far,T.updateMatrixWorld(),T.projectionMatrix.copy(v.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(T.projectionMatrix),x.multiply(T.matrixWorldInverse),x.multiply(i.matrixWorld),f.setFromNormalAndCoplanarPoint(u,h),f.applyMatrix4(T.matrixWorldInverse),g.set(f.normal.x,f.normal.y,f.normal.z,f.constant);const L=T.projectionMatrix;b.x=(Math.sign(g.x)+L.elements[8])/L.elements[0],b.y=(Math.sign(g.y)+L.elements[9])/L.elements[5],b.z=-1,b.w=(1+L.elements[10])/L.elements[14],g.multiplyScalar(2/g.dot(b)),L.elements[2]=g.x,L.elements[6]=g.y,L.elements[10]=g.z+1-a,L.elements[14]=g.w,i.visible=!1;const I=S.getRenderTarget(),z=S.xr.enabled,F=S.shadowMap.autoUpdate;S.xr.enabled=!1,S.shadowMap.autoUpdate=!1,S.setRenderTarget(E),S.state.buffers.depth.setMask(!0),S.autoClear===!1&&S.clear(),S.render(y,T),S.xr.enabled=z,S.shadowMap.autoUpdate=F,S.setRenderTarget(I);const O=v.viewport;O!==void 0&&S.state.viewport(O),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),i.material.dispose()}}}Jc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const Zf=[-1,1],ca={value:1},Jf={value:0};function jv(n){const t=n?384:512,e=new Jc(new _i(2*fe.rx-.5,2*fe.rz-.5),{textureWidth:t,textureHeight:t*.75,clipBias:.001,multisample:0});e.camera.layers.enable(1),e.camera.layers.enable(4),e.camera.layers.enable(5),e.camera.layers.enable(6);const i=e.material;Object.assign(i.uniforms,{clock:qc,daylight:ca,noiseTexture:{value:cn.pave.normalMap}}),i.vertexShader=`varying vec3 pos;
`+i.vertexShader.replace("vUv =","pos=(modelMatrix * vec4(position,1.)).xyz; vUv ="),i.fragmentShader=`
    varying vec4 vUv;
    varying vec3 pos;
    uniform sampler2D tDiffuse,noiseTexture;
    uniform float clock,daylight;
    void main(){
      vec2 st=pos.xz*vec2(.19,.28);
      vec2 n=texture2D(noiseTexture,st+clock*vec2(.014,.024)).rg+
             texture2D(noiseTexture,st.yx*.62+clock*vec2(.018,-.021)).gr-1.;
      vec2 uv=vUv.xy/vUv.w+n*vec2(.005,.029);
      uv.y+=sin(st.y*110.+st.x*5.+clock*2.)*.001;
      vec3 reflection=texture2D(tDiffuse,uv).rgb;
      float f=pow(1.-max(0.,normalize(cameraPosition-pos).y),3.);
      vec3 base=vec3(.012,.074,.069)*(.13+daylight);
      gl_FragColor=vec4(base*.48+reflection*vec3(.69,.86,.89)*(.48+.65*f),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,e.rotation.x=-J/2,e.position.set(0,.064,fe.z),Mn.add(e);const r=e.onBeforeRender,s=new ae,o=new N,a=new hs,c=new ae,l=new ra,f=new Ri(new N(-6.5,0,fe.z-fe.rz),new N(fe.rx,.11,fe.z+fe.rz));let u=-1,h=-1,d=-1;return e.onBeforeRender=function(p,_,g){g.position.y<=this.position.y||g.position.z<-22||ji(g.position.x,g.position.z)[1]>22||(l.setFromProjectionMatrix(c.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse)),l.intersectsBox(f)&&(d===bc&&h===or.value&&s.equals(g.projectionMatrix)&&Jt(u-Jf.value)<.12&&o.distanceToSquared(g.position)<.36&&a.angleTo(g.quaternion)<.18||(s.copy(g.projectionMatrix),o.copy(g.position),a.copy(g.quaternion),u=Jf.value,h=or.value,d=bc,r.call(this,p,_,g))))},e}function $v(){const{rx:n,rz:t,deckX:e,deckZ:i,bridge:r,rise:s,run:o}=fe;Kn("flag",0,-.78,0,2*n,2*t,.69,.42,.01),P("blocks",0,-.26,0,2*e-.66,1.07,2*i-.66,.46),P("rock",0,s-.115,0,2*e,.21,2*i),Kn("flag",0,s,0,2*e,2*i,1.21,.38,.016);for(let a=0;a<4;a++){const c=a%2?e:i,l=a%2?i:e,f=a%2?n:t,u=a%2?t:n;at(0,0,0,a*J/2,()=>{for(let g=0;g<4;g++){const m=g*.31,M=.145-g*.235,b=M-.044;P("blocks",.155,(b-.8)/2,f-m-.155,2*(u-m)-.31,b+.8,.31,1.01-g*.091),(g===0?xi:P)("rock",.155,M-.017,f-m-.155,2*(u-m)-.31,.054,.31,1.15-g*.112)}const h=r+.12;for(const g of Zf){const m=u+(g>0?.49:0)-h,M=g*(h+m/2);Kn("grass",M,.024,f+.196,m,.39,.39,.24),xi("stone",M,.046,f+.438,m,.098,.11,1.04)}const d=l-.54;P("iron",d,.162,c-.26,.28,.121,.18),P("lit",d,.15,c-.164,.235,.071,.015),Nn(d,.22,c+.12,.86);const p=l-r-.24;for(const g of Zf)at(g*(r+.12+p/2),0,c-.12,0,()=>Yv(p,g));const _=f-c+.04;P("rock",0,s-.111,c+_*.5,2*r,.2,_,.98,.47),Kn("flag",0,s,c+_*.5,2*r,_,1.19,.37,.012);for(let g=0;g<2;g++){const m=s*(2-g)/3;ps(0,m,f+.04+(g+.5)*o/3,2*r+.15,o/3,m,1.19)}})}}function Kv(n){const{inner:t,outer:e,north:i,south:r,bevel:s}=Ye;for(const[a,c]of[[i,i+s],[i+s,r]])Et("grass",12,Math.ceil((c-a)*2),(l,f)=>{const u=c-(c-a)*f,h=I1(u),d=(l-.5)*(e-t-2*h)+n*(e+t)/2;return[d,.091,u,d,-u,0,1,0]},.94);const o=[[t,r],[e,r],[e,i+s],[e-s,i],[t+s,i],[t,i+s]];for(const[a,[c,l]]of o.entries()){const[f,u]=o[(a+1)%o.length],h=Math.hypot(f-c,u-l);at(n*(f+c)/2,0,(u+l)/2,Math.atan2(l-u,n*(f-c)),()=>{xi("stone",0,.058,0,h+.035,.143,.135,.96);for(const p of[.154,.22])P("wood",0,p,0,h,.032,.027,.8);const d=Math.ceil(h/.85);for(let p=0;p<d;p++)qt("wood",h*(p/d-.5),.09,0,.026,.19,.018,5)})}}function Zv(n){const{rx:t,rz:e,z:i}=fe;for(const s of Zf){Kn("pave",s*(Se+t)/2,0,0,Se-t+.024,ke*2+.04,1.14,.19,.041);const o=i+s*e;Kn("pave",0,0,(s*ke+o)/2,2*t,ke-s*o+.042,1.14,.19,.041),Kv(s);for(const[l,f]of cp)Lx(s*l,0,f);P("blocks",0,.079,s*(ke-.52),Se*2,.165,.29);const a=s<0?be.north:ke-.665,c=-ke+.665;P("blocks",s*(Se-.52),.079,(a+c)/2,.29,.165,a-c)}for(const[s,o]of Oc)qt("blocks",s,0,o,.674,.13,.681,12),qt("grass",s,.13,o,.556,.01,.561,12,.61);at(0,0,i,0,$v);let r;return s=>{s&&!r&&(r=jv(n)),r&&(r.visible=s)}}const u2=`
  uniform vec3 direction,moon;
  uniform float daylight,sunset;
  uniform sampler2D photo,blue;
  const vec3 gold=vec3(1.,.355,.062);
  vec2 skyUV(vec3 d){
    return vec2(atan(d.x,-d.z)*.15915+.685,clamp(asin(d.y)*.61733+.03,.03,.998));
  }
  vec3 scatteredLight(vec2 uv,float horizon,float sunD){
    vec3 sky=mix(texture2D(photo,uv).rgb,texture2D(blue,uv).rgb,smoothstep(.0,.51,sunset));
    sky*=mix(vec3(.39,.73,1.19),vec3(1.6,.74,.34),sunset*horizon);
    return sky+gold*sunset*(.45*horizon+.042/(.064+sunD*sunD*3.));
  }
`;function Jv(){const n=[];for(let i=0;i<630;i++)n.push(It(-13,13),It(.25,7.7),It(-17,17));for(let i=0;i<54;i++)n.push(It(-1.3,1.3),It(-3.64,-1.18),It(-46,-31));for(let i=0;i<121;i++)n.push(It(1.9,26),It(-3.64,-1.18),It(-46,-40.3));const t=new un;t.setAttribute("position",new ye(n,3));const e=new bm(t,new Jn({transparent:!0,depthWrite:!1,blending:cc,uniforms:{clock:qc,daylight:ca,outdoorLights:or},vertexShader:`
      uniform float clock,daylight,outdoorLights;
      varying float lum;
      void main(){
        vec3 v=position;
        v.x+=.23*sin(clock*.38+position.z);
        v.y+=.16*cos(clock*.68+position.x)+.09*sin(clock*1.08+position.z);
        v.z+=.082*sin(clock*.8+position.y);
        vec4 eye=modelViewMatrix*vec4(v,1.);
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp(-10./eye.z,1.,4.);
        lum=.47*pow(.5+.5*sin(dot(v,vec3(1.3,1.5,5.))+clock*1.3),3.)*
          smoothstep(0.,1.,-eye.z)*(1.-smoothstep(12.,21.,-eye.z));
        lum*=position.y<0. ? .43 : max(daylight,outdoorLights);
      }`,fragmentShader:`
      varying float lum;
      void main(){
        gl_FragColor=vec4(1.,.71,.32,lum*(1.-smoothstep(.05,.5,length(gl_PointCoord-.5))));
      }`}));e.layers.enable(1),Mn.add(e)}function Qv(n){const t=Array.from({length:8192},()=>It(-.5,.5)),e=i=>{const r=Math.floor(i),s=i-r;return t[r&8191]+(t[r+1&8191]-t[r&8191])*s};for(let i=0;i<2;i++){const s=new _i(1,1,1400,1),o=s.attributes.position,a=[];for(let l=0;l<=1400;l++){const f=l/1400*ge,u=i?122:160,h=f*18+i*400;let d=.365+j(f*6+.7)*.048+e(h*.25)*.17+e(h)*.074+e(h*3)*.021+e(h*17)*.006;d+=.109*Math.exp(-((f-.8)**2)*11)-i*.096,o.setXYZ(l,u*X(f),u*d,-u*j(f)),o.setXYZ(l+1400+1,u*X(f),-30,-u*j(f)),a.push(1+e(h*.55)*.03)}s.setAttribute("tone",new ye(a.concat(a),1));const c=new Jn({uniforms:{...n,layer:{value:i}},side:Tn,vertexShader:`
        attribute float tone;
        varying float lum;
        varying vec3 ray;
        void main(){
          lum=tone;
          ray=position-cameraPosition;
          gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying float lum;
        varying vec3 ray;
        uniform float layer;
        ${u2}
        void main(){
          vec3 d=normalize(ray);
          float mist=clamp(1.-1.64*d.y,0.,1.);
          vec3 night=mix(vec3(.005,.017,.049),vec3(.002,.007,.018),layer);
          float glow=.00019/(.006+dot(d-moon,d-moon));
          night+=vec3(.34,.60,1.)*(.009*mist+glow)*(1.-.8*layer);
          vec3 col=night*lum;
          if(daylight>0.){
            vec3 air=scatteredLight(skyUV(d),mist,length(direction-d));
            vec3 rock=mix(vec3(.246,.39,.54),vec3(.57,.364,.24),sunset)*lum;
            vec3 farRidge=mix(air,rock*.74,.55);
            col=mix(col,mix(farRidge,rock*.42,layer*.69),daylight);
          }
          gl_FragColor=vec4(col,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});Mn.add(new Ke(s,c))}}const Ec={value:new N},cu={value:0},Do=new Xm,Sn=new jm,h2={value:1},ga=(n,t,e)=>En.smoothstep(e,n,t),d2=new N(.99,.56,-.62).normalize(),t8=new wt(5726834),k0={direct:new wt(7715327),sky:new wt(4821214),bounce:new wt(3242992),fog:new wt(1127513)};function e8(n){const t=Math.round(n*60)%1440;return t>=1050&&t<1380?1:0}let Gl=-1;function Da(n,t,e,i=!1){if(i!==Da.outside){Da.outside=i;const[h,d]=i?ri(0,48):[0,0];Sn.target.position.set(h,0,d),Sn.target.updateMatrixWorld(),t.shadowMap.needsUpdate=!0}const r=n-12,s=r*J/13,o=j(s)*1.08,a=s*.49,c=ga(-.21,.19,o),l=1-ga(-.21,0,o),f=(1-ga(.16,.83,o))*ga(-.23,.04,o);Jf.value=n,ca.value=c,cu.value=f,Ec.value.set(X(a)*j(o),X(o),-j(a)*j(o)),Sn.position.copy(Ec.value).multiplyScalar(64),o<0&&Sn.position.copy(d2).multiplyScalar(54),Sn.color.set(16774629).lerp(new wt(16746276),f).lerp(new wt(11914751),1-c).lerp(k0.direct,l),Sn.intensity=7.9*ga(0,.41,o)+.65*(1-c)+.61*l,Do.color.set(14084095).lerp(new wt(16767686),f*.41).lerp(new wt(9154278),1-c).lerp(k0.sky,l),Do.groundColor.set(15121306).lerp(new wt(6386581),1-c).lerp(k0.bounce,l),Do.intensity=.62+c*1.28-f*.15+1.54*l,Mn.fog.color.set(16760201).lerp(new wt(13756415),1-f).lerp(new wt(1516615),1-c).lerp(k0.fog,l),Mn.fog.density=.00465+f*.0035,Co.value=.035+(1-c)*1.9+f*.65,or.value=e8(n),cn.lit.emissiveIntensity=1.66*Co.value+.18,cn.skylight.emissiveIntensity=1.05+5.99*c,cn.glass.emissiveIntensity=Co.value*.335,Is.lit.color.copy(or.value?cn.lit.color:t8),Is.lit.emissiveIntensity=cn.lit.emissiveIntensity*or.value,Is.glass.emissiveIntensity=cn.glass.emissiveIntensity*or.value,Y6(Sn,Do),Sn.position.add(Sn.target.position),h2.value=.12+Co.value*.17;const u=o<0?-2:n;u!==Gl&&Jt(u-Gl)>=e&&(t.shadowMap.needsUpdate=!0,Gl=u)}async function n8(n,t){const[e,i]=await Promise.all(["kloppenheim_06","evening_road_01"].map(o=>Ya(o+".webp"))),r=new Jn({side:Zn,depthWrite:!1,uniforms:{direction:Ec,moon:{value:d2},daylight:ca,sunset:cu,photo:{value:e},blue:{value:i}},vertexShader:`
      varying vec3 dir;
      void main(){
        dir=position;
        gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
        // Keep the sky behind the far ridge, even from the village.
        gl_Position.z=gl_Position.w;
      }`,fragmentShader:`
      varying vec3 dir;
      ${u2}
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
      void main(){
        vec3 d=normalize(dir);
        vec2 uv=skyUV(d);
        float f=clamp(1.-d.y*1.64,0.,1.);
        float sunD=length(direction-d);
        vec3 sky=scatteredLight(uv,f,sunD);
        sky+=mix(vec3(1.,.66,.35),gold,sunset)*(.012/(.00012+sunD*sunD));
        sky+=vec3(5.,3.,1.)*(1.-smoothstep(.013,.021,sunD));
        vec3 night=vec3(.002,.012,.046)+vec3(.015,.05,.102)*f+sky*.017;
        float md=length(d-moon);
        night+=vec3(.40,.70,1.)*(.0011/(.0022+md*md)+3.9*(1.-smoothstep(.022,.023,md)));
        vec2 cell=uv*vec2(1600.,540.);
        night+=step(.991,hash(floor(cell)))*(1.-smoothstep(.05,.39,length(fract(cell)-.5)))*.86;
        gl_FragColor=vec4(mix(night,sky,daylight),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),s=new Ke(new Za(250,42,30),r);s.frustumCulled=!1,s.renderOrder=5,Sn.layers.enable(1),Do.layers.enable(1),Mn.add(s,Sn,Do),Qv(r.uniforms),Mn.fog=new S1(16777215,.005),Sn.castShadow=!0,Sn.shadow.mapSize.setScalar(t?1536:2048),Object.assign(Sn.shadow.camera,{left:-29,right:29,top:29,bottom:-29,near:10,far:120}),Sn.shadow.camera.updateProjectionMatrix(),Sn.shadow.bias=-2e-4,Sn.shadow.normalBias=.031,Sn.shadow.radius=2,n.shadowMap.enabled=!0,n.shadowMap.type=Cd,n.shadowMap.autoUpdate=!1}function i8(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[s,o]of[[0,1],[.125,.68],[.25,.34],[.52,.102],[1,0]])e.addColorStop(s,"rgba(255,145,43,"+o+")");t.fillStyle=e,t.fillRect(0,0,128,128);const i=new Jn({transparent:!0,depthWrite:!1,blending:cc,uniforms:{sprite:{value:new E1(n)},opacity:h2,outdoorLights:or},vertexShader:`
      attribute vec4 centerSize;
      attribute float outdoor;
      uniform float outdoorLights;
      varying vec2 st;
      void main() {
        st=uv;
        vec4 center=modelViewMatrix*vec4(centerSize.xyz,1.);
        center.xy+=position.xy*centerSize.w*mix(1.,outdoorLights,outdoor);
        gl_Position=projectionMatrix*center;
      }`,fragmentShader:`
      uniform sampler2D sprite;
      uniform float opacity;
      varying vec2 st;
      void main(){
        vec4 c=texture2D(sprite,st);
        gl_FragColor=vec4(c.rgb,c.a*opacity);
      }`}),r=new _i(1,1);for(let s of[0,1,3]){const o=X1.filter(({x:f,y:u,z:h,halo:d})=>d&&(ji(f,h)[1]>30?3:+(h<-21||u<0&&h<0))===s),a=o.flatMap(({x:f,y:u,z:h,power:d})=>[f,u,h,1.37+d*.4]),c=new $m;c.setIndex(r.index),c.setAttribute("position",r.attributes.position),c.setAttribute("uv",r.attributes.uv),c.setAttribute("centerSize",new th(new Float32Array(a),4)),c.setAttribute("outdoor",new th(Float32Array.from(o,f=>Number(f.outdoor)),1)),c.instanceCount=o.length;const l=new Ke(c,i);l.layers.set(s),l.frustumCulled=!1,Mn.add(l)}}function r8(n,t,e){const i=n.extensions.has("EXT_color_buffer_float"),r=new Fr(1,1,{type:i?js:Gi,colorSpace:i?Rr:Hn,depthTexture:new T1(1,1)}),s=new N,o=new Lt,a=new Lt,[c,l]=zr(pn.x,pn.z),f=(pn.sill+pn.top)/2,u=new N(c,Js+f,l),h=new N,d=new ae;d.elements[8]=-.04,d.elements[9]=f/pn.reach,d.multiply(new ae().makeRotationY(-Qn)),d.multiply(new ae().makeTranslation(-c,-u.y,-l));const p=new ae,_=new Ri(new N(-.94/2,pn.sill-f,0),new N(pn.w/2,pn.top-f,4)).applyMatrix4(d.clone().invert()),g=new Kd,m=new D1(-1,1,1,-1,0,1),M=new Jn({uniforms:{solar:{value:s},sunset:cu,daylight:ca,aperture:{value:h},viewToBeam:{value:p},windowSize:{value:new Lt(pn.w,pn.top-pn.sill)},inPassage:{value:!1},night:{value:0},flare:{value:0},effects:{value:1},depth:{value:null},screen:{value:null},pixel:{value:o},lens:{value:a}},vertexShader:`
      varying vec2 st;
      void main(){
        st=uv;
        gl_Position=vec4(position.xy,0.,1.);
      }`,fragmentShader:`
      varying vec2 st;
      uniform sampler2D depth,screen;
      uniform vec2 pixel,lens,windowSize;
      uniform bool inPassage;
      uniform mat4 viewToBeam;
      uniform int effects;
      uniform vec3 solar,aperture;
      uniform float sunset,daylight,night,flare;
      float noise(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
      vec3 pos(vec2 uv){
        float z=.05/(1.-.99984375*texture2D(depth,uv).x);
        return vec3((2.*uv-1.)*lens,-1.)*z;
      }
      vec3 edge(vec3 p,vec2 delta){
        vec3 a=pos(st+delta)-p,b=p-pos(st-delta);
        return abs(a.z)<abs(b.z)?a:b;
      }
      vec3 phosphor(float signal,vec3 p){
        // Centre-weighted infrared gain. Keep nearby stone legible at
        // either solar exposure, with falloff towards the distant arch.
        vec2 lensUV=(st-.5)*2.;
        float edgeLoss=dot(lensUV,lensUV);
        float dist2=dot(p,p);
        float gain=mix(155.,74.,daylight)/(1.+.126*dist2+.009*dist2*dist2);
        // Only the full material shader adds a constant to the lamp term.
        float black=effects==0?0.:.0018;
        float v=max(.0001,signal-black)*gain;
        float value=pow(v/(.76+v),.77);
        value*=.974-.212*edgeLoss;
        float grain=noise(gl_FragCoord.xy+17.3*noise(gl_FragCoord.yx));
        value+=.121*(grain-.5)+.009*sin(gl_FragCoord.y*2.47);
        value=clamp(value,0.,1.);
        vec3 phosphorColor=vec3(.004,.041,.075)+vec3(.049,.789,.72)*value;
        return mix(phosphorColor,vec3(.95,1.,.955),smoothstep(.073,.296,signal));
      }
      // Clip the view ray to the lit air, stopping at the scene depth.
      // One analytic intersection, no ray marching or extra render pass.
      float shaft(vec3 p){
        vec3 a=viewToBeam[3].xyz, d=mat3(viewToBeam)*p;
        vec3 inv=1./mix(d,vec3(.00001),lessThan(abs(d),vec3(.00001)));
        vec3 near=(vec3(-.5*windowSize,0.)-a)*inv;
        vec3 far=(vec3(.5*windowSize,4.)-a)*inv;
        vec3 lo=min(near,far),hi=max(near,far);
        float enter=max(0.,max(lo.x,max(lo.y,lo.z)));
        float leave=min(1.,min(hi.x,min(hi.y,hi.z)));
        if(enter>=leave) return 0.;
        vec3 mid=a+d*(enter+leave)*.5;
        float width=abs(mid.x)/windowSize.x;
        float bars=smoothstep(.012,.037+.029*mid.z,abs(width-1./6.));
        float falloff=(1.-smoothstep(.35,.5,width))/(1.+mid.z*mid.z*.52);
        return length(p)*(leave-enter)*falloff*(.32+.68*bars);
      }
      void main(){
        vec3 p=pos(st);
        float jitter=noise(gl_FragCoord.xy),ao=0.;
        vec3 c=texture2D(screen,st).rgb;
        float theta=jitter*6.283;
        vec2 dir=vec2(cos(theta),sin(theta));
        if(effects>0&&p.z> -55.){
          vec3 n=normalize(cross(edge(p,vec2(pixel.x,0.)),edge(p,vec2(0.,pixel.y))));
          int count = effects==2?10:6;
          for(int i=0;i<10;i++){
            if(i>=count) break;
            float r=(float(i)+jitter+.6)/(float(count)+.6);
            vec2 d=dir*min(.105, .61*r*r/(-p.z))/lens;
            vec3 v=pos(st+floor(d/pixel+.5)*pixel)-p;
            float dist=length(v);
            ao+=max(0.,dot(n,v)/(dist+.001)-.084)*(1.-smoothstep(.05,1.47,dist));
            dir=mat2(-.73737,-.67549,.67549,-.73737)*dir;
          }
          c*=exp(-ao*4.6/float(count));
        }
        vec3 haze=vec3(0.);
        // The sky and ridges already carry a smooth lunar halo. Restrict
        // the sparse glow samples to nearby lamps to keep the skyline clean.
        if(effects>0&&aperture.z==0.&&dot(p,p)<2500.)for(int j=0;j<4;j++){
          vec3 s=texture2D(screen,st+dir*(float(j)+1.)*.0075/lens).rgb;
          haze+=min(vec3(4.),max(vec3(0.),s-vec3(.74)));
          dir=mat2(-.73737,-.67549,.67549,-.73737)*dir;
        }
        c+=haze*.016;
        if(solar.z>0.&&sunset>.01){
          vec2 offset=solar.xy-st;
          float d=length(offset*lens);
          if(d<.72){
            float light=0.;
            // Sample toward the bright end of the ray where the t² weight
            // is largest. Preserve the integral when using fewer samples.
            int taps=effects==2?10:(effects==1?6:3);
            for(int j=0;j<10;j++){
              if(j>=taps)break;
              float t=pow((float(j)+jitter)/float(taps),.33333);
              vec2 point=st+offset*t;
              float mask=step(.9995,texture2D(depth,point).x);
              light+=mask;
            }
            float k=light*(5.85/float(taps))*sunset*solar.z*(1.-smoothstep(.0,.72,d));
            c+=vec3(1.,.49,.115)*k*.045;
          }
        }
        // A small halo follows the real opening, even when the player
        // looks off-axis. The depth test hides it behind masonry.
        if(inPassage) c+=vec3(.64,.84,1.)*shaft(p)*(.014+.126*daylight);
        float radius=length(st-.5)*1.8;
        if(aperture.z>0. && -pos(aperture.xy).z>aperture.z-.42){
          vec2 offset=2.*(st-aperture.xy)*lens;
          radius=length(offset);
          vec2 d=max(abs(offset)*aperture.z-windowSize*vec2(.4,.33),vec2(0.));
          float halo=1./(1.+18.*dot(d,d));
          c+=vec3(.55,.8,1.)*halo*(.04+.19*daylight+.094*night);
          c+=night*vec3(.32,.66,.42)/(1.+3.35*dot(d,d));
        }
        float signal=dot(c,vec3(.4,.48,.12));
        c=mix(vec3(dot(c,vec3(.25,.66,.09))),c,.99);
        c+=vec3(.003,.005,.008);
        c*=1.06-.38*dot(st-.5,st-.5);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        if(night>0.) gl_FragColor.rgb=mix(gl_FragColor.rgb,phosphor(signal,p),night);
        if(flare>0.){
          float wash=flare*(.84+.51*(1.-smoothstep(.0,1.14,radius)));
          gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.986,1.,.98),min(1.,wash));
        }
        gl_FragColor.rgb+=.009*(jitter-.5);
      }`});return g.add(new Ke(new _i(2,2),M)),(b,x,T)=>{const E=b.msaa?4:0;r.samples!==E&&(r.dispose(),r.samples=E),M.uniforms.effects.value=b.effects,M.uniforms.depth.value=r.depthTexture,M.uniforms.screen.value=r.texture;const R=n.domElement.width,S=n.domElement.height;r.setSize(R,S),o.set(1/R,1/S),a.y=Math.tan(e.fov*Math.PI/360),a.x=a.y*e.aspect,e.updateMatrixWorld(),M.uniforms.night.value=x.night,M.uniforms.flare.value=x.flare,h.set(0,0,0);const y=e.position.y<0&&e.position.distanceToSquared(u)<15**2&&T.intersectsBox(_);if(M.uniforms.inPassage.value=y,y){p.multiplyMatrices(d,e.matrixWorld),h.copy(u).applyMatrix4(e.matrixWorldInverse);const z=-h.z;if(z>.05){h.applyMatrix4(e.projectionMatrix);const F=Math.abs(h.x)<=1&&Math.abs(h.y)<=1;h.set(.5+h.x*.5,.5+h.y*.5,F?z:0)}else h.set(0,0,0)}s.copy(Ec.value).transformDirection(e.matrixWorldInverse);const v=-s.z,C=.5+.5*s.x/(a.x*v),L=.5+.5*s.y/(a.y*v),I=En.clamp(Math.min(C,L,1-C,1-L)*12,0,1);s.set(C,L,v>0?I:0),n.setRenderTarget(r),n.render(t,e),n.setRenderTarget(null),n.render(g,m)}}function Wl(n){const t=Math.max(0,Math.min(1,n));return t*t*(3-2*t)}function s8({x:n,z:t,floor:e}){if(e>=0||n>Rn)return;const[i,r]=ti(n,t);if(O1(i,r)===Jo)return r-pn.z;if(up(n,t,0))return 1/0}function o8(){let n=!1,t=0,e=0;const i=.76;return{night:0,flare:0,update(r,s,o=!1){const a=s8(r),c=a!==void 0&&a>(n||o?6.45:8.05);o?(t=Number(c),e=0):c?(e=0,t=Math.min(1,t+s/.26)):a!==void 0&&(n||e>0)?(e=Math.min(i,e+s),t=Math.max(0,Math.min(1,(.43-e)/.28)),e===i&&(e=0)):(e=0,t=Math.max(0,t-s/.22)),n=c;const l=Wl(t),f=Wl(e/.25)*(1-Wl((e-.25)/(i-.25))),u=l!==this.night||f!==this.flare;return this.night=l,this.flare=f,u}}}const ur=[-1,1],Vi=3.76;function lu(n,t,e,i){qt("iron",n,e,t,.014,Vi-e,.014,6),qt("iron",n,e-.01,t,.097,.17,.06,12),qt("iron",n,e-.17,t,.34,.18,.093,18),qt("iron",n,e-.2,t,.35,.036,.35,18),qt("lit",n,e-.208,t,.31,.012,.31,18),qt("lit",n,e-.29,t,.054,.087,.084,12),Nn(n,e-.27,t,i)}function ed(){for(let n=0;n<7;n++){let t=-1.64;for(;t<1.64;){const e=n%2&&t===-1.64?.49:It(.8,1.25),i=t+e>1.26?1.64:t+e;qi("rock",(t+i)/2,.24+n*.48,-3.43+It(0,.003),i-t-.009,.472,It(.73,1.06),2,2),t=i}}}const p2=new Map;function a8(n,t=!1,e=!1){const[i,r]=ti(n.x,n.z);for(const[s,o]of p2){const a=s.opening,c=Math.max(0,Math.abs(i-a.x)-a.w/2),l=Math.min(1,Math.max(0,(1.53-Math.hypot(c,r-a.z))/1.01)),f=s===dr[3]?t?0:e?1:l:l,u=-s.side*(a.w+.087)*f*f*(3-2*f);o.position.set(u*Math.cos(Qn),0,-u*Math.sin(Qn))}}function nd(n,t,e,i){for(let r=0;r<=i;r++){const s=n+e*(r/i-.5),o=r===0||r===i?.067:.034;P("iron",s,1.32,t,o,2.56,o,.76,.41),P("iron",s,.291,t,.049,.415,.054,1.07)}for(const r of[.081,.526,1.031,1.52,2.012,2.548]){const s=r===.526?.139:r===.081||r===2.548?.086:.04;P("iron",n,r,t,e+.04,s,.065,.87,.34)}}function c8(n){const t=n.bars.x-n.x,e=n.opening.x-n.x;nd(t,0,n.bars.w,8);const i=vx(dr.indexOf(n),()=>{nd(e,-.101,n.opening.w,6),P("iron",e+n.side*.506,1.12,-.041,.12,.216,.058,1.07)});p2.set(n,i),P("iron",0,2.595,-.044,3.21,.075,.215,.69,.35),P("rock",0,.023,0,3.18,.046,.28,1.09,.28),P("stone",0,3.192,0,3.29,1.133,.396,2.82,.239),P("wood",0,2.651,0,3.22,.11,.457,1.48,.27),P("wood",0,3.212,.204,3.25,.033,.023,1.37,.41)}function l8(n){const t=dr.includes(n),e=n===zi?.073:n===Jo?.08:t?.16:n===Jr?.18:.27,i=t?-.56*n.side:0,r=n===Jr?ko.x:n.x+i,s=n===Jr?ko.z:n.z;Et(n===zi?"sandstone":t?"rock":"flag",Math.ceil(n.w/e),Math.ceil(n.d/e),(o,a)=>{const c=n.x+n.w*(o-.5),l=n.z+n.d*(.5-a),f=(c-r)**2+(l-s)**2;let u=.88;if(n===zi){const h=l-dr[0].front.z,d=(c-1.6)%3.6-1.8,p=Math.exp(-(d*d*.39+h*h*.267)),_=Math.sin((d+h*.43)*J/(.23+h*.022))**2,g=Math.exp(-((h-.88)**2)*62)+Math.exp(-((h-1.959)**2)*23);u=1.86+2.06*p+.743*Math.exp(-.41*(l-n.z)**2),u*=1-(.67*(1-_)+.42*g)*Math.exp(-.34*h)*Math.min(1,1.38*Math.abs(d+.967)),u*=.7+.3*Math.min(1,Math.min(a,1-a)*12),u*=1-.62*Math.exp(-((c-Oo.x)**2*.68+(l-Oo.z)**2*2.4))}if(t){const h=Math.min(o,a,1-o,1-a);u=(.48+4.5*Math.exp(-1.45*f))*Math.min(1,h*6.3)}return n===Jr&&(u+=3.6*Math.exp(-.77*f)*(1-Math.exp(-6.5*f))),[c,0,l,c,-l,0,1,0,u]},n===zi?"#ffdcac":t?"#e6d2bf":"#e5eaff")}function f8(n){at(n.front.x,0,n.front.z,0,()=>{c8(n),ed();for(const t of ur)at(-t*1.8,0,-1.8,-t*J/2,ed),P("rock",t*1.56,.083,-1.84,.106,.166,3.2,.69,.42);if(P("rock",0,.083,-3.34,3.2,.166,.12,.69,.42),P("brick",0,3.46,-1.8,3.37,.3,3.48,.47,.77),lu(-.7*n.side,-2.21,2.89,n.wada?2.7:1.87),!n.wada){const t=1.19*n.side;qt("iron",t,.02,-2.91,.116,.102,.188,14,1.22),qt("shade",t,.123,-2.91,.164,.005,.164,14)}})}function m2(n,t){at(n.x,0,n.z,t,()=>{for(const e of ur)P("door",.224*e,.48,-.204,.053,.96,.059,1.39,.21),P("door",.224*e,.219,.204,.053,.438,.059,1.39,.21),P("door",.224*e,.175,0,.039,.053,.42,1.21);for(const e of[.69,.85])P("door",0,e,-.203,.47,.112,.041,1.28,.16);P("door",0,.447,0,.52,.068,.48,1.62,.16),P("wood",0,.398,0,.48,.07,.416,1.23)})}function u8(){at(Oo.x,0,Oo.z,J,()=>{const{w:n,d:t}=Oo;P("door",0,.78,0,n,.091,t,1.31,.2),P("wood",0,.67,0,n-.17,.144,t-.14,.76,.24);for(const e of ur){for(const i of ur)P("door",e*(n/2-.17),.34,i*.39,.136,.68,.133,1.38,.28);P("door",e*(n/2-.17),.19,0,.083,.092,.8,1.13)}P("wood",-.91,.47,0,.6,.38,.87,1.13,.23);for(const e of[.38,.56])P("door",-.91,e,.453,.57,.151,.041,1.43,.2),P("gold",-.91,e,.501,.128,.032,.066);at(.16,.83,.054,.14,()=>{P("wood",0,.013,0,.53,.028,.354,.72);for(const e of ur)P("stone",e*.126,.043,0,.241,.034,.319,3.7)});for(let e=0;e<3;e++)at(-.65,.831+e*.011,-.037,-.37+e*.24,()=>P("stone",0,0,0,.34,.01,.29,2.5));qt("iron",.98,.83,-.13,.17,.062,.13,16,1.41),qt("gold",.98,.89,-.13,.039,.44,.021),qt("lit",.98,1.23,-.13,.112,.11,.08,14),qt("iron",.98,1.28,-.13,.24,.19,.076,18,1.42),qt("gold",.98,1.28,-.13,.247,.019,.239,18),Nn(.98,1.18,-.13,1.44)}),m2(hp,.26)}function h8(){for(const{x:n,z:t,w:e,d:i}of Gc){P("brick",n,Vi/2,t,e,Vi,i,1.53,.23,1.71),P("rock",n,.116,t,e+.051,.232,i+.051,.89,.22),P("door",n,3.48,zi.z,.29,.54,zi.d,.54,.51);for(const r of[-45.9,-40.5])P("door",n,3.1,r,.34,.25,.89,.52,.31),P("iron",n,3.26,r,.365,.59,.091,.58);n>2&&n<19&&P("blocks",n,1.59,-40.18,.38,3.18,.28,.73,.46)}for(const n of dr)f8(n);for(let n=0;n<8;n++)P("wood",zi.x,3.64,-40.56-n*.74,zi.w,.189,.13,.42,.73);for(const n of dr)Nn(n.x,2.86,n.front.z+.875,2.74,!1),Nn(n.x+.48,2.237,n.front.z-.93,2.53,!1);for(const n of[3.4,10.6,17.8])lu(n,zi.z,3.19,4.64);for(const n of[3.83,12.4,16])at(n,0,-40.66,J,()=>Yi(0,1.93,0,.96,1.69,!0));u8()}function d8(){at(19.6,0,zi.z,-J/2,()=>Je(1.1,1.97,.94,Vi,.34,"wall",.85,.17,"blocks"));for(const n of[-44.42,-41.98])P("blocks",19.6,1,n,.49,2,.26,.8,.34);at(Jr.x,0,Jr.z,-J/2,()=>{for(const n of[-2.92,-1.14,1.14,2.92])P("door",n,3.54,0,.23,.42,Jr.w,.61,.6),P("blocks",n,1.7,-3.05,.39,3.4,.38,.78,.36),P("rock",n,3.21,-3,.48,.22,.48,.65);for(const n of[-2,2])Yi(n,1.98,-2.86,.81,1.25,!0)}),lu(ko.x,ko.z,2.84,4.8),m2(ko,-1.91)}function p8(){const{x:n,z:t,w:e,sill:i,top:r}=pn,{d:s}=Er,o=(i+r)/2;P("wall",Er.x,i/2,t,Er.w,i,s,.86,.17),P("wall",Er.x,(r+Vi)/2,t,Er.w,Vi-r,s,.86,.22);for(const a of ur){const c=Er.x+a*Er.w/2,l=n+a*e/2;P("wall",(l+c)/2,o,t,Math.abs(c-l),r-i,s,.86,.12),P("rock",l+a*.049,o,t+s/2,.098,r-i,.09,1.16)}P("rock",n,i-.047,t+.077,e+.29,.094,.38,1.34,.09),P("rock",n,r+.047,t+.08,e+.22,.106,.27,1.04,.09),qi("skylight",n,o,t-.119,e,r-i);for(const a of ur)qt("iron",n+a*e/6,i,t+.048,.02,r-i,.02,8,.42,!1)}function m8(){for(const t of[mi-1.17,-37.55,-40.18,-44.9])at(Ln,0,t,0,()=>Je(.66,1.94,.43,3.76,.19,"wall",.53,.083,"blocks"));const n=Jo.z-Jo.d/2;at(Ln,0,(mi+n)/2,0,()=>Je(Me+.005,2.03,.51,Vi,mi-n,"brick",.42,0)),P("rock",Ln,.001,mi,2*Me,.024,.16,.45,.25),at(Ln,0,mi,0,()=>Je(Me,1.745,.473,Vi,.16,"blocks",.34,.061,"brick")),p8(),at(ne.x,0,ne.z,-J/2,()=>{P("wall",0,3.12,0,ne.d,1.28,.32,.85,.45),P("blocks",0,2.59,0,ne.d+.5,.295,.5,.91,.35);for(const t of ur)P("blocks",t*(ne.d/2+.12),1.23,0,.26,2.46,.48,.93,.39);P("rock",0,.017,0,ne.d,.034,.38,.93,.47)})}function g8(){at(ne.x,Js,ne.z,-J/2,()=>{const n=ne.d,t=2.46,e=1.49,i=1.79,r=.68;P("door",0,e/2,0,n,e,.142,.89,.24),P("door",0,(t+i)/2,0,n,t-i,.142,.89,.24);for(const s of ur)P("door",s*(n+r)/4,(e+i)/2,0,(n-r)/2,i-e,.142,.89,.23),P("iron",s*(r/2+.037),1.64,0,.074,.32,.189,1.04),P("iron",s*(n/2-.057),t/2,0,.109,t,.176,1.48,.32);for(const s of[e-.042,i+.042])P("iron",0,s,0,r+.158,.084,.187,1.04,.25);for(const s of[.14,.85,2.21]){P("iron",0,s,0,n,.132,.183,1.27,.36);for(const o of[-.78,-.41,0,.41,.78])P("iron",o,s,0,.044,.044,.209,2.43)}for(const s of ur){for(const o of[1.005,1.28])P("iron",-.665,o,s*.106,.057,.053,.107,1.67);qt("iron",-.665,1.005,s*.155,.028,.278,.028,8,2.4)}})}function _8(){at(0,Js,0,0,()=>{for(const n of dp)l8(n),n!==Jo&&!dr.includes(n)&&P("brick",n.x,Vi+.11,n.z,n.w,.22,n.d,.62,.75);for(const n of k1){const{x:t,z:e,w:i,d:r}=n;n!==Er&&P("wall",t,Vi/2,e,i,Vi,r,.86,.51),P("blocks",t,.131,e,i+.103,.26,r+.103,.73,.57)}m8(),h8(),d8()})}const Hs=[-1,1],ni=3.36,id=.84;function x8(){at(Vt,De,ce.z,0,()=>{const{half:n,height:t}=ce,e=1.394,i=N1.span/2-e;for(const o of Hs){P("rubble",o*(e+i/2),Ce/2,.17,i,Ce,.34,1.28,.35),P("wood",o*(e-.035),1.51,.057,.118,3.02,.24,id),P("wood",o*(n+.043),t/2,.034,.106,t+.084,.208,id);const a=o*(e+n)/2;P("door",a,t/2,0,e-n,t,.084,1.31,.28);for(const c of Hs){for(const l of[.096,.58,1.42])P("wood",a,l,c*.071,e-n,.058,.049,.78);P("wood",a,t/2,c*.066,.034,t,.044,.98)}P("rubble",o*(Vn+e)/2,ni/2,-.105,Vn-e+.04,ni,.21,1.05,.33)}xi("blocks",0,.015,.184,2*e,.076,.53,1.45),P("wood",0,t+.039,0,2*e,.121,.22,1.04);const r=t+.085,s=3.132;Et("transom",8,3,(o,a)=>[e*(2*o-1),r+(s-r)*a,0,o,a,0,0,1]);for(const o of[-n,0,n])P("wood",o,(r+s)/2,0,.071,s-r,.139,.74);P("wood",0,r+.514,0,2*e,.061,.131,.74),P("wood",0,s,0,2*e,.087,.205,.84),P("rubble",0,(Ce+s)/2,.165,2*e,Ce-s,.34,.84,.38),Je(e,2.53,.607,Ce,.15,"brick",1.02,.068,"brick",!0,1.55),Nn(0,1.76,-.96,2.57,!1);for(const o of Hs)Nn(o*.58,r+.25,.32,.063,!1)})}function v8(n){const{half:t,height:e}=ce;at(Vt+n*t/2,De,ce.z,0,()=>{P("door",0,e/2,0,t-.004,e,.097,4.74,.181);for(const i of Hs){for(const s of Hs)P("wood",s*(t/2-.037),e/2,i*.062,.071,e,.071,.69,.29),P("wood",s*(t/2-.082),e/2,i*.054,.018,e,.029,1.74),P("wood",s*.037,e/2,i*.054,.014,e,.031,1.82);P("wood",0,e/2,i*.061,.059,e,.06,.72,.26);for(const[s,o]of[[.092,.17],[.54,.081],[1.398,.063],[e-.049,.088]])P("wood",0,s,i*.069,t-.055,o,.06,.83,.21),s<e-.1&&P("wood",0,s+o/2,i*.06,t-.1,.017,.033,1.49);const r=-n*(t/2-.065);P("iron",r,1.085,i*.109,.068,.223,.024,1.42);for(const s of[1.012,1.158])P("gold",r,s,i*.131,.023,.032,.072,1.83);qt("gold",r,1.012,i*.162,.014,.146,.014,10,1.81)}for(const i of[.21,1.22,1.91])qt("iron",n*t/2,i,0,.024,.117,.024,8)})}function Qf(n,t,e,i,r=!0){Et(r?"opal":"clay",12,8,(s,o)=>{const a=s*ge,c=(o-.5)*J,l=X(a)*j(c),f=X(c),u=j(a)*j(c);return[n+i*l,t+i*f,e+i*u,s,o,l,f,u]},r?1:1.43)}function fu(n){P("iron",0,0,.026,.108,.34,.059,1.18);for(const t of Hs)at(t*.045,t*.079,.04,t*.61,()=>{Et("iron",12,6,(e,i)=>{const r=(e*1.21-.595)*J,s=i*ge,o=.109+.014*j(s);return[.014*X(s),-.01-o*j(r),.096+o*X(r),e,i,X(s),-j(r)*j(s),X(r)*j(s)]}),qt("iron",0,0,.2,.036,.069,.08,10,1.21),qt("gold",0,.061,.2,.073,.011,.073,12,.76),Qf(0,.14,.2,.098,n>0)});n&&Nn(0,.136,.209,n)}function M8(){Et("shade",32,8,(n,t)=>{const e=n*ge,i=t*.246,r=.053*(1-t*t)+.005*j(e*12)*X(t*J);return[i*X(e),i*j(e),.019+r,i*X(e),i*j(e),t*X(e)*.5,t*j(e)*.5,1,1+.34*j(e*12)]},.72);for(const n of[.182,.222,.249])Et("gold",32,6,(t,e)=>{const i=t*ge,r=e*ge,s=n+.009*j(r);return[s*X(i),s*j(i),.075-.053*(n/.25)**2+.009*X(r),t,e,j(r)*X(i),j(r)*j(i),X(r)]},.21)}function y8(){const n=ni-.727;qt("iron",0,n,0,.024,ni-n,.024,10);for(const t of[n-.127,n+.036])qt("shade",0,t,0,.359,.054,.359,24,.38,!1),qt("gold",0,t+.031,0,.361,.009,.36,20,.75,!1);qt("iron",0,n-.247,0,.048,.36,.11,10,1.3),Qf(0,n-.269,0,.115);for(let t=0;t<16;t++){const e=ge*t/16;qt("shade",.352*X(e),n-.186,.352*j(e),.014,.325,.016,6,.29,!1)}for(let t=0;t<8;t++)at(0,0,0,ge*t/8,()=>{P("iron",0,n-.097,.197,.024,.041,.454),qt("iron",0,n-.1,.421,.028,.061,.083,8),Qf(0,n+.05,.421,.078),t%2||Et("iron",6,1,(e,i)=>{const r=e*ge;return[.012*X(r),n+.073+.377*i,.353-.32*i+.012*j(r),e,i,X(r),j(r)*.7,j(r)]})});Nn(0,n-.029,0,3.12,!1),Nn(0,1.19,0,1.98,!1)}function b8(){const{pier:n,thickness:t,wall:e,rise:i,tread:r}=Lr,s=on[0],o=on.at(-1),a=s-o,c=(s+o)/2,l=n+t/2,f=ce.z-Oi;Kn("flag",Vt,.002,(ce.z+Oi)/2,Vn*2,f,2.41,.17,.026),P("brick",Vt,ni+.09,(ce.z+Oi)/2,2*e+.24,.18,f,.92,.44);for(const u of Hs){at(Vt,0,c,0,()=>{const h=e-Fo;P("rubble",u*(e+.134),ni/2,0,.268,ni,a+t,1.52,.24,1.48),P("rubble",u*(e-h/2+.008),(i-.085)/2,0,h-.016,i-.085,a-t,1.3,.32,1.42),P("blocks",u*(e-h/2),i-.042,0,h+.041,.086,a-t,1.67,.32),Kn("sandstone",u*(e-h/2),i+.004,0,h,a-t,1.09,.18)});for(const[h,d]of[[s,ce.z],[o,Oi+(u>0?.28:0)]])P("rubble",Vt+u*(e+l)/2,ni/2,h,e-l,ni,t,1.2,.32,1.45),P("rubble",Vt+u*(Vn+.123),ni/2,(h+d)/2,.246,ni,Math.abs(d-h),1.16,.29,1.38);for(const[h,d]of on.entries())at(Vt+u*n,0,d,-u*J/2,()=>{j1("rubble",0,0,t,ni,t,1.88,1.42),P("rock",0,.131,0,t+.092,.262,t+.084,1.2,.24),xi("blocks",0,.336,0,t+.064,.145,t+.068,1.3),(h===1||h===2)&&at(0,1.803,t/2+.015,0,M8)});for(const[h,d]of Ha.entries()){const p=(on[h]-on[h+1]-t)/2;at(Vt+u*n,0,d,-u*J/2,()=>Je(p,2.104,1.02,ni,t,"rubble",1.89,.136,"brick",!0,1.71)),at(Vt+u*(Fo-r/2),0,d,-u*J/2,()=>ps(0,i/2,0,1.12,r,i/2+.02,1.67)),h!==1?at(Vt+u*(e-.006),2.252,d,-u*J/2,()=>fu(2.86)):Nn(Vt+u*(e-.69),2.28,d,1.13,!1)}}at(Vt,0,o,0,()=>Je(Fo,1.954,1.194,ni,t,"rubble",1.77,.145,"brick",!0,1.72)),at(Vt,0,c,0,y8)}function S8(){P("rock",0,1,.014,2*.465,1.92,.022,.106,.23);for(const[e,i,r,s]of[["rock",.465,.033,.106],["stone",.465+.012,.055,4.6]])Et(e,20,1,(o,a)=>{const c=J*(o-.5),l=i*(e==="rock"?a:.931+.104*a);return[l*X(c),1.934+l*j(c),r,o,a,0,0,1]},s);for(const e of[-1,1]){P("stone",e*.465,1.934/2,.059,.063,1.934+.028,.067,4.41,.32),P("stone",e*.215,.362,.038,.415,.635,.034,2.26,.26);for(const i of[1.012,1.39])P("stone",e*.226,i,.053,.427,.018,.026,2.7);for(const i of[.141,.601])P("stone",e*.226,i,.067,.34,.028,.02,2.86)}P("stone",0,.975,.06,.055,1.934,.048,4.56,.212);for(const e of[.066,.693,1.68,1.934])P("stone",0,e,.06,2*.465,.061,.062,3.91,.26);P("rock",0,.025,.067,1.09,.053,.151,2.48)}function w8(){P("shade",0,.788,.024,1.046,1.576,.045);for(let n=0;n<6;n++){const t=(n-2.5)*.159;P("stone",t,.753,.063,.154,1.466,.059,3.7+.81*j(n*2),.32);for(const e of[.194,1.195])Et("iron",10,2,(i,r)=>{const s=ge*i,o=.033*r;return[t+o*X(s),e+o*j(s),.111-r*r*.018,i,r,0,0,1]},.36)}for(const n of[-1,1])P("rock",n*.512,.757,.056,.067,1.515,.117,3.82);P("door",0,1.593,.057,1.164,.152,.134,1.61),P("rock",0,1.514,.095,1.064,.045,.063,3.57)}function E8(){P("shade",0,1.221,.014,.571,1.452,.027,.38);for(const n of[-1,1])P("rock",n*.304,1.24,.038,.082,1.611,.076,2.97);for(const n of[.489,1.986])P("stone",0,n,.053,.713,.08,.113,3.54);for(let n=-1;n<=1;n++)P("iron",n*.151,1.221,.041,.024,1.427,.027,.83);for(let n=0;n<5;n++)P("iron",0,.61+n*.31,.049,.567,.022,.024,.83)}function T8(n,t,e){const i=e-t,r=Math.round(i/.196),s=n*(Me-.084);for(const o of[.09,.709,1.481,2.23])P("wood",s+n*.033,o,(t+e)/2,.069,.067,i+.055,.52,.39);for(let o=0;o<=r;o++){const a=t+i*o/r,c=o%8===0?.048:.026;P("stone",s,1.155,a,c,2.18,c,3.36,.49)}}function A8(){const[n,t]=nr,e=Rn-n;at(n,0,t,0,()=>{Kn("flag",0,.002,0,2*Me,2*Me,.39,.227),P("rubble",-Me-.12,1.26,0,.24,2.58,2*Me,1.81,.25),P("rubble",0,1.26,-Me-.12,2*Me,2.58,.24,.87,.22),P("brick",0,2.537,0,2*Me,.153,2*Me,.29,.27),at(-Me,0,0,J/2,S8),at(-Me,0,1.384,J/2,w8);for(const i of[e-1.19,e-3.252])at(i,0,Me,J,E8);for(const i of[e-1.81,e-4.211])at(i,0,-Me,0,()=>{P("door",0,1.076,.011,.765,2.152,.018,.64,.37);for(const r of[-1,1])P("rock",r*.414,1.077,.041,.103,2.156,.081,1.763,.26);P("rock",0,2.147,.04,.927,.113,.086,1.747)});for(const i of[-1,1])P("rock",(e+Me)/2,.093,i*(Me-.029),e-Me,.186,.059,.65,.31),T8(i,2.102,Gs[1]-t-.143)})}const si=[-1,1],$n=3.36;function t1(n,t,e,i,r=.86){Kn("flag",n,.002,t,e,i,r,.21,.022)}function ir(n,t,e,i,r=$n,s=.86){P("rubble",n,r/2,t,e,r,i,s,.38),P("blocks",n,.122,t,e+.054,.244,i+.054,s*.73,.46),P("rock",n,.269,t,e+.07,.05,i+.07,s*.86,.53)}function R8(){const n=Fi-an,t=an+n/2;t1(t,ue,n,2*Ni,2.38),P("brick",t,$n+.098,ue,n,.196,2*Ni,.77,.48);const e=Fi-Vt-Vn;for(const a of si)ir(Fi-e/2,ue+a*(Ni+.14),e,.28);ir(Fi+.15,ue,.3,Ni*2+.51);for(let a=0;a<3;a++){const c=Vt+Vn+a*2.53;at(c,0,ue,J/2,()=>Je(Ni,1.94,.912,$n,.297,"wall",1.02,.137,"blocks"))}for(const a of[Vt+Vn+1.48,Fi-1.5])at(a,1.85,Oi-.29,J,()=>Yi(0,0,0,.77,1.7,!0));const i=We.x-We.half,r=We.x+We.half,s=dn.x-dn.half,o=(r+s)/2;ir((an+i)/2,nn-.16,i-an+.02,.32),ir((Vt+Vn+dn.x+dn.half)/2,nn-.16,Vt+Vn-dn.x-dn.half,.32),P("door",o,$n/2,nn-.033,s-r+.02,$n,.291,1.39,.25);for(const a of[.185,2.97])P("wood",o,a,nn-.033,.35,.157,.354,1.42);for(const a of[i+.06,r-.03]){for(const c of[.08,1.46])P("wood",a,.51-c*.293,nn-c,.089,1.02+c*.586,.091,1.47);for(const c of[.56,.94])P("door",a,c,nn-.96,.103,.085,1.91,1.52,.29)}at(We.x,0,nn,0,()=>e1(0,.94,-1.72,1.52,2.08))}function e1(n,t,e,i,r){qt("iron",n,t+.126,e,.013,i,.013,8),qt("iron",n,t+.093,e,.103,.091,.049,10),qt("opal",n,t-.095,e,.108,.19,.076,10),qt("gold",n,t-.13,e,.078,.036,.126,10);for(const s of si)qt("iron",n+s*.113,t-.116,e,.012,.221,.009,6);Nn(n,t,e,r)}function uu(n,t,e,i=3.19){const r=Math.ceil(2*n/.108),s=2*n/r,o=(a,c,l,f,u)=>Et(a,1,Math.ceil(t/.31),(h,d)=>{const p=c-l*h;return[p,i+f-d*e,-d*t,p*.74,d*t,0,-1,e/t]},u);o("shade",n,2*n,.012,.19);for(let a=0;a<r;a++)o("door",n-a*s,s-.008,0,1.41+.37*j(a*4))}function n1(n,t,e=!1){const i=t*.31,r=t*Aa;P("blocks",0,-.097,.055,2*n+.012,.206,.11,.89,.26);for(let s=0;s<t;s++){const o=-(s+1)*Aa,a=-(s+.5)*.31,c=e?Math.max(.01,1-s/21):1;ps(0,o,a,2*n+.015,.31,.222,1.48*c,!0)}for(const s of si)for(let o=0;o<2;o++){const a=o?.199:$n+.21;Et(o?"blocks":"rubble",t,16,(c,l)=>{const f=s===1?1-c:c,u=-r*f+(o?-.005:-.2)+a*l;return[s*(n-o*.04),u,-i*f,f*i*1.42,(u-1.6)*1.42,-s,0,0,e?Math.max(.01,1.47-f*2.1):1.62]})}if(!e){uu(n,i,r);for(const s of si){const o=s<0?4:t-3;at(s*(n-.013),2.12-o*Aa,-o*.31,-s*J/2,()=>fu(s<0?1.87:0))}at(n-.009,0,-1.58,-J/2,()=>{P("wall",0,1.01-.625,.013,2*.234,1.25,.02,.34,.2),Et("wall",14,2,(a,c)=>{const l=(a-.5)*J;return[.234*X(l),1.01+c*.32*j(l),.021,a,c,0,0,1]},.3),at(0,0,.018,0,()=>Je(.234,1.01,.32,1.01+.375,.043,"rubble",1.04,.053,"brick"));for(const a of si)P("brick",a*(.234+.028),1.01-.625,.033,.056,1.25,.075,1.31,.25);P("rock",0,1.01-1.26,.046,.621,.055,.13,1.34)});return}Et("brick",16,t,(s,o)=>{const a=J*(s-.5);return[-n*X(a),2.32+.681*j(a)-r*o,-i*o,s*n*3.14,o*i,X(a),-j(a),.48,e?Math.max(.01,.79-o):.72]})}function C8(){at(We.x,0,nn,0,()=>{Je(We.half,2.32,.681,$n,.095,"rubble",.39,.079,"brick"),n1(We.half,25,!0)});const n=We.end-1.41;Kn("flag",We.x,-4.35,n+.705,2*We.half,1.41,.024,.37),P("shade",We.x,-4.35+1.5,n,We.half*2+.4,3.56,.21,.014);for(const t of si)P("wall",We.x+t*(We.half+.09),-4.35+1.5,n+.697,.18,3.51,1.536,.01);P("shade",We.x,-4.35+2.95,n+.69,We.half*2+.13,.31,1.48,.01),at(dn.x,0,nn,0,()=>{const{half:t,steps:e,rise:i,tread:r}=dn,s=nn-dn.end,o=e*i,a=e*r;for(let l=0;l<e;l++){const f=(l+1)*i,u=-(l+.5)*r;ps(0,f,u,t*2,r,f,1.9)}const c=5.04;Kn("flag",0,o,-(s+a)/2,2*t,s-a,1.14,.22,.022);for(const l of si){const f=l>0?.32:0;P("rubble",l*(t+.07),$n/2,-(c+f)/2,.144,$n,c-f,1.63,.223,1.46),P("wall",l*(t+.07),$n/2,-(s+c)/2,.144,$n,s-c,.12,.38)}uu(t,s,0,$n-.07);for(const l of[0,2.7,c])P("wood",0,$n-.12,-l,2*t,.174,.147,1.14);e1(-.063,2.721,-1.26,.54,2.95),e1(-.253,2.58,-4.158,.61,1.79),at(t-.031,1.925,-2.584,-J/2,()=>{P("shade",0,0,0,.911,1.62,.032);for(let l=-9;l<=9;l++)P("door",0,l*.08,.033,.87,.051,.059,1.38,.274);for(const l of si)P("wood",l*.482,0,.041,.072,1.774,.107)}),at(0,o,-c,0,()=>{for(const f of si)P("rubble",f*(.525+t)/2,1.4,0,t-.525,2.8,.297,1.53,.24);Je(.525,1.68,.56,2.8,.292,"rubble",1.59,.122,"brick")}),P("shade",0,1.64,-s,2*t+.07,3.53,.19,.03)})}function P8(){at(Ur,-2.088,ue,0,()=>{const n=kc-oa;t1(0,0,n,rn*2),ir(0,-rn-.12,n,.24),at(n/2,0,0,J/2,()=>uu(rn,n,0)),at(0,0,rn+.109,J,()=>Je(.69,1.72,.561,3.22,.236,"wall",1,.101,"blocks"));for(const i of si)ir(i*(n/2+.69)/2,rn+.11,n/2-.69,.229,3.22);at(-.26,2.062,-rn+.012,0,()=>fu(1.46));const{half:t,depth:e}=zo;at(0,0,rn+e/2,0,()=>{t1(0,0,t*2,e);for(const i of si)ir(i*(t+.12),0,.24,e+.23,2.92),ir(i*(t+n/2)/2,-e/2+.126,t-n/2,.228,2.92);ir(0,e/2+.113,2*t,.23,2.92),P("brick",0,2.982,.006,2*t,.15,e-.012,.78,.442);for(const i of[-.946,0,.946])P("door",0,2.797,i,t*2,.18,.19,.69,.4);at(.823,1.87,e/2-.325,J,()=>Yi(0,0,0,.83,2.35,!0))})})}function D8(){at(an,0,ue,J/2,()=>{for(const n of si)ir(n*(Ni+rn)/2,0,Ni-rn+.02,.36,$n);Je(rn,2.12,.94,$n,.36,"rubble",1.63,.119,"brick"),n1(rn,12)}),P8(),at(oa,-2.088,ue,J/2,()=>n1(rn,13)),at(Rn,-4.35,ue,J/2,()=>{Je(Me,1.73,.532,3.26,.32,"blocks",.6,.101,"brick");for(const n of si)P("wall",n*(rn+Me)/2,1.54,0,rn-Me+.02,3.2,.314,.65,.37)})}function L8(){const[n,t]=nr,e=Me,i=Rn-n;rd([{x:Rn,z:t,rx:0,rz:-1},{x:n+e,z:t,rx:0,rz:-1}],0),A8(),at(Gs[0],0,Gs[1],J,U8);const r=Va.map(([s,o],a)=>{const c=Bc*a/(Va.length-1);return{x:s,z:o,rx:-j(c),rz:-X(c)}});rd([{x:n,z:t+e,rx:-1,rz:0},...r],i+e)}function U8(){Je(Me,1.745,.473,2.6,.131,"blocks",.234,.049,"brick")}function rd(n,t){for(let e=1;e<n.length;e++){const i=n[e-1],r=n[e],s=t===0,o=s||e===1,a=Math.hypot(r.x-i.x,r.z-i.z),c=Math.ceil(a/.32),l=(u,h,d)=>[(i.x+h*i.rx)*(1-u)+(r.x+h*r.rx)*u,d,(i.z+h*i.rz)*(1-u)+(r.z+h*r.rz)*u],f=u=>{const h=t+a*u;return .92+.8*Math.exp(-h*.63)+.85*Math.exp((h-14.58)*.63)};Et("flag",6,c,(u,h)=>{const d=(u-.5)*Me*2;return[...l(h,d,.002),d,t+a*h,0,1,0,(o?.377:1.06)*f(h)*(1-Math.abs(d)*.83)]},"#9fccef");for(const u of si)Et(o?s&&u===-1?"stone":"rubble":"wall",c,9,(h,d)=>{const p=u===1?1-h:h;return[...l(p,u*Me,2.541*d),t+a*p,2.541*d,-u*r.rx,0,-u*r.rz,o?(s?u===-1?4.42:.846:.38)*(1.27-.53*d):f(p)*(.46+.54*(1-d))]},o?1:"#93b9df");o?Et("brick",6,c,(u,h)=>[...l(h,(1-2*u)*Me,2.46),1.32*u,h*a,0,-1,0,.258]):Et("brick",14,c,(u,h)=>{const d=(u-.5)*J;return[...l(h,-X(d)*Me,1.79+.528*j(d)),2.38*u,t+a*h,X(d)*r.rx,-j(d),X(d)*r.rz,.42*f(h)]},"#afbacc"),t+=a}}function I8(){at(0,De,0,0,()=>{b8(),R8(),D8(),C8(),at(0,-4.35,0,0,L8)})}function N8(n,t){const e={light:{pixels:n?96e3:t?205e3:3e5,maxRatio:1,detail:2,msaa:!1,effects:0},auto:{pixels:n?36e4:t?79e4:144e4,maxRatio:1.25,detail:1,msaa:!1,effects:1},high:{pixels:n?169e4:t?162e4:266e4,maxRatio:n?1.2:1.75,detail:0,msaa:!n,effects:2}};return i=>e[i]??e.auto}const Tc=new wt(2.81,3.34,3.56),Ac=new wt(4.92,8.28,10.56),Vo=(n,t,e)=>n+(t-n)*e,is=(n,t,e)=>[Vo(n[0],t[0],e),Vo(n[1],t[1],e)],{startLeft:i1,startRight:r1,bend:sd,archLeft:tc,archRight:ec,rearLeft:Xl,frontLeft:od,frontRight:ad}=cs,cd=De+2.82,hu=1.61,g2=1.22;function Rc([n,t],[e,i],r){const s=Math.hypot(e-n,i-t);at((n+e)/2,0,(t+i)/2,Math.atan2(t-i,e-n),()=>r(s))}function F8(n,t){P("shade",0,1.43,-.27,n+.12,2.9,.035),P("door",0,t+1.84/2,-.189,n,1.84,.083,4.6,.28);for(const i of[-1,1]){P("wood",i*(n/2-.035),t+1.84/2,-.115,.082,1.84,.118,6.4);for(const r of[.43,1.31])P("wood",i*n*.239,t+r,-.127,n*.38,.707,.052,5.06),P("door",i*n*.239,t+r,-.093,n*.31,.623,.05,2.8);P("gold",i*.09,t+.92,-.041,.047,.156,.073,3)}for(let i=-2;i<=2;i++)P("iron",i*n*.16,t+2.064,-.168,.029,.51,.043,3.4);P("wood",0,t+1.84/2,-.077,.066,1.84,.094,5.66),P("door",0,t+1.84,-.121,n,.125,.124,6.57),xi("rock",0,t-.05,-.09,n,.135,.37,3.85)}function ld(n,t){for(let s=0;s<10;s++){const o=t+.194*(s+1),a=-(s+.5)*.274;ps(0,o,a,n+.035,.274,.26,1.4-s*.116)}for(const s of[-1,1])P("rubble",s*(n/2+.104),1.91,-1.52,.21,3.94,2.74,.88,.46);P("rubble",0,2.05,-2.77,n+.13,4.36,.16,.69,.36),P("brick",0,3.69,-1.51,n+.16,.18,2.74,1.1)}function ql(n,t,e,i,r){Rc(n,t,s=>{const o=(i-.5)*s,a=V1(ji(...is(n,t,i))[1]),c=e/2;for(const l of[-1,1]){const f=s/2-c-l*o,u=l*(s-f)/2;P("rubble",u,1.635,-.117,f,3.33,.234,Tc,.31),P("rock",u,.862,-.025,f,.034,.087,1.98)}at(o,0,-.115,0,()=>Je(c,a+1.87,.55,3.3,.23,"rubble",Tc,.142,"brick",!1,1.48)),at(o,0,0,0,()=>r(e,a))})}function z8(){ql(...Ra[0],F8),ql(...Ra[1],ld),ql(...Ra[2],ld),Rc(i1,r1,()=>{const n=ji(...i1)[1]-cs.archDepth;P("wood",0,cd+.11,-n/2,5.2,.205,n+.2,3.1);for(let t=-10;t<=14;t++){const e=t*.177;P("door",e,cd+.034,-n/2,.174,.068,n+.11,new wt(4.4,6.1,7.9).multiplyScalar(1+.045*(t%3)),.6,.74)}}),Rc(tc,ec,n=>{at(0,0,.067,0,()=>Je(n/2,hu,g2,3.44,.134,"brick",Ac,.204,"brick",!1,1.96));for(const t of[-1,1])P("rubble",t*(n/2+.076),.81,0,.15,1.67,.29,Tc,.27),P("brick",t*(n/2+.076),2.44,0,.15,1.69,.29,Ac,.34,1.96)})}function nc(n,t,e,i){Et("pave",18,14,(r,s)=>{const[o,a]=is(is(n,t,r),is(e,i,r),s),c=V1(ji(o,a)[1]),l=1-.51*(2*r-1)**4,f=.64+1.53*Ve((o-be.back+2)/4);return[o,c,a,o*1.77,-a*1.77,0,1,0,l*f]},new wt(6.13,5.52,5.28))}function fd(n,t,e,i,r,s){const o=Ko[0];Et("brick",20,18,(a,c)=>{const l=1-c,f=is(n,e,l),u=is(t,i,l),h=J*(a-.5),[d,p]=is(f,u,.5+.5*X(h)),_=Vo(r,s,l),g=(d+Dr)/(o.width/2),m=De+o.spring+o.rise*Math.sqrt(ls(0,1-g*g));let M=Vo(hu,De+1.56,_)+Vo(g2,1.35,_)*j(h);Math.abs(g)<1.01&&(M=ls(M,m+.038));const b=u[0]-f[0],x=u[1]-f[1],T=-X(h)/Math.hypot(b,x);return[d,M,p,a*9.7,_*10.75,T*b,-j(h),T*x,.85+_*.17]},Ac),nc(n,t,e,i)}function O8(){const n=is(r1,ec,.58);nc(i1,r1,sd,n),nc(sd,n,tc,ec),z8();const t=[-Dr-Ko[0].width/2-.32,be.south];Rc(tc,Xl,e=>{Et("rubble",6,5,(i,r)=>{const s=r*Vo(hu,De+1.56,i*.36);return[e*(i-.5),s,0,i*e,s,0,0,1,.76+.46*i]},Tc),qi("brick",0,2.48,-.021,e+.01,1.82,Ac,7,4)}),fd(tc,ec,Xl,t,0,.36),fd(Xl,t,od,ad,.36,1),nc(od,ad,[-Se-.006,be.north],[-Se-.006,be.south]);for(const e of[-1,1]){const i=e===1?be.south:be.north,r=e===1?be.returnX:be.back,s=(be.front+r)/2,o=be.front-r,a=i-e*.014,c=De-.008;P("rubble",-Se,c/2,a+e*fn.pier/2,fn.depth,c,fn.pier,1.88),P("blocks",s,c/2,a+e*.18,o,c,.36,1.69,.45),ps(-Dr,.194,i-e*.126,Ko[0].width-.09,.271,.202,2.43,e>0)}qt("iron",-13.19,2.567,be.center,.014,.84,.014,6),Yi(-13.19,2.288,be.center,.84,2.29)}const ts=An.apothem,Cc=Math.tan(J/8),Kr=ts*Cc,Yn=3.06,zs=4.95,ea=5.48,na=[-1,1],k8=new wt(6.9,7.74,8.36),Go=new wt(2.73,4.94,7.35),ic=new wt(11.6,23.5,37.5),Lo=new wt(13.7,21.1,25.36),B8=[new wt(2.96,9,12.9),new wt(5.78,19.5,30.2),new wt(8.29,28.4,43.5)];function H8(){const t=Yn-.22,e=1.93,i=e/4;qi("rubble",0,Yn/2,0,Kr*2+.004,Yn,k8,11,9),P("blocks",0,.51/2,.032,Kr*2-.071,.51,.116,2.68,.41);for(let r=0;r<3;r++){const s=An.stairDepth*(3-r)/3;P("rock",0,.51*(r+.5)/3,s/2,An.stairWidth,.51/3,s,2.94-r*.18)}P("shade",0,(t+.51)/2,.032,e+.16,t-.51+.08,.061),P("rock",0,.51-.03,.072,e+.21,.064,.126,2.22),P("door",0,(t+.51)/2,.064,e,t-.51,.047,Lo,.58);for(let r=0;r<4;r++){const s=(r-1.5)*i;qi("glass",s,(t+1.29)/2,.093,i-.082,t-1.39,B8[r%3]),P("wood",s,.891,.092,i-.11,.472,.027,ic),P("door",s,.891,.116,i-.155,.423,.031,Lo)}for(let r=-2;r<=2;r++)P("wood",r*i,(t+.51)/2,.118,.081,t-.51,.082,Lo);for(const r of[.51+.058,1.2,1.73,2.23,t-.04])P("door",0,r,.123,e+.12,r===1.73||r===2.23?.03:.092,.06,Lo);for(const r of na)P("gold",r*.057,1.369,.171,.032,.224,.056,3.2),P("gold",r*.097,1.4,.205,.103,.037,.045,3.95)}function V8(){for(const n of na)P("iron",n*.59,.208,0,.06,.422,.29,2.35),P("iron",n*.59,.595,-.13,.04,.513,.049,2.35);for(const n of[.415,.729,.825])P("door",0,n,n<.5?0:-.115,1.42,.072,n<.5?.335:.057,Lo)}function G8(n){if(n===4){const r=He.z-vc-.078;at(0,0,-r/2,0,()=>Je(Kr,2.74,1.94,zs,r,"brick",Go,.16,"brick",!1,1.86));for(const s of na)P("rubble",s*(Kr+.23),1.41,-r/2,.46,2.86,r,3.5);return}n!==0&&H8();const t=1.106;at(0,Yn,-.19,0,()=>{Je(t,.53,1.06,zs-Yn,.38,"brick",Go,.234,"brick",!1,1.83);for(const r of na)P("brick",r*(t+Kr)/2,(zs-Yn)/2,0,Kr-t,zs-Yn,.38,Go,.29,1.83);if(qi("shade",0,.91,-.27,t*2+.11,1.94,.81),n!==0){P("door",0,.81,-.225,1.71,1.64,.069,6.72,.33);for(let r=-3;r<=3;r++)P("wood",r*.268,.794,-.163,.045,1.58,.056,6.81)}});const e=.33,i=2*(ts-e)*Cc;P("door",0,Yn-.112,-.036,2*Kr,.224,.89,ic),P("wood",0,Yn-.152,e+.071,i,.278,.048,ic),P("door",0,Yn-.26,e+.105,i,.043,.057,Lo),at(0,Yn-.038,e,0,()=>kp(i+.54,12,.83));for(const r of[-i/2,i/2])P("wood",r,Yn+.38,e,.104,.86,.105,ic);for(let r=-4;r<=4;r++){const s=i*r/9;qt("iron",s,Yn-.36,e,.024,.121,.019,5,3,!1),Et("lit",6,4,(o,a)=>{const c=o*ge,l=(a-.5)*J,f=X(c)*j(l),u=X(l),h=j(c)*j(l);return[s+.042*f,Yn-.393+.044*u,e+.042*h,.0625,.5,f,u,h]},5.3)}Nn(0,Yn-.42,e,.76)}const s1=112,rs=ts-.085,La=3.62;function W8(n){Et("brick",s1/8,6,(t,e)=>{const i=(t-.5)*J/4,r=e*e*(3-2*e),s=(1-r)*(2*t-1)*Kr+r*rs*X(i),o=ts-rs*j(i);return[s,zs+e*(ea-zs),o*r,(n+t)*1.52*5,e*1.52,-X(i)*r,-6*o*e*(1-e)/(ea-zs),1-r+r*j(i),.88+.12*X(e*J)]},Go)}function X8(){function n(t,e,i,r,s,o,a){Et(t,r>.24?6:1,s>.24?6:1,(c,l)=>{const f=(e+r*(c-.5))/(rs*.9),u=.462+(i+s*(l-.5))/La,h=(rs-o)*j(u);return[h*X(f),ea+(La-o)*X(u),-h*j(f),c*r,l*s,-X(f)*j(u),-X(u)*rs/La,j(f)*j(u)]},a)}n("shade",0,0,.77,1.06,.047,1.35);for(const t of na)n("wood",0,t*.509,t===1?.99:.844,.09,.093,1.28),n("wood",t*.341,0,.082,.973,.083,1.12);for(let t=-4;t<=4;t++)n("door",.064*t,0,.014,.954,.076,7.25);for(let t=-7;t<=7;t++)n("door",0,t*.064,.612,.014,.077,7.25)}function q8(){const n=i=>i*ge-J/8;for(const[i,r,s]of[[0,.037,.064],[.086,.017,.042]])Et("brick",s1,2,(o,a)=>{const c=n(o),l=rs-r*X(a*J);return[l*X(c),ea+i+a*s,-l*j(c),1.52*40*o,s*a,-X(c),0,j(c),.75]},Go);const t=[[.48,40,10],[.83,34,8],[1.12,24,6],[1.36,14,6],[1.53,6,4],[J/2,2,2]];let e=0;for(const[i,r,s]of t)Et("brick",s1,s,(o,a)=>{const c=n(o),l=e+(i-e)*a,f=rs*j(l),u=-X(l)*rs/La,h=1.13+.6*X(l)-.32*X(l)**8+.09*j(c*4)*j(l);return[X(c)*f,ea+La*X(l),-j(c)*f,o*r*1.52,a*s*.76,-X(c)*j(l),u,j(c)*j(l),h]},Go),e=i;for(let i=0;i<4;i++)at(0,0,0,i*J/2,X8)}function Y8(){qt("shade",0,0,0,cr.r-.055,.208,cr.r-.055,8,1.28),qt("iron",0,.192,0,.973,.019,.973,8,new wt(7.4,14.2,24.9));for(let t=0;t<8;t++)at(0,0,0,(t+.5)*J/4,()=>{for(const[e,i,r]of[[0,.154,.256],[.256,.185,.046]]){const s=cr.r*j(J/8)+(e?.017:0);Et("rock",3,1,(o,a)=>{const c=s-i*a,l=c*Cc*(2*o-1);return[l,e+r,c,l,c,0,1,0]},5.4);for(const o of na){const a=o===1?s:s-i;Et("rock",3,1,(c,l)=>{const f=o*a*Cc*(2*c-1);return[f,e+r*l,a,f,e+r*l,0,0,o]},o===1?5.28:1.65)}}});const n=new wt(48,89,129);qt("iron",0,.204,0,.022,.516,.017,10,n),qt("iron",0,.403,0,.044,.062,.14,16,n),qt("iron",0,.465,0,.14,.017,.137,16,n),Et("iron",20,6,(t,e)=>{const i=ge*t,r=ge*e,s=.062+.012*j(r);return[s*j(i),.77+s*X(i),.012*X(r),t,e,j(i)*j(r),X(i)*j(r),X(r)]},n)}function j8(){at(0,De,An.z,0,()=>{Et("pave",30,30,(n,t)=>{const e=(n-.5)*(2*ts+.4),i=He.z-An.z-t*(He.z-In),r=Math.hypot(e,i),s=1-.26*(r/ts)**2-.67*Math.exp(-(((r-cr.r)/.3)**2));return[e,0,i,e*1.48,-i*1.48,0,1,0,s]},new wt(9.4,7.56,6.88)),Y8(),Nn(0,2.17,0,.85,!1),Nn(0,6.5,0,.76,!1);for(const[n,{angle:t}]of G1.entries())at(0,0,0,t,()=>{at(0,0,-ts,0,()=>{Nn(0,ea-.06,1.95,.215,!1),G8(n),W8(n)}),n%4!==0&&(n+1)%4!==0&&at(0,0,0,-J/8,()=>at(0,0,-ts/j(J/8)+.59,0,V8))});q8()})}function $8(){const n=Ei(1024,512,t=>{const e=t.createImageData(1024,512);let i=35;const r=()=>(i=Math.imul(16807,i)>>>0)/4294967296;for(let s=0;s<512;s++)for(let o=0;o<1024;o++){const a=4*(s*1024+o),c=o*J/512,l=s+2.3*X(2*c+s*.027)+5*X(c+s*.11)+.5*r(),f=Math.hypot(24*X(c*.5),66*X(J*l/128)),u=125+17*X(l*.61)+14*X(l*1.96)+15*j(f*1.7)+25*r();e.data[a]=u*1.15,e.data[a+1]=u*.69,e.data[a+2]=u*.4,e.data[a+3]=255}t.putImageData(e,0,0)});return n.wrapS=n.wrapT=os,n}const K8=[[0,2.62,1.74,2.05,1,.67,.39],[-1.66,2.04,3.68,1.06,1,.5,.19],[1.1,1.09,.59,.45,1,.57,.18],[-1.29,1.85,2.13,.67,1,.81,.54],[0,2.41,4.22,.81,1,.67,.34],...[-1.5,-.5,.5,1.5].map(n=>[1.16,1.21,ar.d-n*.69,.29,.13,.58,1])],Pn=new wt;function Z8(n,t,e,i){Pn.setRGB(.12,.127,.154);for(const[s,o,a,c,l,f,u]of K8){const h=s-n,d=o-t,p=e-a,_=h*h+d*d+p*p,g=Math.max(0,(h*i.x+d*i.y+p*i.z)/Math.sqrt(.01+_)),m=c*(.16+.84*g)/(.17+_);Pn.r+=l*m,Pn.g+=f*m,Pn.b+=u*m}const r=Math.min(yt.half-Math.abs(n),e,yt.depth-e);if(t<.71)if((e>3.55||n>.84||n<-1.04)&&Pn.multiplyScalar(.32),t<.07){const s=(n-ja.u)**2+(e-ja.d)**2;Pn.multiplyScalar((1-.72*Math.exp(-s*4))*(.44+Math.min(.56,Math.max(0,r))))}else Pn.multiplyScalar(.46+t*.72);if(n>1.69&&t<1.73&&e>.62&&e<3.53&&Pn.multiplyScalar(.38),t<.02&&Pn.multiplyScalar(.61),t>1.84&&e>4.58){const s=Math.hypot(n-.3,t-2.173);Pn.multiplyScalar(.49+.51*En.smoothstep(s,.241,.334))}return t>.775&&t<.81&&n>1.27&&Pn.multiplyScalar(.6),Pn}function _2(n,t=!1){const e=new Map,i=new ae,r=new N,s=new N,o=new wt;function a(p,_,g,m,M,b=0){const x=i.clone();i.multiply(new ae().makeRotationY(m).setPosition(p,_,-g)),b&&i.multiply(new ae().makeRotationX(b)),M(),i.copy(x)}const c={rubble:2.42,brick:1.61,tile:3.16,walnut:1.68,door:1.64,rock:1};function l(p,_,g,m,M,b=0,x=16777215,T=0){const E=typeof _=="string"||_.isTexture||_.isMaterial?_:null;e.has(E)||e.set(E,{position:[],color:[],uv:[],indices:[],normal:[]});const R=e.get(E),{position:S,normal:y,uv:v}=p.attributes,C=R.position.length/3;o.set(E?x:_);const L=new ae().makeRotationY(b).setPosition(g,m,-M).premultiply(i);for(let I=0;I<S.count;I++){if(r.fromBufferAttribute(S,I).applyMatrix4(L),s.fromBufferAttribute(y,I).transformDirection(L),R.position.push(r.x,r.y,r.z),_.isMaterial){R.normal.push(s.x,s.y,s.z);continue}T?Pn.setScalar(T):t?Pn.setRGB(.92,.73,.58).multiplyScalar(.8+s.y*.28+s.z*.22):Z8(r.x,r.y,-r.z,s),R.color.push(o.r*Pn.r,o.g*Pn.g,o.b*Pn.b),E&&R.uv.push(v.getX(I),v.getY(I))}if(p.index)for(const I of p.index.array)R.indices.push(I+C);else for(let I=0;I<S.count;I++)R.indices.push(I+C);p.dispose()}function f(p,_,g,m,M,b,x,T=16777215,E=0,R=0){const S=v=>Math.ceil(v/.16),y=E?new zc(M,b,x,1,E):new pr(M,b,x,S(M),S(b),S(x));if(c[p]){const{uv:v,normal:C}=y.attributes;for(let L=0;L<v.count;L++){const I=Math.abs(C.getY(L))>.7,z=Math.abs(C.getX(L))>.7,F=v.getX(L)*(z?x:M)/c[p],O=v.getY(L)*(I?x:b)/c[p],$=p==="walnut"&&!I&&b>(z?x:M);v.setXY(L,($?O:F)+_*.21,($?F:O)*(p==="walnut"?1.85:1)+m*.37+g*.23)}}l(y,p,_,g,m,0,T,R)}function u(p,_,g,m,M,b,x=M,T=0){l(new hr(x,M,b,20),p,_,g,m,0,16777215,T)}function h(p,_,g=.008){const m=new C1(_.map(([M,b,x])=>new N(M,b,-x)));l(new Nc(m,_.length*4,g,6),p,0,0,0)}function d(){for(const[p,_]of e){const g=new un;if(g.setAttribute("position",new ye(_.position,3)),p?.isMaterial){g.setAttribute("normal",new ye(_.normal,3)),g.setIndex(_.indices),n.add(new Ke(g,p));continue}g.setAttribute("color",new ye(_.color,3)),p&&g.setAttribute("uv",new ye(_.uv,2)),g.setIndex(_.indices);const m=p==="walnut"?$8():p?.isTexture?p:p&&cn[p].map;n.add(new Ke(g,new as({vertexColors:!0,map:m})))}e.clear()}return{at:a,add:l,box:f,cylinder:u,cord:h,finish:d}}const Cn=2303272,J8=3553595,rc=9868691,ud=13870184,ss=[-1,1];function Q8(n){const{at:t,box:e}=n;function i(r,s){e("walnut",0,.731,0,r-.05,.069,s-.06,9658436,.012);for(let o=-2;o<=2;o++)e("walnut",0,.766,s*o/5,r,.06,s/5-.001,16777215,.006);e(ud,0,.741,-s/2+.007,r-.01,.008,.019);for(const o of ss)e("walnut",o*(r/2-.075),.355,0,.082,.702,s-.08,14395513);e("walnut",0,.46,s/2-.055,r-.15,.476,.055,11169873)}t(ya.u,0,ya.d,0,()=>i(ya.w,ya.depth)),t(Ns.u,0,Ns.d,J/2,()=>{i(Ns.depth,Ns.w);for(const r of ss){const s=r*1.115;e("walnut",s,.381,0,.863,.656,.596,9790279);for(let o=0;o<3;o++){const a=.171+o*.201;e("walnut",s,a,-.295,.818,.187,.067,14793363,.009),e(ud,s,a,-.347,.175,.022,.043,0,.007)}}}),t9(n),e9(n)}function t9({at:n,box:t,cylinder:e,cord:i}){t(Cn,-.44,.839,4.1,1.075,.078,.578,0,.012),t(Cn,-.44,.896,4.334,1.066,.155,.126),n(-.44,.931,4.106,0,()=>{t(3620935,0,0,0,1.052,.072,.588,0,.008);for(const o of ss)t("walnut",o*.538,0,0,.04,.096,.602,15381656,.007);for(let o=0;o<14;o++){const a=(o-6.5)*.072;t(rc,a+.034,.037,.003,.001,.002,.548);for(let l=0;l<4;l++){const f=.256-.056*l,u=[10438204,6387582,4826029,15254139][l];e(1645342,a,.041,f,.021,.008),e(u,a,.058,f,.016,.03,.013),n(a,.074,f,X(o*2+l)*2,()=>t(15525588,0,0,.007,.003,.002,.012))}t(1645342,a,.04,-.137,.012,.007,.229);for(let l=0;l<8;l++)t(12239291,a-.021,.038,-.237+.028*l,.012,.003,.003);const c=-.14+.072*j(2.6*o);t(o>=12?15096126:13817037,a,.051,c,.045,.027,.041,0,.005),t(1645342,a,.066,c,.042,.002,.004);for(const l of ss)t(l===1?11968103:6697769,a+l*.012,.043,.026,.018,.011,.021);for(let l=0;l<5;l++)t(l===4?16352566:5691295,a-.019+l*.009,.039,.057,.006,.004,.009,0,0,l<2+o%4?1.8:.17)}},.225),t(J8,-.44,1.111,4.435,.612,.205,.123,0,.008);for(const o of ss){const a=-.44+o*.145;t(1645342,a,1.11,4.368,.273,.161,.016),t(16764791,a,1.11,4.356,.244,.136,.011,0,0,1.55);for(let c=-7;c<=7;c++){const l=c*.087;t(c>4?11875107:1645342,a+.147*X(l),1.013+.139*j(l),4.349,.005,c%3?.009:.022,.004)}for(let c=0;c<26;c++)t(1645342,a+(o===1?.0019:-.0012)*c,1.048+.004*c,4.347,.004,.006,.005)}for(let o=0;o<3;o++)i(Cn,[[-.44-.42+o*.04,1.03,4.366],[-.44-.55+o*.06,1.11,4.49],[-.44-1.01,.814,4.46],[-.44-1.27,.798,4.29]],.009)}function e9({at:n,box:t,cylinder:e,cord:i,add:r}){n(.536,.8,4.157,-.083,()=>{for(const o of ss)t(Cn,o*.277,.022,0,.094,.04,.26,0,.006);t(3225401,0,.187,0,.744,.327,.392,0,.018),t(Cn,0,.188,-.194,.707,.283,.046,0,.011),t(4869709,0,.188,-.223,.674,.259,.018);for(let o=0;o<14;o++)t(Cn,-.203,.079+o*.016,-.236,.218,.009,.014);t(Cn,.104,.248,-.238,.332,.105,.018),t(15575897,.104,.248,-.249,.305,.078,.011,0,0,1.72);for(let o=0;o<=30;o++)t(Cn,-.034+o*.009,.267,-.256,.002,o%5?.013:.027,.003);t(13448226,.147,.248,-.26,.005,.072,.004);for(const o of[0,.096,.225]){const a=o>.2?.059:.03;r(new hr(a,a,.061,24).rotateX(J/2),Cn,o,.126,-.257),r(new hr(a*.83,a*.83,.006,24).rotateX(J/2),rc,o,.126,-.291),t(Cn,o,.126+a*.54,-.296,.005,a*.42,.004)}t(8912836,.293,.266,-.241,.023,.019,.014,0,0,2.5),e(Cn,.312,.375,.138,.031,.058),i(rc,[[.312,.38,.138],[.465,.998,.166]],.009),i(12500668,[[.465,.998,.166],[.544,1.319,.181]],.005),e(Cn,.544,1.318,.181,.011,.029),t(Cn,.39,.18,0,.074,.099,.086),t(Cn,.436,.204,-.119,.118,.193,.079,0,.027);for(let o=0;o<7;o++)t(rc,.436,.202+.011*o,-.159,.078,.004,.004);t(9780780,.491,.172,-.126,.016,.041,.028);const s=[];for(let o=0;o<=96;o++){const a=o/96,c=a*24*J;s.push([.438+.017*j(c)-.043*a,.111-.086*X(a*J)+.013*X(c),-.124-.222*a])}i(Cn,s,.005),i(Cn,[s.at(-1),[.336,.099,-.362],[.305,.097,-.24]],.008);for(let o=0;o<9;o++)t(Cn,-.301+o*.043,.353,.012,.012,.006,.19)})}function Yl(n,t=!1){const e=Ei(256,256,i=>{const r=i.createLinearGradient(0,0,8,256);n.forEach(([o,a])=>r.addColorStop(o,a)),i.fillStyle=r,i.fillRect(0,0,256,256);const s=i.createRadialGradient(125,121,7,128,128,129);s.addColorStop(0,"#ffffff00"),s.addColorStop(.76,"#14111a28"),s.addColorStop(.934,"#1d171b93"),s.addColorStop(1,"#fff2d99d"),i.fillStyle=s,i.fillRect(0,0,256,256);for(const[o,a,c,l,f,u]of[[68,50,31,8,-.5,"#fffae9eb"],[112,31,19,5,-.1,"#fff9d6a9"],[222,106,6,39,-.15,"#abe8ffbb"],[28,126,4,40,.11,"#ffeabe99"],[206,83,5,19,-.33,"#ffffff99"]])i.beginPath(),i.ellipse(o,a,c,l,f,0,J*2),i.fillStyle=u,i.fill()});return new Bm({matcap:e,transparent:t,opacity:t?.38:1,depthWrite:!t,side:t?Tn:Nr})}function n9({at:n,add:t,box:e,cylinder:i,cord:r}){const s=Yl([[0,"#fff594"],[.24,"#ffdb25"],[.48,"#f9bd08"],[.72,"#e39804"],[1,"#874609"]]),o=Yl([[0,"#a99983"],[.2,"#f4ecdd"],[.375,"#616975"],[.44,"#cce0e9"],[.5,"#434340"],[.61,"#978775"],[.7,"#323538"],[1,"#ccccbc"]]),a=Yl([[0,"#ffffff"],[.42,"#e6f6ff"],[.49,"#8bbac3"],[.56,"#f7ffff"],[.84,"#95b8c3"],[1,"#faf6ea"]],!0),c=(u,h,d=64)=>t(new uc(h.map(([p,_])=>new Lt(p,_)),d),u,0,0,0),l=(u,h,d,p)=>t(new hc(d,p,8,48).rotateX(J/2),u,0,h,0),f=1644826;n(Ns.u+.055,.798,2.85,1.27,()=>{i(2629144,0,.006,0,.154,.01),c(s,[[.126,.008],[.143,.013],[.16,.032],[.166,.078],[.164,.122],[.154,.164],[.13,.19],[.103,.206],[.096,.21]]),l(o,.016,.142,.005),l(f,.208,.097,.007),c(s,[[.104,.209],[.106,.217],[.092,.231],[.054,.244],[.019,.248],[0,.248]]),i(f,0,.263,0,.026,.037,.019),i(f,0,.285,0,.041,.014,.033);const u=new uc([[.054,0],[.054,.022],[.038,.089],[.027,.165],[.033,.192],[.028,.198],[.022,.19],[.019,.167]].map(([h,d])=>new Lt(h,d)),36);u.rotateZ(.838),t(u,s,-.12,.093,0),t(new hr(.024,.024,.009,24).rotateZ(.838),f,-.254,.213,0),t(new hc(.03,.003,8,32).rotateX(J/2).rotateZ(.838),o,-.264,.223,0);for(const h of ss)e(o,h*.135,.197,0,.024,.065,.043,0,.006),r(f,[[h*.136,.201,0],[h*.162,.29,0],[h*.133,.374,0],[h*.081,.405,0]],.016),t(new hr(.013,.013,.046,14).rotateX(J/2),o,h*.137,.207,0);r(f,[[-.095,.399,0],[-.067,.406,0],[0,.41,0],[.067,.406,0],[.095,.399,0]],.026)}),n(Ns.u+.054,.798,2.226,J/2,()=>{i(2432535,0,.004,0,.275,.008),c(o,[[.244,.006],[.255,.007],[.275,.027],[.274,.034],[.269,.035],[.257,.026],[.246,.012],[0,.012]],72),l(o,.033,.275,.005);for(const u of[.224,.231,.239])l(o,.014,u,.0018);for(const u of ss)n(u*.098,.013,u*.028,0,()=>{i(5723469,0,.001,0,.054,.003),c(a,[[.001,.002],[.04,.002],[.044,.009],[.045,.022],[.053,.141],[.051,.144],[.049,.14],[.041,.018],[0,.015]],22),l(a,.017,.043,.007),l(o,.143,.051,.0016);for(let h=0;h<12;h++){const d=h*J/6;r(a,[[.044*X(d),.011,.044*j(d)],[.05*X(d),.101,.05*j(d)]],.0028)}})})}const wn=14129747,en=1513754,Ti=4409420,tr=9658436,Ir=[-1,1];function Ka(n,t,e,i,r,s,o,a=0){const c=new Ke(new _i(s,o),new as({map:t}));return c.position.set(e,i,-r),c.rotation.y=a,n.add(c),c}function i9(n){const{opening:t,height:e}=yt,{box:i,cylinder:r,finish:s}=_2(n,!0),o=-t/2;i("door",o,e/2,0,t,e,.082,15182455);for(const c of Ir){for(const l of[o*2+.061,-.061])i("door",l,e/2,c*.048,.115,e,.048,13078113);for(const l of[.12,.93,2.06]){i("door",o,l,c*.047,t-.218,.134,.05,12418899),i(en,-.336,l,c*.076,.614,.054,.021);for(const f of[-.09,-.35,-.6])i(wn,f,l,c*.091,.024,.024,.013)}i(en,-t+.17,1.08,c*.062,.108,.25,.031,0,.014),i(wn,-t+.17,1.1,c*.107,.043,.043,.089),i(wn,-t+.245,1.1,c*.155,.187,.036,.039,0,.011),i(wn,o,1.61,c*.054,.397,.158,.017,0,.008)}for(const c of[.12,.93,2.06])r(wn,0,c,0,.024,.15);const a=Ei(416,148,c=>{c.fillStyle="#1d2928",c.fillRect(0,0,416,148),c.fillStyle=c.strokeStyle="#e5c58c",c.lineWidth=3,c.strokeRect(7,7,402,134),c.textAlign="center",c.font="bold 64px Georgia,serif",c.fillText("S  01",208,77),c.font="bold 29px sans-serif",c.fillText("MÜŞAHİDƏ",208,120)});Ka(n,a,o,1.61,-.064,.38,.137),Ka(n,a,o,1.61,.064,.38,.137,J),s()}function r9({box:n,add:t,cylinder:e,cord:i}){const{half:r,depth:s}=yt;n("tile",0,-.037,s/2,2*r,.08,s),n("rubble",0,1.67,s+.06,2*r,3.34,.12);const o=r-yt.opening/2;n("rubble",0,(3.32+yt.height)/2,-.025,yt.opening,3.32-yt.height,.066),n("walnut",0,yt.height+.054,.045,yt.opening+.29,.127,.087,tr);for(const h of Ir)n("rubble",h*(r-o/2),1.66,-.025,o,3.32,.066),n("walnut",h*(yt.opening/2+.067),yt.height/2,.043,.124,yt.height,.09,tr),n("walnut",h*(r-o/2),.1,.03,o,.2,.06,tr),n("rubble",h*(r+.06),1.34,s/2,.12,2.68,s),n("walnut",h*(r-.033),.106,s/2,.061,.21,s,tr),n("walnut",h*(r-.036),2.47,s/2,.082,.104,s,tr),n("walnut",h*(r-.054),2.53,s/2,.11,.048,s),n("walnut",h*(r-.08),1.24,4.46,.155,2.48,.21,tr);const a=new _i(1,1,32,21),{position:c,uv:l}=a.attributes;for(let h=0;h<c.count;h++){const d=(l.getX(h)-.5)*J,p=l.getY(h)*s;c.setXYZ(h,r*X(d),2.5+.72*j(d),-p),l.setXY(h,d*1.04,p*.72)}const f=a.index.array;for(let h=0;h<f.length;h+=3)[f[h+1],f[h+2]]=[f[h+2],f[h+1]];a.computeVertexNormals(),t(a,"brick",0,0,0,0,14796205);const u=new _i(2.44,3.28,22,31).rotateX(-J/2);t(u,"kilim",-.05,.015,2.18),e(en,0,2.96,1.74,.015,.52),e(wn,0,2.77,1.74,.054,.114),e(2045236,0,2.682,1.74,.225,.137,.076),e(wn,0,2.61,1.74,.232,.022),e(16768926,0,2.59,1.74,.193,.02,.193,3),i(Ti,[[-1.9,2.45,3.69],[-1.9,2.18,3.69],[-1.7,2.17,3.69]],.018),e(16764803,-1.69,2.026,3.69,.066,.216,.066,4);for(const h of[1.91,2.15])e(en,-1.69,h,3.69,.099,.047,.086);for(let h=0;h<6;h++)e(Ti,-1.69+.078*X(J*h/3),2.03,3.69+.078*j(J*h/3),.005,.22)}function s9(n,{box:t,cord:e}){const i=Ei(704,896,r=>{r.fillStyle="#c3b294",r.fillRect(0,0,704,896),r.strokeStyle="#756448",r.lineWidth=3,r.strokeRect(16,16,672,864),r.strokeRect(25,25,654,846),r.textAlign="center",r.fillStyle="#3c3025",r.font="bold 30px Georgia,serif",r.fillText("ŞƏKİ   ·   KARVANSARAY",352,79),r.font="22px Georgia,serif",r.fillText("N°  01       /       1 : 200",352,841),r.translate(352,448),r.scale(16,16),r.lineWidth=.13,r.strokeStyle=r.fillStyle="#423930";for(const s of Br){r.save(),r.translate(s.x,s.z),r.rotate(-s.angle),r.strokeRect(-s.length/2-4,-4,s.length+8,4);for(const o of s.piers)r.fillRect(o-.36,-.4,.72,.8),r.fillRect(o-.34,-4,.68,1.54);r.restore()}r.strokeRect(-6.5,fe.z-fe.rz,2*fe.rx,2*fe.rz);for(const s of Ir)r.strokeRect(s*1,-10,s*5.8,11.25),r.strokeRect(s*.96,fe.z-.93,s*3.12,1.86);for(let s=0;s<20;s++)r.strokeRect(-1,-17.4+.3*s,2,.3);r.fillStyle="#983e27",r.fillRect(yt.x-yt.half,yt.front,yt.half*2,yt.depth)});t("walnut",-1.868,1.64,2.26,.096,1.19,.96,tr),t(wn,-1.815,1.64,2.26,.011,1.089,.864),Ka(n,i,-1.805,1.64,2.26,.825,1.05,J/2),e(Ti,[[-1.7,2.434,.067],[-1.342,2.429,.063],[-1.235,2.36,.062],[-1.23,1.32,.062]],.014),t(Ti,-1.23,1.284,.071,.145,.218,.117,0,.013),t(14929053,-1.23,1.284,.139,.072,.11,.023,0,.005)}function o9(n){const t=Ei(1344,376,s=>{s.translate(672,188),s.scale(400,400);function o(a,c,l,f,u=0){s.save(),s.translate(a,-c),s.rotate(-u),s.fillStyle="#0d08049c",s.shadowColor="#140c05",s.shadowBlur=13,s.fillRect(-l/2,-f/2,l,f),s.restore()}for(const a of Ir)for(const c of[.363,1.078]){const l=c>1,f=a*c,u=l?.002:.108,h=s.createRadialGradient(f,-u+.19,.02,f,-u+.19,.39);h.addColorStop(0,"#8adaff66"),h.addColorStop(1,"#4686a500"),s.fillStyle=h,s.fillRect(f-.4,-u-.24,.8,.85),o(f,u+.084,.343,.184,l?-a*.29:0)}o(-.941,-.255,.456,.29,.17),o(0,-.26,1.278,.38),o(1.543,-.325,.157,.157)}),e=Ka(n,t,0,.797,0,ar.depth,ar.w);e.rotation.x=-J/2,e.material.transparent=!0,e.material.depthWrite=!1;const i=Ei(768,480,s=>{s.fillStyle="#d9c39a",s.fillRect(0,0,768,480),s.strokeStyle="#858477",s.lineWidth=2,s.font="italic 18px Georgia,serif",s.fillStyle="#3e382d";for(const o of[0,384]){s.fillText("Növbə jurnalı",o+135,33);for(let a=0;a<14;a++){const c=49+a*30;if(s.fillRect(o+26,c,332,1),!(o&&a>=4||a===13)){s.fillText(String(6+Math.floor((a+o/30)/2)).padStart(2,"0")+(a%2?":30":":00"),o+34,c+22),s.beginPath();for(let l=0;l<91+45*X(a*2.3);l++)s.lineTo(o+112+l*1.67,c+14+X(l*.86+a)*4+X(l*.38)*3);s.stroke()}}s.fillRect(o+93,49,1,390)}s.fillStyle="#7f653a",s.fillRect(379,0,10,480)});Ka(n,i,-.941,.831,-.255,.437,.285).rotation.set(-J/2,.17,0,"YXZ")}function a9({box:n,cylinder:t,at:e,cord:i}){const{depth:r,w:s}=ar,o=0;n("walnut",0,.731,o,r-.07,.069,s-.06,tr,.012);for(let a=-2;a<=2;a++)n("walnut",0,.766,o+a*s/5,r,.06,s/5-.001,16777215,.006);n(wn,0,.741,o-s/2+.007,r-.025,.008,.019);for(const a of Ir){const c=1.163*a;n("walnut",c,.39,o,.742,.666,.798,tr),n("walnut",c,.064,o,.77,.1,.834,8808786);for(let l=0;l<3;l++){const f=.198+l*.196;n("walnut",c,f,-.417,.664,.181,.074,16768951,.008),n("walnut",c,f,-.459,.59,.135,.026,13019025,.006);for(const u of Ir)n(wn,c+u*.087,f,-.5,.019,.025,.07);n(wn,c,f,-.532,.19,.018,.021,0,.006)}}e(0,0,.08,0,()=>{n(2241070,0,.799,-.34,1.286,.006,.39),n(en,-.04,.816,-.36,.516,.031,.176,0,.009);for(let a=0;a<6;a++)for(let c=0;c<20;c++){if(a===0&&c>3&&c<10)continue;const l=a===0&&c===3;n(a===5&&c===0?11817523:4541e3,-.274+(c+(l?3:0))*.0246,.837,-.424+a*.026,l?.168:.022,.014,.022)}n(5593173,.374,.82,-.352,.077,.043,.118,0,.021),n(en,.374,.843,-.33,.009,.012,.025),i(en,[[.374,.828,-.307],[.41,.807,-.168],[.54,.805,-.14],[.566,.806,.51],[.55,.77,.46]]),i(en,[[-.17,.82,-.28],[-.165,.803,-.157],[.049,.807,-.1],[.098,.806,.513],[.1,.777,.46]])}),e(-.941,.797,-.255,.17,()=>{n(4797738,0,.01,0,.463,.02,.302);for(const a of Ir)n(16771772,a*.112,.023,0,.216,.018,.286);e(-.137,.041,.012,.312,()=>{n(2634035,0,0,0,.013,.013,.17),n(wn,0,0,-.056,.014,.014,.023)})}),e(1.542,.797,-.325,0,()=>{t(2508087,0,.023,0,.116,.046,.092),t(wn,0,.051,0,.079,.017),i(wn,[[0,.056,0],[.045,.33,0],[.04,.406,0],[-.054,.419,0]],.012),t(wn,-.054,.401,0,.034,.059,.021),t(1662796,-.054,.342,0,.126,.091,.049),t(wn,-.054,.295,0,.131,.01),t(16768925,-.054,.282,0,.111,.017,.111,3.1)})}function c9({at:n,box:t,cord:e,add:i},r){for(let s=0;s<4;s++){const o=s-1.5,a=Math.abs(o)>1,c=a?-Math.sign(o)*.29:0,l=o*.726-.011*Math.sign(o)*Number(a);n(l,0,a?.002:.108,c,()=>{t(en,0,.813,.091,.344,.029,.231,0,.009),t(Ti,0,.821,-.024,.323,.01,.008),t(Ti,0,1.221,.093,.055,.823,.056),e(en,[[.18,1.4,.037],[.099,1.018,.093],[.068,.854,.124],[.134,.803,.319],[.18,.803,.514],[.18,.61,.48]]);for(let u=0;u<2;u++){const h=1.556-u*.432;t(en,0,h,.018,.716,.42,.062,0,.011),t(Ti,0,h-.2,-.014,.707,.016,.006),t(7012033,.318,h-.198,-.019,.012,.004,.004,0,0,2),t(Ti,0,h,.064,.152,.106,.054);const d=new _i(.684,.38475),{uv:p}=d.attributes;for(let _=0;_<p.count;_++)p.setXY(_,(s+.008+p.getX(_)*.984)/4,(1-u+.012+p.getY(_)*.976)/2);i(d,r,0,h,-.015,0,14218751,1.29)}})}}function l9({at:n,box:t,cylinder:e,cord:i}){n(ja.u,0,ja.d,-1.45,()=>{e(Ti,0,.304,0,.042,.263),e(en,0,.177,0,.067,.189);for(let s=0;s<5;s++)n(0,0,0,s*J*2/5,()=>{t(Ti,0,.126,.156,.047,.038,.309,0,.012),e(en,0,.066,.292,.043,.094)});t(en,0,.438,0,.552,.091,.49,0,.036),t(4666666,0,.497,0,.562,.111,.505,0,.05),t(en,0,.812,-.234,.563,.684,.079,0,.039),t(4666666,0,.85,-.214,.553,.639,.128,0,.058);for(let s=0;s<5;s++)t(4666666,0,.63+.106*s,-.22,.529,.112,.137,0,.033);for(const s of Ir)i(Ti,[[s*.237,.43,.087],[s*.303,.479,.087],[s*.303,.674,.087],[s*.291,.69,-.187]],.018),t(en,s*.301,.709,-.05,.08,.044,.367,0,.019)}),n(-.916,.306,4.366,0,()=>{t("walnut",0,1.711,.179,1.49,.871,.066,tr);for(const s of Ir)t("walnut",s*(1.49/2-.024),1.709,0,.05,.875,.386);for(const s of[1.32,1.727,2.132])t("walnut",0,s,0,1.49,.046,.403);for(let s=0;s<13;s++){const o=-.662+s*.074,a=.317+.025*j(s*4);t([4086097,3157802,6307636,3227971][s%4],o,1.343+a/2,0,.07,a,.317,0,.003),t(15062712,o,1.507,-.159,.047,.118,.004),t(en,o,1.394,-.16,.023,.022,.005)}for(let s=0;s<3;s++){const o=1.808+s*.091;t(en,.315,o,0,.712,.086,.371,0,.009),t(Ti,.315,o,-.19,.691,.072,.012);for(let a=0;a<11;a++)t(en,.483+a*.013,o,-.198,.006,.042,.008);for(let a=0;a<5;a++)t(a===4?16749892:4249024,.008+a*.024,o,-.2,.013,.009,.01,0,0,2)}})}function f9(n,{add:t,box:e}){const s=yt.depth-.068;t(new hr(.259,.259,.069,48).rotateX(J/2),en,.274,2.213,s),t(new hr(.242,.242,.012,48).rotateX(J/2),wn,.274,2.213,s-.038);const o=Ei(512,512,l=>{l.translate(256,256),l.fillStyle="#23221e",l.fillRect(-256,-256,512,512),l.beginPath(),l.arc(0,0,248,0,J*2),l.fillStyle="#ccba94",l.fill(),l.fillStyle="#29211c",l.font="bold 48px Georgia,serif",l.textAlign="center";for(let f=0;f<60;f++)l.fillRect(-2,-236,4,f%5?10:22),l.rotate(J/30);for(let f=1;f<=12;f++)l.fillText(String(f),176*X(f*J/6),-176*j(f*J/6)+15)}),a=new Ke(new A1(.239,48),new as({map:o}));a.position.set(.274,2.213,-s+.045),n.add(a);const c=[.108,.168].map((l,f)=>{const u=new Ke(new pr(.015-f*.005,l,.005).translate(0,l/2-.014,0),new as({color:en}));return u.position.set(.274,2.213,-s+.049+.007*f),n.add(u),u});return e(wn,.274,2.213,s-.065,.031,.032,.016,0,.007),l=>{c[0].rotation.z=-l*J/6,c[1].rotation.z=-l*J*2}}function u9(n){const t=new Gn,e=new Gn,i=new Gn;t.position.set(yt.x,De,yt.front),t.rotation.y=J,e.position.x=-1.18/2,t.add(e,i),Mn.add(t),i9(e);const r=a=>a.layers.set(7);e.traverse(r);const s=new Ri(new N(yt.x-.68,De,yt.front-.37),new N(yt.x+.68,De+yt.height,yt.front+.06));let o;return{update(a,c,l,f,u){const h=K1(l),d=c.intersectsBox(s);if(t.visible=h||d&&l.z<yt.front&&l.z>-22,!!t.visible&&(a.layers.enable(7),e.rotation.y=J+Yc*En.smoothstep(mn.progress,0,1),i.visible=h||mn.progress>0,!!i.visible)){if(!o){const p=_2(i);r9(p),s9(i,p);const _=new Gn;_.position.set(ar.u,0,-ar.d),_.rotation.y=-J/2,i.add(_),o9(_),p.at(ar.u,0,ar.d,-J/2,()=>{a9(p),c9(p,n)}),Q8(p),n9(p),l9(p),o=f9(i,p),p.finish(),i.traverse(r)}o(f),h&&!d&&!u&&a.layers.set(7)}}}}function h9(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new un;let l=0;for(let f=0;f<n.length;++f){const u=n[f];let h=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,f),l+=d}}if(e){let f=0;const u=[];for(let h=0;h<n.length;++h){const d=n[h].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+f);f+=n[h].attributes.position.count}c.setIndex(u)}for(const f in s){const u=hd(s[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(const f in o){const u=o[f][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let h=0;h<u;++h){const d=[];for(let _=0;_<o[f].length;++_)d.push(o[f][_][h]);const p=hd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(p)}}return c}function hd(n){let t,e,i,r=-1,s=0;for(let l=0;l<n.length;++l){const f=n[l];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*e}const o=new t(s),a=new Wn(o,e,i);let c=0;for(let l=0;l<n.length;++l){const f=n[l];if(f.isInterleavedBufferAttribute){const u=c/e;for(let h=0,d=f.count;h<d;h++)for(let p=0;p<e;p++){const _=f.getComponent(h,p);a.setComponent(h+u,p,_)}}else o.set(f.array,c);c+=f.count*e}return r!==void 0&&(a.gpuType=r),a}function o1(){const n=[];function t(o,a,c,l,f,u=0,h=0,d=0){const p=o.index?o.toNonIndexed():o;p.rotateX(u).rotateY(h).rotateZ(d).translate(c,l,f);const _=new wt(a),g=new Float32Array(3*p.attributes.position.count);for(let m=0;m<g.length;m+=3)_.toArray(g,m);p.setAttribute("color",new Wn(g,3)),n.push(p)}function e(o,a,c,l,f,u,h,d=0,p=0,_=0){const g=new Za(1,12,9);g.scale(f,u,h),t(g,o,a,c,l,d,p,_)}function i(o,a,c,l,f,u,h,d=1,p=0,_=0){const g=new hr(f,u,h,16);g.scale(1,1,d),t(g,o,a,c,l,p,0,_)}function r(o,a,c,l,f,u,h,d=0){t(new pr(f,u,h),o,a,c,l,0,0,d)}function s(o){const a=h9(n),c=new Ke(a,o);return c.receiveShadow=!0,c}return{ell:e,ring:i,box:r,build:s}}let jl;function x2(n,t){if(!jl){const i=new Uint8Array(4096);for(let s=0;s<1024;s++)i[s*4+3]=Math.max(0,1-Math.hypot((s%32-15.5)/16,((s>>5)-15.5)/16))**1.4*226;const r=new Ic(i,32,32);r.magFilter=Si,r.needsUpdate=!0,jl=new as({map:r,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})}const e=new Ke(new _i(n,t),jl);return e.rotation.x=-Math.PI/2,e.position.y=.023,e}function d9(n,t){const e=o1(),i=n.w,r=n.d,s=n.h>1.6?n.h/2:n.h,o=new Gn;for(let a=0;a<(n.h>1.6?2:1);a++){const c=(a+.5)*s;for(let f=0;f<6;f++)e.box(f%2?9795167:11044201,0,c+(f-2.5)*s/6,0,i-.021,s/6-.005,r-.021);const l=13081972;for(const f of[-1,1]){e.box(l,0,c+f*(s/2-.05),0,i,.089,r);for(const u of[-1,1])e.box(11437928,f*(i/2-.06),c,u*(r/2-.026),.112,s-.16,.082);e.box(l,0,c,f*r/2,Math.hypot(i-.18,s-.21),.09,.025,Math.atan2(s-.21,i-.18)),e.box(5588280,i*.27*f,c,0,.041,s+.016,r+.026),e.box(5785399,0,c,r*.3*f,i+.02,s+.01,.042)}}o.add(e.build(t),x2(i*2.3,r*2.1)),o.position.set(n.x,n.floor+.008,n.z),o.rotation.y=n.rot,(n.inside||n.z<-22)&&o.traverse(a=>a.layers.set(2)),Mn.add(o)}function p9(){const n=[0,1,2,3,4,5].map(s=>Av(s,x2)),t=new dc({map:cn.wood.map,vertexColors:!0,roughness:.93,emissive:2364944});t.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.02,.63,.37);`)},$c.forEach(s=>d9(s,t));const e=o1();e.box(10516051,0,1.96,0,.52,1.22,1.5);for(const s of[-1,1])e.box(5848629,0,1.52,s*.464,.547,.34,.094);e.box(14333310,0,1.386,0,.55,.085,1.53);const i=e.build(t);i.position.set(ks.x,ks.y,ks.z),i.layers.set(2),Mn.add(i);const r=us.map(s=>{const o=o1();o.ring(13867082,0,.172,0,.082,.132,.17),o.ell(14923110,0,.24,0,.088,.068,.088),o.ring(16768138,0,.096,0,.129,.144,.044),o.box(14173222,0,.329,0,.045,.128,.05,.24);const a=o.build(new dc({vertexColors:!0,emissive:5846801}));return a.position.set(s.x,s.floor+.012,s.z),s.z<-22&&a.layers.set(2),Mn.add(a),a});return s=>{Hi.forEach((o,a)=>n[a](o,s)),n[5](ve,s),r.forEach((o,a)=>o.visible=!us[a].used)}}const{step:B0,w:Os,h:du,top:m9,left:g9}=$p,H0="#ffd285",dd="#75eedb",_9="#ff8b6c",Qc=document.createElement("canvas");Qc.width=Os;Qc.height=du;const Pc=Qc.getContext("2d");Pc.fillStyle="#0a1d2a";Pc.fillRect(0,0,Os,du);for(let n=0;n<vo.length;n++)vo[n]&&(Pc.fillStyle=vo[n-1]&&vo[n+1]&&vo[n-Os]&&vo[n+Os]?"#405969":"#7a9094",Pc.fillRect(n%Os,Math.floor(n/Os),1,1));const pd=Math.PI*2;function v2(n,t=!1){const e=n.getContext("2d"),i=t?9.3:14.8;e.save(),e.fillStyle="#071725",e.fillRect(0,0,n.width,n.height),e.translate(n.width/2,n.height/2),t||e.rotate(-it.yaw),e.scale(i,i),t?e.translate(16,0):e.translate(-it.x,-it.z),e.drawImage(Qc,g9-B0/2,m9-B0/2,Os*B0,du*B0);function r(c,l,f,u,h="#091821"){e.beginPath(),e.arc(c,l,f,0,pd),e.fillStyle=u,e.fill(),e.lineWidth=2/i,e.strokeStyle=h,e.stroke()}function s(c,l,f,u,h=18){e.save(),e.translate(c,l),e.scale(1/i,1/i),e.textAlign="center",e.font="700 "+h+'px Rajdhani, "Noto Sans JP", sans-serif',e.lineWidth=5,e.strokeStyle="#05131d",e.strokeText(f,0,0),e.fillStyle=u,e.fillText(f,0,0),e.restore()}function o(c,l,f,u,h){e.save(),e.translate(c,l),e.rotate(f),e.beginPath(),e.moveTo(0,-h),e.lineTo(h*.66,h*.77),e.lineTo(0,h*.5),e.lineTo(-h*.66,h*.77),e.closePath(),e.fillStyle=u,e.strokeStyle="#02141b",e.lineWidth=.17,e.fill(),e.stroke(),e.restore()}e.beginPath();for(let c=0;c<ze.length;c++){const l=ze[c];e.lineTo(l.x,l.z)}e.strokeStyle=t?"#efd99cbd":"#fff1c09c",e.lineWidth=t?.19:.12,e.setLineDash([.32,.43]),e.stroke(),e.setLineDash([]);for(const c of Hi)if(!(!t&&se(c,it)>24)){if(c.stun<=0){let f=function(u,h,d,p,_){e.beginPath(),e.moveTo(c.x,c.z);for(let g=0;g<=d;g++){const m=u+(h-u)*g/d,M=c.gaze+m,b=Yf(c,Q.crouch,Math.abs(m)),x=Zp(c,M,b,Q.crouch);e.lineTo(c.x+Math.sin(M)*x,c.z-Math.cos(M)*x)}e.closePath(),e.fillStyle=p,e.fill(),e.strokeStyle=_,e.lineWidth=.064,e.stroke()};const l=e2(c);for(const u of[-1,1])f(u*c.half,u*l,15,c.alert?"#ff94266e":"#ffae5334","#ffce878f");f(-c.half,c.half,42,c.alert?"#ff572c9c":"#f57e555e","#ff956ec4"),c.task==="check"&&c.mark&&(e.beginPath(),e.arc(c.mark.x,c.mark.z,.48,0,pd),e.lineWidth=.09,e.strokeStyle="#ffcb77",e.stroke())}c.stun?r(c.x,c.z,t?.52:.4,"#a6b6b9"):o(c.x,c.z,c.gaze,c.task==="track"?"#ff462c":c.divert?"#ffce77":_9,t?.83:.67),(c.alert||c.divert)&&s(c.x,c.z-.7,c.task==="track"?"!":"?",H0,26)}for(const c of $c)e.save(),e.translate(c.x,c.z),e.rotate(-c.rot),e.fillStyle=c.h<1.6?"#ad8c68":"#654f3d",e.strokeStyle="#f9d9a3",e.lineWidth=.075,e.fillRect(-c.w/2,-c.d/2,c.w,c.d),e.strokeRect(-c.w/2,-c.d/2,c.w,c.d),e.restore();e.fillStyle="#dba964",e.fillRect(ks.x-.18,ks.z-.65,.36,1.3);const a=s2().target;for(const c of us)c.used||r(c.x,c.z,.25,H0);if((Q.back||se(it,ve)<9||t)&&r(ve.x,ve.z,.5,dd),(se(it,a)>1.15||t)&&(e.save(),e.translate(a.x,a.z),e.rotate(.7854),e.strokeStyle=H0,e.lineWidth=.19,e.strokeRect(-.5,-.5,1,1),e.restore()),o(it.x,it.z,it.yaw,"#fff6da",t?1.22:.94),t){for(const[c,l,f]of[[-41,44,"井戸"],[-30,24,"南西の大門"],[-17,6,"西回廊"],[0,7,"水盤"],[ce.x+5,-23,"北の扉"],[-4,-38,"左の階段"],[-32,-30,"地下牢"]])s(c,l,f,"#f6e3c1",20);s(it.x,it.z-1.8,"現在地","#ffffff"),s(ve.x,ve.z+2.6,"ナギ",dd)}if(e.restore(),!t){e.save(),e.translate(n.width/2,n.height/2);const c=-it.yaw;e.fillStyle=H0,e.font="700 23px Rajdhani, sans-serif",e.textBaseline="middle",e.textAlign="center",e.fillText("N",164*Math.sin(c),-164*Math.cos(c)),e.restore()}}let $e,Ds,M2,y2,Uo=!1;function md(n,t){const e=$e.sampleRate*6,i=$e.createBuffer(1,e,$e.sampleRate),r=i.getChannelData(0);for(let c=0;c<e;c++)r[c]=Math.random()*2-1;const s=$e.createBufferSource(),o=$e.createBiquadFilter(),a=$e.createGain();return s.buffer=i,s.loop=!0,o.type="bandpass",o.frequency.value=n,o.Q.value=t,s.connect(o).connect(a).connect(Ds),s.start(),a}function b2(){if(Uo&&ca.value>.33&&it.z>-22&&(it.z>0||it.floor>=0)&&!document.hidden){const n=$e.currentTime;for(let t=0;t<3;t++){const e=$e.createOscillator(),i=$e.createGain(),r=n+.17*t;e.frequency.setValueAtTime(1900+Math.random()*560,r),e.frequency.exponentialRampToValueAtTime(3440,r+.066),e.frequency.exponentialRampToValueAtTime(2430,r+.132),i.gain.setValueAtTime(0,r),i.gain.linearRampToValueAtTime(.013,r+.031),i.gain.linearRampToValueAtTime(0,r+.132),e.connect(i).connect(Ds),e.start(r),e.stop(r+.136)}}setTimeout(b2,5200+Math.random()*12300)}async function S2(){$e??=new(window.AudioContext||window.webkitAudioContext),$e.state!=="running"&&await $e.resume()}function w2(){let n=-1/0,t=!1;return(e,i)=>{let r=-1;for(const o of e)o.visibleTarget&&(r=Math.max(r,o.alert));if(r<0)return;const s=i-n>.65;if(n=i,s&&(t=!1),!t&&r>=.55)return t=!0,"danger";if(s)return"sight"}}function x9(n){if(!$e||$e.state!=="running")return;const t=$e.currentTime;function e(i,r,s,o,a,c="sine"){const l=$e.createOscillator(),f=$e.createGain(),u=t+i;l.type=c,l.frequency.setValueAtTime(r,u),l.frequency.exponentialRampToValueAtTime(s,u+.055),f.gain.setValueAtTime(0,u),f.gain.linearRampToValueAtTime(o,u+.007),f.gain.exponentialRampToValueAtTime(1e-4,u+a),l.connect(f).connect($e.destination),l.start(u),l.stop(u+a)}if(n==="sight")e(0,485,645,.23,.25,"triangle"),e(.063,825,968,.19,.39),e(.064,1650,1936,.042,.2);else if(n==="danger")for(const i of[0,.14])e(i,494,370,.28,.29,"triangle"),e(i,988,740,.105,.25)}async function v9(){return await S2(),Ds||(Ds=$e.createGain(),Ds.gain.value=0,Ds.connect($e.destination),M2=md(205,.89),y2=md(2260,.59),setTimeout(b2,840)),Uo=!Uo,Ds.gain.setTargetAtTime(Uo?.4:0,$e.currentTime,.26),Uo}function M9(n){if(!Uo)return;const t=Math.hypot(it.x,it.z);M2.gain.setTargetAtTime(.24+.074*Math.sin(.58*n),$e.currentTime,.24),y2.gain.setTargetAtTime(.081/(.52+.009*t*t),$e.currentTime,.37)}function sc(){return!!(document.fullscreenElement||document.webkitFullscreenElement)}function y9(n,t){const e=document.documentElement,i=e.requestFullscreen||e.webkitRequestFullscreen,r=document.exitFullscreen||document.webkitExitFullscreen,s=i&&r&&(document.fullscreenEnabled??document.webkitFullscreenEnabled??!0),o=navigator.standalone||matchMedia("(display-mode: standalone)").matches,a=matchMedia("(display-mode: fullscreen)"),c=()=>{const f=sc();n.hidden=!f&&(a.matches||o&&!s);const u=f?"全画面を終了":"全画面表示";n.classList.toggle("expanded",f),n.querySelector("span").textContent=f?"元の表示":"全画面",n.setAttribute("aria-label",u),n.title=u+"（F）"},l=()=>{c(),sc()?t("全画面を解除できませんでした。ブラウザの全画面終了操作をお試しください。"):/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1?t("Safariの共有メニューで「ホーム画面に追加」を選び、「Webアプリとして開く」があればオンにしてください。ホーム画面の「奪還作戦」から起動すると、ブラウザのバーを隠して遊べます。現在の記録は引き継がれません。"):t("この画面では全画面表示に切り替えられません。ブラウザでゲームを直接開くか、ブラウザの全画面機能をお試しください。")};n.onclick=async()=>{if(!s)return l();try{sc()?await r.call(document):await i.call(e,{navigationUI:"hide"})}catch{l()}};for(const f of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(f,()=>{t(""),c()});document.addEventListener("webkitfullscreenerror",l),a.addEventListener("change",c),c()}const re=n=>document.getElementById(n),hi=(n,t)=>{re(n).textContent!==t&&(re(n).textContent=t)};let a1;const ba=re("scene"),Wo=re("fullscreen"),gd=matchMedia("(pointer:coarse)").matches,E2=(n,t)=>Math.max(-t,Math.min(t,n));let c1=!1,Ua=!0,T2=w2();function _d(){!Ua&&!c1||S2().catch(()=>{re("hud").hidden||ii("音声を開始できません。設定で発見音を入れ直してください",4)})}const St={hour:22+58/60,playing:!1,quality:"auto",moved:!0,lighting:!0,instant:!0,keys:new Set,touchX:0,touchY:0,get modal(){return Q.mode!=="play"}};let br,As,A2="",oc=0;function R2(){As=br=null,St.keys.clear(),St.touchX=St.touchY=0,re("knob").style.transform=""}function di(n){if(R2(),Q.mode=n,A2=n,re("screen").hidden=n==="play",re("hud").hidden=n!=="play",hi("displayHelp",""),St.moved=!0,n==="play"){re("viewControls").append(Wo),_d(),ba.focus({preventScroll:!0}),oc=0;return}re("screen").classList.toggle("inner",n!=="start"),re("menu").replaceChildren(),re("screen").scrollTop=0;const t=n==="pause"||n==="lost";re("chart").hidden=!t,t&&v2(re("full"),!0);const e=(l,f,u)=>{hi("kicker",l),hi("title",f),re("copy").innerHTML=u};function i(l,f,u){const h=document.createElement("button");h.id=l,h.textContent=f,h.onclick=u,re("menu").children.length||(h.className="primary"),re("menu").append(h)}const r=()=>{n==="start"&&$f(),di("play")},s=()=>{fv(),di("play")},o=()=>{$f(),di("play")},a=gd?"左のパッドで移動、右側をスワイプして視点を操作。":"WASD で移動、ドラッグか左右キーで視点を操作。";let c=!0;n==="start"?(Wp({...J0.find(l=>l.id==="garden"),yaw:.26,pitch:.093}),St.instant=!0,e("潜入任務　01","奪還作戦","<h2>一人で忍び込み、二人で帰る。</h2><p>西回廊を抜け、北の扉から地下牢へ。相棒のナギを救出し、村の井戸まで連れ帰ろう。</p><p>"+a+"右上の地図で敵の向きを確かめ、柱や荷箱の陰でやり過ごそう。</p>"),i("begin","潜入開始　→",r),i("help","操作方法",()=>di("manual"))):n==="pause"?(e("一時停止",o2(),"<p>"+C2()+"　／　"+xd()+"</p><p>金の点線は西回廊を経由する道。扉の先は柱廊の突き当たりを左へ。暗い地下通路を抜けたら、右の扉から四番の牢へ。</p><p>最後の記録　"+Yh()+"</p>"),i("resume","任務に戻る",r),i("help","操作方法",()=>di("guide")),i("retry","記録から",s),i("again","最初から",()=>di("confirm"))):n==="lost"?(e("再挑戦",Q.reason,(Q.clue?"<p>"+Q.clue+"</p>":"")+"<p>最後の記録　"+Yh()+"</p><p>"+(Q.back?"ナギは救出済み。二人で再開できます。":"低い箱の後ろではしゃがむと身を隠せます。敵が振り向くまで待つか、隣の通路を試しましょう。")+"</p>"),i("retry","記録から再開",s),i("help","操作方法",()=>di("tips"))):n==="won"?(c=!1,e("任務達成","二人で帰還","<h2>「ここからは、並んで帰ろう」</h2><p>ナギと井戸の前にたどり着いた。</p><p>所要時間　"+xd()+"　／　再挑戦　"+Q.retries+"回<br>押し返し　"+Q.escapes+"回　／　小鈴　"+Q.diversions+"回</p><b>"+(Q.seen+Q.retries+Q.escapes===0?"静かな帰還　◆":Q.escapes===0?"押し返しなしで帰還":"奪還成功")+"</b>"),i("again","もう一度遊ぶ",o)):n==="confirm"?(c=!1,e("任務の再開","最初から始める？","<p>今回の記録を消して、城門前からやり直します。</p>"),i("cancel","戻る",()=>di("pause")),i("fresh","最初から",o)):(c=!1,e("操作方法","動きを読む","<p>"+a+" "+(gd?"右上の地図で一時停止。":"上下キーで前後移動。I・K で上下を向き、M で地図と一時停止。F で全画面を切り替え。")+"</p><p><b>しゃがむ　C</b>　姿勢を低くして荷箱の陰に入る。低い梁もくぐれる。地図の赤い扇は敵の正面。橙色は視界の端で、真横でも見つかる。足音にも注意。敵は最後に見た場所（黄の輪）と、その先を調べる。</p><p><b>アクション　E</b>　扉を開ける、ナギを救出する。鉢合わせした時は往路と帰路に一度ずつ押し返せる。</p><p><b>小鈴　R</b>　足元の鈴を拾い、気づかれる前に使うと、近くの一人が鈴を調べに行く。<br><b>待て・呼ぶ　Q</b>　ナギは自分の歩いた道をたどる。合図で待機と合流を切り替える。</p>"),i("back","戻る",()=>di({manual:"start",guide:"pause",tips:"lost"}[n]))),re("help")?re("help").after(Wo):re("menu").append(Wo),re("notes").innerHTML=c?`<label><input id="assist" type="checkbox">警戒をゆるめる</label>
       <label>画質<select id="quality"><option value="light">軽量</option><option value="auto">標準</option><option value="high">高精細</option></select></label>
       <span role="group" aria-label="音の設定" style="display:inline-flex">
         <label><input type="checkbox" id="signals">発見音</label>
         <label><input type="checkbox" id="sound">環境音</label>
       </span>`:"",c&&(re("assist").checked=Q.assist,re("assist").onchange=l=>Q.assist=l.target.checked,re("quality").value=St.quality,re("quality").onchange=l=>{St.quality=l.target.value,a1(St.quality!=="light"),St.moved=!0},re("signals").checked=Ua,re("signals").onchange=l=>{Ua=l.target.checked,Ua&&_d()},re("sound").checked=c1,re("sound").onchange=async()=>{try{c1=await v9()}catch{re("sound").checked=!1}})}const C2=()=>Yx().replace("和田の牢","五番の牢").replace("拷問室","奥の小部屋"),Dc=n=>String(n).padStart(2,"0"),xd=()=>Dc(Math.floor(Q.seconds/60))+"分"+Dc(Math.floor(Q.seconds%60))+"秒";function _a(){St.modal||di("pause")}function vd(n){St.modal||(n(),St.moved=!0)}function b9(n){a1=n,a1(!0),y9(Wo,i=>{i&&_a(),hi("displayHelp",i),i&&re("displayHelp").scrollIntoView({block:"nearest"}),St.moved=!0}),di("start"),re("pause").onclick=re("mini").onclick=_a;const t={KeyE:Zh,KeyC:jh,KeyR:Kh,KeyQ:$h};for(const[i,r]of Object.entries({use:Zh,low:jh,lure:Kh,wait:$h}))re(i).onclick=()=>vd(r);window.addEventListener("keydown",i=>{if(!(i.ctrlKey||i.metaKey||i.altKey)){if(i.code==="KeyF"&&!Wo.hidden){i.repeat||Wo.click();return}if(!(i.code==="Escape"&&sc())){if(i.code==="Escape"||i.code==="KeyM"){i.repeat||(Q.mode==="pause"?di("play"):re("back")?re("back").click():_a());return}St.modal||(i.preventDefault(),St.keys.add(i.code),!i.repeat&&t[i.code]&&vd(t[i.code]))}}}),window.addEventListener("keyup",i=>St.keys.delete(i.code)),addEventListener("blur",()=>{R2(),_a()}),document.addEventListener("visibilitychange",()=>{document.hidden&&_a()}),ba.onpointerdown=i=>{St.modal||br||(br={id:i.pointerId,x:i.clientX,y:i.clientY},ba.setPointerCapture(i.pointerId))},ba.onpointermove=i=>{if(i.pointerId!==br?.id||St.modal)return;const r=Math.PI/Math.max(480,innerWidth*.76);it.yaw+=(i.clientX-br.x)*r,it.pitch=E2(it.pitch-(i.clientY-br.y)*r,1.35),Object.assign(br,{x:i.clientX,y:i.clientY}),St.moved=!0},ba.onlostpointercapture=i=>{i.pointerId===br?.id&&(br=null)};const e=re("stick");e.onpointerdown=i=>{As!=null||St.modal||(As=i.pointerId,e.setPointerCapture(As),e.onpointermove(i))},e.onpointermove=i=>{if(As!==i.pointerId||St.modal)return;const r=e.getBoundingClientRect(),s=i.clientX-r.left-r.width/2,o=i.clientY-r.top-r.height/2,a=r.width*.335,c=Math.max(Math.hypot(s,o),a);St.touchX=s/c,St.touchY=-o/c,re("knob").style.transform="translate("+St.touchX*a+"px,"+-St.touchY*a+"px)"},e.onlostpointercapture=i=>{As===i.pointerId&&(As=null,St.touchX=St.touchY=0,re("knob").style.transform="")}}function S9(n){if(Q.instant&&(T2=w2(),St.instant=St.moved=St.lighting=!0,Q.instant=!1),St.modal)return;const t=e=>Number(St.keys.has(e));it.yaw+=(t("ArrowRight")-t("ArrowLeft"))*n*1.92,it.pitch=E2(it.pitch+(t("KeyI")-t("KeyK"))*n*1.3,1.35),St.moved=!0}function w9(n,t){if(!St.modal){mv(n,t);const i=T2(Hi,Q.seconds);Ua&&i&&x9(i),Q.mode!==A2&&di(Q.mode)}const e=Q.seconds>=120?23:22+58/60;St.hour!==e&&(St.hour=e,St.lighting=!0),St.modal||(oc-=n,oc<=0&&(v2(re("radar")),oc=.083))}function V0(n,t,e,i=!1){const r=re(n);r.hidden=!e,e&&(r.dataset.name!==e&&(r.innerHTML="<kbd>"+t+"</kbd>"+e,r.dataset.name=e),r.classList.toggle("active",i))}function E9(){if(St.modal)return;const n=s2(),t=se(it,n.target),e=Bi(Fn(it,n.target)-it.yaw),i=22*3600+3480+Math.floor(Q.seconds);hi("stage",Q.back?"脱出":"潜入"),hi("clock",Dc(Math.floor(i/3600)%24)+":"+Dc(Math.floor(i/60)%60)),hi("place",C2()),re("mark").hidden=se(it,ve)<1.8&&Math.abs(Bi(Fn(it,ve)-it.yaw))<.32,hi("objective",it.floor>1.1?"一階の北回廊へ戻る":o2()),re("bearing").style.transform="rotate("+e+"rad)",hi("label",n.name+"　"+Math.max(1,Math.round(t))+" m"),re("contact").hidden=!Q.watch,re("rim").style.opacity=Q.alert,Q.watch&&(hi("alarm",Q.watch.name+"　"+(Q.watch.visibleTarget==="ナギ"?"ナギを":"")+(Q.watch.signal>0?"仲間に連絡":Q.watch.intent)),re("gauge").style.transform="scaleX("+Q.alert+")",re("contact").style.color=Q.alert>.5?"#ff9375":"#ffe3a2");const r=se(ve,it);hi("reserve","押し返し "+(Q.charge?"◆":"◇")+"　小鈴 "+Q.bells),hi("companion",Q.back?"ナギ "+(Q.hold?"待機":r>2.6?"移動中":"同行")+"　"+Math.round(r)+" m":"");const s=Q.back&&r>5&&!Q.hold?"ナギが追いつくのを待とう":Q.lowGate&&!Q.crouch?"低い梁　·　しゃがんでくぐる":Q.back&&Q.hold?"ナギが待機中　·　呼ぶと合流":Q.ttl>0?Q.notice:Q.back&&se(it,T9)<1.5?"ナギを待とう":"";hi("feed",s),V0("use","E",Q.near?.[1]),V0("low","C",Q.crouch?"立つ":"しゃがむ",Q.crouch),V0("wait","Q",Q.back?Q.hold?"呼ぶ":"待て":"",Q.hold),V0("lure","R",Q.bells?"小鈴":"")}const T9=ze[0],pu=document.querySelector("canvas");function mu(n){const t=document.querySelector("#loading");document.body.removeAttribute("data-ready"),t.querySelector("span").textContent=n,t.querySelector("div").hidden=!0}pu.addEventListener("webglcontextlost",n=>{n.preventDefault(),mu("描画が中断されました。ページを再読み込みしてください。")});pu.addEventListener("webglcontextcreationerror",()=>mu("WebGL 2 が利用できるブラウザーで開いてください。"));const bn=new U6({canvas:pu,antialias:!1,powerPreference:"high-performance"}),P2=bn.getContext(),Md=P2.getExtension("WEBGL_debug_renderer_info"),Lc=/SwiftShader|llvmpipe|software rasterizer/i.test(Md&&P2.getParameter(Md.UNMASKED_RENDERER_WEBGL));bn.toneMapping=Dd;bn.toneMappingExposure=1.05;const Ae=new pi(64,innerWidth/innerHeight,.05,320);Ae.layers.enable(1);const A9=new Ri(new N(ce.x-ce.half-.14,0,ce.z-.16),new N(ce.x+ce.half+.14,3.1,ce.z+.51)),[yd,bd]=ri(He.x,He.z),R9=new Ri(new N(yd-.83,.3,bd-.83),new N(yd+.83,2.68,bd+.83)),C9=new ae,bo=new ra,P9=r8(bn,Mn,Ae),Sd=o8(),D2=matchMedia("(pointer:coarse)").matches,l1=Lc||D2,D9=N8(Lc,D2);let ac;function L9(n){const t=En.smoothstep(n,In-.86,In+1.46)*(1-En.smoothstep(n,vc-.46,vc+1.56)),e=Math.abs(it.x-yt.x)<yt.half&&it.floor<1?En.smoothstep(it.z,yt.front-.76,yt.front+.1):0,i=En.clamp(2*Math.atan(.69/Ae.aspect)*180/Math.PI,ac,113),r=En.lerp(ac,78+11*En.smoothstep(it.pitch,.35,.83),t)+(Math.max(i,72)-ac)*e;Ae.fov!==r&&(Ae.fov=r,Ae.updateProjectionMatrix())}function L2(){Ae.aspect=innerWidth/innerHeight,ac=En.clamp(63+Math.max(1.38-Ae.aspect,0)*15,63,81),Ae.updateProjectionMatrix(),St.moved=!0}L2();addEventListener("resize",L2);function U9({pixels:n,maxRatio:t}){const e=Math.min(devicePixelRatio,t,Math.sqrt(n/(innerWidth*innerHeight))),i=Math.max(1,Math.floor(innerWidth*e)),r=Math.max(1,Math.floor(innerHeight*e));(i!==bn.domElement.width||r!==bn.domElement.height)&&bn.setSize(i,r,!1)}let U2;try{[U2]=await Promise.all([Ya("monitors.webp"),_x(l1),n8(bn,l1),Tv()])}catch(n){throw mu("素材を読み込めませんでした。再読み込みしてください。"),n}Ox();Dp(()=>{B1(at,j8),O8()});Mx(x8,_8,g8,I8,v8);const I9=Zv(l1);Uv();Fv();Dp(()=>B1(at,zv));xx(()=>B1(at,Gv));Ex();const N9=u9(U2),t0=new Gn,[F9,z9]=zr(ne.x,Vc);t0.position.set(F9,0,z9);Y1.position.copy(t0.position).negate();t0.add(Y1);Mn.add(t0);const wd=Hf.map((n,t)=>{const e=new Gn;return e.position.set(ce.x+(2*t-1)*ce.half,0,ce.z),n.position.copy(e.position).negate(),e.add(n),Mn.add(e),e});i8();Jv();const O9=p9();b9(I9);let gu=!1;window.addEventListener("gamepadconnected",()=>gu=!0);window.addEventListener("gamepaddisconnected",()=>gu=!1);let Ed=performance.now(),Td,$l=!1,G0=it.floor+1.64;const k9=Xx();let W0=0,Kl=!1;const Ad=(n,t)=>St.keys.has(n)||St.keys.has(t)?1:0;function So(n){if(document.hidden){requestAnimationFrame(So);return}const t=En.clamp((n-Ed)*.001,0,Lc?.21:.1);Ed=n,S9(t),Hx(St.modal?0:t)&&(St.moved=!0),H6(St.modal?0:t)&&(St.moved=!0),Px(St.modal?0:t)&&(St.moved=!0),t0.rotation.y=-Math.PI/2*En.smoothstep(ln.progress,0,1);let e=Ad("KeyW","ArrowUp")-Ad("KeyS","ArrowDown")+St.touchY,i=Number(St.keys.has("KeyD"))-Number(St.keys.has("KeyA"))+St.touchX;if(!St.modal&&gu){const f=navigator.getGamepads?.()[0];if(f?.mapping==="standard"){const u=h=>Math.sign(f.axes[h])*Math.max(0,Math.abs(f.axes[h])-.16)/.84;e-=u(1),i+=u(0),(u(2)||u(3))&&(it.yaw+=u(2)*2.29*t,it.pitch=En.clamp(it.pitch-u(3)*1.75*t,-1.45,1.46),St.moved=!0)}}St.modal&&(e=i=0);let r=0;if(e||i){const f=(Q.crouch?1.71:3.06)*t/Math.max(Math.hypot(e,i),1),u=Math.sin(it.yaw),h=Math.cos(it.yaw),{x:d,z:p}=it;hv((u*e+h*i)*f,(u*i-h*e)*f),r=Math.hypot(it.x-d,it.z-p)}const s=Math.PI/2*En.smoothstep(Ze.progress,0,1);wd[0].rotation.y=s,wd[1].rotation.y=-s,w9(t,r),(!St.modal||St.moved)&&O9(St.modal?0:t);const o=W0;W0=k9(r,t,St.instant),St.moved||=r>0||W0!==o,(St.moved||Kl)&&(Kl=Sd.update(it,t,St.instant));const a=it.floor+1.64-Q.eye*.69;G0=St.instant?a:En.damp(G0,a,18,t),Math.abs(G0-a)>.004&&(St.moved=!0),M9(n*.001);const c=St.quality==="high"&&!Lc;(c||St.playing)&&!St.modal&&(qc.value+=t);const l=c&&!St.modal&&n-So.drawn>45;if(St.moved||St.lighting||l||Kl){const f=D9(St.quality);f!==Td&&(yx(f.detail),Lp.value=f.effects===2,bn.shadowMap.needsUpdate=!0,Td=f);const[u,h]=ji(it.x,it.z);L9(h);const d=h>In-.5;(St.lighting||d!==Da.outside)&&Da(St.hour,bn,0,d),Ae.position.set(it.x,G0+W0,it.z),Ae.rotation.set(it.pitch,-it.yaw,0,"YXZ"),E9(),Ae.layers.set(0),Ae.layers.enable(1),Ae.layers.enable(5),Ae.updateMatrixWorld(),bo.setFromProjectionMatrix(C9.multiplyMatrices(Ae.projectionMatrix,Ae.matrixWorldInverse));const p=!!Qs(it.x,it.z),_=!p&&(it.z>ce.z||Math.abs(it.x-ce.x)<Vn+1.4)&&bo.intersectsBox(A9);(p||it.z<-22.5&&!_)&&So.drawn!==void 0?($l||=bn.shadowMap.needsUpdate,bn.shadowMap.needsUpdate=!1):$l&&(bn.shadowMap.needsUpdate=!0,$l=!1);const m=h>22||h>0&&Math.abs(u-He.x)<1.6+(30-h)*.31;h>29||m&&bo.intersectsBox(R9)||bn.shadowMap.needsUpdate&&it.z>-21?Ae.layers.enable(3):Ae.layers.disable(3),Ae.layers.enable(2),p?(Ae.layers.disable(0),Ae.layers.disable(5),Ae.layers.disable(3)):it.z>ce.z&&!Ze.progress||it.z>=0&&it.floor<1?Ae.layers.disable(2):(it.z>-21||it.z<-22.5&&!bn.shadowMap.needsUpdate)&&(_||(Ae.layers.disable(it.z>-21?2:0),it.z<=-21&&Ae.layers.disable(5))),Ae.layers.isEnabled(0)&&(h<29||bn.shadowMap.needsUpdate&&!Da.outside)?Ae.layers.enable(4):Ae.layers.disable(4),p&&a8(it,!Q.back,Q.back),N9.update(Ae,bo,it,St.hour,bn.shadowMap.needsUpdate),Tx(Ae,bo,bn.shadowMap.needsUpdate,h),U9(f),P9(f,Sd,bo),St.lighting=St.moved=St.instant=!1,So.drawn=n}requestAnimationFrame(So)}So(performance.now());requestAnimationFrame(()=>document.body.dataset.ready="true");
