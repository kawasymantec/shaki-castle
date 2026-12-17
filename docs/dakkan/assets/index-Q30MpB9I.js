(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const df="180",$p=0,Tu=1,Kp=2,Ld=1,Ud=2,bs=3,Fs=0,Jn=1,Rn=2,ir=0,No=1,fc=2,Au=3,Ru=4,Zp=5,Pr=100,Jp=101,Qp=102,t3=103,e3=104,n3=200,i3=201,s3=202,r3=203,t1=204,e1=205,o3=206,a3=207,c3=208,l3=209,f3=210,u3=211,h3=212,d3=213,p3=214,n1=0,i1=1,s1=2,qo=3,r1=4,o1=5,a1=6,c1=7,Id=0,m3=1,g3=2,sr=0,_3=1,x3=2,v3=3,Nd=4,M3=5,y3=6,b3=7,Cu="attached",S3="detached",Fd=300,Yo=301,jo=302,l1=303,f1=304,Fc=306,cr=1e3,Ir=1001,u1=1002,_i=1003,w3=1004,s0=1005,wi=1006,rl=1007,Qs=1008,Xi=1009,zd=1010,Od=1011,Na=1012,pf=1013,Wr=1014,rs=1015,Kr=1016,mf=1017,gf=1018,Fa=1020,kd=35902,Bd=35899,Hd=1021,Vd=1022,Ei=1023,za=1026,Oa=1027,_f=1028,xf=1029,Gd=1030,vf=1031,Mf=1033,Y0=33776,j0=33777,$0=33778,K0=33779,h1=35840,d1=35841,p1=35842,m1=35843,g1=36196,_1=37492,x1=37496,v1=37808,M1=37809,y1=37810,b1=37811,S1=37812,w1=37813,E1=37814,T1=37815,A1=37816,R1=37817,C1=37818,P1=37819,D1=37820,L1=37821,U1=36492,I1=36494,N1=36495,F1=36283,z1=36284,O1=36285,k1=36286,E3=3200,T3=3201,yf=0,A3=1,Cs="",Gn="srgb",$o="srgb-linear",uc="linear",Ne="srgb",io=7680,Pu=519,R3=512,C3=513,P3=514,Wd=515,D3=516,L3=517,U3=518,I3=519,Du=35044,Lu="300 es",os=2e3,hc=2001;class sa{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Uu=1234567;const wa=Math.PI/180,ka=180/Math.PI;function Zr(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[e&63|128]+kn[e>>8&255]+"-"+kn[e>>16&255]+kn[e>>24&255]+kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]).toLowerCase()}function xe(n,t,e){return Math.max(t,Math.min(e,n))}function bf(n,t){return(n%t+t)%t}function N3(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function F3(n,t,e){return n!==t?(e-n)/(t-n):0}function Ea(n,t,e){return(1-e)*n+e*t}function z3(n,t,e,i){return Ea(n,t,1-Math.exp(-e*i))}function O3(n,t=1){return t-Math.abs(bf(n,t*2)-t)}function k3(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function B3(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function H3(n,t){return n+Math.floor(Math.random()*(t-n+1))}function V3(n,t){return n+Math.random()*(t-n)}function G3(n){return n*(.5-Math.random())}function W3(n){n!==void 0&&(Uu=n);let t=Uu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function X3(n){return n*wa}function q3(n){return n*ka}function Y3(n){return(n&n-1)===0&&n!==0}function j3(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function $3(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function K3(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),f=o((t+i)/2),u=r((t-i)/2),h=o((t-i)/2),d=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*f,c*u,c*h,a*l);break;case"YZY":n.set(c*h,a*f,c*u,a*l);break;case"ZXZ":n.set(c*u,c*h,a*f,a*l);break;case"XZX":n.set(a*f,c*m,c*d,a*l);break;case"YXY":n.set(c*d,a*f,c*m,a*l);break;case"ZYZ":n.set(c*m,c*d,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ns(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Fe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const An={DEG2RAD:wa,RAD2DEG:ka,generateUUID:Zr,clamp:xe,euclideanModulo:bf,mapLinear:N3,inverseLerp:F3,lerp:Ea,damp:z3,pingpong:O3,smoothstep:k3,smootherstep:B3,randInt:H3,randFloat:V3,randFloatSpread:G3,seededRandom:W3,degToRad:X3,radToDeg:q3,isPowerOfTwo:Y3,ceilPowerOfTwo:j3,floorPowerOfTwo:$3,setQuaternionFromProperEuler:K3,normalize:Fe,denormalize:ns};class Nt{constructor(t=0,e=0){Nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pr{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],f=i[s+2],u=i[s+3];const h=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=u;return}if(a===1){t[e+0]=h,t[e+1]=d,t[e+2]=m,t[e+3]=_;return}if(u!==_||c!==h||l!==d||f!==m){let g=1-a;const p=c*h+l*d+f*m+u*_,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const E=Math.sqrt(y),b=Math.atan2(E,p*M);g=Math.sin(g*b)/E,a=Math.sin(a*b)/E}const v=a*M;if(c=c*g+h*v,l=l*g+d*v,f=f*g+m*v,u=u*g+_*v,g===1-a){const E=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=E,l*=E,f*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],f=i[s+3],u=r[o],h=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+f*u+c*d-l*h,t[e+1]=c*m+f*h+l*u-a*d,t[e+2]=l*m+f*d+a*h-c*u,t[e+3]=f*m-a*u-c*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(s/2),u=a(r/2),h=c(i/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=h*f*u+l*d*m,this._y=l*d*u-h*f*m,this._z=l*f*m+h*d*u,this._w=l*f*u-h*d*m;break;case"YXZ":this._x=h*f*u+l*d*m,this._y=l*d*u-h*f*m,this._z=l*f*m-h*d*u,this._w=l*f*u+h*d*m;break;case"ZXY":this._x=h*f*u-l*d*m,this._y=l*d*u+h*f*m,this._z=l*f*m+h*d*u,this._w=l*f*u-h*d*m;break;case"ZYX":this._x=h*f*u-l*d*m,this._y=l*d*u+h*f*m,this._z=l*f*m-h*d*u,this._w=l*f*u+h*d*m;break;case"YZX":this._x=h*f*u+l*d*m,this._y=l*d*u+h*f*m,this._z=l*f*m-h*d*u,this._w=l*f*u-h*d*m;break;case"XZY":this._x=h*f*u-l*d*m,this._y=l*d*u-h*f*m,this._z=l*f*m+h*d*u,this._w=l*f*u+h*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],u=e[10],h=i+a+u;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(f-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+f)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=i*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-i*l,this._z=r*f+o*l+i*c-s*a,this._w=o*f-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,a),u=Math.sin((1-e)*f)/l,h=Math.sin(e*f)/l;return this._w=o*u+this._w*h,this._x=i*u+this._x*h,this._y=s*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,i=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Iu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),f=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*f,this.y=i+c*f+a*l-r*u,this.z=s+c*u+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ol.copy(this).projectOnVector(t),this.sub(ol)}reflect(t){return this.sub(ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ol=new N,Iu=new pr;class _e{constructor(t,e,i,s,r,o,a,c,l){_e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],u=i[7],h=i[2],d=i[5],m=i[8],_=s[0],g=s[3],p=s[6],M=s[1],y=s[4],v=s[7],E=s[2],b=s[5],R=s[8];return r[0]=o*_+a*M+c*E,r[3]=o*g+a*y+c*b,r[6]=o*p+a*v+c*R,r[1]=l*_+f*M+u*E,r[4]=l*g+f*y+u*b,r[7]=l*p+f*v+u*R,r[2]=h*_+d*M+m*E,r[5]=h*g+d*y+m*b,r[8]=h*p+d*v+m*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-i*r*f+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],u=f*o-a*l,h=a*c-f*r,d=l*r-o*c,m=e*u+i*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(s*l-f*i)*_,t[2]=(a*i-s*o)*_,t[3]=h*_,t[4]=(f*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(al.makeScale(t,e)),this}rotate(t){return this.premultiply(al.makeRotation(-t)),this}translate(t,e){return this.premultiply(al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const al=new _e;function Xd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ba(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Z3(){const n=Ba("canvas");return n.style.display="block",n}const Nu={};function Ha(n){n in Nu||(Nu[n]=!0,console.warn(n))}function J3(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Fu=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zu=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Q3(){const n={enabled:!0,workingColorSpace:$o,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ne&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(s.r=Fo(s.r),s.g=Fo(s.g),s.b=Fo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cs?uc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ha("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ha("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[$o]:{primaries:t,whitePoint:i,transfer:uc,toXYZ:Fu,fromXYZ:zu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:t,whitePoint:i,transfer:Ne,toXYZ:Fu,fromXYZ:zu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}}),n}const Re=Q3();function Ds(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let so;class tm{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{so===void 0&&(so=Ba("canvas")),so.width=t.width,so.height=t.height;const s=so.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=so}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ba("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ds(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ds(e[i]/255)*255):e[i]=Ds(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let em=0;class Sf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Zr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(cl(s[o].image)):r.push(cl(s[o]))}else r=cl(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function cl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?tm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nm=0;const ll=new N;class Nn extends sa{constructor(t=Nn.DEFAULT_IMAGE,e=Nn.DEFAULT_MAPPING,i=Ir,s=Ir,r=wi,o=Qs,a=Ei,c=Xi,l=Nn.DEFAULT_ANISOTROPY,f=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Zr(),this.name="",this.source=new Sf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ll).x}get height(){return this.source.getSize(ll).y}get depth(){return this.source.getSize(ll).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case cr:t.x=t.x-Math.floor(t.x);break;case Ir:t.x=t.x<0?0:1;break;case u1:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case cr:t.y=t.y-Math.floor(t.y);break;case Ir:t.y=t.y<0?0:1;break;case u1:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Fd;Nn.DEFAULT_ANISOTROPY=1;class Le{constructor(t=0,e=0,i=0,s=1){Le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],f=c[4],u=c[8],h=c[1],d=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(f-h)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,v=(d+1)/2,E=(p+1)/2,b=(f+h)/4,R=(u+_)/4,A=(m+g)/4;return y>v&&y>E?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=b/i,r=R/i):v>E?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=b/s,r=A/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=R/r,s=A/r),this.set(i,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(h-f)*(h-f));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-_)/M,this.z=(h-f)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class im extends sa{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new Nn(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:wi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sf(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zs extends im{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class qd extends Nn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class sm extends Nn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ci{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pi):Pi.fromBufferAttribute(r,o),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),r0.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),r0.copy(i.boundingBox)),r0.applyMatrix4(t.matrixWorld),this.union(r0)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ua),o0.subVectors(this.max,ua),ro.subVectors(t.a,ua),oo.subVectors(t.b,ua),ao.subVectors(t.c,ua),Gs.subVectors(oo,ro),Ws.subVectors(ao,oo),vr.subVectors(ro,ao);let e=[0,-Gs.z,Gs.y,0,-Ws.z,Ws.y,0,-vr.z,vr.y,Gs.z,0,-Gs.x,Ws.z,0,-Ws.x,vr.z,0,-vr.x,-Gs.y,Gs.x,0,-Ws.y,Ws.x,0,-vr.y,vr.x,0];return!fl(e,ro,oo,ao,o0)||(e=[1,0,0,0,1,0,0,0,1],!fl(e,ro,oo,ao,o0))?!1:(a0.crossVectors(Gs,Ws),e=[a0.x,a0.y,a0.z],fl(e,ro,oo,ao,o0))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_s),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const _s=[new N,new N,new N,new N,new N,new N,new N,new N],Pi=new N,r0=new Ci,ro=new N,oo=new N,ao=new N,Gs=new N,Ws=new N,vr=new N,ua=new N,o0=new N,a0=new N,Mr=new N;function fl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Mr.fromArray(n,r);const a=s.x*Math.abs(Mr.x)+s.y*Math.abs(Mr.y)+s.z*Math.abs(Mr.z),c=t.dot(Mr),l=e.dot(Mr),f=i.dot(Mr);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const rm=new Ci,ha=new N,ul=new N;class mr{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):rm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ha.subVectors(t,this.center);const e=ha.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ha,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ul.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ha.copy(t.center).add(ul)),this.expandByPoint(ha.copy(t.center).sub(ul))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const xs=new N,hl=new N,c0=new N,Xs=new N,dl=new N,l0=new N,pl=new N;class wf{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=xs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xs.copy(this.origin).addScaledVector(this.direction,e),xs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){hl.copy(t).add(e).multiplyScalar(.5),c0.copy(e).sub(t).normalize(),Xs.copy(this.origin).sub(hl);const r=t.distanceTo(e)*.5,o=-this.direction.dot(c0),a=Xs.dot(this.direction),c=-Xs.dot(c0),l=Xs.lengthSq(),f=Math.abs(1-o*o);let u,h,d,m;if(f>0)if(u=o*c-a,h=o*a-c,m=r*f,u>=0)if(h>=-m)if(h<=m){const _=1/f;u*=_,h*=_,d=u*(u+o*h+2*a)+h*(o*u+h+2*c)+l}else h=r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*c)+l;else h=-r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*c)+l;else h<=-m?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+l):h<=m?(u=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+l);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hl).addScaledVector(c0,h),d}intersectSphere(t,e){xs.subVectors(t.center,this.origin);const i=xs.dot(this.direction),s=xs.dot(xs)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(i=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(i=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),f>=0?(r=(t.min.y-h.y)*f,o=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,o=(t.min.y-h.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-h.z)*u,c=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,c=(t.min.z-h.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,xs)!==null}intersectTriangle(t,e,i,s,r){dl.subVectors(e,t),l0.subVectors(i,t),pl.crossVectors(dl,l0);let o=this.direction.dot(pl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xs.subVectors(this.origin,t);const c=a*this.direction.dot(l0.crossVectors(Xs,l0));if(c<0)return null;const l=a*this.direction.dot(dl.cross(Xs));if(l<0||c+l>o)return null;const f=-a*Xs.dot(pl);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,i,s,r,o,a,c,l,f,u,h,d,m,_,g){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,f,u,h,d,m,_,g)}set(t,e,i,s,r,o,a,c,l,f,u,h,d,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=f,p[10]=u,p[14]=h,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/co.setFromMatrixColumn(t,0).length(),r=1/co.setFromMatrixColumn(t,1).length(),o=1/co.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const h=o*f,d=o*u,m=a*f,_=a*u;e[0]=c*f,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=h-_*l,e[9]=-a*c,e[2]=_-h*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){const h=c*f,d=c*u,m=l*f,_=l*u;e[0]=h+_*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*f,e[9]=-a,e[2]=d*a-m,e[6]=_+h*a,e[10]=o*c}else if(t.order==="ZXY"){const h=c*f,d=c*u,m=l*f,_=l*u;e[0]=h-_*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*f,e[9]=_-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const h=o*f,d=o*u,m=a*f,_=a*u;e[0]=c*f,e[4]=m*l-d,e[8]=h*l+_,e[1]=c*u,e[5]=_*l+h,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const h=o*c,d=o*l,m=a*c,_=a*l;e[0]=c*f,e[4]=_-h*u,e[8]=m*u+d,e[1]=u,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=d*u+m,e[10]=h-_*u}else if(t.order==="XZY"){const h=o*c,d=o*l,m=a*c,_=a*l;e[0]=c*f,e[4]=-u,e[8]=l*f,e[1]=h*u+_,e[5]=o*f,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*f,e[10]=_*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(om,t,am)}lookAt(t,e,i){const s=this.elements;return fi.subVectors(t,e),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),qs.crossVectors(i,fi),qs.lengthSq()===0&&(Math.abs(i.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),qs.crossVectors(i,fi)),qs.normalize(),f0.crossVectors(fi,qs),s[0]=qs.x,s[4]=f0.x,s[8]=fi.x,s[1]=qs.y,s[5]=f0.y,s[9]=fi.y,s[2]=qs.z,s[6]=f0.z,s[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],u=i[5],h=i[9],d=i[13],m=i[2],_=i[6],g=i[10],p=i[14],M=i[3],y=i[7],v=i[11],E=i[15],b=s[0],R=s[4],A=s[8],w=s[12],x=s[1],C=s[5],L=s[9],I=s[13],F=s[2],O=s[6],V=s[10],G=s[14],B=s[3],j=s[7],tt=s[11],rt=s[15];return r[0]=o*b+a*x+c*F+l*B,r[4]=o*R+a*C+c*O+l*j,r[8]=o*A+a*L+c*V+l*tt,r[12]=o*w+a*I+c*G+l*rt,r[1]=f*b+u*x+h*F+d*B,r[5]=f*R+u*C+h*O+d*j,r[9]=f*A+u*L+h*V+d*tt,r[13]=f*w+u*I+h*G+d*rt,r[2]=m*b+_*x+g*F+p*B,r[6]=m*R+_*C+g*O+p*j,r[10]=m*A+_*L+g*V+p*tt,r[14]=m*w+_*I+g*G+p*rt,r[3]=M*b+y*x+v*F+E*B,r[7]=M*R+y*C+v*O+E*j,r[11]=M*A+y*L+v*V+E*tt,r[15]=M*w+y*I+v*G+E*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],u=t[6],h=t[10],d=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*a*h+i*l*h+s*a*d-i*c*d)+_*(+e*c*d-e*l*h+r*o*h-s*o*d+s*l*f-r*c*f)+g*(+e*l*u-e*a*d-r*o*u+i*o*d+r*a*f-i*l*f)+p*(-s*a*f-e*c*u+e*a*h+s*o*u-i*o*h+i*c*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],u=t[9],h=t[10],d=t[11],m=t[12],_=t[13],g=t[14],p=t[15],M=u*g*l-_*h*l+_*c*d-a*g*d-u*c*p+a*h*p,y=m*h*l-f*g*l-m*c*d+o*g*d+f*c*p-o*h*p,v=f*_*l-m*u*l+m*a*d-o*_*d-f*a*p+o*u*p,E=m*u*c-f*_*c-m*a*h+o*_*h+f*a*g-o*u*g,b=e*M+i*y+s*v+r*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/b;return t[0]=M*R,t[1]=(_*h*r-u*g*r-_*s*d+i*g*d+u*s*p-i*h*p)*R,t[2]=(a*g*r-_*c*r+_*s*l-i*g*l-a*s*p+i*c*p)*R,t[3]=(u*c*r-a*h*r-u*s*l+i*h*l+a*s*d-i*c*d)*R,t[4]=y*R,t[5]=(f*g*r-m*h*r+m*s*d-e*g*d-f*s*p+e*h*p)*R,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*R,t[7]=(o*h*r-f*c*r+f*s*l-e*h*l-o*s*d+e*c*d)*R,t[8]=v*R,t[9]=(m*u*r-f*_*r-m*i*d+e*_*d+f*i*p-e*u*p)*R,t[10]=(o*_*r-m*a*r+m*i*l-e*_*l-o*i*p+e*a*p)*R,t[11]=(f*a*r-o*u*r-f*i*l+e*u*l+o*i*d-e*a*d)*R,t[12]=E*R,t[13]=(f*_*s-m*u*s+m*i*h-e*_*h-f*i*g+e*u*g)*R,t[14]=(m*a*s-o*_*s-m*i*c+e*_*c+o*i*g-e*a*g)*R,t[15]=(o*u*s-f*a*s+f*i*c-e*u*c-o*i*h+e*a*h)*R,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+i,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,u=a+a,h=r*l,d=r*f,m=r*u,_=o*f,g=o*u,p=a*u,M=c*l,y=c*f,v=c*u,E=i.x,b=i.y,R=i.z;return s[0]=(1-(_+p))*E,s[1]=(d+v)*E,s[2]=(m-y)*E,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(h+p))*b,s[6]=(g+M)*b,s[7]=0,s[8]=(m+y)*R,s[9]=(g-M)*R,s[10]=(1-(h+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=co.set(s[0],s[1],s[2]).length();const o=co.set(s[4],s[5],s[6]).length(),a=co.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Di.copy(this);const l=1/r,f=1/o,u=1/a;return Di.elements[0]*=l,Di.elements[1]*=l,Di.elements[2]*=l,Di.elements[4]*=f,Di.elements[5]*=f,Di.elements[6]*=f,Di.elements[8]*=u,Di.elements[9]*=u,Di.elements[10]*=u,e.setFromRotationMatrix(Di),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=os,c=!1){const l=this.elements,f=2*r/(e-t),u=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s);let m,_;if(c)m=r/(o-r),_=o*r/(o-r);else if(a===os)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===hc)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=os,c=!1){const l=this.elements,f=2/(e-t),u=2/(i-s),h=-(e+t)/(e-t),d=-(i+s)/(i-s);let m,_;if(c)m=1/(o-r),_=o/(o-r);else if(a===os)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===hc)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const co=new N,Di=new ce,om=new N(0,0,0),am=new N(1,1,1),qs=new N,f0=new N,fi=new N,Ou=new ce,ku=new pr;class qi{constructor(t=0,e=0,i=0,s=qi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ou,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ku.setFromEuler(this),this.setFromQuaternion(ku,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qi.DEFAULT_ORDER="XYZ";class Yd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let cm=0;const Bu=new N,lo=new pr,vs=new ce,u0=new N,da=new N,lm=new N,fm=new pr,Hu=new N(1,0,0),Vu=new N(0,1,0),Gu=new N(0,0,1),Wu={type:"added"},um={type:"removed"},fo={type:"childadded",child:null},ml={type:"childremoved",child:null};class xn extends sa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xn.DEFAULT_UP.clone();const t=new N,e=new qi,i=new pr,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new _e}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=xn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lo.setFromAxisAngle(t,e),this.quaternion.multiply(lo),this}rotateOnWorldAxis(t,e){return lo.setFromAxisAngle(t,e),this.quaternion.premultiply(lo),this}rotateX(t){return this.rotateOnAxis(Hu,t)}rotateY(t){return this.rotateOnAxis(Vu,t)}rotateZ(t){return this.rotateOnAxis(Gu,t)}translateOnAxis(t,e){return Bu.copy(t).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hu,t)}translateY(t){return this.translateOnAxis(Vu,t)}translateZ(t){return this.translateOnAxis(Gu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?u0.copy(t):u0.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vs.lookAt(da,u0,this.up):vs.lookAt(u0,da,this.up),this.quaternion.setFromRotationMatrix(vs),s&&(vs.extractRotation(s.matrixWorld),lo.setFromRotationMatrix(vs),this.quaternion.premultiply(lo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wu),fo.child=t,this.dispatchEvent(fo),fo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(um),ml.child=t,this.dispatchEvent(ml),ml.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vs.multiply(t.parent.matrixWorld)),t.applyMatrix4(vs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wu),fo.child=t,this.dispatchEvent(fo),fo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,t,lm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,fm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),u=o(t.shapes),h=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}xn.DEFAULT_UP=new N(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Li=new N,Ms=new N,gl=new N,ys=new N,uo=new N,ho=new N,Xu=new N,_l=new N,xl=new N,vl=new N,Ml=new Le,yl=new Le,bl=new Le;class Ni{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Li.subVectors(t,e),s.cross(Li);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Li.subVectors(s,e),Ms.subVectors(i,e),gl.subVectors(t,e);const o=Li.dot(Li),a=Li.dot(Ms),c=Li.dot(gl),l=Ms.dot(Ms),f=Ms.dot(gl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const h=1/u,d=(l*c-a*f)*h,m=(o*f-a*c)*h;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ys)===null?!1:ys.x>=0&&ys.y>=0&&ys.x+ys.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ys)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ys.x),c.addScaledVector(o,ys.y),c.addScaledVector(a,ys.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ml.setScalar(0),yl.setScalar(0),bl.setScalar(0),Ml.fromBufferAttribute(t,e),yl.fromBufferAttribute(t,i),bl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ml,r.x),o.addScaledVector(yl,r.y),o.addScaledVector(bl,r.z),o}static isFrontFacing(t,e,i,s){return Li.subVectors(i,e),Ms.subVectors(t,e),Li.cross(Ms).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),Ms.subVectors(this.a,this.b),Li.cross(Ms).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ni.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ni.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Ni.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Ni.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ni.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;uo.subVectors(s,i),ho.subVectors(r,i),_l.subVectors(t,i);const c=uo.dot(_l),l=ho.dot(_l);if(c<=0&&l<=0)return e.copy(i);xl.subVectors(t,s);const f=uo.dot(xl),u=ho.dot(xl);if(f>=0&&u<=f)return e.copy(s);const h=c*u-f*l;if(h<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(uo,o);vl.subVectors(t,r);const d=uo.dot(vl),m=ho.dot(vl);if(m>=0&&d<=m)return e.copy(r);const _=d*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(ho,a);const g=f*m-d*u;if(g<=0&&u-f>=0&&d-m>=0)return Xu.subVectors(r,s),a=(u-f)/(u-f+(d-m)),e.copy(s).addScaledVector(Xu,a);const p=1/(g+_+h);return o=_*p,a=h*p,e.copy(i).addScaledVector(uo,o).addScaledVector(ho,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ys={h:0,s:0,l:0},h0={h:0,s:0,l:0};function Sl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class yt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Re.workingColorSpace){return this.r=t,this.g=e,this.b=i,Re.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Re.workingColorSpace){if(t=bf(t,1),e=xe(e,0,1),i=xe(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Sl(o,r,t+1/3),this.g=Sl(o,r,t),this.b=Sl(o,r,t-1/3)}return Re.colorSpaceToWorking(this,s),this}setStyle(t,e=Gn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Gn){const i=jd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}copyLinearToSRGB(t){return this.r=Fo(t.r),this.g=Fo(t.g),this.b=Fo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Gn){return Re.workingToColorSpace(Bn.copy(this),t),Math.round(xe(Bn.r*255,0,255))*65536+Math.round(xe(Bn.g*255,0,255))*256+Math.round(xe(Bn.b*255,0,255))}getHexString(t=Gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.workingToColorSpace(Bn.copy(this),e);const i=Bn.r,s=Bn.g,r=Bn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=Re.workingColorSpace){return Re.workingToColorSpace(Bn.copy(this),e),t.r=Bn.r,t.g=Bn.g,t.b=Bn.b,t}getStyle(t=Gn){Re.workingToColorSpace(Bn.copy(this),t);const e=Bn.r,i=Bn.g,s=Bn.b;return t!==Gn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ys),this.setHSL(Ys.h+t,Ys.s+e,Ys.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ys),t.getHSL(h0);const i=Ea(Ys.h,h0.h,e),s=Ea(Ys.s,h0.s,e),r=Ea(Ys.l,h0.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new yt;yt.NAMES=jd;let hm=0;class Jr extends sa{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Zr(),this.name="",this.type="Material",this.blending=No,this.side=Fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=t1,this.blendDst=e1,this.blendEquation=Pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=qo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=io,this.stencilZFail=io,this.stencilZPass=io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==No&&(i.blending=this.blending),this.side!==Fs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==t1&&(i.blendSrc=this.blendSrc),this.blendDst!==e1&&(i.blendDst=this.blendDst),this.blendEquation!==Pr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==qo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==io&&(i.stencilFail=this.stencilFail),this.stencilZFail!==io&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==io&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class lr extends Jr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=Id,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ps=dm();function dm(){const n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}const r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,f=0;for(;(l&8388608)===0;)l<<=1,f-=8388608;l&=-8388609,f+=947912704,r[c]=l|f}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function ui(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=xe(n,-65504,65504),Ps.floatView[0]=n;const t=Ps.uint32View[0],e=t>>23&511;return Ps.baseTable[e]+((t&8388607)>>Ps.shiftTable[e])}function d0(n){const t=n>>10;return Ps.uint32View[0]=Ps.mantissaTable[Ps.offsetTable[t]+(n&1023)]+Ps.exponentTable[t],Ps.floatView[0]}const hn=new N,p0=new Nt;let pm=0;class qn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Du,this.updateRanges=[],this.gpuType=rs,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)p0.fromBufferAttribute(this,e),p0.applyMatrix3(t),this.setXY(e,p0.x,p0.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ns(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Fe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array),s=Fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Du&&(t.usage=this.usage),t}}class Ef extends qn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class $d extends qn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class mm extends qn{constructor(t,e,i){super(new Uint16Array(t),e,i),this.isFloat16BufferAttribute=!0}getX(t){let e=d0(this.array[t*this.itemSize]);return this.normalized&&(e=ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=ui(e),this}getY(t){let e=d0(this.array[t*this.itemSize+1]);return this.normalized&&(e=ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=ui(e),this}getZ(t){let e=d0(this.array[t*this.itemSize+2]);return this.normalized&&(e=ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=ui(e),this}getW(t){let e=d0(this.array[t*this.itemSize+3]);return this.normalized&&(e=ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=ui(e),this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array)),this.array[t+0]=ui(e),this.array[t+1]=ui(i),this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array),s=Fe(s,this.array)),this.array[t+0]=ui(e),this.array[t+1]=ui(i),this.array[t+2]=ui(s),this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),i=Fe(i,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.array[t+0]=ui(e),this.array[t+1]=ui(i),this.array[t+2]=ui(s),this.array[t+3]=ui(r),this}}class we extends qn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let gm=0;const bi=new ce,wl=new xn,po=new N,hi=new Ci,pa=new Ci,bn=new N;class un extends sa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xd(t)?$d:Ef)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new _e().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,e,i){return bi.makeTranslation(t,e,i),this.applyMatrix4(bi),this}scale(t,e,i){return bi.makeScale(t,e,i),this.applyMatrix4(bi),this}lookAt(t){return wl.lookAt(t),wl.updateMatrix(),this.applyMatrix4(wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new we(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const i=this.boundingSphere.center;if(hi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];pa.setFromBufferAttribute(a),this.morphTargetsRelative?(bn.addVectors(hi.min,pa.min),hi.expandByPoint(bn),bn.addVectors(hi.max,pa.max),hi.expandByPoint(bn)):(hi.expandByPoint(pa.min),hi.expandByPoint(pa.max))}hi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)bn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(bn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)bn.fromBufferAttribute(a,l),c&&(po.fromBufferAttribute(t,l),bn.add(po)),s=Math.max(s,i.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new N,c[A]=new N;const l=new N,f=new N,u=new N,h=new Nt,d=new Nt,m=new Nt,_=new N,g=new N;function p(A,w,x){l.fromBufferAttribute(i,A),f.fromBufferAttribute(i,w),u.fromBufferAttribute(i,x),h.fromBufferAttribute(r,A),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,x),f.sub(l),u.sub(l),d.sub(h),m.sub(h);const C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(_.copy(f).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(f,-m.x).multiplyScalar(C),a[A].add(_),a[w].add(_),a[x].add(_),c[A].add(g),c[w].add(g),c[x].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,w=M.length;A<w;++A){const x=M[A],C=x.start,L=x.count;for(let I=C,F=C+L;I<F;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const y=new N,v=new N,E=new N,b=new N;function R(A){E.fromBufferAttribute(s,A),b.copy(E);const w=a[A];y.copy(w),y.sub(E.multiplyScalar(E.dot(w))).normalize(),v.crossVectors(b,w);const C=v.dot(c[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,C)}for(let A=0,w=M.length;A<w;++A){const x=M[A],C=x.start,L=x.count;for(let I=C,F=C+L;I<F;I+=3)R(t.getX(I+0)),R(t.getX(I+1)),R(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);const s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,f=new N,u=new N;if(t)for(let h=0,d=t.count;h<d;h+=3){const m=t.getX(h+0),_=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),a.add(f),c.add(f),l.add(f),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)bn.fromBufferAttribute(t,e),bn.normalize(),t.setXYZ(e,bn.x,bn.y,bn.z)}toNonIndexed(){function t(a,c){const l=a.array,f=a.itemSize,u=a.normalized,h=new l.constructor(c.length*f);let d=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*f;for(let p=0;p<f;p++)h[m++]=l[d++]}return new qn(h,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new un,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let f=0,u=l.length;f<u;f++){const h=l[f],d=t(h,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let u=0,h=l.length;u<h;u++){const d=l[u];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const f=s[l];this.setAttribute(l,f.clone(e))}const r=t.morphAttributes;for(const l in r){const f=[],u=r[l];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,f=o.length;l<f;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qu=new ce,yr=new wf,m0=new mr,Yu=new N,g0=new N,_0=new N,x0=new N,El=new N,v0=new N,ju=new N,M0=new N;class Ke extends xn{constructor(t=new un,e=new lr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){v0.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const f=a[c],u=r[c];f!==0&&(El.fromBufferAttribute(u,t),o?v0.addScaledVector(El,f):v0.addScaledVector(El.sub(e),f))}e.add(v0)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),m0.copy(i.boundingSphere),m0.applyMatrix4(r),yr.copy(t.ray).recast(t.near),!(m0.containsPoint(yr.origin)===!1&&(yr.intersectSphere(m0,Yu)===null||yr.origin.distanceToSquared(Yu)>(t.far-t.near)**2))&&(qu.copy(r).invert(),yr.copy(t.ray).applyMatrix4(qu),!(i.boundingBox!==null&&yr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,yr)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=h.length;m<_;m++){const g=h[m],p=o[g.materialIndex],M=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,E=y;v<E;v+=3){const b=a.getX(v),R=a.getX(v+1),A=a.getX(v+2);s=y0(this,p,t,i,l,f,u,b,R,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const M=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=y0(this,o,t,i,l,f,u,M,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=h.length;m<_;m++){const g=h[m],p=o[g.materialIndex],M=Math.max(g.start,d.start),y=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,E=y;v<E;v+=3){const b=v,R=v+1,A=v+2;s=y0(this,p,t,i,l,f,u,b,R,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const M=g,y=g+1,v=g+2;s=y0(this,o,t,i,l,f,u,M,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function _m(n,t,e,i,s,r,o,a){let c;if(t.side===Jn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Fs,a),c===null)return null;M0.copy(a),M0.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(M0);return l<e.near||l>e.far?null:{distance:l,point:M0.clone(),object:n}}function y0(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,g0),n.getVertexPosition(c,_0),n.getVertexPosition(l,x0);const f=_m(n,t,e,i,g0,_0,x0,ju);if(f){const u=new N;Ni.getBarycoord(ju,g0,_0,x0,u),s&&(f.uv=Ni.getInterpolatedAttribute(s,a,c,l,u,new Nt)),r&&(f.uv1=Ni.getInterpolatedAttribute(r,a,c,l,u,new Nt)),o&&(f.normal=Ni.getInterpolatedAttribute(o,a,c,l,u,new N),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new N,materialIndex:0};Ni.getNormal(g0,_0,x0,h.normal),f.face=h,f.barycoord=u}return f}class ms extends un{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],f=[],u=[];let h=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(f,3)),this.setAttribute("uv",new we(u,2));function m(_,g,p,M,y,v,E,b,R,A,w){const x=v/R,C=E/A,L=v/2,I=E/2,F=b/2,O=R+1,V=A+1;let G=0,B=0;const j=new N;for(let tt=0;tt<V;tt++){const rt=tt*C-I;for(let Ct=0;Ct<O;Ct++){const At=Ct*x-L;j[_]=At*M,j[g]=rt*y,j[p]=F,l.push(j.x,j.y,j.z),j[_]=0,j[g]=0,j[p]=b>0?1:-1,f.push(j.x,j.y,j.z),u.push(Ct/R),u.push(1-tt/A),G+=1}}for(let tt=0;tt<A;tt++)for(let rt=0;rt<R;rt++){const Ct=h+rt+O*tt,At=h+rt+O*(tt+1),kt=h+(rt+1)+O*(tt+1),$t=h+(rt+1)+O*tt;c.push(Ct,At,$t),c.push(At,kt,$t),B+=6}a.addGroup(d,B,w),d+=B,h+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ms(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ko(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function jn(n){const t={};for(let e=0;e<n.length;e++){const i=Ko(n[e]);for(const s in i)t[s]=i[s]}return t}function xm(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Kd(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}const Zd={clone:Ko,merge:jn};var vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qn extends Jr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vm,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ko(t.uniforms),this.uniformsGroups=xm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Jd extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=os,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const js=new N,$u=new Nt,Ku=new Nt;class mi extends Jd{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ka*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ka*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(js.x,js.y).multiplyScalar(-t/js.z),js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(js.x,js.y).multiplyScalar(-t/js.z)}getViewSize(t,e){return this.getViewBounds(t,$u,Ku),e.subVectors(Ku,$u)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(wa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const mo=-90,go=1;class ym extends xn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new mi(mo,go,t,e);s.layers=this.layers,this.add(s);const r=new mi(mo,go,t,e);r.layers=this.layers,this.add(r);const o=new mi(mo,go,t,e);o.layers=this.layers,this.add(o);const a=new mi(mo,go,t,e);a.layers=this.layers,this.add(a);const c=new mi(mo,go,t,e);c.layers=this.layers,this.add(c);const l=new mi(mo,go,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===os)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===hc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(u,h,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Qd extends Nn{constructor(t=[],e=Yo,i,s,r,o,a,c,l,f){super(t,e,i,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class bm extends zs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Qd(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ms(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Ko(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jn,blending:ir});r.uniforms.tEquirect.value=e;const o=new Ke(s,r),a=e.minFilter;return e.minFilter===Qs&&(e.minFilter=wi),new ym(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class Xn extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Sm={type:"move"};class Tl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,i),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&h>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Xn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Tf{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new yt(t),this.density=e}clone(){return new Tf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class t2 extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Zu=new N,Ju=new Le,Qu=new Le,wm=new N,th=new ce,b0=new N,Al=new mr,eh=new ce,Rl=new wf;class Em extends Ke{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cu,this.bindMatrix=new ce,this.bindMatrixInverse=new ce,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ci),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,b0),this.boundingBox.expandByPoint(b0)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new mr),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,b0),this.boundingSphere.expandByPoint(b0)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Al.copy(this.boundingSphere),Al.applyMatrix4(s),t.ray.intersectsSphere(Al)!==!1&&(eh.copy(s).invert(),Rl.copy(t.ray).applyMatrix4(eh),!(this.boundingBox!==null&&Rl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Rl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Le,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Cu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===S3?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,s=this.geometry;Ju.fromBufferAttribute(s.attributes.skinIndex,t),Qu.fromBufferAttribute(s.attributes.skinWeight,t),Zu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=Qu.getComponent(r);if(o!==0){const a=Ju.getComponent(r);th.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(wm.copy(Zu).applyMatrix4(th),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class e2 extends xn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class zc extends Nn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=_i,f=_i,u,h){super(null,o,a,c,l,f,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const nh=new ce,Tm=new ce;class Af{constructor(t=[],e=[]){this.uuid=Zr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ce)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new ce;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:Tm;nh.multiplyMatrices(a,e[r]),nh.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Af(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new zc(e,t,t,Ei,rs);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){const r=t.bones[i];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new e2),this.bones.push(o),this.boneInverses.push(new ce().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const o=e[s];t.bones.push(o.uuid);const a=i[s];t.boneInverses.push(a.toArray())}return t}}class ih extends qn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Cl=new N,Am=new N,Rm=new _e;class $s{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Cl.subVectors(i,e).cross(Am.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Cl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Rm.getNormalMatrix(t),s=this.coplanarPoint(Cl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const br=new mr,Cm=new Nt(.5,.5),S0=new N;class ra{constructor(t=new $s,e=new $s,i=new $s,s=new $s,r=new $s,o=new $s){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=os,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],u=r[5],h=r[6],d=r[7],m=r[8],_=r[9],g=r[10],p=r[11],M=r[12],y=r[13],v=r[14],E=r[15];if(s[0].setComponents(l-o,d-f,p-m,E-M).normalize(),s[1].setComponents(l+o,d+f,p+m,E+M).normalize(),s[2].setComponents(l+a,d+u,p+_,E+y).normalize(),s[3].setComponents(l-a,d-u,p-_,E-y).normalize(),i)s[4].setComponents(c,h,g,v).normalize(),s[5].setComponents(l-c,d-h,p-g,E-v).normalize();else if(s[4].setComponents(l-c,d-h,p-g,E-v).normalize(),e===os)s[5].setComponents(l+c,d+h,p+g,E+v).normalize();else if(e===hc)s[5].setComponents(c,h,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(t){br.center.set(0,0,0);const e=Cm.distanceTo(t.center);return br.radius=.7071067811865476+e,br.applyMatrix4(t.matrixWorld),this.intersectsSphere(br)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(S0.x=s.normal.x>0?t.max.x:t.min.x,S0.y=s.normal.y>0?t.max.y:t.min.y,S0.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(S0)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Pm extends Jr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const sh=new ce,B1=new wf,w0=new mr,E0=new N;class Dm extends xn{constructor(t=new un,e=new Pm){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),w0.copy(i.boundingSphere),w0.applyMatrix4(s),w0.radius+=r,t.ray.intersectsSphere(w0)===!1)return;sh.copy(s).invert(),B1.copy(t.ray).applyMatrix4(sh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){const h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=h,_=d;m<_;m++){const g=l.getX(m);E0.fromBufferAttribute(u,g),rh(E0,g,c,s,t,e,this)}}else{const h=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=h,_=d;m<_;m++)E0.fromBufferAttribute(u,m),rh(E0,m,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function rh(n,t,e,i,s,r,o){const a=B1.distanceSqToPoint(n);if(a<e){const c=new N;B1.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Rf extends Nn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cf extends Nn{constructor(t,e,i=Wr,s,r,o,a=_i,c=_i,l,f=za,u=1){if(f!==za&&f!==Oa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:u};super(h,s,r,o,a,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sf(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class n2 extends Nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Pf extends un{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new N,f=new Nt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){const d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[h]/t+1)/2,f.y=(o[h+1]/t+1)/2,c.push(f.x,f.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(a,3)),this.setAttribute("uv",new we(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pf(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ds extends un{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const f=[],u=[],h=[],d=[];let m=0;const _=[],g=i/2;let p=0;M(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(d,2));function M(){const v=new N,E=new N;let b=0;const R=(e-t)/i;for(let A=0;A<=r;A++){const w=[],x=A/r,C=x*(e-t)+t;for(let L=0;L<=s;L++){const I=L/s,F=I*c+a,O=Math.sin(F),V=Math.cos(F);E.x=C*O,E.y=-x*i+g,E.z=C*V,u.push(E.x,E.y,E.z),v.set(O,R,V).normalize(),h.push(v.x,v.y,v.z),d.push(I,1-x),w.push(m++)}_.push(w)}for(let A=0;A<s;A++)for(let w=0;w<r;w++){const x=_[w][A],C=_[w+1][A],L=_[w+1][A+1],I=_[w][A+1];(t>0||w!==0)&&(f.push(x,C,I),b+=3),(e>0||w!==r-1)&&(f.push(C,L,I),b+=3)}l.addGroup(p,b,0),p+=b}function y(v){const E=m,b=new Nt,R=new N;let A=0;const w=v===!0?t:e,x=v===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,g*x,0),h.push(0,x,0),d.push(.5,.5),m++;const C=m;for(let L=0;L<=s;L++){const F=L/s*c+a,O=Math.cos(F),V=Math.sin(F);R.x=w*V,R.y=g*x,R.z=w*O,u.push(R.x,R.y,R.z),h.push(0,x,0),b.x=O*.5+.5,b.y=V*.5*x+.5,d.push(b.x,b.y),m++}for(let L=0;L<s;L++){const I=E+L,F=C+L;v===!0?f.push(F,F+1,I):f.push(F+1,F,I),A+=3}l.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ds(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bs{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const f=i[s],h=i[s+1]-f,d=(o-f)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Nt:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new N,s=[],r=[],o=[],a=new N,c=new ce;for(let d=0;d<=t;d++){const m=d/t;s[d]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE;const f=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=l&&(l=f,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),h<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(xe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(xe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class i2 extends Bs{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Nt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*f-d*u+this.aX,l=h*u+d*f+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Lm extends i2{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Df(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,u){let h=(o-r)/l-(a-r)/(l+f)+(a-o)/f,d=(a-o)/f-(c-o)/(f+u)+(c-a)/u;h*=f,d*=f,s(o,a,h,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const T0=new N,Pl=new Df,Dl=new Df,Ll=new Df;class Lf extends Bs{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(T0.subVectors(s[0],s[1]).add(s[0]),l=T0);const u=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(T0.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=T0),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Pl.initNonuniformCatmullRom(l.x,u.x,h.x,f.x,m,_,g),Dl.initNonuniformCatmullRom(l.y,u.y,h.y,f.y,m,_,g),Ll.initNonuniformCatmullRom(l.z,u.z,h.z,f.z,m,_,g)}else this.curveType==="catmullrom"&&(Pl.initCatmullRom(l.x,u.x,h.x,f.x,this.tension),Dl.initCatmullRom(l.y,u.y,h.y,f.y,this.tension),Ll.initCatmullRom(l.z,u.z,h.z,f.z,this.tension));return i.set(Pl.calc(c),Dl.calc(c),Ll.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function oh(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Um(n,t){const e=1-n;return e*e*t}function Im(n,t){return 2*(1-n)*n*t}function Nm(n,t){return n*n*t}function Ta(n,t,e,i){return Um(n,t)+Im(n,e)+Nm(n,i)}function Fm(n,t){const e=1-n;return e*e*e*t}function zm(n,t){const e=1-n;return 3*e*e*n*t}function Om(n,t){return 3*(1-n)*n*n*t}function km(n,t){return n*n*n*t}function Aa(n,t,e,i,s){return Fm(n,t)+zm(n,e)+Om(n,i)+km(n,s)}class Bm extends Bs{constructor(t=new Nt,e=new Nt,i=new Nt,s=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Nt){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Aa(t,s.x,r.x,o.x,a.x),Aa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hm extends Bs{constructor(t=new N,e=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new N){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Aa(t,s.x,r.x,o.x,a.x),Aa(t,s.y,r.y,o.y,a.y),Aa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Vm extends Bs{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gm extends Bs{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wm extends Bs{constructor(t=new Nt,e=new Nt,i=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Nt){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ta(t,s.x,r.x,o.x),Ta(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class s2 extends Bs{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ta(t,s.x,r.x,o.x),Ta(t,s.y,r.y,o.y),Ta(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xm extends Bs{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(oh(a,c.x,l.x,f.x,u.x),oh(a,c.y,l.y,f.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new Nt().fromArray(s))}return this}}var qm=Object.freeze({__proto__:null,ArcCurve:Lm,CatmullRomCurve3:Lf,CubicBezierCurve:Bm,CubicBezierCurve3:Hm,EllipseCurve:i2,LineCurve:Vm,LineCurve3:Gm,QuadraticBezierCurve:Wm,QuadraticBezierCurve3:s2,SplineCurve:Xm});class dc extends un{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=xe(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],f=1/e,u=new N,h=new Nt,d=new N,m=new N,_=new N;let g=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-g,d.z=p*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(m)}for(let M=0;M<=e;M++){const y=i+M*f*s,v=Math.sin(y),E=Math.cos(y);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*v,u.y=t[b].y,u.z=t[b].x*E,o.push(u.x,u.y,u.z),h.x=M/e,h.y=b/(t.length-1),a.push(h.x,h.y);const R=c[3*b+0]*v,A=c[3*b+1],w=c[3*b+0]*E;l.push(R,A,w)}}for(let M=0;M<e;M++)for(let y=0;y<t.length-1;y++){const v=y+M*t.length,E=v,b=v+t.length,R=v+t.length+1,A=v+1;r.push(E,b,A),r.push(R,A,b)}this.setIndex(r),this.setAttribute("position",new we(o,3)),this.setAttribute("uv",new we(a,2)),this.setAttribute("normal",new we(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dc(t.points,t.segments,t.phiStart,t.phiLength)}}class xi extends un{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,f=c+1,u=t/a,h=e/c,d=[],m=[],_=[],g=[];for(let p=0;p<f;p++){const M=p*h-o;for(let y=0;y<l;y++){const v=y*u-r;m.push(v,-M,0),_.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){const y=M+l*p,v=M+l*(p+1),E=M+1+l*(p+1),b=M+1+l*p;d.push(y,v,b),d.push(v,E,b)}this.setIndex(d),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(_,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ja extends un{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const f=[],u=new N,h=new N,d=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){const M=[],y=p/i;let v=0;p===0&&o===0?v=.5/e:p===i&&c===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){const b=E/e;u.x=-t*Math.cos(s+b*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+b*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),h.copy(u).normalize(),_.push(h.x,h.y,h.z),g.push(b+v,1-y),M.push(l++)}f.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){const y=f[p][M+1],v=f[p][M],E=f[p+1][M],b=f[p+1][M+1];(p!==0||o>0)&&d.push(y,v,b),(p!==i-1||c<Math.PI)&&d.push(v,E,b)}this.setIndex(d),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(_,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ja(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class pc extends un{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],f=new N,u=new N,h=new N;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){const _=m/s*r,g=d/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),h.subVectors(u,f).normalize(),c.push(h.x,h.y,h.z),l.push(m/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){const _=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,M=(s+1)*d+m;o.push(_,g,M),o.push(g,p,M)}this.setIndex(o),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Oc extends un{constructor(t=new s2(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new N,c=new N,l=new Nt;let f=new N;const u=[],h=[],d=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(d,2));function _(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),M(),p()}function g(y){f=t.getPointAt(y/e,f);const v=o.normals[y],E=o.binormals[y];for(let b=0;b<=s;b++){const R=b/s*Math.PI*2,A=Math.sin(R),w=-Math.cos(R);c.x=w*v.x+A*E.x,c.y=w*v.y+A*E.y,c.z=w*v.z+A*E.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=f.x+i*c.x,a.y=f.y+i*c.y,a.z=f.z+i*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){const E=(s+1)*(y-1)+(v-1),b=(s+1)*y+(v-1),R=(s+1)*y+v,A=(s+1)*(y-1)+v;m.push(E,b,A),m.push(b,R,A)}}function M(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)l.x=y/e,l.y=v/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Oc(new qm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class mc extends Jr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yf,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ym extends Jr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=E3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class jm extends Jr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class $m extends Jr{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new yt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yf,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Ul={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Km{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){const u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=l.length;u<h;u+=2){const d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Zm=new Km;class Uf{constructor(t){this.manager=t!==void 0?t:Zm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Uf.DEFAULT_MATERIAL_NAME="__DEFAULT";const _o=new WeakMap;class Jm extends Uf{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Ul.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=_o.get(o);u===void 0&&(u=[],_o.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=Ba("img");function c(){f(),e&&e(this);const u=_o.get(this)||[];for(let h=0;h<u.length;h++){const d=u[h];d.onLoad&&d.onLoad(this)}_o.delete(this),r.manager.itemEnd(t)}function l(u){f(),s&&s(u),Ul.remove(`image:${t}`);const h=_o.get(this)||[];for(let d=0;d<h.length;d++){const m=h[d];m.onError&&m.onError(u)}_o.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ul.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class Qm extends Uf{constructor(t){super(t)}load(t,e,i,s){const r=new Nn,o=new Jm(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class r2 extends xn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class t4 extends r2{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Il=new ce,ah=new N,ch=new N;class e4{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=Xi,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ra,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;ah.setFromMatrixPosition(t.matrixWorld),e.position.copy(ah),ch.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ch),e.updateMatrixWorld(),Il.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Il,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Il)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class If extends Jd{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class n4 extends e4{constructor(){super(new If(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class i4 extends r2{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new n4}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class s4 extends un{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class r4 extends mi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function lh(n,t,e,i){const s=o4(i);switch(e){case Hd:return n*t;case _f:return n*t/s.components*s.byteLength;case xf:return n*t/s.components*s.byteLength;case Gd:return n*t*2/s.components*s.byteLength;case vf:return n*t*2/s.components*s.byteLength;case Vd:return n*t*3/s.components*s.byteLength;case Ei:return n*t*4/s.components*s.byteLength;case Mf:return n*t*4/s.components*s.byteLength;case Y0:case j0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $0:case K0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case d1:case m1:return Math.max(n,16)*Math.max(t,8)/4;case h1:case p1:return Math.max(n,8)*Math.max(t,8)/2;case g1:case _1:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case x1:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case v1:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case M1:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case y1:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case b1:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case S1:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case w1:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case E1:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case T1:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case A1:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case R1:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case C1:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case P1:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case D1:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case L1:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case U1:case I1:case N1:return Math.ceil(n/4)*Math.ceil(t/4)*16;case F1:case z1:return Math.ceil(n/4)*Math.ceil(t/4)*8;case O1:case k1:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function o4(n){switch(n){case Xi:case zd:return{byteLength:1,components:1};case Na:case Od:case Kr:return{byteLength:2,components:1};case mf:case gf:return{byteLength:2,components:4};case Wr:case pf:case rs:return{byteLength:4,components:1};case kd:case Bd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:df}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=df);function o2(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function a4(n){const t=new WeakMap;function e(a,c){const l=a.array,f=a.usage,u=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,f),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const f=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,f);else{u.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<u.length;d++){const m=u[h],_=u[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++h,u[h]=_)}u.length=h+1;for(let d=0,m=u.length;d<m;d++){const _=u[d];n.bufferSubData(l,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var c4=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l4=`#ifdef USE_ALPHAHASH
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
#endif`,f4=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u4=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h4=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d4=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p4=`#ifdef USE_AOMAP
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
#endif`,m4=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g4=`#ifdef USE_BATCHING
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
#endif`,_4=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x4=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v4=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M4=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y4=`#ifdef USE_IRIDESCENCE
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
#endif`,b4=`#ifdef USE_BUMPMAP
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
#endif`,S4=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w4=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E4=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T4=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A4=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,R4=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,C4=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,P4=`#if defined( USE_COLOR_ALPHA )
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
#endif`,D4=`#define PI 3.141592653589793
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
} // validated`,L4=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,U4=`vec3 transformedNormal = objectNormal;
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
#endif`,I4=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N4=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F4=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z4=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O4="gl_FragColor = linearToOutputTexel( gl_FragColor );",k4=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B4=`#ifdef USE_ENVMAP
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
#endif`,H4=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,V4=`#ifdef USE_ENVMAP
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
#endif`,G4=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W4=`#ifdef USE_ENVMAP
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
#endif`,X4=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q4=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y4=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j4=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$4=`#ifdef USE_GRADIENTMAP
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
}`,K4=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z4=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J4=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q4=`uniform bool receiveShadow;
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
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rg=`PhysicalMaterial material;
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
#endif`,og=`struct PhysicalMaterial {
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
}`,ag=`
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
#endif`,cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_g=`#if defined( USE_POINTS_UV )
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
#endif`,xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`#ifdef USE_MORPHTARGETS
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
#endif`,wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pg=`#ifdef USE_NORMALMAP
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
#endif`,Dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ig=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qg=`float getShadowMask() {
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
}`,Yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,$g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,Zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t5=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e5=`#ifdef USE_TRANSMISSION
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
#endif`,n5=`#ifdef USE_TRANSMISSION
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
#endif`,i5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o5=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const a5=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c5=`uniform sampler2D t2D;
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
}`,l5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f5=`#ifdef ENVMAP_TYPE_CUBE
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
}`,u5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h5=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d5=`#include <common>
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
}`,p5=`#if DEPTH_PACKING == 3200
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
}`,m5=`#define DISTANCE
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
}`,g5=`#define DISTANCE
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
}`,_5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x5=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v5=`uniform float scale;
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
}`,M5=`uniform vec3 diffuse;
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
}`,y5=`#include <common>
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
}`,b5=`uniform vec3 diffuse;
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
}`,S5=`#define LAMBERT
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
}`,w5=`#define LAMBERT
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
}`,E5=`#define MATCAP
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
}`,T5=`#define MATCAP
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
}`,A5=`#define NORMAL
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
}`,R5=`#define NORMAL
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
}`,C5=`#define PHONG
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
}`,P5=`#define PHONG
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
}`,D5=`#define STANDARD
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
}`,L5=`#define STANDARD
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
}`,U5=`#define TOON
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
}`,I5=`#define TOON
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
}`,N5=`uniform float size;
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
}`,F5=`uniform vec3 diffuse;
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
}`,z5=`#include <common>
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
}`,O5=`uniform vec3 color;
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
}`,k5=`uniform float rotation;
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
}`,B5=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:c4,alphahash_pars_fragment:l4,alphamap_fragment:f4,alphamap_pars_fragment:u4,alphatest_fragment:h4,alphatest_pars_fragment:d4,aomap_fragment:p4,aomap_pars_fragment:m4,batching_pars_vertex:g4,batching_vertex:_4,begin_vertex:x4,beginnormal_vertex:v4,bsdfs:M4,iridescence_fragment:y4,bumpmap_pars_fragment:b4,clipping_planes_fragment:S4,clipping_planes_pars_fragment:w4,clipping_planes_pars_vertex:E4,clipping_planes_vertex:T4,color_fragment:A4,color_pars_fragment:R4,color_pars_vertex:C4,color_vertex:P4,common:D4,cube_uv_reflection_fragment:L4,defaultnormal_vertex:U4,displacementmap_pars_vertex:I4,displacementmap_vertex:N4,emissivemap_fragment:F4,emissivemap_pars_fragment:z4,colorspace_fragment:O4,colorspace_pars_fragment:k4,envmap_fragment:B4,envmap_common_pars_fragment:H4,envmap_pars_fragment:V4,envmap_pars_vertex:G4,envmap_physical_pars_fragment:tg,envmap_vertex:W4,fog_vertex:X4,fog_pars_vertex:q4,fog_fragment:Y4,fog_pars_fragment:j4,gradientmap_pars_fragment:$4,lightmap_pars_fragment:K4,lights_lambert_fragment:Z4,lights_lambert_pars_fragment:J4,lights_pars_begin:Q4,lights_toon_fragment:eg,lights_toon_pars_fragment:ng,lights_phong_fragment:ig,lights_phong_pars_fragment:sg,lights_physical_fragment:rg,lights_physical_pars_fragment:og,lights_fragment_begin:ag,lights_fragment_maps:cg,lights_fragment_end:lg,logdepthbuf_fragment:fg,logdepthbuf_pars_fragment:ug,logdepthbuf_pars_vertex:hg,logdepthbuf_vertex:dg,map_fragment:pg,map_pars_fragment:mg,map_particle_fragment:gg,map_particle_pars_fragment:_g,metalnessmap_fragment:xg,metalnessmap_pars_fragment:vg,morphinstance_vertex:Mg,morphcolor_vertex:yg,morphnormal_vertex:bg,morphtarget_pars_vertex:Sg,morphtarget_vertex:wg,normal_fragment_begin:Eg,normal_fragment_maps:Tg,normal_pars_fragment:Ag,normal_pars_vertex:Rg,normal_vertex:Cg,normalmap_pars_fragment:Pg,clearcoat_normal_fragment_begin:Dg,clearcoat_normal_fragment_maps:Lg,clearcoat_pars_fragment:Ug,iridescence_pars_fragment:Ig,opaque_fragment:Ng,packing:Fg,premultiplied_alpha_fragment:zg,project_vertex:Og,dithering_fragment:kg,dithering_pars_fragment:Bg,roughnessmap_fragment:Hg,roughnessmap_pars_fragment:Vg,shadowmap_pars_fragment:Gg,shadowmap_pars_vertex:Wg,shadowmap_vertex:Xg,shadowmask_pars_fragment:qg,skinbase_vertex:Yg,skinning_pars_vertex:jg,skinning_vertex:$g,skinnormal_vertex:Kg,specularmap_fragment:Zg,specularmap_pars_fragment:Jg,tonemapping_fragment:Qg,tonemapping_pars_fragment:t5,transmission_fragment:e5,transmission_pars_fragment:n5,uv_pars_fragment:i5,uv_pars_vertex:s5,uv_vertex:r5,worldpos_vertex:o5,background_vert:a5,background_frag:c5,backgroundCube_vert:l5,backgroundCube_frag:f5,cube_vert:u5,cube_frag:h5,depth_vert:d5,depth_frag:p5,distanceRGBA_vert:m5,distanceRGBA_frag:g5,equirect_vert:_5,equirect_frag:x5,linedashed_vert:v5,linedashed_frag:M5,meshbasic_vert:y5,meshbasic_frag:b5,meshlambert_vert:S5,meshlambert_frag:w5,meshmatcap_vert:E5,meshmatcap_frag:T5,meshnormal_vert:A5,meshnormal_frag:R5,meshphong_vert:C5,meshphong_frag:P5,meshphysical_vert:D5,meshphysical_frag:L5,meshtoon_vert:U5,meshtoon_frag:I5,points_vert:N5,points_frag:F5,shadow_vert:z5,shadow_frag:O5,sprite_vert:k5,sprite_frag:B5},Tt={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},ts={basic:{uniforms:jn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:jn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new yt(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:jn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:jn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:jn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new yt(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:jn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:jn([Tt.points,Tt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:jn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:jn([Tt.common,Tt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:jn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:jn([Tt.sprite,Tt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:jn([Tt.common,Tt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:jn([Tt.lights,Tt.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};ts.physical={uniforms:jn([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const A0={r:0,b:0,g:0},Sr=new qi,H5=new ce;function V5(n,t,e,i,s,r,o){const a=new yt(0);let c=r===!0?0:1,l,f,u=null,h=0,d=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function _(y){let v=!1;const E=m(y);E===null?p(a,c):E&&E.isColor&&(p(E,1),v=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,v){const E=m(v);E&&(E.isCubeTexture||E.mapping===Fc)?(f===void 0&&(f=new Ke(new ms(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Ko(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(b,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Sr.copy(v.backgroundRotation),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),f.material.uniforms.envMap.value=E,f.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(H5.makeRotationFromEuler(Sr)),f.material.toneMapped=Re.getTransfer(E.colorSpace)!==Ne,(u!==E||h!==E.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,u=E,h=E.version,d=n.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Ke(new xi(2,2),new Qn({name:"BackgroundMaterial",uniforms:Ko(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:Fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Re.getTransfer(E.colorSpace)!==Ne,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||h!==E.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=E,h=E.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(A0,Kd(n)),i.buffers.color.setClear(A0.r,A0.g,A0.b,v,o)}function M(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:_,addToRenderList:g,dispose:M}}function G5(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,o=!1;function a(x,C,L,I,F){let O=!1;const V=u(I,L,C);r!==V&&(r=V,l(r.object)),O=d(x,I,L,F),O&&m(x,I,L,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,v(x,C,L,I),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return n.createVertexArray()}function l(x){return n.bindVertexArray(x)}function f(x){return n.deleteVertexArray(x)}function u(x,C,L){const I=L.wireframe===!0;let F=i[x.id];F===void 0&&(F={},i[x.id]=F);let O=F[C.id];O===void 0&&(O={},F[C.id]=O);let V=O[I];return V===void 0&&(V=h(c()),O[I]=V),V}function h(x){const C=[],L=[],I=[];for(let F=0;F<e;F++)C[F]=0,L[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:I,object:x,attributes:{},index:null}}function d(x,C,L,I){const F=r.attributes,O=C.attributes;let V=0;const G=L.getAttributes();for(const B in G)if(G[B].location>=0){const tt=F[B];let rt=O[B];if(rt===void 0&&(B==="instanceMatrix"&&x.instanceMatrix&&(rt=x.instanceMatrix),B==="instanceColor"&&x.instanceColor&&(rt=x.instanceColor)),tt===void 0||tt.attribute!==rt||rt&&tt.data!==rt.data)return!0;V++}return r.attributesNum!==V||r.index!==I}function m(x,C,L,I){const F={},O=C.attributes;let V=0;const G=L.getAttributes();for(const B in G)if(G[B].location>=0){let tt=O[B];tt===void 0&&(B==="instanceMatrix"&&x.instanceMatrix&&(tt=x.instanceMatrix),B==="instanceColor"&&x.instanceColor&&(tt=x.instanceColor));const rt={};rt.attribute=tt,tt&&tt.data&&(rt.data=tt.data),F[B]=rt,V++}r.attributes=F,r.attributesNum=V,r.index=I}function _(){const x=r.newAttributes;for(let C=0,L=x.length;C<L;C++)x[C]=0}function g(x){p(x,0)}function p(x,C){const L=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;L[x]=1,I[x]===0&&(n.enableVertexAttribArray(x),I[x]=1),F[x]!==C&&(n.vertexAttribDivisor(x,C),F[x]=C)}function M(){const x=r.newAttributes,C=r.enabledAttributes;for(let L=0,I=C.length;L<I;L++)C[L]!==x[L]&&(n.disableVertexAttribArray(L),C[L]=0)}function y(x,C,L,I,F,O,V){V===!0?n.vertexAttribIPointer(x,C,L,F,O):n.vertexAttribPointer(x,C,L,I,F,O)}function v(x,C,L,I){_();const F=I.attributes,O=L.getAttributes(),V=C.defaultAttributeValues;for(const G in O){const B=O[G];if(B.location>=0){let j=F[G];if(j===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(j=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(j=x.instanceColor)),j!==void 0){const tt=j.normalized,rt=j.itemSize,Ct=t.get(j);if(Ct===void 0)continue;const At=Ct.buffer,kt=Ct.type,$t=Ct.bytesPerElement,z=kt===n.INT||kt===n.UNSIGNED_INT||j.gpuType===pf;if(j.isInterleavedBufferAttribute){const k=j.data,Z=k.stride,K=j.offset;if(k.isInstancedInterleavedBuffer){for(let it=0;it<B.locationSize;it++)p(B.location+it,k.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let it=0;it<B.locationSize;it++)g(B.location+it);n.bindBuffer(n.ARRAY_BUFFER,At);for(let it=0;it<B.locationSize;it++)y(B.location+it,rt/B.locationSize,kt,tt,Z*$t,(K+rt/B.locationSize*it)*$t,z)}else{if(j.isInstancedBufferAttribute){for(let k=0;k<B.locationSize;k++)p(B.location+k,j.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let k=0;k<B.locationSize;k++)g(B.location+k);n.bindBuffer(n.ARRAY_BUFFER,At);for(let k=0;k<B.locationSize;k++)y(B.location+k,rt/B.locationSize,kt,tt,rt*$t,rt/B.locationSize*k*$t,z)}}else if(V!==void 0){const tt=V[G];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(B.location,tt);break;case 3:n.vertexAttrib3fv(B.location,tt);break;case 4:n.vertexAttrib4fv(B.location,tt);break;default:n.vertexAttrib1fv(B.location,tt)}}}}M()}function E(){A();for(const x in i){const C=i[x];for(const L in C){const I=C[L];for(const F in I)f(I[F].object),delete I[F];delete C[L]}delete i[x]}}function b(x){if(i[x.id]===void 0)return;const C=i[x.id];for(const L in C){const I=C[L];for(const F in I)f(I[F].object),delete I[F];delete C[L]}delete i[x.id]}function R(x){for(const C in i){const L=i[C];if(L[x.id]===void 0)continue;const I=L[x.id];for(const F in I)f(I[F].object),delete I[F];delete L[x.id]}}function A(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function W5(n,t,e){let i;function s(l){i=l}function r(l,f){n.drawArrays(i,l,f),e.update(f,i,1)}function o(l,f,u){u!==0&&(n.drawArraysInstanced(i,l,f,u),e.update(f,i,u))}function a(l,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,u);let d=0;for(let m=0;m<u;m++)d+=f[m];e.update(d,i,1)}function c(l,f,u,h){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],f[m],h[m]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,f,0,h,0,u);let m=0;for(let _=0;_<u;_++)m+=f[_]*h[_];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function X5(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Ei&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const A=R===Kr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Xi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==rs&&!A)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const u=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:E,maxSamples:b}}function q5(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new $s,a=new _e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const d=u.length!==0||h||i!==0||s;return s=h,i=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,d){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?f(null):l();else{const M=r?0:i,y=M*4;let v=p.clippingState||null;c.value=v,v=f(m,h,y,d);for(let E=0;E!==y;++E)v[E]=e[E];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(u,h,d,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=d+_*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=d;y!==_;++y,v+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Y5(n){let t=new WeakMap;function e(o,a){return a===l1?o.mapping=Yo:a===f1&&(o.mapping=jo),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===l1||a===f1)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new bm(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const To=4,fh=[.125,.215,.35,.446,.526,.582],Dr=20,Nl=new If,uh=new yt;let Fl=null,zl=0,Ol=0,kl=!1;const Ar=(1+Math.sqrt(5))/2,xo=1/Ar,hh=[new N(-Ar,xo,0),new N(Ar,xo,0),new N(-xo,0,Ar),new N(xo,0,Ar),new N(0,Ar,-xo),new N(0,Ar,xo),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],j5=new N;class dh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=j5}=r;Fl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fl,zl,Ol),this._renderer.xr.enabled=kl,t.scissorTest=!1,R0(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Yo||t.mapping===jo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:wi,minFilter:wi,generateMipmaps:!1,type:Kr,format:Ei,colorSpace:$o,depthBuffer:!1},s=ph(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ph(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$5(r)),this._blurMaterial=K5(r,t,e)}return s}_compileMaterial(t){const e=new Ke(this._lodPlanes[0],t);this._renderer.compile(e,Nl)}_sceneToCubeUV(t,e,i,s,r){const c=new mi(90,1,e,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(uh),u.toneMapping=sr,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new lr({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),g=new Ke(new ms,_);let p=!1;const M=t.background;M?M.isColor&&(_.color.copy(M),t.background=null,p=!0):(_.color.copy(uh),p=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[y]));const E=this._cubeSize;R0(s,v*E,y>2?E:0,E,E),u.setRenderTarget(s),p&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=M}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Yo||t.mapping===jo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;R0(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Nl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=hh[(s-r-1)%hh.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new Ke(this._lodPlanes[s],l),h=l.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Dr-1),_=r/m,g=isFinite(r)?1+Math.floor(f*_):Dr;g>Dr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Dr}`);const p=[];let M=0;for(let R=0;R<Dr;++R){const A=R/_,w=Math.exp(-A*A/2);p.push(w),R===0?M+=w:R<g&&(M+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/M;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:y}=this;h.dTheta.value=m,h.mipInt.value=y-i;const v=this._sizeLods[s],E=3*v*(s>y-To?s-y+To:0),b=4*(this._cubeSize-v);R0(e,E,b,3*v,2*v),c.setRenderTarget(e),c.render(u,Nl)}}function $5(n){const t=[],e=[],i=[];let s=n;const r=n-To+1+fh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-To?c=fh[o-n+To-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),f=-l,u=1+l,h=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,m=6,_=3,g=2,p=1,M=new Float32Array(_*m*d),y=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let b=0;b<d;b++){const R=b%3*2/3-1,A=b>2?0:-1,w=[R,A,0,R+2/3,A,0,R+2/3,A+1,0,R,A,0,R+2/3,A+1,0,R,A+1,0];M.set(w,_*m*b),y.set(h,g*m*b);const x=[b,b,b,b,b,b];v.set(x,p*m*b)}const E=new un;E.setAttribute("position",new qn(M,_)),E.setAttribute("uv",new qn(y,g)),E.setAttribute("faceIndex",new qn(v,p)),t.push(E),s>To&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ph(n,t,e){const i=new zs(n,t,e);return i.texture.mapping=Fc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function R0(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function K5(n,t,e){const i=new Float32Array(Dr),s=new N(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:Dr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nf(),fragmentShader:`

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
		`,blending:ir,depthTest:!1,depthWrite:!1})}function mh(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nf(),fragmentShader:`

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
		`,blending:ir,depthTest:!1,depthWrite:!1})}function gh(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ir,depthTest:!1,depthWrite:!1})}function Nf(){return`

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
	`}function Z5(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===l1||c===f1,f=c===Yo||c===jo;if(l||f){let u=t.get(a);const h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new dh(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new dh(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function J5(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ha("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Q5(n,t,e,i){const s={},r=new WeakMap;function o(u){const h=u.target;h.index!==null&&t.remove(h.index);for(const m in h.attributes)t.remove(h.attributes[m]);h.removeEventListener("dispose",o),delete s[h.id];const d=r.get(h);d&&(t.remove(d),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(u,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function c(u){const h=u.attributes;for(const d in h)t.update(h[d],n.ARRAY_BUFFER)}function l(u){const h=[],d=u.index,m=u.attributes.position;let _=0;if(d!==null){const M=d.array;_=d.version;for(let y=0,v=M.length;y<v;y+=3){const E=M[y+0],b=M[y+1],R=M[y+2];h.push(E,b,b,R,R,E)}}else if(m!==void 0){const M=m.array;_=m.version;for(let y=0,v=M.length/3-1;y<v;y+=3){const E=y+0,b=y+1,R=y+2;h.push(E,b,b,R,R,E)}}else return;const g=new(Xd(h)?$d:Ef)(h,1);g.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function f(u){const h=r.get(u);if(h){const d=u.index;d!==null&&h.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:f}}function t6(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){n.drawElements(i,d,r,h*o),e.update(d,i,1)}function l(h,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,h*o,m),e.update(d,i,m))}function f(h,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,i,1)}function u(h,d,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)l(h[p]/o,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,h,0,_,0,m);let p=0;for(let M=0;M<m;M++)p+=d[M]*_[M];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function e6(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function n6(n,t,e){const i=new WeakMap,s=new Le;function r(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0;let h=i.get(a);if(h===void 0||h.count!==u){let w=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();const d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let y=0;d===!0&&(y=1),m===!0&&(y=2),_===!0&&(y=3);let v=a.attributes.position.count*y,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const b=new Float32Array(v*E*4*u),R=new qd(b,v,E,u);R.type=rs,R.needsUpdate=!0;const A=y*4;for(let x=0;x<u;x++){const C=g[x],L=p[x],I=M[x],F=v*E*4*x;for(let O=0;O<C.count;O++){const V=O*A;d===!0&&(s.fromBufferAttribute(C,O),b[F+V+0]=s.x,b[F+V+1]=s.y,b[F+V+2]=s.z,b[F+V+3]=0),m===!0&&(s.fromBufferAttribute(L,O),b[F+V+4]=s.x,b[F+V+5]=s.y,b[F+V+6]=s.z,b[F+V+7]=0),_===!0&&(s.fromBufferAttribute(I,O),b[F+V+8]=s.x,b[F+V+9]=s.y,b[F+V+10]=s.z,b[F+V+11]=I.itemSize===4?s.w:1)}}h={count:u,texture:R,size:new Nt(v,E)},i.set(a,h),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];const m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function i6(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,f=c.geometry,u=t.get(c,f);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const a2=new Nn,_h=new Cf(1,1),c2=new qd,l2=new sm,f2=new Qd,xh=[],vh=[],Mh=new Float32Array(16),yh=new Float32Array(9),bh=new Float32Array(4);function oa(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=xh[s];if(r===void 0&&(r=new Float32Array(s),xh[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function vn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Mn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function kc(n,t){let e=vh[t];e===void 0&&(e=new Int32Array(t),vh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function s6(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function r6(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2fv(this.addr,t),Mn(e,t)}}function o6(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;n.uniform3fv(this.addr,t),Mn(e,t)}}function a6(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4fv(this.addr,t),Mn(e,t)}}function c6(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,i))return;bh.set(i),n.uniformMatrix2fv(this.addr,!1,bh),Mn(e,i)}}function l6(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,i))return;yh.set(i),n.uniformMatrix3fv(this.addr,!1,yh),Mn(e,i)}}function f6(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,i))return;Mh.set(i),n.uniformMatrix4fv(this.addr,!1,Mh),Mn(e,i)}}function u6(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function h6(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2iv(this.addr,t),Mn(e,t)}}function d6(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3iv(this.addr,t),Mn(e,t)}}function p6(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4iv(this.addr,t),Mn(e,t)}}function m6(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function g6(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2uiv(this.addr,t),Mn(e,t)}}function _6(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3uiv(this.addr,t),Mn(e,t)}}function x6(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4uiv(this.addr,t),Mn(e,t)}}function v6(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(_h.compareFunction=Wd,r=_h):r=a2,e.setTexture2D(t||r,s)}function M6(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||l2,s)}function y6(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||f2,s)}function b6(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||c2,s)}function S6(n){switch(n){case 5126:return s6;case 35664:return r6;case 35665:return o6;case 35666:return a6;case 35674:return c6;case 35675:return l6;case 35676:return f6;case 5124:case 35670:return u6;case 35667:case 35671:return h6;case 35668:case 35672:return d6;case 35669:case 35673:return p6;case 5125:return m6;case 36294:return g6;case 36295:return _6;case 36296:return x6;case 35678:case 36198:case 36298:case 36306:case 35682:return v6;case 35679:case 36299:case 36307:return M6;case 35680:case 36300:case 36308:case 36293:return y6;case 36289:case 36303:case 36311:case 36292:return b6}}function w6(n,t){n.uniform1fv(this.addr,t)}function E6(n,t){const e=oa(t,this.size,2);n.uniform2fv(this.addr,e)}function T6(n,t){const e=oa(t,this.size,3);n.uniform3fv(this.addr,e)}function A6(n,t){const e=oa(t,this.size,4);n.uniform4fv(this.addr,e)}function R6(n,t){const e=oa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function C6(n,t){const e=oa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function P6(n,t){const e=oa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function D6(n,t){n.uniform1iv(this.addr,t)}function L6(n,t){n.uniform2iv(this.addr,t)}function U6(n,t){n.uniform3iv(this.addr,t)}function I6(n,t){n.uniform4iv(this.addr,t)}function N6(n,t){n.uniform1uiv(this.addr,t)}function F6(n,t){n.uniform2uiv(this.addr,t)}function z6(n,t){n.uniform3uiv(this.addr,t)}function O6(n,t){n.uniform4uiv(this.addr,t)}function k6(n,t,e){const i=this.cache,s=t.length,r=kc(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a2,r[o])}function B6(n,t,e){const i=this.cache,s=t.length,r=kc(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||l2,r[o])}function H6(n,t,e){const i=this.cache,s=t.length,r=kc(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||f2,r[o])}function V6(n,t,e){const i=this.cache,s=t.length,r=kc(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||c2,r[o])}function G6(n){switch(n){case 5126:return w6;case 35664:return E6;case 35665:return T6;case 35666:return A6;case 35674:return R6;case 35675:return C6;case 35676:return P6;case 5124:case 35670:return D6;case 35667:case 35671:return L6;case 35668:case 35672:return U6;case 35669:case 35673:return I6;case 5125:return N6;case 36294:return F6;case 36295:return z6;case 36296:return O6;case 35678:case 36198:case 36298:case 36306:case 35682:return k6;case 35679:case 36299:case 36307:return B6;case 35680:case 36300:case 36308:case 36293:return H6;case 36289:case 36303:case 36311:case 36292:return V6}}class W6{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=S6(e.type)}}class X6{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=G6(e.type)}}class q6{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Bl=/(\w+)(\])?(\[|\.)?/g;function Sh(n,t){n.seq.push(t),n.map[t.id]=t}function Y6(n,t,e){const i=n.name,s=i.length;for(Bl.lastIndex=0;;){const r=Bl.exec(i),o=Bl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Sh(e,l===void 0?new W6(a,n,t):new X6(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new q6(a),Sh(e,u)),e=u}}}class Z0{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Y6(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function wh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const j6=37297;let $6=0;function K6(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Eh=new _e;function Z6(n){Re._getMatrix(Eh,Re.workingColorSpace,n);const t=`mat3( ${Eh.elements.map(e=>e.toFixed(4))} )`;switch(Re.getTransfer(n)){case uc:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Th(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+K6(n.getShaderSource(t),a)}else return r}function J6(n,t){const e=Z6(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Q6(n,t){let e;switch(t){case _3:e="Linear";break;case x3:e="Reinhard";break;case v3:e="Cineon";break;case Nd:e="ACESFilmic";break;case y3:e="AgX";break;case b3:e="Neutral";break;case M3:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const C0=new N;function t8(){Re.getLuminanceCoefficients(C0);const n=C0.x.toFixed(4),t=C0.y.toFixed(4),e=C0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e8(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function n8(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function i8(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function va(n){return n!==""}function Ah(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const s8=/^[ \t]*#include +<([\w\d./]+)>/gm;function H1(n){return n.replace(s8,o8)}const r8=new Map;function o8(n,t){let e=ge[t];if(e===void 0){const i=r8.get(t);if(i!==void 0)e=ge[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return H1(e)}const a8=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ch(n){return n.replace(a8,c8)}function c8(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ph(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function l8(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ld?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ud?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===bs&&(t="SHADOWMAP_TYPE_VSM"),t}function f8(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Yo:case jo:t="ENVMAP_TYPE_CUBE";break;case Fc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function u8(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===jo&&(t="ENVMAP_MODE_REFRACTION"),t}function h8(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Id:t="ENVMAP_BLENDING_MULTIPLY";break;case m3:t="ENVMAP_BLENDING_MIX";break;case g3:t="ENVMAP_BLENDING_ADD";break}return t}function d8(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function p8(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=l8(e),l=f8(e),f=u8(e),u=h8(e),h=d8(e),d=e8(e),m=n8(r),_=s.createProgram();let g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(va).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(va).join(`
`),p.length>0&&(p+=`
`)):(g=[Ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),p=[Ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==sr?"#define TONE_MAPPING":"",e.toneMapping!==sr?ge.tonemapping_pars_fragment:"",e.toneMapping!==sr?Q6("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,J6("linearToOutputTexel",e.outputColorSpace),t8(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(va).join(`
`)),o=H1(o),o=Ah(o,e),o=Rh(o,e),a=H1(a),a=Ah(a,e),a=Rh(a,e),o=Ch(o),a=Ch(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+g+o,v=M+p+a,E=wh(s,s.VERTEX_SHADER,y),b=wh(s,s.FRAGMENT_SHADER,v);s.attachShader(_,E),s.attachShader(_,b),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(C){if(n.debug.checkShaderErrors){const L=s.getProgramInfoLog(_)||"",I=s.getShaderInfoLog(E)||"",F=s.getShaderInfoLog(b)||"",O=L.trim(),V=I.trim(),G=F.trim();let B=!0,j=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,E,b);else{const tt=Th(s,E,"vertex"),rt=Th(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+tt+`
`+rt)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(V===""||G==="")&&(j=!1);j&&(C.diagnostics={runnable:B,programLog:O,vertexShader:{log:V,prefix:g},fragmentShader:{log:G,prefix:p}})}s.deleteShader(E),s.deleteShader(b),A=new Z0(s,_),w=i8(s,_)}let A;this.getUniforms=function(){return A===void 0&&R(this),A};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,j6)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$6++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=b,this}let m8=0;class g8{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new _8(t),e.set(t,i)),i}}class _8{constructor(t){this.id=m8++,this.code=t,this.usedTimes=0}}function x8(n,t,e,i,s,r,o){const a=new Yd,c=new g8,l=new Set,f=[],u=s.logarithmicDepthBuffer,h=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,x,C,L,I){const F=L.fog,O=I.geometry,V=w.isMeshStandardMaterial?L.environment:null,G=(w.isMeshStandardMaterial?e:t).get(w.envMap||V),B=G&&G.mapping===Fc?G.image.height:null,j=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const tt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,rt=tt!==void 0?tt.length:0;let Ct=0;O.morphAttributes.position!==void 0&&(Ct=1),O.morphAttributes.normal!==void 0&&(Ct=2),O.morphAttributes.color!==void 0&&(Ct=3);let At,kt,$t,z;if(j){const Pe=ts[j];At=Pe.vertexShader,kt=Pe.fragmentShader}else At=w.vertexShader,kt=w.fragmentShader,c.update(w),$t=c.getVertexShaderID(w),z=c.getFragmentShaderID(w);const k=n.getRenderTarget(),Z=n.state.buffers.depth.getReversed(),K=I.isInstancedMesh===!0,it=I.isBatchedMesh===!0,bt=!!w.map,Gt=!!w.matcap,U=!!G,Ut=!!w.aoMap,gt=!!w.lightMap,Lt=!!w.bumpMap,_t=!!w.normalMap,he=!!w.displacementMap,lt=!!w.emissiveMap,wt=!!w.metalnessMap,le=!!w.roughnessMap,Jt=w.anisotropy>0,D=w.clearcoat>0,S=w.dispersion>0,Y=w.iridescence>0,st=w.sheen>0,ut=w.transmission>0,at=Jt&&!!w.anisotropyMap,Wt=D&&!!w.clearcoatMap,xt=D&&!!w.clearcoatNormalMap,Xt=D&&!!w.clearcoatRoughnessMap,Yt=Y&&!!w.iridescenceMap,pt=Y&&!!w.iridescenceThicknessMap,Dt=st&&!!w.sheenColorMap,ne=st&&!!w.sheenRoughnessMap,jt=!!w.specularMap,Rt=!!w.specularColorMap,me=!!w.specularIntensityMap,H=ut&&!!w.transmissionMap,mt=ut&&!!w.thicknessMap,Mt=!!w.gradientMap,Ot=!!w.alphaMap,ht=w.alphaTest>0,ft=!!w.alphaHash,Ht=!!w.extensions;let ue=sr;w.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(ue=n.toneMapping);const ke={shaderID:j,shaderType:w.type,shaderName:w.name,vertexShader:At,fragmentShader:kt,defines:w.defines,customVertexShaderID:$t,customFragmentShaderID:z,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:it,batchingColor:it&&I._colorsTexture!==null,instancing:K,instancingColor:K&&I.instanceColor!==null,instancingMorph:K&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:k===null?n.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:$o,alphaToCoverage:!!w.alphaToCoverage,map:bt,matcap:Gt,envMap:U,envMapMode:U&&G.mapping,envMapCubeUVHeight:B,aoMap:Ut,lightMap:gt,bumpMap:Lt,normalMap:_t,displacementMap:h&&he,emissiveMap:lt,normalMapObjectSpace:_t&&w.normalMapType===A3,normalMapTangentSpace:_t&&w.normalMapType===yf,metalnessMap:wt,roughnessMap:le,anisotropy:Jt,anisotropyMap:at,clearcoat:D,clearcoatMap:Wt,clearcoatNormalMap:xt,clearcoatRoughnessMap:Xt,dispersion:S,iridescence:Y,iridescenceMap:Yt,iridescenceThicknessMap:pt,sheen:st,sheenColorMap:Dt,sheenRoughnessMap:ne,specularMap:jt,specularColorMap:Rt,specularIntensityMap:me,transmission:ut,transmissionMap:H,thicknessMap:mt,gradientMap:Mt,opaque:w.transparent===!1&&w.blending===No&&w.alphaToCoverage===!1,alphaMap:Ot,alphaTest:ht,alphaHash:ft,combine:w.combine,mapUv:bt&&_(w.map.channel),aoMapUv:Ut&&_(w.aoMap.channel),lightMapUv:gt&&_(w.lightMap.channel),bumpMapUv:Lt&&_(w.bumpMap.channel),normalMapUv:_t&&_(w.normalMap.channel),displacementMapUv:he&&_(w.displacementMap.channel),emissiveMapUv:lt&&_(w.emissiveMap.channel),metalnessMapUv:wt&&_(w.metalnessMap.channel),roughnessMapUv:le&&_(w.roughnessMap.channel),anisotropyMapUv:at&&_(w.anisotropyMap.channel),clearcoatMapUv:Wt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:xt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Yt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:ne&&_(w.sheenRoughnessMap.channel),specularMapUv:jt&&_(w.specularMap.channel),specularColorMapUv:Rt&&_(w.specularColorMap.channel),specularIntensityMapUv:me&&_(w.specularIntensityMap.channel),transmissionMapUv:H&&_(w.transmissionMap.channel),thicknessMapUv:mt&&_(w.thicknessMap.channel),alphaMapUv:Ot&&_(w.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(_t||Jt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(bt||Ot),fog:!!F,useFog:w.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Z,skinning:I.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:Ct,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:bt&&w.map.isVideoTexture===!0&&Re.getTransfer(w.map.colorSpace)===Ne,decodeVideoTextureEmissive:lt&&w.emissiveMap.isVideoTexture===!0&&Re.getTransfer(w.emissiveMap.colorSpace)===Ne,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Rn,flipSided:w.side===Jn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ht&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&w.extensions.multiDraw===!0||it)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function p(w){const x=[];if(w.shaderID?x.push(w.shaderID):(x.push(w.customVertexShaderID),x.push(w.customFragmentShaderID)),w.defines!==void 0)for(const C in w.defines)x.push(C),x.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(M(x,w),y(x,w),x.push(n.outputColorSpace)),x.push(w.customProgramCacheKey),x.join()}function M(w,x){w.push(x.precision),w.push(x.outputColorSpace),w.push(x.envMapMode),w.push(x.envMapCubeUVHeight),w.push(x.mapUv),w.push(x.alphaMapUv),w.push(x.lightMapUv),w.push(x.aoMapUv),w.push(x.bumpMapUv),w.push(x.normalMapUv),w.push(x.displacementMapUv),w.push(x.emissiveMapUv),w.push(x.metalnessMapUv),w.push(x.roughnessMapUv),w.push(x.anisotropyMapUv),w.push(x.clearcoatMapUv),w.push(x.clearcoatNormalMapUv),w.push(x.clearcoatRoughnessMapUv),w.push(x.iridescenceMapUv),w.push(x.iridescenceThicknessMapUv),w.push(x.sheenColorMapUv),w.push(x.sheenRoughnessMapUv),w.push(x.specularMapUv),w.push(x.specularColorMapUv),w.push(x.specularIntensityMapUv),w.push(x.transmissionMapUv),w.push(x.thicknessMapUv),w.push(x.combine),w.push(x.fogExp2),w.push(x.sizeAttenuation),w.push(x.morphTargetsCount),w.push(x.morphAttributeCount),w.push(x.numDirLights),w.push(x.numPointLights),w.push(x.numSpotLights),w.push(x.numSpotLightMaps),w.push(x.numHemiLights),w.push(x.numRectAreaLights),w.push(x.numDirLightShadows),w.push(x.numPointLightShadows),w.push(x.numSpotLightShadows),w.push(x.numSpotLightShadowsWithMaps),w.push(x.numLightProbes),w.push(x.shadowMapType),w.push(x.toneMapping),w.push(x.numClippingPlanes),w.push(x.numClipIntersection),w.push(x.depthPacking)}function y(w,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){const x=m[w.type];let C;if(x){const L=ts[x];C=Zd.clone(L.uniforms)}else C=w.uniforms;return C}function E(w,x){let C;for(let L=0,I=f.length;L<I;L++){const F=f[L];if(F.cacheKey===x){C=F,++C.usedTimes;break}}return C===void 0&&(C=new p8(n,x,w,r),f.push(C)),C}function b(w){if(--w.usedTimes===0){const x=f.indexOf(w);f[x]=f[f.length-1],f.pop(),w.destroy()}}function R(w){c.remove(w)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:b,releaseShaderCache:R,programs:f,dispose:A}}function v8(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function M8(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Dh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Lh(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,h,d,m,_,g){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:h,material:d,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},n[t]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function a(u,h,d,m,_,g){const p=o(u,h,d,m,_,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,h,d,m,_,g){const p=o(u,h,d,m,_,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,h){e.length>1&&e.sort(u||M8),i.length>1&&i.sort(h||Dh),s.length>1&&s.sort(h||Dh)}function f(){for(let u=t,h=n.length;u<h;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function y8(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Lh,n.set(i,[o])):s>=r.length?(o=new Lh,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function b8(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new yt};break;case"SpotLight":e={position:new N,direction:new N,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function S8(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let w8=0;function E8(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function T8(n){const t=new b8,e=S8(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);const s=new N,r=new ce,o=new ce;function a(l){let f=0,u=0,h=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,M=0,y=0,v=0,E=0,b=0,R=0;l.sort(E8);for(let w=0,x=l.length;w<x;w++){const C=l[w],L=C.color,I=C.intensity,F=C.distance,O=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=L.r*I,u+=L.g*I,h+=L.b*I;else if(C.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(C.sh.coefficients[V],I);R++}else if(C.isDirectionalLight){const V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const G=C.shadow,B=e.get(C);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,i.directionalShadow[d]=B,i.directionalShadowMap[d]=O,i.directionalShadowMatrix[d]=C.shadow.matrix,M++}i.directional[d]=V,d++}else if(C.isSpotLight){const V=t.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(L).multiplyScalar(I),V.distance=F,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[_]=V;const G=C.shadow;if(C.map&&(i.spotLightMap[E]=C.map,E++,G.updateMatrices(C),C.castShadow&&b++),i.spotLightMatrix[_]=G.matrix,C.castShadow){const B=e.get(C);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,i.spotShadow[_]=B,i.spotShadowMap[_]=O,v++}_++}else if(C.isRectAreaLight){const V=t.get(C);V.color.copy(L).multiplyScalar(I),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=V,g++}else if(C.isPointLight){const V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){const G=C.shadow,B=e.get(C);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,B.shadowCameraNear=G.camera.near,B.shadowCameraFar=G.camera.far,i.pointShadow[m]=B,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=C.shadow.matrix,y++}i.point[m]=V,m++}else if(C.isHemisphereLight){const V=t.get(C);V.skyColor.copy(C.color).multiplyScalar(I),V.groundColor.copy(C.groundColor).multiplyScalar(I),i.hemi[p]=V,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=h;const A=i.hash;(A.directionalLength!==d||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==M||A.numPointShadows!==y||A.numSpotShadows!==v||A.numSpotMaps!==E||A.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+E-b,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=R,A.directionalLength=d,A.pointLength=m,A.spotLength=_,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=M,A.numPointShadows=y,A.numSpotShadows=v,A.numSpotMaps=E,A.numLightProbes=R,i.version=w8++)}function c(l,f){let u=0,h=0,d=0,m=0,_=0;const g=f.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const y=l[p];if(y.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(y.isSpotLight){const v=i.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(y.isRectAreaLight){const v=i.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){const v=i.point[h];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),h++}else if(y.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:i}}function Uh(n){const t=new T8(n),e=[],i=[];function s(f){l.camera=f,e.length=0,i.length=0}function r(f){e.push(f)}function o(f){i.push(f)}function a(){t.setup(e)}function c(f){t.setupView(e,f)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function A8(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Uh(n),t.set(s,[a])):r>=o.length?(a=new Uh(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const R8=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C8=`uniform sampler2D shadow_pass;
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
}`;function P8(n,t,e){let i=new ra;const s=new Nt,r=new Nt,o=new Le,a=new Ym({depthPacking:T3}),c=new jm,l={},f=e.maxTextureSize,u={[Fs]:Jn,[Jn]:Fs,[Rn]:Rn},h=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:R8,fragmentShader:C8}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const m=new un;m.setAttribute("position",new qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ke(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ld;let p=this.type;this.render=function(b,R,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const w=n.getRenderTarget(),x=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),L=n.state;L.setBlending(ir),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const I=p!==bs&&this.type===bs,F=p===bs&&this.type!==bs;for(let O=0,V=b.length;O<V;O++){const G=b[O],B=G.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const j=B.getFrameExtents();if(s.multiply(j),r.copy(B.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/j.x),s.x=r.x*j.x,B.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/j.y),s.y=r.y*j.y,B.mapSize.y=r.y)),B.map===null||I===!0||F===!0){const rt=this.type!==bs?{minFilter:_i,magFilter:_i}:{};B.map!==null&&B.map.dispose(),B.map=new zs(s.x,s.y,rt),B.map.texture.name=G.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();const tt=B.getViewportCount();for(let rt=0;rt<tt;rt++){const Ct=B.getViewport(rt);o.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),L.viewport(o),B.updateMatrices(G,rt),i=B.getFrustum(),v(R,A,B.camera,G,this.type)}B.isPointLightShadow!==!0&&this.type===bs&&M(B,A),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(w,x,C)};function M(b,R){const A=t.update(_);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new zs(s.x,s.y)),h.uniforms.shadow_pass.value=b.map.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(R,null,A,h,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(R,null,A,d,_,null)}function y(b,R,A,w){let x=null;const C=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)x=C;else if(x=A.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const L=x.uuid,I=R.uuid;let F=l[L];F===void 0&&(F={},l[L]=F);let O=F[I];O===void 0&&(O=x.clone(),F[I]=O,R.addEventListener("dispose",E)),x=O}if(x.visible=R.visible,x.wireframe=R.wireframe,w===bs?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:u[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,A.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const L=n.properties.get(x);L.light=A}return x}function v(b,R,A,w,x){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&x===bs)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);const I=t.update(b),F=b.material;if(Array.isArray(F)){const O=I.groups;for(let V=0,G=O.length;V<G;V++){const B=O[V],j=F[B.materialIndex];if(j&&j.visible){const tt=y(b,j,w,x);b.onBeforeShadow(n,b,R,A,I,tt,B),n.renderBufferDirect(A,null,I,tt,b,B),b.onAfterShadow(n,b,R,A,I,tt,B)}}}else if(F.visible){const O=y(b,F,w,x);b.onBeforeShadow(n,b,R,A,I,O,null),n.renderBufferDirect(A,null,I,O,b,null),b.onAfterShadow(n,b,R,A,I,O,null)}}const L=b.children;for(let I=0,F=L.length;I<F;I++)v(L[I],R,A,w,x)}function E(b){b.target.removeEventListener("dispose",E);for(const A in l){const w=l[A],x=b.target.uuid;x in w&&(w[x].dispose(),delete w[x])}}}const D8={[n1]:i1,[s1]:a1,[r1]:c1,[qo]:o1,[i1]:n1,[a1]:s1,[c1]:r1,[o1]:qo};function L8(n,t){function e(){let H=!1;const mt=new Le;let Mt=null;const Ot=new Le(0,0,0,0);return{setMask:function(ht){Mt!==ht&&!H&&(n.colorMask(ht,ht,ht,ht),Mt=ht)},setLocked:function(ht){H=ht},setClear:function(ht,ft,Ht,ue,ke){ke===!0&&(ht*=ue,ft*=ue,Ht*=ue),mt.set(ht,ft,Ht,ue),Ot.equals(mt)===!1&&(n.clearColor(ht,ft,Ht,ue),Ot.copy(mt))},reset:function(){H=!1,Mt=null,Ot.set(-1,0,0,0)}}}function i(){let H=!1,mt=!1,Mt=null,Ot=null,ht=null;return{setReversed:function(ft){if(mt!==ft){const Ht=t.get("EXT_clip_control");ft?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),mt=ft;const ue=ht;ht=null,this.setClear(ue)}},getReversed:function(){return mt},setTest:function(ft){ft?k(n.DEPTH_TEST):Z(n.DEPTH_TEST)},setMask:function(ft){Mt!==ft&&!H&&(n.depthMask(ft),Mt=ft)},setFunc:function(ft){if(mt&&(ft=D8[ft]),Ot!==ft){switch(ft){case n1:n.depthFunc(n.NEVER);break;case i1:n.depthFunc(n.ALWAYS);break;case s1:n.depthFunc(n.LESS);break;case qo:n.depthFunc(n.LEQUAL);break;case r1:n.depthFunc(n.EQUAL);break;case o1:n.depthFunc(n.GEQUAL);break;case a1:n.depthFunc(n.GREATER);break;case c1:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ot=ft}},setLocked:function(ft){H=ft},setClear:function(ft){ht!==ft&&(mt&&(ft=1-ft),n.clearDepth(ft),ht=ft)},reset:function(){H=!1,Mt=null,Ot=null,ht=null,mt=!1}}}function s(){let H=!1,mt=null,Mt=null,Ot=null,ht=null,ft=null,Ht=null,ue=null,ke=null;return{setTest:function(Pe){H||(Pe?k(n.STENCIL_TEST):Z(n.STENCIL_TEST))},setMask:function(Pe){mt!==Pe&&!H&&(n.stencilMask(Pe),mt=Pe)},setFunc:function(Pe,gs,Zi){(Mt!==Pe||Ot!==gs||ht!==Zi)&&(n.stencilFunc(Pe,gs,Zi),Mt=Pe,Ot=gs,ht=Zi)},setOp:function(Pe,gs,Zi){(ft!==Pe||Ht!==gs||ue!==Zi)&&(n.stencilOp(Pe,gs,Zi),ft=Pe,Ht=gs,ue=Zi)},setLocked:function(Pe){H=Pe},setClear:function(Pe){ke!==Pe&&(n.clearStencil(Pe),ke=Pe)},reset:function(){H=!1,mt=null,Mt=null,Ot=null,ht=null,ft=null,Ht=null,ue=null,ke=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let f={},u={},h=new WeakMap,d=[],m=null,_=!1,g=null,p=null,M=null,y=null,v=null,E=null,b=null,R=new yt(0,0,0),A=0,w=!1,x=null,C=null,L=null,I=null,F=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,G=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),V=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),V=G>=2);let j=null,tt={};const rt=n.getParameter(n.SCISSOR_BOX),Ct=n.getParameter(n.VIEWPORT),At=new Le().fromArray(rt),kt=new Le().fromArray(Ct);function $t(H,mt,Mt,Ot){const ht=new Uint8Array(4),ft=n.createTexture();n.bindTexture(H,ft),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<Mt;Ht++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,Ot,0,n.RGBA,n.UNSIGNED_BYTE,ht):n.texImage2D(mt+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ht);return ft}const z={};z[n.TEXTURE_2D]=$t(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=$t(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=$t(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=$t(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(n.DEPTH_TEST),o.setFunc(qo),Lt(!1),_t(Tu),k(n.CULL_FACE),Ut(ir);function k(H){f[H]!==!0&&(n.enable(H),f[H]=!0)}function Z(H){f[H]!==!1&&(n.disable(H),f[H]=!1)}function K(H,mt){return u[H]!==mt?(n.bindFramebuffer(H,mt),u[H]=mt,H===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=mt),H===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=mt),!0):!1}function it(H,mt){let Mt=d,Ot=!1;if(H){Mt=h.get(mt),Mt===void 0&&(Mt=[],h.set(mt,Mt));const ht=H.textures;if(Mt.length!==ht.length||Mt[0]!==n.COLOR_ATTACHMENT0){for(let ft=0,Ht=ht.length;ft<Ht;ft++)Mt[ft]=n.COLOR_ATTACHMENT0+ft;Mt.length=ht.length,Ot=!0}}else Mt[0]!==n.BACK&&(Mt[0]=n.BACK,Ot=!0);Ot&&n.drawBuffers(Mt)}function bt(H){return m!==H?(n.useProgram(H),m=H,!0):!1}const Gt={[Pr]:n.FUNC_ADD,[Jp]:n.FUNC_SUBTRACT,[Qp]:n.FUNC_REVERSE_SUBTRACT};Gt[t3]=n.MIN,Gt[e3]=n.MAX;const U={[n3]:n.ZERO,[i3]:n.ONE,[s3]:n.SRC_COLOR,[t1]:n.SRC_ALPHA,[f3]:n.SRC_ALPHA_SATURATE,[c3]:n.DST_COLOR,[o3]:n.DST_ALPHA,[r3]:n.ONE_MINUS_SRC_COLOR,[e1]:n.ONE_MINUS_SRC_ALPHA,[l3]:n.ONE_MINUS_DST_COLOR,[a3]:n.ONE_MINUS_DST_ALPHA,[u3]:n.CONSTANT_COLOR,[h3]:n.ONE_MINUS_CONSTANT_COLOR,[d3]:n.CONSTANT_ALPHA,[p3]:n.ONE_MINUS_CONSTANT_ALPHA};function Ut(H,mt,Mt,Ot,ht,ft,Ht,ue,ke,Pe){if(H===ir){_===!0&&(Z(n.BLEND),_=!1);return}if(_===!1&&(k(n.BLEND),_=!0),H!==Zp){if(H!==g||Pe!==w){if((p!==Pr||v!==Pr)&&(n.blendEquation(n.FUNC_ADD),p=Pr,v=Pr),Pe)switch(H){case No:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fc:n.blendFunc(n.ONE,n.ONE);break;case Au:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ru:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case No:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Au:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ru:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}M=null,y=null,E=null,b=null,R.set(0,0,0),A=0,g=H,w=Pe}return}ht=ht||mt,ft=ft||Mt,Ht=Ht||Ot,(mt!==p||ht!==v)&&(n.blendEquationSeparate(Gt[mt],Gt[ht]),p=mt,v=ht),(Mt!==M||Ot!==y||ft!==E||Ht!==b)&&(n.blendFuncSeparate(U[Mt],U[Ot],U[ft],U[Ht]),M=Mt,y=Ot,E=ft,b=Ht),(ue.equals(R)===!1||ke!==A)&&(n.blendColor(ue.r,ue.g,ue.b,ke),R.copy(ue),A=ke),g=H,w=!1}function gt(H,mt){H.side===Rn?Z(n.CULL_FACE):k(n.CULL_FACE);let Mt=H.side===Jn;mt&&(Mt=!Mt),Lt(Mt),H.blending===No&&H.transparent===!1?Ut(ir):Ut(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const Ot=H.stencilWrite;a.setTest(Ot),Ot&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),lt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?k(n.SAMPLE_ALPHA_TO_COVERAGE):Z(n.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(H){x!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),x=H)}function _t(H){H!==$p?(k(n.CULL_FACE),H!==C&&(H===Tu?n.cullFace(n.BACK):H===Kp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Z(n.CULL_FACE),C=H}function he(H){H!==L&&(V&&n.lineWidth(H),L=H)}function lt(H,mt,Mt){H?(k(n.POLYGON_OFFSET_FILL),(I!==mt||F!==Mt)&&(n.polygonOffset(mt,Mt),I=mt,F=Mt)):Z(n.POLYGON_OFFSET_FILL)}function wt(H){H?k(n.SCISSOR_TEST):Z(n.SCISSOR_TEST)}function le(H){H===void 0&&(H=n.TEXTURE0+O-1),j!==H&&(n.activeTexture(H),j=H)}function Jt(H,mt,Mt){Mt===void 0&&(j===null?Mt=n.TEXTURE0+O-1:Mt=j);let Ot=tt[Mt];Ot===void 0&&(Ot={type:void 0,texture:void 0},tt[Mt]=Ot),(Ot.type!==H||Ot.texture!==mt)&&(j!==Mt&&(n.activeTexture(Mt),j=Mt),n.bindTexture(H,mt||z[H]),Ot.type=H,Ot.texture=mt)}function D(){const H=tt[j];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Y(){try{n.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function st(){try{n.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ut(){try{n.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function at(){try{n.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Wt(){try{n.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xt(){try{n.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Xt(){try{n.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Yt(){try{n.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pt(){try{n.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Dt(H){At.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),At.copy(H))}function ne(H){kt.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),kt.copy(H))}function jt(H,mt){let Mt=l.get(mt);Mt===void 0&&(Mt=new WeakMap,l.set(mt,Mt));let Ot=Mt.get(H);Ot===void 0&&(Ot=n.getUniformBlockIndex(mt,H.name),Mt.set(H,Ot))}function Rt(H,mt){const Ot=l.get(mt).get(H);c.get(mt)!==Ot&&(n.uniformBlockBinding(mt,Ot,H.__bindingPointIndex),c.set(mt,Ot))}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},j=null,tt={},u={},h=new WeakMap,d=[],m=null,_=!1,g=null,p=null,M=null,y=null,v=null,E=null,b=null,R=new yt(0,0,0),A=0,w=!1,x=null,C=null,L=null,I=null,F=null,At.set(0,0,n.canvas.width,n.canvas.height),kt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:k,disable:Z,bindFramebuffer:K,drawBuffers:it,useProgram:bt,setBlending:Ut,setMaterial:gt,setFlipSided:Lt,setCullFace:_t,setLineWidth:he,setPolygonOffset:lt,setScissorTest:wt,activeTexture:le,bindTexture:Jt,unbindTexture:D,compressedTexImage2D:S,compressedTexImage3D:Y,texImage2D:Yt,texImage3D:pt,updateUBOMapping:jt,uniformBlockBinding:Rt,texStorage2D:xt,texStorage3D:Xt,texSubImage2D:st,texSubImage3D:ut,compressedTexSubImage2D:at,compressedTexSubImage3D:Wt,scissor:Dt,viewport:ne,reset:me}}function U8(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Nt,f=new WeakMap;let u;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,S){return d?new OffscreenCanvas(D,S):Ba("canvas")}function _(D,S,Y){let st=1;const ut=Jt(D);if((ut.width>Y||ut.height>Y)&&(st=Y/Math.max(ut.width,ut.height)),st<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const at=Math.floor(st*ut.width),Wt=Math.floor(st*ut.height);u===void 0&&(u=m(at,Wt));const xt=S?m(at,Wt):u;return xt.width=at,xt.height=Wt,xt.getContext("2d").drawImage(D,0,0,at,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+at+"x"+Wt+")."),xt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){n.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(D,S,Y,st,ut=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let at=S;if(S===n.RED&&(Y===n.FLOAT&&(at=n.R32F),Y===n.HALF_FLOAT&&(at=n.R16F),Y===n.UNSIGNED_BYTE&&(at=n.R8)),S===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(at=n.R8UI),Y===n.UNSIGNED_SHORT&&(at=n.R16UI),Y===n.UNSIGNED_INT&&(at=n.R32UI),Y===n.BYTE&&(at=n.R8I),Y===n.SHORT&&(at=n.R16I),Y===n.INT&&(at=n.R32I)),S===n.RG&&(Y===n.FLOAT&&(at=n.RG32F),Y===n.HALF_FLOAT&&(at=n.RG16F),Y===n.UNSIGNED_BYTE&&(at=n.RG8)),S===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(at=n.RG8UI),Y===n.UNSIGNED_SHORT&&(at=n.RG16UI),Y===n.UNSIGNED_INT&&(at=n.RG32UI),Y===n.BYTE&&(at=n.RG8I),Y===n.SHORT&&(at=n.RG16I),Y===n.INT&&(at=n.RG32I)),S===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(at=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(at=n.RGB16UI),Y===n.UNSIGNED_INT&&(at=n.RGB32UI),Y===n.BYTE&&(at=n.RGB8I),Y===n.SHORT&&(at=n.RGB16I),Y===n.INT&&(at=n.RGB32I)),S===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(at=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(at=n.RGBA16UI),Y===n.UNSIGNED_INT&&(at=n.RGBA32UI),Y===n.BYTE&&(at=n.RGBA8I),Y===n.SHORT&&(at=n.RGBA16I),Y===n.INT&&(at=n.RGBA32I)),S===n.RGB&&(Y===n.UNSIGNED_INT_5_9_9_9_REV&&(at=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(at=n.R11F_G11F_B10F)),S===n.RGBA){const Wt=ut?uc:Re.getTransfer(st);Y===n.FLOAT&&(at=n.RGBA32F),Y===n.HALF_FLOAT&&(at=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(at=Wt===Ne?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(at=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(at=n.RGB5_A1)}return(at===n.R16F||at===n.R32F||at===n.RG16F||at===n.RG32F||at===n.RGBA16F||at===n.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function v(D,S){let Y;return D?S===null||S===Wr||S===Fa?Y=n.DEPTH24_STENCIL8:S===rs?Y=n.DEPTH32F_STENCIL8:S===Na&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Wr||S===Fa?Y=n.DEPTH_COMPONENT24:S===rs?Y=n.DEPTH_COMPONENT32F:S===Na&&(Y=n.DEPTH_COMPONENT16),Y}function E(D,S){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==_i&&D.minFilter!==wi?Math.log2(Math.max(S.width,S.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?S.mipmaps.length:1}function b(D){const S=D.target;S.removeEventListener("dispose",b),A(S),S.isVideoTexture&&f.delete(S)}function R(D){const S=D.target;S.removeEventListener("dispose",R),x(S)}function A(D){const S=i.get(D);if(S.__webglInit===void 0)return;const Y=D.source,st=h.get(Y);if(st){const ut=st[S.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&w(D),Object.keys(st).length===0&&h.delete(Y)}i.remove(D)}function w(D){const S=i.get(D);n.deleteTexture(S.__webglTexture);const Y=D.source,st=h.get(Y);delete st[S.__cacheKey],o.memory.textures--}function x(D){const S=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(S.__webglFramebuffer[st]))for(let ut=0;ut<S.__webglFramebuffer[st].length;ut++)n.deleteFramebuffer(S.__webglFramebuffer[st][ut]);else n.deleteFramebuffer(S.__webglFramebuffer[st]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[st])}else{if(Array.isArray(S.__webglFramebuffer))for(let st=0;st<S.__webglFramebuffer.length;st++)n.deleteFramebuffer(S.__webglFramebuffer[st]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let st=0;st<S.__webglColorRenderbuffer.length;st++)S.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[st]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const Y=D.textures;for(let st=0,ut=Y.length;st<ut;st++){const at=i.get(Y[st]);at.__webglTexture&&(n.deleteTexture(at.__webglTexture),o.memory.textures--),i.remove(Y[st])}i.remove(D)}let C=0;function L(){C=0}function I(){const D=C;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),C+=1,D}function F(D){const S=[];return S.push(D.wrapS),S.push(D.wrapT),S.push(D.wrapR||0),S.push(D.magFilter),S.push(D.minFilter),S.push(D.anisotropy),S.push(D.internalFormat),S.push(D.format),S.push(D.type),S.push(D.generateMipmaps),S.push(D.premultiplyAlpha),S.push(D.flipY),S.push(D.unpackAlignment),S.push(D.colorSpace),S.join()}function O(D,S){const Y=i.get(D);if(D.isVideoTexture&&wt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Y.__version!==D.version){const st=D.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(Y,D,S);return}}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+S)}function V(D,S){const Y=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){z(Y,D,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+S)}function G(D,S){const Y=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){z(Y,D,S);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+S)}function B(D,S){const Y=i.get(D);if(D.version>0&&Y.__version!==D.version){k(Y,D,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+S)}const j={[cr]:n.REPEAT,[Ir]:n.CLAMP_TO_EDGE,[u1]:n.MIRRORED_REPEAT},tt={[_i]:n.NEAREST,[w3]:n.NEAREST_MIPMAP_NEAREST,[s0]:n.NEAREST_MIPMAP_LINEAR,[wi]:n.LINEAR,[rl]:n.LINEAR_MIPMAP_NEAREST,[Qs]:n.LINEAR_MIPMAP_LINEAR},rt={[R3]:n.NEVER,[I3]:n.ALWAYS,[C3]:n.LESS,[Wd]:n.LEQUAL,[P3]:n.EQUAL,[U3]:n.GEQUAL,[D3]:n.GREATER,[L3]:n.NOTEQUAL};function Ct(D,S){if(S.type===rs&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===wi||S.magFilter===rl||S.magFilter===s0||S.magFilter===Qs||S.minFilter===wi||S.minFilter===rl||S.minFilter===s0||S.minFilter===Qs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,j[S.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,j[S.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,j[S.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,tt[S.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,tt[S.minFilter]),S.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,rt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===_i||S.minFilter!==s0&&S.minFilter!==Qs||S.type===rs&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function At(D,S){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,S.addEventListener("dispose",b));const st=S.source;let ut=h.get(st);ut===void 0&&(ut={},h.set(st,ut));const at=F(S);if(at!==D.__cacheKey){ut[at]===void 0&&(ut[at]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ut[at].usedTimes++;const Wt=ut[D.__cacheKey];Wt!==void 0&&(ut[D.__cacheKey].usedTimes--,Wt.usedTimes===0&&w(S)),D.__cacheKey=at,D.__webglTexture=ut[at].texture}return Y}function kt(D,S,Y){return Math.floor(Math.floor(D/Y)/S)}function $t(D,S,Y,st){const at=D.updateRanges;if(at.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,Y,st,S.data);else{at.sort((pt,Dt)=>pt.start-Dt.start);let Wt=0;for(let pt=1;pt<at.length;pt++){const Dt=at[Wt],ne=at[pt],jt=Dt.start+Dt.count,Rt=kt(ne.start,S.width,4),me=kt(Dt.start,S.width,4);ne.start<=jt+1&&Rt===me&&kt(ne.start+ne.count-1,S.width,4)===Rt?Dt.count=Math.max(Dt.count,ne.start+ne.count-Dt.start):(++Wt,at[Wt]=ne)}at.length=Wt+1;const xt=n.getParameter(n.UNPACK_ROW_LENGTH),Xt=n.getParameter(n.UNPACK_SKIP_PIXELS),Yt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let pt=0,Dt=at.length;pt<Dt;pt++){const ne=at[pt],jt=Math.floor(ne.start/4),Rt=Math.ceil(ne.count/4),me=jt%S.width,H=Math.floor(jt/S.width),mt=Rt,Mt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,me),n.pixelStorei(n.UNPACK_SKIP_ROWS,H),e.texSubImage2D(n.TEXTURE_2D,0,me,H,mt,Mt,Y,st,S.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,xt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Yt)}}function z(D,S,Y){let st=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(st=n.TEXTURE_3D);const ut=At(D,S),at=S.source;e.bindTexture(st,D.__webglTexture,n.TEXTURE0+Y);const Wt=i.get(at);if(at.version!==Wt.__version||ut===!0){e.activeTexture(n.TEXTURE0+Y);const xt=Re.getPrimaries(Re.workingColorSpace),Xt=S.colorSpace===Cs?null:Re.getPrimaries(S.colorSpace),Yt=S.colorSpace===Cs||xt===Xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let pt=_(S.image,!1,s.maxTextureSize);pt=le(S,pt);const Dt=r.convert(S.format,S.colorSpace),ne=r.convert(S.type);let jt=y(S.internalFormat,Dt,ne,S.colorSpace,S.isVideoTexture);Ct(st,S);let Rt;const me=S.mipmaps,H=S.isVideoTexture!==!0,mt=Wt.__version===void 0||ut===!0,Mt=at.dataReady,Ot=E(S,pt);if(S.isDepthTexture)jt=v(S.format===Oa,S.type),mt&&(H?e.texStorage2D(n.TEXTURE_2D,1,jt,pt.width,pt.height):e.texImage2D(n.TEXTURE_2D,0,jt,pt.width,pt.height,0,Dt,ne,null));else if(S.isDataTexture)if(me.length>0){H&&mt&&e.texStorage2D(n.TEXTURE_2D,Ot,jt,me[0].width,me[0].height);for(let ht=0,ft=me.length;ht<ft;ht++)Rt=me[ht],H?Mt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,Rt.width,Rt.height,Dt,ne,Rt.data):e.texImage2D(n.TEXTURE_2D,ht,jt,Rt.width,Rt.height,0,Dt,ne,Rt.data);S.generateMipmaps=!1}else H?(mt&&e.texStorage2D(n.TEXTURE_2D,Ot,jt,pt.width,pt.height),Mt&&$t(S,pt,Dt,ne)):e.texImage2D(n.TEXTURE_2D,0,jt,pt.width,pt.height,0,Dt,ne,pt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){H&&mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,jt,me[0].width,me[0].height,pt.depth);for(let ht=0,ft=me.length;ht<ft;ht++)if(Rt=me[ht],S.format!==Ei)if(Dt!==null)if(H){if(Mt)if(S.layerUpdates.size>0){const Ht=lh(Rt.width,Rt.height,S.format,S.type);for(const ue of S.layerUpdates){const ke=Rt.data.subarray(ue*Ht/Rt.data.BYTES_PER_ELEMENT,(ue+1)*Ht/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,ue,Rt.width,Rt.height,1,Dt,ke)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,Rt.width,Rt.height,pt.depth,Dt,Rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ht,jt,Rt.width,Rt.height,pt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,Rt.width,Rt.height,pt.depth,Dt,ne,Rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ht,jt,Rt.width,Rt.height,pt.depth,0,Dt,ne,Rt.data)}else{H&&mt&&e.texStorage2D(n.TEXTURE_2D,Ot,jt,me[0].width,me[0].height);for(let ht=0,ft=me.length;ht<ft;ht++)Rt=me[ht],S.format!==Ei?Dt!==null?H?Mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ht,0,0,Rt.width,Rt.height,Dt,Rt.data):e.compressedTexImage2D(n.TEXTURE_2D,ht,jt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Mt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,Rt.width,Rt.height,Dt,ne,Rt.data):e.texImage2D(n.TEXTURE_2D,ht,jt,Rt.width,Rt.height,0,Dt,ne,Rt.data)}else if(S.isDataArrayTexture)if(H){if(mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,jt,pt.width,pt.height,pt.depth),Mt)if(S.layerUpdates.size>0){const ht=lh(pt.width,pt.height,S.format,S.type);for(const ft of S.layerUpdates){const Ht=pt.data.subarray(ft*ht/pt.data.BYTES_PER_ELEMENT,(ft+1)*ht/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ft,pt.width,pt.height,1,Dt,ne,Ht)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Dt,ne,pt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,jt,pt.width,pt.height,pt.depth,0,Dt,ne,pt.data);else if(S.isData3DTexture)H?(mt&&e.texStorage3D(n.TEXTURE_3D,Ot,jt,pt.width,pt.height,pt.depth),Mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Dt,ne,pt.data)):e.texImage3D(n.TEXTURE_3D,0,jt,pt.width,pt.height,pt.depth,0,Dt,ne,pt.data);else if(S.isFramebufferTexture){if(mt)if(H)e.texStorage2D(n.TEXTURE_2D,Ot,jt,pt.width,pt.height);else{let ht=pt.width,ft=pt.height;for(let Ht=0;Ht<Ot;Ht++)e.texImage2D(n.TEXTURE_2D,Ht,jt,ht,ft,0,Dt,ne,null),ht>>=1,ft>>=1}}else if(me.length>0){if(H&&mt){const ht=Jt(me[0]);e.texStorage2D(n.TEXTURE_2D,Ot,jt,ht.width,ht.height)}for(let ht=0,ft=me.length;ht<ft;ht++)Rt=me[ht],H?Mt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,Dt,ne,Rt):e.texImage2D(n.TEXTURE_2D,ht,jt,Dt,ne,Rt);S.generateMipmaps=!1}else if(H){if(mt){const ht=Jt(pt);e.texStorage2D(n.TEXTURE_2D,Ot,jt,ht.width,ht.height)}Mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Dt,ne,pt)}else e.texImage2D(n.TEXTURE_2D,0,jt,Dt,ne,pt);g(S)&&p(st),Wt.__version=at.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function k(D,S,Y){if(S.image.length!==6)return;const st=At(D,S),ut=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+Y);const at=i.get(ut);if(ut.version!==at.__version||st===!0){e.activeTexture(n.TEXTURE0+Y);const Wt=Re.getPrimaries(Re.workingColorSpace),xt=S.colorSpace===Cs?null:Re.getPrimaries(S.colorSpace),Xt=S.colorSpace===Cs||Wt===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);const Yt=S.isCompressedTexture||S.image[0].isCompressedTexture,pt=S.image[0]&&S.image[0].isDataTexture,Dt=[];for(let ft=0;ft<6;ft++)!Yt&&!pt?Dt[ft]=_(S.image[ft],!0,s.maxCubemapSize):Dt[ft]=pt?S.image[ft].image:S.image[ft],Dt[ft]=le(S,Dt[ft]);const ne=Dt[0],jt=r.convert(S.format,S.colorSpace),Rt=r.convert(S.type),me=y(S.internalFormat,jt,Rt,S.colorSpace),H=S.isVideoTexture!==!0,mt=at.__version===void 0||st===!0,Mt=ut.dataReady;let Ot=E(S,ne);Ct(n.TEXTURE_CUBE_MAP,S);let ht;if(Yt){H&&mt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ot,me,ne.width,ne.height);for(let ft=0;ft<6;ft++){ht=Dt[ft].mipmaps;for(let Ht=0;Ht<ht.length;Ht++){const ue=ht[Ht];S.format!==Ei?jt!==null?H?Mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht,0,0,ue.width,ue.height,jt,ue.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht,me,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht,0,0,ue.width,ue.height,jt,Rt,ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht,me,ue.width,ue.height,0,jt,Rt,ue.data)}}}else{if(ht=S.mipmaps,H&&mt){ht.length>0&&Ot++;const ft=Jt(Dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ot,me,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(pt){H?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Dt[ft].width,Dt[ft].height,jt,Rt,Dt[ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,me,Dt[ft].width,Dt[ft].height,0,jt,Rt,Dt[ft].data);for(let Ht=0;Ht<ht.length;Ht++){const ke=ht[Ht].image[ft].image;H?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht+1,0,0,ke.width,ke.height,jt,Rt,ke.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht+1,me,ke.width,ke.height,0,jt,Rt,ke.data)}}else{H?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,jt,Rt,Dt[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,me,jt,Rt,Dt[ft]);for(let Ht=0;Ht<ht.length;Ht++){const ue=ht[Ht];H?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht+1,0,0,jt,Rt,ue.image[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht+1,me,jt,Rt,ue.image[ft])}}}g(S)&&p(n.TEXTURE_CUBE_MAP),at.__version=ut.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function Z(D,S,Y,st,ut,at){const Wt=r.convert(Y.format,Y.colorSpace),xt=r.convert(Y.type),Xt=y(Y.internalFormat,Wt,xt,Y.colorSpace),Yt=i.get(S),pt=i.get(Y);if(pt.__renderTarget=S,!Yt.__hasExternalTextures){const Dt=Math.max(1,S.width>>at),ne=Math.max(1,S.height>>at);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,at,Xt,Dt,ne,S.depth,0,Wt,xt,null):e.texImage2D(ut,at,Xt,Dt,ne,0,Wt,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),lt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,ut,pt.__webglTexture,0,he(S)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,ut,pt.__webglTexture,at),e.bindFramebuffer(n.FRAMEBUFFER,null)}function K(D,S,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,D),S.depthBuffer){const st=S.depthTexture,ut=st&&st.isDepthTexture?st.type:null,at=v(S.stencilBuffer,ut),Wt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=he(S);lt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt,at,S.width,S.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,at,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,at,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Wt,n.RENDERBUFFER,D)}else{const st=S.textures;for(let ut=0;ut<st.length;ut++){const at=st[ut],Wt=r.convert(at.format,at.colorSpace),xt=r.convert(at.type),Xt=y(at.internalFormat,Wt,xt,at.colorSpace),Yt=he(S);Y&&lt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt,Xt,S.width,S.height):lt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt,Xt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Xt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function it(D,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=i.get(S.depthTexture);st.__renderTarget=S,(!st.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),O(S.depthTexture,0);const ut=st.__webglTexture,at=he(S);if(S.depthTexture.format===za)lt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0);else if(S.depthTexture.format===Oa)lt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function bt(D){const S=i.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==D.depthTexture){const st=D.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),st){const ut=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,st.removeEventListener("dispose",ut)};st.addEventListener("dispose",ut),S.__depthDisposeCallback=ut}S.__boundDepthTexture=st}if(D.depthTexture&&!S.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");const st=D.texture.mipmaps;st&&st.length>0?it(S.__webglFramebuffer[0],D):it(S.__webglFramebuffer,D)}else if(Y){S.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[st]),S.__webglDepthbuffer[st]===void 0)S.__webglDepthbuffer[st]=n.createRenderbuffer(),K(S.__webglDepthbuffer[st],D,!1);else{const ut=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=S.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,at),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,at)}}else{const st=D.texture.mipmaps;if(st&&st.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),K(S.__webglDepthbuffer,D,!1);else{const ut=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,at),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,at)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Gt(D,S,Y){const st=i.get(D);S!==void 0&&Z(st.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&bt(D)}function U(D){const S=D.texture,Y=i.get(D),st=i.get(S);D.addEventListener("dispose",R);const ut=D.textures,at=D.isWebGLCubeRenderTarget===!0,Wt=ut.length>1;if(Wt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=S.version,o.memory.textures++),at){Y.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer[xt]=[];for(let Xt=0;Xt<S.mipmaps.length;Xt++)Y.__webglFramebuffer[xt][Xt]=n.createFramebuffer()}else Y.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let xt=0;xt<S.mipmaps.length;xt++)Y.__webglFramebuffer[xt]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Wt)for(let xt=0,Xt=ut.length;xt<Xt;xt++){const Yt=i.get(ut[xt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&lt(D)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let xt=0;xt<ut.length;xt++){const Xt=ut[xt];Y.__webglColorRenderbuffer[xt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[xt]);const Yt=r.convert(Xt.format,Xt.colorSpace),pt=r.convert(Xt.type),Dt=y(Xt.internalFormat,Yt,pt,Xt.colorSpace,D.isXRRenderTarget===!0),ne=he(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,Dt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,Y.__webglColorRenderbuffer[xt])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),K(Y.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(at){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),Ct(n.TEXTURE_CUBE_MAP,S);for(let xt=0;xt<6;xt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Xt=0;Xt<S.mipmaps.length;Xt++)Z(Y.__webglFramebuffer[xt][Xt],D,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt);else Z(Y.__webglFramebuffer[xt],D,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);g(S)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Wt){for(let xt=0,Xt=ut.length;xt<Xt;xt++){const Yt=ut[xt],pt=i.get(Yt);let Dt=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Dt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Dt,pt.__webglTexture),Ct(Dt,Yt),Z(Y.__webglFramebuffer,D,Yt,n.COLOR_ATTACHMENT0+xt,Dt,0),g(Yt)&&p(Dt)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(xt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,st.__webglTexture),Ct(xt,S),S.mipmaps&&S.mipmaps.length>0)for(let Xt=0;Xt<S.mipmaps.length;Xt++)Z(Y.__webglFramebuffer[Xt],D,S,n.COLOR_ATTACHMENT0,xt,Xt);else Z(Y.__webglFramebuffer,D,S,n.COLOR_ATTACHMENT0,xt,0);g(S)&&p(xt),e.unbindTexture()}D.depthBuffer&&bt(D)}function Ut(D){const S=D.textures;for(let Y=0,st=S.length;Y<st;Y++){const ut=S[Y];if(g(ut)){const at=M(D),Wt=i.get(ut).__webglTexture;e.bindTexture(at,Wt),p(at),e.unbindTexture()}}}const gt=[],Lt=[];function _t(D){if(D.samples>0){if(lt(D)===!1){const S=D.textures,Y=D.width,st=D.height;let ut=n.COLOR_BUFFER_BIT;const at=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Wt=i.get(D),xt=S.length>1;if(xt)for(let Yt=0;Yt<S.length;Yt++)e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer);const Xt=D.texture.mipmaps;Xt&&Xt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Yt=0;Yt<S.length;Yt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),xt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Wt.__webglColorRenderbuffer[Yt]);const pt=i.get(S[Yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pt,0)}n.blitFramebuffer(0,0,Y,st,0,0,Y,st,ut,n.NEAREST),c===!0&&(gt.length=0,Lt.length=0,gt.push(n.COLOR_ATTACHMENT0+Yt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(gt.push(at),Lt.push(at),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Lt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xt)for(let Yt=0;Yt<S.length;Yt++){e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Yt,n.RENDERBUFFER,Wt.__webglColorRenderbuffer[Yt]);const pt=i.get(S[Yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Yt,n.TEXTURE_2D,pt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const S=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function he(D){return Math.min(s.maxSamples,D.samples)}function lt(D){const S=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function wt(D){const S=o.render.frame;f.get(D)!==S&&(f.set(D,S),D.update())}function le(D,S){const Y=D.colorSpace,st=D.format,ut=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Y!==$o&&Y!==Cs&&(Re.getTransfer(Y)===Ne?(st!==Ei||ut!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),S}function Jt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=O,this.setTexture2DArray=V,this.setTexture3D=G,this.setTextureCube=B,this.rebindTextures=Gt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Ut,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=lt}function I8(n,t){function e(i,s=Cs){let r;const o=Re.getTransfer(s);if(i===Xi)return n.UNSIGNED_BYTE;if(i===mf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zd)return n.BYTE;if(i===Od)return n.SHORT;if(i===Na)return n.UNSIGNED_SHORT;if(i===pf)return n.INT;if(i===Wr)return n.UNSIGNED_INT;if(i===rs)return n.FLOAT;if(i===Kr)return n.HALF_FLOAT;if(i===Hd)return n.ALPHA;if(i===Vd)return n.RGB;if(i===Ei)return n.RGBA;if(i===za)return n.DEPTH_COMPONENT;if(i===Oa)return n.DEPTH_STENCIL;if(i===_f)return n.RED;if(i===xf)return n.RED_INTEGER;if(i===Gd)return n.RG;if(i===vf)return n.RG_INTEGER;if(i===Mf)return n.RGBA_INTEGER;if(i===Y0||i===j0||i===$0||i===K0)if(o===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Y0)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===j0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===K0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Y0)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===j0)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$0)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===K0)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===h1||i===d1||i===p1||i===m1)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===h1)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===d1)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===p1)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===m1)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===g1||i===_1||i===x1)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===g1||i===_1)return o===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===x1)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===v1||i===M1||i===y1||i===b1||i===S1||i===w1||i===E1||i===T1||i===A1||i===R1||i===C1||i===P1||i===D1||i===L1)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===v1)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===M1)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===y1)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===b1)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===S1)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===w1)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===E1)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===T1)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===A1)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===R1)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===C1)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===P1)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===D1)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===L1)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===U1||i===I1||i===N1)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===U1)return o===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===I1)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===N1)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===F1||i===z1||i===O1||i===k1)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===F1)return r.COMPRESSED_RED_RGTC1_EXT;if(i===z1)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===O1)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===k1)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const N8=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F8=`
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

}`;class z8{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new n2(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Qn({vertexShader:N8,fragmentShader:F8,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ke(new xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class O8 extends sa{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,u=null,h=null,d=null,m=null;const _=typeof XRWebGLBinding<"u",g=new z8,p={},M=e.getContextAttributes();let y=null,v=null;const E=[],b=[],R=new Nt;let A=null;const w=new mi;w.viewport=new Le;const x=new mi;x.viewport=new Le;const C=[w,x],L=new r4;let I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let k=E[z];return k===void 0&&(k=new Tl,E[z]=k),k.getTargetRaySpace()},this.getControllerGrip=function(z){let k=E[z];return k===void 0&&(k=new Tl,E[z]=k),k.getGripSpace()},this.getHand=function(z){let k=E[z];return k===void 0&&(k=new Tl,E[z]=k),k.getHandSpace()};function O(z){const k=b.indexOf(z.inputSource);if(k===-1)return;const Z=E[k];Z!==void 0&&(Z.update(z.inputSource,z.frame,l||o),Z.dispatchEvent({type:z.type,data:z.inputSource}))}function V(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",G);for(let z=0;z<E.length;z++){const k=b[z];k!==null&&(b[z]=null,E[z].disconnect(k))}I=null,F=null,g.reset();for(const z in p)delete p[z];t.setRenderTarget(y),d=null,h=null,u=null,s=null,v=null,$t.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",V),s.addEventListener("inputsourceschange",G),M.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,K=null,it=null;M.depth&&(it=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=M.stencil?Oa:za,K=M.stencil?Fa:Wr);const bt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(bt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new zs(h.textureWidth,h.textureHeight,{format:Ei,type:Xi,depthTexture:new Cf(h.textureWidth,h.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const Z={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Z),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new zs(d.framebufferWidth,d.framebufferHeight,{format:Ei,type:Xi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(z){for(let k=0;k<z.removed.length;k++){const Z=z.removed[k],K=b.indexOf(Z);K>=0&&(b[K]=null,E[K].disconnect(Z))}for(let k=0;k<z.added.length;k++){const Z=z.added[k];let K=b.indexOf(Z);if(K===-1){for(let bt=0;bt<E.length;bt++)if(bt>=b.length){b.push(Z),K=bt;break}else if(b[bt]===null){b[bt]=Z,K=bt;break}if(K===-1)break}const it=E[K];it&&it.connect(Z)}}const B=new N,j=new N;function tt(z,k,Z){B.setFromMatrixPosition(k.matrixWorld),j.setFromMatrixPosition(Z.matrixWorld);const K=B.distanceTo(j),it=k.projectionMatrix.elements,bt=Z.projectionMatrix.elements,Gt=it[14]/(it[10]-1),U=it[14]/(it[10]+1),Ut=(it[9]+1)/it[5],gt=(it[9]-1)/it[5],Lt=(it[8]-1)/it[0],_t=(bt[8]+1)/bt[0],he=Gt*Lt,lt=Gt*_t,wt=K/(-Lt+_t),le=wt*-Lt;if(k.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(le),z.translateZ(wt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),it[10]===-1)z.projectionMatrix.copy(k.projectionMatrix),z.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{const Jt=Gt+wt,D=U+wt,S=he-le,Y=lt+(K-le),st=Ut*U/D*Jt,ut=gt*U/D*Jt;z.projectionMatrix.makePerspective(S,Y,st,ut,Jt,D),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function rt(z,k){k===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(k.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let k=z.near,Z=z.far;g.texture!==null&&(g.depthNear>0&&(k=g.depthNear),g.depthFar>0&&(Z=g.depthFar)),L.near=x.near=w.near=k,L.far=x.far=w.far=Z,(I!==L.near||F!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,F=L.far),L.layers.mask=z.layers.mask|6,w.layers.mask=L.layers.mask&3,x.layers.mask=L.layers.mask&5;const K=z.parent,it=L.cameras;rt(L,K);for(let bt=0;bt<it.length;bt++)rt(it[bt],K);it.length===2?tt(L,w,x):L.projectionMatrix.copy(w.projectionMatrix),Ct(z,L,K)};function Ct(z,k,Z){Z===null?z.matrix.copy(k.matrixWorld):(z.matrix.copy(Z.matrixWorld),z.matrix.invert(),z.matrix.multiply(k.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(k.projectionMatrix),z.projectionMatrixInverse.copy(k.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=ka*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(z){c=z,h!==null&&(h.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(z){return p[z]};let At=null;function kt(z,k){if(f=k.getViewerPose(l||o),m=k,f!==null){const Z=f.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let K=!1;Z.length!==L.cameras.length&&(L.cameras.length=0,K=!0);for(let U=0;U<Z.length;U++){const Ut=Z[U];let gt=null;if(d!==null)gt=d.getViewport(Ut);else{const _t=u.getViewSubImage(h,Ut);gt=_t.viewport,U===0&&(t.setRenderTargetTextures(v,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(v))}let Lt=C[U];Lt===void 0&&(Lt=new mi,Lt.layers.enable(U),Lt.viewport=new Le,C[U]=Lt),Lt.matrix.fromArray(Ut.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(Ut.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(gt.x,gt.y,gt.width,gt.height),U===0&&(L.matrix.copy(Lt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),K===!0&&L.cameras.push(Lt)}const it=s.enabledFeatures;if(it&&it.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const U=u.getDepthInformation(Z[0]);U&&U.isValid&&U.texture&&g.init(U,s.renderState)}if(it&&it.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let U=0;U<Z.length;U++){const Ut=Z[U].camera;if(Ut){let gt=p[Ut];gt||(gt=new n2,p[Ut]=gt);const Lt=u.getCameraImage(Ut);gt.sourceTexture=Lt}}}}for(let Z=0;Z<E.length;Z++){const K=b[Z],it=E[Z];K!==null&&it!==void 0&&it.update(K,k,l||o)}At&&At(z,k),k.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:k}),m=null}const $t=new o2;$t.setAnimationLoop(kt),this.setAnimationLoop=function(z){At=z},this.dispose=function(){}}}const wr=new qi,k8=new ce;function B8(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Kd(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,M,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Jn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Jn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=t.get(p),y=M.envMap,v=M.envMapRotation;y&&(g.envMap.value=y,wr.copy(v),wr.x*=-1,wr.y*=-1,wr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),g.envMapRotation.value.setFromMatrix4(k8.makeRotationFromEuler(wr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function H8(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){const v=y.program;i.uniformBlockBinding(M,v)}function l(M,y){let v=s[M.id];v===void 0&&(m(M),v=f(M),s[M.id]=v,M.addEventListener("dispose",g));const E=y.program;i.updateUBOMapping(M,E);const b=t.render.frame;r[M.id]!==b&&(h(M),r[M.id]=b)}function f(M){const y=u();M.__bindingPointIndex=y;const v=n.createBuffer(),E=M.__size,b=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,E,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const y=s[M.id],v=M.uniforms,E=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let b=0,R=v.length;b<R;b++){const A=Array.isArray(v[b])?v[b]:[v[b]];for(let w=0,x=A.length;w<x;w++){const C=A[w];if(d(C,b,w,E)===!0){const L=C.__offset,I=Array.isArray(C.value)?C.value:[C.value];let F=0;for(let O=0;O<I.length;O++){const V=I[O],G=_(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,L+F,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,F),F+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,y,v,E){const b=M.value,R=y+"_"+v;if(E[R]===void 0)return typeof b=="number"||typeof b=="boolean"?E[R]=b:E[R]=b.clone(),!0;{const A=E[R];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return E[R]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function m(M){const y=M.uniforms;let v=0;const E=16;for(let R=0,A=y.length;R<A;R++){const w=Array.isArray(y[R])?y[R]:[y[R]];for(let x=0,C=w.length;x<C;x++){const L=w[x],I=Array.isArray(L.value)?L.value:[L.value];for(let F=0,O=I.length;F<O;F++){const V=I[F],G=_(V),B=v%E,j=B%G.boundary,tt=B+j;v+=j,tt!==0&&E-tt<G.storage&&(v+=E-tt),L.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=G.storage}}}const b=v%E;return b>0&&(v+=E-b),M.__size=v,M.__cache={},this}function _(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){const y=M.target;y.removeEventListener("dispose",g);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class V8{constructor(t={}){const{canvas:e=Z3(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let E=!1;this._outputColorSpace=Gn;let b=0,R=0,A=null,w=-1,x=null;const C=new Le,L=new Le;let I=null;const F=new yt(0);let O=0,V=e.width,G=e.height,B=1,j=null,tt=null;const rt=new Le(0,0,V,G),Ct=new Le(0,0,V,G);let At=!1;const kt=new ra;let $t=!1,z=!1;const k=new ce,Z=new N,K=new Le,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function Gt(){return A===null?B:1}let U=i;function Ut(T,W){return e.getContext(T,W)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${df}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",ht,!1),U===null){const W="webgl2";if(U=Ut(W,T),U===null)throw Ut(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let gt,Lt,_t,he,lt,wt,le,Jt,D,S,Y,st,ut,at,Wt,xt,Xt,Yt,pt,Dt,ne,jt,Rt,me;function H(){gt=new J5(U),gt.init(),jt=new I8(U,gt),Lt=new X5(U,gt,t,jt),_t=new L8(U,gt),Lt.reversedDepthBuffer&&h&&_t.buffers.depth.setReversed(!0),he=new e6(U),lt=new v8,wt=new U8(U,gt,_t,lt,Lt,jt,he),le=new Y5(v),Jt=new Z5(v),D=new a4(U),Rt=new G5(U,D),S=new Q5(U,D,he,Rt),Y=new i6(U,S,D,he),pt=new n6(U,Lt,wt),xt=new q5(lt),st=new x8(v,le,Jt,gt,Lt,Rt,xt),ut=new B8(v,lt),at=new y8,Wt=new A8(gt),Yt=new V5(v,le,Jt,_t,Y,d,c),Xt=new P8(v,Y,Lt),me=new H8(U,he,Lt,_t),Dt=new W5(U,gt,he),ne=new t6(U,gt,he),he.programs=st.programs,v.capabilities=Lt,v.extensions=gt,v.properties=lt,v.renderLists=at,v.shadowMap=Xt,v.state=_t,v.info=he}H();const mt=new O8(v,U);this.xr=mt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const T=gt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=gt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(T){T!==void 0&&(B=T,this.setSize(V,G,!1))},this.getSize=function(T){return T.set(V,G)},this.setSize=function(T,W,J=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,G=W,e.width=Math.floor(T*B),e.height=Math.floor(W*B),J===!0&&(e.style.width=T+"px",e.style.height=W+"px"),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(V*B,G*B).floor()},this.setDrawingBufferSize=function(T,W,J){V=T,G=W,B=J,e.width=Math.floor(T*J),e.height=Math.floor(W*J),this.setViewport(0,0,T,W)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(rt)},this.setViewport=function(T,W,J,et){T.isVector4?rt.set(T.x,T.y,T.z,T.w):rt.set(T,W,J,et),_t.viewport(C.copy(rt).multiplyScalar(B).round())},this.getScissor=function(T){return T.copy(Ct)},this.setScissor=function(T,W,J,et){T.isVector4?Ct.set(T.x,T.y,T.z,T.w):Ct.set(T,W,J,et),_t.scissor(L.copy(Ct).multiplyScalar(B).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(T){_t.setScissorTest(At=T)},this.setOpaqueSort=function(T){j=T},this.setTransparentSort=function(T){tt=T},this.getClearColor=function(T){return T.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor(...arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha(...arguments)},this.clear=function(T=!0,W=!0,J=!0){let et=0;if(T){let X=!1;if(A!==null){const dt=A.texture.format;X=dt===Mf||dt===vf||dt===xf}if(X){const dt=A.texture.type,Pt=dt===Xi||dt===Wr||dt===Na||dt===Fa||dt===mf||dt===gf,Bt=Yt.getClearColor(),It=Yt.getClearAlpha(),ee=Bt.r,re=Bt.g,Zt=Bt.b;Pt?(m[0]=ee,m[1]=re,m[2]=Zt,m[3]=It,U.clearBufferuiv(U.COLOR,0,m)):(_[0]=ee,_[1]=re,_[2]=Zt,_[3]=It,U.clearBufferiv(U.COLOR,0,_))}else et|=U.COLOR_BUFFER_BIT}W&&(et|=U.DEPTH_BUFFER_BIT),J&&(et|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Yt.dispose(),at.dispose(),Wt.dispose(),lt.dispose(),le.dispose(),Jt.dispose(),Y.dispose(),Rt.dispose(),me.dispose(),st.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Zi),mt.removeEventListener("sessionend",Mu),_r.stop()};function Mt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const T=he.autoReset,W=Xt.enabled,J=Xt.autoUpdate,et=Xt.needsUpdate,X=Xt.type;H(),he.autoReset=T,Xt.enabled=W,Xt.autoUpdate=J,Xt.needsUpdate=et,Xt.type=X}function ht(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ft(T){const W=T.target;W.removeEventListener("dispose",ft),Ht(W)}function Ht(T){ue(T),lt.remove(T)}function ue(T){const W=lt.get(T).programs;W!==void 0&&(W.forEach(function(J){st.releaseProgram(J)}),T.isShaderMaterial&&st.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,J,et,X,dt){W===null&&(W=it);const Pt=X.isMesh&&X.matrixWorld.determinant()<0,Bt=Gp(T,W,J,et,X);_t.setMaterial(et,Pt);let It=J.index,ee=1;if(et.wireframe===!0){if(It=S.getWireframeAttribute(J),It===void 0)return;ee=2}const re=J.drawRange,Zt=J.attributes.position;let Me=re.start*ee,Ie=(re.start+re.count)*ee;dt!==null&&(Me=Math.max(Me,dt.start*ee),Ie=Math.min(Ie,(dt.start+dt.count)*ee)),It!==null?(Me=Math.max(Me,0),Ie=Math.min(Ie,It.count)):Zt!=null&&(Me=Math.max(Me,0),Ie=Math.min(Ie,Zt.count));const Qe=Ie-Me;if(Qe<0||Qe===1/0)return;Rt.setup(X,et,Bt,J,It);let He,ze=Dt;if(It!==null&&(He=D.get(It),ze=ne,ze.setIndex(He)),X.isMesh)et.wireframe===!0?(_t.setLineWidth(et.wireframeLinewidth*Gt()),ze.setMode(U.LINES)):ze.setMode(U.TRIANGLES);else if(X.isLine){let Qt=et.linewidth;Qt===void 0&&(Qt=1),_t.setLineWidth(Qt*Gt()),X.isLineSegments?ze.setMode(U.LINES):X.isLineLoop?ze.setMode(U.LINE_LOOP):ze.setMode(U.LINE_STRIP)}else X.isPoints?ze.setMode(U.POINTS):X.isSprite&&ze.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Ha("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ze.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))ze.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Qt=X._multiDrawStarts,Xe=X._multiDrawCounts,Ae=X._multiDrawCount,ci=It?D.get(It).bytesPerElement:1,no=lt.get(et).currentProgram.getUniforms();for(let li=0;li<Ae;li++)no.setValue(U,"_gl_DrawID",li),ze.render(Qt[li]/ci,Xe[li])}else if(X.isInstancedMesh)ze.renderInstances(Me,Qe,X.count);else if(J.isInstancedBufferGeometry){const Qt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Xe=Math.min(J.instanceCount,Qt);ze.renderInstances(Me,Qe,Xe)}else ze.render(Me,Qe)};function ke(T,W,J){T.transparent===!0&&T.side===Rn&&T.forceSinglePass===!1?(T.side=Jn,T.needsUpdate=!0,i0(T,W,J),T.side=Fs,T.needsUpdate=!0,i0(T,W,J),T.side=Rn):i0(T,W,J)}this.compile=function(T,W,J=null){J===null&&(J=T),p=Wt.get(J),p.init(W),y.push(p),J.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),T!==J&&T.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const et=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const dt=X.material;if(dt)if(Array.isArray(dt))for(let Pt=0;Pt<dt.length;Pt++){const Bt=dt[Pt];ke(Bt,J,X),et.add(Bt)}else ke(dt,J,X),et.add(dt)}),p=y.pop(),et},this.compileAsync=function(T,W,J=null){const et=this.compile(T,W,J);return new Promise(X=>{function dt(){if(et.forEach(function(Pt){lt.get(Pt).currentProgram.isReady()&&et.delete(Pt)}),et.size===0){X(T);return}setTimeout(dt,10)}gt.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Pe=null;function gs(T){Pe&&Pe(T)}function Zi(){_r.stop()}function Mu(){_r.start()}const _r=new o2;_r.setAnimationLoop(gs),typeof self<"u"&&_r.setContext(self),this.setAnimationLoop=function(T){Pe=T,mt.setAnimationLoop(T),T===null?_r.stop():_r.start()},mt.addEventListener("sessionstart",Zi),mt.addEventListener("sessionend",Mu),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(W),W=mt.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,W,A),p=Wt.get(T,y.length),p.init(W),y.push(p),k.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),kt.setFromProjectionMatrix(k,os,W.reversedDepth),z=this.localClippingEnabled,$t=xt.init(this.clippingPlanes,z),g=at.get(T,M.length),g.init(),M.push(g),mt.enabled===!0&&mt.isPresenting===!0){const dt=v.xr.getDepthSensingMesh();dt!==null&&il(dt,W,-1/0,v.sortObjects)}il(T,W,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(j,tt),bt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,bt&&Yt.addToRenderList(g,T),this.info.render.frame++,$t===!0&&xt.beginShadows();const J=p.state.shadowsArray;Xt.render(J,T,W),$t===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const et=g.opaque,X=g.transmissive;if(p.setupLights(),W.isArrayCamera){const dt=W.cameras;if(X.length>0)for(let Pt=0,Bt=dt.length;Pt<Bt;Pt++){const It=dt[Pt];bu(et,X,T,It)}bt&&Yt.render(T);for(let Pt=0,Bt=dt.length;Pt<Bt;Pt++){const It=dt[Pt];yu(g,T,It,It.viewport)}}else X.length>0&&bu(et,X,T,W),bt&&Yt.render(T),yu(g,T,W);A!==null&&R===0&&(wt.updateMultisampleRenderTarget(A),wt.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(v,T,W),Rt.resetDefaultState(),w=-1,x=null,y.pop(),y.length>0?(p=y[y.length-1],$t===!0&&xt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function il(T,W,J,et){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||kt.intersectsSprite(T)){et&&K.setFromMatrixPosition(T.matrixWorld).applyMatrix4(k);const Pt=Y.update(T),Bt=T.material;Bt.visible&&g.push(T,Pt,Bt,J,K.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||kt.intersectsObject(T))){const Pt=Y.update(T),Bt=T.material;if(et&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),K.copy(T.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),K.copy(Pt.boundingSphere.center)),K.applyMatrix4(T.matrixWorld).applyMatrix4(k)),Array.isArray(Bt)){const It=Pt.groups;for(let ee=0,re=It.length;ee<re;ee++){const Zt=It[ee],Me=Bt[Zt.materialIndex];Me&&Me.visible&&g.push(T,Pt,Me,J,K.z,Zt)}}else Bt.visible&&g.push(T,Pt,Bt,J,K.z,null)}}const dt=T.children;for(let Pt=0,Bt=dt.length;Pt<Bt;Pt++)il(dt[Pt],W,J,et)}function yu(T,W,J,et){const X=T.opaque,dt=T.transmissive,Pt=T.transparent;p.setupLightsView(J),$t===!0&&xt.setGlobalState(v.clippingPlanes,J),et&&_t.viewport(C.copy(et)),X.length>0&&n0(X,W,J),dt.length>0&&n0(dt,W,J),Pt.length>0&&n0(Pt,W,J),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function bu(T,W,J,et){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[et.id]===void 0&&(p.state.transmissionRenderTarget[et.id]=new zs(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?Kr:Xi,minFilter:Qs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Re.workingColorSpace}));const dt=p.state.transmissionRenderTarget[et.id],Pt=et.viewport||C;dt.setSize(Pt.z*v.transmissionResolutionScale,Pt.w*v.transmissionResolutionScale);const Bt=v.getRenderTarget(),It=v.getActiveCubeFace(),ee=v.getActiveMipmapLevel();v.setRenderTarget(dt),v.getClearColor(F),O=v.getClearAlpha(),O<1&&v.setClearColor(16777215,.5),v.clear(),bt&&Yt.render(J);const re=v.toneMapping;v.toneMapping=sr;const Zt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),p.setupLightsView(et),$t===!0&&xt.setGlobalState(v.clippingPlanes,et),n0(T,J,et),wt.updateMultisampleRenderTarget(dt),wt.updateRenderTargetMipmap(dt),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Ie=0,Qe=W.length;Ie<Qe;Ie++){const He=W[Ie],ze=He.object,Qt=He.geometry,Xe=He.material,Ae=He.group;if(Xe.side===Rn&&ze.layers.test(et.layers)){const ci=Xe.side;Xe.side=Jn,Xe.needsUpdate=!0,Su(ze,J,et,Qt,Xe,Ae),Xe.side=ci,Xe.needsUpdate=!0,Me=!0}}Me===!0&&(wt.updateMultisampleRenderTarget(dt),wt.updateRenderTargetMipmap(dt))}v.setRenderTarget(Bt,It,ee),v.setClearColor(F,O),Zt!==void 0&&(et.viewport=Zt),v.toneMapping=re}function n0(T,W,J){const et=W.isScene===!0?W.overrideMaterial:null;for(let X=0,dt=T.length;X<dt;X++){const Pt=T[X],Bt=Pt.object,It=Pt.geometry,ee=Pt.group;let re=Pt.material;re.allowOverride===!0&&et!==null&&(re=et),Bt.layers.test(J.layers)&&Su(Bt,W,J,It,re,ee)}}function Su(T,W,J,et,X,dt){T.onBeforeRender(v,W,J,et,X,dt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(v,W,J,et,T,dt),X.transparent===!0&&X.side===Rn&&X.forceSinglePass===!1?(X.side=Jn,X.needsUpdate=!0,v.renderBufferDirect(J,W,et,X,T,dt),X.side=Fs,X.needsUpdate=!0,v.renderBufferDirect(J,W,et,X,T,dt),X.side=Rn):v.renderBufferDirect(J,W,et,X,T,dt),T.onAfterRender(v,W,J,et,X,dt)}function i0(T,W,J){W.isScene!==!0&&(W=it);const et=lt.get(T),X=p.state.lights,dt=p.state.shadowsArray,Pt=X.state.version,Bt=st.getParameters(T,X.state,dt,W,J),It=st.getProgramCacheKey(Bt);let ee=et.programs;et.environment=T.isMeshStandardMaterial?W.environment:null,et.fog=W.fog,et.envMap=(T.isMeshStandardMaterial?Jt:le).get(T.envMap||et.environment),et.envMapRotation=et.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,ee===void 0&&(T.addEventListener("dispose",ft),ee=new Map,et.programs=ee);let re=ee.get(It);if(re!==void 0){if(et.currentProgram===re&&et.lightsStateVersion===Pt)return Eu(T,Bt),re}else Bt.uniforms=st.getUniforms(T),T.onBeforeCompile(Bt,v),re=st.acquireProgram(Bt,It),ee.set(It,re),et.uniforms=Bt.uniforms;const Zt=et.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Zt.clippingPlanes=xt.uniform),Eu(T,Bt),et.needsLights=Xp(T),et.lightsStateVersion=Pt,et.needsLights&&(Zt.ambientLightColor.value=X.state.ambient,Zt.lightProbe.value=X.state.probe,Zt.directionalLights.value=X.state.directional,Zt.directionalLightShadows.value=X.state.directionalShadow,Zt.spotLights.value=X.state.spot,Zt.spotLightShadows.value=X.state.spotShadow,Zt.rectAreaLights.value=X.state.rectArea,Zt.ltc_1.value=X.state.rectAreaLTC1,Zt.ltc_2.value=X.state.rectAreaLTC2,Zt.pointLights.value=X.state.point,Zt.pointLightShadows.value=X.state.pointShadow,Zt.hemisphereLights.value=X.state.hemi,Zt.directionalShadowMap.value=X.state.directionalShadowMap,Zt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Zt.spotShadowMap.value=X.state.spotShadowMap,Zt.spotLightMatrix.value=X.state.spotLightMatrix,Zt.spotLightMap.value=X.state.spotLightMap,Zt.pointShadowMap.value=X.state.pointShadowMap,Zt.pointShadowMatrix.value=X.state.pointShadowMatrix),et.currentProgram=re,et.uniformsList=null,re}function wu(T){if(T.uniformsList===null){const W=T.currentProgram.getUniforms();T.uniformsList=Z0.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function Eu(T,W){const J=lt.get(T);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function Gp(T,W,J,et,X){W.isScene!==!0&&(W=it),wt.resetTextureUnits();const dt=W.fog,Pt=et.isMeshStandardMaterial?W.environment:null,Bt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:$o,It=(et.isMeshStandardMaterial?Jt:le).get(et.envMap||Pt),ee=et.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,re=!!J.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Zt=!!J.morphAttributes.position,Me=!!J.morphAttributes.normal,Ie=!!J.morphAttributes.color;let Qe=sr;et.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Qe=v.toneMapping);const He=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ze=He!==void 0?He.length:0,Qt=lt.get(et),Xe=p.state.lights;if($t===!0&&(z===!0||T!==x)){const Yn=T===x&&et.id===w;xt.setState(et,T,Yn)}let Ae=!1;et.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==Xe.state.version||Qt.outputColorSpace!==Bt||X.isBatchedMesh&&Qt.batching===!1||!X.isBatchedMesh&&Qt.batching===!0||X.isBatchedMesh&&Qt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Qt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Qt.instancing===!1||!X.isInstancedMesh&&Qt.instancing===!0||X.isSkinnedMesh&&Qt.skinning===!1||!X.isSkinnedMesh&&Qt.skinning===!0||X.isInstancedMesh&&Qt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Qt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Qt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Qt.instancingMorph===!1&&X.morphTexture!==null||Qt.envMap!==It||et.fog===!0&&Qt.fog!==dt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==xt.numPlanes||Qt.numIntersection!==xt.numIntersection)||Qt.vertexAlphas!==ee||Qt.vertexTangents!==re||Qt.morphTargets!==Zt||Qt.morphNormals!==Me||Qt.morphColors!==Ie||Qt.toneMapping!==Qe||Qt.morphTargetsCount!==ze)&&(Ae=!0):(Ae=!0,Qt.__version=et.version);let ci=Qt.currentProgram;Ae===!0&&(ci=i0(et,W,X));let no=!1,li=!1,fa=!1;const qe=ci.getUniforms(),Mi=Qt.uniforms;if(_t.useProgram(ci.program)&&(no=!0,li=!0,fa=!0),et.id!==w&&(w=et.id,li=!0),no||x!==T){_t.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),qe.setValue(U,"projectionMatrix",T.projectionMatrix),qe.setValue(U,"viewMatrix",T.matrixWorldInverse);const ni=qe.map.cameraPosition;ni!==void 0&&ni.setValue(U,Z.setFromMatrixPosition(T.matrixWorld)),Lt.logarithmicDepthBuffer&&qe.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&qe.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),x!==T&&(x=T,li=!0,fa=!0)}if(X.isSkinnedMesh){qe.setOptional(U,X,"bindMatrix"),qe.setOptional(U,X,"bindMatrixInverse");const Yn=X.skeleton;Yn&&(Yn.boneTexture===null&&Yn.computeBoneTexture(),qe.setValue(U,"boneTexture",Yn.boneTexture,wt))}X.isBatchedMesh&&(qe.setOptional(U,X,"batchingTexture"),qe.setValue(U,"batchingTexture",X._matricesTexture,wt),qe.setOptional(U,X,"batchingIdTexture"),qe.setValue(U,"batchingIdTexture",X._indirectTexture,wt),qe.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&qe.setValue(U,"batchingColorTexture",X._colorsTexture,wt));const yi=J.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&pt.update(X,J,ci),(li||Qt.receiveShadow!==X.receiveShadow)&&(Qt.receiveShadow=X.receiveShadow,qe.setValue(U,"receiveShadow",X.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Mi.envMap.value=It,Mi.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&W.environment!==null&&(Mi.envMapIntensity.value=W.environmentIntensity),li&&(qe.setValue(U,"toneMappingExposure",v.toneMappingExposure),Qt.needsLights&&Wp(Mi,fa),dt&&et.fog===!0&&ut.refreshFogUniforms(Mi,dt),ut.refreshMaterialUniforms(Mi,et,B,G,p.state.transmissionRenderTarget[T.id]),Z0.upload(U,wu(Qt),Mi,wt)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Z0.upload(U,wu(Qt),Mi,wt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&qe.setValue(U,"center",X.center),qe.setValue(U,"modelViewMatrix",X.modelViewMatrix),qe.setValue(U,"normalMatrix",X.normalMatrix),qe.setValue(U,"modelMatrix",X.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){const Yn=et.uniformsGroups;for(let ni=0,sl=Yn.length;ni<sl;ni++){const xr=Yn[ni];me.update(xr,ci),me.bind(xr,ci)}}return ci}function Wp(T,W){T.ambientLightColor.needsUpdate=W,T.lightProbe.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function Xp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,W,J){const et=lt.get(T);et.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),lt.get(T.texture).__webglTexture=W,lt.get(T.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:J,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,W){const J=lt.get(T);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0};const qp=U.createFramebuffer();this.setRenderTarget=function(T,W=0,J=0){A=T,b=W,R=J;let et=!0,X=null,dt=!1,Pt=!1;if(T){const It=lt.get(T);if(It.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(U.FRAMEBUFFER,null),et=!1;else if(It.__webglFramebuffer===void 0)wt.setupRenderTarget(T);else if(It.__hasExternalTextures)wt.rebindTextures(T,lt.get(T.texture).__webglTexture,lt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Zt=T.depthTexture;if(It.__boundDepthTexture!==Zt){if(Zt!==null&&lt.has(Zt)&&(T.width!==Zt.image.width||T.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");wt.setupDepthRenderbuffer(T)}}const ee=T.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Pt=!0);const re=lt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(re[W])?X=re[W][J]:X=re[W],dt=!0):T.samples>0&&wt.useMultisampledRTT(T)===!1?X=lt.get(T).__webglMultisampledFramebuffer:Array.isArray(re)?X=re[J]:X=re,C.copy(T.viewport),L.copy(T.scissor),I=T.scissorTest}else C.copy(rt).multiplyScalar(B).floor(),L.copy(Ct).multiplyScalar(B).floor(),I=At;if(J!==0&&(X=qp),_t.bindFramebuffer(U.FRAMEBUFFER,X)&&et&&_t.drawBuffers(T,X),_t.viewport(C),_t.scissor(L),_t.setScissorTest(I),dt){const It=lt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+W,It.__webglTexture,J)}else if(Pt){const It=W;for(let ee=0;ee<T.textures.length;ee++){const re=lt.get(T.textures[ee]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ee,re.__webglTexture,J,It)}}else if(T!==null&&J!==0){const It=lt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,It.__webglTexture,J)}w=-1},this.readRenderTargetPixels=function(T,W,J,et,X,dt,Pt,Bt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(It=It[Pt]),It){_t.bindFramebuffer(U.FRAMEBUFFER,It);try{const ee=T.textures[Bt],re=ee.format,Zt=ee.type;if(!Lt.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-et&&J>=0&&J<=T.height-X&&(T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Bt),U.readPixels(W,J,et,X,jt.convert(re),jt.convert(Zt),dt))}finally{const ee=A!==null?lt.get(A).__webglFramebuffer:null;_t.bindFramebuffer(U.FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(T,W,J,et,X,dt,Pt,Bt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(It=It[Pt]),It)if(W>=0&&W<=T.width-et&&J>=0&&J<=T.height-X){_t.bindFramebuffer(U.FRAMEBUFFER,It);const ee=T.textures[Bt],re=ee.format,Zt=ee.type;if(!Lt.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Me=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Me),U.bufferData(U.PIXEL_PACK_BUFFER,dt.byteLength,U.STREAM_READ),T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Bt),U.readPixels(W,J,et,X,jt.convert(re),jt.convert(Zt),0);const Ie=A!==null?lt.get(A).__webglFramebuffer:null;_t.bindFramebuffer(U.FRAMEBUFFER,Ie);const Qe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await J3(U,Qe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Me),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,dt),U.deleteBuffer(Me),U.deleteSync(Qe),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,W=null,J=0){const et=Math.pow(2,-J),X=Math.floor(T.image.width*et),dt=Math.floor(T.image.height*et),Pt=W!==null?W.x:0,Bt=W!==null?W.y:0;wt.setTexture2D(T,0),U.copyTexSubImage2D(U.TEXTURE_2D,J,0,0,Pt,Bt,X,dt),_t.unbindTexture()};const Yp=U.createFramebuffer(),jp=U.createFramebuffer();this.copyTextureToTexture=function(T,W,J=null,et=null,X=0,dt=null){dt===null&&(X!==0?(Ha("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),dt=X,X=0):dt=0);let Pt,Bt,It,ee,re,Zt,Me,Ie,Qe;const He=T.isCompressedTexture?T.mipmaps[dt]:T.image;if(J!==null)Pt=J.max.x-J.min.x,Bt=J.max.y-J.min.y,It=J.isBox3?J.max.z-J.min.z:1,ee=J.min.x,re=J.min.y,Zt=J.isBox3?J.min.z:0;else{const yi=Math.pow(2,-X);Pt=Math.floor(He.width*yi),Bt=Math.floor(He.height*yi),T.isDataArrayTexture?It=He.depth:T.isData3DTexture?It=Math.floor(He.depth*yi):It=1,ee=0,re=0,Zt=0}et!==null?(Me=et.x,Ie=et.y,Qe=et.z):(Me=0,Ie=0,Qe=0);const ze=jt.convert(W.format),Qt=jt.convert(W.type);let Xe;W.isData3DTexture?(wt.setTexture3D(W,0),Xe=U.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(wt.setTexture2DArray(W,0),Xe=U.TEXTURE_2D_ARRAY):(wt.setTexture2D(W,0),Xe=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,W.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,W.unpackAlignment);const Ae=U.getParameter(U.UNPACK_ROW_LENGTH),ci=U.getParameter(U.UNPACK_IMAGE_HEIGHT),no=U.getParameter(U.UNPACK_SKIP_PIXELS),li=U.getParameter(U.UNPACK_SKIP_ROWS),fa=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,He.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,He.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ee),U.pixelStorei(U.UNPACK_SKIP_ROWS,re),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Zt);const qe=T.isDataArrayTexture||T.isData3DTexture,Mi=W.isDataArrayTexture||W.isData3DTexture;if(T.isDepthTexture){const yi=lt.get(T),Yn=lt.get(W),ni=lt.get(yi.__renderTarget),sl=lt.get(Yn.__renderTarget);_t.bindFramebuffer(U.READ_FRAMEBUFFER,ni.__webglFramebuffer),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,sl.__webglFramebuffer);for(let xr=0;xr<It;xr++)qe&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,lt.get(T).__webglTexture,X,Zt+xr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,lt.get(W).__webglTexture,dt,Qe+xr)),U.blitFramebuffer(ee,re,Pt,Bt,Me,Ie,Pt,Bt,U.DEPTH_BUFFER_BIT,U.NEAREST);_t.bindFramebuffer(U.READ_FRAMEBUFFER,null),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||lt.has(T)){const yi=lt.get(T),Yn=lt.get(W);_t.bindFramebuffer(U.READ_FRAMEBUFFER,Yp),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,jp);for(let ni=0;ni<It;ni++)qe?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yi.__webglTexture,X,Zt+ni):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yi.__webglTexture,X),Mi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Yn.__webglTexture,dt,Qe+ni):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Yn.__webglTexture,dt),X!==0?U.blitFramebuffer(ee,re,Pt,Bt,Me,Ie,Pt,Bt,U.COLOR_BUFFER_BIT,U.NEAREST):Mi?U.copyTexSubImage3D(Xe,dt,Me,Ie,Qe+ni,ee,re,Pt,Bt):U.copyTexSubImage2D(Xe,dt,Me,Ie,ee,re,Pt,Bt);_t.bindFramebuffer(U.READ_FRAMEBUFFER,null),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Mi?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Xe,dt,Me,Ie,Qe,Pt,Bt,It,ze,Qt,He.data):W.isCompressedArrayTexture?U.compressedTexSubImage3D(Xe,dt,Me,Ie,Qe,Pt,Bt,It,ze,He.data):U.texSubImage3D(Xe,dt,Me,Ie,Qe,Pt,Bt,It,ze,Qt,He):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,dt,Me,Ie,Pt,Bt,ze,Qt,He.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,dt,Me,Ie,He.width,He.height,ze,He.data):U.texSubImage2D(U.TEXTURE_2D,dt,Me,Ie,Pt,Bt,ze,Qt,He);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ae),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ci),U.pixelStorei(U.UNPACK_SKIP_PIXELS,no),U.pixelStorei(U.UNPACK_SKIP_ROWS,li),U.pixelStorei(U.UNPACK_SKIP_IMAGES,fa),dt===0&&W.generateMipmaps&&U.generateMipmap(Xe),_t.unbindTexture()},this.initRenderTarget=function(T){lt.get(T).__webglFramebuffer===void 0&&wt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?wt.setTextureCube(T,0):T.isData3DTexture?wt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?wt.setTexture2DArray(T,0):wt.setTexture2D(T,0),_t.unbindTexture()},this.resetState=function(){b=0,R=0,A=null,_t.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return os}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Re._getDrawingBufferColorSpace(t),e.unpackColorSpace=Re._getUnpackColorSpace()}}const ma=new N;function Si(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ma.copy(t),ma[i]=0,ma.normalize();const l=.5*o/(o+a),f=1-ma.angleTo(n)/c;return Math.sign(ma[e])===1?f*l:a/(o+a)+l+l*(1-f)}class Bc extends ms{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new N,l=new N,f=new N(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,_=new N,g=.5/o;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[p+0]=f.x*Math.sign(c.x)+l.x*r,u[p+1]=f.y*Math.sign(c.y)+l.y*r,u[p+2]=f.z*Math.sign(c.z)+l.z*r,h[p+0]=l.x,h[p+1]=l.y,h[p+2]=l.z,Math.floor(p/m)){case 0:_.set(1,0,0),d[M+0]=Si(_,l,"z","y",r,i),d[M+1]=1-Si(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),d[M+0]=1-Si(_,l,"z","y",r,i),d[M+1]=1-Si(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),d[M+0]=1-Si(_,l,"x","z",r,t),d[M+1]=Si(_,l,"z","x",r,i);break;case 3:_.set(0,-1,0),d[M+0]=1-Si(_,l,"x","z",r,t),d[M+1]=1-Si(_,l,"z","x",r,i);break;case 4:_.set(0,0,1),d[M+0]=1-Si(_,l,"x","y",r,t),d[M+1]=1-Si(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),d[M+0]=Si(_,l,"x","y",r,t),d[M+1]=1-Si(_,l,"y","x",r,e);break}}static fromJSON(t){return new Bc(t.width,t.height,t.depth,t.segments,t.radius)}}const Kt=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),{sin:Ft,cos:ye,PI:Fi}=Math,Tn=[-1,1],pn=(n,t,e)=>e<=0?n:e>=1?t:[n,t,e],Ih=(n,t)=>{for(let e=1;e<t.length;e++){const[i,...s]=t[e-1],[r,...o]=t[e];if(n<=r){const a=Kt((n-i)/(r-i));return s.map((c,l)=>c+(o[l]-c)*a)}}return t.at(-1).slice(1)};function G8(n=!1){const t=[],e=[],i=[],s=[],r=[],o=[[],[],[]],a=[],c=new Map,l={},f={},u=[],h=[],d=[],m=[],_=[];function g(x,C,L,I,F=0){const O=new e2;O.name=x;const V=l[C];O.position.set(L,I,F),V&&(O.position.sub(V.userData.rest),V.add(O)),O.userData.rest=new N(L,I,F),l[x]=O,f[x]=a.length,a.push(O)}g("hips",null,0,n?.99:.945),g("spine","hips",0,n?1.125:1.075),g("chest","spine",0,n?1.32:1.292),g("neck","chest",0,1.538,-.018),g("head","neck",0,1.615,-.036);for(const x of Tn){if(n){g("arm"+x,"chest",x*.145,1.426),g("elbow"+x,"arm"+x,x*.182,1.168,.021),g("hand"+x,"elbow"+x,x*.216,.917,-.019),g("thigh"+x,"hips",x*.087,.99),g("knee"+x,"thigh"+x,x*.096,.545,-.016),g("foot"+x,"knee"+x,x*.11,.102);continue}g("arm"+x,"chest",x*.221,1.456),g("elbow"+x,"arm"+x,x*.28,1.148,.023),g("hand"+x,"elbow"+x,x*.302,.902,-.06),g("thigh"+x,"hips",x*.096,.945),g("knee"+x,"thigh"+x,x*.114,.512,-.027),g("foot"+x,"knee"+x,x*.133,.102,.008)}function p(x,C,L,I,F,O=0,V=0){const G=t.length/3;t.push(x,C,L),e.push(O,1-V),typeof F=="number"&&(F=new yt(F)),i.push(F.r,F.g,F.b);const[B,j,tt]=Array.isArray(I)?I:[I,I,0];return s.push(f[B],f[j],0,0),r.push(1-tt,tt,0,0),G}function M(x,C,L,I){o[x]??=[],o[x].push(C,L,I)}function y(x,C,L,I,F){M(x,C,L,I),M(x,I,F,C)}function v(x,C,L,I,F,O,V=[],G){const B=t.length/3;x.applyMatrix4(new ce().makeRotationFromEuler(new qi(...V)));const j=x.attributes.position,tt=new yt(O);for(let rt=0;rt<j.count;rt++){const Ct=C+j.getX(rt),At=L+j.getY(rt),kt=I+j.getZ(rt),$t=G?G(Ct,At,kt):[0,0];p(Ct,At,kt,typeof F=="function"?F(At):F,tt,$t[0],$t[1])}if(x.index)for(const rt of x.index.array)o[G?.slot??(G?0:2)].push(rt+B);else for(let rt=0;rt<j.count;rt++)o[G?.slot??(G?0:2)].push(rt+B);x.dispose()}function E(x,C,L,I,F,O,V,G,B=[],j,tt=12){v(new Ja(1,tt,Math.max(6,tt/2)).scale(I,F,O),x,C,L,V,G,B,j)}function b(x,C,L,I,F,O,V,G,B=.008,j=[],tt){v(B?new Bc(I,F,O,1,B):new ms(I,F,O),x,C,L,V,G,j,tt)}function R(x,C,L,I){const F=new Lf(x.map(O=>new N(...O)));v(new Oc(F,Math.max(6,x.length*2),C,5),0,0,0,L,I)}function A(x,C,L,I=12,F=.002,O){const V=new yt(L);for(const G of[!1,!0]){const B=t.length/3;for(const[j,tt]of x.entries()){const[rt,Ct,At,kt,$t,z,k,Z,K,it,bt=1]=tt;for(let Gt=0;Gt<=I;Gt++){const U=Fi*(Gt/I-.5)+(G?Fi:0),Ut=Ft(U),gt=ye(U),Lt=F*(.72*Ft(U*3+rt*49)+.6*ye(rt*77-2*U)+.38*Ft(7*U+rt*27)),_t=O?.(rt,Ut,G,kt,$t,Lt),he=(_t?_t[0]/kt:Ut)*(G?1:-1),lt=V.clone().multiplyScalar(bt*(.81+.19*Math.abs(gt))*(1+Lt*13)),wt=(G?K:k)+(G?it:Z)*he,le=_t?_t[0]:Ut*(kt+Lt),Jt=_t?(G?1:-1)*_t[1]:-gt*($t+Lt),D=p(Ct+le,rt,At+Jt,C(rt,Ut,G),lt,wt/1254,z/1254);if(n&&(Gt===0||Gt===I)){const S=[Ct+le,rt,At+Jt].map(Y=>Math.round(Y*1e6)).join(",");c.has(S)||c.set(S,[]),c.get(S).push(D)}if(j&&Gt){const S=B+j*(I+1)+Gt;y(0,S-I-2,S-1,S,S-I-1)}}}}}function w(x){const C=new un;for(const[F,O,V]of[["position",t,3],["color",i,3],["uv",e,2],["skinWeight",r,4]])C.setAttribute(F,new we(O,V));C.setAttribute("skinIndex",new Ef(s,4));let L=0;for(const[F,O]of o.entries())C.addGroup(L,O.length,F),L+=O.length;if(C.setIndex(o.flat()),C.computeVertexNormals(),c.size){const F=C.attributes.normal,O=new N,V=new N;for(const G of c.values()){O.set(0,0,0);for(const B of G)O.add(V.fromBufferAttribute(F,B));O.normalize();for(const B of G)F.setXYZ(B,O.x,O.y,O.z)}}if(_.length){C.morphTargetsRelative=!0;const F=new Float32Array(t.length),O=[new qn(F,3)];for(const V of[u,h,d,m]){if(!V.length)continue;const G=new Float32Array(t.length);for(const[B,j,tt,rt]of V)G.set([j,tt,rt],B*3);O.push(new qn(G,3))}for(const[V,G]of _)for(let B=0;B<3;B++){const j=V*3+B,tt=G*3+B,rt=t[tt]-t[j];F[j]=rt*(d.length?.86:.98),d.length&&(F[tt]=-rt*.14,O[1].array[j]=O[1].array[tt]=0,O[3].array[j]=rt*.032,O[3].array[tt]=-rt*.148)}C.morphAttributes.position=O}C.computeBoundingSphere();const I=new Em(C,x);return I.add(l.hips),I.updateMatrixWorld(!0),I.bind(new Af(a)),I.boundingSphere=new mr(new N(0,.99,0),1.36),I.receiveShadow=!0,I}return{brow:u,smile:h,cheek:d,jaw:m,lids:_,rig:l,vertex:p,pill:E,cord:R,pad:b,cloth:A,tri:M,quad:y,mesh:w}}function u2(n){return n<1.06?pn("hips","spine",(n-.94)/.12):n<1.4?pn("spine","chest",(n-1.12)/.255):"chest"}function W8(n,t){const{pad:e,cord:i}=n,s="chest",r=[4866368,4014393,4339255,3554113,5588538][t],o=2763826,a=2040101,c=.57+t*.016,l=Math.cos(c),f=Math.sin(c),u=(m,_,g)=>[.024+l*m-f*_,1.23+f*m+l*_,g-.218],h=(m,_,g,p,M,y,v,E=.004)=>{e(...u(m,_,g),p,M,y,s,v,E,[0,0,c])},d=[[.126,1.455,.092],[.162,1.506,.017],[.165,1.494,-.056],[.166,1.426,-.132],u(.156,0,0),u(.026,-.012,.04),u(-.205,.024,0),[-.206,1.152,-.16],[-.194,1.292,-.102],[-.16,1.41,-.09],[-.141,1.5,-.05],[-.127,1.515,.037],[-.088,1.403,.142]];for(const m of Tn)i(d.map(([_,g,p])=>[_+m*.009,g,p]),.0105,s,r);for(const m of Tn)i(d.map(([_,g,p])=>[_+m*.016,g,p-.006]),.002,s,7956822);h(.013,.006,0,.63,.062,.059,a,.012),h(.018,.014,-.004,.294,.107,.073,o,.011),h(.239,.008,0,.198,.083,.065,r,.012),h(.31,-.01,0,.069,.113,.071,o,.012),h(.342,-.008,0,.019,.112,.064,a,.008),h(-.198,.019,0,.17,.074,.066,3554365,.014),h(-.334,.019,0,.174,.029,.035,o,.009),h(-.419,.019,0,.087,.041,.041,a,.007),h(-.046,-.083,0,.072,.136,.052,3749944,.009),h(-.048,-.15,0,.075,.021,.052,a),h(.096,-.075,0,.052,.109,.043,a,.01),h(.014,.076,0,.229,.027,.05,2105636),h(.025,.103,0,.083,.044,.044,3422007,.01),h(.02,.018,-.042,.176,.043,.009,3750459),h(.019,.022,-.049,.132,.017,.005,a),h(-.039,.023,-.052,.015,.011,.004,11898459),h(.232,.019,-.035,.121,.038,.009,a);for(let m=0;m<6;m++)h(-.24+.019*m,.018,-.034,.009,.041,.008,a);for(let m=0;m<4;m++)h(-.072+.018*m,-.093,-.025,.004,.082,.005,o,.001);for(const m of Tn)h(.02+m*.118,.028,-.045,.009,.008,.006,6907488),h(.25+m*.019,.018,-.04,.005,.037,.003,r,.001)}const Qr=()=>new N,Ui=Qr(),ga=Qr(),Hl=Qr(),Nh=Qr(),Vl=Qr(),Fh=Qr(),P0=Qr(),D0=new pr,X8=new pr;function q8(n,t,e,i,s,r,o,a){const c=n>0?0:r,l=a*.003;n>0?Ui.set(.153+l,1.244+s*.014,-.263):Ui.set(-.197+l,1.073+s*.01,-.251),c>0&&Ui.lerp(P0.set(-.163,1.565,-.081),c),Ui.y+=.003*Math.sin(o),Ui.sub(t.userData.rest);const f=e.position.length(),u=i.position.length(),h=Math.min(f+u-.001,Ui.length()),d=(f*f+h*h-u*u)/(2*h),m=Math.sqrt(Math.max(0,f*f-d*d));Ui.normalize(),ga.set(n*(.42+.28*s+c*.35),-1,.25-c*.85),ga.addScaledVector(Ui,-ga.dot(Ui)).normalize(),Hl.copy(Ui).multiplyScalar(d).addScaledVector(ga,m),Nh.copy(Ui).multiplyScalar(h).sub(Hl),Vl.copy(e.position).normalize(),Fh.copy(i.position).normalize(),t.quaternion.setFromUnitVectors(Vl,Hl.normalize()),D0.copy(t.quaternion).invert(),e.quaternion.setFromUnitVectors(Fh,Nh.normalize().applyQuaternion(D0)),D0.premultiply(X8.copy(e.quaternion).invert()),P0.set(-n*.92,n===1?.22:.59,-.11),c>0&&P0.lerp(ga.set(.33,1,.42),c),i.quaternion.setFromUnitVectors(Vl.set(-.31*n,-.84,-.28).normalize(),P0.normalize().applyQuaternion(D0))}const Ue=.36,De=3.46,Un=Ue+De,Te=10.5,Be=18,fn={axis:1.32,wall:3.74,depth:.76,pier:.76},Zo=[{width:1.64,spring:1.72,rise:.76},{width:1.58,spring:1.7,rise:.77}],Ls=Te+fn.axis,gc=Be+fn.axis;function L0(n,t,e,i,s,r){const o=2*s,a=o/r.reduce((f,u)=>f+u),c=[-s],l=r.map((f,u)=>{const h=f*a,d=c[u]+h/2;c.push(c[u]+h);const m=n==="north"&&u===2,_=h<3;return{center:d,span:h,small:_,landing:m,solidBelow:n==="north"&&_}});return{name:n,x:t,z:e,angle:i,length:o,bays:l,piers:c}}const Hs=[L0("north",0,-Be,0,Te,[4.55,4.55,2.8,3.55,2,3.55]),L0("east",Te,0,-Math.PI/2,Be,[19,38,18,35,37,35,37,37,35,18,38]),L0("south",0,Be,Math.PI,Te,[1,1,1,1,1]),L0("west",-Te,0,Math.PI/2,Be,[39,18,34,36,36,36,36,36,33,39])],Jo=Hs.find(n=>n.name==="west").bays[0],Ee={north:Be-Jo.span+fn.pier/2,south:Be-fn.pier/2,center:-Jo.center,front:-Te-fn.depth/2,back:-Te-fn.wall,returnX:-Te-3.02};function Ff(n,t){const{axis:e,depth:i,pier:s,wall:r}=fn,o=Zo[t].width/2,a=[],c=(l,f,u,h,d)=>a.push({x:l,width:f,near:u,far:h,kind:d});for(const l of n.piers){c(l,s,-i/2,e-o,"front");const f=!t&&n.bays[0]===Jo&&l===n.piers[0];c(l,s,e+o,f?13.52-Te:r,"back")}if(!t)for(const l of n.bays)l.solidBelow&&c(l.center,l.span-s,-i/2,i/2,"wall");return a}const de={z:8.1,rx:6.5,rz:5.9,deckX:3.65,deckZ:3.2,bridge:.83,rise:.46,run:.92},rn={x:0,foot:-11.3,top:-17.54,half:1.02,steps:21},Ye={inner:1.04,outer:6.69,north:-10.02,south:1.32,bevel:1.06},Hc=[[-2.45,-14.15],[2.16,-14.63]],h2=[[-3.74,-3.32,3.28],[3.79,-4.66,3.92]],d2=[[4.15,15.46],[7.24,1.61],[5.87,-8.53]];function zf(n){return Math.max(0,Ye.north+Ye.bevel-n)}const zh=Hs.find(n=>n.name==="north").bays,Of=zh[zh.findIndex(n=>n.landing)+1],fe={x:Of.center,z:-Be-fn.wall-.34,half:.79,height:2.09},on=[-23.92,-26.59,-29.26,-31.93],Us={pier:1.53,thickness:.62,wall:3.54,rise:.414,tread:.255},zo=Us.pier-Us.thickness/2,Va=on.slice(1).map((n,t)=>(n+on[t])/2),Vt=fe.x,pe=-34.55,Wn=2.12,zi=1.25,Bi=pe+zi,nn=pe-zi,Oi=Vt+9.22,an=Vt-Wn,Vc=an-3.72,aa=Vc-2.16,Pn=aa-4.03,Is=(Vc+aa)/2,p2=2/3,sn=zi*p2,Ao=pe+sn,Oo={x:Is,z:Ao+1.66,half:1.74,depth:3.32},We={x:Vt-.89,half:1.1*p2,end:nn-7.75},dn={x:Vt+1.01,half:.89,end:nn-9.25,steps:4,rise:.147,tread:.34},Ra=.174,ws=[0,12*Ra,25*Ra],Se=.66,is=[Pn-5.4,pe],Gc=Math.PI/6,Oh=3.6,Xr=[is[0],pe+7.3],Ga=Array.from({length:9},(n,t)=>{const e=Gc*t/8;return[Xr[0]-Oh*(1-Math.cos(e)),Xr[1]+Oh*Math.sin(e)]}),Ma=[[Pn,pe],is,...Ga],_c=Ga.at(-1),ti=Math.PI-Gc,xc=Math.cos(ti),vc=Math.sin(ti),In=.78,gi=-33.8;function Os(n,t){return[_c[0]+xc*(n-In)+vc*(t-gi),_c[1]-vc*(n-In)+xc*(t-gi)]}function ei(n,t){const e=n-_c[0],i=t-_c[1];return[In+xc*e-vc*i,gi+vc*e+xc*i]}const U0=Os(0,0),Y8=[[Vt,fe.z],[Vt,pe],[an,pe],[Is,pe],...Ma],Ze={open:!1,progress:0};function kf({x:n,z:t,floor:e}){if(e>1||Math.abs(n-Vt)>1.48)return!1;const i=fe.z-t;return i>=-3.36&&i<2.92}function m2(n){const t=fe.z-n;return t<=-.315||t>=fe.half+.31}function j8(n){return!kf(n)||!m2(n.z)||Ze.progress!==Number(Ze.open)?!1:(Ze.open=!Ze.open,!0)}function $8(n){const t=Number(Ze.open);return Ze.progress===t?!1:(Ze.progress=Math.min(1,Math.max(0,Ze.progress+(t?1:-1)*n/.74)),!0)}const Es=(n,t,e)=>Math.abs(n-t)<=e,Ro=n=>Math.max(0,Math.min(1,n));function g2(n,t,e=.23){if(n>Pn+e)return!1;if(Es(n,is[0],Se-e)&&Es(t,pe,Se-e))return!0;for(let i=1;i<Ma.length;i++){const[s,r]=Ma[i-1],o=Ma[i][0]-s,a=Ma[i][1]-r,c=Ro(((n-s)*o+(t-r)*a)/(o*o+a*a));if(Math.hypot(n-s-o*c,t-r-a*c)<=Se-e)return!0}return!1}function K8(n,t,e){const{pier:i,thickness:s,wall:r,tread:o}=Us;if(!(n>r-e||t>on[0]-s/2-e||t<on.at(-1)+s/2+e)&&!(n<i+s/2+e&&on.some(a=>Math.abs(t-a)<s/2+e))){if(n>=zo)return-.414;if(Va.some(a=>Math.abs(t-a)<.52))return-.414*Ro((n-zo+o)/o)}}function Z8(n,t){const e=Math.abs(n-Vt),i=fe.z-t,s=.23;if(t>=on.at(-1)-Us.thickness/2-s&&t<=on[0]+Us.thickness/2+s&&e>zo-s&&e<Us.wall+.5)return K8(e,t,s);if(t>Bi-s&&n>an)return e>Wn-s||i<s&&e>fe.half-s||!m2(t)&&(Ze.progress!==Number(Ze.open)||!Ze.open&&Math.abs(i)<.324||Ze.open&&Math.abs(e-fe.half)<.313)?void 0:0;if(t<nn+s&&n>=an)return Es(n,We.x,We.half-s)&&t>=We.end-.96?ws[2]*Ro((nn-t)/7.75):Es(n,dn.x,dn.half-s)&&t>=dn.end+.55?-dn.steps*dn.rise*Ro((nn-t)/(dn.steps*dn.tread)):void 0;if(n>=an&&n<=Oi-s&&Es(t,pe,zi-s))return n<an+s&&!Es(t,pe,sn-s)?void 0:0;if(n>=Pn&&n<an){if(Es(n,Is,.69-s)&&t>=Ao-s&&t<Ao+.46||Es(n,Is,Oo.half-s)&&t>=Ao+.46&&t<Ao+Oo.depth-s)return ws[1];const r=n<Pn+s?Se:sn;return Es(t,pe,r-s)?ws[1]*Ro((an-n)/3.72)+(ws[2]-ws[1])*Ro((aa-n)/4.03):void 0}if(g2(n,t))return ws[2]}function J8(n,t){return n<=Pn?"暗い地下通路":t<on[0]&&t>on.at(-1)&&Math.abs(n-Vt)<Us.wall?"地下への柱廊":t>Ao&&n<an?"踊り場の小部屋":n<=an?n<=Vc&&n>=aa?"踊り場":"左の下り階段":t<nn?n<Vt+.17?"正面の下り階段":"階段脇の通路":n>Vt+Wn?"右の袋小路":t<on.at(-1)-.46?"柱廊の分岐":t>fe.z?"地下への両開き扉":"地下への柱廊"}const Ri=(n,t,e,i)=>({x:n,z:t,w:e,d:i}),Bf=(n,t,e,i,s)=>({...Ri((n+e)/2,(t+i)/2,e-n,i-t),title:s}),Wc=-45.45,to=Ue-ws[2],Qo=Bf(In-Se-.16,Wc,1.6,gi,"地下通路"),mn={x:In,z:Wc,w:.94,sill:1.87,top:2.3,reach:3.22,drift:.04},ki=Bf(1.6,-46.4,19.6,-40,"地下牢"),tr=Bf(19.6,-46.4,26.4,-40,"拷問室"),se=Ri(1.6,-43.2,.18,1.8),Xc=se.z+se.d/2,Q8=Ri(se.x+se.d/2,Xc,se.d,se.w),ko=Ri(7,-40.83,2.72,1.07),_2=Ri(6.73,-41.92,.68,.68),Bo=Ri(23.54,-43.04,.64,.64),ps=Array.from({length:5},(n,t)=>{const e=3.4+t*3.6,i=-46.4,s=t===4?-1:1;return{...Ri(e,i-1.8,3.6,3.6),title:t===4?"和田の牢":"牢室",wada:t===4,side:s,front:{x:e,z:i},opening:Ri(e+s*.92,i,1.28,.14),bars:Ri(e-s*.64,i,1.84,.14)}}),x2=[Qo,ki,...ps,tr],Hf=(n,t)=>x2.find(e=>Math.abs(n-e.x)<=e.w/2+1e-6&&Math.abs(t-e.z)<=e.d/2+1e-6);function eo(n,t){if(n<Pn&&t<0)return Hf(...ei(n,t))}const J0=(n,t,e)=>Ri((n+t)/2,e,t-n,.32),Er=(n,t,e)=>Ri(n,(t+e)/2,.32,e-t),qc=Array.from({length:6},(n,t)=>Ri(1.6+t*3.6,-46.4,.48,.5)),Ts=J0(-.2,1.6,Wc),Vf=[Er(In-Se-.16,Wc,gi),Ts,Er(se.x,-46.4,se.z-se.d/2),Er(se.x,Xc,gi),...qc.map(n=>Er(n.x,-50,-46.4)),J0(1.44,19.76,-50),J0(1.6,26.56,-40),Er(19.6,-46.4,-44.3),Er(19.6,-42.1,-40),J0(19.6,26.56,-46.4),Er(26.4,-46.4,-40)],t_=[...Vf,...qc,...ps.map(n=>n.bars),ko,_2,Bo];se.z,se.z;const v2={value:new N},M2={value:new yt},y2={value:new yt},b2={value:new yt};let Co;function e_(n,t){Co=n,v2.value.copy(Co.position).normalize(),M2.value.copy(Co.color).multiplyScalar(Co.intensity/Math.PI),y2.value.copy(t.color).multiplyScalar(t.intensity/Math.PI),b2.value.copy(t.groundColor).multiplyScalar(t.intensity/Math.PI)}const S2=new zc(new Uint8Array([255,255,255,255]),1,1);S2.needsUpdate=!0;function n_(n,t,e,i){const s=new Qn({vertexColors:!0,side:n.side,uniforms:{sunDir:v2,sunlight:M2,sky:y2,ground:b2,glow:e,outdoorLights:i,albedo:{value:n.map||S2},tint:{value:n.color.clone().multiplyScalar(1-n.metalness)},threshold:{value:n.alphaTest},shadow:{value:null},lightMatrix:{value:null},fog:{value:t.color},density:{value:0}},vertexShader:`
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
      }`});return n.alphaTest&&(s.map=n.map,s.alphaTest=n.alphaTest),s.onBeforeRender=()=>{s.uniforms.shadow.value=Co.shadow.map.texture,s.uniforms.lightMatrix.value=Co.shadow.matrix,s.uniforms.density.value=t.density},s}function I0(n,t){let e=Math.imul(n,522133279)^Math.imul(t,1821285621);return e=Math.imul(e^e>>>16,73244475),((e^e>>>16)>>>0)/4294967296}function Gl(n,t){const e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r);return(I0(e,i)*(1-o)+I0(e+1,i)*o)*(1-a)+(I0(e,i+1)*(1-o)+I0(e+1,i+1)*o)*a}const Ji=n=>Math.max(0,Math.min(1,n)),i_=new Set(["brick","rubble","wall","rock","stone","blocks"]),s_=new Set(["flag","tile","pave"]);function r_({name:n,zone:t,p:e,n:i,color:s}){const r=n==="wood"||n==="door",o=s_.has(n),a=n==="roof";if(!r&&!o&&!a&&!i_.has(n))return;const c=t==="outside",l=c||t==="approach";for(let f=0;f<e.length;f+=3){const u=e[f],h=e[f+1],d=e[f+2],m=Gl(u*.65+h*.19,d*.65-h*.31),_=Gl(u*3.72+h*.13,d*3.72+h*.24),g=Gl(u*8.3-h*4.7,d*8.3+h*5.8),p=Math.max(Math.abs(u)-Te,Math.abs(d)-Be),y=c&&p>-.48&&h>Un-.12?Un:h<0&&!l?to:Ue,v=Math.max(0,h-y),E=Ji(1-v/(.13+m*.47)),b=l?c?Ji(.92-p*.44):.87:.14,R=m*.58+_*.28+g*.14;let A=1,w=0,x=0;if(r)x=(.09+.47*b)*R,A=(.72+.76*R)*(1-.32*E)+x*(.74+.91*Ji(i[f+1])),n==="door"&&(A*=1.24);else if(a)A=.64+.61*R,w=.32*Ji((.51-R)*3);else if(o){const C=Ji(1-Math.abs(p+.42)*1.56);A=.52+.94*R+.19*(g-.5),w=(C+.35*b)*Ji((.57-R)*3.5)*.45}else{const C=c&&Math.abs(u)<de.rx+.6&&Math.abs(d-de.z)<de.rz+.6,I=(C?Ji((.64-h)*3.8):E)*Ji(1.43-1.77*R)*(C?.94:.67),F=b*Ji(1-i[f+1])*Ji(.48-_)*(.35+m);A=(.65+.81*R+.27*(g-.5))*(1-I*.64)*(1-F),w=I*(C?.74:.42)+.29*F}s[f]*=A*(1-.52*w),s[f+1]*=A*(1-.21*w+.56*x),s[f+2]*=A*(1-.61*w+1.12*x)}}const o_=17+Math.SQRT2*(fn.axis-2),Yi={x:-Ls,z:gc,angle:-Math.PI/4,join:o_},Wa=Math.cos(Yi.angle),Xa=Math.sin(Yi.angle),kh=4.83,Mc={x:Yi.x-Wa*kh,z:Yi.z+Xa*kh};function ri(n,t){const e=t-Yi.join;return[Mc.x+Wa*n+Xa*e,Mc.z-Xa*n+Wa*e]}function Ki(n,t){const e=n-Mc.x,i=t-Mc.z;return[Wa*e-Xa*i,Yi.join+Xa*e+Wa*i]}function Gf(n,t){const[e,i]=ri(0,0);n(e,0,i,Yi.angle,t)}const Ve={x:-.78,z:29.76,width:1.32},Cn={z:24.97,apothem:4.28,stairDepth:.59,stairWidth:1.14},Fn=Cn.z-Cn.apothem,yc=Cn.z+Cn.apothem,ls={x:0,z:Cn.z,r:1.09},Q0=Cn.apothem*Math.tan(Math.PI/8),w2=[Ee.returnX,Ee.south],[E2,qa]=Ki(...w2),fr={startLeft:ri(-Q0,Fn),startRight:ri(Q0,Fn),bend:ri(-Q0,Fn-2.72),archLeft:ri(E2-3.08,qa),archRight:w2,archDepth:qa,rearLeft:[Ee.back,Ee.north],frontLeft:[Ee.front,Ee.north],frontRight:[Ee.front,Ee.south]},{startLeft:T2,startRight:A2,bend:V1,archLeft:Wf,archRight:R2,rearLeft:C2,frontLeft:a_,frontRight:c_}=fr,N0=[T2,V1,Wf,C2,a_,c_,R2,A2],Ca=[[T2,V1,1.22,.57],[V1,Wf,1.14,.55],[R2,A2,1.38,.53]],l_=[...Ca,[Wf,C2]];function Yc(n,t){let e=!1;for(let i=0;i<N0.length;i++){const[s,r]=N0[i],[o,a]=N0[(i+1)%N0.length];r>t!=a>t&&n<s+(t-r)*(o-s)/(a-r)&&(e=!e)}return e}function f_(n,t){for(const[[e,i],[s,r]]of l_){const o=s-e,a=r-i,c=Math.max(0,Math.min(1,((n-e)*o+(t-i)*a)/(o*o+a*a)));if((n-e-c*o)**2+(t-i-c*a)**2<.23**2)return!1}return!0}function Xf(n){return .014+.346*Math.min(1,Math.max(0,(n-qa)/(Fn-qa)))}const qf=Array.from({length:8},(n,t)=>{const e=-t*Math.PI/4;return{angle:e,nx:Math.sin(e),nz:Math.cos(e),shop:t%4!==0}});function u_(n){const t=n*Math.tan(Math.PI/8);return qf.map(({nx:e,nz:i})=>[-n*e-t*i,Cn.z-n*i+t*e])}const Hi={top:32.1,count:8,rise:.164,tread:.38,half:2.64},jc=Hi.top+Hi.count*Hi.tread,er={x:4.52,z:45.91,w:3.63,d:1.82},fs={start:48,end:69.7,half:3.4,grade:.082},Zs=.36-Hi.count*Hi.rise;function Lr(n){return n<jc?.36-Math.max(0,n-Hi.top)*Hi.rise/Hi.tread:Zs-Math.max(0,n-fs.start)*fs.grade}function h_(n,t){const e=Math.abs(n);if(t<Fn+.24)return e<Q0-.24;if(t<yc-.24){if(Math.hypot(n-ls.x,t-ls.z)<=ls.r+.24||n<-1.2&&n>-1.82&&t>Ve.z-Ve.width-.25)return!1;const i=t-Cn.z;for(const{nx:s,nz:r,shop:o}of qf){if(!o)continue;const a=Cn.apothem+n*s+i*r,c=Math.abs(n*r-i*s);if(a<(c<Cn.stairWidth/2+.23?Cn.stairDepth+.23:.59))return!1}return!0}return t<=30.26?Math.abs(n-Ve.x)<Ve.width/2-.23:t<Hi.top?e<4.62&&Math.hypot(e-4.18,t-30.75)>.72:t<jc+.21?e<Hi.half-.24:t>fs.end?!1:t>=fs.start-.31?e<fs.half-.83:Math.abs(n-er.x)<er.w/2+.28&&Math.abs(t-er.z)<er.d/2+.26?!1:e<(t>39.1?5.82:9.56)}const d_=[[Ve.x,65.5],[Ve.x,45.73],[Ve.x,jc],[Ve.x,Ve.z]],p_=[[Ve.x,28.54],[-1.79,ls.z+1.37],[-1.79,ls.z-.97],[0,ls.z-2.95],[.12,Fn-.59],[E2-1.54,qa]],m_=[[Ee.back+.78,Ee.center],[-Ls,Ee.center],[-Ls,-gc],[Vt,-gc],[Vt,-21.46]],Nr=[...[...d_,...p_].map(([n,t])=>ri(n,t)),...m_,...Y8,Os(In,se.z)];function P2([n,t],[e,i],s,r){const o=[new N(n,s,t),new N(e,s,i),new N(e,r,i),new N(n,r,t)],a=new Ci().setFromPoints(o),c=new ra;function l(f,u){if(!u.intersectsBox(a))return null;for(let h=0;h<4;h++)c.planes[h].setFromCoplanarPoints(f,o[(h+1)%4],o[h]);return c.planes[4].copy(u.planes[4]),c.planes[5].copy(u.planes[5]),c}return l}const[g_,__]=fr.archLeft,[x_,v_]=fr.archRight,M_=P2([g_-.12,__-.12],[x_+.12,v_+.12],-.12,3.25),y_=P2(Os(se.x,se.z-se.d/2-.2),Os(se.x,se.z+se.d/2+.2),-4.15,-1.34);function b_(n,t,e,i,s){const r=t.position,o=s>fr.archDepth+.25&&s<Ve.z-.23&&(s>=Fn||Yc(r.x,r.z)),a=s>Ve.z+.24,c=(o||a)&&M_(r,e),l=r.y<0&&r.z<0&&ei(r.x,r.z)[0]<se.x-.24,f=l&&y_(r,e);for(const{mesh:u,layer:h,bounds:d,zone:m}of n)if(!(m==="panel"||m==="firstLeaf"||m==="secondLeaf")&&(u.layers.mask=h,!(!u.visible||!(t.layers.mask&h)))){if(!(i&&u.castShadow)){const _=m==="outside"&&(o||a&&d.max.y<7),g=m==="cellar"&&l&&ei(d.max.x,d.max.z)[0]>se.x+.2;if(!e.intersectsBox(d)||_&&!c?.intersectsBox(d)||g&&!f?.intersectsBox(d)){m==="outside"||m==="gate"||m==="stairwell"?u.layers.set(6):u.layers.disableAll();continue}}u.renderOrder=u.name==="leaf"?-1:-90+Math.min(88,Math.floor(d.distanceToPoint(r)/3))}}const Q=Math.PI,ve=2*Q,{sin:q,cos:$,sqrt:D2,abs:te,min:ks,max:ur,pow:Bh}=Math;let Ya=69971;const S_=()=>(Ya=Math.imul(1664525,Ya)+1013904223>>>0)/4294967296,zt=(n,t)=>n+(t-n)*S_(),Ge=(n,t=0,e=1)=>ks(ur(n,t),e),yn=new t2,w_=new Qm,cn={},Fr={},Yf={},L2={},jf=[],Po={value:1},as={value:1},$c={value:0},bc={tile:[128/255,17,.012,.66],flag:[170/255,3.4,.011,.36],pave:[165/255,2.4,.009,.22]},U2={};function I2(n){return globalThis.shakiArt?.[n]??"./art/"+n}async function ja(n,t=!0){let e=await w_.loadAsync(I2(n));return t&&(e.colorSpace=Gn),e.wrapS=e.wrapT=cr,e.anisotropy=1,e}function Hn(n,t,e,i=!1,s=!1){const r=new mc({vertexColors:!0,...e});return r.onBeforeCompile=o=>{if(o.uniforms.uGlow=Po,o.uniforms.uOutdoorLights=as,o.uniforms.uSoftShadows=z2,o.fragmentShader=o.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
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
      #endif`).replace("#include <lights_fragment_begin>",ge.lights_fragment_begin.replace("getShadow( directionalShadowMap","sunShadow( directionalShadowMap")),o.vertexShader=`attribute vec2 lamp; uniform float uOutdoorLights; varying float vLamp;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLamp = mix(lamp.y,lamp.x,uOutdoorLights);`),o.fragmentShader=`uniform float uGlow; varying float vLamp;
`+o.fragmentShader,(n==="leaf"||n==="blade")&&(o.uniforms.uWind=$c,o.vertexShader=`uniform float uWind;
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
      `)),i&&bc[n]){const[a,c,l,f]=bc[n];o.uniforms.stoneHeight={value:U2[n]},o.uniforms.stoneInfo={value:new Le(a,c,l/t,f)},o.fragmentShader=`uniform sampler2D stoneHeight; uniform vec4 stoneInfo;
`+o.fragmentShader.replace("#include <normal_fragment_begin>","").replace("#include <map_fragment>",`
            #include <normal_fragment_begin>
            float relief = clamp((texture2D(stoneHeight,vMapUv).r-stoneInfo.x)*stoneInfo.y,-0.68,0.45);
            vec3 eye = normalize(vViewPosition)*tbn;
            vec2 stoneUv = vMapUv + eye.xy*relief*stoneInfo.z/max(0.48,eye.z);
            vec3 worn = texture2D(map,stoneUv).rgb;
            ${n==="tile"?"worn = worn*1.64 + vec3(.173,.127,.089);":""}
            diffuseColor.rgb *= worn*(1.0+stoneInfo.w*relief);
          `).replace("texture2D(normalMap,vNormalMapUv)","texture2D(normalMap,stoneUv)")}s&&(o.fragmentShader=o.fragmentShader.replace("#include <metalnessmap_fragment>",`
        float wetness=smoothstep(.18,.54,texture2D(map,vMapUv*.165).r+0.17);
        roughnessFactor=mix(roughnessFactor,.21,wetness*.8);
        #include <metalnessmap_fragment>`)),o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`
      outgoingLight+=(vLamp<0.?-vLamp:vLamp*uGlow)*(diffuseColor.rgb+0.01)*vec3(1.,.395,.09);
      #include <opaque_fragment>`)},r.customProgramCacheKey=()=>["tile","leaf","blade"].includes(n)?n:(i?"p":"s")+(s?"w":"d"),r.name=n,cn[n]=r,Yf[n]=t,r}async function E_(n){const t={rubble:[2.6,16775409,1.05,1],wall:[3.1,14603467,.9,1],blocks:[2.4,16774630,.92,1],brick:[1.52,14929337,1,.95],roof:[3.6,9790800,.7,.98],rock:[2,15655897,.85,1],door:[2.3,12683876,.66,1],flag:[2.5,16774885,.72,.78],pave:[2.15,16181976,.83,.84],tile:[4.68,16774628,1.21,.94],bark:[1.9,10387550,.96,1],grass:[4.5,9092181,.7,1]};await Promise.all(Object.entries(t).map(async([e,[i,s,r,o]])=>{const[a,c]=await Promise.all([ja(e+".webp"),ja(e+"-n.jpg",!1)]);!n&&["pave","flag","tile","rubble","brick"].includes(e)&&(a.anisotropy=2),Hn(e,i,{map:a,normalMap:c,normalScale:new Nt(r,r),color:s,roughness:o},!0,e==="pave"||e==="flag")})),Hn("wood",1.5,{map:cn.door.map,color:10179370,roughness:.71}),Hn("iron",1,{color:2300953,metalness:.52,roughness:.47}),Hn("gold",1,{color:13210188,metalness:.45,roughness:.42}),Hn("clay",1.1,{map:cn.rock.map,color:12473641,roughness:.79}),Hn("stone",2,{map:cn.rock.map,color:13417888,roughness:.84}),Hn("shade",1,{color:1116936}),Hn("lit",1,{color:16768417,emissive:16756564}),Hn("opal",1,{color:16768661,emissive:16761207,emissiveIntensity:2.84,roughness:.28}),Hn("skylight",1,{color:0,emissive:13429503}),Hn("glass",.36,{side:Rn,color:4400925,emissive:16676387}),await Promise.all(Object.keys(bc).map(async e=>{const i=new Uint8Array(await(await fetch(I2(e+".h"))).arrayBuffer());L2[e]=i;const s=new zc(i,256,256,_f);s.flipY=!0,s.wrapS=s.wrapT=cr,s.generateMipmaps=!0,s.minFilter=Qs,s.magFilter=wi,s.needsUpdate=!0,U2[e]=s}))}let As=[0,0,0,1,0];function ct(n,t,e,i,s){const r=As;As=[...Vs(n,t,e),As[3]*$(i)-As[4]*q(i),As[3]*q(i)+As[4]*$(i)],s(),As=r}function Vs(n,t,e){let[i,s,r,o,a]=As;return[i+o*n+a*e,s+t,r+o*e-a*n]}const Sc=new Map,$f=[];let je="outside";const N2=n=>n==="outside"||n==="approach";function zn(n,t,e,i,s=!0){const[r,o,a]=Vs(n,t,e);jf.push({x:r,y:o,z:a,power:i,halo:s,outdoor:N2(je)})}function F2(n){try{je="gate",n()}finally{je="outside"}}function T_(n){const t=Ya;try{je="approach",n()}finally{je="outside",Ya=t}}const Kf=new Xn,G1=[new Xn,new Xn],ya={panel:Kf,firstLeaf:G1[0],secondLeaf:G1[1]};function A_(n,t){const e=je;je="slider"+n;const i=new Xn;ya[je]=i,yn.add(i);try{t()}finally{je=e}return i}function R_(n,t,e,i,s){try{je="stairwell",n(),je="firstLeaf",s(-1),je="secondLeaf",s(1),je="descent",i(),je="cellar",ct(U0[0],0,U0[1],ti,t),je="panel",ct(U0[0],0,U0[1],ti,e)}finally{Ya=2642401869,je="outside"}}const z2={value:!0};let wc=0;function C_(n){if(wc!==n){wc=n;for(const{mesh:t,full:e,balanced:i,lite:s,material:r,quick:o}of $f)t.material=n===2?o:r,t.geometry=n===0?e:n===1?i:s,t.visible=t.geometry.index.count>0}}const P_=new Set(["brick","rubble","wood","iron","gold","tile","leaf","blade"]);function D_(n,t,e){return je==="cellar"?ei(t,e)[0]>1.85?1:0:je==="descent"?t<-8.7?-2:t<.8?-1:0:je==="outside"&&(n==="stone"||n==="rock")?te(t)<de.rx+.6&&te(e-de.z)<de.rz+.6?1:0:P_.has(n)?je==="outside"?Math.floor(t/15)+10*Math.floor((e+8)/16):je==="approach"?Math.floor(t/22):0:0}const Wl=new yt;function Et(n,t,e,i,s=1,{preserveProfile:r=!1,fan:o=!1}={}){const a=i(0,0),[c,,l]=Vs(a[0],a[1],a[2]),f=je+n+":"+D_(n,c,l);let u=Sc.get(f);u||(u={name:n,zone:je,p:[],n:[],uv:[],color:[],i:[],light:[]},Sc.set(f,u));const[h,d,m,_,g]=As,{p,n:M,uv:y,color:v,i:E}=u,b=p.length/3;typeof s=="number"?Wl.setRGB(s,s,s):Wl.set(s);const{r:R,g:A,b:w}=Wl,x=Yf[n]||1,C=E.length;for(let j=0;j<=e;j++)for(let tt=0;tt<=t;tt++){let[rt,Ct,At,kt,$t,z,k,Z,K=1]=tt||j?i(tt/t,j/e):a;if(p.push(h+_*rt+g*At,d+Ct,m+_*At-g*rt),y.push(kt/x,$t/x),M.push(_*z+g*Z,k,_*Z-g*z),v.push(K*R,K*A,K*w),j<e&&tt<t){let it=b+j*(t+1)+tt;E.push(it,it+1,it+t+1),(!o||j<e-1)&&E.push(it+t+1,it+1,it+t+2)}}if(r){for(let j=C;j<E.length;j++)u.light.push(E[j]);return}if(n==="blade"&&t===1&&e===1||n==="gold")return;const L=b*3,I=p.length-3,F=L+Math.floor(t/2)*3,O=te(p[F]-p[L])+te(p[F+2]-p[L+2])+te(p[F+1]-p[L+1]),V=te(p[I]-p[L])+te(p[I+1]-p[L+1])+te(p[I+2]-p[L+2]);if(n==="leaf"&&b%12!==0||n==="wood"&&V<.32||n==="iron"&&V<.28||t>3&&V+O<.22&&n!=="opal"&&n!=="clay")return;const G=n==="pave"?6:t>=6?t>15&&t%3===0?3:2:1,B=n==="pave"?6:e>=3?2:1;for(let j=0;j<e;j+=B)for(let tt=0;tt<t;tt+=G){const rt=b+j*(t+1)+tt,Ct=rt+ks(t-tt,G),At=ks(e-j,B)*(t+1);u.light.push(rt,Ct,rt+At),(!o||j+B<e)&&u.light.push(rt+At,Ct,Ct+At)}}function ji(n,t,e,i,s,r,o=1,a=1,c=1){Et(n,a,c,(l,f)=>[t+s*(l-.5),e+r*(f-.5),i,t+s*(l-.5),e+r*(f-.5),0,0,1],o)}function O2(n,t,e,i,s,r=1){const o=L2[n];if(!s||!o)return[t,e,i,t,-i,0,1,0,r];const a=256/Yf[n],c=Math.floor(t*a),l=Math.floor(i*a),f=Math.ceil(a*.091),[u,h]=bc[n],d=(R,A)=>Ge((o[(A&255)*256+(R&255)]/255-u)*h,-.48,.48),m=d(c-f,l),_=d(c+f,l),g=d(c,l-f),p=d(c,l+f),M=.58*d(c,l)+.105*(m+_+g+p),y=s*a/(2*f),v=(m-_)*y,E=(g-p)*y,b=1/Math.sqrt(1+v*v+E*E);return[t,e+s*M,i,t,-i,v*b,b,E*b,r*(1+M*.24)]}function Zn(n,t,e,i,s,r,o=1,a=0,c=0){Et(n,a?Math.ceil(s/a):1,a?Math.ceil(r/a):1,(l,f)=>{const u=t+s*(l-.5),h=i-r*(f-.5),d=Ge(ks(s*l,s*(1-l),r*f,r*(1-f))/.21);return O2(n,u,e,h,c*d)},o)}function P(n,t,e,i,s,r,o,a=1,c=0,l=1){const f=s/2,u=r/2,h=o/2,d=m=>c?Math.ceil(m/c):1;for(let m of[-1,1])Et(n,d(s),d(r),(_,g)=>[t+m*(_-.5)*s,e+(g-.5)*r,i+m*h,(m*t+s*_)*l,(e+r*g)*l,0,0,m],a),Et(n,d(o),d(r),(_,g)=>[t+m*f,e+(g-.5)*r,i-m*(_-.5)*o,(-m*i+o*_)*l,(e+r*g)*l,m,0,0],a),Et(n,d(s),d(o),(_,g)=>[t+s*(_-.5),e+m*u,i-m*(g-.5)*o,(t+s*_)*l,(-m*i+o*g)*l,0,m,0],a)}function qt(n,t,e,i,s,r,o=s,a=10,c=1,l=!0){if(Et(n,a,1,(f,u)=>{const h=f*ve,d=s+(o-s)*u;return[t+d*q(h),e+r*u,i+d*$(h),f*ve*s,u*r,q(h),(s-o)/r,$(h)]},c),l)for(let f of[-1,1])Et(n,a,1,(u,h)=>{const d=u*ve*f,m=(f===1?o:s)*(1-h);return[t+m*q(d),e+(f===1?r:0),i+m*$(d),m*q(d),m*$(d),0,f,0]},c,{fan:!0})}function L_(n,t,e,i,s){const[r,o]=ei(n,e),a=r-mn.x,c=o-mn.z;if(te(a)>.95||c>8||c<-.2)return;const l=t-to;let f=15*Math.exp(-.44*c-.45*te(l-1.92))*Ge((8-c)/2);if(l<.06){const u=te(a-mn.drift*c),h=Ge((mn.w/2+.06-u)/.14)*Ge((.52-te(c-mn.reach))/.26),d=Ge(te(u-mn.w/6)/.067);f+=28*h*(.13+.87*d)}i[s]*=1+.56*f,i[s+1]*=1+1.35*f,i[s+2]*=1+2.36*f}function U_(){for(const s of["lit","glass"]){const r=cn[s];if(!r||Fr[s])continue;const o=r.clone();o.onBeforeCompile=r.onBeforeCompile,o.customProgramCacheKey=r.customProgramCacheKey,Fr[s]=o}const n=(s,r)=>Math.floor(s/4)+64*Math.floor(r/4),t=new Map,e=[];for(const s of jf){const r=n(s.x,s.z);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){const c=r+o+64*a;t.has(c)||t.set(c,[]),t.get(c).push(s)}}const i=new Map;for(const[s,r]of Sc){const o=r.name;r_(r);const a=r.zone.startsWith("slider"),c=new un;for(const[v,E,b]of[["position",r.p,3],["normal",r.n,3],["uv",r.uv,2]])c.setAttribute(v,new we(E,b));const l=N2(r.zone),f=r.zone==="stairwell"||r.zone==="firstLeaf"||r.zone==="secondLeaf",u=r.p.length/3,h=new mm(u*2,2);for(let v=0;v<u;v++){const E=3*v,b=r.p[E],R=r.p[E+1],A=r.p[E+2],w=r.zone==="approach"?.06:Ge(ur(te(b)-Te+.1,te(A)-Be+.1)/4),x=a||r.zone==="cellar"||r.zone==="panel"||r.zone==="descent"||r.zone==="stairwell"&&A<fe.z-.04,C=x?.138:1-w*.61,L=Bh(Ge(1-te(R-.38)/.75),3);let I=C*(1-.44*L*w);if(o==="brick"||o==="rubble"){I*=1-.34*Ge((R-8)*1.6);const j=te(b)-Te,tt=te(A)-Be,rt=ur(j,tt);if((r.zone==="outside"||r.zone==="gate")&&rt>-.48&&rt<3.82&&R>=.35&&R<7.3){const Ct=-(j>tt?Math.sign(b)*r.n[E]:Math.sign(A)*r.n[E+2]),At=Ge((rt+.38)*2);I*=1+At*(.57*Ct+ks(0,r.n[E+1])*.46-.12),o==="brick"&&(r.color[E]*=.78,r.color[E+1]*=1.13,r.color[E+2]*=1.38)}}if(o==="grass"&&(I*=.57),o==="iron"&&x&&(I=a||r.zone==="cellar"||r.zone==="panel"||A<-30?.67:1.91),o!=="lit")for(let j=0;j<3;j++)r.color[E+j]*=I;(r.zone==="cellar"||r.zone==="panel")&&L_(b,R,A,r.color,E);const F=f&&A>fe.z;let O=0,V=0;for(const j of t.get(n(b,A))??e){if(l&&!j.outdoor||F&&j.z<fe.z)continue;const tt=j.x-b,rt=j.z-A;if(te(tt)>4||te(rt)>4)continue;const Ct=j.y-R,At=tt*tt+Ct*Ct+rt*rt;if(At>16)continue;const kt=tt*r.n[E]+Ct*r.n[E+1]+rt*r.n[E+2],$t=j.power*Bh(1-At/16,2)*(.14+.86*Ge(kt/D2(At+.001)))/(.26+At);O+=$t,j.outdoor||(V+=$t)}const G=x?-6.3:1+.83*w,B=x?-.36:0;h.setXY(v,O*G+B,V*G+B)}c.setAttribute("color",new we(r.color,3)),c.setAttribute("lamp",h),c.setIndex(r.i);const d=new Ke(c,l&&Fr[o]?Fr[o]:cn[o]),m=new un;for(const[v,E]of Object.entries(c.attributes))m.setAttribute(v,E);m.setIndex(r.light);const _=["leaf","blade","iron","gold","lit","kilim","glass"].includes(o)?c:m,g=d.material;let p=g;!ya[r.zone]&&!["pave","flag","tile","lit","opal","transom","glass","skylight"].includes(o)&&(i.has(g)||i.set(g,n_(g,yn.fog,Po,as)),p=i.get(g)),r.zone==="gate"&&d.layers.set(5),f&&d.layers.set(1),r.zone==="approach"&&d.layers.set(3),r.zone==="outside"&&["bark","leaf","blade","grass"].includes(o)&&d.layers.set(4),(a||r.zone==="cellar"||r.zone==="panel"||r.zone==="descent")&&d.layers.set(2),d.name=o,d.castShadow=r.zone!=="cellar"&&r.zone!=="descent"&&!ya[r.zone]&&!["glass","lit","shade","grass","tile","flag","pave","blade","gold"].includes(o),d.receiveShadow=!0,c.computeBoundingBox();const M=c.boundingBox;(o==="leaf"||o==="blade")&&M.expandByScalar(.06),a&&M.expandByScalar(1.45),d.boundingSphere=M.getBoundingSphere(new mr);const y=d.layers.mask;$f.push({mesh:d,full:c,balanced:_,lite:m,material:g,quick:p,bounds:M,layer:y,zone:a?"cellar":r.zone}),d.matrixAutoUpdate=!1,ya[r.zone]?ya[r.zone].add(d):yn.add(d),Sc.delete(s)}}function I_(n,t,e,i){b_($f,n,t,e,i)}function ie(n){const t=q(n*13.731)*43758.5453;return t-Math.floor(t)}function Zf(n,t,e,i,s,r,o,a){const[c,l,f]=Vs(t,0,e),u=c*2.37+f*5.43+l*4.1,h=n==="brick",d=h?5:6,m=(y,v)=>{const E=u+y*107;if(v===0||v===d)return[.001,0,v===0?-.019:s];const b=s*(.26+ie(E-4)*.5),R=Math.min(1,Math.min(i,r)/.56),A=R*(.08+.1*ie(E-5)),w=h?s*v/d:[0,b*.48,b-A,b-.34*A,b+.15*A,b+A][v],x=(h?+(v===2):[0,0,0,1,.61,0][v])*ie(E-3)**1.6,C=h?.011+.02*ie(E+v):.016+.028*ie(E+v);return[R*(C+x*(h?.054:.108)),x,w]},_=Array.from({length:4},(y,v)=>Array.from({length:d+1},(E,b)=>m(v,b))),g=([y,v])=>y*(.293+.33*v),p=_.map(y=>Math.max(...y.map(g))+Math.min(.021,.05*i,.05*r));let M=1.7*ie(u);for(let y=0;y<4;y++){const v=y%2?r:i,E=y%2?i:r,b=v>1?4:3,R=(y+1)%4,A=p[y],w=p[R];ct(t,0,e,y*Q/2,()=>{Et(n,b,d,(x,C)=>{const L=Math.round(C*d),I=x===0||x===1,F=_[x===0?y:R][L],O=F[1],V=g(F),G=I?x===0?V:v-V:A+(b*x-1)/(b-2)*(v-A-w),B=_[y][L][2],j=_[R][L][2],tt=B+(j-B)*Ge((b*x-1)/(b-2)),rt=I?(2*x-1)*Math.SQRT1_2:0,Ct=(.56+.44*Ge(tt/.27))*(I?1.19-.84*O:1);return[G-v/2,tt,E/2-(I?V:0),(M+G)*a,(tt+ie(u+1))*a,rt,I?(L===3?.53:-.68)*O:0,I?Math.SQRT1_2:1,Ct]},o,{preserveProfile:!h})}),M+=v}}function gr(n,t,e,i,s,r,o,a=!1){const[c,l,f]=Vs(n,t,e),u=c*3.67+l*4.31+f*5.97,h=Math.max(2,Math.floor(i/.49+ie(u))),d=s/2,m=_=>i*(_/h-.5)+(_&&_<h?(ie(u+_)-.5)*.13:0);ct(n,t,e,a?Q:0,()=>{P("blocks",0,-(r+.062)/2,0,i,r-.062,s,o*1.04,r>.35?0:.34);for(let _=0;_<h;_++){const g=m(_),p=m(_+1),M=u+_*17,y=o*(.91+ie(M)*.26),v=ie(M-2)<.45,E=.18+.64*ie(M-3),b=.076+.076*ie(M-4),R=.021+.018*ie(M-5),A=(C,L)=>{const I=g+(p-g)*C,F=C===0||C===1,O=Math.max(0,1-(2*I/i)**2)**2,V=F?-.009:.005*(ie(M+1)-.5),G=V-.011*O,B=d+.015-.009*O+(F?-.009:.006*ie(M+C)),j=.014+.011*O+(F?0:.008*ie(M-C)),tt=v?Ge(1-Math.abs(E-C)/b):0,rt=tt*R,[Ct,At,kt,$t,z]=[[-.073,d-.004,-.85,.53,.45],[-.058,B,-.14,.99,.77],[Math.max(-.055,G-j-rt),B-.3*rt,.24,.97,1-tt*.48],[G-j*.29-rt*.79,B-j*.29-rt,.71,.71,1.08-tt*.73],[G-rt*.32,B-j-1.67*rt,.996,.09,1.09-tt*.37],[G*.72,0,1,.025,1],[V,-d-.003,1,0,.68]][Math.round(L*6)],k=F?C===0?-.43:.43:-.045*q(I*5);return[I,Ct,At,I+ie(M),-At+Ct+ie(M+2),k*kt,kt,$t,z*(F?.41:1)]},w=v?[0,.026,E-b,E,E+.42*b,E+b,.974,1]:[0,.026,.5,.974,1],x=w.length-1;Et("rock",x,6,(C,L)=>A(w[Math.round(C*x)],L),y,{preserveProfile:!0});for(const C of[-1,1])(C<0?_!==0:_!==h-1)||Et("rock",1,6,(L,I)=>{const[F,O,V]=A(C<0?0:1,I),G=C<0?L:1-L;return[F,-.073+G*(O+.073),-d+G*(V+d),V*G,O*G,C,0,0]},y*.8,{preserveProfile:!0})}})}function vi(n,t,e,i,s,r,o,a=1){const[c,l,f]=Vs(t,e,i),u=c*8.19+l*5.47+f*3.67,h=n==="wood",d=h?1:Math.max(1,Math.round(s/.91)),m=p=>s*(p/d-.5)+(p&&p<d?.21*(ie(u+p)-.5):0),_=r/2,g=o/2;for(let p=0;p<d;p++){const M=u+p*19,y=m(p),v=m(p+1)-y,E=Math.min(.012,r*.12,o*.09),b=v*(.22+.56*ie(M+1)),R=Math.min(.069+.057*ie(M+2),v*.16),A=ie(M+3)<.5,w=!h&&ie(M+4)>.56,x=Math.min(r*.44,o*.36,.057)*(.52+.48*ie(M+5)),C=Math.min(.017,v*.07),L=h?[0,b,v]:w?[0,C,b-R,b-R*.27,b,b+R*.76,v-C,v]:[0,C,v-C,v],I=L.map((O,V)=>{const G=O===0||O===v,B=w&&(V===3||V===4)?V===3?.67:1:0,j=E*(.55+.6*ie(M+6+O)),tt=j+(A?x*B:0),rt=j+(A?0:x*B),Ct=G?h?.78:.49:1,At=_+(G?-E*.59:E*(ie(M-1)-.52)*.72)-B*x*.37,kt=g-(G?.42*E:0),$t=h?1.18:1.02;return[[kt,-_,.96,-.3,.63],[kt-tt*.21,At-tt,.99,.14,1-(A?.8*B:0)],[kt-tt,At-(A?.37*B*x:0),.14,.99,$t-(A?.81*B:0)],[-kt+rt,At-(A?0:.37*B*x),-.14,.99,$t-(A?0:.81*B)],[-kt+rt*.21,At-rt,-.99,.14,1-(A?0:.8*B)],[-kt,-_,-.96,-.3,.63],[kt,-_,0,-1,.46]].map(([z,k,Z,K,it],bt)=>[t+y+O,e+k,i+z,O+ie(M+8),(bt<3?k-_:_-k)+g-z+ie(M+9),G?O===0?-.33:.33:0,K,Z,it*Ct])}),F=a*(.78+.32*ie(M-2));Et(n,L.length-1,6,(O,V)=>I[Math.round(O*(L.length-1))][Math.round(V*6)],F,{preserveProfile:!0});for(const O of[-1,1]){if(O<0?p>0:p<d-1)continue;const V=I.at(O<0?0:-1);Et(n,1,2,(G,B)=>{const[j,tt,rt]=V[G===0==O>0?B*2:5-B*2];return[j,tt,rt,rt-i,tt-e,O,0,0]},F*.76,{preserveProfile:!0})}}}const W1=Hs.find(n=>n.name==="south").bays.at(-1),vt={x:-W1.center,front:Be+fn.wall+.34,half:W1.span/2-.18,depth:4.6,opening:1.18,height:2.18},ba={u:0,d:4.16,w:3.8,depth:.8},cs={u:1.43,d:2.08,w:.94,depth:3.36},zr={u:-1.54,d:2.08,w:.72,depth:3.36},N_=[ba,cs,zr],$a={u:.64,d:2.35,w:.7,depth:.7},F_=[...N_,$a],gn={open:!1,progress:0},vo=.23,Jf=vt.opening/2,Kc=Math.PI/2+.345,k2=vt.opening*Math.sin(Kc);function B2(n){return-Jf+Math.min(k2,Math.max(0,n))/Math.tan(Kc)}function Qf({x:n,z:t,floor:e}){return e<1&&Math.abs(n-vt.x)<vt.half&&t>=vt.front-.17&&t<vt.front+vt.depth}function H2({x:n,z:t,floor:e,yaw:i}){const s=t-vt.front;return e>=1||e<0||Math.abs(n-vt.x)>1.35?!1:s>-3.22&&s<=-.3||s>.3&&s<3&&Math.cos(i)>.18}function V2(n,t){const e=t-vt.front;return e>-.3&&e<vt.opening+.29&&vt.x-n>B2(e)-.3&&vt.x-n<Jf+.3}function z_(n){return!H2(n)||V2(n.x,n.z)||gn.progress!==Number(gn.open)?!1:(gn.open=!gn.open,!0)}function O_(n){const t=Number(gn.open);return gn.progress===t?!1:(gn.progress=Math.max(0,Math.min(1,gn.progress+(t?1:-1)*n/.65)),!0)}function k_(n,t){const e=vt.x-n,i=t-vt.front;if(Math.abs(e)>vt.half-vo||i>vt.depth-vo||i<vo&&Math.abs(e)>Jf-vo)return!1;if(gn.progress!==Number(gn.open)){if(V2(n,t))return!1}else if(gn.open){if(i<k2+.26&&Math.abs(e-B2(i))<.32)return!1}else if(Math.abs(i)<.31)return!1;return!F_.some(s=>Math.abs(e-s.u)<s.w/2+vo&&Math.abs(i-s.d)<s.depth/2+vo)}const Tr=Un+De,ca=[-1,1];function $i(n,t,e,i=1,s=1.5,r=!1){zn(n,t,e,s);const o=i;r&&(P("iron",n,t-.17*o,e-.23*o,.08*o,.08*o,.5*o),P("iron",n,t-.17*o,e-.4*o,.18*o,.4*o,.08*o)),qt("iron",n,t-.29*o,e,.07*o,.1*o,.195*o,8),Et("lit",8,1,(a,c)=>{let l=a*ve,f=(.136+.042*c)*o;return[n+q(l)*f,t+(.4*c-.19)*o,e+$(l)*f,a,c,q(l),-.12,$(l)]}),qt("iron",n,t+.2*o,e,.235*o,.068*o,.204*o,8);for(let a of[-.19,.187])qt("gold",n,t+a*o,e,(.164+.104*a)*o,.023*o,(.164+.104*a)*o,8);qt("iron",n,t+.265*o,e,.2*o,.14*o,.042*o,8),qt("gold",n,t+.395*o,e,.05*o,.093*o,.014*o,8);for(let a=0;a<4;a++){let c=ve*(a+.5)/4;qt("iron",n+.155*o*q(c),t-.205*o,e+.155*o*$(c),.019*o,.42*o,.021*o,5,1,!1)}}function B_(n,t,e){qt("iron",n,t,e,.155,.2,.126,8),qt("iron",n,t+.2,e,.09,2.2,.047,10);for(const i of[.24,.36,1.68,2.21])qt("gold",n,t+i,e,.086,.035,.088,8);$i(n,t+2.57,e,1.17,3.5)}function Je(n,t,e,i,s,r="rubble",o=1,a=.19,c="brick",l=!0,f=1){const u=n>1.52?20:14,h=zt(0,5),d=a&&c!=="iron",m=(g,p)=>!d||g===0||g===1||!l&&p<0?0:ie(41*h+Math.round(g*u)+p*103)**8,_=Math.min(.058,a*.38);for(let g of l?ca:[1])Et(r,u,3,(p,M)=>{const y=(1-M)*_*m(p,g),v=Q*(p-.5),E=g*q(v)*(n+y),b=t+(e+y)*$(v),R=b+(i-b)*M;return[E,R,g*s/2,(E+h)*f,R*f,0,0,g,1-.22*M**4]},o),a&&Et(c,u,d?2:1,(p,M)=>{const y=Q*(p-.5),v=41*h+p*u+g*103,E=m(p,g),b=M===0&&d,R=b?_*E:M===.5?Math.min(.023,a*.18)+a*.57*E:M*a*(d?.89+.15*ie(v+33):1),A=q(y)*(n+R),w=t+(e+R)*$(y),x=s/2+(b?.003:d?.016+.014*ie(v-44):.016),C=b?-.8:M===.5?-.12:0,L=b?.85-E*.58:1-E*.47;return[g*A,w,g*x,R*1.1,n*Q*p*1.36*f+h,g*q(y)*C,$(y)*C,b?g*.6:g,L]},o.isColor?o.clone().multiplyScalar(1.14):1.14*o);Et("brick",u,Math.ceil(s/.85),(g,p)=>{const M=(g-.5)*Q,y=p===1?m(g,1):p===0?m(1-g,-1):0;return[q(M)*(n+y*_),t+(e+y*_)*$(M),s*(p-.5),Q*n*g*f+h,p*s*f,-q(M),-$(M),0,1-y*.35]},o.isColor?o.clone().multiplyScalar(.7):.7*o)}function G2(n,t,e,i=1.3,s=2.55){ct(n,t,e,0,()=>{const r=i/2;P("shade",0,s/2,0,i+.13,s+.06,.02),ji("door",0,s*.5,.083,i,s,1.24,4,6);for(let o of ca){P("wood",o*(r+.045),s*.5,.1,.105,s+.08,.16),P("wood",o*r*.5,.2,.102,r-.02,.13,.04);for(const a of[.43,s-.49])P("iron",o*r*.66,a,.137,r*.68,.055,.042),P("gold",o*r*.39,a,.16,.05,.056,.015);P("gold",o*.092,1.04,.156,.068,.12,.074)}vi("wood",0,s,.09,i+.18,.116,.14),P("wood",0,s*.5,.09,.044,s,.06,.65),vi("blocks",0,.04,.16,i+.26,.08,.37,1.27)})}function Hh(n,t,e){ct(n,t,e,0,()=>{P("wood",0,0,.03,.85,1.21,.08),ji("glass",0,0,.08,.74,1.08);for(let i=-2;i<=2;i++)P("iron",i*.136,0,.108,.026,1.07,.035);for(let i of[-.36,0,.36])P("iron",0,i,.108,.76,.027,.034);vi("stone",0,-.633,.08,.97,.096,.27,.91)})}function W2(n=4,t=1,e=1){P("wood",0,.078,0,n-.54,.125,.18,.71*t),vi("wood",0,1.026*e,0,n-.5,.095,.17,t),P("wood",0,.959*e,0,n-.5,.046,.105,.71*t);const i=Math.max(3,Math.round((n-.96)/.216));for(let s=0;s<=i;s++){const r=(n-.96)*(s/i-.5);qt("wood",r,.114,0,.041,.956*e-.114,.042,7,zt(.7,1.1)*t,!1);for(let o of[.22,.77])qt("wood",r,o*e,0,.057,.07,.057,6,t,!1);qt("wood",r,.37*e,0,.057,.22,.04,7,.96*t,!1)}}function H_(n,t,e){const{span:i,center:s,small:r,landing:o,solidBelow:a}=n,{pier:c,depth:l,wall:f}=fn,u=(i-c)/2,h=!t&&n===Of;ct(s,Ue+De*t,0,0,()=>{if((t||!a)&&(Je(u,r?1.9:1.56,r?.63:1.35,De,l,"rubble",1.66,.165,"brick",!0,1.25),t&&!o&&W2(i),t&&a&&Et("shade",16,1,(d,m)=>[.143*m*q(ve*d),2.947+.143*m*$(ve*d),l/2+.01,d,m,0,0,1])),!(!t&&n===Jo)){if(!t&&n===W1){const{opening:d,height:m}=vt;for(const _ of ca)P("rubble",_*(i+d)/4,De/2,-f-.17,(i-d)/2,De,.34,1.19,.65),P("wood",_*(d+.09)/2,m/2,-f-.13,.12,m+.1,.49);P("rubble",0,(m+De)/2,-f-.17,d,De-m,.34,1.19,.65),P("wood",0,m+.05,-f-.13,d+.25,.128,.49),P("blocks",0,.018,-f-.11,d+.23,.05,.61),Hh(-1.04,1.34,-f+.02)}else h||(P(t?"brick":"rubble",0,De/2,-f-.17,i,De,.34,t?1.36:1.19,.65,t?2.05:1),(!r||o)&&(G2(0,0,-f+.02,1.05,2.14),i>=3.74&&Hh((e+t)%2===0?-1.04:1.04,1.34,-f+.02)));if(Et("brick",12,4,(d,m)=>{const _=(d-.5)*Q;return[u*q(_),2.53+.61*$(_),m*(f-l/2+.06)-f-.03,(2*u+.49)*d*1.9,6.55*m,-q(_)*.61/u,-$(_),0,.79+m*.48]},.83),t){P("rubble",0,De+.065,0,i,.15,.75,1.26);const d=Math.round(i/.46);for(let m=0;m<d;m++)P("wood",i*((m+.5)/d-.5),De+.18,.41,.121,.16,.84,.84)}}})}function V_(n,t){const{pier:e,depth:i}=fn,{width:s,spring:r,rise:o}=Zo[t];for(const{x:a,width:c,near:l,far:f,kind:u}of Ff(n,t)){const d=u==="front"&&n.x!==0&&te(a)>(n.length-e)/2?e/2:l,m=f-d,_=-(d+f)/2;if(u==="wall"){P("rubble",a,De/2,_,c,De,m,1.61,.4);continue}const g=r;Zf(t?"brick":"rubble",a,_,c,g,m,t?1.48:1.56,t?2.05:.89),P("brick",a,(De+g)/2,_,c,De-g,m,1.36,.36,2.05)}n.piers.forEach((a,c)=>{ct(a,0,-1.32,Q/2,()=>{Je(s/2,r,o,De,e,"brick",1.27,.17,"brick",!0,2.05)});const l=t?1.575:r;ji("rubble",a,(De+l)/2,i/2+.005,e,De-l,1.66,2,6);const f=c===0||c===n.piers.length-1;if(!(f&&n.x!==0)){if(t)for(const[u,h]of[[1.49,.804],[1.56,.856]])P("brick",a,u,0,h,.067,h,1.52);!f&&(c+t)%3===1?$i(a,1.48,i/2+.35,.83,1.56,!0):!f&&(c+t)%3===2&&!(n.name==="north"&&te(a)<2)&&ct(a+e/2,1.82,-1.32-1.35,Q/2,()=>$i(0,0,.317,.74,1.88,!0))}})}function G_(n){const{length:t,bays:e}=n,i=e.length;for(let s=0;s<=1;s++){e.forEach((c,l)=>H_(c,s,l));const r=Ue+De*s;ct(0,r,0,0,()=>V_(n,s));const o=!s&&e[0]===Jo?Jo.span-fn.pier/2:0,a=t-o;if(P("blocks",o/2,r-.17,-1.7,a,.32,4.18,.89,.98),Et("tile",Math.ceil(a/.217),19,(c,l)=>{const f=(c-.5)*a+o/2,u=.38-4.2*l;let h=t;for(const v of n.piers)h=Math.min(h,te(f-v));const d=Ge((h-.22)/1.05),m=Zo[s].width/2,_=te(u+fn.axis),g=Ge(Math.max(h-fn.pier/2,m-_)/.28),p=Ge(Math.min(a*c,a*(1-c),4.2*l,4.2*(1-l))/.25),M=Ge(1-(_/m)**2),y=(.78+d*.86)*(1.28-.39*l)*(.56+.44*g);return O2("tile",f,r-.002*M*p,u,.013*p,y)}),P("wood",o/2,r-.04,.421,a,.085,.09,.93,.62),n.x===0)for(let c of ca){const[l,,f]=Vs(c*(t/2+fn.axis),0,-1.32),u=s===0&&te(l-Yi.x)<.01&&te(f-Yi.z)<.01,h=u?13.52-Te:4,d=c*(t/2+h/2);P("blocks",d,r-.18,-2.07,h,.34,4.16),Zn("tile",d,r,-2.03,h,4.08,1.12,.25,.013),P("rubble",d,r+De*.5,-3.96,h+.09,De,.392,.86),P("rubble",c*(t/2+h-.04),r+De*.5,-2,.4,De,4,.86),P("brick",d,r+De-.32,-2,h,.6,4,.45),u||(G2(d,r,-3.74,1.06,2.13),s&&$i(d+1.14,r+1.84,-3.4,.81,1.67,!0))}}P("wood",0,Tr+.21,0,t,.29,.78,.66),P("wood",0,Tr+.351,.59,t+1.5,.07,.77,.82),P("wood",0,Tr+.285,.873,t+1.62,.24,.14),P("wood",0,Tr+.401,.928,t+1.78,.054,.115,.62),P("wood",0,Tr+.166,.8,t+1.57,.043,.112,1.4),Et("roof",i,1,(s,r)=>{const o=(s-.5)*(t-1.83+12*r+3.66);return[o,Tr+.386+r*3.15,.915-6*r,o,6.77*r,0,.885,.465]},1.13),P("blocks",0,Tr+3.54,-5.09,t+10.16,.161,.24,.62)}function W_(n,t){const[s,,r]=Vs(0,0,0),o=s*3.1+r*2.9,a=[[-.13,-.004,-1,0],[-.13,.045,-.98,.2],[-.109,.069,-.15,.98],[.109,.069,.15,.98],[.13,.045,.98,.2],[.13,-.004,1,0]];for(const c of ca){Et("rubble",t,6,(f,u)=>{const h=c>0?f:1-f,d=n*(1-h),m=(Un*h+.387+.03)*u-.03;return[c*.1175,m,d,-c*d,m,c,0,0,.91+.33*u]});const l=c>0?.387:.387+Un;ct(0,0,c>0?n:0,c>0?0:Q,()=>{ji("rubble",0,(l-.03)/2,0,.1175*2,l+.03,1.14),Et("rock",3,1,(f,u)=>{const[h,d]=a[1+Math.round(3*f)];return[h,l+d*u,0,h,d*u,0,0,1]},"#c2c8a4")})}Et("rock",5,t,(c,l)=>{const[f,u,h,d]=a[Math.round(5*c)],m=(ie(o+l*t*3+c)-.5)*q(Q*l),_=ie(o+Math.round(l*t)+(f>0?42:0))**9*q(Q*l),g=u>0&&u<.06?_:0,p=n*(1-l);return[f-Math.sign(f)*g*.017,.387+u+Un*l+m*.012-g*.038,p,.38*c,-p,h,d,d*Un/n,1+m*.33-.47*g]},"#c2c8a4",{preserveProfile:!0})}function X_(){const{foot:n,top:t,half:e,steps:i}=rn,s=n-t,r=s/i;for(let o=0;o<i;o++){const a=Un*(o+1)/i,c=s-(o+.5)*r;gr(0,a,c,e*2-.355,r,a,1.13)}for(const o of ca){const a=o*(e-.06);ct(a,0,0,0,()=>W_(s,i));for(let c=0;c<=5;c++){const l=.02+.96*(c/5);P("wood",a,.706+Un*l,s*(1-l),.086,.618,.093,1.33)}Et("wood",8,1,(c,l)=>{const f=ve*c;return[a+.059*q(f),1.04+l*Un+.066*$(f),s*(1-l),c*.45,l*7.5,q(f),$(f),$(f)*Un/s]})}P("blocks",0,Un-.15,-.32,e*2,.26,.64)}function q_(){for(const n of Hs)ct(n.x,0,n.z,n.angle,()=>G_(n));ct(rn.x,0,rn.top,0,X_)}function Do(n,t,e,i,s,r=3){const[o,a]=e;return{id:n,level:r,title:t,x:o,z:a,yaw:i-Yi.angle,pitch:s}}Do("dome","ドーム天井",ri(0,Cn.z+2.67),0,.826,1);Do("passage","中庭へのアーチ",ri(-.39,Fn+1.44),.138,-.011,1);function Rr(n,t,e,i,s,r){const[o,a]=Os(e,i);return{id:n,title:t,level:0,x:o,z:a,yaw:s-ti,pitch:r}}const Y_=[{id:"fork",pin:[Vt,pe],level:5,title:"柱廊の分岐",x:Vt,z:pe+1.83,yaw:0,pitch:-.102},{id:"landing",pin:[Is,pe-.31],level:5,title:"踊り場",x:Is,z:pe,yaw:-2.328,pitch:-.19},{id:"side-room",pin:[Is,Oo.z+.64],level:5,title:"踊り場の小部屋",x:Oo.x,z:Oo.z-.58,yaw:Q-.39,pitch:-.13},{id:"dead-end",pin:[Oi-1.7,pe],level:5,title:"右の袋小路",x:Vt+2.48,z:pe,yaw:Q/2,pitch:-.095},{id:"ahead",pin:[We.x-.32,We.end+3.79],level:5,title:"正面の階段",x:We.x,z:pe,yaw:0,pitch:-.38},{id:"beyond",pin:[dn.x+.37,dn.end+2],level:5,title:"階段脇の通路",x:dn.x,z:pe,yaw:0,pitch:-.144},{id:"dark",level:5,title:"暗い地下通路",x:Pn-.512,z:pe,yaw:-Q/2-.137,pitch:-.085},{id:"bend",pin:Ga[4],level:5,title:"右に曲がる所",x:Xr[0],z:Xr[1]-1.2,yaw:-Q+Gc*.43,pitch:-.102}];is[0],is[1]+2.364,-Q,is[0]+3.122,-Q/2-.045,Vt-.704,Vt+2.36,Va[1],-Q/2,Pn+.38,Q/2,Is-.38,-Q/2,Rr("window","明かり取りの窓",In,se.z+1.55,0,.055),fe.z-3.74,-Q/2,is[0]+.967,is[1],-Q*.663;const tc=[Do("entrance","城門前",Nr[1],0,.16),Do("village","オルコ村の坂道",Nr[0],0,.093),Do("well","井戸の前",ri(1.08,49.98),.62,-.025),{id:"garden",level:1,title:"中庭",x:-8.97,z:16.19,yaw:.711,pitch:-.045},{id:"water",level:1,title:"水盤のテラス",x:0,z:de.z+1.87,yaw:0,pitch:.014},{id:"west",level:1,title:"西回廊",x:-Ls,z:de.z,yaw:0,pitch:-.093},{id:"arch",level:1,title:"東回廊",x:Ls,z:17.49,yaw:0,pitch:-.093},Do("gate","大門の間",ri(-.42,28.94),.066,.11,1),{id:"stairs",level:1,title:"地下への両開き扉",x:Vt,z:-gc,yaw:0,pitch:-.027},...Y_,{id:"monitor",level:1,title:"監視室",x:vt.x+.68,z:vt.front+cs.d,yaw:-Q/2,pitch:-.2},{id:"view",level:2,title:"二階の回廊",x:-Ls,z:17.43,yaw:0,pitch:-.107},{id:"north",level:2,title:"北のバルコニー",x:-8.25,z:-18.48,yaw:Q-.446,pitch:-.246},Rr("corridor","地下通路",In,gi-.83,0,-.07),Rr("door","牢屋の扉",In,se.z,Q/2,-.084),Rr("jail","地下牢",3.03,-42.96,.957,-.198),Rr("cell","牢室",10.43,-49,3.42,-.085),Rr("wada","和田の牢",17.45,-48.72,3.58,-.1),Rr("chamber","拷問室",20.39,-43.68,1.78,-.204)],ot={...tc[0],floor:Lr(Ki(tc[0].x,tc[0].z)[1])},ln={open:!1,progress:0};function X2(){const[n,t]=ei(ot.x,ot.z),e=n-se.x;return Math.abs(t-se.z)<2.14&&Math.abs(e)<3.55&&(e<=-.3||e>se.d+.34)}se.x-.395;function j_(){return!X2()||ln.progress!==Number(ln.open)?!1:(ln.open=!ln.open,!0)}function $_(n){const t=Number(ln.open);return ln.progress===t?!1:(ln.progress=Ge(ln.progress+Math.sign(t-ln.progress)*n*1.86),!0)}function K_(n,t){if(ln.progress!==Number(ln.open))return n>se.x-.31&&n<se.x+se.d+.32&&te(t-se.z)<se.d/2+.33;const e=ln.open?Q8:se;return te(n-e.x)<e.w/2+.23&&te(t-e.z)<e.d/2+.23}const q2=[];function Zc(n,t,e,i,s=q2){s.push([n-e/2-.23,n+e/2+.23,t-i/2-.23,t+i/2+.23])}const Z_=[0,1].map(n=>{const t=[];for(const e of Hs){const i=Math.round($(e.angle)),s=Math.round(q(e.angle));for(const{x:r,width:o,near:a,far:c}of Ff(e,n)){const l=(a+c)/2;Zc(e.x+i*r-s*l,e.z-s*r-i*l,s?c-a:o,s?o:c-a,t)}}return t});for(const[n,t]of d2)for(const e of[-1,1])Zc(e*n,t,.28,.28);for(const[n,t]of Hc)Zc(n,t,1.12,1.12);const Y2=[];for(const{x:n,z:t,w:e,d:i}of t_)Zc(n,t,e,i,Y2);function tu(n,t){return te(n-rn.x)<rn.half+.21&&t>=rn.top&&t<=rn.foot}function j2(n,t,e=!1){const[i,s]=ei(n,t);if(Hf(i,s))return e&&(K_(i,s)||X1(Y2,i,s))?void 0:Ue-ws[2];const r=Z8(n,t);if(r!==void 0)return Ue-r}function Qa(n,t){if(t<-21.25||eo(n,t))return j2(n,t);if(n<-Te+.74||t>Yi.z){const[,r]=Ki(n,t);if(r>=Fn)return Lr(r);if(n<Ee.returnX&&Yc(n,t))return Xf(r);if(n>=Ee.returnX&&n<-Te+.74&&t>=Ee.north&&t<=Ee.south){const o=ks(t-Ee.north,Ee.south-t);return Ge((-Te+.74-n)/.52)*(.014+(Ue-.014)*Ge(1-o/.36))}}if(tu(n,t))return Un*Ge((rn.foot-t)/(rn.foot-rn.top));const e=te(n),i=te(t-de.z),s=ks(Te-e,Be-te(t));return s<.74?Ue*Ge((.74-s)/.52):e<de.bridge||i<de.bridge||e<de.deckX&&i<de.deckZ?de.rise*Ge(1-ur(e-de.rx,i-de.rz)/de.run):0}function J_(n,t){const e=te(n),i=te(t-de.z);if(t>=Ye.north-.23&&t<=Ye.south+.23){const s=zf(ur(t,Ye.north));if(e>Ye.inner+s-.23&&e<Ye.outer-s+.23)return!1}return e<de.rx+.2&&i<de.rz+.2?e<de.bridge-.19||i<de.bridge-.19||e<de.deckX-.37&&i<de.deckZ-.37:!0}function X1(n,t,e){for(const[i,s,r,o]of n)if(t>i&&t<s&&e>r&&e<o)return!0;return!1}function eu(n,t,e){const i=te(n),s=te(t);if(e<1&&t>Be+3.25&&te(n-vt.x)<vt.half)return k_(n,t)?Ue:void 0;if(t<-21.25||eo(n,t)){if(e>1)return;const o=j2(n,t,!0);return o!==void 0&&te(e-o)<.48?o:void 0}else{const[o,a]=Ki(n,t);if(e<1&&a>=Fn){if(!h_(o,a))return}else if(e<1&&n<Ee.returnX+.46){if(!f_(n,t)||!Yc(n,t)&&(t>Ee.south||i>Te+3.23))return}else if(i>Te+3.23||t>Be+3.25)return}let r=Qa(n,t);if(tu(n,t)){if(te(n-rn.x)>rn.half-.35)return}else if(e>2){if(!(t<rn.top&&te(n-rn.x)<rn.half-.35)&&i<Te+.4&&s<Be+.39)return;r=Un}else if(!J_(n,t))return;if(!(te(r-e)>.48)&&!X1(q2,n,t)&&!((i>Te-.7||s>Be-.7)&&s<Be+4.1&&i<Te+4.1&&X1(Z_[r>2?1:0],n,t)))return r}function $2(n){Ze.open=n.level===0||n.level===5,Ze.progress=Number(Ze.open),ln.open=n.level===0&&ei(n.x,n.z)[0]>se.x,ln.progress=Number(ln.open),Object.assign(ot,n),ot.floor=n.level===2?Un:Qa(n.x,n.z),gn.open=Qf(ot),gn.progress=Number(gn.open)}function Q_(){let n=0,t=0;return(e,i,s=!1)=>(s&&(n=t=0),e>0?(n+=e*7.6,t=ks(1,t+i/.1)):(t=ur(0,t-i/.12),t||(n=0)),t?.022*t*q(n):0)}function tx(n,t,e){const i=ot,s=Math.ceil(Math.hypot(n,t)/.06),r=$(ti),o=q(ti);for(let a=0;a<s;a++){const c=eo(i.x,i.z),l=c?r*n-o*t:n,f=c?o*n+r*t:t;for(const u of[0,1]){const h=u?0:l/s,d=u?f/s:0,m=i.x+(c?r*h+o*d:h),_=i.z+(c?r*d-o*h:d),g=eu(m,_,i.floor);g!==void 0&&(!e||e(m,_,g))&&Object.assign(i,{x:m,z:_,floor:g})}}}function ex(){const{x:n,z:t,floor:e}=ot;if(Qf(ot))return"監視室";const i=eo(n,t);if(i)return i.title;if(t<-21.25)return J8(n,t);if(kf(ot))return"地下への両開き扉";const[s,r]=Ki(n,t);return r>=fs.start&&s>.8&&r<51.5||r>43&&r<fs.start&&s>2.15?"井戸の前":r>=fs.start?"オルコ村の坂道":r>jc?"城門前":r>30.12?"門前の石段":r>29.35?"くぐり戸":r>Fn+1.55||r>Fn&&te(s)>1.56?"大門の間":e<1&&n<-Te&&(r>Fn||Yc(n,t))?"中庭へのアーチ":tu(n,t)?"中庭の石階段":e>3?t<-18.2&&te(n)<Te?"北のバルコニー":"二階の回廊":te(t)>Be-.46?t<0?"北回廊":"南回廊":te(n)>Te-.36?n<0?"西回廊":"東回廊":te(n)<de.rx+.16&&te(t-de.z)<de.rz+.16?"水盤のテラス":"中庭"}const Vh=[0];for(let n=1;n<Nr.length;n++){const[t,e]=Nr[n];Vh.push(Vh[n-1]+Math.hypot(t-Nr[n-1][0],e-Nr[n-1][1]))}const K2=[],Z2=[],J2=[],nu=(n,t,e,i,s,r=!1)=>n.push({a:t-i*.5,b:t+i*.5,c:e-s*.5,d:e+s*.5,low:r}),ta=(n,t,e,i,s)=>nu(K2,n,t,e,i,s),_n=(n,t,e,i)=>ta((n+e)/2,(t+i)/2,Math.abs(e-n)||.19,Math.abs(i-t)||.19);for(const n of Hs){const t=Math.round(Math.cos(n.angle)),e=Math.round(Math.sin(n.angle));for(const{x:i,width:s,near:r,far:o}of Ff(n,0)){const a=(r+o)/2;ta(n.x+t*i-e*a,n.z-e*i-t*a,e?o-r:s,e?s:o-r)}}const hr=Te+fn.wall,qr=Be+fn.wall;_n(hr,-qr,hr,qr);_n(-hr,-qr,-hr,Ee.north);_n(-hr,-qr,Vt-fe.half,fe.z);_n(Vt+fe.half,-qr,hr,fe.z);_n(-hr,qr,vt.x-vt.opening/2,vt.front);_n(vt.x+vt.opening/2,qr,hr,vt.front);_n(vt.x-vt.half,vt.front+vt.depth,vt.x+vt.half,vt.front+vt.depth);for(const[n,t]of Hc)ta(n,t,.63,.63);for(const[n,t]of h2)ta(n,t,.31,.31);for(const n of[-1,1]){_n(vt.x+n*vt.half,vt.front,vt.x+n*vt.half,vt.front+vt.depth),ta(n*(Ye.inner+Ye.outer)/2,(Ye.north+Ye.south)/2,Ye.outer-Ye.inner,Ye.south-Ye.north,!0);const t=Vt+n*Wn,{pier:e,thickness:i,wall:s}=Us;for(const[r,o]of on.entries()){const c=r===0||r===on.length-1?s-e+i/2:i;ta(Vt+n*(e+(c-i)/2),o,c,i)}_n(Vt+n*s,on[0],Vt+n*s,on.at(-1)),_n(t,fe.z,t,on[0]),_n(t,on.at(-1),t,Bi)}_n(an,Bi,an,pe+sn);_n(an,pe-sn,an,nn);for(const n of[-1,1])_n(an,pe+n*sn,an-4.6,pe+n*sn);_n(Vt+Wn,Bi,Oi,Bi);_n(Vt+Wn,nn,Oi,nn);_n(Oi,nn,Oi,Bi);for(const n of[We,dn]){for(const t of[-1,1])_n(n.x+t*n.half,nn,n.x+t*n.half,n.end);_n(n.x-n.half,n.end,n.x+n.half,n.end)}for(const{x:n,z:t,w:e,d:i}of[...Vf,...qc])nu(Z2,n,t,e,i);const iu=([n,t],[e,i])=>J2.push([n,t,e-n,i-t]);for(const[n,t]of Ca)iu(n,t);iu(fr.archLeft,fr.rearLeft);const Gh=u_(Cn.apothem).map(n=>ri(...n));for(let n=0;n<8;n++)n%4&&iu(Gh[n],Gh[(n+1)%8]);function Wh(n,t,e,i,s,r,o){const a=1/(i||1e-10),c=1/(s||1e-10);for(const l of n){if(l.low&&!o)continue;const f=((a>0?l.a:l.b)-t)*a,u=((a>0?l.b:l.a)-t)*a;if(u<0||f>=r)continue;const h=Math.max(0,f,((c>0?l.c:l.d)-e)*c);h<r&&h<=u&&h<=((c>0?l.d:l.c)-e)*c&&(r=h)}return r}function Mo(n,t,e,i,s,r,o,a,c){const l=i*c-s*a;if(Math.abs(l)<1e-10)return n;const f=((r-t)*c-(o-e)*a)/l;if(f<0||f>=n)return n;const u=((r-t)*s-(o-e)*i)/l;return u>=-.005&&u<=1.005?f:n}const Xh=n=>n*n*(3-2*n)*Math.PI/2;function nx(n){const t=K2.slice(),e=Z2.slice();for(const i of n)nu(i.inside?e:t,i.u,i.v,i.w,i.d,i.h<1.6);return function(i,s,r,o,a,c,l){if(l){const f=Xh(ln.progress);return a=Mo(a,i,s,r,o,se.x,Xc,se.d*Math.sin(f),-se.d*Math.cos(f)),Wh(e,i,s,r,o,a,c)}if(Math.abs(s-fe.z)<a+1){const f=Xh(Ze.progress);for(const u of[-1,1])a=Mo(a,i,s,r,o,Vt+u*fe.half,fe.z,-u*fe.half*Math.cos(f),-.79*Math.sin(f))}if(s+a>vt.front-1){const f=gn.progress*Kc;a=Mo(a,i,s,r,o,vt.x+vt.opening/2,vt.front,-Math.cos(f)*vt.opening,Math.sin(f)*vt.opening)}if(i-a<-13&&s+a>11)for(const f of J2)a=Mo(a,i,s,r,o,...f);if(s-a<rn.foot&&s+a>rn.top&&Math.abs(i)<a+rn.half){const f=c?-12.94:-14.1;a=Mo(a,i,s,r,o,-1.02,f,2*rn.half,0);for(const u of[-1,1])a=Mo(a,i,s,r,o,u*rn.half,f,0,rn.top-f)}return Wh(t,i,s,r,o,a,c)}}const tn=(n,t,e,i,s,r=!1)=>{const[o,a]=r?Os(n,t):[n,t];return{x:o,z:a,w:e,d:i,h:s,floor:r?to:Qa(o,a),rot:r?ti:0,inside:r,u:n,v:t}},Jc=[tn(-9,11.2,1.62,1.06,1.3),tn(-8.81,4.45,1.45,1.12,2.18),tn(-12.96,1.05,1.02,1.48,1.28),tn(-9.05,-4.1,1.53,1.02,1.32),tn(-12.96,-10.7,1.08,1.43,2.12),tn(-6.25,-12.5,1.86,1.12,1.27),tn(6.45,-13.1,1.55,1.26,2.14),tn(9.5,2.83,.89,1.38,1.3),tn(-3.14,-20.48,1.24,1.18,1.32),tn(1.92,-20.26,.92,1.06,2.05),tn(4.12,-19.86,.82,1.36,1.35),tn(Vt+1.81,-25.97,.78,.91,1.36),tn(Vt+1.74,-27.925,.91,2.07,2.09),tn(Vt+1.82,-29.99,.8,.97,1.4),tn(Vt-.91,Va[0]-.68,.52,1.04,1.3),tn(Vt+.91,Va[2]+.65,.52,.96,1.3),tn(4.32,-44.35,1.52,1.23,1.32,!0),tn(9.38,-41.4,1.18,1.46,2.13,!0),tn(7.83,-44.65,2.12,1.31,1.34,!0),tn(15.14,-44.58,1.84,1.34,1.32,!0),tn(12.18,-44.54,1.52,1.19,1.33,!0),tn(17.72,-42,1.14,1.2,1.27,!0)],Hr={x:Pn-2.45,z:pe,y:to},Ec=(n,t,e=0)=>Math.abs(t-pe)<.83&&Math.abs(n-Hr.x)<.46+e;function ix(n,t,e,i=0){if(Math.abs(e.x-n)>2.2||Math.abs(e.z-t)>2.2)return!1;const[s,r]=e.inside?ei(n,t):[n,t];return Math.abs(s-e.u)<e.w/2+i&&Math.abs(r-e.v)<e.d/2+i}const Q2=(n,t,e)=>Jc.some(i=>Math.abs(e-i.floor)<.65&&ix(n,t,i,.24)),tp={left:-51,top:-47,step:.16,w:430,h:658},{left:sx,top:rx,step:qh,w:q1,h:ep}=tp,Yh=new Uint8Array(q1*ep);function ox(){const n=[Ze,ln,gn],t=n.map(e=>({...e}));for(const e of n)e.open=!0,e.progress=1;for(let e=0;e<ep;e++){const i=rx+e*qh;for(let s=0;s<q1;s++){const r=sx+s*qh;let o=Qa(r,i);o===void 0||eu(r,i,o)===void 0||(Yh[s+e*q1]=1)}}return n.forEach((e,i)=>Object.assign(e,t[i])),Yh}const jh=nx(Jc);function np(n,t,e,i){if(n.floor<-3&&eo(n.x,n.z)){const[s,r]=ei(n.x,n.z);return jh(s,r,Math.sin(t+ti),-Math.cos(t+ti),e,i,!0)}return jh(n.x,n.z,Math.sin(t),-Math.cos(t),e,i,!1)}const ae=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),On=(n,t)=>Math.atan2(t.x-n.x,n.z-t.z),Vi=n=>Math.atan2(Math.sin(n),Math.cos(n));function Ho(n,t,e=!1){if(Math.abs(n.floor-t.floor)>1.25)return!1;const i=ae(n,t);return np(n,On(n,t),i,e)>=i}const yo=ox(),su=(n,t,e)=>Math.max(t,Math.min(n,e)),Yr=n=>({x:n.x,z:n.z,floor:n.floor}),ax=(n,t)=>Math.abs(Vi(On(n,t)-n.yaw)),Ka=(n,t,e)=>n.yaw+=su(Vi(t-n.yaw),-e,e),Y1=(n,t,e,i=!1)=>Ka(n,On(n,t),e*(i?5.7:3.15)),ip=(n,t,e)=>({x:n.x+e*Math.sin(t),z:n.z-e*Math.cos(t)}),t0=(n,t)=>{const e=eu(t.x,t.z,n.floor);return e===void 0||Q2(t.x,t.z,e)||Math.abs(e-n.a.floor)>.62?!1:(t.floor=e,!0)};function ec(n,t){const e=Math.ceil(ae(n,t)/.118);let i=n;for(let s=1;s<=e;s++){const r={x:n.x+(t.x-n.x)*s/e,z:n.z+(t.z-n.z)*s/e};if(!t0({a:n.a,floor:i.floor},r))return!1;i=r}return!0}function Qc(n,t){if(ec(n,t))return[t];const e=new Set([0]);let i={...Yr(n),a:n.a,i:0,j:0,d:ae(n,t),len:0,cost:0},s=[i];for(let o=0;s.length&&o<440;o++){let a=0;for(let l=1;l<s.length;l++)s[l].cost<s[a].cost&&(a=l);const c=s[a];if(s[a]=s[s.length-1],s.pop(),c.d<i.d&&(i=c),c.d<.45&&ec(c,t)){i={...t,parent:c};break}for(let l=-1;l<=1;l++)for(let f=-1;f<=1;f++){const u=c.i+l,h=c.j+f,d=u+256*h;if(e.has(d))continue;const m={x:n.x+.3*u,z:n.z+.3*h,i:u,j:h,a:n.a,parent:c};!t0(c,m)||!ec(c,m)||(e.add(d),m.d=ae(m,t),m.len=c.len+(l*f?.4243:.3),m.cost=m.len+1.1*m.d,s.push(m))}}const r=[];for(let o=i;o.parent;o=o.parent)r.push(Yr(o));return r.reverse()}function ru(n,t,e,i,s){const r=ae(n,t);if(r<.026)return!0;if(Y1(n,t,i,n.task!=="patrol"),ax(n,t)>.44)return!1;const o=Math.min(e*i,r),a=ip(n,On(n,t),o);return!t0(n,a)||s.some(c=>ae(c,a)<.56&&Math.abs(c.floor-a.floor)<1.05&&ae(c,a)<ae(c,n))?!1:(Object.assign(n,a),n.stride+=o*5.02,n.walking=!0,n.pace=e,r-o<.016)}function ou(n,t,e,i){return n.path.length?(ru(n,n.path[0],e,t,i)&&n.path.shift(),!n.path.length):!0}function sp(n){Object.assign(n,{task:"patrol",head:0,pitch:0,path:[],home:null,mark:null,age:0,seen:0,alert:0,stun:0,divert:0,search:0,relayed:!1,visibleTarget:"",intent:"巡回",gaze:n.yaw,memory:0,probe:null,signal:0,cause:"",predicted:null,focus:0,inspect:0,pathTimer:0,searchYaw:0,contact:null,velocity:{x:0,z:0},stride:n.stride||0,pace:0})}function cx(n){const t=n.home||Yr(n);sp(n),n.stun=4.1,n.task="stunned",n.intent="足止め",n.walking=!1,n.home=t}function au(n,t,e,i){n.home||(n.home=Yr(n)),n.mark=Yr(t),n.task=e,n.age=0,n.look=ae(n,t)>.1?On(n,t):n.gaze,n.probe=null,n.inspect=0,n.pathTimer=0,n.search=i,n.path=[],e!=="track"&&(n.path=Qc(n,n.mark))}function lx(n,t){const e=On(n,t)+Math.PI;let i=Yr(n);for(let s=1;s<=12;s++){const r=ip(n,e+.27,s*.25);if(!t0(n,r))break;i=r}au(n,i,"bait",4.8),n.look=e+.27,n.divert=n.search,n.cause="",n.intent="物音を確認"}function j1(n,t,e=!1){const i=n.task==="track"&&n.alert>.2,s=i?n.predicted:null;au(n,t,"check",e?5.7:5.3),n.probe=s,n.memory=Math.max(n.memory,i?11:6),n.search=Math.max(n.search,ae(n,t)/1.65+3.4),n.focus=i?1:0,n.divert=0,n.intent=e?"応援":"捜索",n.alert=Math.max(n.alert,e?.18:.1)}function rp(n){n.task="return",n.path=Qc(n,n.home),n.intent="持ち場へ",n.age=n.search=n.divert=0,n.mark=null,n.focus=0,n.contact=null,n.probe=null}function fx(n,t,e,i){if(n.intent=n.kind===2?"見張り":"巡回",n.kind===2)Ka(n,Math.PI+1.55*Math.sin((t+1.6)*.49),e*3.1);else if(n.rest>0){n.rest=Math.max(0,n.rest-e);const s=On(n.a,n.b)+(n.dir<0?Math.PI:0),r=n.kind===4?-Math.PI/2*n.dir:n.kind===3?1.62:Math.sin(n.rest*2.8)*.6;Ka(n,s+(n.rest>(n.kind===3?.14:.7)?r:0),e*3.1)}else{const s=n.dir>0?n.b:n.a;ru(n,s,n.speed,e,i)&&(n.dir*=-1,n.rest=n.wait)}n.pos=ae(n.a,n)/ae(n.a,n.b)}const ux=Math.PI/180,op=n=>(n.task==="track"||n.task==="check"?112:103)*ux;function $1(n,t,e=0){const i=n.task==="track"||n.task==="check",s=n.radius*(t?.79:1)*(i?1.12:1),r=op(n);if(e<=n.half)return s;if(e>r+1e-6)return 0;const o=t?3.65:4.65,a=(e-n.half)/(r-n.half);return o+(s-o)*(1-a*a)}function $h(n,t,e,i){const s=ae(n,t);if(Math.abs(n.floor-t.floor)>1.25||s>$1(n,!1)+.18)return;const r=On(n,t),o=Math.abs(Vi(r-n.gaze)),a=s<1.04,c=i&&!e&&s<3.45,l=a||s<=$1(n,e,o);if(!l&&!c)return;let f=l&&Ho(n,t,e)?1:0;if(l&&!f&&s>.72)for(const m of[-.155,.155]){const _={x:t.x+Math.cos(r)*m,z:t.z+Math.sin(r)*m,floor:t.floor};if(Ho(n,_,e)){f=.48;break}}if(!f)return c&&Ho(n,t)?{target:t,low:e,d:s,score:0}:void 0;const u=!a&&o>n.half,d=(a?4.4:s<2.2?3.32:s<5.5?3.32-(s-2.2)*.59:Math.max(.53,1.38-(s-5.5)*.142))*f*(u?.52:1)*(i&&!a?1.12:1)*(e&&!a?.76:1);return{target:t,low:e,d:s,score:d,edge:u,coverage:f}}function hx(n,t){let e=!1;for(const i of t)i===n||i.stun||i.divert||i.task!=="patrol"||ae(n,i)>13.6||Math.abs(n.floor-i.floor)>1||!Ho(n,i)||(j1(i,n.mark,!0),i.cause="仲間の合図",e=!0);n.signal=e?.95:0,n.relayed=!0}function dx(n,t,e,i,s,r,o){const{target:a,d:c,low:l,score:f,edge:u,coverage:h}=t;if(n.task!=="track"||n.contact!==a){const g=n.task==="check"&&n.age<1.35?n.cause:"";au(n,a,"track",4.3),n.velocity={x:0,z:0},n.contact=a,n.cause=g||(h<1?"物陰の人影":u?"視界の端の人影":"正面の人影"),n.seen=0}if(e>0&&n.seen)for(const g of["x","z"]){const p=su((a[g]-n.mark[g])/e,-3.5,3.5);n.velocity[g]+=(p-n.velocity[g])*(1-Math.exp(-e*13))}n.mark=Yr(a),n.look=On(n,a),n.seen+=e,n.divert=0,n.visibleTarget=a===s?"自分":"ナギ";const d=Math.hypot(n.velocity.x,n.velocity.z);if(n.predicted=null,d>.48){const g={...n.mark};for(let p=.25;p<=1.8;p+=.25){const M={x:n.mark.x+n.velocity.x*p/d,z:n.mark.z+n.velocity.z*p/d};if(!t0(n,M))break;Object.assign(g,M)}ae(g,n.mark)>.35&&(n.predicted=g)}n.intent=n.alert>.44?"追跡":u?"振り向く":"注視",n.pitch=Math.atan2(n.floor-a.floor+(l?.69:.04),Math.max(.7,c));const m=n.alert,_=n.memory>0&&n.seen<.6?1.28:1;n.alert=Math.min(1,m+e*f*_*(i.assist?.55:1)),i.grace>0&&(n.alert=Math.min(n.alert,.56)),m<.32&&n.alert>=.32&&i.seen++,n.alert>.43&&!n.relayed&&hx(n,r),n.seen>.17&&c>1.1?(n.pathTimer-=e,n.pathTimer<=0&&(n.pathTimer=.34,n.path=ec(n,a)?[]:Qc(n,a)),n.path.length?ou(n,e,2.18,o):!ru(n,a,n.kind===2?1.86:2.4,e,o)&&!n.walking&&Y1(n,a,e,!0)):Y1(n,a,e,!0),n.alert>=1&&(i.clue={視界の端の人影:"視界の端で人影に気づき、振り向いた。",物陰の人影:"物陰からはみ出した体の一部に気づいた。",足音:"近くの足音に反応して振り向いた。",仲間の合図:"仲間の合図で捜索に加わった。",正面の人影:"正面から姿が見えていた。"}[n.cause]||"",i.reason=n.name+"に"+(a===s?"見つかった":"ナギが見つかった"),i.mode="lost")}function px(n,t,e){const i=n.task==="bait";if(n.search=Math.max(0,n.search-t),n.divert=i?n.search:0,n.age<.24)Ka(n,n.look,5.7*t);else if(ou(n,t,i?1.39:1.88,e))if(n.inspect===0&&(n.search=Math.max(n.search,i?1.25:n.focus?3.1:2.35),n.searchYaw=n.look),n.inspect+=t,n.probe&&n.inspect>.27)n.look=On(n,n.probe),n.path=Qc(n,n.probe),n.probe=null,n.inspect=0,n.intent="進行方向を確認";else{const s=i?.76:1.36;Ka(n,n.searchYaw+Math.sin(n.inspect*2.64)*s,3.5*t)}n.age>.98&&(n.alert=Math.max(i?0:.09,n.alert-(n.focus?.135:.24)*t)),n.search||rp(n)}function mx(n,t,e,i,s,r,o){const a=e.back?[i,s]:[i];if(n.active=a.some(h=>ae(n,h)<32),n.age+=t,n.memory=Math.max(0,n.memory-t),n.signal=Math.max(0,n.signal-t),n.walking=!1,n.pace=0,n.visibleTarget="",n.stun>0){n.stun=Math.max(0,n.stun-t),n.stun||rp(n);return}let c;if(n.active&&(c=$h(n,i,e.crouch,o),e.back)){const h=$h(n,s,s.low,s.walking);h&&(!c||h.score>c.score)&&(c=h)}c?.score?dx(n,c,t,e,i,r,a):(n.pitch*=Math.exp(-t*5),n.seen=0,n.task==="track"&&j1(n,n.mark),c&&(n.task!=="check"||n.age>.7&&ae(n.mark,c.target)>1.2)&&(n.task!=="bait"||c.d<2.65)&&(j1(n,c.target),n.cause="足音",n.intent="足音を確認"),n.task==="check"||n.task==="bait"?px(n,t,a):(n.alert=Math.max(0,n.alert-t*.42),n.task==="return"?ou(n,t,1.5,a)&&(n.task="patrol",n.home=null,n.relayed=!1,n.contact=null,n.cause=""):fx(n,e.seconds,t,a)));const l=n.task==="track"||n.task==="check"&&n.age<.48,f=e.seconds+n.kind*1.91,u=l?su(Vi(n.look-n.yaw),-1,1):n.walking?.21*Math.sin(f*1.74)+.095*Math.sin(f*3.32):.21*Math.sin(f*2.1);n.head+=(u-n.head)*(1-Math.exp(-t*(l?17:7))),n.gaze=n.yaw+n.head}const ap=.936,cp=5.2,Kh=Fi/(2*cp*ap);function gx(n,t){n.head.scale.setScalar(.92),n.head.position.y=n.head.userData.rest.y-n.neck.userData.rest.y-.019;const e=n.chest.position.y,i=n.knee1.position,s=n.foot1.position,r=Math.hypot(i.y,i.z),o=Math.hypot(s.y,s.z),a=Math.atan2(-i.z,-i.y),c=Math.atan2(-s.z,-s.y),l=n.foot1.userData.rest,f=(u,h,d)=>Math.acos(Kt((u*u+h*h-d*d)/(2*u*h),-1,1));return(u,h,d,m,_,g,p,M,y)=>{const v=1-_,E=Ft(u.stride)*_,b=d.danger*(1-g),R=.02*p,A=Ft(m),w=.012+.17*_+.085*b+g*(.77-.09*_),x=.079*E-.086*p,C=.033*v+(.052-.044*_)*p,L=n.thigh1.position.x*Ft(x),I=.131*ye(u.stride)*_+.046*Ft(y)*M;n.hips.position.set(.012*_*ye(u.stride)+v*.005*Ft(m*.45),n.hips.userData.rest.y-.0025-.069*E*E-.331*g-.009*b-.007*Math.abs(p),.008+.102*g);const F=n.hips.position.z+Math.abs(C-L+Kh*E),O=l.y+Math.sqrt((r+o-.0015)**2-F**2);n.hips.position.y=Math.min(n.hips.position.y,O),n.hips.rotation.set(0,x,0),n.spine.rotation.set(.025-.58*w,-.107*E-.14*h.yaw,-R+.006*ye(m*.63)),n.chest.position.y=e+.008*d.breath+.0018*A,n.chest.rotation.set(-.022-.41*w+.004*A,-.134*E-.16*h.yaw,-.024*E),n.neck.rotation.set(.5*w-.005*A,-.26*h.yaw,R),n.head.rotation.set(.48*w+h.pitch-.014+.006*Ft(m*.79),-.44*h.yaw-.01*Ft(m),-.012*Ft(m*.45)+d.tilt);for(const[V,G]of Tn.entries()){const B=G*Ft(u.stride),j=G*ye(u.stride),tt=Math.max(0,G*I),rt=j>0?B:2/Fi*Math.asin(B),Ct=_*(.19*Kt((-rt-.24)/.76)**2+.62*g*Kt((.16-rt)/1.16)),At=ye(Ct),kt=Ft(Ct),$t=Math.max(l.y*At+.128*kt,.099*At+.159*kt,.091*At+.183*kt),z=C*G+Kh*rt*_,k=z+n.hips.position.z-G*L+.102*kt+.164*(1-At),Z=n.hips.position.y-$t-tt,K=Math.hypot(Z,k),it=Math.atan2(k,Z),bt=it+f(r,K,o)-a,Gt=it-f(o,K,r)-c;n["thigh"+G].rotation.set(bt,-x,0,"YXZ"),n["knee"+G].rotation.x=Gt-bt;const U=tt/.131;n["foot"+G].rotation.set(-Gt-Ct+U*(.25*B-.085),-G*(.076+.053*g),0);const Ut=t[V];Ut.position.set(G*l.x,.006,-z-.127*kt),Ut.scale.setScalar(1-.68*U);const gt=Kt(_+g+.65*b);n["arm"+G].rotation.set(-.076-.43*G*E-.28*gt+.91*w+.018*G*A,-G*(.062+.1*gt),G*(.016+.079*gt+.055*g)),n["elbow"+G].rotation.set(.112+.012*G*Ft(m*.57)+.79*gt+.092*U,0,-G*(.042+.166*gt)),n["hand"+G].rotation.set(.025+.028*G*A,G*(.1+.064*gt),-G*.025)}}}const Vn=([n,t])=>({x:n,z:t,floor:Qa(n,t)}),us=(n,t)=>Vn(Os(n,t)),jr=ps[3].opening,cu=us(jr.x,-45.76),lp=us(jr.x,-47.2),K1=Vn(ri(2.02,45.91)),Oe=[K1,...Nr.slice(1).map(Vn),us(3.5,-43.2),us(10.8,-43.2),us(jr.x,-43.2),cu],_x=["井戸前","城門前","門前の石段","くぐり戸","八角堂","水鉢の左","水鉢の左","石のアーチ","中庭へ","中庭へ","西回廊","西回廊","北西の角","北回廊","両開き扉","北の扉","柱廊の分岐","左階段","踊り場","階段の下","アーチ窓",...Array(9).fill("地下通路"),"牢の入口","看守の机","格子の前","四番の牢","ナギ"],Gi=[],dr=[],be={},nt={mode:"start",assist:!1};let Rs=[],Or,Tc=0;const lu=n=>({x:n.x,z:n.z,floor:n.floor,yaw:n.yaw,low:n.low});function xx(){Gi.length=0;function n(t,e,i,s,r,o,a,c,l){const f={name:t,a:e,b:i,pos:s,dir:1,speed:r,wait:o,radius:a,half:c*Math.PI/360,kind:l,yaw:On(e,i),rest:0,stride:0,walking:!1};Object.assign(f,{x:e.x+(i.x-e.x)*s,z:e.z+(i.z-e.z)*s,floor:e.floor}),sp(f),Gi.push(f)}if(n("西の巡回兵",Vn([-11.82,11.4]),Vn([-11.82,-14.8]),.2,1.3,2.1,12.6,114,0),n("中庭の遊撃兵",Vn([8.26,-14.45]),Vn([8.26,13.5]),.38,1.94,.8,15,120,1),n("北扉の番兵",Vn([5.94,-19.32]),Vn([6.94,-19.32]),0,0,0,13.2,116,2),n("柱廊の巡回兵",Vn([Vt,-25.2]),Vn([Vt,-31.75]),.76,1.05,2.4,10.2,120,3),n("看守",us(5,-43.14),us(17.98,-43.14),.8,1.03,3.1,11.8,118,4),nt.back)for(const t of Gi)t.speed&&(t.dir=-1,t.yaw+=Math.PI,t.gaze=t.yaw)}function si(n,t=3){nt.notice=n,nt.ttl=t}function Qi(n,t,e,i,s=!1){n<=nt.check||(nt.check=n,Or={id:n,at:t,next:e,label:i,low:s,back:nt.back,charge:nt.charge,bells:nt.bells,used:dr.map(r=>r.used)},n&&si("記録　"+i,2))}function fp(){const{at:n,next:t,back:e,id:i,low:s}=Or;$2({...n,level:i===4||i===5||i===6?0:i===2||i===3||i===7?5:1,yaw:On(n,t),pitch:-.062}),(i===5||i===6)&&(ln.open=!0,ln.progress=1),e&&(Ze.open=!0,Ze.progress=1),Object.assign(nt,{mode:"play",back:e,crouch:s,eye:Number(s),bells:Or.bells,charge:Or.charge,check:i,hold:!1,ttl:0,clue:"",near:null,watch:null,alert:0,grace:i?1.65:0,instant:!0}),Object.assign(be,e?lu(ot):lp,{rescuedAt:null,yaw:-ti+Math.PI,low:e&&s,stride:0,walking:!1}),Rs=[],dr.forEach((o,a)=>o.used=Or.used[a]),xx(),Tc=0}function Z1(){Object.assign(nt,{reason:"",lowGate:!1,mode:"start",check:-1,seconds:0,back:!1,charge:1,bells:0,escapes:0,retries:0,diversions:0,seen:0}),dr.splice(0,dr.length,{...Vn([-11.83,14.96]),used:!1},{...Vn([Vt,-23.42]),used:!1}),Qi(0,Oe[2],Oe[3],"城門前"),fp(),nt.mode="start"}function vx(){nt.retries++,fp(),si(Or.label+"から再開")}function Zh(){return Or.label}function Jh(){if(Ec(ot.x,ot.z,.08)&&nt.crouch){si("梁を抜けるまでは低い姿勢で",1.6);return}nt.crouch=!nt.crouch}function Qh(){nt.back&&(nt.hold=!nt.hold,si(nt.hold?"ナギがここで待つ":"ナギが合流する",1.7))}function td(){if(!nt.bells){si("小鈴を持っていない",1.7);return}const n=Gi.filter(t=>!t.stun&&!t.divert&&t.alert<.48&&ae(ot,t)<12&&Math.abs(t.floor-ot.floor)<1.15&&Ho(ot,t)).sort((t,e)=>ae(ot,t)-ae(ot,e))[0];if(!n){si("近くに誘える相手がいない",1.8);return}lx(n,ot),nt.bells--,nt.diversions++,si(n.name+"の近くで小鈴が鳴った",2)}function Mx(n,t,e){if(Q2(n,t,e))return!1;for(const i of Gi){if(i.stun||Math.abs(i.floor-e)>1)continue;const s=Math.hypot(n-i.x,t-i.z);if(s<.57&&s<ae(ot,i))return!1}if(Ec(n,t)&&!nt.crouch)return!1;if(!nt.back&&e<-3.6&&n<-22){const[i,s]=ei(n,t);if(Math.abs(i-jr.x)<1.2&&s<jr.z+.27)return!1}return!0}function yx(n,t){tx(n,t,Mx)}function up(){const n=Gi.find(t=>t.alert>.02&&ae(ot,t)<2.12&&!t.stun&&Ho(ot,t,nt.crouch));return n&&nt.charge?["escape","押し返す",n]:!nt.back&&ae(ot,cu)<1.68&&Math.abs(ei(ot.x,ot.z)[0]-jr.x)<1.35?["save","ナギを救出"]:!Ze.open&&kf(ot)&&ot.z>fe.z?["gate","北の扉を開く"]:!ln.open&&X2()&&ot.floor<-3.5?["door","牢の扉を開く"]:!gn.open&&H2(ot)?["watch","監視室を開く"]:null}function ed(){const n=up();if(n)switch(n[0]){case"gate":j8(ot)||si("扉から半歩離れる",1);break;case"door":j_()||si("扉から半歩離れる",1);break;case"watch":z_(ot)||si("扉から半歩離れる",1);break;case"escape":cx(n[2]),nt.charge=0,nt.escapes++,si("道が空いた。今のうちに移動",2.2);break;case"save":nt.back=!0,nt.charge=1,nt.hold=!1,Object.assign(be,lp,{yaw:Math.PI-ti,low:!1,rescuedAt:nt.seconds}),Rs=[{...us(jr.x,-46.4),low:!1},lu(ot)],Qi(5,cu,us(3.04,-45.76),"四番の牢",!0),si("ナギを救出。二人で井戸へ戻る",4)}}function hp(n=ot){let t=1e9,e=0,i=0;for(let o=0;o<Oe.length-1;o++){const a=Oe[o],c=Oe[o+1],l=c.x-a.x,f=c.z-a.z,u=Math.min(1,Math.max(0,((n.x-a.x)*l+(n.z-a.z)*f)/(l*l+f*f))),h=Math.hypot(n.x-a.x-u*l,n.z-a.z-u*f);h<t&&(t=h,e=o,i=o+u)}const s=nt.back?-1:1;let r=nt.back?e:e+1;for(;Oe[r+s]&&ae(n,Oe[r])<1.08;)r+=s;return n.z>-21.3&&n.x>-10.8&&n.x<14&&n.z<18.2&&(r=nt.back?11:13,n.z<-18&&(nt.back?r=12:Math.abs(n.x-Vt)<1.42&&(r=15))),{progress:i,target:Oe[r],name:_x[r],id:r}}function dp(){return nt.back?nt.check<6?"ナギと牢を出る":nt.check===6?"通路を戻り階段へ":nt.check===7?"北の扉から中庭へ":nt.check===8?"南西の大門へ":"井戸で合流":nt.check>=4?"四番の牢でナギを救出":nt.check===3?"地下通路から牢へ":nt.check===2?"柱廊の先を左へ":nt.check===1?"北回廊の扉へ":"大門から城内へ"}function bx(){const n=ot.x,t=ot.z;nt.back?(eo(ot.x,ot.z)&&ae(ot,Oe[30])<3.2&&ei(ot.x,ot.z)[0]<1.41&&ae(ot,be)<3.2&&Qi(6,us(In,se.z+1.7),Oe[29],"地下通路"),n>Pn-.27&&n<Pn+3&&Math.abs(t-pe)<1&&ae(ot,be)<3.2&&Qi(7,Oe[19],Oe[18],"帰りの階段"),n>0&&t>-22&&t<-18&&ae(ot,be)<3.2&&Qi(8,Vn([-1.22,Oe[12].z]),Oe[12],"北回廊",!0),ae(ot,Oe[11])<4.3&&ae(ot,be)<3.2&&Qi(9,Oe[10],Oe[9],"西回廊出口"),ae(ot,K1)<1.42&&ae(be,K1)<2.12&&(nt.mode="won")):(n>-13.05&&t>0&&Qi(1,Oe[10],Oe[11],"西回廊入口"),Ze.open&&t<-23&&n>0&&Qi(2,Vn([Vt-1.8,-23.24]),Vn([Vt,-23.5]),"北の扉",!0),n<Pn+.34&&ot.floor<-3.4&&Qi(3,Oe[19],Oe[20],"階段下"),ae(ot,Oe[30])<3.2&&Qi(4,Oe[30],Oe[31],"牢の入口"))}function Sx(n,t){if(!nt.back)return;const e=Rs.at(-1)??be;if((ae(e,ot)>.079||e.low!==nt.crouch)&&Rs.push({...lu(ot),low:nt.crouch}),be.walking=!1,nt.hold)return;const i=ae(ot,be);if(!(i>1.24||Rs.length>18||!t&&Tc>.6&&i>.93)){be.low=nt.crouch||Ec(be.x,be.z);return}let r=n*(i>2.8?4.4:3.36);for(;Rs.length&&r>0;){const o=Rs[0],a=ae(be,o);if(a>.001){const c=Math.min(r/a,1);be.yaw=On(be,o),be.low=o.low||Ec(be.x,be.z);for(const l of["x","z","floor"])be[l]+=(o[l]-be[l])*c;be.stride+=Math.min(r,a)*cp,be.walking=!0}if(a<=r&&Rs.shift(),r-=a,Rs.length<12&&ae(ot,be)<.87)break}}function wx(n,t){if(nt.mode==="play"){nt.seconds+=n,nt.ttl-=n,nt.grace=Math.max(0,nt.grace-n),Tc=t>0?0:Tc+n,nt.eye+=((nt.crouch?1:0)-nt.eye)*(1-Math.exp(-n*15)),Sx(n,t);for(const e of dr)!e.used&&ae(ot,e)<1.12&&(nt.bells++,e.used=!0,si("小鈴を拾った　·　近くの敵の気を引ける"));nt.watch=null,nt.alert=0;for(const e of Gi)if(mx(e,n,nt,ot,be,Gi,t>n*.42),e.alert>nt.alert&&(nt.alert=e.alert,nt.watch=e),nt.mode==="lost")break;nt.mode==="play"&&(bx(),nt.near=up(),nt.lowGate=ae(Hr,ot)<2.55)}}Z1();const Ac=15267071,Ks=(n,t)=>Math.exp(-((n/t)**2));function Ex(n){const t=[[.949,.163,.094,.122,478,118,.65],[.959,.174,.109,.135,474,124,.91],[.97,.175,.11,.135,466,125,1],[.998,.169,.108,.131,447,122,.97],[1.027,.159,.105,.122,423,115,.98],[1.062,.15,.101,.109,396,106,.95],[1.109,.136,.096,.096,361,103,.98],[1.142,.125,.093,.088,332,88,.9],[1.167,.122,.091,.088,319,86,.98],[1.193,.123,.094,.091,298,86,1],[1.247,.129,.101,.097,254,89,.99],[1.275,.134,.116,.101,233,100,.95],[1.301,.139,.129,.103,211,101,.99],[1.316,.141,.134,.105,199,103,1],[1.331,.143,.136,.106,187,104,1],[1.354,.144,.132,.105,168,107,1],[1.383,.146,.122,.103,143,111,.99],[1.412,.151,.107,.097,120,117,.99],[1.438,.156,.092,.088,102,122,.98],[1.453,.144,.088,.084,100,113,.97],[1.477,.115,.082,.076,88,80,.93],[1.495,.09,.077,.07,88,64,.8],[1.508,.047,.047,.045,82,36,.63]];n.cloth(t.map(([e,i,s,r,o,a,c])=>[e,0,(r-s)/2,i,(s+r)/2,o,375,a,876,a,c]),(e,i,s)=>e>=1.025||s?u2(e):pn("hips","thigh"+(i<0?-1:1),Kt((1.025-e)*9)*Math.abs(i)*(1-i*i)*2.1),Ac,28,.0016,(e,i,s,r,o,a)=>{const c=i*(r+a),l=Math.sqrt(1-i*i);if(s)return[c,l*(o+a+.006*Ks(e-.967,.09)*Ks(Math.abs(i)-.42,.32))];const f=.018*Ks(e-1.339,.074)*Ks(Math.abs(i)-.48,.32),u=.014*Ks(i+.49,.31)*Kt((e-1.165)*10);return[c,l*(o+a+f+u+.0035*Ks(i,.057))]}),Tx(n),n.pill(0,1.432,.076,.11,.087,.037,"chest",Ac,[.09,0,0],(e,i)=>[(862+e*582)/1254,(134+(1.428-i)*551)/1254],20);for(const e of Tn)Ax(n,e),Rx(n,e),Cx(n,e)}function Tx(n){const t=[[1.443,.105,.088,.6],[1.46,.124,.106,.8],[1.472,.127,.11,1.02],[1.486,.12,.103,.82],[1.496,.111,.099,.55],[1.502,.116,.101,.85],[1.516,.119,.103,1],[1.53,.11,.097,.93],[1.539,.097,.091,.57],[1.545,.1,.091,.84],[1.557,.102,.09,.98],[1.572,.094,.085,.87],[1.577,.085,.082,.74],[1.572,.068,.072,.55],[1.55,.04,.042,.28]],e=48;let i;for(const[s,[r,o,a,c]]of t.entries()){const l=[];for(let f=0;f<e;f++){const u=2*Fi*f/e,h=Ft(u),d=ye(u),m=Math.max(0,d),_=.035*m*m+.007*h*ye(s*.43)+.003*Ft(u*3+s*.22),g=.003*Ft(u*4+s*.42)+.0015*ye(7*u-s*.3),p=374-71*h,M=118-s*2.35-18*h*h,y=pn("chest","neck",.35*Kt((r-1.5)/.073));l.push(n.vertex(h*(o+g),r-_-.014*Kt(s/11),-.009-d*(a+g),y,new yt(14020591).multiplyScalar(c),p/1254,M/1254))}if(i)for(let f=0;f<e;f++){const u=(f+1)%e;n.quad(0,i[f],l[f],l[u],i[u])}i=l}}function Ax(n,t){const e="arm"+t,i="elbow"+t,s="hand"+t,r=[[.909,.216,-.021,.034,.037,517,201,.77],[.916,.216,-.019,.037,.04,514,201,1],[.944,.215,-.014,.036,.039,490,201,.86],[.953,.215,-.012,.037,.041,483,201,.98],[.973,.214,-.008,.037,.041,467,202,.85],[1.018,.21,.002,.039,.045,431,206,.99],[1.076,.202,.011,.04,.05,385,213,.98],[1.129,.194,.016,.042,.053,345,219,1],[1.148,.189,.019,.041,.049,328,222,.85],[1.171,.185,.021,.043,.051,311,225,.98],[1.187,.182,.018,.042,.049,299,224,.86],[1.216,.179,.014,.043,.052,276,227,.98],[1.272,.173,.009,.043,.056,230,233,1],[1.337,.165,.004,.044,.06,178,239,1],[1.371,.161,.001,.044,.063,147,242,.98],[1.401,.154,0,.045,.063,130,245,.99],[1.42,.148,0,.046,.058,121,248,.98],[1.437,.141,-.001,.04,.046,111,252,.98],[1.454,.133,0,.026,.03,105,253,.94],[1.461,.126,0,.004,.006,103,253,.86]];n.cloth(r.map(([c,l,f,u,h,d,m,_])=>{const g=372-m,p=Math.min(u*525,c>1.36?13:23);return[c,t*l,f,u,h,d,372-t*g,p,875+t*g,p,_]}),c=>c>1.357?pn(e,"chest",(c-1.357)*4.1):c>1.025?pn(i,e,(c-1.106)/.125):pn(s,i,(c-.887)/.072),Ac,16,.00185);const o=12498355,a=(c,l,f)=>[(198+(f+.035)*295)/1254,Kt(520+(.917-l)*650,520,587)/1254];n.pill(t*.216,.869,-.026,.024,.067,.044,s,o,[.14,0,-t*.03],a,14),n.pill(t*.199,.861,-.063,.014,.044,.015,s,o,[.47,0,-t*.29],a);for(let c=0;c<4;c++){const l=-.065+c*.02,f=[.069,.077,.07,.056][c],u=.831+c*.002,h=.192-c*.003;n.cloth([[u-f,h,.001],[u-f+.006,h+.003,.008],[u-f*.58,.21-c*.002,.01],[u-.008,.216,.011],[u+.021,.215,.01]].map(([d,m,_])=>[d,t*m,l+(d-u)*.1,_,_,549+c*4,202,4,703,4,.96]),()=>s,o,6,0)}}function Rx(n,t){const e="thigh"+t,i="knee"+t,s="foot"+t,r=[[.16,.11,0,.051,.058,1114,282,.84],[.174,.11,0,.053,.06,1106,282,1],[.192,.11,0,.054,.06,1092,282,.83],[.213,.11,.001,.051,.058,1075,282,.98],[.247,.109,.002,.05,.056,1050,283,.95],[.31,.106,.006,.055,.063,997,283,1],[.385,.104,.008,.058,.07,939,281,1],[.424,.102,.005,.057,.069,907,283,.98],[.48,.101,-.007,.056,.063,863,287,.88],[.508,.099,-.014,.057,.064,841,288,.96],[.551,.096,-.017,.058,.066,809,290,1],[.577,.095,-.012,.058,.068,785,291,.95],[.602,.094,-.009,.059,.069,765,293,.88],[.66,.093,-.003,.061,.079,718,295,1],[.725,.091,.001,.068,.089,665,297,.99],[.805,.088,.008,.078,.1,605,301,.97],[.873,.085,.012,.085,.105,571,304,.94],[.893,.086,.013,.086,.109,541,311,.96],[.911,.087,.018,.087,.116,525,311,.99],[.924,.087,.018,.087,.119,507,312,.95],[.953,.085,.016,.085,.117,490,313,.86],[.992,.08,.013,.08,.105,483,314,.77]];n.cloth(r.map(([o,a,c,l,f,u,h,d])=>{const m=Math.min(l*580,o<.25?30:57),_=o<.48?369:o<.875?372:375,p=o>.875?_-h:m;return[o,a*t,c,l,f,u,_-t*(_-h),p,875+t*(_-h),p,d]}),(o,a)=>o>=.873?t*a<-.999?o<.913?pn("thigh-1","thigh1",.5):"hips":pn(e,"hips",(o-.86)/.093):o>.25?pn(i,e,(o-.479)/.139):pn(s,i,(o-.099)/.087),Ac,18,.002,(o,a,c,l,f)=>{if(o<.873)return;if(o<.875)return[a*l,Math.sqrt(1-a*a)*f];const u=.5*Math.acos(-t*a),h=Ft(u),d=h**(1+.73*Kt((.925-o)/.056)),m=.009*Ks(h,.17);return[t*(2*d-1)*l,(f-m)*Math.sqrt(1-d*d)]})}function Cx(n,t){const e="foot"+t,i=n.rig[e].userData.rest.x,s=f=>pn(e,"knee"+t,(f-.099)/.087),r=3354412,o=[[.001,.181,.075,.053,.88,r],[.005,.187,.079,.058,.96,r],[.018,.188,.079,.058,.86,r],[.022,.188,.079,.058,1.15,6507831],[.026,.186,.077,.057,.94,5061421],[.029,.18,.073,.054,.87,7820088,1214],[.044,.179,.072,.054,1,12957345,1211],[.056,.174,.071,.053,1,12957345,1201],[.065,.158,.069,.052,.93,13286567,1196],[.07,.133,.069,.051,.97,13286567,1189],[.082,.109,.068,.05,1,13286567,1175],[.102,.088,.066,.049,1,13286567,1156],[.126,.07,.063,.048,.97,13286567,1139],[.144,.064,.062,.047,.98,13286567,1132],[.161,.061,.06,.047,.93,13286567,1127],[.183,.06,.06,.046,.9,12429714,1123],[.196,.053,.052,.041,.68,12429714,1123]],a=36,c=[];let l;for(const[f,u,h,d,m,_,g]of o){const p=[];for(let M=0;M<a;M++){const y=2*Fi*M/a,v=ye(y),E=Ft(y),b=(1-v)/2,R=-u+(u+h)*b,A=Kt((.125-f)/.083),w=Kt((-R-.125)/.065),x=Ks(R+.027,.04),C=.15*x+.115*b,I=d*Math.sign(E)*Math.abs(E)**(1-.42*A)*(1-A*C)-t*.005*w,F=A*(.014*w*w+.008*x*Kt(1-f*38)),O=Math.min(M,a-M),V=f>=.082&&O<3,G=f===.005&&M%2,B=new yt(_).multiplyScalar(m*(.92+.08*v)*(V?.56:G?.58:1));M===3&&f>=.082&&f<=.161&&c.push({x:I,y:f,z:R,front:u});const j=786+520*I,tt=g?1207-(1214-g)*.66:1208;p.push(n.vertex(i+I,f+F,R,s(f),B,j/1254,tt/1254))}if(l)for(let M=0;M<a;M++){const y=(M+1)%a;n.quad(f>.029?0:2,l[M],p[M],p[y],l[y])}else{n.tri(2,p[0],p[1],p[a-1]);for(let M=1;M<a/2-1;M++)n.quad(2,p[M],p[M+1],p[a-M-1],p[a-M]);n.tri(2,p[a/2-1],p[a/2],p[a/2+1])}l=p}for(const[f,u]of c.entries()){const h=c[f+1];for(const d of Tn){const m=[i+d*u.x,u.y,u.z];if(n.pill(...m,.0048,.0048,.0048,s,7362360,[],null,6),!h)continue;const _=d===1?.006:.0025,g=[i,(u.y+h.y)/2+_*.5,-(u.front+h.front)/2-_];n.cord([m,g,[i-d*h.x,h.y,h.z]],.0024,s,5848876)}}}const F0=3550760,bo=11832151;function Px(n,t){const{cloth:e,pad:i,pill:s,cord:r}=n;if(t===5)return Ex(n);const o=350,a=905,c=[12634323,11189687,10200247,13683407,14995893][t],f=[1,.985,1.02,1.03,.98][t],u=[[.822,.143,.091,-.005,557,116,.71],[.848,.177,.112,0,540,124,.93],[.917,.188,.131,.01,498,124,.87],[.952,.192,.146,.008,481,126,.83],[.967,.203,.157,.004,468,126,1],[1.007,.196,.146,0,430,122,1],[1.029,.189,.143,0,414,114,.79],[1.055,.182,.133,0,398,110,.72],[1.081,.18,.137,.002,381,112,.87],[1.14,.174,.129,.004,336,111,.97],[1.204,.181,.135,.003,284,108,.99],[1.276,.191,.145,.001,238,112,1],[1.35,.209,.154,-.003,188,115,.98],[1.406,.221,.138,-.002,148,120,1],[1.46,.24,.122,0,110,135,.96],[1.496,.221,.11,-.002,88,122,.98],[1.526,.145,.094,-.005,63,60,.93],[1.55,.104,.086,-.01,48,47,.81],[1.593,.092,.083,-.015,18,46,.84],[1.593,.058,.055,-.015,19,38,.49]];e(u.map(([d,m,_,g,p,M,y])=>[d,0,g,m*f,_,p,o,M,a,M*.98,y]),u2,c,22,.0022);const h=d=>(m,_)=>{const[g]=Ih(_,u.map(p=>[p[0],p[4]]));return[((d?a:o)+(d?1:-1)*m*(d?660:695))/1254,g/1254]};for(const d of Tn){for(const[m,_,g,p]of[[1.233,.145,.161,"chest"],[1.112,.111,.149,"spine"]])i(d*.103,m,-g+.019,.119,_,.075,p,16513268,.015,[0,d*-.135,0],h(!1)),i(d*.103,m+.022,-g-.015,.114,.038,.013,p,15262423,.005,[.03,-d*.135,0],h(!1)),i(d*.103,m+.008,-g-.027,.022,.017,.008,p,bo,.002,[0,-d*.135,0]),i(d*.103,m+.009,-g-.032,.015,.009,.004,p,F0,0);if(i(d*.166,.978,-.091,.079,.119,.075,"hips",F0,.013,[.036,-d*.55,0]),i(d*.154,.995,-.131,.066,.044,.015,"hips",5719608,.005,[.066,-d*.46,0]),s(d*.154,.99,-.143,.005,.005,.004,"hips",bo),r([[d*.179,1.398,.082],[d*.165,1.503,.036],[d*.141,1.509,-.054],[d*.114,1.424,-.127],[d*.101,1.298,-.154]],.011,"chest",3486513),t===2){i(d*.155,1.506,0,.127,.016,.084,"chest",7617589,.006,[0,0,-d*.15]);for(let m=0;m<3;m++)i(d*(.136+m*.02),1.52-m*.003,0,.01,.007,.061,"chest",bo,0)}}i(0,1.245,.155,.21,.342,.11,"chest",16249584,.028,[0,0,0],h(!0)),i(0,1.261,.214,.141,.24,.033,"chest",14540771,.014,[0,0,0],h(!0)),i(0,1.356,.234,.111,.015,.007,"chest",9717570,.003),i(0,.996,-.153,.069,.056,.018,"hips",bo,.004),i(0,.996,-.164,.055,.041,.007,"hips",F0,.003);for(const d of Tn){const m="arm"+d,_="elbow"+d,g="hand"+d,p="thigh"+d,M="knee"+d,y="foot"+d,v=x=>x>1.398?pn(m,"chest",Kt((x-1.404)*3.9)):x>1.056?pn(_,m,(x-1.089)/.112):pn(g,_,(x-.875)/.073);e([[.89,.305,-.062,.044,.047,541,24,.88],[.904,.304,-.06,.049,.051,532,26,1],[.929,.302,-.051,.05,.05,518,26,.86],[.951,.301,-.041,.049,.05,502,25,.71],[.976,.3,-.031,.053,.057,477,26,.98],[1.022,.297,-.014,.055,.062,445,27,.93],[1.081,.288,.003,.062,.069,400,29,.96],[1.12,.283,.016,.058,.066,366,30,.76],[1.153,.28,.019,.069,.066,349,29,.95],[1.179,.277,.016,.061,.066,327,29,.79],[1.218,.274,.012,.061,.065,298,30,1],[1.263,.27,.008,.067,.073,262,31,.95],[1.292,.267,.006,.072,.079,242,31,1],[1.323,.263,.004,.072,.081,223,32,.97],[1.366,.252,.002,.072,.087,189,32,.99],[1.426,.234,0,.08,.09,145,28,.98],[1.473,.219,-.002,.072,.078,113,21,1],[1.5,.209,-.001,.042,.051,96,16,.88],[1.51,.196,0,.002,.002,92,11,.8]].map(([x,C,L,I,F,O,V,G])=>{const j=(350-Ih(O,[[90,211],[150,193],[240,178],[340,165],[400,158],[540,146]])[0])*.989,tt=V*.67;return[x,d*(C-.015),L,I*.94,F,Math.max(125,O),346-d*j,tt,a+d*j,tt*.91,G]}),v,c,12,.0038),e([[1.282,.256,.006,.073,.082],[1.287,.256,.006,.074,.083],[1.32,.249,.003,.074,.084],[1.324,.248,.003,.073,.082]].map(([x,C,L,I,F],O)=>[x,d*C,L,I,F,232,t===2?386:173,20,t===2?386:173,20,O===0||O===3?.68:1]),()=>m,t===2?16766328:16770017,12,0),i(d*.303,1.377,0,.015,.076,.069,m,3486512,.006,[0,0,d*.25]),i(d*.314,1.382,0,.004,.032,.032,m,bo,0,[.785,0,d*.25]),i(d*.317,1.382,0,.004,.023,.023,m,5060903,0,[.785,0,d*.25]);const b=3288364;s(d*.283,.856,-.084,.033,.077,.052,g,b,[.32,0,0]),s(d*.268,.853,-.123,.018,.048,.02,g,b,[.72,0,d*-.21]);for(let x=0;x<4;x++){const C=.811+x*.004,L=[.033,.037,.036,.029][x],I=-.135+x*.022;s(d*.281,C,I,.014,L,.013,g,b,[.24,-.04,d*-.22]),s(d*.264,C-L-.009,I-.01,.012,.026,.012,g,b,[.25,0,-d*.78]),s(d*.305,.843+x*.004,I+.01,.013,.018,.011,g,4735810)}e([[.166,.132,.006,.065,.073,1097,251,36,.84],[.186,.132,.009,.069,.078,1085,251,35,1],[.207,.133,.009,.067,.072,1064,251,34,.78],[.237,.133,.009,.071,.078,1049,251,34,.98],[.279,.131,.007,.065,.078,1010,252,34,.97],[.349,.129,.008,.07,.088,941,254,36,1],[.411,.125,.004,.074,.083,886,258,39,.96],[.456,.121,-.009,.068,.08,836,258,40,.82],[.48,.118,-.023,.077,.081,820,258,41,.97],[.517,.115,-.029,.078,.085,796,258,43,1],[.546,.114,-.023,.079,.092,765,259,44,.98],[.571,.112,-.018,.078,.089,742,259,46,.87],[.63,.109,-.011,.087,.099,701,261,48,1],[.702,.107,-.002,.093,.11,646,264,54,.95],[.794,.101,0,.098,.119,569,274,58,.97],[.858,.095,.002,.101,.123,518,278,61,.78],[.924,.09,.006,.094,.128,484,281,57,.65],[.953,.088,.01,.064,.089,480,281,53,.6]].map(([x,C,L,I,F,O,V,G,B])=>{const j=(350-V)*.927;return[x,C*d,L,I,F,O,344-d*j,G*.74,906+d*(j+1),G*.74,B]}),x=>x>.808?pn(p,"hips",(x-.808)/.164):x>.24?pn(M,p,(x-.461)/.111):pn(y,M,(x-.11)/.08),c,14,.0036);const A=(x,C,L)=>[(344-d*111-L*80)/1254,(631-(C-.697)*642)/1254];i(d*.199,.709,0,.057,.195,.144,p,14144720,.018,[.021,0,-d*.045],A),i(d*.224,.756,-.001,.018,.063,.146,p,12566980,.009,[0,0,0],A),s(d*.236,.741,0,.004,.009,.009,p,bo),(t===3||t===1)&&i(d*.114,.509,-.103,.124,.134,.055,M,3553078,.024),e([[.02,.135,-.05,.069,.143,1232],[.054,.135,-.051,.067,.139,1217],[.08,.135,-.048,.063,.122,1197],[.119,.135,-.009,.056,.084,1156],[.18,.132,.006,.057,.067,1108],[.21,.132,.006,.049,.056,1105]].map(([x,C,L,I,F,O])=>[x,d*C,L,I,F,O,343-d*91,21,905+d*92,21]),()=>y,12237502,12,0),i(d*.135,.023,-.049,.137,.043,.286,y,1776411,.018);for(let x=0;x<3;x++)i(d*.135,.108+x*.021,-.105+x*.015,.069,.005,.012,y,F0,.002,[.12,0,x%2?.08:-.08])}}const Dx=JSON.parse("[173,155,133,246,33,7,382,398,362,263,466,249,308,415,324,78,95,191,356,389,264,127,34,162,368,264,389,139,162,34,267,0,302,37,72,0,11,302,0,11,0,72,349,451,350,120,121,231,452,350,451,232,231,121,267,302,269,37,39,72,303,269,302,73,72,39,357,343,350,128,121,114,277,350,343,47,114,121,350,452,357,121,128,232,453,357,452,233,232,128,299,333,297,69,67,104,332,297,333,103,104,67,175,152,396,175,171,152,377,396,152,148,152,171,381,384,382,154,155,157,398,382,384,173,157,155,280,347,330,50,101,118,348,330,347,119,118,101,269,303,270,39,40,73,304,270,303,74,73,40,9,336,151,9,151,107,337,151,336,108,107,151,344,278,360,115,131,48,279,360,278,49,48,131,262,431,418,32,194,211,424,418,431,204,211,194,304,408,270,74,40,184,409,270,408,185,184,40,272,310,407,42,183,80,415,407,310,191,80,183,322,270,410,92,186,40,409,410,270,185,40,186,347,449,348,118,119,229,450,348,449,230,229,119,434,432,430,214,210,212,422,430,432,202,212,210,313,314,18,83,18,84,17,18,314,17,84,18,307,375,306,77,76,146,291,306,375,61,146,76,259,387,260,29,30,160,388,260,387,161,160,30,286,414,384,56,157,190,398,384,414,173,190,157,418,424,406,194,182,204,335,406,424,106,204,182,367,416,364,138,135,192,434,364,416,214,192,135,391,423,327,165,98,203,358,327,423,129,203,98,298,301,284,68,54,71,251,284,301,21,71,54,4,275,5,4,5,45,281,5,275,51,45,5,254,373,253,24,23,144,374,253,373,145,144,23,320,321,307,90,77,91,375,307,321,146,91,77,280,425,411,50,187,205,427,411,425,207,205,187,421,313,200,201,200,83,18,200,313,18,83,200,335,321,406,106,182,91,405,406,321,181,91,182,405,321,404,181,180,91,320,404,321,90,91,180,17,314,16,17,16,84,315,16,314,85,84,16,425,266,426,205,206,36,423,426,266,203,36,206,369,396,400,140,176,171,377,400,396,148,171,176,391,269,322,165,92,39,270,322,269,40,39,92,417,465,413,193,189,245,464,413,465,244,245,189,257,258,386,27,159,28,385,386,258,158,28,159,260,388,467,30,247,161,466,467,388,246,161,247,248,456,419,3,196,236,399,419,456,174,236,196,333,298,332,104,103,68,284,332,298,54,68,103,285,8,417,55,193,8,168,417,8,168,8,193,340,261,346,111,117,31,448,346,261,228,31,117,285,417,441,55,221,193,413,441,417,189,193,221,327,460,326,98,97,240,328,326,460,99,240,97,277,355,329,47,100,126,371,329,355,142,126,100,309,392,438,79,218,166,439,438,392,219,166,218,381,382,256,154,26,155,341,256,382,112,155,26,360,279,420,131,198,49,429,420,279,209,49,198,365,364,379,136,150,135,394,379,364,169,135,150,355,277,437,126,217,47,343,437,277,114,47,217,443,444,282,223,52,224,283,282,444,53,224,52,281,275,363,51,134,45,440,363,275,220,45,134,431,262,395,211,170,32,369,395,262,140,32,170,337,299,338,108,109,69,297,338,299,67,69,109,335,273,321,106,91,43,375,321,273,146,43,91,348,450,349,119,120,230,451,349,450,231,230,120,467,359,342,247,113,130,446,342,359,226,130,113,282,283,334,52,105,53,293,334,283,63,53,105,250,458,462,20,242,238,461,462,458,241,238,242,276,353,300,46,70,124,383,300,353,156,124,70,325,292,324,96,95,62,308,324,292,78,62,95,283,276,293,53,63,46,300,293,276,70,46,63,447,264,345,227,116,34,372,345,264,143,34,116,352,345,346,123,117,116,340,346,345,111,116,117,1,19,274,1,44,19,354,274,19,125,19,44,248,281,456,3,236,51,363,456,281,134,51,236,425,426,427,205,207,206,436,427,426,216,206,207,380,381,252,153,22,154,256,252,381,26,154,22,391,393,269,165,39,167,267,269,393,37,167,39,199,428,200,199,200,208,421,200,428,201,208,200,330,329,266,101,36,100,371,266,329,142,100,36,422,432,273,202,43,212,287,273,432,57,212,43,290,250,328,60,99,20,462,328,250,242,20,99,258,286,385,28,158,56,384,385,286,157,56,158,342,446,353,113,124,226,265,353,446,35,226,124,257,386,259,27,29,159,387,259,386,160,159,29,430,422,431,210,211,202,424,431,422,204,202,211,445,342,276,225,46,113,353,276,342,124,113,46,424,422,335,204,106,202,273,335,422,43,202,106,306,292,307,76,77,62,325,307,292,96,62,77,366,447,352,137,123,227,345,352,447,116,227,123,302,268,303,72,73,38,271,303,268,41,38,73,371,358,266,142,36,129,423,266,358,203,129,36,327,294,460,98,240,64,455,460,294,235,64,240,294,331,278,64,48,102,279,278,331,49,102,48,303,271,304,73,74,41,272,304,271,42,41,74,427,436,434,207,214,216,432,434,436,212,216,214,304,272,408,74,184,42,407,408,272,183,42,184,394,430,395,169,170,210,431,395,430,211,210,170,395,369,378,170,149,140,400,378,369,176,140,149,296,334,299,66,69,105,333,299,334,104,105,69,417,168,351,193,122,168,6,351,168,6,168,122,280,411,352,50,123,187,376,352,411,147,187,123,319,320,325,89,96,90,307,325,320,77,90,96,285,295,336,55,107,65,296,336,295,66,65,107,404,320,403,180,179,90,319,403,320,89,90,179,330,348,329,101,100,119,349,329,348,120,119,100,334,293,333,105,104,63,298,333,293,68,63,104,323,454,366,93,137,234,447,366,454,227,234,137,16,315,15,16,15,85,316,15,315,86,85,15,429,279,358,209,129,49,331,358,279,102,49,129,15,316,14,15,14,86,317,14,316,87,86,14,8,285,9,8,9,55,336,9,285,107,55,9,329,349,277,100,47,120,350,277,349,121,120,47,252,253,380,22,153,23,374,380,253,145,23,153,402,403,318,178,88,179,319,318,403,89,179,88,351,6,419,122,196,6,197,419,6,197,6,196,324,318,325,95,96,88,319,325,318,89,88,96,397,367,365,172,136,138,364,365,367,135,138,136,288,435,397,58,172,215,367,397,435,138,215,172,438,439,344,218,115,219,278,344,439,48,219,115,271,311,272,41,42,81,310,272,311,80,81,42,5,281,195,5,195,51,248,195,281,3,51,195,273,287,375,43,146,57,291,375,287,61,57,146,396,428,175,171,175,208,199,175,428,199,208,175,268,312,271,38,41,82,311,271,312,81,82,41,444,445,283,224,53,225,276,283,445,46,225,53,254,339,373,24,144,110,390,373,339,163,110,144,295,282,296,65,66,52,334,296,282,105,52,66,346,448,347,117,118,228,449,347,448,229,228,118,454,356,447,234,227,127,264,447,356,34,127,227,336,296,337,107,108,66,299,337,296,69,66,108,151,337,10,151,10,108,338,10,337,109,108,10,278,439,294,48,64,219,455,294,439,235,219,64,407,415,292,183,62,191,308,292,415,78,191,62,358,371,429,129,209,142,355,429,371,126,142,209,345,372,340,116,111,143,265,340,372,35,143,111,388,390,466,161,246,163,249,466,390,7,163,246,352,346,280,123,50,117,347,280,346,118,117,50,295,442,282,65,52,222,443,282,442,223,222,52,19,94,354,19,125,94,370,354,94,141,94,125,295,285,442,65,222,55,441,442,285,221,55,222,419,197,248,196,3,197,195,248,197,195,197,3,359,263,255,130,25,33,249,255,263,7,33,25,275,274,440,45,220,44,457,440,274,237,44,220,300,383,301,70,71,156,368,301,383,139,156,71,417,351,465,193,245,122,412,465,351,188,122,245,466,263,467,246,247,33,359,467,263,130,33,247,389,251,368,162,139,21,301,368,251,71,21,139,374,386,380,145,153,159,385,380,386,158,159,153,379,394,378,150,149,169,395,378,394,170,169,149,351,419,412,122,188,196,399,412,419,174,196,188,426,322,436,206,216,92,410,436,322,186,92,216,387,373,388,160,161,144,390,388,373,163,144,161,393,326,164,167,164,97,2,164,326,2,97,164,354,370,461,125,241,141,462,461,370,242,141,241,0,267,164,0,164,37,393,164,267,167,37,164,11,12,302,11,72,12,268,302,12,38,12,72,386,374,387,159,160,145,373,387,374,144,145,160,12,13,268,12,38,13,312,268,13,82,13,38,293,300,298,63,68,70,301,298,300,71,70,68,340,265,261,111,31,35,446,261,265,226,35,31,380,385,381,153,154,158,384,381,385,157,158,154,280,330,425,50,205,101,266,425,330,36,101,205,423,391,426,203,206,165,322,426,391,92,165,206,429,355,420,209,198,126,437,420,355,217,126,198,391,327,393,165,167,98,326,393,327,97,98,167,457,438,440,237,220,218,344,440,438,115,218,220,382,362,341,155,112,133,463,341,362,243,133,112,457,461,459,237,239,241,458,459,461,238,241,239,434,430,364,214,135,210,394,364,430,169,210,135,414,463,398,190,173,243,362,398,463,133,243,173,262,428,369,32,140,208,396,369,428,171,208,140,457,274,461,237,241,44,354,461,274,125,44,241,316,403,317,86,87,179,402,317,403,178,179,87,315,404,316,85,86,180,403,316,404,179,180,86,314,405,315,84,85,181,404,315,405,180,181,85,313,406,314,83,84,182,405,314,406,181,182,84,418,406,421,194,201,182,313,421,406,83,182,201,366,401,323,137,93,177,361,323,401,132,177,93,408,407,306,184,76,183,292,306,407,62,183,76,408,306,409,184,185,76,291,409,306,61,76,185,410,409,287,186,57,185,291,287,409,61,185,57,436,410,432,216,212,186,287,432,410,57,186,212,434,416,427,214,207,192,411,427,416,187,192,207,264,368,372,34,143,139,383,372,368,156,139,143,457,459,438,237,218,239,309,438,459,79,239,218,352,376,366,123,137,147,401,366,376,177,147,137,4,1,275,4,45,1,274,275,1,44,1,45,428,262,421,208,201,32,418,421,262,194,32,201,327,358,294,98,64,129,331,294,358,102,129,64,367,435,416,138,192,215,433,416,435,213,215,192,455,439,289,235,59,219,392,289,439,166,219,59,328,462,326,99,97,242,370,326,462,141,242,97,326,370,2,97,2,141,94,2,370,94,141,2,460,455,305,240,75,235,289,305,455,59,235,75,448,339,449,228,229,110,254,449,339,24,110,229,261,446,255,31,25,226,359,255,446,130,226,25,449,254,450,229,230,24,253,450,254,23,24,230,450,253,451,230,231,23,252,451,253,22,23,231,451,252,452,231,232,22,256,452,252,26,22,232,256,341,452,26,232,112,453,452,341,233,112,232,413,464,414,189,190,244,463,414,464,243,244,190,441,413,286,221,56,189,414,286,413,190,189,56,441,286,442,221,222,56,258,442,286,28,56,222,442,258,443,222,223,28,257,443,258,27,28,223,444,443,259,224,29,223,257,259,443,27,223,29,259,260,444,29,224,30,445,444,260,225,30,224,260,467,445,30,225,247,342,445,467,113,247,225,250,309,458,20,238,79,459,458,309,239,79,238,290,305,392,60,166,75,289,392,305,59,75,166,460,305,328,240,99,75,290,328,305,60,75,99,376,433,401,147,177,213,435,401,433,215,213,177,250,290,309,20,79,60,392,309,290,166,60,79,411,416,376,187,147,192,433,376,416,213,192,147,341,463,453,112,233,243,464,453,463,244,243,233,453,464,357,233,128,244,465,357,464,245,244,128,412,343,465,188,245,114,357,465,343,128,114,245,437,343,399,217,174,114,412,399,343,188,114,174,363,440,360,134,131,220,344,360,440,115,220,131,456,420,399,236,174,198,437,399,420,217,198,174,456,363,420,236,198,134,360,420,363,131,134,198,361,401,288,132,58,177,435,288,401,215,177,58,353,265,383,124,156,35,372,383,265,143,35,156,255,249,339,25,110,7,390,339,249,163,7,110,261,255,448,31,228,25,339,448,255,110,25,228,14,317,13,14,13,87,312,13,317,82,87,13,317,402,312,87,82,178,311,312,402,81,178,82,402,318,311,178,81,88,310,311,318,80,88,81,318,324,310,88,80,95,415,310,324,191,95,80]"),Lx=[[356,389,251,284,332,297,338,10,109,67,103,54,21,162,127,234,93,132,58,172,136,150,149,176,148,152,377,400,378,379,365,397,288,361,323,454]],Ux=JSON.parse("[[[399,650,-51],[397,575,-116],[398,593,-56],[378,498,-94],[397,552,-125],[396,521,-120],[396,445,-70],[253,431,18],[395,403,-63],[395,376,-72],[393,253,-56],[399,656,-47],[400,662,-39],[400,667,-26],[400,666,-24],[400,674,-26],[400,683,-30],[400,694,-26],[401,727,-3],[397,585,-104],[375,584,-73],[165,348,109],[311,448,-1],[290,451,0],[269,451,5],[243,440,21],[328,443,0],[272,398,-16],[298,399,-15],[250,403,-10],[238,410,0],[223,456,33],[318,769,26],[245,426,24],[157,444,129],[195,443,52],[293,547,-12],[375,644,-49],[378,661,-36],[352,651,-36],[337,658,-19],[359,662,-27],[345,665,-13],[306,691,17],[378,574,-114],[375,552,-123],[206,400,-1],[335,489,-23],[329,562,-59],[328,549,-53],[232,545,12],[376,523,-113],[257,385,-42],[227,389,-26],[185,312,61],[354,401,-57],[321,405,-7],[290,671,21],[174,657,212],[344,576,-48],[362,583,-51],[318,672,18],[323,670,12],[213,374,-16],[328,571,-45],[299,388,-53],[294,368,-59],[270,264,-28],[200,341,17],[284,312,-46],[193,389,17],[179,369,61],[376,654,-45],[356,657,-33],[341,661,-18],[350,580,-45],[320,671,15],[331,673,2],[325,670,12],[354,571,-81],[348,667,-8],[362,665,-17],[380,666,-24],[374,726,-3],[377,692,-26],[378,682,-29],[379,673,-24],[381,665,-22],[349,666,-7],[345,670,-10],[342,675,-12],[340,681,-8],[313,632,-15],[154,541,232],[398,590,-73],[337,668,3],[334,671,2],[369,591,-50],[337,584,-28],[365,587,-52],[314,502,-14],[281,518,-8],[325,559,-39],[219,283,12],[234,321,-17],[248,365,-39],[324,704,8],[346,374,-69],[336,310,-61],[327,255,-50],[253,448,13],[200,472,47],[339,438,3],[217,419,18],[349,475,-33],[341,556,-82],[177,488,72],[216,488,29],[244,496,10],[285,491,0],[314,480,-5],[335,471,-13],[376,450,-61],[181,536,71],[199,418,27],[386,585,-102],[336,512,-28],[150,439,204],[351,460,-17],[324,559,-16],[233,429,27],[341,541,-75],[161,597,228],[338,430,8],[358,530,-98],[221,715,103],[220,741,144],[160,539,151],[196,683,126],[167,402,100],[311,796,41],[388,590,-71],[318,529,-18],[178,446,74],[272,437,7],[289,437,2],[328,677,6],[186,582,84],[353,829,51],[282,796,90],[252,774,114],[394,310,-65],[402,832,45],[307,435,1],[323,432,3],[334,431,7],[183,413,49],[318,416,-1],[299,410,-7],[280,410,-6],[264,414,-1],[255,419,7],[155,389,161],[261,434,13],[398,612,-49],[331,619,-28],[344,572,-58],[370,612,-48],[396,421,-57],[249,747,83],[278,772,64],[352,810,22],[195,705,180],[332,424,4],[362,485,-62],[402,815,17],[315,816,66],[166,590,154],[363,665,-16],[360,671,-18],[358,678,-21],[357,688,-18],[346,717,0],[333,667,0],[330,666,-1],[326,665,-1],[298,650,2],[215,594,41],[363,461,-46],[353,420,-10],[340,420,-2],[337,668,3],[209,649,81],[371,424,-40],[331,742,14],[396,495,-102],[376,475,-80],[396,471,-85],[348,520,-57],[401,788,2],[401,756,0],[366,753,4],[281,701,32],[307,577,-10],[304,725,24],[261,575,-1],[289,601,-5],[243,612,21],[357,784,7],[336,531,-39],[259,720,55],[288,747,44],[264,674,32],[190,621,97],[236,676,55],[176,639,150],[273,632,8],[350,498,-44],[347,567,-86],[335,570,-61],[357,553,-105],[336,406,-19],[299,396,-27],[267,394,-27],[241,398,-19],[225,406,-4],[216,436,36],[156,491,141],[236,465,23],[258,471,10],[287,469,2],[313,463,0],[333,456,-4],[347,450,-5],[152,489,225],[336,576,-49],[362,507,-77],[363,569,-104],[374,580,-94],[362,572,-92],[343,582,-41],[378,583,-99],[381,587,-72],[345,432,4],[357,439,-9],[363,445,-26],[249,423,14],[231,418,14],[414,498,-93],[537,430,22],[420,583,-72],[618,344,114],[481,447,1],[501,449,2],[522,450,8],[547,439,25],[463,442,2],[518,398,-13],[492,399,-13],[538,402,-7],[551,409,3],[567,453,36],[483,766,27],[545,425,27],[629,439,134],[594,440,57],[501,545,-10],[423,644,-48],[421,661,-35],[446,650,-34],[462,657,-18],[440,662,-26],[455,664,-11],[494,689,19],[415,574,-114],[418,552,-123],[581,399,3],[457,488,-22],[466,561,-57],[466,548,-51],[562,541,16],[416,522,-112],[530,385,-40],[560,389,-22],[598,309,65],[436,402,-56],[470,405,-5],[510,669,23],[620,650,217],[451,574,-47],[434,581,-51],[483,670,20],[479,669,14],[572,374,-12],[467,569,-44],[489,389,-51],[494,369,-57],[514,263,-25],[583,338,21],[501,311,-43],[593,388,22],[605,366,66],[423,654,-44],[443,657,-31],[459,661,-17],[446,578,-44],[482,669,17],[471,672,4],[476,669,13],[441,569,-80],[452,666,-7],[437,665,-16],[419,666,-24],[428,725,-2],[423,692,-25],[423,682,-28],[422,672,-24],[419,665,-22],[452,666,-6],[456,669,-8],[459,675,-10],[462,681,-6],[485,630,-14],[636,535,237],[464,667,5],[467,670,3],[427,590,-50],[458,583,-26],[430,586,-51],[478,500,-12],[513,516,-5],[470,557,-37],[565,281,16],[550,320,-13],[538,366,-36],[476,703,10],[443,375,-68],[451,309,-60],[459,254,-49],[538,446,17],[591,469,51],[453,438,4],[571,418,22],[442,474,-32],[453,555,-81],[614,483,77],[576,484,33],[548,493,13],[508,489,2],[478,479,-3],[456,470,-11],[416,450,-61],[611,531,76],[588,416,31],[408,584,-102],[457,511,-27],[635,435,209],[440,459,-17],[471,557,-14],[556,428,31],[453,539,-73],[632,591,233],[453,430,9],[435,529,-97],[577,710,106],[578,736,147],[631,534,157],[600,677,130],[618,398,106],[492,793,43],[407,589,-71],[476,527,-16],[611,442,80],[518,436,10],[502,436,4],[474,675,8],[608,576,89],[451,828,52],[519,793,92],[548,769,116],[484,434,3],[468,431,5],[458,431,9],[604,410,53],[473,416,1],[491,410,-5],[510,410,-4],[525,413,2],[535,418,10],[629,384,166],[529,433,16],[466,617,-26],[450,571,-57],[427,612,-47],[550,742,86],[523,768,66],[451,809,22],[601,699,184],[460,424,5],[430,485,-62],[488,813,68],[627,585,160],[438,664,-15],[440,671,-17],[443,679,-20],[445,688,-17],[455,716,0],[468,667,1],[471,665,1],[474,664,1],[501,649,4],[580,590,45],[428,461,-45],[437,420,-9],[451,420,0],[463,667,4],[587,645,85],[420,424,-40],[469,740,15],[415,475,-80],[445,519,-56],[436,753,4],[519,698,34],[488,575,-8],[496,722,25],[534,572,1],[507,598,-3],[553,608,23],[446,783,8],[458,530,-38],[540,716,57],[513,743,46],[534,670,34],[605,615,102],[562,672,57],[619,633,155],[524,629,10],[443,497,-43],[446,565,-85],[460,569,-59],[437,552,-104],[454,406,-18],[491,396,-25],[522,394,-25],[547,397,-16],[563,405,0],[573,434,40],[633,486,147],[555,463,27],[533,469,13],[505,468,4],[478,462,2],[459,455,-2],[444,449,-4],[637,484,231],[459,574,-48],[430,506,-76],[431,568,-103],[421,579,-93],[432,571,-92],[453,581,-40],[416,582,-99],[414,587,-72],[446,432,6],[434,439,-8],[429,445,-25],[541,422,17],[559,417,17]],[[1162,662,-54],[1158,587,-111],[1160,608,-54],[1140,518,-88],[1158,567,-120],[1157,539,-113],[1157,468,-63],[1017,449,24],[1156,414,-55],[1156,385,-63],[1154,269,-48],[1162,670,-51],[1162,678,-43],[1162,684,-30],[1163,684,-30],[1163,694,-31],[1163,706,-34],[1163,719,-28],[1163,740,-3],[1159,598,-99],[1143,598,-69],[933,364,117],[1071,471,2],[1051,472,4],[1031,472,10],[1008,459,27],[1088,468,3],[1037,409,-9],[1062,412,-10],[1015,413,-2],[1002,421,7],[988,474,39],[1089,769,24],[1010,443,30],[927,459,135],[962,459,60],[1060,567,-10],[1141,657,-51],[1143,677,-39],[1120,665,-38],[1105,674,-23],[1127,679,-32],[1113,682,-18],[1075,705,13],[1143,587,-109],[1139,567,-117],[969,406,12],[1100,511,-20],[1103,583,-55],[1101,571,-50],[998,564,17],[1139,541,-106],[1017,388,-29],[988,393,-11],[951,327,71],[1112,412,-47],[1084,423,-4],[1061,685,16],[958,660,212],[1119,595,-47],[1133,600,-49],[1087,688,12],[1092,687,6],[976,378,-1],[1103,593,-43],[1057,393,-41],[1052,374,-47],[1033,280,-18],[964,351,29],[1045,324,-35],[957,395,30],[944,381,71],[1141,668,-48],[1123,673,-36],[1109,678,-22],[1123,599,-42],[1090,688,9],[1098,691,-3],[1095,687,5],[1125,586,-77],[1116,684,-13],[1130,683,-21],[1145,683,-28],[1137,739,-2],[1141,717,-27],[1141,704,-32],[1143,693,-29],[1145,683,-28],[1116,685,-13],[1112,689,-15],[1108,695,-16],[1105,702,-12],[1083,648,-17],[931,551,234],[1159,604,-70],[1106,686,-3],[1102,689,-4],[1137,608,-48],[1111,606,-26],[1135,605,-49],[1078,524,-11],[1044,539,-3],[1098,582,-37],[983,298,23],[996,332,-5],[1008,369,-26],[1092,717,5],[1103,383,-59],[1096,324,-52],[1089,271,-42],[1016,467,19],[965,490,53],[1100,464,5],[982,431,26],[1113,498,-29],[1111,574,-77],[945,504,78],[979,507,34],[1006,517,14],[1046,513,4],[1076,504,-2],[1097,495,-9],[1138,472,-54],[952,552,76],[965,430,36],[1150,597,-98],[1104,535,-26],[921,455,208],[1113,484,-14],[1096,582,-15],[998,445,34],[1111,560,-70],[941,604,229],[1100,457,10],[1124,548,-92],[1004,717,99],[1005,737,142],[935,552,155],[979,687,125],[935,416,108],[1085,789,40],[1153,603,-69],[1086,551,-16],[946,461,82],[1033,457,11],[1050,459,5],[1095,695,1],[960,595,87],[1122,816,50],[1062,786,88],[1036,766,111],[1155,324,-58],[1164,820,43],[1067,458,4],[1083,457,6],[1095,458,10],[950,424,58],[1081,438,2],[1063,429,-2],[1045,427,-1],[1028,430,5],[1019,435,13],[924,405,168],[1024,453,18],[1161,627,-49],[1102,636,-27],[1118,591,-55],[1136,628,-46],[1157,440,-50],[1030,746,80],[1056,767,61],[1120,804,20],[980,705,180],[1094,449,6],[1126,506,-57],[1163,808,15],[1090,803,65],[945,600,156],[1130,684,-21],[1126,690,-23],[1123,699,-25],[1121,711,-21],[1112,730,-2],[1103,684,-6],[1099,683,-6],[1095,682,-6],[1069,665,-2],[987,609,43],[1126,483,-40],[1114,441,-7],[1102,443,1],[1106,686,-3],[987,659,80],[1132,444,-35],[1099,750,13],[1157,515,-96],[1139,496,-73],[1157,492,-79],[1115,541,-53],[1163,788,1],[1163,763,0],[1130,761,4],[1054,712,28],[1078,598,-9],[1075,734,22],[1029,593,0],[1059,619,-5],[1014,627,20],[1123,785,7],[1106,553,-37],[1036,725,52],[1062,749,41],[1038,686,28],[968,632,98],[1013,685,51],[957,645,151],[1045,648,6],[1116,520,-41],[1118,583,-82],[1109,590,-58],[1124,569,-98],[1097,421,-16],[1060,406,-20],[1029,402,-18],[1004,406,-8],[988,415,7],[982,451,43],[928,505,146],[999,484,29],[1020,491,16],[1048,491,6],[1074,487,2],[1094,481,0],[1108,475,-2],[925,502,228],[1111,596,-46],[1127,527,-72],[1130,584,-98],[1141,594,-89],[1132,587,-88],[1117,603,-39],[1144,596,-95],[1147,601,-69],[1107,458,7],[1118,464,-6],[1125,468,-21],[1014,439,20],[995,432,21],[1174,518,-88],[1300,448,18],[1175,598,-70],[1385,361,110],[1247,470,-1],[1266,471,0],[1286,470,5],[1310,457,22],[1228,467,0],[1278,408,-14],[1253,412,-14],[1301,412,-7],[1314,420,2],[1331,472,33],[1238,769,22],[1307,442,25],[1394,456,127],[1358,457,53],[1260,567,-14],[1183,657,-52],[1181,677,-40],[1204,666,-39],[1219,675,-25],[1197,680,-33],[1211,683,-20],[1249,705,10],[1174,587,-109],[1177,567,-117],[1346,404,6],[1218,511,-22],[1217,583,-57],[1218,572,-52],[1324,563,11],[1175,540,-106],[1296,386,-33],[1326,391,-16],[1363,324,64],[1201,411,-49],[1231,422,-7],[1263,685,13],[1372,659,205],[1201,595,-48],[1187,600,-49],[1238,689,9],[1234,689,3],[1338,376,-7],[1217,593,-45],[1255,392,-44],[1259,373,-51],[1277,278,-22],[1349,349,23],[1265,323,-38],[1359,393,24],[1372,378,63],[1182,668,-48],[1201,673,-37],[1216,679,-24],[1196,599,-43],[1237,689,6],[1228,692,-6],[1231,689,3],[1194,586,-78],[1208,685,-15],[1195,684,-22],[1180,683,-29],[1188,738,-3],[1186,717,-28],[1185,705,-32],[1183,693,-29],[1180,684,-28],[1209,686,-14],[1214,690,-16],[1218,696,-18],[1221,703,-14],[1239,648,-20],[1396,549,226],[1220,687,-5],[1223,690,-6],[1183,608,-49],[1210,606,-28],[1185,605,-50],[1240,523,-13],[1275,538,-7],[1222,581,-39],[1329,295,17],[1315,329,-10],[1304,367,-31],[1233,718,3],[1208,383,-60],[1213,323,-54],[1220,270,-44],[1302,465,14],[1356,488,46],[1217,464,3],[1335,430,20],[1203,497,-30],[1207,574,-79],[1378,502,71],[1341,505,28],[1314,515,9],[1273,512,0],[1242,503,-5],[1220,494,-11],[1177,472,-55],[1372,550,69],[1353,428,30],[1168,597,-98],[1215,535,-28],[1402,452,199],[1203,483,-16],[1224,582,-17],[1319,444,29],[1207,560,-72],[1387,602,222],[1216,456,8],[1192,548,-93],[1325,717,94],[1325,737,136],[1391,549,147],[1350,686,118],[1384,414,101],[1243,788,37],[1166,603,-69],[1234,551,-19],[1375,459,75],[1283,456,6],[1267,458,1],[1232,696,-2],[1366,593,80],[1206,816,48],[1267,786,85],[1294,766,107],[1250,457,1],[1234,456,3],[1223,457,8],[1369,422,51],[1235,437,-1],[1253,428,-6],[1271,426,-5],[1287,429,0],[1297,434,8],[1396,401,159],[1293,452,13],[1219,636,-29],[1201,591,-57],[1185,628,-47],[1297,745,76],[1271,767,58],[1207,804,19],[1351,704,173],[1222,448,4],[1189,506,-59],[1239,803,62],[1383,598,149],[1196,684,-22],[1200,692,-24],[1204,701,-26],[1206,711,-22],[1213,730,-3],[1223,686,-8],[1227,684,-8],[1230,683,-9],[1254,666,-5],[1338,608,37],[1189,483,-41],[1201,441,-9],[1214,442,-1],[1219,687,-5],[1339,659,74],[1182,444,-36],[1227,749,11],[1176,496,-74],[1202,540,-55],[1196,761,3],[1271,711,24],[1242,598,-12],[1251,733,19],[1293,592,-4],[1263,619,-8],[1309,626,15],[1204,785,6],[1213,553,-39],[1290,725,48],[1265,748,38],[1286,685,24],[1359,630,91],[1313,685,46],[1371,644,144],[1277,647,2],[1201,520,-42],[1199,583,-83],[1210,590,-59],[1193,569,-99],[1218,421,-18],[1254,405,-23],[1285,401,-22],[1311,404,-13],[1327,413,1],[1336,450,37],[1396,503,138],[1320,483,23],[1298,490,11],[1270,490,2],[1243,485,-1],[1223,480,-3],[1208,474,-4],[1401,499,220],[1209,596,-48],[1189,526,-73],[1187,583,-99],[1177,593,-90],[1186,587,-89],[1204,603,-40],[1173,595,-95],[1172,601,-69],[1209,458,5],[1198,463,-8],[1191,468,-23],[1303,438,15],[1322,430,15]],[[320,433,-41],[322,373,-87],[321,389,-43],[308,320,-69],[322,357,-94],[321,336,-89],[321,283,-51],[213,272,15],[321,250,-45],[321,230,-51],[320,141,-37],[320,439,-38],[320,443,-32],[320,447,-23],[320,447,-23],[320,453,-24],[320,461,-27],[320,469,-24],[320,492,-7],[321,382,-78],[306,381,-55],[150,208,85],[258,284,1],[241,286,1],[225,287,5],[206,279,18],[271,280,1],[226,244,-10],[246,246,-9],[210,248,-5],[201,253,2],[191,290,26],[258,523,14],[207,268,20],[145,281,98],[171,279,41],[243,357,-10],[301,429,-39],[303,443,-30],[283,434,-30],[270,440,-17],[288,443,-24],[276,446,-13],[247,465,10],[308,373,-86],[306,357,-92],[176,244,2],[276,314,-16],[272,366,-45],[271,357,-40],[197,356,9],[307,337,-84],[213,232,-29],[191,235,-16],[166,181,49],[288,249,-40],[264,251,-3],[235,450,13],[153,443,156],[283,376,-37],[295,381,-40],[254,451,11],[257,450,7],[182,224,-8],[272,374,-35],[245,236,-37],[241,222,-41],[230,148,-16],[175,201,16],[238,182,-30],[167,236,16],[159,222,49],[301,436,-37],[286,439,-28],[273,443,-16],[287,379,-35],[256,450,9],[263,452,-1],[259,450,6],[290,371,-62],[278,447,-9],[290,446,-16],[304,446,-22],[299,492,-6],[301,468,-23],[302,460,-26],[303,453,-22],[304,446,-21],[278,448,-9],[275,451,-11],[273,455,-12],[271,460,-9],[256,420,-14],[141,356,174],[321,386,-56],[269,449,0],[266,451,-1],[300,387,-39],[278,383,-22],[297,384,-40],[259,324,-10],[233,336,-5],[269,365,-30],[192,161,13],[201,188,-9],[207,218,-26],[261,476,3],[281,229,-49],[277,181,-42],[272,142,-33],[213,284,11],[174,301,36],[280,276,3],[186,260,15],[287,304,-24],[281,361,-62],[158,314,55],[186,313,22],[206,320,8],[237,316,0],[260,308,-3],[276,301,-8],[307,287,-44],[161,350,53],[173,259,22],[313,381,-77],[277,331,-21],[138,279,154],[289,293,-12],[268,366,-13],[198,269,22],[281,350,-56],[145,398,170],[280,271,7],[294,342,-73],[186,485,73],[185,505,103],[147,354,113],[169,461,91],[151,249,78],[253,542,25],[315,385,-55],[263,344,-14],[159,281,58],[228,276,6],[241,277,3],[261,455,2],[164,385,62],[283,565,32],[231,544,62],[209,528,80],[320,182,-45],[320,567,27],[254,274,2],[268,272,4],[276,272,7],[162,255,39],[263,260,1],[248,256,-3],[234,256,-3],[221,259,1],[214,262,7],[142,239,123],[219,275,11],[321,404,-38],[271,409,-23],[283,373,-45],[299,404,-37],[321,266,-41],[207,508,57],[228,526,42],[283,552,9],[167,479,131],[275,267,4],[297,311,-46],[320,555,6],[255,556,43],[151,392,114],[290,447,-16],[288,451,-18],[286,457,-20],[284,465,-17],[278,485,-4],[266,448,-3],[263,447,-3],[261,446,-3],[243,434,-1],[185,394,29],[297,294,-33],[290,263,-6],[280,263,0],[269,449,0],[179,436,58],[304,268,-28],[267,504,6],[322,318,-75],[307,304,-58],[321,301,-62],[286,336,-43],[320,536,-5],[320,513,-5],[293,511,-2],[230,473,20],[254,379,-9],[247,492,14],[218,378,-2],[239,397,-5],[204,407,13],[286,534,-1],[277,344,-30],[214,488,37],[235,507,28],[218,453,20],[166,415,71],[197,455,37],[156,428,110],[226,421,4],[287,321,-32],[286,368,-65],[276,372,-47],[293,358,-78],[276,251,-12],[246,242,-18],[221,240,-18],[202,243,-12],[190,250,-1],[186,274,29],[144,317,106],[200,296,19],[217,301,9],[238,300,2],[259,295,1],[275,290,-1],[285,285,-2],[139,317,170],[277,376,-38],[297,327,-57],[297,369,-78],[305,378,-71],[297,372,-70],[282,381,-32],[308,379,-75],[310,383,-55],[285,272,5],[293,278,-5],[297,283,-18],[210,265,12],[196,260,12],[335,320,-69],[425,272,20],[337,381,-55],[482,207,91],[382,284,4],[397,286,4],[413,286,9],[432,278,22],[368,280,4],[412,244,-6],[392,246,-7],[428,247,-1],[437,252,6],[445,288,31],[381,521,16],[431,268,24],[488,280,105],[464,278,46],[397,357,-7],[339,429,-39],[337,442,-29],[357,434,-28],[369,440,-15],[351,444,-23],[363,445,-11],[391,465,12],[335,373,-86],[337,357,-92],[460,242,8],[364,314,-15],[370,366,-43],[370,357,-39],[441,355,13],[336,337,-83],[425,231,-25],[447,234,-12],[467,181,55],[353,248,-38],[375,251,-1],[403,449,15],[478,440,162],[358,376,-36],[347,381,-39],[385,450,13],[382,450,9],[455,223,-4],[370,373,-33],[394,235,-34],[398,221,-39],[406,148,-13],[459,201,22],[400,182,-27],[469,234,22],[475,221,55],[338,437,-36],[354,439,-26],[367,443,-15],[355,379,-34],[384,450,11],[376,452,1],[380,450,8],[352,370,-60],[361,447,-7],[349,446,-15],[335,446,-21],[340,491,-6],[338,468,-23],[338,460,-25],[337,452,-22],[335,447,-20],[361,447,-7],[364,450,-9],[367,455,-10],[369,459,-7],[384,419,-11],[490,354,180],[370,449,2],[373,451,0],[342,387,-38],[364,383,-21],[344,384,-39],[380,323,-8],[406,335,-2],[373,365,-28],[442,161,18],[435,187,-4],[431,217,-22],[377,475,5],[359,228,-47],[362,181,-40],[366,142,-31],[425,284,16],[461,300,42],[360,277,5],[451,259,21],[354,304,-22],[361,361,-60],[477,312,61],[451,312,27],[432,319,13],[402,315,4],[380,308,-1],[363,300,-7],[335,286,-43],[473,348,59],[463,258,28],[329,381,-77],[364,331,-19],[492,278,161],[352,293,-10],[373,365,-11],[439,269,27],[361,350,-55],[486,396,176],[360,271,9],[349,342,-72],[449,483,76],[449,502,107],[486,351,120],[465,458,96],[482,247,84],[386,540,27],[328,385,-54],[378,343,-12],[476,280,64],[411,276,10],[398,276,6],[379,455,4],[471,382,68],[355,565,33],[406,542,65],[427,526,83],[384,274,5],[372,272,6],[364,272,9],[473,254,45],[376,260,3],[390,256,0],[404,256,0],[416,258,5],[424,262,11],[489,238,130],[419,274,15],[369,409,-21],[358,373,-43],[342,404,-37],[429,505,61],[409,524,45],[356,552,10],[465,476,136],[365,266,6],[345,311,-45],[383,555,45],[482,390,120],[350,446,-14],[352,451,-16],[354,457,-18],[355,465,-16],[361,484,-2],[373,448,-1],[376,446,-1],[379,446,-1],[396,433,2],[452,392,34],[344,294,-32],[350,263,-4],[360,263,2],[370,448,2],[457,433,63],[337,268,-27],[372,503,8],[335,304,-58],[356,336,-41],[347,511,-2],[408,472,23],[386,379,-6],[391,490,16],[421,377,1],[401,397,-2],[434,405,17],[353,533,0],[365,344,-28],[423,485,40],[403,505,30],[420,451,24],[468,412,76],[440,453,41],[477,425,116],[412,420,7],[354,320,-31],[356,368,-64],[365,372,-45],[350,358,-78],[364,251,-11],[393,242,-15],[417,240,-14],[436,242,-7],[447,248,4],[450,273,34],[489,315,113],[437,296,23],[421,300,13],[400,299,6],[380,295,4],[365,289,1],[354,285,-1],[492,315,176],[364,376,-37],[346,326,-56],[346,369,-77],[338,377,-70],[345,372,-69],[360,381,-31],[334,379,-75],[333,383,-55],[355,272,6],[347,278,-4],[343,283,-17],[428,265,17],[442,260,17]],[[947,392,-59],[946,332,-94],[946,355,-54],[931,284,-64],[946,315,-98],[946,296,-88],[945,253,-35],[833,257,35],[944,222,-20],[944,202,-21],[944,124,12],[948,402,-58],[948,413,-53],[948,421,-45],[948,420,-44],[948,430,-47],[949,442,-51],[949,455,-49],[949,476,-34],[946,343,-86],[931,345,-63],[770,213,126],[876,268,17],[860,271,17],[844,271,22],[825,265,36],[890,264,18],[852,226,13],[871,227,13],[835,230,18],[825,237,25],[810,278,43],[885,505,-18],[827,254,41],[763,282,121],[792,270,62],[862,334,-10],[924,388,-57],[928,413,-51],[900,398,-47],[885,410,-34],[910,416,-43],[896,420,-31],[869,446,-10],[932,332,-92],[929,316,-95],[802,229,31],[895,292,-8],[888,335,-49],[887,327,-43],[815,338,12],[930,299,-83],[840,209,2],[817,216,15],[786,180,96],[913,222,-14],[887,233,18],[856,430,-5],[776,446,142],[901,344,-43],[917,349,-47],[872,431,-6],[877,430,-11],[808,207,26],[887,344,-41],[872,210,-8],[869,197,-9],[851,135,34],[797,192,56],[861,163,12],[792,224,47],[781,219,85],[925,401,-55],[905,407,-46],[891,415,-34],[906,347,-41],[874,430,-9],[883,433,-20],[879,429,-11],[911,335,-67],[901,424,-28],[914,421,-36],[930,420,-43],[926,475,-33],[926,454,-48],[927,441,-49],[929,429,-44],[930,420,-41],[901,424,-27],[897,429,-30],[893,435,-33],[890,442,-30],[874,393,-26],[760,364,180],[946,349,-65],[890,427,-18],[887,430,-20],[922,355,-49],[895,356,-30],[920,352,-49],[878,303,-3],[853,315,0],[884,337,-34],[812,153,63],[823,173,33],[834,197,8],[884,457,-20],[907,201,-18],[900,160,-1],[894,126,16],[832,270,29],[793,291,52],[899,260,21],[809,247,40],[908,280,-13],[900,326,-65],[775,306,69],[804,300,35],[825,303,19],[856,298,10],[878,290,7],[896,281,3],[929,257,-29],[777,340,59],[796,248,48],[938,342,-85],[895,306,-17],[758,288,179],[909,272,2],[883,340,-16],[819,256,44],[899,317,-57],[764,404,166],[900,254,26],[915,306,-73],[812,473,50],[812,499,76],[762,353,120],[792,454,73],[772,248,108],[880,526,-11],[940,349,-63],[881,320,-12],[778,276,79],[846,261,24],[859,261,20],[879,437,-17],[780,375,60],[912,553,-10],[859,532,27],[837,519,49],[944,160,-5],[950,555,-15],[873,259,19],[886,257,22],[895,256,26],[784,248,66],[885,245,21],[871,241,18],[857,240,18],[844,243,22],[836,247,28],[762,247,157],[838,259,30],[947,369,-51],[889,381,-35],[901,339,-49],[922,370,-50],[945,238,-21],[833,495,30],[855,511,10],[912,536,-29],[794,477,110],[896,250,24],[918,281,-37],[950,538,-34],[883,544,5],[766,390,112],[914,421,-35],[911,428,-38],[908,438,-41],[906,450,-40],[902,468,-29],[886,425,-20],[881,423,-20],[876,421,-20],[863,410,-15],[802,378,25],[919,268,-20],[911,243,15],[902,245,21],[890,426,-19],[800,423,45],[925,242,-8],[893,486,-22],[946,281,-70],[930,271,-48],[945,267,-52],[905,306,-40],[950,518,-40],[950,495,-37],[920,494,-33],[854,455,-1],[872,355,-14],[872,473,-11],[838,356,-6],[859,374,-13],[825,387,5],[915,516,-35],[893,317,-29],[839,471,13],[862,490,-1],[840,433,3],[784,405,62],[820,439,20],[775,425,99],[847,399,-7],[907,293,-26],[906,332,-70],[893,339,-52],[914,320,-81],[899,230,11],[872,221,8],[848,219,8],[828,224,15],[815,233,25],[807,263,50],[760,317,121],[820,283,34],[836,285,23],[857,284,16],[877,279,14],[894,273,13],[905,267,13],[759,326,186],[894,345,-44],[918,293,-52],[919,331,-83],[930,341,-78],[919,335,-75],[900,352,-39],[932,342,-83],[934,347,-63],[906,254,23],[914,258,12],[919,259,-2],[831,251,33],[818,245,34],[960,284,-64],[1058,258,34],[962,345,-63],[1117,211,125],[1015,269,16],[1031,271,17],[1047,271,21],[1065,265,36],[1000,265,18],[1037,226,12],[1019,228,13],[1054,230,17],[1065,237,24],[1080,276,43],[1013,504,-18],[1063,254,40],[1125,280,121],[1098,269,62],[1030,333,-10],[971,387,-57],[968,413,-51],[995,397,-47],[1010,408,-34],[986,415,-43],[1000,419,-31],[1027,445,-11],[960,332,-92],[962,316,-96],[1088,227,31],[996,291,-8],[1004,334,-49],[1005,327,-43],[1077,336,11],[961,298,-83],[1049,208,1],[1072,215,14],[1101,178,95],[977,221,-14],[1003,234,18],[1039,427,-5],[1117,443,142],[991,343,-44],[975,348,-48],[1024,429,-7],[1019,428,-11],[1081,206,25],[1005,343,-41],[1018,209,-8],[1021,197,-10],[1036,134,33],[1090,190,56],[1027,162,11],[1097,223,48],[1107,217,85],[970,400,-55],[991,407,-46],[1005,414,-34],[987,347,-41],[1022,429,-9],[1014,431,-20],[1017,428,-12],[981,334,-67],[996,423,-28],[983,421,-36],[966,420,-43],[973,474,-33],[972,454,-48],[970,441,-49],[969,428,-44],[966,420,-41],[996,423,-27],[1000,428,-30],[1004,434,-33],[1008,441,-30],[1020,392,-27],[1131,361,179],[1006,425,-18],[1010,428,-20],[971,355,-49],[998,355,-30],[973,352,-49],[1013,302,-3],[1039,314,0],[1008,336,-34],[1075,152,62],[1065,172,32],[1055,196,8],[1013,455,-20],[983,201,-18],[988,160,-1],[993,126,16],[1059,269,28],[1097,289,51],[991,261,20],[1081,246,39],[983,280,-13],[992,325,-65],[1115,303,68],[1087,298,34],[1066,301,18],[1036,297,10],[1013,290,7],[995,281,3],[961,257,-29],[1114,337,59],[1094,247,48],[954,342,-85],[997,305,-17],[1130,286,178],[982,272,2],[1009,339,-16],[1072,256,43],[993,317,-57],[1128,401,165],[990,256,26],[977,305,-73],[1083,471,49],[1083,497,75],[1129,349,119],[1102,450,73],[1116,246,108],[1019,525,-11],[953,348,-63],[1011,319,-12],[1111,274,79],[1044,261,24],[1031,262,20],[1018,435,-18],[1113,371,59],[988,552,-10],[1040,531,27],[1061,517,48],[1017,260,19],[1004,258,21],[995,257,25],[1105,246,66],[1005,246,21],[1019,242,17],[1033,241,18],[1046,244,22],[1054,248,27],[1126,244,156],[1052,260,29],[1004,380,-35],[991,339,-49],[972,370,-50],[1063,492,29],[1042,509,10],[988,535,-29],[1101,475,109],[994,251,24],[972,281,-37],[1016,543,5],[1126,387,111],[983,420,-35],[986,428,-38],[990,438,-41],[992,449,-40],[996,466,-29],[1011,424,-21],[1015,422,-21],[1020,419,-20],[1032,408,-15],[1090,375,24],[971,267,-20],[978,243,14],[988,245,21],[1005,425,-19],[1094,420,44],[964,242,-8],[1005,484,-22],[961,271,-48],[987,305,-40],[978,493,-34],[1043,453,-2],[1021,354,-14],[1026,471,-11],[1055,354,-6],[1035,372,-13],[1069,384,4],[985,515,-35],[999,316,-29],[1057,469,12],[1036,488,-1],[1055,430,3],[1109,401,61],[1075,436,20],[1118,421,99],[1047,397,-8],[984,293,-26],[986,331,-70],[999,338,-52],[978,319,-82],[991,230,11],[1018,221,7],[1042,219,8],[1062,224,14],[1075,232,25],[1083,262,49],[1129,314,121],[1071,282,34],[1055,284,23],[1034,283,15],[1013,279,14],[997,273,13],[985,267,12],[1131,323,185],[998,344,-44],[973,293,-52],[973,331,-83],[962,341,-78],[972,335,-75],[993,351,-39],[960,341,-83],[958,347,-63],[984,255,23],[976,258,12],[972,259,-2],[1059,251,33],[1073,245,34]],[[327,1062,-42],[327,1006,-85],[327,1022,-43],[313,950,-66],[326,989,-91],[326,966,-86],[326,912,-46],[220,900,18],[325,873,-39],[325,852,-43],[324,768,-29],[327,1068,-40],[327,1074,-34],[326,1079,-25],[327,1079,-24],[326,1085,-25],[326,1093,-28],[326,1102,-25],[327,1126,-7],[327,1014,-77],[312,1014,-54],[153,841,89],[262,913,3],[246,915,3],[231,915,7],[212,907,20],[275,911,4],[234,871,-6],[253,873,-6],[217,874,-2],[208,880,5],[196,920,28],[268,1155,11],[215,896,22],[147,913,100],[176,909,43],[250,990,-9],[310,1058,-40],[312,1074,-32],[294,1065,-31],[283,1073,-20],[299,1076,-26],[289,1078,-16],[259,1099,6],[314,1005,-84],[312,989,-89],[182,869,8],[281,945,-15],[280,1000,-44],[279,991,-39],[203,988,9],[312,968,-81],[219,853,-21],[197,858,-9],[169,812,56],[292,870,-34],[270,880,0],[248,1083,9],[162,1078,151],[292,1010,-37],[303,1015,-39],[271,1085,7],[274,1084,2],[187,847,-1],[280,1008,-35],[250,857,-30],[246,842,-34],[234,776,-8],[179,830,23],[242,808,-22],[172,862,22],[163,852,54],[310,1067,-38],[297,1071,-30],[286,1075,-19],[295,1013,-34],[272,1084,4],[279,1086,-5],[276,1084,2],[298,1005,-60],[291,1080,-12],[301,1079,-18],[313,1078,-23],[308,1125,-7],[310,1101,-24],[310,1092,-27],[312,1085,-24],[313,1078,-23],[292,1081,-12],[289,1084,-13],[286,1088,-15],[284,1093,-12],[265,1053,-16],[145,989,171],[327,1019,-55],[284,1082,-4],[282,1084,-5],[307,1021,-39],[286,1018,-22],[305,1018,-39],[265,956,-9],[240,968,-4],[277,999,-30],[196,790,21],[205,814,-1],[212,839,-19],[272,1109,0],[286,849,-41],[281,807,-34],[276,770,-25],[219,913,14],[179,932,38],[283,907,6],[192,888,19],[292,935,-21],[288,994,-60],[162,945,56],[191,944,24],[211,950,9],[242,947,2],[264,939,-2],[281,932,-6],[311,915,-40],[167,982,53],[178,887,26],[319,1014,-76],[283,963,-20],[140,912,155],[293,924,-9],[276,1000,-13],[204,898,25],[288,983,-54],[152,1031,166],[283,902,10],[299,973,-71],[197,1119,68],[195,1140,98],[151,986,112],[179,1095,87],[154,880,81],[262,1174,22],[321,1018,-54],[270,976,-13],[163,912,60],[234,904,9],[246,905,5],[277,1089,-2],[171,1017,60],[292,1198,28],[241,1177,58],[219,1163,75],[325,808,-37],[328,1200,24],[258,903,4],[271,902,6],[279,902,9],[166,884,43],[268,891,3],[254,887,-1],[241,887,0],[229,889,4],[222,892,10],[144,873,126],[226,902,13],[327,1036,-39],[280,1043,-23],[292,1007,-44],[307,1036,-37],[326,892,-36],[217,1141,53],[238,1159,38],[292,1185,7],[178,1114,126],[278,897,7],[302,941,-43],[328,1187,4],[264,1190,40],[157,1025,112],[302,1079,-18],[299,1084,-19],[297,1090,-21],[295,1098,-19],[288,1119,-6],[281,1081,-7],[279,1080,-7],[276,1079,-7],[254,1067,-4],[192,1026,28],[302,924,-29],[294,891,-3],[284,892,3],[284,1082,-4],[189,1069,55],[308,894,-24],[277,1137,4],[326,947,-72],[312,933,-55],[326,930,-59],[292,968,-41],[327,1168,-6],[328,1146,-6],[302,1144,-4],[241,1106,16],[262,1013,-9],[257,1124,11],[226,1010,-2],[248,1030,-6],[213,1039,12],[295,1166,-2],[284,977,-29],[225,1120,33],[246,1140,24],[230,1086,17],[174,1047,68],[208,1088,34],[164,1062,106],[236,1054,2],[293,952,-31],[293,1002,-64],[285,1006,-46],[299,990,-76],[280,877,-9],[252,867,-13],[228,865,-13],[209,868,-6],[197,876,4],[191,903,31],[147,949,106],[206,926,21],[222,931,11],[243,930,4],[263,926,2],[279,920,1],[289,916,0],[142,949,168],[286,1011,-37],[302,957,-54],[303,1003,-76],[311,1011,-69],[303,1005,-68],[290,1016,-31],[314,1013,-73],[316,1017,-54],[288,903,7],[297,907,-3],[302,912,-15],[218,894,15],[202,888,15],[339,950,-66],[429,899,19],[341,1014,-54],[493,838,92],[389,913,4],[404,914,5],[419,914,9],[437,906,22],[376,910,4],[416,870,-5],[397,873,-5],[432,873,0],[442,879,7],[453,917,30],[387,1154,12],[435,895,24],[500,910,103],[473,906,46],[402,988,-8],[343,1058,-40],[341,1073,-32],[360,1064,-30],[371,1071,-19],[354,1075,-26],[365,1077,-15],[395,1097,7],[339,1005,-84],[341,989,-89],[466,867,10],[370,945,-14],[373,999,-43],[373,990,-38],[448,985,11],[340,967,-80],[429,853,-20],[451,857,-7],[476,810,58],[358,871,-33],[380,879,1],[407,1081,10],[489,1074,154],[361,1009,-36],[350,1014,-39],[383,1082,7],[380,1082,3],[460,846,1],[373,1007,-34],[399,857,-29],[402,843,-33],[413,775,-7],[467,827,26],[405,807,-21],[475,859,25],[483,850,56],[343,1066,-38],[357,1070,-29],[368,1074,-19],[357,1012,-34],[382,1082,5],[375,1084,-4],[379,1082,2],[355,1004,-60],[362,1079,-11],[352,1078,-18],[340,1078,-23],[347,1124,-7],[343,1101,-24],[342,1092,-26],[342,1084,-23],[340,1078,-22],[362,1079,-11],[365,1082,-12],[367,1087,-14],[370,1091,-11],[389,1051,-15],[503,985,174],[370,1081,-3],[372,1083,-4],[346,1021,-38],[367,1017,-21],[348,1018,-39],[386,954,-8],[412,966,-3],[376,998,-29],[451,788,23],[442,812,1],[435,839,-17],[383,1108,0],[364,850,-41],[367,807,-33],[372,769,-24],[430,911,16],[470,929,40],[368,907,6],[457,886,21],[359,934,-21],[364,993,-59],[488,942,58],[459,941,26],[439,948,11],[409,945,3],[387,938,-1],[370,931,-6],[340,915,-40],[484,979,56],[470,885,29],[334,1013,-76],[369,962,-19],[506,908,157],[358,923,-9],[377,998,-12],[445,896,27],[364,982,-54],[499,1028,168],[368,901,10],[353,973,-70],[457,1116,69],[458,1137,99],[499,982,115],[474,1092,89],[493,877,84],[393,1173,22],[333,1018,-54],[383,975,-12],[485,909,63],[416,903,10],[404,903,6],[378,1087,-1],[481,1014,63],[363,1198,29],[414,1176,59],[435,1160,76],[391,903,5],[380,902,7],[372,902,10],[482,882,45],[382,891,4],[395,887,1],[409,886,1],[420,888,6],[427,891,11],[502,869,129],[424,901,15],[374,1041,-23],[361,1006,-43],[347,1036,-37],[437,1139,54],[416,1157,39],[363,1184,7],[475,1110,128],[372,897,8],[350,941,-42],[391,1189,41],[495,1022,114],[352,1078,-17],[355,1083,-18],[357,1090,-21],[358,1097,-18],[367,1118,-6],[373,1079,-6],[376,1078,-6],[378,1077,-6],[400,1065,-3],[460,1023,30],[349,923,-29],[357,891,-2],[366,892,4],[370,1080,-3],[464,1066,57],[343,894,-24],[377,1135,4],[340,933,-54],[360,967,-40],[353,1144,-4],[413,1104,17],[390,1011,-8],[397,1122,11],[426,1008,-1],[405,1028,-5],[440,1036,13],[359,1165,-2],[368,976,-28],[429,1118,34],[409,1138,25],[424,1083,18],[478,1044,70],[446,1085,35],[488,1058,109],[417,1051,3],[359,951,-30],[359,1001,-63],[368,1005,-45],[354,990,-76],[370,877,-8],[397,867,-12],[421,864,-12],[440,867,-5],[452,874,6],[457,901,33],[502,946,110],[444,924,22],[428,929,12],[407,929,6],[387,925,3],[372,920,2],[361,916,0],[506,946,171],[367,1010,-37],[350,956,-54],[350,1002,-76],[342,1010,-69],[349,1005,-68],[363,1015,-31],[339,1012,-73],[338,1017,-54],[362,903,8],[354,907,-2],[350,912,-14],[431,893,17],[447,887,17]],[[952,1072,-43],[951,1010,-90],[951,1025,-46],[935,951,-69],[951,992,-96],[950,969,-90],[948,910,-48],[836,896,21],[947,871,-38],[947,848,-43],[945,755,-24],[952,1076,-41],[952,1080,-35],[952,1083,-26],[952,1084,-27],[952,1090,-29],[953,1097,-33],[952,1105,-32],[953,1128,-17],[951,1019,-81],[933,1018,-57],[771,829,98],[881,908,6],[865,910,6],[849,911,10],[828,904,23],[894,904,6],[848,868,-3],[869,868,-2],[832,872,2],[823,878,9],[813,916,31],[889,1163,3],[829,893,26],[762,907,106],[792,907,47],[868,988,-9],[933,1069,-42],[935,1079,-33],[916,1073,-32],[904,1079,-20],[921,1080,-26],[910,1083,-16],[878,1102,4],[936,1010,-89],[934,992,-94],[802,872,10],[902,942,-14],[899,1000,-46],[899,989,-40],[819,986,10],[935,970,-85],[840,857,-21],[818,862,-8],[790,800,63],[915,869,-33],[887,874,4],[864,1086,8],[771,1083,154],[910,1010,-38],[923,1016,-41],[890,1088,7],[894,1087,2],[809,851,1],[899,1006,-36],[872,858,-29],[868,844,-32],[855,763,-2],[800,823,28],[863,799,-18],[793,864,25],[781,846,60],[934,1075,-39],[919,1077,-30],[907,1080,-20],[914,1014,-36],[892,1088,4],[898,1090,-7],[896,1087,1],[917,1007,-63],[912,1084,-12],[923,1082,-18],[937,1082,-24],[931,1128,-17],[934,1104,-31],[935,1096,-32],[936,1090,-27],[937,1084,-25],[912,1085,-13],[909,1088,-16],[907,1092,-19],[905,1097,-16],[883,1055,-16],[755,988,178],[951,1023,-58],[904,1086,-5],[901,1088,-7],[927,1023,-41],[905,1016,-23],[925,1020,-42],[885,952,-8],[858,965,-4],[896,997,-30],[817,778,28],[826,808,3],[834,843,-17],[892,1112,-5],[909,848,-40],[903,797,-30],[897,756,-19],[836,910,17],[795,929,41],[902,900,9],[809,887,22],[913,932,-21],[908,995,-63],[777,942,59],[807,941,26],[828,947,11],[860,943,3],[884,935,0],[901,927,-5],[933,913,-41],[780,980,56],[795,887,30],[942,1019,-80],[904,961,-20],[754,905,164],[914,919,-8],[895,997,-13],[820,895,29],[908,983,-57],[760,1034,170],[901,894,14],[921,974,-74],[810,1125,67],[808,1149,96],[763,985,117],[789,1101,87],[771,873,88],[883,1184,13],[944,1023,-57],[889,974,-13],[778,909,64],[851,900,12],[864,899,8],[896,1093,-4],[783,1018,63],[916,1210,18],[859,1188,51],[835,1173,71],[946,798,-34],[954,1212,13],[877,897,7],[889,895,10],[898,895,13],[784,882,47],[884,883,7],[870,879,3],[856,878,4],[844,882,8],[836,886,13],[761,863,135],[842,898,17],[951,1040,-41],[899,1045,-25],[910,1008,-45],[929,1040,-40],[948,891,-36],[833,1149,49],[856,1168,32],[916,1194,-3],[788,1121,126],[895,890,11],[924,940,-44],[954,1197,-7],[885,1201,31],[767,1027,115],[923,1084,-20],[921,1088,-23],[919,1094,-26],[917,1102,-25],[910,1121,-13],[901,1085,-7],[898,1085,-7],[896,1084,-7],[871,1070,-4],[805,1027,29],[923,921,-30],[914,886,1],[902,886,7],[904,1086,-4],[800,1072,55],[930,892,-23],[898,1142,-4],[949,949,-75],[934,933,-57],[949,930,-61],[913,967,-42],[953,1176,-17],[953,1150,-17],[925,1149,-14],[859,1111,14],[881,1012,-9],[877,1129,5],[842,1010,-3],[865,1031,-7],[827,1040,12],[919,1174,-13],[904,975,-29],[841,1126,30],[864,1147,19],[845,1089,16],[785,1050,70],[821,1092,33],[774,1066,109],[851,1056,1],[914,950,-31],[912,1004,-67],[903,1006,-47],[920,993,-80],[899,874,-5],[870,865,-10],[845,864,-11],[826,868,-5],[814,876,6],[808,901,35],[760,946,112],[823,923,24],[840,927,13],[862,925,6],[883,920,5],[898,915,3],[909,910,2],[754,946,177],[904,1010,-39],[924,957,-56],[924,1007,-80],[931,1015,-73],[923,1009,-72],[909,1015,-33],[935,1017,-78],[938,1020,-57],[907,896,11],[917,902,0],[923,908,-13],[832,890,19],[818,886,19],[963,951,-69],[1057,896,23],[969,1018,-57],[1118,827,101],[1014,907,7],[1029,909,7],[1045,910,12],[1065,903,25],[1000,904,7],[1043,868,-2],[1024,868,-1],[1060,872,3],[1069,878,11],[1081,914,34],[1016,1161,4],[1063,892,28],[1131,905,110],[1102,905,50],[1029,986,-8],[971,1068,-41],[969,1078,-32],[987,1072,-31],[998,1077,-20],[982,1080,-26],[993,1081,-15],[1024,1100,4],[965,1010,-88],[967,992,-94],[1089,871,12],[994,941,-14],[1001,998,-45],[1001,988,-40],[1078,984,12],[964,969,-84],[1051,857,-19],[1074,862,-6],[1100,798,66],[979,869,-32],[1006,874,5],[1037,1084,9],[1126,1079,157],[990,1010,-38],[979,1015,-41],[1012,1087,7],[1008,1086,3],[1082,851,3],[1002,1005,-35],[1020,859,-28],[1023,844,-31],[1035,763,0],[1090,821,30],[1028,799,-17],[1098,863,28],[1109,844,63],[970,1074,-39],[984,1076,-29],[996,1079,-19],[987,1012,-35],[1010,1086,5],[1004,1088,-6],[1006,1086,2],[984,1006,-62],[990,1083,-11],[980,1081,-18],[967,1082,-24],[973,1126,-17],[970,1103,-31],[970,1096,-32],[969,1089,-27],[967,1084,-25],[991,1084,-13],[993,1086,-15],[996,1091,-18],[999,1095,-15],[1018,1054,-15],[1139,985,181],[998,1085,-5],[1001,1087,-6],[974,1022,-41],[996,1015,-23],[976,1019,-42],[1012,950,-7],[1039,963,-2],[1004,995,-30],[1073,776,30],[1064,807,5],[1057,844,-15],[1010,1110,-4],[984,848,-40],[989,797,-30],[994,756,-18],[1058,908,19],[1100,927,44],[992,901,10],[1084,886,24],[983,931,-21],[992,994,-62],[1118,939,63],[1088,938,29],[1068,945,13],[1036,941,5],[1012,933,1],[995,926,-4],[963,913,-41],[1116,977,59],[1097,885,32],[960,1018,-80],[994,960,-19],[1137,902,166],[982,919,-7],[1005,996,-12],[1073,894,31],[991,982,-56],[1136,1031,173],[993,895,14],[978,974,-74],[1092,1123,68],[1092,1146,98],[1133,982,120],[1110,1098,89],[1121,871,91],[1022,1183,14],[958,1022,-57],[1009,972,-12],[1115,907,68],[1042,899,14],[1030,898,9],[1007,1091,-3],[1115,1014,65],[991,1209,18],[1045,1187,52],[1068,1171,72],[1016,897,8],[1004,895,11],[996,895,14],[1109,881,50],[1008,883,8],[1022,879,5],[1036,879,5],[1048,881,9],[1056,886,15],[1130,860,138],[1051,898,19],[1002,1043,-24],[990,1007,-45],[973,1039,-40],[1069,1147,51],[1047,1166,33],[991,1194,-3],[1111,1118,128],[998,890,12],[973,940,-44],[1020,1200,32],[1130,1024,118],[980,1083,-19],[983,1087,-22],[985,1093,-25],[986,1100,-24],[994,1120,-13],[1001,1084,-6],[1004,1083,-6],[1006,1082,-6],[1030,1068,-3],[1093,1024,31],[973,921,-29],[980,886,1],[991,886,8],[998,1084,-4],[1099,1070,57],[965,892,-22],[1005,1140,-4],[963,933,-57],[985,966,-41],[979,1149,-13],[1043,1109,15],[1019,1010,-8],[1026,1127,6],[1056,1008,-2],[1035,1029,-6],[1072,1038,13],[987,1173,-12],[994,974,-28],[1061,1124,31],[1039,1145,19],[1056,1087,17],[1113,1047,72],[1079,1090,35],[1124,1062,111],[1048,1054,2],[983,949,-31],[988,1003,-66],[997,1005,-47],[981,992,-80],[994,874,-4],[1022,865,-9],[1047,864,-9],[1065,868,-3],[1078,875,8],[1085,900,37],[1134,943,116],[1072,921,26],[1055,925,15],[1033,924,8],[1012,919,6],[997,914,4],[986,910,3],[1139,943,180],[996,1009,-38],[974,957,-56],[977,1006,-80],[970,1015,-73],[978,1009,-71],[992,1014,-32],[966,1017,-77],[964,1021,-57],[987,896,12],[978,902,1],[973,908,-13],[1060,889,21],[1075,885,21]]]"),z0={triangles:Dx,loops:Lx,profiles:Ux},Ix=new Set([33,246,161,160,159,158,157,173,133,7,163,144,145,153,154,155,362,398,384,385,386,387,388,466,263,382,381,380,374,373,390,249]),pp=new Set([95,88,178,87,14,317,402,318,324]),mp=new Set([78,191,80,81,82,13,312,311,310,415,308,...pp]),O0=.065;function gp([,n,t],e){const i=n-1.666,s=t+.026;return[e*((ye(O0)-1)*i+Ft(O0)*s),e*((ye(O0)-1)*s-Ft(O0)*i-.001)]}function _p([n,t]){const e=1.61-t,i=Kt(e/.009)*Math.exp(-((n/(.023+.55*Math.max(0,e)))**2));return Math.max(i,Kt((e+.009)/.037))}function Nx(n,t){const[e,i,s]=n;if(s>-.06&&i>1.619)return;const r=Math.sign(e),o=Math.abs(e*1e3),a=(1.686-i)*1e3,c=(v,E,b,R)=>Math.exp(-(((o-v)/b)**2+((a-E)/R)**2)),l=c(17,-16,23,10),f=c(26,78,17,16),u=c(39,40,23,23),h=c(34,11,18,8);n[1]+=.0035*l+.0011*f,n[0]+=r*.0011*l;const d=mp.has(t),m=pp.has(t),_=d?Number(m)*Kt(1-((e*1e3+1)/21.5)**2):_p(n),[g,p]=gp(n,_),M=(d?!m:a<76)?c(0,77,14,9):0,y=c(22,78,14,12);return{smile:[r*.0036*f,f*(e>0?.007:.0062),.0016*f],cheek:[r*.0012*u,.0048*u+.0014*h+.001*l,-.0026*u],jaw:[-r*.0015*y,g+8e-4*M,p-9e-4*y]}}const Fx=[[0,1563,-80,0,1566,-64,0,1586,-37],[13,1564,-78,11,1567,-62,9,1586,-36],[23,1567,-73,18,1569,-54,16,1587,-34],[32,1572,-65,27,1575,-47,23,1588,-31],[42,1577,-53,35,1581,-41,30,1590,-26],[54,1586,-45,44,1587,-32,33,1595,-22],[63,1596,-32,55,1595,-22,38,1602,-16],[69,1611,-23,62,1606,-13,43,1610,-7],[74,1631,-16,67,1622,-1,46,1621,6],[77,1653,-9,68,1643,12,43,1640,23],[80,1669,-10,75,1668,24,37,1662,34],[82,1684,-18,78,1683,22,44,1683,36]];function zx(n,t,e){const i=1-e;return n.map((s,r)=>{const o=r===0?Math.sign(s):1,a=3*i*i*e*t[r]+3*i*e*e*t[3+r]+e*e*e*t[6+r];return s*i*i*i+o*a/1e3})}function Ox(n,t){const e=t===5,i=t===2,s=t===1||t===3,r=t===0||t===4,{pill:o,pad:a,cord:c,tri:l,quad:f,vertex:u}=n,h=z0.profiles[[2,3,0,4,5,1][t]],d=z0.loops[0],m=e||i,_=e?1159:396,g=e?441:425,p=[.976,1.02,1.03,1,1.015,1][t],M=e?317e-6:312e-6,y=z=>(h[33][z]+h[263][z])/2,v=(h[454][0]-h[234][0])/486,E=(h[152][1]-y(1))/407,b=m?(z,k)=>[z/1536,k/1024]:(z,k)=>[(y(0)+(z-_)*v)/1254,(y(1)+(k-g)*E)/1254],R=m?h:h.map(([z,k,Z])=>[_+(z-y(0))/v,g+(k-y(1))/E,(Z-y(2))/v+25]);n.paired=m,n.irises=[159,386].map((z,k)=>{const Z=R[z],K=R[k===0?145:374],[it,bt]=b((Z[0]+K[0])*.5,(Z[1]+K[1])*.5);return new Nt(it,1-bt)}),n.eyeScale=new Nt(m?1536:1254/v,m?1024:1254/E);const A="head",w=new yt([16774125,16775926,16775412,16773089,16774641,16775667][t]),x=3421240,C=1645600,L=13605714,I=R.map(([z,k,Z])=>[(_-z)*M*p,1.686+(g-k)*M,(Z-207)*M-.034]);if(e)for(const z of I){const k=Kt((Math.abs(z[0])-.031)/.026);z[0]*=1+k*.047*Kt((1.758-z[1])/.064)+.04*Kt((1.628-z[1])/.059),z[2]=-.099+(z[2]+.099)*.86}if(!e)for(const z of I){const k=Kt((1.672-z[1])/.028);z[0]*=1-.105*k,z[2]+=(.024-z[2])*.31*k}function F(z,k,Z,K=1){if(e){const it=Kt((Z-432)/125)*Kt((Math.abs(k-_)-134)/57);k+=(_-k)*.09*it}return u(...z,A,w.clone().multiplyScalar(K),...b(k,Z))}let O;for(let z=0;z<468;z++){const[k,Z]=R[z],K=Kt((Z-690)/170),it=e&&Nx(I[z],z),[bt,Gt,U]=I[z],Ut=Kt((Math.abs(k-_)-200)/42),gt=F(I[z],k,Z,(1-.29*K-.17*Ut)*(r||s?.75+.25*Kt((Z-337)/127):1));if(z||(O=gt),it&&(n.smile.push([gt,...it.smile]),n.cheek.push([gt,...it.cheek]),n.jaw.push([gt,...it.jaw])),Gt>1.661&&Gt<1.74&&Math.abs(bt)<.064&&U<-.079){const Lt=Math.exp(-(((Gt-1.705)/.012)**2+((Math.abs(bt)-.024)/.027)**2));n.brow.push([gt,-Math.sign(bt)*Lt*.0025,-.0054*Lt,-.0012*Lt])}}for(let z=0;z<z0.triangles.length;z+=3){const[k,Z,K]=z0.triangles.slice(z,z+3),it=e&&([k,Z,K].every(bt=>Ix.has(bt))||[k,Z,K].every(bt=>mp.has(bt)));l(it?3:1,O+k,O+Z,O+K)}const V=[246,161,160,159,158,157,173,398,384,385,386,387,388,466],G=[7,163,144,145,153,154,155,382,381,380,374,373,390,249];V.forEach((z,k)=>n.lids.push([O+z,O+G[k]]));let B=d.map(z=>O+z);const j=e?9:4,tt=d.indexOf(152);for(let z=1;z<=j;z++){const k=z/j,Z=d.map((K,it)=>{const[bt,Gt,U]=I[K],[Ut,gt]=R[K],Lt=Math.abs(it-tt),_t=Fx[Math.min(Lt,d.length-Lt)];if(e&&_t){const Jt=zx(I[K],_t,k),S=1-.17*Kt((Math.abs(Ut-_)-200)/42)-.29*Kt((gt-690)/170),Y=Kt((690-gt)/110),st=F(Jt,Ut+(_-Ut)*k*(.23+.28*Y),gt+k*(13+105*Y),S*(1-.55*k*k)),ut=_p(I[K])*(1-k*k);return ut&&n.jaw.push([st,0,...gp(Jt,ut)]),st}const he=Kt((Gt-1.692)*23),lt=Kt((1.625-Gt)*17),wt=[bt*(1-.16*k*k+.04*Ft(k*Fi)),Gt+.038*k*he+.028*k*lt,U+k*(.052+.028*lt-.023*he)],le=e?.025*lt:.094;return F(wt,Ut+(_-Ut)*le*k,gt-(e?216:119)*k*he+15*k*lt,.98-(e?.22+.39*lt:.31)*k)});for(let K=0;K<Z.length;K++){const it=(K+1)%Z.length;f(1,B[it],B[K],Z[K],Z[it])}B=Z}const rt=z=>Object.assign(z,{slot:1}),Ct=rt((z,k,Z)=>b(_+132*Ft(z*20+Z*15),111+29*Ft(13*k+Z*5))),At=rt((z,k)=>e?b(_-z*1820,853+(1.556-k)*410):b(_+129*Ft(z*23),859+25*ye(k*41)));if(e){let z;for(const[k,Z,K,it,bt]of[[1.461,.084,.078,-.009,.38],[1.497,.061,.062,-.008,.5],[1.524,.05,.054,-.007,.77],[1.551,.045,.051,-.006,.87],[1.578,.046,.052,-.006,.72],[1.601,.053,.056,-.006,.57],[1.636,.062,.064,-.005,.61],[1.674,.068,.069,-.003,.65]]){const Gt=[],U=k<1.54?pn("chest","neck",(k-1.48)/.06):pn("neck","head",(k-1.55)/.068);for(let Ut=0;Ut<32;Ut++){const gt=2*Fi*Ut/32,Lt=Math.exp(-(((ye(gt)-.5+(k-1.55)*6)/.25)**2)),_t=(Z+.003*Lt)*Ft(gt),he=it-(K+.003*Lt)*ye(gt),lt=1-.27*Math.max(0,ye(gt))*Kt((k-1.53)/.045);Gt.push(u(_t,k,he,U,w.clone().multiplyScalar(bt*lt),...At(_t,k)))}if(z)for(let Ut=0;Ut<32;Ut++){const gt=(Ut+1)%32;f(1,z[Ut],Gt[Ut],Gt[gt],z[gt])}z=Gt}}else o(0,1.559,-.007,.068,.118,.069,"neck",11834752,[-.14,0,0],At),o(0,1.671,.008,.074,.107,.077,A,12560793,[],At,20);for(const z of Tn){if(!e){const Z=rt((K,it)=>b(392-z*(267+(K*z-.081)*1690),491+(1.667-it)*2500));o(z*.081*p,1.666,-.018,.015,.034,.021,A,13677209,[.24,0,z*.07],Z);continue}let k;for(const[Z,K,it]of[[.76,.061,.53],[1,.079,.77],[.9,.087,1.02],[.79,.086,.87],[.69,.082,.57],[.5,.085,.94],[.29,.081,.56],[0,.079,.34]]){const bt=[];for(let Gt=0;Gt<=28;Gt++){const U=Fi*Gt/14,Ut=Z*ye(U),gt=Z*Ft(U),Lt=Kt((-ye(U)-.48)/.45)*Kt((K-.061)/.016),_t=Math.exp(-(((Ut+.14)/.18)**2+((gt+.58)/.25)**2)),he=Math.exp(-(((Ut-.29)/.12)**2+((gt+.28)/.39)**2)),lt=K+.004*Ut+.009*gt+.005*_t+.002*he,wt=.074+.009*Ft(Fi*Z)+.004*gt,le=[z*(lt+(wt-lt)*Lt),1.664+.03*Ut-.002*(1-Z),-.012+.007*Ut+.016*gt*(1+.22*Ut)-.004*(1-Z)],Jt=it+Lt*Z*(.85-it)+.29*_t+.26*he;bt.push(u(...le,A,w.clone().multiplyScalar(Jt*.86),...b(_-z*(162+21*gt),619-50*Ut))),k&&Gt&&f(1,k[Gt-1],k[Gt],bt[Gt],bt[Gt-1])}k=bt}}let kt;const $t=e?56:32;for(let z=0;z<=12;z++){const k=[];for(let Z=0;Z<=$t;Z++){const K=2*Fi*Z/$t,it=Math.max(0,ye(K)),bt=Math.max(0,-ye(K)),Gt=e?-.038*it+.008*Ft(17*K+1)+.006*ye(27*K)+.095*Ft(K)**8:0,U=(.012+z/12)*(1.61-.676*it**2+.55*bt+.025*Ft(K*8)+Gt),Ut=.031*ye(K*8+z*.1)+.009*Ft(K*17-z*.55),gt=(1+(e?.28:1)*Ut)*Ft(U),_t=(.09-(e?.013*Kt((U-1.08)*2)*Ft(K)**8:0))*gt**.81*Ft(K),he=1.686+.127*ye(U),lt=-.012-.108*gt**.91*ye(K);k.push(F([_t,he,lt],_+Ft(K)*(e?-192*Ft(U):m?143:74),e?54+7.6*z+33*Ft(K)**2:m?71+z*7+Ft(K*4)*11:99+z*4+11*Ft(K*4),m?.73:t===4?.32:.21)),Z&&kt&&f(1,kt[Z-1],k[Z-1],k[Z],kt[Z])}kt=k}if(e){o(0,1.655,.096,.055,.055,.054,A,15325898,[-.2,0,0],Ct,20);for(const z of Tn){for(let k=0;k<10;k++){const Z=k*.002;c([[z*(.061-Z),1.768,-.051],[z*.081,1.728-Z,-.04+Z*.52],[z*(.079+Z*.08),1.705-Z*1.32,.011],[z*.052,1.683-Z,.066],[z*.01,1.657,.1]],45e-5,A,k%2?2170398:1578777)}for(let k=0;k<4;k++){const Z=.072+.001*k,K=1.667-k*.005+.006*Ft(2*k+z);c([[z*.052,1.755,-.07],[z*Z,1.693,-.055+.0015*k],[z*(Z+.003),K+.021,-.045+.004*Ft(k+z)],[z*(Z-.007+.004*ye(k)),K,-.033+.005*ye(k+z)]],33e-5+12e-5*(k%2),A,k%2?4799027:2826785)}}}else{const z=i?5516075:s?3423033:3422270;if(r){const K=t===4?7696749:2170398;for(const it of Tn)o(it*.078,1.705,.006,.017,.036,.048,A,K,[.11,0,0],null,16)}if(s){o(0,1.758,-.008,.111,.092,.138,A,10000266,[-.068,0,0],(it,bt,Gt)=>[(60*Math.sin(it*9)+350)/1254,(60*Math.sin(Gt*7)+152+250*(bt-1.75))/1254],24);for(const it of Tn){c([[it*.056,1.733,-.131],[it*.053,1.795,-.115],[it*.039,1.842,-.061],[it*.04,1.844,.003],[it*.046,1.826,.066],[it*.065,1.749,.106]],.0022,A,2763046),a(it*.103,1.75,.003,.02,.036,.126,A,2105632,.008,[.05,0,0]);for(let bt=-1;bt<=1;bt++)a(it*.114,1.751,bt*.032,.005,.019,.021,A,4605250,.002);o(it*.077,1.753,-.105,.0051,.0051,.0051,A,8812128)}o(0,1.729,-.011,.116,.016,.145,A,2369571,[-.062,0,0],null,22);for(const it of Tn)o(it*.094,1.703,-.002,.014,.048,.068,A,z),a(it*.105,1.716,-.024,.012,.023,.084,A,1514013),c([[it*.088,1.716,-.058],[it*.078,1.631,-.038],[it*.042,1.561,-.055],[0,1.553,-.07]],.0065,A,2565919)}else i?(o(.015,1.781,-.016,.121,.062,.125,A,z,[.02,0,-.145],null,22),o(0,1.736,-.017,.099,.016,.124,A,C,[.04,0,.01],null,20)):(o(0,1.766,-.011,.097,.069,.117,A,z,[.11,0,0],null,24),o(0,1.736,-.023,.098,.024,.117,A,2237222,[.021,0,0],null,20),o(0,1.728,-.119,.089,.007,.071,A,C,[-.094,0,0],null,22),c([[-.086,1.725,-.133],[-.062,1.723,-.167],[0,1.72,-.186],[.062,1.723,-.167],[.086,1.725,-.133]],.0019,A,7953464));const k=s?1.766:1.767,Z=s?-.147:i?-.141:-.128;a(0,k,Z,.029,.029,.004,A,C,.002,[0,0,.785]),a(0,k,Z-.003,.019,.019,.004,A,L,.001,[0,0,.785]),a(0,k,Z-.006,.009,.009,.003,A,C,.001,[0,0,.785]);for(const K of Tn)K===1&&!s||(o(K*.097,1.666,-.014,.019,.037,.033,A,C),o(K*.11,1.67,-.015,.009,.027,.024,A,x),c([[K*.1,1.7,-.025],[K*.108,1.707,-.059],[K*.095,1.736,-.06]],.004,A,x));c([[-.103,1.66,-.034],[-.095,1.633,-.081],[-.077,1.614,-.117],[-.042,1.61,-.131]],.0029,A,C),o(-.039,1.61,-.131,.012,.007,.007,A,3749944);{let Ut=function(lt,wt,le=0){const Jt=Ft(lt),D=ye(lt),S=Math.max(D,0),Y=S**7,st=1.523+wt*(.123+U)+(.018*Y+.01*Jt*Jt-.004*Ft(6*lt+t))*wt+.003*Ft(3*lt+t+wt*2)+.005*Jt*(1-wt),ut=(1-wt)**2,Wt=(.0032*(Ft(25*wt+6*Jt+3*S+t)+.42*ye(46*wt-5*Jt+t))+.003*Ft(11*lt+3*wt+t))*Gt*(1-.72*wt),xt=-.017-D*(.104+.016*wt-.041*ut+.004*Ft(lt*11+t+wt*4)+Wt+le)-.011*Y*wt;return[Jt*(.085*p+.004*wt-.013*ut+.0038*Ft(wt*14+t+Jt*3)+Wt+le),st,xt]};const K=[4409676,4673093,3815485,3488578,5524546],it=[6710110,6908247,6836292,5594723,8745050],bt=new yt(K[t]),Gt=[.91,1.18,.74,1.08,1.36][t],U=[.007,.005,.009,.004,.006][t];let gt;const Lt=42,_t=24;for(let lt=0;lt<=_t;lt++){const wt=lt/_t,le=[];for(let Jt=0;Jt<=Lt;Jt++){const D=3.53*(Jt/Lt-.5),S=bt.clone().multiplyScalar((.54+.31*wt)*(.94+.25*Ft(25*wt+6*Ft(D)+3*ye(D)+t)+.08*ye(13*D+t+4*wt)));le.push(u(...Ut(D,wt),A,S)),lt&&Jt&&f(2,gt[Jt-1],le[Jt-1],le[Jt],gt[Jt])}gt=le}const he=lt=>Array.from({length:31},(wt,le)=>Ut((le/30-.5)*3.53,lt,.001));c(he(1),.00195,A,it[t]),c(he(.951),84e-5,A,2631720);for(let lt=0;lt<=32;lt++){const wt=(lt-16)*.044,le=Ut(wt,.969,.0016);a(...le,.00195,56e-5,84e-5,A,t===2?11965308:9077366,0,[0,-wt,.09*Ft(5*wt)])}for(const lt of Tn){const wt=Array.from({length:12},(le,Jt)=>Ut(lt*(.69+.5*Jt/11),Jt/11,.0018));c(wt,.00145,A,it[t]),c([[lt*.084,1.65,-.059],[lt*.095,1.66,-.026],[lt*.095,1.69,.012],[lt*.074,1.666,.058]],.0041,A,2368808),c([[lt*.091,1.579,-.054],[lt*.094,1.592,.005],[lt*.065,1.613,.05]],.0038,A,2171428)}if(i||t===0){const lt=Array.from({length:11},(wt,le)=>Ut(0,le*.1,.0018));c(lt,.00145,A,it[t])}}}}const{smoothstep:Vr,damp:k0}=An,Ii=(n,t,e,i,s)=>Vr(n,t,e)*(1-Vr(n,i,s));function kx(n,t){const e=n.rescuedAt==null?1/0:t.seconds-n.rescuedAt,i=t.seconds,s=Math.max(t.watch?.visibleTarget?.78:0,Vr(t.alert,.09,.52)),r=1-s,o=Ii(e,0,.16,.34,.67),a=Ii(e,.22,.58,.69,1.19),c=Ii(e,1.54,1.9,2.04,2.52),l=Ii(e,.42,1.06,2.18,4.38),f=Ii(e,.58,1.22,2.42,4.08),u=Ii(e,.62,1.02,1.08,1.68),h=n.walking?.18:.46+.06*Math.sin(i*1.45),d=t.back?.035+(h-.035)*Vr(e,.42,1.32):.035,m=(i+.47*Math.sin(i*.48))%4.28,_=e<3.5?Math.max(Ii(e,.29,.382,.43,.6),Ii(e,2.63,2.7,2.73,2.86)):Ii(m,.57,.65,.68,.813);return{smile:(d+(1-d)*l)*r,cheek:(d*.75+(1-d*.75)*f)*r,brow:(t.back?.16*(1-Vr(e,0,.22)):.16)+.56*s-r*(.34*o+.11*l),jaw:r*(.25*o+.85*a+.31*c)+.23*s,blink:_,nod:r*(.119*u-.039*o),tilt:r*.066*f,breath:r*(.62*o-.84*a+.32*c),glanceDown:r*Ii(e,.26,.48,.62,.89),danger:s}}function Bx(n,t,e){let i=0,s=0;return(r,o,{bodyYaw:a,d:c,bend:l,walking:f,dt:u,fresh:h})=>{const d=n.seconds,m=Vi(On(r,t)-a),_=r.floor+1.553-.418*l,g=Math.atan2(t.floor+1.64-n.eye*.69-_,Math.max(c-.1,.5)),p=(1-Vr(Math.abs(m),1.18,2.4))*(1-Vr(c,1.9,4.8)),M=(d+.35*Math.sin(d*.67))%5.64,v=.24*(Ii(M,.1,.22,.73,.92)*(1-o.cheek)*(1-o.danger))*Math.sin(d*.65)+.025*Math.sin(d*4.19),E=n.watch,b=E&&o.danger>0?Kt(Vi(On(r,E)-a),-.98,.98)*o.danger:0,R=p*(1-o.danger)*(1-.54*f),A=Kt(m,-1.06,1.06)*R+v+b,w=Kt(A*.81-.052*f*Math.sin(r.stride),-.85,.85),x=Kt(g,-.45,.39)*p-.055*f-.08*(1-p),C=x*.83-o.nod;i=h?w:k0(i,w,6.8,u),s=h?C:k0(s,C,9,u);const L=10.6*Math.sin(Kt(A-i,-.49,.49)),I=Kt(10.6*(x-s)-1.65*o.glanceDown,-2.5,2.5);return e.set(h?L:k0(e.x,L,33,u),h?I:k0(e.y,I,27,u),.36*R/Math.max(c,.56),o.blink),{yaw:i,pitch:s}}}function Hx(n,t,e){const i=new lr({map:t,side:Rn});return i.customProgramCacheKey=()=>"nagi-eyes",i.onBeforeCompile=s=>{s.uniforms.look={value:n.glance},s.uniforms.lantern=e,s.vertexShader=`varying vec3 eyePoint;
`+s.vertexShader.replace("#include <morphtarget_vertex>",`#include <morphtarget_vertex>
       float side = sign(position.x);
       vec2 center = vec2(side * 34.1 + 0.55,1686.5);
       eyePoint = vec3(transformed.xy * 1000. - center,side);
       if(position.y < 1.65) {
         eyePoint = vec3(position.x*1000.+1., (position.y-transformed.y)*1000.,morphTargetInfluences[4]);
       }`),s.fragmentShader=`varying vec3 eyePoint;
      uniform vec4 look;
      uniform float lantern;
      `+s.fragmentShader.replace("#include <map_fragment>",`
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
        }`)},i}let Pa;async function Vx(){Pa=await Promise.all(["guard","nagi","portraits","patrol"].map(n=>ja(n+".webp")));for(const n of Pa)n.anisotropy=4}function Xl(n,t,e,i){const s=new mc({map:n,vertexColors:!0,roughness:e,side:Rn}),r=i?.smile.length>0;return s.customProgramCacheKey=()=>r?"cast-nagi":i?"cast-face-3":"cast-cloth-3",s.onBeforeCompile=o=>{if(i&&!r&&(o.uniforms.eyes={value:i.irises},o.uniforms.eyeScale={value:i.eyeScale},o.uniforms.glance={value:i.glance},o.fragmentShader=`uniform vec2 eyes[2], eyeScale, glance;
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
      `)),o.uniforms.lantern=t,r){const a=`varying vec3 vSideSkin;
`;o.vertexShader=a+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
         float sideMix = smoothstep(.046,.066,abs(position.x))
                       * smoothstep(-.083,-.048,position.z)
                       * (1.-smoothstep(-.023,.009,position.z))
                       * smoothstep(1.594,1.63,position.y)
                       * (1.-smoothstep(1.66,1.687,position.y))
                       * step(.22,uv.y) * step(uv.y,.66);
         vec2 patchUv = vec2(1159.-sign(position.x)*(147.+1450.*(position.z+.041)),
                             434.+1650.*(position.y-1.645)) / vec2(1536.,1024.);
         vSideSkin = vec3(patchUv,sideMix);`),o.fragmentShader=a+o.fragmentShader.replace("#include <map_fragment>",`
         vec3 albedo=texture2D(map,vMapUv,-.18).rgb;
         float cheek=smoothstep(.025,.88,vSideSkin.z);
         float patchUse=step(.001,vSideSkin.z);
         vec3 detail=texture2D(map,mix(vMapUv,vSideSkin.xy,patchUse),1.3-1.3*patchUse).rgb;
         vec2 texel=vec2(1536.,1024.)*vec2(vMapUv.x,1.-vMapUv.y);
         float skin=smoothstep(183.,270.,texel.y);
         float closeUp=1.-smoothstep(1.1,2.2,length(vViewPosition));
         albedo+=clamp((albedo-detail)*.34,vec3(-.025),vec3(.025))*skin*closeUp*(1.-patchUse);
         albedo=mix(albedo,detail,.95*cheek);
         diffuseColor.rgb*=max(vec3(0.),albedo)*mix(vec3(1.),vec3(.86,.87,.91),skin);
      `),o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`vec3 bounce=mix(vec3(.42,.54,.72),vec3(1.16,1.09,1.06),lantern);
         outgoingLight=mix(outgoingLight,diffuseColor.rgb*bounce,.46);
         #include <opaque_fragment>`)}o.fragmentShader=`uniform float lantern;
`+o.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
   vec3 N=inverseTransformDirection(normal,viewMatrix);
   float key=pow(max(0.,dot(N,normalize(vec3(-.52,.63,-.54)))),1.2);
   float fill=max(0.,dot(N,normalize(vec3(.6,.55,.6))));
   float edge=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
   vec3 fire=vec3(1.,.63,.32)*(.34+1.68*key+.92*fill+.48*edge);
   vec3 dusk=vec3(.26,.3,.35)+edge*vec3(.17,.34,.63);
   totalEmissiveRadiance+=diffuseColor.rgb*mix(dusk,fire,lantern);
 `)},s}function Gx(n,t){const e=n===5,i=new Xn,s=G8(e);Px(s,n),Ox(s,n),e||W8(s,n),s.glance=e?new Le:new Nt;const r=e?Bx(nt,ot,s.glance):null,o=s.rig,a={value:0},c=[Xl(Pa[e?1:0],a,.83),Xl(Pa[s.paired?2:3],a,.64,s),Xl(null,a,.58)];e&&c.push(Hx(s,Pa[2],a));const l=s.mesh(c);l.castShadow=!1,i.add(l,t(1.25,1.08));const f=Tn.map(()=>t(.33,.57)),u=e?gx(o,f):null;i.add(...f),i.traverse(b=>b.layers.set(1)),i.scale.setScalar([.993,.965,1.028,1,.98,ap][n]),i.visible=!1,yn.add(i);let h=0,d=0,m=0,_=0,g=0,p=0,M=0,y=0,v=0;const E=An.damp;return(b,R)=>{const A=ae(ot,b),w=!i.visible||!R||i.userData.actor!==b||nt.seconds<R*1.5;if(i.visible=A<(e?22:29)&&Math.abs(b.floor-ot.floor)<4.55&&(!e||A>.42),!i.visible)return;i.userData.actor=b,w&&(g=b.yaw,h=+!!b.walking,d=+!!b.low,m=0,_=p=v=y=M=0);const x=b.floor<-2?1:Kt((-b.z-19)*.3);a.value=(e?.21:.12)+(e?.79:.88)*x;const C=nt.seconds,L=C*2.78+n,I=Ft(L),F=l.morphTargetInfluences,O=g,V=e?kx(b,nt):null;if(e){const{brow:Z,smile:K,cheek:it,jaw:bt,blink:Gt}=V;F[1]=w?Z:E(F[1],Z,12,R),F[2]=w?K:E(F[2],K,K<F[2]?11:7,R),F[3]=w?it:E(F[3],it,8,R),F[4]=w?bt:E(F[4],bt,15,R);const U=.27*V.glanceDown+.07*(1-V.danger);F[0]=(U+(1-U)*Gt)*(1-.18*F[3])}else{const Z=(C+n*.73)%(3.16+.24*n);F[0]=Kt(1-Math.abs(Z-.84)/.094);const K=Kt((b.alert||0)*2.6+ +(b.task==="check")*.48);F[1]=E(F[1],K,12,R);const it=Vi(b.gaze-g),bt=Kt(it*9,-7,7)+1.8*Ft(Math.floor(C*1.55+n)*3.42);s.glance.set(E(s.glance.x,bt,25,R),E(s.glance.y,(b.pitch||0)*7,18,R))}g+=Kt(Vi(b.yaw-g),-R*4.35,R*4.35),i.position.set(b.x,b.floor+.004,b.z),i.rotation.y=-g,h=E(h,Number(b.walking),14,R),d=E(d,+!!b.low,12,R);const G=R?Kt((g-O)/R/4,-1,1):0;if(m=E(m,G,9,R),M+=Math.abs(g-O)*4.52,y=E(y,Kt(Math.abs(G)*1.5)*(1-h),13,R),e){const Z=r(b,V,{bodyYaw:g,d:A,bend:d,walking:h,dt:R,fresh:w});u(b,Z,V,L,h,d,m,y,M);return}p=E(p,+(b.signal>.04||b.intent==="応援"&&b.age<1.1),12,R),_=E(_,Kt(b.alert*1.83+(b.search>0?.35:0)),6,R),v=E(v,+(b.stun>.4),9,R);const B=h*Kt((b.pace-1.4)/1.4),j=b.stride,tt=Ft(j)*h,rt=.043*m,Ct=1-h,At=Kt(d+.84*v),kt=Kt(Vi(b.gaze-g),-1.04,1.04),$t=.05+.13*B+.12*_+.68*At,z=.5*(1-ye(j*2))*h;o.hips.position.set(.016*h*ye(j)+Ct*.012*Ft(L*.45),.937-.051*z-.331*At-.018*_,.043*At),o.hips.rotation.set(0,.085*tt-.12*m,.021*tt),o.spine.rotation.set(-$t*.46,-.12*tt-.22*kt,-.027*tt-rt+.017*ye(L*.63)),o.chest.rotation.set(-$t*.49+.013*I-.07*v,-.127*tt-.15*kt,-.018*tt-.12*v),o.neck.rotation.set($t*.48-.012*I,-kt*.21,rt);const k=b.pitch||0;o.head.rotation.set($t*.46-k-.38*v+.016*Ft(L*.79),-.42*kt-.02*Ft(L),-.03*Ft(L*.45));for(const[Z,K]of Tn.entries()){const it=K*Ft(j),bt=Math.max(0,K*ye(j)),Gt=it*h,U=bt*h,Ut=Math.max(0,K*Ft(M))*y,gt=K*ye(j)>0?it:2/Math.PI*Math.asin(it),_t=.045*Ct*K+.313*gt*h+.078*m*K,he=.102+U*(.099+.041*B)+.064*Ut,lt=o.hips.position.y-he,wt=Math.sqrt(lt*lt+_t*_t),le=Math.acos(Kt(wt/.847,.06,1)),Jt=Math.atan2(_t,lt)+le;o["thigh"+K].rotation.set(Jt-.062,0,.032*At*K),o["knee"+K].rotation.x=-2*le+.14,o["foot"+K].rotation.set(le-Math.atan2(_t,lt)-.078-.19*U,-K*.12,0);const D=o["arm"+K],S=o["elbow"+K],Y=o["hand"+K],st=Ct*(.65+Ft(L*.31+K)*.23)*(K===-1?1:.44);D.rotation.set(.158*st-.38*Gt-.19-.26*B-.18*_+.16*At-.035*K*Ft(L),-K*(.065+_*.28),K*(.035+.064*_+.09*At)),S.rotation.set(.5*st+.32+.45*B+.62*_+.11*U+.23*At,0,-K*(_*.32+.085+.48*st)),Y.rotation.set(.032+.072*Ft(L+.45*K),K*.13,0),b.stun||q8(K,D,S,Y,_,p,L,n);const ut=f[Z];ut.position.set(K*.134,.009,-_t+.04*At),ut.scale.setScalar(1-.5*U)}}}const ea=(n,t,e)=>new N(n,t,e),tl=(n,t=1)=>new yt(n).multiplyScalar(t);function Wx(){const n=document.createElement("canvas");n.width=n.height=768;const t=n.getContext("2d");function e(r,o,a,c,l){let f=r+c*$(a),u=o+c*q(a);if(t.beginPath(),t.moveTo(r,o),t.lineTo(f,u),t.lineWidth=l*1.14+.8,t.strokeStyle=l>1?"#6e5b39":"#908553",t.stroke(),l>0)for(let h=0;h<6;h++){let d=zt(.25,.4)+h*.118;e(r+(f-r)*d,o+(u-o)*d,a+zt(.32,1.06)*(h%2?1:-1),c*zt(.45,.73),l-1)}else for(let h=0;h<8;h++){const d=zt(.15,1.14);t.save(),t.translate(r+(f-r)*d,o+(u-o)*d),t.rotate(a+zt(.55,1.35)*(h%2?-1:1));const m=zt(8,24),_=m*zt(.25,.61),g=zt(26,68)+(360-u)*.033;t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(m*.41,_,m,0),t.quadraticCurveTo(m*.57,-_,0,0),t.fillStyle="hsl("+zt(64,91)+" 12% "+g+"%)",t.fill(),t.restore()}}for(let r=0;r<5;r++)e(384,429,ve*r/5-.16,zt(140,183),2);const i=t.createRadialGradient(384,384,237,384,384,384);i.addColorStop(0,"white"),i.addColorStop(1,"transparent"),t.globalCompositeOperation="destination-in",t.fillStyle=i,t.fillRect(0,0,768,768);const s=new Rf(n);s.colorSpace=Gn,s.anisotropy=2,Hn("leaf",1,{map:s,alphaTest:.34,alphaToCoverage:!0,side:Rn,roughness:1}),Hn("blade",1,{side:Rn,roughness:1})}function J1(n,t,e,i,s,r=0){const o=t.clone().sub(n).normalize(),a=ea(0,0,1).cross(o).normalize(),c=o.clone().cross(a),l=n.distanceTo(t);Et("bark",s,r?4:1,(f,u)=>{const h=-ve*f,d=a.clone().multiplyScalar(q(h)).addScaledVector(c,$(h)),m=n.clone().lerp(t,u).addScaledVector(a,r*q(Q*u)).addScaledVector(d,e+(i-e)*u);return[m.x,m.y,m.z,f*e*ve,u*l,d.x,d.y,d.z,1.58]})}function $r(n,t,e,i,s,r,o=11,a=1){for(let c=0;c<o;c++){const l=zt(0,ve),f=zt(-.62,1.25),u=zt(.1,.61),h=n+u*i*q(l),d=t+u*s*q(f),m=e+u*i*$(l);let _=zt(0,ve),g=zt(-1.2,1.2),p=i*zt(1.03,1.71);Et("leaf",1,1,(M,y)=>{const v=p*(M-.5),E=p*s/i*(y-.5);return[h+v*$(_)+q(_)*E*q(g),d+E*$(g),m-v*q(_)+$(_)*E*q(g),M,y,q(l)*.67+(M-.5)*$(_),.45+.61*q(f)+y*.5,$(l)*.67-(M-.5)*q(_),.74+.48*y]},tl(r,a*zt(.71,1.64)*(1.1+q(f)*.44)))}}function Xx(n,t,e){const i=ks(.308,e*.027),s=n*1.6+t;function r(o){const a=i*q(Q*o);return ea(n+a*.34*$(s+1.8*o)-i*.37*o,-.05+e*.46*o,t+a*.51*q(s+2.8*o)+i*.29*o)}return Et("bark",16,12,(o,a)=>{const c=a**1.35,l=r(c),f=o*ve,u=Math.exp(-l.y*3.2),h=q(5*f+s+1.9*c),d=1-.22*c-.78*c**7,m=i*d*(1+.043*h+u*(.54+.25*h)),_=f-(.13+.27*u)*$(5*f+s+1.9*c);return[l.x+q(f)*m,l.y,l.z+$(f)*m,o*1.9,l.y,q(_),.034+.5*u,$(_),1.88+.21*h-.4*u]}),r}function Vo(n,t,e,i,s){const r=Xx(n,t,e);for(let o=0;o<9;o++){const a=r(.52+.04*o),c=o*2.4+n,l=e*zt(.43,.66),f=ea(n+q(c)*i*.37,l,t+$(c)*i*.37);J1(a,f,e*(.015-o*6e-4),e*.008,8,e*.019*q(c));for(let u=0;u<3;u++){let h=c+zt(-.81,.81),d=i*zt(.54,1.05),m=zt(.7,1.3);const _=ea(n+q(h)*d,l+e*zt(.08,.28),t+$(h)*d);J1(f,_,e*.009,e*.002,5),$r(_.x,_.y,_.z,i*.55*m,e*.228*m,s,10,.94)}}$r(n,e*.86,t,i*.65,e*.225,s,20,1.1)}function qx(n,t,e){Et("bark",12,32,(i,s)=>{const r=ve*i,o=q(4*r+39*s)*$(3*r-61*s),a=s===1?0:.164-.028*q(Q*s)+.029*o+.041*s**6,c=s*(e+.13)-.04+.034*q(Q*s)*$(4*r+29*s);return[n+a*q(r),c,t+a*$(r),i*1.9,c,q(r),o*.45,$(r),1.98+.81*o]});for(let i=0;i<38;i++){const s=i/37,r=i*2.4+e,o=1.21-1.78*s+zt(-.41,.41),a=zt(.44,.94),c=ea(n,e-s*.29,t),l=a*$(o*.76+.15),f=ea(n+q(r)*l,c.y+a*q(o*.76+.15),t+$(r)*l);J1(c,f,.037,.016,4);const u=tl(s>.91?8222014:6852151,zt(.44,.95)),h=.39*q(5.4*r),d=2.06+.34*$(2.2*r);for(let m=0;m<22;m++){const _=(.5-(m+.5)/22)*d,g=zt(.89,1.24)*(1-.15*_*_),p=.24+.13*s+.14*$(3.65*m+r),M=.048*q(m*1.6+r);Et("blade",1,3,(y,v)=>{const E=_+(.5-y)*d/22*(1.12-v**4)+M*v*v,b=v*g,R=b*$(E),A=b*q(E),w=h*A+M*b,x=$(o)*R-q(o)*w,C=$(o-v*p),L=-q(o-v*p);return[f.x+q(r)*x+$(r)*A,f.y+q(o)*R+$(o)*w-p*b*b,f.z+$(r)*x-q(r)*A,y,v,q(r)*L,C,$(r)*L,(.52+.59*v)*(.76+.44*y+3*M)]},u)}}}function xp(n,t,e,i,s,r){for(let o=0;o<r;o++){let a=zt(0,ve),c=zt(.2,.86)*i;const l=n+c*q(a),f=t+zt(.11,.75)*i,u=e+c*$(a);for(let h=0;h<3;h++){let d=zt(0,ve),m=zt(.012,.043);Et("blade",1,1,(_,g)=>[l+m*$(d)*(_-.5)*(.54+g),f+m*(g-.5),u+m*q(d)*(_-.5),_,g,q(a),.77,$(a),g+.4],tl(s,zt(1,2)))}}}function fu(n,t,e,i){qt("clay",n,t,e,i*.61,i*1.24,i,10),qt("clay",n,t+i*1.16,e,i*1.08,i*.174,i*1.05,10),qt("shade",n,t+i*1.323,e,i*.96,.01,i*.96,10),$r(n,t+i*1.55,e,i*1.51,i*1.56,9154351,15),xp(n,t+i*1.74,e,i*1.24,16336947,22)}function Yx(n,t,e,i){$r(n,.22+e*.4,t,e*1.28,e,7575329,11),i&&xp(n,e*.55+.172,t,e,i,22)}function jx(){for(const[n,t]of Hc)n<0?Vo(n,t,13.8,3.83,7838020):Vo(n,t,11.85,3.41,8890181);for(const[n,t,e]of h2)qx(n,t,e)}function $x(){Wx(),jx();for(const n of[-1,1]){for(const t of[Ye.inner+.38,Ye.outer-.37])for(let e=0;e<21;e++){const i=Ye.south-.42-e*.49,s=n*(t+zt(-.07,.07));Yx(s,i,zt(.41,.69),[13575219,16767651,11933218,15958377,15476791][e%5])}for(let t=0;t<1400;t++){const e=zt(Ye.north+.1,Ye.south-.1),i=zf(e)+.09,s=n*zt(Ye.inner+i,Ye.outer-i),r=zt(.041,.136),o=zt(0,ve);let a=tl(8361506,zt(.4,1.18));for(let c=0;c<4;c++){let l=o+c*1.66;Et("blade",1,1,(f,u)=>{let h=(f-.5)*(.034-.032*u);return[s+h*$(l)+q(l)*u*.087,.088+r*u,e-h*q(l)+$(l)*u*.084,f,u,q(l),1,$(l),.18+u]},a)}}}for(const{x:n,z:t,angle:e,bays:i}of Hs)ct(n,Un,t,e,()=>{for(const[s,{small:r,center:o,span:a}]of i.entries()){if(r||s%3!==0||s===0)continue;const c=o+a/2-.73;fu(c,0,-.29,.26);for(let l=0;l<6;l++)$r(c+.09+zt(-.23,.22),.22-l*.194,.56,.323,.46,7639851,5)}})}function Ti(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const s=new Rf(i);return s.colorSpace=Gn,s.anisotropy=4,s}function Kx(){const n=Ti(1024,512,s=>{for(let r=0;r<8;r++){const o=r*128,a=s.createRadialGradient(o+64,251,4,o+64,251,277);a.addColorStop(0,"#fffde6"),a.addColorStop(.46,"#f7c980"),a.addColorStop(.85,"#ae6334"),a.addColorStop(1,"#793d1b"),s.fillStyle=a,s.fillRect(o,0,128,512),s.strokeStyle=s.fillStyle="#1d120b",s.lineWidth=8,s.strokeRect(o+4,4,120,504);for(let c of[1,-1]){s.save(),s.translate(o+64,c===1?0:512),s.scale(1,c),s.beginPath(),s.moveTo(-62,140),s.bezierCurveTo(-60,65,-31,96,0,47),s.bezierCurveTo(31,96,60,65,62,140),s.stroke();for(let l of[-34,34])s.beginPath(),s.arc(l,42,18,0,ve),s.stroke();s.restore()}}});Object.assign(cn.lit,{map:n,emissiveMap:n});const t=Ti(256,256,s=>{s.fillStyle="#ffcd95",s.fillRect(0,0,256,256),s.strokeStyle="#26140e",s.lineWidth=9,s.translate(128,128);for(let r=0;r<4;r++)s.strokeRect(-128,-128,256,256),s.strokeRect(-79,-79,158,158),s.strokeRect(-34,-34,68,68),s.rotate(Q/4)});t.wrapS=t.wrapT=cr,cn.glass.emissiveMap=t;const e=Ti(1152,384,s=>{const r=s.createRadialGradient(350,320,10,500,260,780);r.addColorStop(0,"#ffc68b"),r.addColorStop(.58,"#ca9672"),r.addColorStop(1,"#604239"),s.fillStyle=r,s.fillRect(0,0,1152,384),s.strokeStyle="#21160f",s.lineWidth=4;for(let o=-1;o<=12;o++)for(let a=-1;a<=36;a++){s.beginPath();for(let c=0;c<8;c++){const l=Q*(c+.5)/4;s.lineTo((a+.5)*32+17.34*$(l),(o+.5)*32+17.34*q(l))}s.closePath(),s.stroke(),s.lineWidth=2.4,s.strokeRect(a*32+9,o*32+9,14,14),s.lineWidth=4}});Hn("transom",1,{map:e,emissiveMap:e,emissive:16767924,emissiveIntensity:.329,side:Rn});const i=Ti(512,512,s=>{s.fillStyle="#bcaa93",s.fillRect(0,0,512,512),s.globalAlpha=.26,s.drawImage(cn.rock.map.image,0,0,512,512),s.globalAlpha=.31,s.strokeStyle="#6c5945",s.lineWidth=.8;for(let r=0;r<6;r++)for(let o=-1;o<4;o++)s.strokeRect(o*128+r%2*64,r*512/6,128,512/6)});i.wrapS=i.wrapT=cr,Hn("sandstone",3.6,{map:i,roughness:.89}),cn.iron.map=cn.rock.map,cn.iron.color.set(5653814)}function Zx(){const n="#251c29",t="#f1c98e",e="#a31c1c",i="#245e61",s=Ti(512,768,r=>{r.fillStyle=n,r.fillRect(0,0,512,768);const o=(a,c,l,f,u)=>{r.fillStyle=f,r.beginPath();for(let h=0;h<16;h++){const d=h%2?l*.57:l;r.lineTo(a+d*q(h*Q/8),c+d*$(h*Q/8))}r.fill(),r.fillStyle=u,r.fillRect(a-l*.17,c-l*.17,l*.34,l*.34)};for(let[a,c,l]of[[6,t,7],[22,e,19],[39,t,3],[75,t,4],[92,e,24],[105,t,4]])r.strokeStyle=c,r.lineWidth=l,r.strokeRect(a,a,512-2*a,768-2*a);for(let a=0;a<17;a++)for(let c of[57,455])o(c,64+a*40,19,t,e);for(let a=0;a<9;a++)for(let c of[57,711])o(96+a*40,c,19,t,e);r.fillStyle=e,r.fillRect(108,108,296,552);for(let a of[247,521]){for(let[c,l]of[[135,t],[125,n],[104,i],[98,n],[70,e]]){r.beginPath(),r.fillStyle=l;for(let f=0;f<8;f++)r.lineTo(256+c*q(f*Q/4),a+c*$(f*Q/4));r.fill()}o(256,a,67,t,n);for(let c=0;c<8;c++)o(256+90*q(c*Q/4),a+90*$(c*Q/4),15,t,i)}for(let a of[143,369])for(let c of[145,384,623])o(a,c,33,t,n);for(let a=0;a<768;a+=2)r.fillStyle="rgba(10,0,0,"+zt(.03,.35)+")",r.fillRect(0,a,512,1)});Hn("kilim",1,{map:s,side:Rn})}function vp(n,t,e){Et("kilim",34,20,(i,s)=>{const r=i*ve;return[(i-.5)*n,1.1-t*(1-s)+.023*q(r*2.4)*(1-s),.144+.016*q(r*3)+.023*$(r*5)*(1.4-s),i,s,.31*q(r*5)-.23*$(r*3),0,1]},e),Et("kilim",22,6,(i,s)=>[(i-.5)*n,1.09+.041*q(s*Q),.144+.016*q(i*ve*3)+.009*$(i*ve*5)-s*.28,i,1-s*.11,0,1,0],e);for(let i=0;i<57;i++){let s=i/56,r=s*ve;const o=zt(.055,.105);Et("blade",1,1,(a,c)=>[(s-.5)*n+.012*a,1.11-t+.023*q(r*2.4)-o*c,.144+.016*q(r*3)+.0322*$(r*5),s,c,0,0,1],"#e2bf86")}}function nd(n,t,e,i){let s=[[0,.196],[.06,.22],[.34,.31],[.49,.321],[.68,.28],[.82,.148],[.91,.126],[.928,.164],[1,.162]];for(let r=1;r<s.length;r++){const[o,a]=s[r-1],[c,l]=s[r];qt("clay",n,t+o*i,e,a*i,i*(c-o),l*i,16,r===7?1.5:.82,!1)}qt("shade",n,t+i,e,.133*i,.005,.135*i,16);for(let r of[.55,.583,.616])qt("gold",n,t+i*r,e,i*(.323-(r-.49)*.18),.014*i,i*(.323-(r-.49)*.18),16,1,!1)}function Jx(){Kx(),Zx();for(let[n,t,e,i,s]of[[0,5,1.86,1.91,1.24],[1,6,1.69,1.71,1.32],[1,1,1.52,1.99,.73],[2,3,2.14,1.82,.93],[3,3,1.71,1.85,1.32]]){const{x:r,z:o,angle:a,bays:c}=Hs[n];ct(r,Un,o,a,()=>ct(c[t].center,0,0,0,()=>vp(e,i,s)))}for(let[n,t]of[[4,-21.2],[-8,-21.12],[7.96,21.2],[-6.36,21.1]])nd(n+1.13,Ue,t,1.05),nd(n+.67,Ue,t-.14,.69)}const ai=[-1,1];function Qx(){ct(0,Ue,Ve.z,0,()=>{const t=Ve.width/2,e=Ve.x-t,i=Ve.x+t;for(const[s,r,o]of[[-2.2,e,0],[i,2.2,0],[e,i,2.24]])P("door",(s+r)/2,(3.93+o)/2,0,r-s,3.93-o,.215,1.16,.42);ct(Ve.x,0,0,0,()=>Je(t,1.91,.335,2.25,.217,"door",1,.091,"iron"));for(const s of ai){for(let r=-8;r<=8;r++){const o=r*.256,a=o>e&&o<i?2.31:0;P("wood",o,(3.93+a)/2,s*.109,.012,3.93-a,.016,.47)}for(const r of[.32,1.47,2.57,3.55])for(const o of ai){const a=o===-1&&r<2.38?.7:2.14;P("iron",o*(2.17-a/2),r,s*.133,a,.098,.057,2.64);for(let c=0;c<a/.232;c++){const l=o*(2.066-.232*c);P("iron",l,r,s*.172,.059,.056,.052,5.6)}}P("iron",0,3.93/2,s*.134,.085,3.93,.065,2.32);for(const r of[e-.046,i+.046])P("iron",r,1.004,s*.115,.087,2.008,.068,2.5);for(const r of[-.23,.23])P("iron",r,2.39,s*.167,.198,.23,.055,2.8);for(let r=-7;r<=7;r++){const o=r*.277,a=2.69+2.15*D2(1-(o/2.21)**2);a<3.94||P("iron",o,(3.94+a)/2,s*.01,.027,a-3.94,.037,2.4)}}P("wood",0,3.96,0,4.33,.16,.31,1.12),P("door",e-.064,1.008,-t,.13,2.016,2*t,.96,.29);for(const s of[.26,1.52,1.9])P("iron",e-.055,s,-t,.183,.071,2*t,2.12)})}function tv(n,t,e,i,s,r,o){for(let a=0;a<4;a++){const c=a%2===0,l=c?i:s,f=c?s:i,u=c?i-2*o:0,h=c?s/2:o;ct(n,t,e,a*Q/2,()=>{for(const d of ai)Et(d===1?"roof":"wood",6,2,(m,_)=>{const g=d*(l+(u-l)*_)*(m-.5),p=Math.hypot(h,r);return[g,r*_,f/2-h*_,g,p*_,0,d*h/p,d*r/p]},d===1?1.02:.64);P("wood",0,-.046,f/2-.042,l,.139,.136,.65)})}i>2*o&&P("roof",n,t+r,e,i-2*o+.22,.16,.24,1.25)}function Da(n,t,e,i,s,r=!1){P("wood",n,t,e,i+.18,s+.19,.1,.56),ji(r?"glass":"shade",n,t,e+.061,i,s,r?.55:.8);for(let o=-2;o<=2;o++)P("iron",n+i*o*.174,t,e+.094,.032,s,.033,2.35);for(const o of ai)P("wood",n,t+o*s*.48,e+.088,i+.09,.067,.09,.94);P("rock",n,t-s/2-.09,e+.09,i+.35,.14,.28,.98)}function ev(){for(const n of ai){P("rubble",n*3.88,3.8,29.86,3.36,6.91,.268,1.42,.63),P("blocks",n*2.35,1.698,30.046,.34,2.687,.257,1.11,.5);for(const t of[.51,2.98,3.116])vi("rock",n*2.35,t,30.095,.47,.15,.37,1.16);P("rubble",n*5.28,3.76,25.98,.53,7,7.75,1.29,.82),ct(n*5.56,0,29.9,n*Q/4,()=>{P("rubble",n*19.05,3.13,-.25,38.15,8.24,.56,1.27,1.02),P("brick",n*18.98,3.635,.048,38.16,.114,.166,1.12),P("wood",n*19.08,7.23,.24,38.73,.27,1.27,.63);for(let t=0;t<9;t++){const e=n*(2.51+t*3.73);Da(e,1.88,.038,.68,1.24),Da(e,5.29,.038,.64,1.65,t===2)}}),Et("roof",20,5,(t,e)=>{const i=(n>0?t:1-t)*27.86;return[n*(i+5.92*(1-e)),7.33+4.81*e,30.74-9.37*e-i,i,10.81*e,n*.318,.893,.318]},1.13),ct(n*2.91,3.92,30.41,0,()=>$i(0,0,0,1.17,2.35,!0))}Et("roof",14,6,(n,t)=>{const e=(n-.5)*11.84*(1-t);return[e,7.33+4.81*t,30.74-9.37*t,e,10.53*t,0,.89,.457]},1.22),P("rubble",0,6.235,29.86,4.41,2.06,.268,1.42,.5),ct(0,Ue,29.968,0,()=>Je(2.19,2.7,2.145,5.19,.1,"rubble",1.42,0));for(let n=0;n<35;n++){const t=s=>Q*((n+.02+.96*s)/35-.5),e=ie(n+48)**6,i=(s,r,o,a)=>Et("rock",4,2,(c,l)=>{const f=t(c),u=c===0||c===1,h=e*(1-l)*Math.max(0,1-2*Math.abs(c-.25)),d=s+l*r+h*.055,m=(u?.011:0)+h*.042;return[d*q(f),3.067+(d-.046)*$(f),o-m,n*.234+.21*c,l*r,u?(c-.5)*.55:0,-h*.6,1,u?.56:1-h*.5]},a);i(2.14,.235,30.092,zt(.86,1.31)),i(2.37,.095,30.138,1.4),Et("blocks",2,1,(s,r)=>{const o=t(s),a=2.14-(1-r)*(1-Math.abs(2*s-1))*(.133-.08*e);return[a*q(o),3.067+(a-.046)*$(o),30.088,s*.25,r*.16,0,0,1]},.91)}Da(-3.72,2.04,30,.77,.95);for(const n of ai)for(let t=0;t<6;t++)P("brick",-3.72+n*(t+.5)*.095,2.84-.054*t,30.1,.102,.18,.25,.97);for(const n of ai)ct(n*.241,2.927,29.975,0,()=>{P("iron",0,.034,-.048,.155,.188,.061,2.97),Et("iron",14,5,(t,e)=>{const i=t*ve,s=e*ve,r=.117+.019*$(s);return[r*$(i),r*q(i)-.084,.019*q(s),.73*t,.122*e,$(i)*$(s),q(i)*$(s),q(s)]},3.18)});P("wood",0,7.16,30.19,11.94,.36,1.16,.55),P("wood",0,7.297,30.747,11.97,.11,.17,.83);for(let n=-9;n<=9;n++)P("wood",n*.594,7.006,30.09,.133,.18,1.16,.87)}function nv(){const{top:n,half:t,tread:e,rise:i,count:s}=Hi;Zn("flag",0,Ue,(Ve.z+n)/2,11.28,n-Ve.z,1.08,.34);for(let r=0;r<s;r++){const o=Ue-r*i,a=n+(r+.5)*e;gr(0,o,a,2*t,e,.222,1.14)}for(const r of ai){if(P("rubble",r*6.53,-.365,32.22,7.77,1.63,5.96,1.31,.77),P("blocks",r*6.53,.46,32.54,7.8,.2,5.43,1.11,.6),r<0)for(let o=0;o<11;o++){const a=r*zt(3.25,8.85);$r(a,.91,zt(32.74,34.42),zt(.56,.96),zt(.5,.93),10137417,11)}r<0&&ct(-9.31,.5,31.56,0,()=>Vo(0,0,5.74,2.35,10005828)),fu(r*4.18,Ue,30.75,.44)}}function iv(){ct(er.x,Zs,er.z,-Q/2,()=>{const n=er.d/2,t=er.w/2;for(const e of ai)P("rubble",e*(n-.106),.4,0,.212,.38,t*2,1.28,.42),P("rock",e*(n-.11),.59,0,.24,.105,t*2+.07,1.3);P("blocks",0,.105,0,2*n,.21,2*t,1.19),P("shade",0,.207,0,1.42,.06,2*t-.11,.8),P("blocks",0,.267,t,.04+2*n,.54,.24,1.24);for(const e of ai)Et(e===1?"blocks":"brick",20,8,(i,s)=>{const r=Q*(.5-i)*e,o=e===1?n:n-.165;return[o*q(r),.59+o*$(r),2*t*(s-.5),2.85*i,2*t*s,q(r)*e,$(r)*e,0]},e===1?1.1:.57);for(const e of ai)Et("rock",22,1,(i,s)=>{const r=Q*(i-.5)*e,o=n-.165+.198*s;return[o*q(r),.59+o*$(r),t*e,2.8*i,.19*s,0,0,e]},1.61);P("rubble",0,.27,-t-.8,.43,.54,1.63,1.16)})}function B0(n,t,e){const i=t>5.3,s=["wall","rubble","blocks"][e%3],r=zt(.88,1.47);P(s,0,(t-.8)/2,-2.71,n,t+.8,5.45,r,.89),P("rock",0,.08,.045,n,.32,.13,.67,.77);const o=e%2?-n*.233:n*.218;P("wood",o,1.16,.044,1.52,2.41,.134,.58);for(const c of ai){P("door",o+.31*c,1.1,.127,.59,2.19,.097,1.26,.58);for(const l of[.35,1.79])P("iron",o+.31*c,l,.197,.58,.074,.05,2.14);P("gold",o+.114*c,1.04,.224,.082,.122,.06)}if(P("blocks",o,0,.21,1.86,.245,.5,1.04),Da(-o,1.63,.03,1.13,1.56,e%3!==1),i){P("wood",0,3.13,.1,n+.05,.177,.45,.9);const c=e%3===0,l=c?.68:.11;c&&P("door",0,4.46,.284,n-.46,2.59,.64,.91,.76);for(const f of[-1,0,1])Da(f*n*.278,4.46,l,.934,1.46,(e+f)%2===0);if(e%2===0){P("wood",0,3.21,.692,n-.4,.177,1.16,.95),P("wood",0,4.19,1.21,n-.42,.085,.11,.92);for(let f=-9;f<=9;f++){const u=f*(n-.55)/18;P("door",u,3.71,1.21,.055,.97,.067,1.19),f%9===0&&P("wood",u,4.58,1.21,.124,2.68,.138,1.01)}ct(.38,3.14,1.21,0,()=>vp(1.47,1.8,.94))}}P("wood",0,t-.03,.23,n+.08,.19,1.04,.6);for(let c=-5;c<=5;c++)P("wood",c*n/11,t-.16,.245,.088,.11,1.16,.95);tv(0,t+.12,-2.16,n+.12,6.38,1.51,1.94),e%2===1&&$i(o<0?-.12:.17,2.33,.415,.876,1.95,!0);const a=o<0?-1:1;fu(a*(n/2-.49),0,.39,.24),e%3===0&&$r(a*(n/2-.23),t-1.3,.23,1.02,1.93,8231737,13)}function sv(){Et("pave",18,84,(n,t)=>{const e=(n-.5)*7.6,i=72-24*t;return[e,Lr(i),i,e,-i,0,1,fs.grade,.55+1.1*Math.sin(Q*n)]},1.09);for(const n of ai){for(let t=0;t<4;t++){const e=51+t*6,i=n*(fs.half+(t%2===1?.19:.03));ct(i,Lr(e),e,-n*Q/2,()=>B0(6.02,[6,4.31,5.75,3.87][(t+(n>0?1:0))%4],t+(n>0?5:0)))}P("rubble",n*10.91,1.32,32.28,1.07,5.13,7.04,1.05,.79),P("rock",n*10.91,3.89,32.28,1.29,.17,7.06,.88);for(let t=0;t<2;t++)ct(n*10.62,Zs,38.65+t*6.24,-n*Q/2,()=>B0(6.31,6.17-t*.71,t+(n>0?8:1)));ct(n*6.35,Zs,43.58,-n*Q/2,()=>B0(8.92,n>0?4.46:5.1,n>0?6:7)),P("rubble",n*6.35,1.22,43.6,.17,4.4,8.91,1.34,.77);for(const t of[0,1.24,2.55])P("brick",n*6.23,t,43.58,.18,.129,8.93,.8);ct(n*4.88,Zs,48.16,Q,()=>B0(3.23,n>0?4.8:5.99,n>0?7:6)),ct(n*9.48,Zs,46.98,0,()=>Vo(0,0,7.89,2.67,11112505));for(let t=0;t<5;t++)ct(n*(10+t*2.48),Zs-1.15,44+t*4.87,0,()=>Vo(0,0,zt(9,14),3.15,9149763))}P("rubble",0,Lr(70.4)+.31,70.48,8.1,.83,.46,1.28,.68),P("rock",0,Lr(70.4)+.78,70.48,8.14,.157,.55);for(const n of ai)ct(n*2.64,Lr(70.48)-.15,71,0,()=>Vo(0,0,6,1.93,12883766))}function rv(){Zn("pave",0,Zs,38.5,22,19,1.15,.414),ev(),nv(),iv(),sv()}const So=Math.tan(Q/8),ov=[[.061,-.061*So],[.061,.061*So],[.26,.26*So],[.5,.5*So],[.5,0],[.5,-.5*So],[.26,-.26*So]],av=[[.117,-.009],[.117,.009],[.26,.081],[.363,.036],[.421,0],[.363,-.036],[.26,-.081]],id=.031;function sd(n,t,e){const r=ie(e)*2,o=.9+ie(e+1)*.36;for(let a=0;a<8;a++){const c=a*Q/4,l=$(c),f=q(c),u=e+a*15,h=ie(u+4)**6,d=ie(u+13)<.5?3:5,m=(g,p,M)=>{const[y,v]=(M?av:ov)[g],E=M&&g===d?h:0,b=M?(ie(u+g+7)-.5)*.012+E*.042:0,R=a%2&&g===4?M?.052:.086:0,A=y+(y-.26)*b*4+R,w=v+Math.sign(v)*b,x=(A*l-w*f)*t,C=(A*f+w*l)*.483,L=M?id-.004-E*.009:id,I=(M?.78-E*.43:1.08)*(1-.36*(C/.242)**6),F=M?1.96*(.26-A):0,O=M?-3.7*w:0;return[n+x,.824+C,p*L,x+r,C+ie(e+5),F*l-O*f,F*f+O*l,p,I]};Et("stone",3,7,(g,p)=>{const M=Math.round(p*7)%7;return m(M,g<.5?1:-1,g>0&&g<1)},o,{preserveProfile:!0});const _=(g,p,M)=>Et("stone",1,p,(y,v)=>{const E=g+Math.round(v*p),[b,R,A]=m(E,2*y-1,!1);return[b,R,A,v*.14+r,A,l*M,f*M,0,.46]},o,{preserveProfile:!0});_(0,1,-1),a%2&&_(3,2,1)}}function cv(n,t){const e=.077+ie(t)*.008,i=.123+ie(t+1)*.021,s=Math.floor(ie(t+2)*10);Et("stone",10,5,(r,o)=>{const a=ve*r,c=Math.round(r*10)%10,l=-.62+o*(Q/2+.62),f=c===s?ie(t+3)**2*q(Q*o):0,u=e*$(l)*(.98+.04*ie(t+c)-.29*f),h=1.191+i*(q(l)+.58)/1.58;return[n+u*q(a),h,u*$(a),e*a+ie(t-1),h,q(a)*$(l),q(l),$(a)*$(l),.75+.26*o-.44*f]},1.11,{preserveProfile:!0,fan:!0})}function lv(n,t){const e=n/3;for(let i=0;i<=3;i++){const s=e*(i-1.5),[r,,o]=Vs(s,0,0),a=r*9.31+o*7.19;if((i!==0||t>0)&&(ct(s,.449,0,0,()=>Zf("rock",0,0,.157,.722,.157,1.04,1)),vi("stone",s,1.171,0,.181,.068,.181,1.08),cv(s,a)),i===3)continue;const c=s+e/2,l=e-.139;for(const f of[.538,1.111])vi("rock",c,f,0,l,.11,.139,f>1?1.03:.82);sd(c-l/4,l/2,a),sd(c+l/4,l/2,a+121)}}class el extends Ke{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new mi;const i=this,s=e.color!==void 0?new yt(e.color):new yt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||el.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,f=new $s,u=new N,h=new N,d=new N,m=new ce,_=new N(0,0,-1),g=new Le,p=new N,M=new N,y=new Le,v=new ce,E=this.camera,b=new zs(r,o,{samples:l,type:Kr}),R=new Qn({name:c.name!==void 0?c.name:"unspecified",uniforms:Zd.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});R.uniforms.tDiffuse.value=b.texture,R.uniforms.color.value=s,R.uniforms.textureMatrix.value=v,this.material=R,this.onBeforeRender=function(A,w,x){if(h.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(x.matrixWorld),m.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(h,d),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(h),m.extractRotation(x.matrixWorld),_.set(0,0,-1),_.applyMatrix4(m),_.add(d),M.subVectors(h,_),M.reflect(u).negate(),M.add(h),E.position.copy(p),E.up.set(0,1,0),E.up.applyMatrix4(m),E.up.reflect(u),E.lookAt(M),E.far=x.far,E.updateMatrixWorld(),E.projectionMatrix.copy(x.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(E.projectionMatrix),v.multiply(E.matrixWorldInverse),v.multiply(i.matrixWorld),f.setFromNormalAndCoplanarPoint(u,h),f.applyMatrix4(E.matrixWorldInverse),g.set(f.normal.x,f.normal.y,f.normal.z,f.constant);const L=E.projectionMatrix;y.x=(Math.sign(g.x)+L.elements[8])/L.elements[0],y.y=(Math.sign(g.y)+L.elements[9])/L.elements[5],y.z=-1,y.w=(1+L.elements[10])/L.elements[14],g.multiplyScalar(2/g.dot(y)),L.elements[2]=g.x,L.elements[6]=g.y,L.elements[10]=g.z+1-a,L.elements[14]=g.w,i.visible=!1;const I=A.getRenderTarget(),F=A.xr.enabled,O=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(b),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(w,E),A.xr.enabled=F,A.shadowMap.autoUpdate=O,A.setRenderTarget(I);const V=x.viewport;V!==void 0&&A.state.viewport(V),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),i.material.dispose()}}}el.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const Q1=[-1,1],la={value:1},tf={value:0};function fv(n){const t=n?384:512,e=new el(new xi(2*de.rx-.5,2*de.rz-.5),{textureWidth:t,textureHeight:t*.75,clipBias:.001,multisample:0});e.camera.layers.enable(1),e.camera.layers.enable(4),e.camera.layers.enable(5),e.camera.layers.enable(6);const i=e.material;Object.assign(i.uniforms,{clock:$c,daylight:la,noiseTexture:{value:cn.pave.normalMap}}),i.vertexShader=`varying vec3 pos;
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
    }`,e.rotation.x=-Q/2,e.position.set(0,.064,de.z),yn.add(e);const s=e.onBeforeRender,r=new ce,o=new N,a=new pr,c=new ce,l=new ra,f=new Ci(new N(-6.5,0,de.z-de.rz),new N(de.rx,.11,de.z+de.rz));let u=-1,h=-1,d=-1;return e.onBeforeRender=function(m,_,g){g.position.y<=this.position.y||g.position.z<-22||Ki(g.position.x,g.position.z)[1]>22||(l.setFromProjectionMatrix(c.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse)),l.intersectsBox(f)&&(d===wc&&h===as.value&&r.equals(g.projectionMatrix)&&te(u-tf.value)<.12&&o.distanceToSquared(g.position)<.36&&a.angleTo(g.quaternion)<.18||(r.copy(g.projectionMatrix),o.copy(g.position),a.copy(g.quaternion),u=tf.value,h=as.value,d=wc,s.call(this,m,_,g))))},e}function uv(){const{rx:n,rz:t,deckX:e,deckZ:i,bridge:s,rise:r,run:o}=de;Zn("flag",0,-.78,0,2*n,2*t,.69,.42,.01),P("blocks",0,-.26,0,2*e-.66,1.07,2*i-.66,.46),P("rock",0,r-.115,0,2*e,.21,2*i),Zn("flag",0,r,0,2*e,2*i,1.21,.38,.016);for(let a=0;a<4;a++){const c=a%2?e:i,l=a%2?i:e,f=a%2?n:t,u=a%2?t:n;ct(0,0,0,a*Q/2,()=>{for(let g=0;g<4;g++){const p=g*.31,M=.145-g*.235,y=M-.044;P("blocks",.155,(y-.8)/2,f-p-.155,2*(u-p)-.31,y+.8,.31,1.01-g*.091),(g===0?vi:P)("rock",.155,M-.017,f-p-.155,2*(u-p)-.31,.054,.31,1.15-g*.112)}const h=s+.12;for(const g of Q1){const p=u+(g>0?.49:0)-h,M=g*(h+p/2);Zn("grass",M,.024,f+.196,p,.39,.39,.24),vi("stone",M,.046,f+.438,p,.098,.11,1.04)}const d=l-.54;P("iron",d,.162,c-.26,.28,.121,.18),P("lit",d,.15,c-.164,.235,.071,.015),zn(d,.22,c+.12,.86);const m=l-s-.24;for(const g of Q1)ct(g*(s+.12+m/2),0,c-.12,0,()=>lv(m,g));const _=f-c+.04;P("rock",0,r-.111,c+_*.5,2*s,.2,_,.98,.47),Zn("flag",0,r,c+_*.5,2*s,_,1.19,.37,.012);for(let g=0;g<2;g++){const p=r*(2-g)/3;gr(0,p,f+.04+(g+.5)*o/3,2*s+.15,o/3,p,1.19)}})}}function hv(n){const{inner:t,outer:e,north:i,south:s,bevel:r}=Ye;for(const[a,c]of[[i,i+r],[i+r,s]])Et("grass",12,Math.ceil((c-a)*2),(l,f)=>{const u=c-(c-a)*f,h=zf(u),d=(l-.5)*(e-t-2*h)+n*(e+t)/2;return[d,.091,u,d,-u,0,1,0]},.94);const o=[[t,s],[e,s],[e,i+r],[e-r,i],[t+r,i],[t,i+r]];for(const[a,[c,l]]of o.entries()){const[f,u]=o[(a+1)%o.length],h=Math.hypot(f-c,u-l);ct(n*(f+c)/2,0,(u+l)/2,Math.atan2(l-u,n*(f-c)),()=>{vi("stone",0,.058,0,h+.035,.143,.135,.96);for(const m of[.154,.22])P("wood",0,m,0,h,.032,.027,.8);const d=Math.ceil(h/.85);for(let m=0;m<d;m++)qt("wood",h*(m/d-.5),.09,0,.026,.19,.018,5)})}}function dv(n){const{rx:t,rz:e,z:i}=de;for(const r of Q1){Zn("pave",r*(Te+t)/2,0,0,Te-t+.024,Be*2+.04,1.14,.19,.041);const o=i+r*e;Zn("pave",0,0,(r*Be+o)/2,2*t,Be-r*o+.042,1.14,.19,.041),hv(r);for(const[l,f]of d2)B_(r*l,0,f);P("blocks",0,.079,r*(Be-.52),Te*2,.165,.29);const a=r<0?Ee.north:Be-.665,c=-Be+.665;P("blocks",r*(Te-.52),.079,(a+c)/2,.29,.165,a-c)}for(const[r,o]of Hc)qt("blocks",r,0,o,.674,.13,.681,12),qt("grass",r,.13,o,.556,.01,.561,12,.61);ct(0,0,i,0,uv);let s;return r=>{r&&!s&&(s=fv(n)),s&&(s.visible=r)}}const Mp=`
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
`;function pv(){const n=[];for(let i=0;i<630;i++)n.push(zt(-13,13),zt(.25,7.7),zt(-17,17));for(let i=0;i<54;i++)n.push(zt(-1.3,1.3),zt(-3.64,-1.18),zt(-46,-31));for(let i=0;i<121;i++)n.push(zt(1.9,26),zt(-3.64,-1.18),zt(-46,-40.3));const t=new un;t.setAttribute("position",new we(n,3));const e=new Dm(t,new Qn({transparent:!0,depthWrite:!1,blending:fc,uniforms:{clock:$c,daylight:la,outdoorLights:as},vertexShader:`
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
      }`}));e.layers.enable(1),yn.add(e)}function mv(n){const t=Array.from({length:8192},()=>zt(-.5,.5)),e=i=>{const s=Math.floor(i),r=i-s;return t[s&8191]+(t[s+1&8191]-t[s&8191])*r};for(let i=0;i<2;i++){const r=new xi(1,1,1400,1),o=r.attributes.position,a=[];for(let l=0;l<=1400;l++){const f=l/1400*ve,u=i?122:160,h=f*18+i*400;let d=.365+$(f*6+.7)*.048+e(h*.25)*.17+e(h)*.074+e(h*3)*.021+e(h*17)*.006;d+=.109*Math.exp(-((f-.8)**2)*11)-i*.096,o.setXYZ(l,u*q(f),u*d,-u*$(f)),o.setXYZ(l+1400+1,u*q(f),-30,-u*$(f)),a.push(1+e(h*.55)*.03)}r.setAttribute("tone",new we(a.concat(a),1));const c=new Qn({uniforms:{...n,layer:{value:i}},side:Rn,vertexShader:`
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
        ${Mp}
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
        }`});yn.add(new Ke(r,c))}}const Rc={value:new N},uu={value:0},Lo=new t4,wn=new i4,yp={value:1},_a=(n,t,e)=>An.smoothstep(e,n,t),bp=new N(.99,.56,-.62).normalize(),gv=new yt(5726834),H0={direct:new yt(7715327),sky:new yt(4821214),bounce:new yt(3242992),fog:new yt(1127513)};function _v(n){const t=Math.round(n*60)%1440;return t>=1050&&t<1380?1:0}let ql=-1;function La(n,t,e,i=!1){if(i!==La.outside){La.outside=i;const[h,d]=i?ri(0,48):[0,0];wn.target.position.set(h,0,d),wn.target.updateMatrixWorld(),t.shadowMap.needsUpdate=!0}const s=n-12,r=s*Q/13,o=$(r)*1.08,a=r*.49,c=_a(-.21,.19,o),l=1-_a(-.21,0,o),f=(1-_a(.16,.83,o))*_a(-.23,.04,o);tf.value=n,la.value=c,uu.value=f,Rc.value.set(q(a)*$(o),q(o),-$(a)*$(o)),wn.position.copy(Rc.value).multiplyScalar(64),o<0&&wn.position.copy(bp).multiplyScalar(54),wn.color.set(16774629).lerp(new yt(16746276),f).lerp(new yt(11914751),1-c).lerp(H0.direct,l),wn.intensity=7.9*_a(0,.41,o)+.65*(1-c)+.61*l,Lo.color.set(14084095).lerp(new yt(16767686),f*.41).lerp(new yt(9154278),1-c).lerp(H0.sky,l),Lo.groundColor.set(15121306).lerp(new yt(6386581),1-c).lerp(H0.bounce,l),Lo.intensity=.62+c*1.28-f*.15+1.54*l,yn.fog.color.set(16760201).lerp(new yt(13756415),1-f).lerp(new yt(1516615),1-c).lerp(H0.fog,l),yn.fog.density=.00465+f*.0035,Po.value=.035+(1-c)*1.9+f*.65,as.value=_v(n),cn.lit.emissiveIntensity=1.66*Po.value+.18,cn.skylight.emissiveIntensity=1.05+5.99*c,cn.glass.emissiveIntensity=Po.value*.335,Fr.lit.color.copy(as.value?cn.lit.color:gv),Fr.lit.emissiveIntensity=cn.lit.emissiveIntensity*as.value,Fr.glass.emissiveIntensity=cn.glass.emissiveIntensity*as.value,e_(wn,Lo),wn.position.add(wn.target.position),yp.value=.12+Po.value*.17;const u=o<0?-2:n;u!==ql&&te(u-ql)>=e&&(t.shadowMap.needsUpdate=!0,ql=u)}async function xv(n,t){const[e,i]=await Promise.all(["kloppenheim_06","evening_road_01"].map(o=>ja(o+".webp"))),s=new Qn({side:Jn,depthWrite:!1,uniforms:{direction:Rc,moon:{value:bp},daylight:la,sunset:uu,photo:{value:e},blue:{value:i}},vertexShader:`
      varying vec3 dir;
      void main(){
        dir=position;
        gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
        // Keep the sky behind the far ridge, even from the village.
        gl_Position.z=gl_Position.w;
      }`,fragmentShader:`
      varying vec3 dir;
      ${Mp}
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
      }`}),r=new Ke(new Ja(250,42,30),s);r.frustumCulled=!1,r.renderOrder=5,wn.layers.enable(1),Lo.layers.enable(1),yn.add(r,wn,Lo),mv(s.uniforms),yn.fog=new Tf(16777215,.005),wn.castShadow=!0,wn.shadow.mapSize.setScalar(t?1536:2048),Object.assign(wn.shadow.camera,{left:-29,right:29,top:29,bottom:-29,near:10,far:120}),wn.shadow.camera.updateProjectionMatrix(),wn.shadow.bias=-2e-4,wn.shadow.normalBias=.031,wn.shadow.radius=2,n.shadowMap.enabled=!0,n.shadowMap.type=Ud,n.shadowMap.autoUpdate=!1}function vv(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[r,o]of[[0,1],[.125,.68],[.25,.34],[.52,.102],[1,0]])e.addColorStop(r,"rgba(255,145,43,"+o+")");t.fillStyle=e,t.fillRect(0,0,128,128);const i=new Qn({transparent:!0,depthWrite:!1,blending:fc,uniforms:{sprite:{value:new Rf(n)},opacity:yp,outdoorLights:as},vertexShader:`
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
      }`}),s=new xi(1,1);for(let r of[0,1,3]){const o=jf.filter(({x:f,y:u,z:h,halo:d})=>d&&(Ki(f,h)[1]>30?3:+(h<-21||u<0&&h<0))===r),a=o.flatMap(({x:f,y:u,z:h,power:d})=>[f,u,h,1.37+d*.4]),c=new s4;c.setIndex(s.index),c.setAttribute("position",s.attributes.position),c.setAttribute("uv",s.attributes.uv),c.setAttribute("centerSize",new ih(new Float32Array(a),4)),c.setAttribute("outdoor",new ih(Float32Array.from(o,f=>Number(f.outdoor)),1)),c.instanceCount=o.length;const l=new Ke(c,i);l.layers.set(r),l.frustumCulled=!1,yn.add(l)}}function Mv(n,t,e){const i=n.extensions.has("EXT_color_buffer_float"),s=new zs(1,1,{type:i?Kr:Xi,colorSpace:i?Cs:Gn,depthTexture:new Cf(1,1)}),r=new N,o=new Nt,a=new Nt,[c,l]=Os(mn.x,mn.z),f=(mn.sill+mn.top)/2,u=new N(c,to+f,l),h=new N,d=new ce;d.elements[8]=-.04,d.elements[9]=f/mn.reach,d.multiply(new ce().makeRotationY(-ti)),d.multiply(new ce().makeTranslation(-c,-u.y,-l));const m=new ce,_=new Ci(new N(-.94/2,mn.sill-f,0),new N(mn.w/2,mn.top-f,4)).applyMatrix4(d.clone().invert()),g=new t2,p=new If(-1,1,1,-1,0,1),M=new Qn({uniforms:{solar:{value:r},sunset:uu,daylight:la,aperture:{value:h},viewToBeam:{value:m},windowSize:{value:new Nt(mn.w,mn.top-mn.sill)},inPassage:{value:!1},night:{value:0},flare:{value:0},effects:{value:1},depth:{value:null},screen:{value:null},pixel:{value:o},lens:{value:a}},vertexShader:`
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
      }`});return g.add(new Ke(new xi(2,2),M)),(y,v,E)=>{const b=y.msaa?4:0;s.samples!==b&&(s.dispose(),s.samples=b),M.uniforms.effects.value=y.effects,M.uniforms.depth.value=s.depthTexture,M.uniforms.screen.value=s.texture;const R=n.domElement.width,A=n.domElement.height;s.setSize(R,A),o.set(1/R,1/A),a.y=Math.tan(e.fov*Math.PI/360),a.x=a.y*e.aspect,e.updateMatrixWorld(),M.uniforms.night.value=v.night,M.uniforms.flare.value=v.flare,h.set(0,0,0);const w=e.position.y<0&&e.position.distanceToSquared(u)<15**2&&E.intersectsBox(_);if(M.uniforms.inPassage.value=w,w){m.multiplyMatrices(d,e.matrixWorld),h.copy(u).applyMatrix4(e.matrixWorldInverse);const F=-h.z;if(F>.05){h.applyMatrix4(e.projectionMatrix);const O=Math.abs(h.x)<=1&&Math.abs(h.y)<=1;h.set(.5+h.x*.5,.5+h.y*.5,O?F:0)}else h.set(0,0,0)}r.copy(Rc.value).transformDirection(e.matrixWorldInverse);const x=-r.z,C=.5+.5*r.x/(a.x*x),L=.5+.5*r.y/(a.y*x),I=An.clamp(Math.min(C,L,1-C,1-L)*12,0,1);r.set(C,L,x>0?I:0),n.setRenderTarget(s),n.render(t,e),n.setRenderTarget(null),n.render(g,p)}}function Yl(n){const t=Math.max(0,Math.min(1,n));return t*t*(3-2*t)}function yv({x:n,z:t,floor:e}){if(e>=0||n>Pn)return;const[i,s]=ei(n,t);if(Hf(i,s)===Qo)return s-mn.z;if(g2(n,t,0))return 1/0}function bv(){let n=!1,t=0,e=0;const i=.76;return{night:0,flare:0,update(s,r,o=!1){const a=yv(s),c=a!==void 0&&a>(n||o?6.45:8.05);o?(t=Number(c),e=0):c?(e=0,t=Math.min(1,t+r/.26)):a!==void 0&&(n||e>0)?(e=Math.min(i,e+r),t=Math.max(0,Math.min(1,(.43-e)/.28)),e===i&&(e=0)):(e=0,t=Math.max(0,t-r/.22)),n=c;const l=Yl(t),f=Yl(e/.25)*(1-Yl((e-.25)/(i-.25))),u=l!==this.night||f!==this.flare;return this.night=l,this.flare=f,u}}}const hs=[-1,1],Wi=3.76;function hu(n,t,e,i){qt("iron",n,e,t,.014,Wi-e,.014,6),qt("iron",n,e-.01,t,.097,.17,.06,12),qt("iron",n,e-.17,t,.34,.18,.093,18),qt("iron",n,e-.2,t,.35,.036,.35,18),qt("lit",n,e-.208,t,.31,.012,.31,18),qt("lit",n,e-.29,t,.054,.087,.084,12),zn(n,e-.27,t,i)}function rd(){for(let n=0;n<7;n++){let t=-1.64;for(;t<1.64;){const e=n%2&&t===-1.64?.49:zt(.8,1.25),i=t+e>1.26?1.64:t+e;ji("rock",(t+i)/2,.24+n*.48,-3.43+zt(0,.003),i-t-.009,.472,zt(.73,1.06),2,2),t=i}}}const Sp=new Map;function Sv(n,t=!1,e=!1){const[i,s]=ei(n.x,n.z);for(const[r,o]of Sp){const a=r.opening,c=Math.max(0,Math.abs(i-a.x)-a.w/2),l=Math.min(1,Math.max(0,(1.53-Math.hypot(c,s-a.z))/1.01)),f=r===ps[3]?t?0:e?1:l:l,u=-r.side*(a.w+.087)*f*f*(3-2*f);o.position.set(u*Math.cos(ti),0,-u*Math.sin(ti))}}function od(n,t,e,i){for(let s=0;s<=i;s++){const r=n+e*(s/i-.5),o=s===0||s===i?.067:.034;P("iron",r,1.32,t,o,2.56,o,.76,.41),P("iron",r,.291,t,.049,.415,.054,1.07)}for(const s of[.081,.526,1.031,1.52,2.012,2.548]){const r=s===.526?.139:s===.081||s===2.548?.086:.04;P("iron",n,s,t,e+.04,r,.065,.87,.34)}}function wv(n){const t=n.bars.x-n.x,e=n.opening.x-n.x;od(t,0,n.bars.w,8);const i=A_(ps.indexOf(n),()=>{od(e,-.101,n.opening.w,6),P("iron",e+n.side*.506,1.12,-.041,.12,.216,.058,1.07)});Sp.set(n,i),P("iron",0,2.595,-.044,3.21,.075,.215,.69,.35),P("rock",0,.023,0,3.18,.046,.28,1.09,.28),P("stone",0,3.192,0,3.29,1.133,.396,2.82,.239),P("wood",0,2.651,0,3.22,.11,.457,1.48,.27),P("wood",0,3.212,.204,3.25,.033,.023,1.37,.41)}function Ev(n){const t=ps.includes(n),e=n===ki?.073:n===Qo?.08:t?.16:n===tr?.18:.27,i=t?-.56*n.side:0,s=n===tr?Bo.x:n.x+i,r=n===tr?Bo.z:n.z;Et(n===ki?"sandstone":t?"rock":"flag",Math.ceil(n.w/e),Math.ceil(n.d/e),(o,a)=>{const c=n.x+n.w*(o-.5),l=n.z+n.d*(.5-a),f=(c-s)**2+(l-r)**2;let u=.88;if(n===ki){const h=l-ps[0].front.z,d=(c-1.6)%3.6-1.8,m=Math.exp(-(d*d*.39+h*h*.267)),_=Math.sin((d+h*.43)*Q/(.23+h*.022))**2,g=Math.exp(-((h-.88)**2)*62)+Math.exp(-((h-1.959)**2)*23);u=1.86+2.06*m+.743*Math.exp(-.41*(l-n.z)**2),u*=1-(.67*(1-_)+.42*g)*Math.exp(-.34*h)*Math.min(1,1.38*Math.abs(d+.967)),u*=.7+.3*Math.min(1,Math.min(a,1-a)*12),u*=1-.62*Math.exp(-((c-ko.x)**2*.68+(l-ko.z)**2*2.4))}if(t){const h=Math.min(o,a,1-o,1-a);u=(.48+4.5*Math.exp(-1.45*f))*Math.min(1,h*6.3)}return n===tr&&(u+=3.6*Math.exp(-.77*f)*(1-Math.exp(-6.5*f))),[c,0,l,c,-l,0,1,0,u]},n===ki?"#ffdcac":t?"#e6d2bf":"#e5eaff")}function Tv(n){ct(n.front.x,0,n.front.z,0,()=>{wv(n),rd();for(const t of hs)ct(-t*1.8,0,-1.8,-t*Q/2,rd),P("rock",t*1.56,.083,-1.84,.106,.166,3.2,.69,.42);if(P("rock",0,.083,-3.34,3.2,.166,.12,.69,.42),P("brick",0,3.46,-1.8,3.37,.3,3.48,.47,.77),hu(-.7*n.side,-2.21,2.89,n.wada?2.7:1.87),!n.wada){const t=1.19*n.side;qt("iron",t,.02,-2.91,.116,.102,.188,14,1.22),qt("shade",t,.123,-2.91,.164,.005,.164,14)}})}function wp(n,t){ct(n.x,0,n.z,t,()=>{for(const e of hs)P("door",.224*e,.48,-.204,.053,.96,.059,1.39,.21),P("door",.224*e,.219,.204,.053,.438,.059,1.39,.21),P("door",.224*e,.175,0,.039,.053,.42,1.21);for(const e of[.69,.85])P("door",0,e,-.203,.47,.112,.041,1.28,.16);P("door",0,.447,0,.52,.068,.48,1.62,.16),P("wood",0,.398,0,.48,.07,.416,1.23)})}function Av(){ct(ko.x,0,ko.z,Q,()=>{const{w:n,d:t}=ko;P("door",0,.78,0,n,.091,t,1.31,.2),P("wood",0,.67,0,n-.17,.144,t-.14,.76,.24);for(const e of hs){for(const i of hs)P("door",e*(n/2-.17),.34,i*.39,.136,.68,.133,1.38,.28);P("door",e*(n/2-.17),.19,0,.083,.092,.8,1.13)}P("wood",-.91,.47,0,.6,.38,.87,1.13,.23);for(const e of[.38,.56])P("door",-.91,e,.453,.57,.151,.041,1.43,.2),P("gold",-.91,e,.501,.128,.032,.066);ct(.16,.83,.054,.14,()=>{P("wood",0,.013,0,.53,.028,.354,.72);for(const e of hs)P("stone",e*.126,.043,0,.241,.034,.319,3.7)});for(let e=0;e<3;e++)ct(-.65,.831+e*.011,-.037,-.37+e*.24,()=>P("stone",0,0,0,.34,.01,.29,2.5));qt("iron",.98,.83,-.13,.17,.062,.13,16,1.41),qt("gold",.98,.89,-.13,.039,.44,.021),qt("lit",.98,1.23,-.13,.112,.11,.08,14),qt("iron",.98,1.28,-.13,.24,.19,.076,18,1.42),qt("gold",.98,1.28,-.13,.247,.019,.239,18),zn(.98,1.18,-.13,1.44)}),wp(_2,.26)}function Rv(){for(const{x:n,z:t,w:e,d:i}of qc){P("brick",n,Wi/2,t,e,Wi,i,1.53,.23,1.71),P("rock",n,.116,t,e+.051,.232,i+.051,.89,.22),P("door",n,3.48,ki.z,.29,.54,ki.d,.54,.51);for(const s of[-45.9,-40.5])P("door",n,3.1,s,.34,.25,.89,.52,.31),P("iron",n,3.26,s,.365,.59,.091,.58);n>2&&n<19&&P("blocks",n,1.59,-40.18,.38,3.18,.28,.73,.46)}for(const n of ps)Tv(n);for(let n=0;n<8;n++)P("wood",ki.x,3.64,-40.56-n*.74,ki.w,.189,.13,.42,.73);for(const n of ps)zn(n.x,2.86,n.front.z+.875,2.74,!1),zn(n.x+.48,2.237,n.front.z-.93,2.53,!1);for(const n of[3.4,10.6,17.8])hu(n,ki.z,3.19,4.64);for(const n of[3.83,12.4,16])ct(n,0,-40.66,Q,()=>$i(0,1.93,0,.96,1.69,!0));Av()}function Cv(){ct(19.6,0,ki.z,-Q/2,()=>Je(1.1,1.97,.94,Wi,.34,"wall",.85,.17,"blocks"));for(const n of[-44.42,-41.98])P("blocks",19.6,1,n,.49,2,.26,.8,.34);ct(tr.x,0,tr.z,-Q/2,()=>{for(const n of[-2.92,-1.14,1.14,2.92])P("door",n,3.54,0,.23,.42,tr.w,.61,.6),P("blocks",n,1.7,-3.05,.39,3.4,.38,.78,.36),P("rock",n,3.21,-3,.48,.22,.48,.65);for(const n of[-2,2])$i(n,1.98,-2.86,.81,1.25,!0)}),hu(Bo.x,Bo.z,2.84,4.8),wp(Bo,-1.91)}function Pv(){const{x:n,z:t,w:e,sill:i,top:s}=mn,{d:r}=Ts,o=(i+s)/2;P("wall",Ts.x,i/2,t,Ts.w,i,r,.86,.17),P("wall",Ts.x,(s+Wi)/2,t,Ts.w,Wi-s,r,.86,.22);for(const a of hs){const c=Ts.x+a*Ts.w/2,l=n+a*e/2;P("wall",(l+c)/2,o,t,Math.abs(c-l),s-i,r,.86,.12),P("rock",l+a*.049,o,t+r/2,.098,s-i,.09,1.16)}P("rock",n,i-.047,t+.077,e+.29,.094,.38,1.34,.09),P("rock",n,s+.047,t+.08,e+.22,.106,.27,1.04,.09),ji("skylight",n,o,t-.119,e,s-i);for(const a of hs)qt("iron",n+a*e/6,i,t+.048,.02,s-i,.02,8,.42,!1)}function Dv(){for(const t of[gi-1.17,-37.55,-40.18,-44.9])ct(In,0,t,0,()=>Je(.66,1.94,.43,3.76,.19,"wall",.53,.083,"blocks"));const n=Qo.z-Qo.d/2;ct(In,0,(gi+n)/2,0,()=>Je(Se+.005,2.03,.51,Wi,gi-n,"brick",.42,0)),P("rock",In,.001,gi,2*Se,.024,.16,.45,.25),ct(In,0,gi,0,()=>Je(Se,1.745,.473,Wi,.16,"blocks",.34,.061,"brick")),Pv(),ct(se.x,0,se.z,-Q/2,()=>{P("wall",0,3.12,0,se.d,1.28,.32,.85,.45),P("blocks",0,2.59,0,se.d+.5,.295,.5,.91,.35);for(const t of hs)P("blocks",t*(se.d/2+.12),1.23,0,.26,2.46,.48,.93,.39);P("rock",0,.017,0,se.d,.034,.38,.93,.47)})}function Lv(){ct(se.x,to,se.z,-Q/2,()=>{const n=se.d,t=2.46,e=1.49,i=1.79,s=.68;P("door",0,e/2,0,n,e,.142,.89,.24),P("door",0,(t+i)/2,0,n,t-i,.142,.89,.24);for(const r of hs)P("door",r*(n+s)/4,(e+i)/2,0,(n-s)/2,i-e,.142,.89,.23),P("iron",r*(s/2+.037),1.64,0,.074,.32,.189,1.04),P("iron",r*(n/2-.057),t/2,0,.109,t,.176,1.48,.32);for(const r of[e-.042,i+.042])P("iron",0,r,0,s+.158,.084,.187,1.04,.25);for(const r of[.14,.85,2.21]){P("iron",0,r,0,n,.132,.183,1.27,.36);for(const o of[-.78,-.41,0,.41,.78])P("iron",o,r,0,.044,.044,.209,2.43)}for(const r of hs){for(const o of[1.005,1.28])P("iron",-.665,o,r*.106,.057,.053,.107,1.67);qt("iron",-.665,1.005,r*.155,.028,.278,.028,8,2.4)}})}function Uv(){ct(0,to,0,0,()=>{for(const n of x2)Ev(n),n!==Qo&&!ps.includes(n)&&P("brick",n.x,Wi+.11,n.z,n.w,.22,n.d,.62,.75);for(const n of Vf){const{x:t,z:e,w:i,d:s}=n;n!==Ts&&P("wall",t,Wi/2,e,i,Wi,s,.86,.51),P("blocks",t,.131,e,i+.103,.26,s+.103,.73,.57)}Dv(),Rv(),Cv()})}const Gr=[-1,1],ii=3.36,ad=.84;function Iv(){ct(Vt,Ue,fe.z,0,()=>{const{half:n,height:t}=fe,e=1.394,i=Of.span/2-e;for(const o of Gr){P("rubble",o*(e+i/2),De/2,.17,i,De,.34,1.28,.35),P("wood",o*(e-.035),1.51,.057,.118,3.02,.24,ad),P("wood",o*(n+.043),t/2,.034,.106,t+.084,.208,ad);const a=o*(e+n)/2;P("door",a,t/2,0,e-n,t,.084,1.31,.28);for(const c of Gr){for(const l of[.096,.58,1.42])P("wood",a,l,c*.071,e-n,.058,.049,.78);P("wood",a,t/2,c*.066,.034,t,.044,.98)}P("rubble",o*(Wn+e)/2,ii/2,-.105,Wn-e+.04,ii,.21,1.05,.33)}vi("blocks",0,.015,.184,2*e,.076,.53,1.45),P("wood",0,t+.039,0,2*e,.121,.22,1.04);const s=t+.085,r=3.132;Et("transom",8,3,(o,a)=>[e*(2*o-1),s+(r-s)*a,0,o,a,0,0,1]);for(const o of[-n,0,n])P("wood",o,(s+r)/2,0,.071,r-s,.139,.74);P("wood",0,s+.514,0,2*e,.061,.131,.74),P("wood",0,r,0,2*e,.087,.205,.84),P("rubble",0,(De+r)/2,.165,2*e,De-r,.34,.84,.38),Je(e,2.53,.607,De,.15,"brick",1.02,.068,"brick",!0,1.55),zn(0,1.76,-.96,2.57,!1);for(const o of Gr)zn(o*.58,s+.25,.32,.063,!1)})}function Nv(n){const{half:t,height:e}=fe;ct(Vt+n*t/2,Ue,fe.z,0,()=>{P("door",0,e/2,0,t-.004,e,.097,4.74,.181);for(const i of Gr){for(const r of Gr)P("wood",r*(t/2-.037),e/2,i*.062,.071,e,.071,.69,.29),P("wood",r*(t/2-.082),e/2,i*.054,.018,e,.029,1.74),P("wood",r*.037,e/2,i*.054,.014,e,.031,1.82);P("wood",0,e/2,i*.061,.059,e,.06,.72,.26);for(const[r,o]of[[.092,.17],[.54,.081],[1.398,.063],[e-.049,.088]])P("wood",0,r,i*.069,t-.055,o,.06,.83,.21),r<e-.1&&P("wood",0,r+o/2,i*.06,t-.1,.017,.033,1.49);const s=-n*(t/2-.065);P("iron",s,1.085,i*.109,.068,.223,.024,1.42);for(const r of[1.012,1.158])P("gold",s,r,i*.131,.023,.032,.072,1.83);qt("gold",s,1.012,i*.162,.014,.146,.014,10,1.81)}for(const i of[.21,1.22,1.91])qt("iron",n*t/2,i,0,.024,.117,.024,8)})}function ef(n,t,e,i,s=!0){Et(s?"opal":"clay",12,8,(r,o)=>{const a=r*ve,c=(o-.5)*Q,l=q(a)*$(c),f=q(c),u=$(a)*$(c);return[n+i*l,t+i*f,e+i*u,r,o,l,f,u]},s?1:1.43)}function du(n){P("iron",0,0,.026,.108,.34,.059,1.18);for(const t of Gr)ct(t*.045,t*.079,.04,t*.61,()=>{Et("iron",12,6,(e,i)=>{const s=(e*1.21-.595)*Q,r=i*ve,o=.109+.014*$(r);return[.014*q(r),-.01-o*$(s),.096+o*q(s),e,i,q(r),-$(s)*$(r),q(s)*$(r)]}),qt("iron",0,0,.2,.036,.069,.08,10,1.21),qt("gold",0,.061,.2,.073,.011,.073,12,.76),ef(0,.14,.2,.098,n>0)});n&&zn(0,.136,.209,n)}function Fv(){Et("shade",32,8,(n,t)=>{const e=n*ve,i=t*.246,s=.053*(1-t*t)+.005*$(e*12)*q(t*Q);return[i*q(e),i*$(e),.019+s,i*q(e),i*$(e),t*q(e)*.5,t*$(e)*.5,1,1+.34*$(e*12)]},.72);for(const n of[.182,.222,.249])Et("gold",32,6,(t,e)=>{const i=t*ve,s=e*ve,r=n+.009*$(s);return[r*q(i),r*$(i),.075-.053*(n/.25)**2+.009*q(s),t,e,$(s)*q(i),$(s)*$(i),q(s)]},.21)}function zv(){const n=ii-.727;qt("iron",0,n,0,.024,ii-n,.024,10);for(const t of[n-.127,n+.036])qt("shade",0,t,0,.359,.054,.359,24,.38,!1),qt("gold",0,t+.031,0,.361,.009,.36,20,.75,!1);qt("iron",0,n-.247,0,.048,.36,.11,10,1.3),ef(0,n-.269,0,.115);for(let t=0;t<16;t++){const e=ve*t/16;qt("shade",.352*q(e),n-.186,.352*$(e),.014,.325,.016,6,.29,!1)}for(let t=0;t<8;t++)ct(0,0,0,ve*t/8,()=>{P("iron",0,n-.097,.197,.024,.041,.454),qt("iron",0,n-.1,.421,.028,.061,.083,8),ef(0,n+.05,.421,.078),t%2||Et("iron",6,1,(e,i)=>{const s=e*ve;return[.012*q(s),n+.073+.377*i,.353-.32*i+.012*$(s),e,i,q(s),$(s)*.7,$(s)]})});zn(0,n-.029,0,3.12,!1),zn(0,1.19,0,1.98,!1)}function Ov(){const{pier:n,thickness:t,wall:e,rise:i,tread:s}=Us,r=on[0],o=on.at(-1),a=r-o,c=(r+o)/2,l=n+t/2,f=fe.z-Bi;Zn("flag",Vt,.002,(fe.z+Bi)/2,Wn*2,f,2.41,.17,.026),P("brick",Vt,ii+.09,(fe.z+Bi)/2,2*e+.24,.18,f,.92,.44);for(const u of Gr){ct(Vt,0,c,0,()=>{const h=e-zo;P("rubble",u*(e+.134),ii/2,0,.268,ii,a+t,1.52,.24,1.48),P("rubble",u*(e-h/2+.008),(i-.085)/2,0,h-.016,i-.085,a-t,1.3,.32,1.42),P("blocks",u*(e-h/2),i-.042,0,h+.041,.086,a-t,1.67,.32),Zn("sandstone",u*(e-h/2),i+.004,0,h,a-t,1.09,.18)});for(const[h,d]of[[r,fe.z],[o,Bi+(u>0?.28:0)]])P("rubble",Vt+u*(e+l)/2,ii/2,h,e-l,ii,t,1.2,.32,1.45),P("rubble",Vt+u*(Wn+.123),ii/2,(h+d)/2,.246,ii,Math.abs(d-h),1.16,.29,1.38);for(const[h,d]of on.entries())ct(Vt+u*n,0,d,-u*Q/2,()=>{Zf("rubble",0,0,t,ii,t,1.88,1.42),P("rock",0,.131,0,t+.092,.262,t+.084,1.2,.24),vi("blocks",0,.336,0,t+.064,.145,t+.068,1.3),(h===1||h===2)&&ct(0,1.803,t/2+.015,0,Fv)});for(const[h,d]of Va.entries()){const m=(on[h]-on[h+1]-t)/2;ct(Vt+u*n,0,d,-u*Q/2,()=>Je(m,2.104,1.02,ii,t,"rubble",1.89,.136,"brick",!0,1.71)),ct(Vt+u*(zo-s/2),0,d,-u*Q/2,()=>gr(0,i/2,0,1.12,s,i/2+.02,1.67)),h!==1?ct(Vt+u*(e-.006),2.252,d,-u*Q/2,()=>du(2.86)):zn(Vt+u*(e-.69),2.28,d,1.13,!1)}}ct(Vt,0,o,0,()=>Je(zo,1.954,1.194,ii,t,"rubble",1.77,.145,"brick",!0,1.72)),ct(Vt,0,c,0,zv)}function kv(){P("rock",0,1,.014,2*.465,1.92,.022,.106,.23);for(const[e,i,s,r]of[["rock",.465,.033,.106],["stone",.465+.012,.055,4.6]])Et(e,20,1,(o,a)=>{const c=Q*(o-.5),l=i*(e==="rock"?a:.931+.104*a);return[l*q(c),1.934+l*$(c),s,o,a,0,0,1]},r);for(const e of[-1,1]){P("stone",e*.465,1.934/2,.059,.063,1.934+.028,.067,4.41,.32),P("stone",e*.215,.362,.038,.415,.635,.034,2.26,.26);for(const i of[1.012,1.39])P("stone",e*.226,i,.053,.427,.018,.026,2.7);for(const i of[.141,.601])P("stone",e*.226,i,.067,.34,.028,.02,2.86)}P("stone",0,.975,.06,.055,1.934,.048,4.56,.212);for(const e of[.066,.693,1.68,1.934])P("stone",0,e,.06,2*.465,.061,.062,3.91,.26);P("rock",0,.025,.067,1.09,.053,.151,2.48)}function Bv(){P("shade",0,.788,.024,1.046,1.576,.045);for(let n=0;n<6;n++){const t=(n-2.5)*.159;P("stone",t,.753,.063,.154,1.466,.059,3.7+.81*$(n*2),.32);for(const e of[.194,1.195])Et("iron",10,2,(i,s)=>{const r=ve*i,o=.033*s;return[t+o*q(r),e+o*$(r),.111-s*s*.018,i,s,0,0,1]},.36)}for(const n of[-1,1])P("rock",n*.512,.757,.056,.067,1.515,.117,3.82);P("door",0,1.593,.057,1.164,.152,.134,1.61),P("rock",0,1.514,.095,1.064,.045,.063,3.57)}function Hv(){P("shade",0,1.221,.014,.571,1.452,.027,.38);for(const n of[-1,1])P("rock",n*.304,1.24,.038,.082,1.611,.076,2.97);for(const n of[.489,1.986])P("stone",0,n,.053,.713,.08,.113,3.54);for(let n=-1;n<=1;n++)P("iron",n*.151,1.221,.041,.024,1.427,.027,.83);for(let n=0;n<5;n++)P("iron",0,.61+n*.31,.049,.567,.022,.024,.83)}function Vv(n,t,e){const i=e-t,s=Math.round(i/.196),r=n*(Se-.084);for(const o of[.09,.709,1.481,2.23])P("wood",r+n*.033,o,(t+e)/2,.069,.067,i+.055,.52,.39);for(let o=0;o<=s;o++){const a=t+i*o/s,c=o%8===0?.048:.026;P("stone",r,1.155,a,c,2.18,c,3.36,.49)}}function Gv(){const[n,t]=is,e=Pn-n;ct(n,0,t,0,()=>{Zn("flag",0,.002,0,2*Se,2*Se,.39,.227),P("rubble",-Se-.12,1.26,0,.24,2.58,2*Se,1.81,.25),P("rubble",0,1.26,-Se-.12,2*Se,2.58,.24,.87,.22),P("brick",0,2.537,0,2*Se,.153,2*Se,.29,.27),ct(-Se,0,0,Q/2,kv),ct(-Se,0,1.384,Q/2,Bv);for(const i of[e-1.19,e-3.252])ct(i,0,Se,Q,Hv);for(const i of[e-1.81,e-4.211])ct(i,0,-Se,0,()=>{P("door",0,1.076,.011,.765,2.152,.018,.64,.37);for(const s of[-1,1])P("rock",s*.414,1.077,.041,.103,2.156,.081,1.763,.26);P("rock",0,2.147,.04,.927,.113,.086,1.747)});for(const i of[-1,1])P("rock",(e+Se)/2,.093,i*(Se-.029),e-Se,.186,.059,.65,.31),Vv(i,2.102,Xr[1]-t-.143)})}const oi=[-1,1],Kn=3.36;function nf(n,t,e,i,s=.86){Zn("flag",n,.002,t,e,i,s,.21,.022)}function ss(n,t,e,i,s=Kn,r=.86){P("rubble",n,s/2,t,e,s,i,r,.38),P("blocks",n,.122,t,e+.054,.244,i+.054,r*.73,.46),P("rock",n,.269,t,e+.07,.05,i+.07,r*.86,.53)}function Wv(){const n=Oi-an,t=an+n/2;nf(t,pe,n,2*zi,2.38),P("brick",t,Kn+.098,pe,n,.196,2*zi,.77,.48);const e=Oi-Vt-Wn;for(const a of oi)ss(Oi-e/2,pe+a*(zi+.14),e,.28);ss(Oi+.15,pe,.3,zi*2+.51);for(let a=0;a<3;a++){const c=Vt+Wn+a*2.53;ct(c,0,pe,Q/2,()=>Je(zi,1.94,.912,Kn,.297,"wall",1.02,.137,"blocks"))}for(const a of[Vt+Wn+1.48,Oi-1.5])ct(a,1.85,Bi-.29,Q,()=>$i(0,0,0,.77,1.7,!0));const i=We.x-We.half,s=We.x+We.half,r=dn.x-dn.half,o=(s+r)/2;ss((an+i)/2,nn-.16,i-an+.02,.32),ss((Vt+Wn+dn.x+dn.half)/2,nn-.16,Vt+Wn-dn.x-dn.half,.32),P("door",o,Kn/2,nn-.033,r-s+.02,Kn,.291,1.39,.25);for(const a of[.185,2.97])P("wood",o,a,nn-.033,.35,.157,.354,1.42);for(const a of[i+.06,s-.03]){for(const c of[.08,1.46])P("wood",a,.51-c*.293,nn-c,.089,1.02+c*.586,.091,1.47);for(const c of[.56,.94])P("door",a,c,nn-.96,.103,.085,1.91,1.52,.29)}ct(We.x,0,nn,0,()=>sf(0,.94,-1.72,1.52,2.08))}function sf(n,t,e,i,s){qt("iron",n,t+.126,e,.013,i,.013,8),qt("iron",n,t+.093,e,.103,.091,.049,10),qt("opal",n,t-.095,e,.108,.19,.076,10),qt("gold",n,t-.13,e,.078,.036,.126,10);for(const r of oi)qt("iron",n+r*.113,t-.116,e,.012,.221,.009,6);zn(n,t,e,s)}function pu(n,t,e,i=3.19){const s=Math.ceil(2*n/.108),r=2*n/s,o=(a,c,l,f,u)=>Et(a,1,Math.ceil(t/.31),(h,d)=>{const m=c-l*h;return[m,i+f-d*e,-d*t,m*.74,d*t,0,-1,e/t]},u);o("shade",n,2*n,.012,.19);for(let a=0;a<s;a++)o("door",n-a*r,r-.008,0,1.41+.37*$(a*4))}function rf(n,t,e=!1){const i=t*.31,s=t*Ra;P("blocks",0,-.097,.055,2*n+.012,.206,.11,.89,.26);for(let r=0;r<t;r++){const o=-(r+1)*Ra,a=-(r+.5)*.31,c=e?Math.max(.01,1-r/21):1;gr(0,o,a,2*n+.015,.31,.222,1.48*c,!0)}for(const r of oi)for(let o=0;o<2;o++){const a=o?.199:Kn+.21;Et(o?"blocks":"rubble",t,16,(c,l)=>{const f=r===1?1-c:c,u=-s*f+(o?-.005:-.2)+a*l;return[r*(n-o*.04),u,-i*f,f*i*1.42,(u-1.6)*1.42,-r,0,0,e?Math.max(.01,1.47-f*2.1):1.62]})}if(!e){pu(n,i,s);for(const r of oi){const o=r<0?4:t-3;ct(r*(n-.013),2.12-o*Ra,-o*.31,-r*Q/2,()=>du(r<0?1.87:0))}ct(n-.009,0,-1.58,-Q/2,()=>{P("wall",0,1.01-.625,.013,2*.234,1.25,.02,.34,.2),Et("wall",14,2,(a,c)=>{const l=(a-.5)*Q;return[.234*q(l),1.01+c*.32*$(l),.021,a,c,0,0,1]},.3),ct(0,0,.018,0,()=>Je(.234,1.01,.32,1.01+.375,.043,"rubble",1.04,.053,"brick"));for(const a of oi)P("brick",a*(.234+.028),1.01-.625,.033,.056,1.25,.075,1.31,.25);P("rock",0,1.01-1.26,.046,.621,.055,.13,1.34)});return}Et("brick",16,t,(r,o)=>{const a=Q*(r-.5);return[-n*q(a),2.32+.681*$(a)-s*o,-i*o,r*n*3.14,o*i,q(a),-$(a),.48,e?Math.max(.01,.79-o):.72]})}function Xv(){ct(We.x,0,nn,0,()=>{Je(We.half,2.32,.681,Kn,.095,"rubble",.39,.079,"brick"),rf(We.half,25,!0)});const n=We.end-1.41;Zn("flag",We.x,-4.35,n+.705,2*We.half,1.41,.024,.37),P("shade",We.x,-4.35+1.5,n,We.half*2+.4,3.56,.21,.014);for(const t of oi)P("wall",We.x+t*(We.half+.09),-4.35+1.5,n+.697,.18,3.51,1.536,.01);P("shade",We.x,-4.35+2.95,n+.69,We.half*2+.13,.31,1.48,.01),ct(dn.x,0,nn,0,()=>{const{half:t,steps:e,rise:i,tread:s}=dn,r=nn-dn.end,o=e*i,a=e*s;for(let l=0;l<e;l++){const f=(l+1)*i,u=-(l+.5)*s;gr(0,f,u,t*2,s,f,1.9)}const c=5.04;Zn("flag",0,o,-(r+a)/2,2*t,r-a,1.14,.22,.022);for(const l of oi){const f=l>0?.32:0;P("rubble",l*(t+.07),Kn/2,-(c+f)/2,.144,Kn,c-f,1.63,.223,1.46),P("wall",l*(t+.07),Kn/2,-(r+c)/2,.144,Kn,r-c,.12,.38)}pu(t,r,0,Kn-.07);for(const l of[0,2.7,c])P("wood",0,Kn-.12,-l,2*t,.174,.147,1.14);sf(-.063,2.721,-1.26,.54,2.95),sf(-.253,2.58,-4.158,.61,1.79),ct(t-.031,1.925,-2.584,-Q/2,()=>{P("shade",0,0,0,.911,1.62,.032);for(let l=-9;l<=9;l++)P("door",0,l*.08,.033,.87,.051,.059,1.38,.274);for(const l of oi)P("wood",l*.482,0,.041,.072,1.774,.107)}),ct(0,o,-c,0,()=>{for(const f of oi)P("rubble",f*(.525+t)/2,1.4,0,t-.525,2.8,.297,1.53,.24);Je(.525,1.68,.56,2.8,.292,"rubble",1.59,.122,"brick")}),P("shade",0,1.64,-r,2*t+.07,3.53,.19,.03)})}function qv(){ct(Is,-2.088,pe,0,()=>{const n=Vc-aa;nf(0,0,n,sn*2),ss(0,-sn-.12,n,.24),ct(n/2,0,0,Q/2,()=>pu(sn,n,0)),ct(0,0,sn+.109,Q,()=>Je(.69,1.72,.561,3.22,.236,"wall",1,.101,"blocks"));for(const i of oi)ss(i*(n/2+.69)/2,sn+.11,n/2-.69,.229,3.22);ct(-.26,2.062,-sn+.012,0,()=>du(1.46));const{half:t,depth:e}=Oo;ct(0,0,sn+e/2,0,()=>{nf(0,0,t*2,e);for(const i of oi)ss(i*(t+.12),0,.24,e+.23,2.92),ss(i*(t+n/2)/2,-e/2+.126,t-n/2,.228,2.92);ss(0,e/2+.113,2*t,.23,2.92),P("brick",0,2.982,.006,2*t,.15,e-.012,.78,.442);for(const i of[-.946,0,.946])P("door",0,2.797,i,t*2,.18,.19,.69,.4);ct(.823,1.87,e/2-.325,Q,()=>$i(0,0,0,.83,2.35,!0))})})}function Yv(){ct(an,0,pe,Q/2,()=>{for(const n of oi)ss(n*(zi+sn)/2,0,zi-sn+.02,.36,Kn);Je(sn,2.12,.94,Kn,.36,"rubble",1.63,.119,"brick"),rf(sn,12)}),qv(),ct(aa,-2.088,pe,Q/2,()=>rf(sn,13)),ct(Pn,-4.35,pe,Q/2,()=>{Je(Se,1.73,.532,3.26,.32,"blocks",.6,.101,"brick");for(const n of oi)P("wall",n*(sn+Se)/2,1.54,0,sn-Se+.02,3.2,.314,.65,.37)})}function jv(){const[n,t]=is,e=Se,i=Pn-n;cd([{x:Pn,z:t,rx:0,rz:-1},{x:n+e,z:t,rx:0,rz:-1}],0),Gv(),ct(Xr[0],0,Xr[1],Q,$v);const s=Ga.map(([r,o],a)=>{const c=Gc*a/(Ga.length-1);return{x:r,z:o,rx:-$(c),rz:-q(c)}});cd([{x:n,z:t+e,rx:-1,rz:0},...s],i+e)}function $v(){Je(Se,1.745,.473,2.6,.131,"blocks",.234,.049,"brick")}function cd(n,t){for(let e=1;e<n.length;e++){const i=n[e-1],s=n[e],r=t===0,o=r||e===1,a=Math.hypot(s.x-i.x,s.z-i.z),c=Math.ceil(a/.32),l=(u,h,d)=>[(i.x+h*i.rx)*(1-u)+(s.x+h*s.rx)*u,d,(i.z+h*i.rz)*(1-u)+(s.z+h*s.rz)*u],f=u=>{const h=t+a*u;return .92+.8*Math.exp(-h*.63)+.85*Math.exp((h-14.58)*.63)};Et("flag",6,c,(u,h)=>{const d=(u-.5)*Se*2;return[...l(h,d,.002),d,t+a*h,0,1,0,(o?.377:1.06)*f(h)*(1-Math.abs(d)*.83)]},"#9fccef");for(const u of oi)Et(o?r&&u===-1?"stone":"rubble":"wall",c,9,(h,d)=>{const m=u===1?1-h:h;return[...l(m,u*Se,2.541*d),t+a*m,2.541*d,-u*s.rx,0,-u*s.rz,o?(r?u===-1?4.42:.846:.38)*(1.27-.53*d):f(m)*(.46+.54*(1-d))]},o?1:"#93b9df");o?Et("brick",6,c,(u,h)=>[...l(h,(1-2*u)*Se,2.46),1.32*u,h*a,0,-1,0,.258]):Et("brick",14,c,(u,h)=>{const d=(u-.5)*Q;return[...l(h,-q(d)*Se,1.79+.528*$(d)),2.38*u,t+a*h,q(d)*s.rx,-$(d),q(d)*s.rz,.42*f(h)]},"#afbacc"),t+=a}}function Kv(){ct(0,Ue,0,0,()=>{Ov(),Wv(),Yv(),Xv(),ct(0,-4.35,0,0,jv)})}function Zv(n,t){const e={light:{pixels:n?96e3:t?205e3:3e5,maxRatio:1,detail:2,msaa:!1,effects:0},auto:{pixels:n?36e4:t?79e4:144e4,maxRatio:1.25,detail:1,msaa:!1,effects:1},high:{pixels:n?169e4:t?162e4:266e4,maxRatio:n?1.2:1.75,detail:0,msaa:!n,effects:2}};return i=>e[i]??e.auto}const Cc=new yt(2.81,3.34,3.56),Pc=new yt(4.92,8.28,10.56),Go=(n,t,e)=>n+(t-n)*e,rr=(n,t,e)=>[Go(n[0],t[0],e),Go(n[1],t[1],e)],{startLeft:of,startRight:af,bend:ld,archLeft:nc,archRight:ic,rearLeft:jl,frontLeft:fd,frontRight:ud}=fr,hd=Ue+2.82,mu=1.61,Ep=1.22;function Dc([n,t],[e,i],s){const r=Math.hypot(e-n,i-t);ct((n+e)/2,0,(t+i)/2,Math.atan2(t-i,e-n),()=>s(r))}function Jv(n,t){P("shade",0,1.43,-.27,n+.12,2.9,.035),P("door",0,t+1.84/2,-.189,n,1.84,.083,4.6,.28);for(const i of[-1,1]){P("wood",i*(n/2-.035),t+1.84/2,-.115,.082,1.84,.118,6.4);for(const s of[.43,1.31])P("wood",i*n*.239,t+s,-.127,n*.38,.707,.052,5.06),P("door",i*n*.239,t+s,-.093,n*.31,.623,.05,2.8);P("gold",i*.09,t+.92,-.041,.047,.156,.073,3)}for(let i=-2;i<=2;i++)P("iron",i*n*.16,t+2.064,-.168,.029,.51,.043,3.4);P("wood",0,t+1.84/2,-.077,.066,1.84,.094,5.66),P("door",0,t+1.84,-.121,n,.125,.124,6.57),vi("rock",0,t-.05,-.09,n,.135,.37,3.85)}function dd(n,t){for(let r=0;r<10;r++){const o=t+.194*(r+1),a=-(r+.5)*.274;gr(0,o,a,n+.035,.274,.26,1.4-r*.116)}for(const r of[-1,1])P("rubble",r*(n/2+.104),1.91,-1.52,.21,3.94,2.74,.88,.46);P("rubble",0,2.05,-2.77,n+.13,4.36,.16,.69,.36),P("brick",0,3.69,-1.51,n+.16,.18,2.74,1.1)}function $l(n,t,e,i,s){Dc(n,t,r=>{const o=(i-.5)*r,a=Xf(Ki(...rr(n,t,i))[1]),c=e/2;for(const l of[-1,1]){const f=r/2-c-l*o,u=l*(r-f)/2;P("rubble",u,1.635,-.117,f,3.33,.234,Cc,.31),P("rock",u,.862,-.025,f,.034,.087,1.98)}ct(o,0,-.115,0,()=>Je(c,a+1.87,.55,3.3,.23,"rubble",Cc,.142,"brick",!1,1.48)),ct(o,0,0,0,()=>s(e,a))})}function Qv(){$l(...Ca[0],Jv),$l(...Ca[1],dd),$l(...Ca[2],dd),Dc(of,af,()=>{const n=Ki(...of)[1]-fr.archDepth;P("wood",0,hd+.11,-n/2,5.2,.205,n+.2,3.1);for(let t=-10;t<=14;t++){const e=t*.177;P("door",e,hd+.034,-n/2,.174,.068,n+.11,new yt(4.4,6.1,7.9).multiplyScalar(1+.045*(t%3)),.6,.74)}}),Dc(nc,ic,n=>{ct(0,0,.067,0,()=>Je(n/2,mu,Ep,3.44,.134,"brick",Pc,.204,"brick",!1,1.96));for(const t of[-1,1])P("rubble",t*(n/2+.076),.81,0,.15,1.67,.29,Cc,.27),P("brick",t*(n/2+.076),2.44,0,.15,1.69,.29,Pc,.34,1.96)})}function sc(n,t,e,i){Et("pave",18,14,(s,r)=>{const[o,a]=rr(rr(n,t,s),rr(e,i,s),r),c=Xf(Ki(o,a)[1]),l=1-.51*(2*s-1)**4,f=.64+1.53*Ge((o-Ee.back+2)/4);return[o,c,a,o*1.77,-a*1.77,0,1,0,l*f]},new yt(6.13,5.52,5.28))}function pd(n,t,e,i,s,r){const o=Zo[0];Et("brick",20,18,(a,c)=>{const l=1-c,f=rr(n,e,l),u=rr(t,i,l),h=Q*(a-.5),[d,m]=rr(f,u,.5+.5*q(h)),_=Go(s,r,l),g=(d+Ls)/(o.width/2),p=Ue+o.spring+o.rise*Math.sqrt(ur(0,1-g*g));let M=Go(mu,Ue+1.56,_)+Go(Ep,1.35,_)*$(h);Math.abs(g)<1.01&&(M=ur(M,p+.038));const y=u[0]-f[0],v=u[1]-f[1],E=-q(h)/Math.hypot(y,v);return[d,M,m,a*9.7,_*10.75,E*y,-$(h),E*v,.85+_*.17]},Pc),sc(n,t,e,i)}function t9(){const n=rr(af,ic,.58);sc(of,af,ld,n),sc(ld,n,nc,ic),Qv();const t=[-Ls-Zo[0].width/2-.32,Ee.south];Dc(nc,jl,e=>{Et("rubble",6,5,(i,s)=>{const r=s*Go(mu,Ue+1.56,i*.36);return[e*(i-.5),r,0,i*e,r,0,0,1,.76+.46*i]},Cc),ji("brick",0,2.48,-.021,e+.01,1.82,Pc,7,4)}),pd(nc,ic,jl,t,0,.36),pd(jl,t,fd,ud,.36,1),sc(fd,ud,[-Te-.006,Ee.north],[-Te-.006,Ee.south]);for(const e of[-1,1]){const i=e===1?Ee.south:Ee.north,s=e===1?Ee.returnX:Ee.back,r=(Ee.front+s)/2,o=Ee.front-s,a=i-e*.014,c=Ue-.008;P("rubble",-Te,c/2,a+e*fn.pier/2,fn.depth,c,fn.pier,1.88),P("blocks",r,c/2,a+e*.18,o,c,.36,1.69,.45),gr(-Ls,.194,i-e*.126,Zo[0].width-.09,.271,.202,2.43,e>0)}qt("iron",-13.19,2.567,Ee.center,.014,.84,.014,6),$i(-13.19,2.288,Ee.center,.84,2.29)}const nr=Cn.apothem,Lc=Math.tan(Q/8),Js=nr*Lc,$n=3.06,kr=4.95,na=5.48,ia=[-1,1],e9=new yt(6.9,7.74,8.36),Wo=new yt(2.73,4.94,7.35),rc=new yt(11.6,23.5,37.5),Uo=new yt(13.7,21.1,25.36),n9=[new yt(2.96,9,12.9),new yt(5.78,19.5,30.2),new yt(8.29,28.4,43.5)];function i9(){const t=$n-.22,e=1.93,i=e/4;ji("rubble",0,$n/2,0,Js*2+.004,$n,e9,11,9),P("blocks",0,.51/2,.032,Js*2-.071,.51,.116,2.68,.41);for(let s=0;s<3;s++){const r=Cn.stairDepth*(3-s)/3;P("rock",0,.51*(s+.5)/3,r/2,Cn.stairWidth,.51/3,r,2.94-s*.18)}P("shade",0,(t+.51)/2,.032,e+.16,t-.51+.08,.061),P("rock",0,.51-.03,.072,e+.21,.064,.126,2.22),P("door",0,(t+.51)/2,.064,e,t-.51,.047,Uo,.58);for(let s=0;s<4;s++){const r=(s-1.5)*i;ji("glass",r,(t+1.29)/2,.093,i-.082,t-1.39,n9[s%3]),P("wood",r,.891,.092,i-.11,.472,.027,rc),P("door",r,.891,.116,i-.155,.423,.031,Uo)}for(let s=-2;s<=2;s++)P("wood",s*i,(t+.51)/2,.118,.081,t-.51,.082,Uo);for(const s of[.51+.058,1.2,1.73,2.23,t-.04])P("door",0,s,.123,e+.12,s===1.73||s===2.23?.03:.092,.06,Uo);for(const s of ia)P("gold",s*.057,1.369,.171,.032,.224,.056,3.2),P("gold",s*.097,1.4,.205,.103,.037,.045,3.95)}function s9(){for(const n of ia)P("iron",n*.59,.208,0,.06,.422,.29,2.35),P("iron",n*.59,.595,-.13,.04,.513,.049,2.35);for(const n of[.415,.729,.825])P("door",0,n,n<.5?0:-.115,1.42,.072,n<.5?.335:.057,Uo)}function r9(n){if(n===4){const s=Ve.z-yc-.078;ct(0,0,-s/2,0,()=>Je(Js,2.74,1.94,kr,s,"brick",Wo,.16,"brick",!1,1.86));for(const r of ia)P("rubble",r*(Js+.23),1.41,-s/2,.46,2.86,s,3.5);return}n!==0&&i9();const t=1.106;ct(0,$n,-.19,0,()=>{Je(t,.53,1.06,kr-$n,.38,"brick",Wo,.234,"brick",!1,1.83);for(const s of ia)P("brick",s*(t+Js)/2,(kr-$n)/2,0,Js-t,kr-$n,.38,Wo,.29,1.83);if(ji("shade",0,.91,-.27,t*2+.11,1.94,.81),n!==0){P("door",0,.81,-.225,1.71,1.64,.069,6.72,.33);for(let s=-3;s<=3;s++)P("wood",s*.268,.794,-.163,.045,1.58,.056,6.81)}});const e=.33,i=2*(nr-e)*Lc;P("door",0,$n-.112,-.036,2*Js,.224,.89,rc),P("wood",0,$n-.152,e+.071,i,.278,.048,rc),P("door",0,$n-.26,e+.105,i,.043,.057,Uo),ct(0,$n-.038,e,0,()=>W2(i+.54,12,.83));for(const s of[-i/2,i/2])P("wood",s,$n+.38,e,.104,.86,.105,rc);for(let s=-4;s<=4;s++){const r=i*s/9;qt("iron",r,$n-.36,e,.024,.121,.019,5,3,!1),Et("lit",6,4,(o,a)=>{const c=o*ve,l=(a-.5)*Q,f=q(c)*$(l),u=q(l),h=$(c)*$(l);return[r+.042*f,$n-.393+.044*u,e+.042*h,.0625,.5,f,u,h]},5.3)}zn(0,$n-.42,e,.76)}const cf=112,or=nr-.085,Ua=3.62;function o9(n){Et("brick",cf/8,6,(t,e)=>{const i=(t-.5)*Q/4,s=e*e*(3-2*e),r=(1-s)*(2*t-1)*Js+s*or*q(i),o=nr-or*$(i);return[r,kr+e*(na-kr),o*s,(n+t)*1.52*5,e*1.52,-q(i)*s,-6*o*e*(1-e)/(na-kr),1-s+s*$(i),.88+.12*q(e*Q)]},Wo)}function a9(){function n(t,e,i,s,r,o,a){Et(t,s>.24?6:1,r>.24?6:1,(c,l)=>{const f=(e+s*(c-.5))/(or*.9),u=.462+(i+r*(l-.5))/Ua,h=(or-o)*$(u);return[h*q(f),na+(Ua-o)*q(u),-h*$(f),c*s,l*r,-q(f)*$(u),-q(u)*or/Ua,$(f)*$(u)]},a)}n("shade",0,0,.77,1.06,.047,1.35);for(const t of ia)n("wood",0,t*.509,t===1?.99:.844,.09,.093,1.28),n("wood",t*.341,0,.082,.973,.083,1.12);for(let t=-4;t<=4;t++)n("door",.064*t,0,.014,.954,.076,7.25);for(let t=-7;t<=7;t++)n("door",0,t*.064,.612,.014,.077,7.25)}function c9(){const n=i=>i*ve-Q/8;for(const[i,s,r]of[[0,.037,.064],[.086,.017,.042]])Et("brick",cf,2,(o,a)=>{const c=n(o),l=or-s*q(a*Q);return[l*q(c),na+i+a*r,-l*$(c),1.52*40*o,r*a,-q(c),0,$(c),.75]},Wo);const t=[[.48,40,10],[.83,34,8],[1.12,24,6],[1.36,14,6],[1.53,6,4],[Q/2,2,2]];let e=0;for(const[i,s,r]of t)Et("brick",cf,r,(o,a)=>{const c=n(o),l=e+(i-e)*a,f=or*$(l),u=-q(l)*or/Ua,h=1.13+.6*q(l)-.32*q(l)**8+.09*$(c*4)*$(l);return[q(c)*f,na+Ua*q(l),-$(c)*f,o*s*1.52,a*r*.76,-q(c)*$(l),u,$(c)*$(l),h]},Wo),e=i;for(let i=0;i<4;i++)ct(0,0,0,i*Q/2,a9)}function l9(){qt("shade",0,0,0,ls.r-.055,.208,ls.r-.055,8,1.28),qt("iron",0,.192,0,.973,.019,.973,8,new yt(7.4,14.2,24.9));for(let t=0;t<8;t++)ct(0,0,0,(t+.5)*Q/4,()=>{for(const[e,i,s]of[[0,.154,.256],[.256,.185,.046]]){const r=ls.r*$(Q/8)+(e?.017:0);Et("rock",3,1,(o,a)=>{const c=r-i*a,l=c*Lc*(2*o-1);return[l,e+s,c,l,c,0,1,0]},5.4);for(const o of ia){const a=o===1?r:r-i;Et("rock",3,1,(c,l)=>{const f=o*a*Lc*(2*c-1);return[f,e+s*l,a,f,e+s*l,0,0,o]},o===1?5.28:1.65)}}});const n=new yt(48,89,129);qt("iron",0,.204,0,.022,.516,.017,10,n),qt("iron",0,.403,0,.044,.062,.14,16,n),qt("iron",0,.465,0,.14,.017,.137,16,n),Et("iron",20,6,(t,e)=>{const i=ve*t,s=ve*e,r=.062+.012*$(s);return[r*$(i),.77+r*q(i),.012*q(s),t,e,$(i)*$(s),q(i)*$(s),q(s)]},n)}function f9(){ct(0,Ue,Cn.z,0,()=>{Et("pave",30,30,(n,t)=>{const e=(n-.5)*(2*nr+.4),i=Ve.z-Cn.z-t*(Ve.z-Fn),s=Math.hypot(e,i),r=1-.26*(s/nr)**2-.67*Math.exp(-(((s-ls.r)/.3)**2));return[e,0,i,e*1.48,-i*1.48,0,1,0,r]},new yt(9.4,7.56,6.88)),l9(),zn(0,2.17,0,.85,!1),zn(0,6.5,0,.76,!1);for(const[n,{angle:t}]of qf.entries())ct(0,0,0,t,()=>{ct(0,0,-nr,0,()=>{zn(0,na-.06,1.95,.215,!1),r9(n),o9(n)}),n%4!==0&&(n+1)%4!==0&&ct(0,0,0,-Q/8,()=>ct(0,0,-nr/$(Q/8)+.59,0,s9))});c9()})}function u9(){const n=Ti(1024,512,t=>{const e=t.createImageData(1024,512);let i=35;const s=()=>(i=Math.imul(16807,i)>>>0)/4294967296;for(let r=0;r<512;r++)for(let o=0;o<1024;o++){const a=4*(r*1024+o),c=o*Q/512,l=r+2.3*q(2*c+r*.027)+5*q(c+r*.11)+.5*s(),f=Math.hypot(24*q(c*.5),66*q(Q*l/128)),u=125+17*q(l*.61)+14*q(l*1.96)+15*$(f*1.7)+25*s();e.data[a]=u*1.15,e.data[a+1]=u*.69,e.data[a+2]=u*.4,e.data[a+3]=255}t.putImageData(e,0,0)});return n.wrapS=n.wrapT=cr,n}const h9=[[0,2.62,1.74,2.05,1,.67,.39],[-1.66,2.04,3.68,1.06,1,.5,.19],[1.1,1.09,.59,.45,1,.57,.18],[-1.29,1.85,2.13,.67,1,.81,.54],[0,2.41,4.22,.81,1,.67,.34],...[-1.5,-.5,.5,1.5].map(n=>[1.16,1.21,cs.d-n*.69,.29,.13,.58,1])],Ln=new yt;function d9(n,t,e,i){Ln.setRGB(.12,.127,.154);for(const[r,o,a,c,l,f,u]of h9){const h=r-n,d=o-t,m=e-a,_=h*h+d*d+m*m,g=Math.max(0,(h*i.x+d*i.y+m*i.z)/Math.sqrt(.01+_)),p=c*(.16+.84*g)/(.17+_);Ln.r+=l*p,Ln.g+=f*p,Ln.b+=u*p}const s=Math.min(vt.half-Math.abs(n),e,vt.depth-e);if(t<.71)if((e>3.55||n>.84||n<-1.04)&&Ln.multiplyScalar(.32),t<.07){const r=(n-$a.u)**2+(e-$a.d)**2;Ln.multiplyScalar((1-.72*Math.exp(-r*4))*(.44+Math.min(.56,Math.max(0,s))))}else Ln.multiplyScalar(.46+t*.72);if(n>1.69&&t<1.73&&e>.62&&e<3.53&&Ln.multiplyScalar(.38),t<.02&&Ln.multiplyScalar(.61),t>1.84&&e>4.58){const r=Math.hypot(n-.3,t-2.173);Ln.multiplyScalar(.49+.51*An.smoothstep(r,.241,.334))}return t>.775&&t<.81&&n>1.27&&Ln.multiplyScalar(.6),Ln}function Tp(n,t=!1){const e=new Map,i=new ce,s=new N,r=new N,o=new yt;function a(m,_,g,p,M,y=0){const v=i.clone();i.multiply(new ce().makeRotationY(p).setPosition(m,_,-g)),y&&i.multiply(new ce().makeRotationX(y)),M(),i.copy(v)}const c={rubble:2.42,brick:1.61,tile:3.16,walnut:1.68,door:1.64,rock:1};function l(m,_,g,p,M,y=0,v=16777215,E=0){const b=typeof _=="string"||_.isTexture||_.isMaterial?_:null;e.has(b)||e.set(b,{position:[],color:[],uv:[],indices:[],normal:[]});const R=e.get(b),{position:A,normal:w,uv:x}=m.attributes,C=R.position.length/3;o.set(b?v:_);const L=new ce().makeRotationY(y).setPosition(g,p,-M).premultiply(i);for(let I=0;I<A.count;I++){if(s.fromBufferAttribute(A,I).applyMatrix4(L),r.fromBufferAttribute(w,I).transformDirection(L),R.position.push(s.x,s.y,s.z),_.isMaterial){R.normal.push(r.x,r.y,r.z);continue}E?Ln.setScalar(E):t?Ln.setRGB(.92,.73,.58).multiplyScalar(.8+r.y*.28+r.z*.22):d9(s.x,s.y,-s.z,r),R.color.push(o.r*Ln.r,o.g*Ln.g,o.b*Ln.b),b&&R.uv.push(x.getX(I),x.getY(I))}if(m.index)for(const I of m.index.array)R.indices.push(I+C);else for(let I=0;I<A.count;I++)R.indices.push(I+C);m.dispose()}function f(m,_,g,p,M,y,v,E=16777215,b=0,R=0){const A=x=>Math.ceil(x/.16),w=b?new Bc(M,y,v,1,b):new ms(M,y,v,A(M),A(y),A(v));if(c[m]){const{uv:x,normal:C}=w.attributes;for(let L=0;L<x.count;L++){const I=Math.abs(C.getY(L))>.7,F=Math.abs(C.getX(L))>.7,O=x.getX(L)*(F?v:M)/c[m],V=x.getY(L)*(I?v:y)/c[m],G=m==="walnut"&&!I&&y>(F?v:M);x.setXY(L,(G?V:O)+_*.21,(G?O:V)*(m==="walnut"?1.85:1)+p*.37+g*.23)}}l(w,m,_,g,p,0,E,R)}function u(m,_,g,p,M,y,v=M,E=0){l(new ds(v,M,y,20),m,_,g,p,0,16777215,E)}function h(m,_,g=.008){const p=new Lf(_.map(([M,y,v])=>new N(M,y,-v)));l(new Oc(p,_.length*4,g,6),m,0,0,0)}function d(){for(const[m,_]of e){const g=new un;if(g.setAttribute("position",new we(_.position,3)),m?.isMaterial){g.setAttribute("normal",new we(_.normal,3)),g.setIndex(_.indices),n.add(new Ke(g,m));continue}g.setAttribute("color",new we(_.color,3)),m&&g.setAttribute("uv",new we(_.uv,2)),g.setIndex(_.indices);const p=m==="walnut"?u9():m?.isTexture?m:m&&cn[m].map;n.add(new Ke(g,new lr({vertexColors:!0,map:p})))}e.clear()}return{at:a,add:l,box:f,cylinder:u,cord:h,finish:d}}const Dn=2303272,p9=3553595,oc=9868691,md=13870184,ar=[-1,1];function m9(n){const{at:t,box:e}=n;function i(s,r){e("walnut",0,.731,0,s-.05,.069,r-.06,9658436,.012);for(let o=-2;o<=2;o++)e("walnut",0,.766,r*o/5,s,.06,r/5-.001,16777215,.006);e(md,0,.741,-r/2+.007,s-.01,.008,.019);for(const o of ar)e("walnut",o*(s/2-.075),.355,0,.082,.702,r-.08,14395513);e("walnut",0,.46,r/2-.055,s-.15,.476,.055,11169873)}t(ba.u,0,ba.d,0,()=>i(ba.w,ba.depth)),t(zr.u,0,zr.d,Q/2,()=>{i(zr.depth,zr.w);for(const s of ar){const r=s*1.115;e("walnut",r,.381,0,.863,.656,.596,9790279);for(let o=0;o<3;o++){const a=.171+o*.201;e("walnut",r,a,-.295,.818,.187,.067,14793363,.009),e(md,r,a,-.347,.175,.022,.043,0,.007)}}}),g9(n),_9(n)}function g9({at:n,box:t,cylinder:e,cord:i}){t(Dn,-.44,.839,4.1,1.075,.078,.578,0,.012),t(Dn,-.44,.896,4.334,1.066,.155,.126),n(-.44,.931,4.106,0,()=>{t(3620935,0,0,0,1.052,.072,.588,0,.008);for(const o of ar)t("walnut",o*.538,0,0,.04,.096,.602,15381656,.007);for(let o=0;o<14;o++){const a=(o-6.5)*.072;t(oc,a+.034,.037,.003,.001,.002,.548);for(let l=0;l<4;l++){const f=.256-.056*l,u=[10438204,6387582,4826029,15254139][l];e(1645342,a,.041,f,.021,.008),e(u,a,.058,f,.016,.03,.013),n(a,.074,f,q(o*2+l)*2,()=>t(15525588,0,0,.007,.003,.002,.012))}t(1645342,a,.04,-.137,.012,.007,.229);for(let l=0;l<8;l++)t(12239291,a-.021,.038,-.237+.028*l,.012,.003,.003);const c=-.14+.072*$(2.6*o);t(o>=12?15096126:13817037,a,.051,c,.045,.027,.041,0,.005),t(1645342,a,.066,c,.042,.002,.004);for(const l of ar)t(l===1?11968103:6697769,a+l*.012,.043,.026,.018,.011,.021);for(let l=0;l<5;l++)t(l===4?16352566:5691295,a-.019+l*.009,.039,.057,.006,.004,.009,0,0,l<2+o%4?1.8:.17)}},.225),t(p9,-.44,1.111,4.435,.612,.205,.123,0,.008);for(const o of ar){const a=-.44+o*.145;t(1645342,a,1.11,4.368,.273,.161,.016),t(16764791,a,1.11,4.356,.244,.136,.011,0,0,1.55);for(let c=-7;c<=7;c++){const l=c*.087;t(c>4?11875107:1645342,a+.147*q(l),1.013+.139*$(l),4.349,.005,c%3?.009:.022,.004)}for(let c=0;c<26;c++)t(1645342,a+(o===1?.0019:-.0012)*c,1.048+.004*c,4.347,.004,.006,.005)}for(let o=0;o<3;o++)i(Dn,[[-.44-.42+o*.04,1.03,4.366],[-.44-.55+o*.06,1.11,4.49],[-.44-1.01,.814,4.46],[-.44-1.27,.798,4.29]],.009)}function _9({at:n,box:t,cylinder:e,cord:i,add:s}){n(.536,.8,4.157,-.083,()=>{for(const o of ar)t(Dn,o*.277,.022,0,.094,.04,.26,0,.006);t(3225401,0,.187,0,.744,.327,.392,0,.018),t(Dn,0,.188,-.194,.707,.283,.046,0,.011),t(4869709,0,.188,-.223,.674,.259,.018);for(let o=0;o<14;o++)t(Dn,-.203,.079+o*.016,-.236,.218,.009,.014);t(Dn,.104,.248,-.238,.332,.105,.018),t(15575897,.104,.248,-.249,.305,.078,.011,0,0,1.72);for(let o=0;o<=30;o++)t(Dn,-.034+o*.009,.267,-.256,.002,o%5?.013:.027,.003);t(13448226,.147,.248,-.26,.005,.072,.004);for(const o of[0,.096,.225]){const a=o>.2?.059:.03;s(new ds(a,a,.061,24).rotateX(Q/2),Dn,o,.126,-.257),s(new ds(a*.83,a*.83,.006,24).rotateX(Q/2),oc,o,.126,-.291),t(Dn,o,.126+a*.54,-.296,.005,a*.42,.004)}t(8912836,.293,.266,-.241,.023,.019,.014,0,0,2.5),e(Dn,.312,.375,.138,.031,.058),i(oc,[[.312,.38,.138],[.465,.998,.166]],.009),i(12500668,[[.465,.998,.166],[.544,1.319,.181]],.005),e(Dn,.544,1.318,.181,.011,.029),t(Dn,.39,.18,0,.074,.099,.086),t(Dn,.436,.204,-.119,.118,.193,.079,0,.027);for(let o=0;o<7;o++)t(oc,.436,.202+.011*o,-.159,.078,.004,.004);t(9780780,.491,.172,-.126,.016,.041,.028);const r=[];for(let o=0;o<=96;o++){const a=o/96,c=a*24*Q;r.push([.438+.017*$(c)-.043*a,.111-.086*q(a*Q)+.013*q(c),-.124-.222*a])}i(Dn,r,.005),i(Dn,[r.at(-1),[.336,.099,-.362],[.305,.097,-.24]],.008);for(let o=0;o<9;o++)t(Dn,-.301+o*.043,.353,.012,.012,.006,.19)})}function Kl(n,t=!1){const e=Ti(256,256,i=>{const s=i.createLinearGradient(0,0,8,256);n.forEach(([o,a])=>s.addColorStop(o,a)),i.fillStyle=s,i.fillRect(0,0,256,256);const r=i.createRadialGradient(125,121,7,128,128,129);r.addColorStop(0,"#ffffff00"),r.addColorStop(.76,"#14111a28"),r.addColorStop(.934,"#1d171b93"),r.addColorStop(1,"#fff2d99d"),i.fillStyle=r,i.fillRect(0,0,256,256);for(const[o,a,c,l,f,u]of[[68,50,31,8,-.5,"#fffae9eb"],[112,31,19,5,-.1,"#fff9d6a9"],[222,106,6,39,-.15,"#abe8ffbb"],[28,126,4,40,.11,"#ffeabe99"],[206,83,5,19,-.33,"#ffffff99"]])i.beginPath(),i.ellipse(o,a,c,l,f,0,Q*2),i.fillStyle=u,i.fill()});return new $m({matcap:e,transparent:t,opacity:t?.38:1,depthWrite:!t,side:t?Rn:Fs})}function x9({at:n,add:t,box:e,cylinder:i,cord:s}){const r=Kl([[0,"#fff594"],[.24,"#ffdb25"],[.48,"#f9bd08"],[.72,"#e39804"],[1,"#874609"]]),o=Kl([[0,"#a99983"],[.2,"#f4ecdd"],[.375,"#616975"],[.44,"#cce0e9"],[.5,"#434340"],[.61,"#978775"],[.7,"#323538"],[1,"#ccccbc"]]),a=Kl([[0,"#ffffff"],[.42,"#e6f6ff"],[.49,"#8bbac3"],[.56,"#f7ffff"],[.84,"#95b8c3"],[1,"#faf6ea"]],!0),c=(u,h,d=64)=>t(new dc(h.map(([m,_])=>new Nt(m,_)),d),u,0,0,0),l=(u,h,d,m)=>t(new pc(d,m,8,48).rotateX(Q/2),u,0,h,0),f=1644826;n(zr.u+.055,.798,2.85,1.27,()=>{i(2629144,0,.006,0,.154,.01),c(r,[[.126,.008],[.143,.013],[.16,.032],[.166,.078],[.164,.122],[.154,.164],[.13,.19],[.103,.206],[.096,.21]]),l(o,.016,.142,.005),l(f,.208,.097,.007),c(r,[[.104,.209],[.106,.217],[.092,.231],[.054,.244],[.019,.248],[0,.248]]),i(f,0,.263,0,.026,.037,.019),i(f,0,.285,0,.041,.014,.033);const u=new dc([[.054,0],[.054,.022],[.038,.089],[.027,.165],[.033,.192],[.028,.198],[.022,.19],[.019,.167]].map(([h,d])=>new Nt(h,d)),36);u.rotateZ(.838),t(u,r,-.12,.093,0),t(new ds(.024,.024,.009,24).rotateZ(.838),f,-.254,.213,0),t(new pc(.03,.003,8,32).rotateX(Q/2).rotateZ(.838),o,-.264,.223,0);for(const h of ar)e(o,h*.135,.197,0,.024,.065,.043,0,.006),s(f,[[h*.136,.201,0],[h*.162,.29,0],[h*.133,.374,0],[h*.081,.405,0]],.016),t(new ds(.013,.013,.046,14).rotateX(Q/2),o,h*.137,.207,0);s(f,[[-.095,.399,0],[-.067,.406,0],[0,.41,0],[.067,.406,0],[.095,.399,0]],.026)}),n(zr.u+.054,.798,2.226,Q/2,()=>{i(2432535,0,.004,0,.275,.008),c(o,[[.244,.006],[.255,.007],[.275,.027],[.274,.034],[.269,.035],[.257,.026],[.246,.012],[0,.012]],72),l(o,.033,.275,.005);for(const u of[.224,.231,.239])l(o,.014,u,.0018);for(const u of ar)n(u*.098,.013,u*.028,0,()=>{i(5723469,0,.001,0,.054,.003),c(a,[[.001,.002],[.04,.002],[.044,.009],[.045,.022],[.053,.141],[.051,.144],[.049,.14],[.041,.018],[0,.015]],22),l(a,.017,.043,.007),l(o,.143,.051,.0016);for(let h=0;h<12;h++){const d=h*Q/6;s(a,[[.044*q(d),.011,.044*$(d)],[.05*q(d),.101,.05*$(d)]],.0028)}})})}const En=14129747,en=1513754,Ai=4409420,es=9658436,Ns=[-1,1];function Za(n,t,e,i,s,r,o,a=0){const c=new Ke(new xi(r,o),new lr({map:t}));return c.position.set(e,i,-s),c.rotation.y=a,n.add(c),c}function v9(n){const{opening:t,height:e}=vt,{box:i,cylinder:s,finish:r}=Tp(n,!0),o=-t/2;i("door",o,e/2,0,t,e,.082,15182455);for(const c of Ns){for(const l of[o*2+.061,-.061])i("door",l,e/2,c*.048,.115,e,.048,13078113);for(const l of[.12,.93,2.06]){i("door",o,l,c*.047,t-.218,.134,.05,12418899),i(en,-.336,l,c*.076,.614,.054,.021);for(const f of[-.09,-.35,-.6])i(En,f,l,c*.091,.024,.024,.013)}i(en,-t+.17,1.08,c*.062,.108,.25,.031,0,.014),i(En,-t+.17,1.1,c*.107,.043,.043,.089),i(En,-t+.245,1.1,c*.155,.187,.036,.039,0,.011),i(En,o,1.61,c*.054,.397,.158,.017,0,.008)}for(const c of[.12,.93,2.06])s(En,0,c,0,.024,.15);const a=Ti(416,148,c=>{c.fillStyle="#1d2928",c.fillRect(0,0,416,148),c.fillStyle=c.strokeStyle="#e5c58c",c.lineWidth=3,c.strokeRect(7,7,402,134),c.textAlign="center",c.font="bold 64px Georgia,serif",c.fillText("S  01",208,77),c.font="bold 29px sans-serif",c.fillText("MÜŞAHİDƏ",208,120)});Za(n,a,o,1.61,-.064,.38,.137),Za(n,a,o,1.61,.064,.38,.137,Q),r()}function M9({box:n,add:t,cylinder:e,cord:i}){const{half:s,depth:r}=vt;n("tile",0,-.037,r/2,2*s,.08,r),n("rubble",0,1.67,r+.06,2*s,3.34,.12);const o=s-vt.opening/2;n("rubble",0,(3.32+vt.height)/2,-.025,vt.opening,3.32-vt.height,.066),n("walnut",0,vt.height+.054,.045,vt.opening+.29,.127,.087,es);for(const h of Ns)n("rubble",h*(s-o/2),1.66,-.025,o,3.32,.066),n("walnut",h*(vt.opening/2+.067),vt.height/2,.043,.124,vt.height,.09,es),n("walnut",h*(s-o/2),.1,.03,o,.2,.06,es),n("rubble",h*(s+.06),1.34,r/2,.12,2.68,r),n("walnut",h*(s-.033),.106,r/2,.061,.21,r,es),n("walnut",h*(s-.036),2.47,r/2,.082,.104,r,es),n("walnut",h*(s-.054),2.53,r/2,.11,.048,r),n("walnut",h*(s-.08),1.24,4.46,.155,2.48,.21,es);const a=new xi(1,1,32,21),{position:c,uv:l}=a.attributes;for(let h=0;h<c.count;h++){const d=(l.getX(h)-.5)*Q,m=l.getY(h)*r;c.setXYZ(h,s*q(d),2.5+.72*$(d),-m),l.setXY(h,d*1.04,m*.72)}const f=a.index.array;for(let h=0;h<f.length;h+=3)[f[h+1],f[h+2]]=[f[h+2],f[h+1]];a.computeVertexNormals(),t(a,"brick",0,0,0,0,14796205);const u=new xi(2.44,3.28,22,31).rotateX(-Q/2);t(u,"kilim",-.05,.015,2.18),e(en,0,2.96,1.74,.015,.52),e(En,0,2.77,1.74,.054,.114),e(2045236,0,2.682,1.74,.225,.137,.076),e(En,0,2.61,1.74,.232,.022),e(16768926,0,2.59,1.74,.193,.02,.193,3),i(Ai,[[-1.9,2.45,3.69],[-1.9,2.18,3.69],[-1.7,2.17,3.69]],.018),e(16764803,-1.69,2.026,3.69,.066,.216,.066,4);for(const h of[1.91,2.15])e(en,-1.69,h,3.69,.099,.047,.086);for(let h=0;h<6;h++)e(Ai,-1.69+.078*q(Q*h/3),2.03,3.69+.078*$(Q*h/3),.005,.22)}function y9(n,{box:t,cord:e}){const i=Ti(704,896,s=>{s.fillStyle="#c3b294",s.fillRect(0,0,704,896),s.strokeStyle="#756448",s.lineWidth=3,s.strokeRect(16,16,672,864),s.strokeRect(25,25,654,846),s.textAlign="center",s.fillStyle="#3c3025",s.font="bold 30px Georgia,serif",s.fillText("ŞƏKİ   ·   KARVANSARAY",352,79),s.font="22px Georgia,serif",s.fillText("N°  01       /       1 : 200",352,841),s.translate(352,448),s.scale(16,16),s.lineWidth=.13,s.strokeStyle=s.fillStyle="#423930";for(const r of Hs){s.save(),s.translate(r.x,r.z),s.rotate(-r.angle),s.strokeRect(-r.length/2-4,-4,r.length+8,4);for(const o of r.piers)s.fillRect(o-.36,-.4,.72,.8),s.fillRect(o-.34,-4,.68,1.54);s.restore()}s.strokeRect(-6.5,de.z-de.rz,2*de.rx,2*de.rz);for(const r of Ns)s.strokeRect(r*1,-10,r*5.8,11.25),s.strokeRect(r*.96,de.z-.93,r*3.12,1.86);for(let r=0;r<20;r++)s.strokeRect(-1,-17.4+.3*r,2,.3);s.fillStyle="#983e27",s.fillRect(vt.x-vt.half,vt.front,vt.half*2,vt.depth)});t("walnut",-1.868,1.64,2.26,.096,1.19,.96,es),t(En,-1.815,1.64,2.26,.011,1.089,.864),Za(n,i,-1.805,1.64,2.26,.825,1.05,Q/2),e(Ai,[[-1.7,2.434,.067],[-1.342,2.429,.063],[-1.235,2.36,.062],[-1.23,1.32,.062]],.014),t(Ai,-1.23,1.284,.071,.145,.218,.117,0,.013),t(14929053,-1.23,1.284,.139,.072,.11,.023,0,.005)}function b9(n){const t=Ti(1344,376,r=>{r.translate(672,188),r.scale(400,400);function o(a,c,l,f,u=0){r.save(),r.translate(a,-c),r.rotate(-u),r.fillStyle="#0d08049c",r.shadowColor="#140c05",r.shadowBlur=13,r.fillRect(-l/2,-f/2,l,f),r.restore()}for(const a of Ns)for(const c of[.363,1.078]){const l=c>1,f=a*c,u=l?.002:.108,h=r.createRadialGradient(f,-u+.19,.02,f,-u+.19,.39);h.addColorStop(0,"#8adaff66"),h.addColorStop(1,"#4686a500"),r.fillStyle=h,r.fillRect(f-.4,-u-.24,.8,.85),o(f,u+.084,.343,.184,l?-a*.29:0)}o(-.941,-.255,.456,.29,.17),o(0,-.26,1.278,.38),o(1.543,-.325,.157,.157)}),e=Za(n,t,0,.797,0,cs.depth,cs.w);e.rotation.x=-Q/2,e.material.transparent=!0,e.material.depthWrite=!1;const i=Ti(768,480,r=>{r.fillStyle="#d9c39a",r.fillRect(0,0,768,480),r.strokeStyle="#858477",r.lineWidth=2,r.font="italic 18px Georgia,serif",r.fillStyle="#3e382d";for(const o of[0,384]){r.fillText("Növbə jurnalı",o+135,33);for(let a=0;a<14;a++){const c=49+a*30;if(r.fillRect(o+26,c,332,1),!(o&&a>=4||a===13)){r.fillText(String(6+Math.floor((a+o/30)/2)).padStart(2,"0")+(a%2?":30":":00"),o+34,c+22),r.beginPath();for(let l=0;l<91+45*q(a*2.3);l++)r.lineTo(o+112+l*1.67,c+14+q(l*.86+a)*4+q(l*.38)*3);r.stroke()}}r.fillRect(o+93,49,1,390)}r.fillStyle="#7f653a",r.fillRect(379,0,10,480)});Za(n,i,-.941,.831,-.255,.437,.285).rotation.set(-Q/2,.17,0,"YXZ")}function S9({box:n,cylinder:t,at:e,cord:i}){const{depth:s,w:r}=cs,o=0;n("walnut",0,.731,o,s-.07,.069,r-.06,es,.012);for(let a=-2;a<=2;a++)n("walnut",0,.766,o+a*r/5,s,.06,r/5-.001,16777215,.006);n(En,0,.741,o-r/2+.007,s-.025,.008,.019);for(const a of Ns){const c=1.163*a;n("walnut",c,.39,o,.742,.666,.798,es),n("walnut",c,.064,o,.77,.1,.834,8808786);for(let l=0;l<3;l++){const f=.198+l*.196;n("walnut",c,f,-.417,.664,.181,.074,16768951,.008),n("walnut",c,f,-.459,.59,.135,.026,13019025,.006);for(const u of Ns)n(En,c+u*.087,f,-.5,.019,.025,.07);n(En,c,f,-.532,.19,.018,.021,0,.006)}}e(0,0,.08,0,()=>{n(2241070,0,.799,-.34,1.286,.006,.39),n(en,-.04,.816,-.36,.516,.031,.176,0,.009);for(let a=0;a<6;a++)for(let c=0;c<20;c++){if(a===0&&c>3&&c<10)continue;const l=a===0&&c===3;n(a===5&&c===0?11817523:4541e3,-.274+(c+(l?3:0))*.0246,.837,-.424+a*.026,l?.168:.022,.014,.022)}n(5593173,.374,.82,-.352,.077,.043,.118,0,.021),n(en,.374,.843,-.33,.009,.012,.025),i(en,[[.374,.828,-.307],[.41,.807,-.168],[.54,.805,-.14],[.566,.806,.51],[.55,.77,.46]]),i(en,[[-.17,.82,-.28],[-.165,.803,-.157],[.049,.807,-.1],[.098,.806,.513],[.1,.777,.46]])}),e(-.941,.797,-.255,.17,()=>{n(4797738,0,.01,0,.463,.02,.302);for(const a of Ns)n(16771772,a*.112,.023,0,.216,.018,.286);e(-.137,.041,.012,.312,()=>{n(2634035,0,0,0,.013,.013,.17),n(En,0,0,-.056,.014,.014,.023)})}),e(1.542,.797,-.325,0,()=>{t(2508087,0,.023,0,.116,.046,.092),t(En,0,.051,0,.079,.017),i(En,[[0,.056,0],[.045,.33,0],[.04,.406,0],[-.054,.419,0]],.012),t(En,-.054,.401,0,.034,.059,.021),t(1662796,-.054,.342,0,.126,.091,.049),t(En,-.054,.295,0,.131,.01),t(16768925,-.054,.282,0,.111,.017,.111,3.1)})}function w9({at:n,box:t,cord:e,add:i},s){for(let r=0;r<4;r++){const o=r-1.5,a=Math.abs(o)>1,c=a?-Math.sign(o)*.29:0,l=o*.726-.011*Math.sign(o)*Number(a);n(l,0,a?.002:.108,c,()=>{t(en,0,.813,.091,.344,.029,.231,0,.009),t(Ai,0,.821,-.024,.323,.01,.008),t(Ai,0,1.221,.093,.055,.823,.056),e(en,[[.18,1.4,.037],[.099,1.018,.093],[.068,.854,.124],[.134,.803,.319],[.18,.803,.514],[.18,.61,.48]]);for(let u=0;u<2;u++){const h=1.556-u*.432;t(en,0,h,.018,.716,.42,.062,0,.011),t(Ai,0,h-.2,-.014,.707,.016,.006),t(7012033,.318,h-.198,-.019,.012,.004,.004,0,0,2),t(Ai,0,h,.064,.152,.106,.054);const d=new xi(.684,.38475),{uv:m}=d.attributes;for(let _=0;_<m.count;_++)m.setXY(_,(r+.008+m.getX(_)*.984)/4,(1-u+.012+m.getY(_)*.976)/2);i(d,s,0,h,-.015,0,14218751,1.29)}})}}function E9({at:n,box:t,cylinder:e,cord:i}){n($a.u,0,$a.d,-1.45,()=>{e(Ai,0,.304,0,.042,.263),e(en,0,.177,0,.067,.189);for(let r=0;r<5;r++)n(0,0,0,r*Q*2/5,()=>{t(Ai,0,.126,.156,.047,.038,.309,0,.012),e(en,0,.066,.292,.043,.094)});t(en,0,.438,0,.552,.091,.49,0,.036),t(4666666,0,.497,0,.562,.111,.505,0,.05),t(en,0,.812,-.234,.563,.684,.079,0,.039),t(4666666,0,.85,-.214,.553,.639,.128,0,.058);for(let r=0;r<5;r++)t(4666666,0,.63+.106*r,-.22,.529,.112,.137,0,.033);for(const r of Ns)i(Ai,[[r*.237,.43,.087],[r*.303,.479,.087],[r*.303,.674,.087],[r*.291,.69,-.187]],.018),t(en,r*.301,.709,-.05,.08,.044,.367,0,.019)}),n(-.916,.306,4.366,0,()=>{t("walnut",0,1.711,.179,1.49,.871,.066,es);for(const r of Ns)t("walnut",r*(1.49/2-.024),1.709,0,.05,.875,.386);for(const r of[1.32,1.727,2.132])t("walnut",0,r,0,1.49,.046,.403);for(let r=0;r<13;r++){const o=-.662+r*.074,a=.317+.025*$(r*4);t([4086097,3157802,6307636,3227971][r%4],o,1.343+a/2,0,.07,a,.317,0,.003),t(15062712,o,1.507,-.159,.047,.118,.004),t(en,o,1.394,-.16,.023,.022,.005)}for(let r=0;r<3;r++){const o=1.808+r*.091;t(en,.315,o,0,.712,.086,.371,0,.009),t(Ai,.315,o,-.19,.691,.072,.012);for(let a=0;a<11;a++)t(en,.483+a*.013,o,-.198,.006,.042,.008);for(let a=0;a<5;a++)t(a===4?16749892:4249024,.008+a*.024,o,-.2,.013,.009,.01,0,0,2)}})}function T9(n,{add:t,box:e}){const r=vt.depth-.068;t(new ds(.259,.259,.069,48).rotateX(Q/2),en,.274,2.213,r),t(new ds(.242,.242,.012,48).rotateX(Q/2),En,.274,2.213,r-.038);const o=Ti(512,512,l=>{l.translate(256,256),l.fillStyle="#23221e",l.fillRect(-256,-256,512,512),l.beginPath(),l.arc(0,0,248,0,Q*2),l.fillStyle="#ccba94",l.fill(),l.fillStyle="#29211c",l.font="bold 48px Georgia,serif",l.textAlign="center";for(let f=0;f<60;f++)l.fillRect(-2,-236,4,f%5?10:22),l.rotate(Q/30);for(let f=1;f<=12;f++)l.fillText(String(f),176*q(f*Q/6),-176*$(f*Q/6)+15)}),a=new Ke(new Pf(.239,48),new lr({map:o}));a.position.set(.274,2.213,-r+.045),n.add(a);const c=[.108,.168].map((l,f)=>{const u=new Ke(new ms(.015-f*.005,l,.005).translate(0,l/2-.014,0),new lr({color:en}));return u.position.set(.274,2.213,-r+.049+.007*f),n.add(u),u});return e(En,.274,2.213,r-.065,.031,.032,.016,0,.007),l=>{c[0].rotation.z=-l*Q/6,c[1].rotation.z=-l*Q*2}}function A9(n){const t=new Xn,e=new Xn,i=new Xn;t.position.set(vt.x,Ue,vt.front),t.rotation.y=Q,e.position.x=-1.18/2,t.add(e,i),yn.add(t),v9(e);const s=a=>a.layers.set(7);e.traverse(s);const r=new Ci(new N(vt.x-.68,Ue,vt.front-.37),new N(vt.x+.68,Ue+vt.height,vt.front+.06));let o;return{update(a,c,l,f,u){const h=Qf(l),d=c.intersectsBox(r);if(t.visible=h||d&&l.z<vt.front&&l.z>-22,!!t.visible&&(a.layers.enable(7),e.rotation.y=Q+Kc*An.smoothstep(gn.progress,0,1),i.visible=h||gn.progress>0,!!i.visible)){if(!o){const m=Tp(i);M9(m),y9(i,m);const _=new Xn;_.position.set(cs.u,0,-cs.d),_.rotation.y=-Q/2,i.add(_),b9(_),m.at(cs.u,0,cs.d,-Q/2,()=>{S9(m),w9(m,n)}),m9(m),x9(m),E9(m),o=T9(i,m),m.finish(),i.traverse(s)}o(f),h&&!d&&!u&&a.layers.set(7)}}}}function R9(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new un;let l=0;for(let f=0;f<n.length;++f){const u=n[f];let h=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,f),l+=d}}if(e){let f=0;const u=[];for(let h=0;h<n.length;++h){const d=n[h].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+f);f+=n[h].attributes.position.count}c.setIndex(u)}for(const f in r){const u=gd(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(const f in o){const u=o[f][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let h=0;h<u;++h){const d=[];for(let _=0;_<o[f].length;++_)d.push(o[f][_][h]);const m=gd(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(m)}}return c}function gd(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){const f=n[l];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}const o=new t(r),a=new qn(o,e,i);let c=0;for(let l=0;l<n.length;++l){const f=n[l];if(f.isInterleavedBufferAttribute){const u=c/e;for(let h=0,d=f.count;h<d;h++)for(let m=0;m<e;m++){const _=f.getComponent(h,m);a.setComponent(h+u,m,_)}}else o.set(f.array,c);c+=f.count*e}return s!==void 0&&(a.gpuType=s),a}function lf(){const n=[];function t(o,a,c,l,f,u=0,h=0,d=0){const m=o.index?o.toNonIndexed():o;m.rotateX(u).rotateY(h).rotateZ(d).translate(c,l,f);const _=new yt(a),g=new Float32Array(3*m.attributes.position.count);for(let p=0;p<g.length;p+=3)_.toArray(g,p);m.setAttribute("color",new qn(g,3)),n.push(m)}function e(o,a,c,l,f,u,h,d=0,m=0,_=0){const g=new Ja(1,12,9);g.scale(f,u,h),t(g,o,a,c,l,d,m,_)}function i(o,a,c,l,f,u,h,d=1,m=0,_=0){const g=new ds(f,u,h,16);g.scale(1,1,d),t(g,o,a,c,l,m,0,_)}function s(o,a,c,l,f,u,h,d=0){t(new ms(f,u,h),o,a,c,l,0,0,d)}function r(o){const a=R9(n),c=new Ke(a,o);return c.receiveShadow=!0,c}return{ell:e,ring:i,box:s,build:r}}let Zl;function Ap(n,t){if(!Zl){const i=new Uint8Array(4096);for(let r=0;r<1024;r++)i[r*4+3]=Math.max(0,1-Math.hypot((r%32-15.5)/16,((r>>5)-15.5)/16))**1.4*226;const s=new zc(i,32,32);s.magFilter=wi,s.needsUpdate=!0,Zl=new lr({map:s,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})}const e=new Ke(new xi(n,t),Zl);return e.rotation.x=-Math.PI/2,e.position.y=.023,e}function C9(n,t){const e=lf(),i=n.w,s=n.d,r=n.h>1.6?n.h/2:n.h,o=new Xn;for(let a=0;a<(n.h>1.6?2:1);a++){const c=(a+.5)*r;for(let f=0;f<6;f++)e.box(f%2?9795167:11044201,0,c+(f-2.5)*r/6,0,i-.021,r/6-.005,s-.021);const l=13081972;for(const f of[-1,1]){e.box(l,0,c+f*(r/2-.05),0,i,.089,s);for(const u of[-1,1])e.box(11437928,f*(i/2-.06),c,u*(s/2-.026),.112,r-.16,.082);e.box(l,0,c,f*s/2,Math.hypot(i-.18,r-.21),.09,.025,Math.atan2(r-.21,i-.18)),e.box(5588280,i*.27*f,c,0,.041,r+.016,s+.026),e.box(5785399,0,c,s*.3*f,i+.02,r+.01,.042)}}o.add(e.build(t),Ap(i*2.3,s*2.1)),o.position.set(n.x,n.floor+.008,n.z),o.rotation.y=n.rot,(n.inside||n.z<-22)&&o.traverse(a=>a.layers.set(2)),yn.add(o)}function P9(){const n=[0,1,2,3,4,5].map(r=>Gx(r,Ap)),t=new mc({map:cn.wood.map,vertexColors:!0,roughness:.93,emissive:2364944});t.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.02,.63,.37);`)},Jc.forEach(r=>C9(r,t));const e=lf();e.box(10516051,0,1.96,0,.52,1.22,1.5);for(const r of[-1,1])e.box(5848629,0,1.52,r*.464,.547,.34,.094);e.box(14333310,0,1.386,0,.55,.085,1.53);const i=e.build(t);i.position.set(Hr.x,Hr.y,Hr.z),i.layers.set(2),yn.add(i);const s=dr.map(r=>{const o=lf();o.ring(13867082,0,.172,0,.082,.132,.17),o.ell(14923110,0,.24,0,.088,.068,.088),o.ring(16768138,0,.096,0,.129,.144,.044),o.box(14173222,0,.329,0,.045,.128,.05,.24);const a=o.build(new mc({vertexColors:!0,emissive:5846801}));return a.position.set(r.x,r.floor+.012,r.z),r.z<-22&&a.layers.set(2),yn.add(a),a});return r=>{Gi.forEach((o,a)=>n[a](o,r)),n[5](be,r),s.forEach((o,a)=>o.visible=!dr[a].used)}}const{step:V0,w:Br,h:gu,top:D9,left:L9}=tp,G0="#ffd285",_d="#75eedb",U9="#ff8b6c",nl=document.createElement("canvas");nl.width=Br;nl.height=gu;const Uc=nl.getContext("2d");Uc.fillStyle="#0a1d2a";Uc.fillRect(0,0,Br,gu);for(let n=0;n<yo.length;n++)yo[n]&&(Uc.fillStyle=yo[n-1]&&yo[n+1]&&yo[n-Br]&&yo[n+Br]?"#405969":"#7a9094",Uc.fillRect(n%Br,Math.floor(n/Br),1,1));const xd=Math.PI*2;function Rp(n,t=!1){const e=n.getContext("2d"),i=t?9.3:14.8;e.save(),e.fillStyle="#071725",e.fillRect(0,0,n.width,n.height),e.translate(n.width/2,n.height/2),t||e.rotate(-ot.yaw),e.scale(i,i),t?e.translate(16,0):e.translate(-ot.x,-ot.z),e.drawImage(nl,L9-V0/2,D9-V0/2,Br*V0,gu*V0);function s(c,l,f,u,h="#091821"){e.beginPath(),e.arc(c,l,f,0,xd),e.fillStyle=u,e.fill(),e.lineWidth=2/i,e.strokeStyle=h,e.stroke()}function r(c,l,f,u,h=18){e.save(),e.translate(c,l),e.scale(1/i,1/i),e.textAlign="center",e.font="700 "+h+'px Rajdhani, "Noto Sans JP", sans-serif',e.lineWidth=5,e.strokeStyle="#05131d",e.strokeText(f,0,0),e.fillStyle=u,e.fillText(f,0,0),e.restore()}function o(c,l,f,u,h){e.save(),e.translate(c,l),e.rotate(f),e.beginPath(),e.moveTo(0,-h),e.lineTo(h*.66,h*.77),e.lineTo(0,h*.5),e.lineTo(-h*.66,h*.77),e.closePath(),e.fillStyle=u,e.strokeStyle="#02141b",e.lineWidth=.17,e.fill(),e.stroke(),e.restore()}e.beginPath();for(let c=0;c<Oe.length;c++){const l=Oe[c];e.lineTo(l.x,l.z)}e.strokeStyle=t?"#efd99cbd":"#fff1c09c",e.lineWidth=t?.19:.12,e.setLineDash([.32,.43]),e.stroke(),e.setLineDash([]);for(const c of Gi)if(!(!t&&ae(c,ot)>24)){if(c.stun<=0){let f=function(u,h,d,m,_){e.beginPath(),e.moveTo(c.x,c.z);for(let g=0;g<=d;g++){const p=u+(h-u)*g/d,M=c.gaze+p,y=$1(c,nt.crouch,Math.abs(p)),v=np(c,M,y,nt.crouch);e.lineTo(c.x+Math.sin(M)*v,c.z-Math.cos(M)*v)}e.closePath(),e.fillStyle=m,e.fill(),e.strokeStyle=_,e.lineWidth=.064,e.stroke()};const l=op(c);for(const u of[-1,1])f(u*c.half,u*l,15,c.alert?"#ff94266e":"#ffae5334","#ffce878f");f(-c.half,c.half,42,c.alert?"#ff572c9c":"#f57e555e","#ff956ec4"),c.task==="check"&&c.mark&&(e.beginPath(),e.arc(c.mark.x,c.mark.z,.48,0,xd),e.lineWidth=.09,e.strokeStyle="#ffcb77",e.stroke())}c.stun?s(c.x,c.z,t?.52:.4,"#a6b6b9"):o(c.x,c.z,c.gaze,c.task==="track"?"#ff462c":c.divert?"#ffce77":U9,t?.83:.67),(c.alert||c.divert)&&r(c.x,c.z-.7,c.task==="track"?"!":"?",G0,26)}for(const c of Jc)e.save(),e.translate(c.x,c.z),e.rotate(-c.rot),e.fillStyle=c.h<1.6?"#ad8c68":"#654f3d",e.strokeStyle="#f9d9a3",e.lineWidth=.075,e.fillRect(-c.w/2,-c.d/2,c.w,c.d),e.strokeRect(-c.w/2,-c.d/2,c.w,c.d),e.restore();e.fillStyle="#dba964",e.fillRect(Hr.x-.18,Hr.z-.65,.36,1.3);const a=hp().target;for(const c of dr)c.used||s(c.x,c.z,.25,G0);if((nt.back||ae(ot,be)<9||t)&&s(be.x,be.z,.5,_d),(ae(ot,a)>1.15||t)&&(e.save(),e.translate(a.x,a.z),e.rotate(.7854),e.strokeStyle=G0,e.lineWidth=.19,e.strokeRect(-.5,-.5,1,1),e.restore()),o(ot.x,ot.z,ot.yaw,"#fff6da",t?1.22:.94),t){for(const[c,l,f]of[[-41,44,"井戸"],[-30,24,"南西の大門"],[-17,6,"西回廊"],[0,7,"水盤"],[fe.x+5,-23,"北の扉"],[-4,-38,"左の階段"],[-32,-30,"地下牢"]])r(c,l,f,"#f6e3c1",20);r(ot.x,ot.z-1.8,"現在地","#ffffff"),r(be.x,be.z+2.6,"ナギ",_d)}if(e.restore(),!t){e.save(),e.translate(n.width/2,n.height/2);const c=-ot.yaw;e.fillStyle=G0,e.font="700 23px Rajdhani, sans-serif",e.textBaseline="middle",e.textAlign="center",e.fillText("N",164*Math.sin(c),-164*Math.cos(c)),e.restore()}}let $e,Ur,Cp,Pp,Io=!1;function vd(n,t){const e=$e.sampleRate*6,i=$e.createBuffer(1,e,$e.sampleRate),s=i.getChannelData(0);for(let c=0;c<e;c++)s[c]=Math.random()*2-1;const r=$e.createBufferSource(),o=$e.createBiquadFilter(),a=$e.createGain();return r.buffer=i,r.loop=!0,o.type="bandpass",o.frequency.value=n,o.Q.value=t,r.connect(o).connect(a).connect(Ur),r.start(),a}function Dp(){if(Io&&la.value>.33&&ot.z>-22&&(ot.z>0||ot.floor>=0)&&!document.hidden){const n=$e.currentTime;for(let t=0;t<3;t++){const e=$e.createOscillator(),i=$e.createGain(),s=n+.17*t;e.frequency.setValueAtTime(1900+Math.random()*560,s),e.frequency.exponentialRampToValueAtTime(3440,s+.066),e.frequency.exponentialRampToValueAtTime(2430,s+.132),i.gain.setValueAtTime(0,s),i.gain.linearRampToValueAtTime(.013,s+.031),i.gain.linearRampToValueAtTime(0,s+.132),e.connect(i).connect(Ur),e.start(s),e.stop(s+.136)}}setTimeout(Dp,5200+Math.random()*12300)}async function Lp(){$e??=new(window.AudioContext||window.webkitAudioContext),$e.state!=="running"&&await $e.resume()}function Up(){let n=-1/0,t=!1;return(e,i)=>{let s=-1;for(const o of e)o.visibleTarget&&(s=Math.max(s,o.alert));if(s<0)return;const r=i-n>.65;if(n=i,r&&(t=!1),!t&&s>=.55)return t=!0,"danger";if(r)return"sight"}}function I9(n){if(!$e||$e.state!=="running")return;const t=$e.currentTime;function e(i,s,r,o,a,c="sine"){const l=$e.createOscillator(),f=$e.createGain(),u=t+i;l.type=c,l.frequency.setValueAtTime(s,u),l.frequency.exponentialRampToValueAtTime(r,u+.055),f.gain.setValueAtTime(0,u),f.gain.linearRampToValueAtTime(o,u+.007),f.gain.exponentialRampToValueAtTime(1e-4,u+a),l.connect(f).connect($e.destination),l.start(u),l.stop(u+a)}if(n==="sight")e(0,485,645,.23,.25,"triangle"),e(.063,825,968,.19,.39),e(.064,1650,1936,.042,.2);else if(n==="danger")for(const i of[0,.14])e(i,494,370,.28,.29,"triangle"),e(i,988,740,.105,.25)}async function N9(){return await Lp(),Ur||(Ur=$e.createGain(),Ur.gain.value=0,Ur.connect($e.destination),Cp=vd(205,.89),Pp=vd(2260,.59),setTimeout(Dp,840)),Io=!Io,Ur.gain.setTargetAtTime(Io?.4:0,$e.currentTime,.26),Io}function F9(n){if(!Io)return;const t=Math.hypot(ot.x,ot.z);Cp.gain.setTargetAtTime(.24+.074*Math.sin(.58*n),$e.currentTime,.24),Pp.gain.setTargetAtTime(.081/(.52+.009*t*t),$e.currentTime,.37)}function ac(){return!!(document.fullscreenElement||document.webkitFullscreenElement)}function z9(n,t){const e=document.documentElement,i=e.requestFullscreen||e.webkitRequestFullscreen,s=document.exitFullscreen||document.webkitExitFullscreen,r=i&&s&&(document.fullscreenEnabled??document.webkitFullscreenEnabled??!0),o=navigator.standalone||matchMedia("(display-mode: standalone)").matches,a=matchMedia("(display-mode: fullscreen)"),c=()=>{const f=ac();n.hidden=!f&&(a.matches||o&&!r);const u=f?"全画面を終了":"全画面表示";n.classList.toggle("expanded",f),n.querySelector("span").textContent=f?"元の表示":"全画面",n.setAttribute("aria-label",u),n.title=u+"（F）"},l=()=>{c(),ac()?t("全画面を解除できませんでした。ブラウザの全画面終了操作をお試しください。"):/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1?t("Safariの共有メニューで「ホーム画面に追加」を選び、「Webアプリとして開く」があればオンにしてください。ホーム画面の「奪還作戦」から起動すると、ブラウザのバーを隠して遊べます。現在の記録は引き継がれません。"):t("この画面では全画面表示に切り替えられません。ブラウザでゲームを直接開くか、ブラウザの全画面機能をお試しください。")};n.onclick=async()=>{if(!r)return l();try{ac()?await s.call(document):await i.call(e,{navigationUI:"hide"})}catch{l()}};for(const f of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(f,()=>{t(""),c()});document.addEventListener("webkitfullscreenerror",l),a.addEventListener("change",c),c()}const oe=n=>document.getElementById(n),di=(n,t)=>{oe(n).textContent!==t&&(oe(n).textContent=t)};let ff;const Sa=oe("scene"),Xo=oe("fullscreen"),Md=matchMedia("(pointer:coarse)").matches,Ip=(n,t)=>Math.max(-t,Math.min(t,n));let uf=!1,Ia=!0,Np=Up();function yd(){!Ia&&!uf||Lp().catch(()=>{oe("hud").hidden||si("音声を開始できません。設定で発見音を入れ直してください",4)})}const St={hour:22+58/60,playing:!1,quality:"auto",moved:!0,lighting:!0,instant:!0,keys:new Set,touchX:0,touchY:0,get modal(){return nt.mode!=="play"}};let Ss,Cr,Fp="",cc=0;function zp(){Cr=Ss=null,St.keys.clear(),St.touchX=St.touchY=0,oe("knob").style.transform=""}function pi(n){if(zp(),nt.mode=n,Fp=n,oe("screen").hidden=n==="play",oe("hud").hidden=n!=="play",di("displayHelp",""),St.moved=!0,n==="play"){oe("viewControls").append(Xo),yd(),Sa.focus({preventScroll:!0}),cc=0;return}oe("screen").classList.toggle("inner",n!=="start"),oe("menu").replaceChildren(),oe("screen").scrollTop=0;const t=n==="pause"||n==="lost";oe("chart").hidden=!t,t&&Rp(oe("full"),!0);const e=(l,f,u)=>{di("kicker",l),di("title",f),oe("copy").innerHTML=u};function i(l,f,u){const h=document.createElement("button");h.id=l,h.textContent=f,h.onclick=u,oe("menu").children.length||(h.className="primary"),oe("menu").append(h)}const s=()=>{n==="start"&&Z1(),pi("play")},r=()=>{vx(),pi("play")},o=()=>{Z1(),pi("play")},a=Md?"左のパッドで移動、右側をスワイプして視点を操作。":"WASD で移動、ドラッグか左右キーで視点を操作。";let c=!0;n==="start"?($2({...tc.find(l=>l.id==="garden"),yaw:.26,pitch:.093}),St.instant=!0,e("潜入任務　01","奪還作戦","<h2>一人で忍び込み、二人で帰る。</h2><p>西回廊を抜け、北の扉から地下牢へ。相棒のナギを救出し、村の井戸まで連れ帰ろう。</p><p>"+a+"右上の地図で敵の向きを確かめ、柱や荷箱の陰でやり過ごそう。</p>"),i("begin","潜入開始　→",s),i("help","操作方法",()=>pi("manual"))):n==="pause"?(e("一時停止",dp(),"<p>"+Op()+"　／　"+bd()+"</p><p>金の点線は西回廊を経由する道。扉の先は柱廊の突き当たりを左へ。暗い地下通路を抜けたら、右の扉から四番の牢へ。</p><p>最後の記録　"+Zh()+"</p>"),i("resume","任務に戻る",s),i("help","操作方法",()=>pi("guide")),i("retry","記録から",r),i("again","最初から",()=>pi("confirm"))):n==="lost"?(e("再挑戦",nt.reason,(nt.clue?"<p>"+nt.clue+"</p>":"")+"<p>最後の記録　"+Zh()+"</p><p>"+(nt.back?"ナギは救出済み。二人で再開できます。":"低い箱の後ろではしゃがむと身を隠せます。敵が振り向くまで待つか、隣の通路を試しましょう。")+"</p>"),i("retry","記録から再開",r),i("help","操作方法",()=>pi("tips"))):n==="won"?(c=!1,e("任務達成","二人で帰還","<h2>「ここからは、並んで帰ろう」</h2><p>ナギと井戸の前にたどり着いた。</p><p>所要時間　"+bd()+"　／　再挑戦　"+nt.retries+"回<br>押し返し　"+nt.escapes+"回　／　小鈴　"+nt.diversions+"回</p><b>"+(nt.seen+nt.retries+nt.escapes===0?"静かな帰還　◆":nt.escapes===0?"押し返しなしで帰還":"奪還成功")+"</b>"),i("again","もう一度遊ぶ",o)):n==="confirm"?(c=!1,e("任務の再開","最初から始める？","<p>今回の記録を消して、城門前からやり直します。</p>"),i("cancel","戻る",()=>pi("pause")),i("fresh","最初から",o)):(c=!1,e("操作方法","動きを読む","<p>"+a+" "+(Md?"右上の地図で一時停止。":"上下キーで前後移動。I・K で上下を向き、M で地図と一時停止。F で全画面を切り替え。")+"</p><p><b>しゃがむ　C</b>　姿勢を低くして荷箱の陰に入る。低い梁もくぐれる。地図の赤い扇は敵の正面。橙色は視界の端で、真横でも見つかる。足音にも注意。敵は最後に見た場所（黄の輪）と、その先を調べる。</p><p><b>アクション　E</b>　扉を開ける、ナギを救出する。鉢合わせした時は往路と帰路に一度ずつ押し返せる。</p><p><b>小鈴　R</b>　足元の鈴を拾い、気づかれる前に使うと、近くの一人が鈴を調べに行く。<br><b>待て・呼ぶ　Q</b>　ナギは自分の歩いた道をたどる。合図で待機と合流を切り替える。</p>"),i("back","戻る",()=>pi({manual:"start",guide:"pause",tips:"lost"}[n]))),oe("help")?oe("help").after(Xo):oe("menu").append(Xo),oe("notes").innerHTML=c?`<label><input id="assist" type="checkbox">警戒をゆるめる</label>
       <label>画質<select id="quality"><option value="light">軽量</option><option value="auto">標準</option><option value="high">高精細</option></select></label>
       <span role="group" aria-label="音の設定" style="display:inline-flex">
         <label><input type="checkbox" id="signals">発見音</label>
         <label><input type="checkbox" id="sound">環境音</label>
       </span>`:"",c&&(oe("assist").checked=nt.assist,oe("assist").onchange=l=>nt.assist=l.target.checked,oe("quality").value=St.quality,oe("quality").onchange=l=>{St.quality=l.target.value,ff(St.quality!=="light"),St.moved=!0},oe("signals").checked=Ia,oe("signals").onchange=l=>{Ia=l.target.checked,Ia&&yd()},oe("sound").checked=uf,oe("sound").onchange=async()=>{try{uf=await N9()}catch{oe("sound").checked=!1}})}const Op=()=>ex().replace("和田の牢","五番の牢").replace("拷問室","奥の小部屋"),Ic=n=>String(n).padStart(2,"0"),bd=()=>Ic(Math.floor(nt.seconds/60))+"分"+Ic(Math.floor(nt.seconds%60))+"秒";function xa(){St.modal||pi("pause")}function Sd(n){St.modal||(n(),St.moved=!0)}function O9(n){ff=n,ff(!0),z9(Xo,i=>{i&&xa(),di("displayHelp",i),i&&oe("displayHelp").scrollIntoView({block:"nearest"}),St.moved=!0}),pi("start"),oe("pause").onclick=oe("mini").onclick=xa;const t={KeyE:ed,KeyC:Jh,KeyR:td,KeyQ:Qh};for(const[i,s]of Object.entries({use:ed,low:Jh,lure:td,wait:Qh}))oe(i).onclick=()=>Sd(s);window.addEventListener("keydown",i=>{if(!(i.ctrlKey||i.metaKey||i.altKey)){if(i.code==="KeyF"&&!Xo.hidden){i.repeat||Xo.click();return}if(!(i.code==="Escape"&&ac())){if(i.code==="Escape"||i.code==="KeyM"){i.repeat||(nt.mode==="pause"?pi("play"):oe("back")?oe("back").click():xa());return}St.modal||(i.preventDefault(),St.keys.add(i.code),!i.repeat&&t[i.code]&&Sd(t[i.code]))}}}),window.addEventListener("keyup",i=>St.keys.delete(i.code)),addEventListener("blur",()=>{zp(),xa()}),document.addEventListener("visibilitychange",()=>{document.hidden&&xa()}),Sa.onpointerdown=i=>{St.modal||Ss||(Ss={id:i.pointerId,x:i.clientX,y:i.clientY},Sa.setPointerCapture(i.pointerId))},Sa.onpointermove=i=>{if(i.pointerId!==Ss?.id||St.modal)return;const s=Math.PI/Math.max(480,innerWidth*.76);ot.yaw+=(i.clientX-Ss.x)*s,ot.pitch=Ip(ot.pitch-(i.clientY-Ss.y)*s,1.35),Object.assign(Ss,{x:i.clientX,y:i.clientY}),St.moved=!0},Sa.onlostpointercapture=i=>{i.pointerId===Ss?.id&&(Ss=null)};const e=oe("stick");e.onpointerdown=i=>{Cr!=null||St.modal||(Cr=i.pointerId,e.setPointerCapture(Cr),e.onpointermove(i))},e.onpointermove=i=>{if(Cr!==i.pointerId||St.modal)return;const s=e.getBoundingClientRect(),r=i.clientX-s.left-s.width/2,o=i.clientY-s.top-s.height/2,a=s.width*.335,c=Math.max(Math.hypot(r,o),a);St.touchX=r/c,St.touchY=-o/c,oe("knob").style.transform="translate("+St.touchX*a+"px,"+-St.touchY*a+"px)"},e.onlostpointercapture=i=>{Cr===i.pointerId&&(Cr=null,St.touchX=St.touchY=0,oe("knob").style.transform="")}}function k9(n){if(nt.instant&&(Np=Up(),St.instant=St.moved=St.lighting=!0,nt.instant=!1),St.modal)return;const t=e=>Number(St.keys.has(e));ot.yaw+=(t("ArrowRight")-t("ArrowLeft"))*n*1.92,ot.pitch=Ip(ot.pitch+(t("KeyI")-t("KeyK"))*n*1.3,1.35),St.moved=!0}function B9(n,t){if(!St.modal){wx(n,t);const i=Np(Gi,nt.seconds);Ia&&i&&I9(i),nt.mode!==Fp&&pi(nt.mode)}const e=nt.seconds>=120?23:22+58/60;St.hour!==e&&(St.hour=e,St.lighting=!0),St.modal||(cc-=n,cc<=0&&(Rp(oe("radar")),cc=.083))}function W0(n,t,e,i=!1){const s=oe(n);s.hidden=!e,e&&(s.dataset.name!==e&&(s.innerHTML="<kbd>"+t+"</kbd>"+e,s.dataset.name=e),s.classList.toggle("active",i))}function H9(){if(St.modal)return;const n=hp(),t=ae(ot,n.target),e=Vi(On(ot,n.target)-ot.yaw),i=22*3600+3480+Math.floor(nt.seconds);di("stage",nt.back?"脱出":"潜入"),di("clock",Ic(Math.floor(i/3600)%24)+":"+Ic(Math.floor(i/60)%60)),di("place",Op()),oe("mark").hidden=ae(ot,be)<1.8&&Math.abs(Vi(On(ot,be)-ot.yaw))<.32,di("objective",ot.floor>1.1?"一階の北回廊へ戻る":dp()),oe("bearing").style.transform="rotate("+e+"rad)",di("label",n.name+"　"+Math.max(1,Math.round(t))+" m"),oe("contact").hidden=!nt.watch,oe("rim").style.opacity=nt.alert,nt.watch&&(di("alarm",nt.watch.name+"　"+(nt.watch.visibleTarget==="ナギ"?"ナギを":"")+(nt.watch.signal>0?"仲間に連絡":nt.watch.intent)),oe("gauge").style.transform="scaleX("+nt.alert+")",oe("contact").style.color=nt.alert>.5?"#ff9375":"#ffe3a2");const s=ae(be,ot);di("reserve","押し返し "+(nt.charge?"◆":"◇")+"　小鈴 "+nt.bells),di("companion",nt.back?"ナギ "+(nt.hold?"待機":s>2.6?"移動中":"同行")+"　"+Math.round(s)+" m":"");const r=nt.back&&s>5&&!nt.hold?"ナギが追いつくのを待とう":nt.lowGate&&!nt.crouch?"低い梁　·　しゃがんでくぐる":nt.back&&nt.hold?"ナギが待機中　·　呼ぶと合流":nt.ttl>0?nt.notice:nt.back&&ae(ot,V9)<1.5?"ナギを待とう":"";di("feed",r),W0("use","E",nt.near?.[1]),W0("low","C",nt.crouch?"立つ":"しゃがむ",nt.crouch),W0("wait","Q",nt.back?nt.hold?"呼ぶ":"待て":"",nt.hold),W0("lure","R",nt.bells?"小鈴":"")}const V9=Oe[0],_u=document.querySelector("canvas");function xu(n){const t=document.querySelector("#loading");document.body.removeAttribute("data-ready"),t.querySelector("span").textContent=n,t.querySelector("div").hidden=!0}_u.addEventListener("webglcontextlost",n=>{n.preventDefault(),xu("描画が中断されました。ページを再読み込みしてください。")});_u.addEventListener("webglcontextcreationerror",()=>xu("WebGL 2 が利用できるブラウザーで開いてください。"));const Sn=new V8({canvas:_u,antialias:!1,powerPreference:"high-performance"}),kp=Sn.getContext(),wd=kp.getExtension("WEBGL_debug_renderer_info"),Nc=/SwiftShader|llvmpipe|software rasterizer/i.test(wd&&kp.getParameter(wd.UNMASKED_RENDERER_WEBGL));Sn.toneMapping=Nd;Sn.toneMappingExposure=1.05;const Ce=new mi(64,innerWidth/innerHeight,.05,320);Ce.layers.enable(1);const G9=new Ci(new N(fe.x-fe.half-.14,0,fe.z-.16),new N(fe.x+fe.half+.14,3.1,fe.z+.51)),[Ed,Td]=ri(Ve.x,Ve.z),W9=new Ci(new N(Ed-.83,.3,Td-.83),new N(Ed+.83,2.68,Td+.83)),X9=new ce,wo=new ra,q9=Mv(Sn,yn,Ce),Ad=bv(),Bp=matchMedia("(pointer:coarse)").matches,hf=Nc||Bp,Y9=Zv(Nc,Bp);let lc;function j9(n){const t=An.smoothstep(n,Fn-.86,Fn+1.46)*(1-An.smoothstep(n,yc-.46,yc+1.56)),e=Math.abs(ot.x-vt.x)<vt.half&&ot.floor<1?An.smoothstep(ot.z,vt.front-.76,vt.front+.1):0,i=An.clamp(2*Math.atan(.69/Ce.aspect)*180/Math.PI,lc,113),s=An.lerp(lc,78+11*An.smoothstep(ot.pitch,.35,.83),t)+(Math.max(i,72)-lc)*e;Ce.fov!==s&&(Ce.fov=s,Ce.updateProjectionMatrix())}function Hp(){Ce.aspect=innerWidth/innerHeight,lc=An.clamp(63+Math.max(1.38-Ce.aspect,0)*15,63,81),Ce.updateProjectionMatrix(),St.moved=!0}Hp();addEventListener("resize",Hp);function $9({pixels:n,maxRatio:t}){const e=Math.min(devicePixelRatio,t,Math.sqrt(n/(innerWidth*innerHeight))),i=Math.max(1,Math.floor(innerWidth*e)),s=Math.max(1,Math.floor(innerHeight*e));(i!==Sn.domElement.width||s!==Sn.domElement.height)&&Sn.setSize(i,s,!1)}let Vp;try{[Vp]=await Promise.all([ja("monitors.webp"),E_(hf),xv(Sn,hf),Vx()])}catch(n){throw xu("素材を読み込めませんでした。再読み込みしてください。"),n}q_();F2(()=>{Gf(ct,f9),t9()});R_(Iv,Uv,Lv,Kv,Nv);const K9=dv(hf);$x();Jx();F2(()=>Gf(ct,Qx));T_(()=>Gf(ct,rv));U_();const Z9=A9(Vp),e0=new Xn,[J9,Q9]=Os(se.x,Xc);e0.position.set(J9,0,Q9);Kf.position.copy(e0.position).negate();e0.add(Kf);yn.add(e0);const Rd=G1.map((n,t)=>{const e=new Xn;return e.position.set(fe.x+(2*t-1)*fe.half,0,fe.z),n.position.copy(e.position).negate(),e.add(n),yn.add(e),e});vv();pv();const t7=P9();O9(K9);let vu=!1;window.addEventListener("gamepadconnected",()=>vu=!0);window.addEventListener("gamepaddisconnected",()=>vu=!1);let Cd=performance.now(),Pd,Jl=!1,X0=ot.floor+1.64;const e7=Q_();let q0=0,Ql=!1;const Dd=(n,t)=>St.keys.has(n)||St.keys.has(t)?1:0;function Eo(n){if(document.hidden){requestAnimationFrame(Eo);return}const t=An.clamp((n-Cd)*.001,0,Nc?.21:.1);Cd=n,k9(t),$_(St.modal?0:t)&&(St.moved=!0),$8(St.modal?0:t)&&(St.moved=!0),O_(St.modal?0:t)&&(St.moved=!0),e0.rotation.y=-Math.PI/2*An.smoothstep(ln.progress,0,1);let e=Dd("KeyW","ArrowUp")-Dd("KeyS","ArrowDown")+St.touchY,i=Number(St.keys.has("KeyD"))-Number(St.keys.has("KeyA"))+St.touchX;if(!St.modal&&vu){const f=navigator.getGamepads?.()[0];if(f?.mapping==="standard"){const u=h=>Math.sign(f.axes[h])*Math.max(0,Math.abs(f.axes[h])-.16)/.84;e-=u(1),i+=u(0),(u(2)||u(3))&&(ot.yaw+=u(2)*2.29*t,ot.pitch=An.clamp(ot.pitch-u(3)*1.75*t,-1.45,1.46),St.moved=!0)}}St.modal&&(e=i=0);let s=0;if(e||i){const f=(nt.crouch?1.71:3.06)*t/Math.max(Math.hypot(e,i),1),u=Math.sin(ot.yaw),h=Math.cos(ot.yaw),{x:d,z:m}=ot;yx((u*e+h*i)*f,(u*i-h*e)*f),s=Math.hypot(ot.x-d,ot.z-m)}const r=Math.PI/2*An.smoothstep(Ze.progress,0,1);Rd[0].rotation.y=r,Rd[1].rotation.y=-r,B9(t,s),(!St.modal||St.moved)&&t7(St.modal?0:t);const o=q0;q0=e7(s,t,St.instant),St.moved||=s>0||q0!==o,(St.moved||Ql)&&(Ql=Ad.update(ot,t,St.instant));const a=ot.floor+1.64-nt.eye*.69;X0=St.instant?a:An.damp(X0,a,18,t),Math.abs(X0-a)>.004&&(St.moved=!0),F9(n*.001);const c=St.quality==="high"&&!Nc;(c||St.playing)&&!St.modal&&($c.value+=t);const l=c&&!St.modal&&n-Eo.drawn>45;if(St.moved||St.lighting||l||Ql){const f=Y9(St.quality);f!==Pd&&(C_(f.detail),z2.value=f.effects===2,Sn.shadowMap.needsUpdate=!0,Pd=f);const[u,h]=Ki(ot.x,ot.z);j9(h);const d=h>Fn-.5;(St.lighting||d!==La.outside)&&La(St.hour,Sn,0,d),Ce.position.set(ot.x,X0+q0,ot.z),Ce.rotation.set(ot.pitch,-ot.yaw,0,"YXZ"),H9(),Ce.layers.set(0),Ce.layers.enable(1),Ce.layers.enable(5),Ce.updateMatrixWorld(),wo.setFromProjectionMatrix(X9.multiplyMatrices(Ce.projectionMatrix,Ce.matrixWorldInverse));const m=!!eo(ot.x,ot.z),_=!m&&(ot.z>fe.z||Math.abs(ot.x-fe.x)<Wn+1.4)&&wo.intersectsBox(G9);(m||ot.z<-22.5&&!_)&&Eo.drawn!==void 0?(Jl||=Sn.shadowMap.needsUpdate,Sn.shadowMap.needsUpdate=!1):Jl&&(Sn.shadowMap.needsUpdate=!0,Jl=!1);const p=h>22||h>0&&Math.abs(u-Ve.x)<1.6+(30-h)*.31;h>29||p&&wo.intersectsBox(W9)||Sn.shadowMap.needsUpdate&&ot.z>-21?Ce.layers.enable(3):Ce.layers.disable(3),Ce.layers.enable(2),m?(Ce.layers.disable(0),Ce.layers.disable(5),Ce.layers.disable(3)):ot.z>fe.z&&!Ze.progress||ot.z>=0&&ot.floor<1?Ce.layers.disable(2):(ot.z>-21||ot.z<-22.5&&!Sn.shadowMap.needsUpdate)&&(_||(Ce.layers.disable(ot.z>-21?2:0),ot.z<=-21&&Ce.layers.disable(5))),Ce.layers.isEnabled(0)&&(h<29||Sn.shadowMap.needsUpdate&&!La.outside)?Ce.layers.enable(4):Ce.layers.disable(4),m&&Sv(ot,!nt.back,nt.back),Z9.update(Ce,wo,ot,St.hour,Sn.shadowMap.needsUpdate),I_(Ce,wo,Sn.shadowMap.needsUpdate,h),$9(f),q9(f,Ad,wo),St.lighting=St.moved=St.instant=!1,Eo.drawn=n}requestAnimationFrame(Eo)}Eo(performance.now());requestAnimationFrame(()=>document.body.dataset.ready="true");
