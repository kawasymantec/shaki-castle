(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();const re=10.5,Ce=18,an={axis:1.32,wall:3.74,depth:.76,pier:.76},Rs=[{width:1.64,spring:1.72,rise:.76},{width:1.58,spring:1.7,rise:.77}],ni=re+an.axis,Cs=Ce+an.axis;function Ys(n,t,e,i,r,s){const o=2*r,a=o/s.reduce((u,f)=>u+f),l=[-r],c=s.map((u,f)=>{const d=u*a,h=l[f]+d/2;l.push(l[f]+d);const g=n==="north"&&f===2,_=d<3;return{center:h,span:d,small:_,landing:g,solidBelow:n==="north"&&_}});return{name:n,x:t,z:e,angle:i,length:o,bays:c,piers:l}}const ns=[Ys("north",0,-Ce,0,re,[4.55,4.55,2.8,3.55,2,3.55]),Ys("east",re,0,-Math.PI/2,Ce,[19,38,18,35,37,35,37,37,35,18,38]),Ys("south",0,Ce,Math.PI,re,[1,1,1,1,1]),Ys("west",-re,0,Math.PI/2,Ce,[39,18,34,36,36,36,36,36,33,39])],Xr=ns.find(n=>n.name==="west").bays[0],Zt={north:Ce-Xr.span+an.pier/2,south:Ce-an.pier/2,center:-Xr.center,front:-re-an.depth/2,back:-re-an.wall,returnX:-re-3.02};function Kl(n,t){const{axis:e,depth:i,pier:r,wall:s}=an,o=Rs[t].width/2,a=[],l=(c,u,f,d,h)=>a.push({x:c,width:u,near:f,far:d,kind:h});for(const c of n.piers){l(c,r,-i/2,e-o,"front");const u=!t&&n.bays[0]===Xr&&c===n.piers[0];l(c,r,e+o,u?13.52-re:s,"back")}if(!t)for(const c of n.bays)c.solidBelow&&l(c.center,c.span-r,-i/2,i/2,"wall");return a}const ae={z:8.1,rx:6.5,rz:5.9,deckX:3.65,deckZ:3.2,bridge:.83,rise:.46,run:.92},Le={x:0,foot:-11.3,top:-17.54,half:1.02,steps:21},je={inner:1.04,outer:6.69,north:-10.02,south:1.32,bevel:1.06},Jo=[[-2.45,-14.15],[2.16,-14.63]],cf=[[-3.74,-3.32,3.28],[3.79,-4.66,3.92]],uf=[[4.15,15.46],[7.24,1.61],[5.87,-8.53]];function Zl(n){return Math.max(0,je.north+je.bevel-n)}const Jl="180",qd=0,Hc=1,Yd=2,ff=1,df=2,ui=3,zi=0,cn=1,on=2,Ui=0,kr=1,Fo=2,Vc=3,Gc=4,$d=5,tr=100,jd=101,Kd=102,Zd=103,Jd=104,Qd=200,th=201,eh=202,nh=203,Za=204,Ja=205,ih=206,rh=207,sh=208,oh=209,ah=210,lh=211,ch=212,uh=213,fh=214,Qa=0,tl=1,el=2,qr=3,nl=4,il=5,rl=6,sl=7,hf=0,dh=1,hh=2,Ii=0,ph=1,mh=2,gh=3,pf=4,_h=5,vh=6,xh=7,mf=300,Yr=301,$r=302,ol=303,al=304,Qo=306,jr=1e3,sr=1001,ll=1002,wn=1003,Mh=1004,$s=1005,Zn=1006,da=1007,or=1008,$n=1009,gf=1010,_f=1011,Ps=1012,Ql=1013,fr=1014,pi=1015,hr=1016,tc=1017,ec=1018,Ds=1020,vf=35902,xf=35899,Mf=1021,Sf=1022,Vn=1023,Ls=1026,Us=1027,yf=1028,nc=1029,Ef=1030,ic=1031,rc=1033,To=33776,wo=33777,Ao=33778,Ro=33779,cl=35840,ul=35841,fl=35842,dl=35843,hl=36196,pl=37492,ml=37496,gl=37808,_l=37809,vl=37810,xl=37811,Ml=37812,Sl=37813,yl=37814,El=37815,bl=37816,Tl=37817,wl=37818,Al=37819,Rl=37820,Cl=37821,Pl=36492,Dl=36494,Ll=36495,Ul=36283,Il=36284,Nl=36285,Fl=36286,Sh=3200,yh=3201,bf=0,Eh=1,Ri="",Ke="srgb",Kr="srgb-linear",Oo="linear",he="srgb",mr=7680,Wc=519,bh=512,Th=513,wh=514,Tf=515,Ah=516,Rh=517,Ch=518,Ph=519,Xc=35044,qc="300 es",Jn=2e3,Bo=2001;class is{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const r=i[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yc=1234567;const Ss=Math.PI/180,Is=180/Math.PI;function rs(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]).toLowerCase()}function Qt(n,t,e){return Math.max(t,Math.min(e,n))}function sc(n,t){return(n%t+t)%t}function Dh(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function Lh(n,t,e){return n!==t?(e-n)/(t-n):0}function ys(n,t,e){return(1-e)*n+e*t}function Uh(n,t,e,i){return ys(n,t,1-Math.exp(-e*i))}function Ih(n,t=1){return t-Math.abs(sc(n,t*2)-t)}function Nh(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Fh(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Oh(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Bh(n,t){return n+Math.random()*(t-n)}function zh(n){return n*(.5-Math.random())}function kh(n){n!==void 0&&(Yc=n);let t=Yc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hh(n){return n*Ss}function Vh(n){return n*Is}function Gh(n){return(n&n-1)===0&&n!==0}function Wh(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Xh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function qh(n,t,e,i,r){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),u=o((t+i)/2),f=s((t-i)/2),d=o((t-i)/2),h=s((i-t)/2),g=o((i-t)/2);switch(r){case"XYX":n.set(a*u,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*h,a*c);break;case"YXY":n.set(l*h,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*h,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Pr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function nn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Gn={DEG2RAD:Ss,RAD2DEG:Is,generateUUID:rs,clamp:Qt,euclideanModulo:sc,mapLinear:Dh,inverseLerp:Lh,lerp:ys,damp:Uh,pingpong:Ih,smoothstep:Nh,smootherstep:Fh,randInt:Oh,randFloat:Bh,randFloatSpread:zh,seededRandom:kh,degToRad:Hh,radToDeg:Vh,isPowerOfTwo:Gh,ceilPowerOfTwo:Wh,floorPowerOfTwo:Xh,setQuaternionFromProperEuler:qh,normalize:nn,denormalize:Pr};class ee{constructor(t=0,e=0){ee.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ss{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3];const d=s[o+0],h=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=h,t[e+2]=g,t[e+3]=_;return}if(f!==_||l!==d||c!==h||u!==g){let m=1-a;const p=l*d+c*h+u*g+f*_,E=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){const R=Math.sqrt(T),C=Math.atan2(R,p*E);m=Math.sin(m*C)/R,a=Math.sin(a*C)/R}const y=a*E;if(l=l*m+d*y,c=c*m+h*y,u=u*m+g*y,f=f*m+_*y,m===1-a){const R=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=R,c*=R,u*=R,f*=R}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],d=s[o+1],h=s[o+2],g=s[o+3];return t[e]=a*g+u*f+l*h-c*d,t[e+1]=l*g+u*d+c*f-a*h,t[e+2]=c*g+u*h+a*d-l*f,t[e+3]=u*g-a*f-l*d-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),d=l(i/2),h=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f-d*h*g;break;case"YXZ":this._x=d*u*f+c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f+d*h*g;break;case"ZXY":this._x=d*u*f-c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f-d*h*g;break;case"ZYX":this._x=d*u*f-c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f+d*h*g;break;case"YZX":this._x=d*u*f+c*h*g,this._y=c*h*f+d*u*g,this._z=c*u*g-d*h*f,this._w=c*u*f-d*h*g;break;case"XZY":this._x=d*u*f-c*h*g,this._y=c*h*f-d*u*g,this._z=c*u*g+d*h*f,this._w=c*u*f+d*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=i+a+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(i>a&&i>f){const h=2*Math.sqrt(1+i-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>f){const h=2*Math.sqrt(1+a-i-f);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+f-i-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const h=1-e;return this._w=h*o+e*this._w,this._x=h*i+e*this._x,this._y=h*r+e*this._y,this._z=h*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,i=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($c.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($c.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),u=2*(a*e-s*r),f=2*(s*i-o*e);return this.x=e+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ha.copy(this).projectOnVector(t),this.sub(ha)}reflect(t){return this.sub(ha.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ha=new F,$c=new ss;class Yt{constructor(t,e,i,r,s,o,a,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],h=i[5],g=i[8],_=r[0],m=r[3],p=r[6],E=r[1],T=r[4],y=r[7],R=r[2],C=r[5],L=r[8];return s[0]=o*_+a*E+l*R,s[3]=o*m+a*T+l*C,s[6]=o*p+a*y+l*L,s[1]=c*_+u*E+f*R,s[4]=c*m+u*T+f*C,s[7]=c*p+u*y+f*L,s[2]=d*_+h*E+g*R,s[5]=d*m+h*T+g*C,s[8]=d*p+h*y+g*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,d=a*l-u*s,h=c*s-o*l,g=e*f+i*d+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=f*_,t[1]=(r*c-u*i)*_,t[2]=(a*i-r*o)*_,t[3]=d*_,t[4]=(u*e-r*l)*_,t[5]=(r*s-a*e)*_,t[6]=h*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(pa.makeScale(t,e)),this}rotate(t){return this.premultiply(pa.makeRotation(-t)),this}translate(t,e){return this.premultiply(pa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const pa=new Yt;function wf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ns(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yh(){const n=Ns("canvas");return n.style.display="block",n}const jc={};function Fs(n){n in jc||(jc[n]=!0,console.warn(n))}function $h(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const Kc=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zc=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jh(){const n={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===he&&(r.r=mi(r.r),r.g=mi(r.g),r.b=mi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===he&&(r.r=Hr(r.r),r.g=Hr(r.g),r.b=Hr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ri?Oo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Fs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Fs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Kr]:{primaries:t,whitePoint:i,transfer:Oo,toXYZ:Kc,fromXYZ:Zc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:i,transfer:he,toXYZ:Kc,fromXYZ:Zc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),n}const oe=jh();function mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let gr;class Kh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{gr===void 0&&(gr=Ns("canvas")),gr.width=t.width,gr.height=t.height;const r=gr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=gr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ns("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=mi(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(mi(e[i]/255)*255):e[i]=mi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Zh=0;class oc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ma(r[o].image)):s.push(ma(r[o]))}else s=ma(r);i.url=s}return e||(t.images[this.uuid]=i),i}}function ma(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Kh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jh=0;const ga=new F;class We extends is{constructor(t=We.DEFAULT_IMAGE,e=We.DEFAULT_MAPPING,i=sr,r=sr,s=Zn,o=or,a=Vn,l=$n,c=We.DEFAULT_ANISOTROPY,u=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=rs(),this.name="",this.source=new oc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ga).x}get height(){return this.source.getSize(ga).y}get depth(){return this.source.getSize(ga).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jr:t.x=t.x-Math.floor(t.x);break;case sr:t.x=t.x<0?0:1;break;case ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jr:t.y=t.y-Math.floor(t.y);break;case sr:t.y=t.y<0?0:1;break;case ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=mf;We.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,i=0,r=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s;const l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(c+1)/2,y=(h+1)/2,R=(p+1)/2,C=(u+d)/4,L=(f+_)/4,I=(g+m)/4;return T>y&&T>R?T<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(T),r=C/i,s=L/i):y>R?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=C/r,s=I/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=L/s,r=I/s),this.set(i,r,s,e),this}let E=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(d-u)*(d-u));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(f-_)/E,this.z=(d-u)/E,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qh extends is{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const r={width:t,height:e,depth:i.depth},s=new We(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new oc(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gi extends Qh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Af extends We{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class tp extends We{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xi{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,On):On.fromBufferAttribute(s,o),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),js.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),js.copy(i.boundingBox)),js.applyMatrix4(t.matrixWorld),this.union(js)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ds),Ks.subVectors(this.max,ds),_r.subVectors(t.a,ds),vr.subVectors(t.b,ds),xr.subVectors(t.c,ds),Mi.subVectors(vr,_r),Si.subVectors(xr,vr),Xi.subVectors(_r,xr);let e=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-Xi.z,Xi.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,Xi.z,0,-Xi.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-Xi.y,Xi.x,0];return!_a(e,_r,vr,xr,Ks)||(e=[1,0,0,0,1,0,0,0,1],!_a(e,_r,vr,xr,Ks))?!1:(Zs.crossVectors(Mi,Si),e=[Zs.x,Zs.y,Zs.z],_a(e,_r,vr,xr,Ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const si=[new F,new F,new F,new F,new F,new F,new F,new F],On=new F,js=new xi,_r=new F,vr=new F,xr=new F,Mi=new F,Si=new F,Xi=new F,ds=new F,Ks=new F,Zs=new F,qi=new F;function _a(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){qi.fromArray(n,s);const a=r.x*Math.abs(qi.x)+r.y*Math.abs(qi.y)+r.z*Math.abs(qi.z),l=t.dot(qi),c=e.dot(qi),u=i.dot(qi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const ep=new xi,hs=new F,va=new F;class Vs{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):ep.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hs.subVectors(t,this.center);const e=hs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(hs,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(va.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hs.copy(t.center).add(va)),this.expandByPoint(hs.copy(t.center).sub(va))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const oi=new F,xa=new F,Js=new F,yi=new F,Ma=new F,Qs=new F,Sa=new F;class Rf{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){xa.copy(t).add(e).multiplyScalar(.5),Js.copy(e).sub(t).normalize(),yi.copy(this.origin).sub(xa);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Js),a=yi.dot(this.direction),l=-yi.dot(Js),c=yi.lengthSq(),u=Math.abs(1-o*o);let f,d,h,g;if(u>0)if(f=o*l-a,d=o*a-l,g=s*u,f>=0)if(d>=-g)if(d<=g){const _=1/u;f*=_,d*=_,h=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(xa).addScaledVector(Js,d),h}intersectSphere(t,e){oi.subVectors(t.center,this.origin);const i=oi.dot(this.direction),r=oi.dot(oi)-i*i,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),u>=0?(s=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,i,r,s){Ma.subVectors(e,t),Qs.subVectors(i,t),Sa.crossVectors(Ma,Qs);let o=this.direction.dot(Sa),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;yi.subVectors(this.origin,t);const l=a*this.direction.dot(Qs.crossVectors(yi,Qs));if(l<0)return null;const c=a*this.direction.dot(Ma.cross(yi));if(c<0||l+c>o)return null;const u=-a*yi.dot(Sa);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,i,r,s,o,a,l,c,u,f,d,h,g,_,m){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,u,f,d,h,g,_,m)}set(t,e,i,r,s,o,a,l,c,u,f,d,h,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/Mr.setFromMatrixColumn(t,0).length(),s=1/Mr.setFromMatrixColumn(t,1).length(),o=1/Mr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const d=o*u,h=o*f,g=a*u,_=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=h+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+h*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*u,h=l*f,g=c*u,_=c*f;e[0]=d+_*a,e[4]=g*a-h,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=h*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*u,h=l*f,g=c*u,_=c*f;e[0]=d-_*a,e[4]=-o*f,e[8]=g+h*a,e[1]=h+g*a,e[5]=o*u,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*u,h=o*f,g=a*u,_=a*f;e[0]=l*u,e[4]=g*c-h,e[8]=d*c+_,e[1]=l*f,e[5]=_*c+d,e[9]=h*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,h=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=_-d*f,e[8]=g*f+h,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=h*f+g,e[10]=d-_*f}else if(t.order==="XZY"){const d=o*l,h=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+_,e[5]=o*u,e[9]=h*f-g,e[2]=g*f-h,e[6]=a*u,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(np,t,ip)}lookAt(t,e,i){const r=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Ei.crossVectors(i,vn),Ei.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Ei.crossVectors(i,vn)),Ei.normalize(),to.crossVectors(vn,Ei),r[0]=Ei.x,r[4]=to.x,r[8]=vn.x,r[1]=Ei.y,r[5]=to.y,r[9]=vn.y,r[2]=Ei.z,r[6]=to.z,r[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],h=i[13],g=i[2],_=i[6],m=i[10],p=i[14],E=i[3],T=i[7],y=i[11],R=i[15],C=r[0],L=r[4],I=r[8],S=r[12],M=r[1],P=r[5],O=r[9],k=r[13],W=r[2],q=r[6],G=r[10],J=r[14],V=r[3],ot=r[7],ct=r[11],Ct=r[15];return s[0]=o*C+a*M+l*W+c*V,s[4]=o*L+a*P+l*q+c*ot,s[8]=o*I+a*O+l*G+c*ct,s[12]=o*S+a*k+l*J+c*Ct,s[1]=u*C+f*M+d*W+h*V,s[5]=u*L+f*P+d*q+h*ot,s[9]=u*I+f*O+d*G+h*ct,s[13]=u*S+f*k+d*J+h*Ct,s[2]=g*C+_*M+m*W+p*V,s[6]=g*L+_*P+m*q+p*ot,s[10]=g*I+_*O+m*G+p*ct,s[14]=g*S+_*k+m*J+p*Ct,s[3]=E*C+T*M+y*W+R*V,s[7]=E*L+T*P+y*q+R*ot,s[11]=E*I+T*O+y*G+R*ct,s[15]=E*S+T*k+y*J+R*Ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],h=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*h-i*l*h)+_*(+e*l*h-e*c*d+s*o*d-r*o*h+r*c*u-s*l*u)+m*(+e*c*f-e*a*h-s*o*f+i*o*h+s*a*u-i*c*u)+p*(-r*a*u-e*l*f+e*a*d+r*o*f-i*o*d+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],h=t[11],g=t[12],_=t[13],m=t[14],p=t[15],E=f*m*c-_*d*c+_*l*h-a*m*h-f*l*p+a*d*p,T=g*d*c-u*m*c-g*l*h+o*m*h+u*l*p-o*d*p,y=u*_*c-g*f*c+g*a*h-o*_*h-u*a*p+o*f*p,R=g*f*l-u*_*l-g*a*d+o*_*d+u*a*m-o*f*m,C=e*E+i*T+r*y+s*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/C;return t[0]=E*L,t[1]=(_*d*s-f*m*s-_*r*h+i*m*h+f*r*p-i*d*p)*L,t[2]=(a*m*s-_*l*s+_*r*c-i*m*c-a*r*p+i*l*p)*L,t[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*h-i*l*h)*L,t[4]=T*L,t[5]=(u*m*s-g*d*s+g*r*h-e*m*h-u*r*p+e*d*p)*L,t[6]=(g*l*s-o*m*s-g*r*c+e*m*c+o*r*p-e*l*p)*L,t[7]=(o*d*s-u*l*s+u*r*c-e*d*c-o*r*h+e*l*h)*L,t[8]=y*L,t[9]=(g*f*s-u*_*s-g*i*h+e*_*h+u*i*p-e*f*p)*L,t[10]=(o*_*s-g*a*s+g*i*c-e*_*c-o*i*p+e*a*p)*L,t[11]=(u*a*s-o*f*s-u*i*c+e*f*c+o*i*h-e*a*h)*L,t[12]=R*L,t[13]=(u*_*r-g*f*r+g*i*d-e*_*d-u*i*m+e*f*m)*L,t[14]=(g*a*r-o*_*r-g*i*l+e*_*l+o*i*m-e*a*m)*L,t[15]=(o*f*r-u*a*r+u*i*l-e*f*l-o*i*d+e*a*d)*L,this}scale(t){const e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,f=a+a,d=s*c,h=s*u,g=s*f,_=o*u,m=o*f,p=a*f,E=l*c,T=l*u,y=l*f,R=i.x,C=i.y,L=i.z;return r[0]=(1-(_+p))*R,r[1]=(h+y)*R,r[2]=(g-T)*R,r[3]=0,r[4]=(h-y)*C,r[5]=(1-(d+p))*C,r[6]=(m+E)*C,r[7]=0,r[8]=(g+T)*L,r[9]=(m-E)*L,r[10]=(1-(d+_))*L,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let s=Mr.set(r[0],r[1],r[2]).length();const o=Mr.set(r[4],r[5],r[6]).length(),a=Mr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Bn.copy(this);const c=1/s,u=1/o,f=1/a;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=f,Bn.elements[9]*=f,Bn.elements[10]*=f,e.setFromRotationMatrix(Bn),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=Jn,l=!1){const c=this.elements,u=2*s/(e-t),f=2*s/(i-r),d=(e+t)/(e-t),h=(i+r)/(i-r);let g,_;if(l)g=s/(o-s),_=o*s/(o-s);else if(a===Jn)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Bo)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=Jn,l=!1){const c=this.elements,u=2/(e-t),f=2/(i-r),d=-(e+t)/(e-t),h=-(i+r)/(i-r);let g,_;if(l)g=1/(o-s),_=o/(o-s);else if(a===Jn)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===Bo)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Mr=new F,Bn=new me,np=new F(0,0,0),ip=new F(1,1,1),Ei=new F,to=new F,vn=new F,Jc=new me,Qc=new ss;class ii{constructor(t=0,e=0,i=0,r=ii.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],h=r[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Jc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qc.setFromEuler(this),this.setFromQuaternion(Qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ii.DEFAULT_ORDER="XYZ";class Cf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let rp=0;const tu=new F,Sr=new ss,ai=new me,eo=new F,ps=new F,sp=new F,op=new ss,eu=new F(1,0,0),nu=new F(0,1,0),iu=new F(0,0,1),ru={type:"added"},ap={type:"removed"},yr={type:"childadded",child:null},ya={type:"childremoved",child:null};class ze extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new F,e=new ii,i=new ss,r=new F(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new me},normalMatrix:{value:new Yt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.premultiply(Sr),this}rotateX(t){return this.rotateOnAxis(eu,t)}rotateY(t){return this.rotateOnAxis(nu,t)}rotateZ(t){return this.rotateOnAxis(iu,t)}translateOnAxis(t,e){return tu.copy(t).applyQuaternion(this.quaternion),this.position.add(tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(eu,t)}translateY(t){return this.translateOnAxis(nu,t)}translateZ(t){return this.translateOnAxis(iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?eo.copy(t):eo.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(ps,eo,this.up):ai.lookAt(eo,ps,this.up),this.quaternion.setFromRotationMatrix(ai),r&&(ai.extractRotation(r.matrixWorld),Sr.setFromRotationMatrix(ai),this.quaternion.premultiply(Sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ru),yr.child=t,this.dispatchEvent(yr),yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ap),ya.child=t,this.dispatchEvent(ya),ya.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ru),yr.child=t,this.dispatchEvent(yr),yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,t,sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),h=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}ze.DEFAULT_UP=new F(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zn=new F,li=new F,Ea=new F,ci=new F,Er=new F,br=new F,su=new F,ba=new F,Ta=new F,wa=new F,Aa=new Te,Ra=new Te,Ca=new Te;class kn{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),zn.subVectors(t,e),r.cross(zn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){zn.subVectors(r,e),li.subVectors(i,e),Ea.subVectors(t,e);const o=zn.dot(zn),a=zn.dot(li),l=zn.dot(Ea),c=li.dot(li),u=li.dot(Ea),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,h=(c*l-a*u)*d,g=(o*u-a*l)*d;return s.set(1-h-g,g,h)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ci.x),l.addScaledVector(o,ci.y),l.addScaledVector(a,ci.z),l)}static getInterpolatedAttribute(t,e,i,r,s,o){return Aa.setScalar(0),Ra.setScalar(0),Ca.setScalar(0),Aa.fromBufferAttribute(t,e),Ra.fromBufferAttribute(t,i),Ca.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Aa,s.x),o.addScaledVector(Ra,s.y),o.addScaledVector(Ca,s.z),o}static isFrontFacing(t,e,i,r){return zn.subVectors(i,e),li.subVectors(t,e),zn.cross(li).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),zn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return kn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return kn.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,s=this.c;let o,a;Er.subVectors(r,i),br.subVectors(s,i),ba.subVectors(t,i);const l=Er.dot(ba),c=br.dot(ba);if(l<=0&&c<=0)return e.copy(i);Ta.subVectors(t,r);const u=Er.dot(Ta),f=br.dot(Ta);if(u>=0&&f<=u)return e.copy(r);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(Er,o);wa.subVectors(t,s);const h=Er.dot(wa),g=br.dot(wa);if(g>=0&&h<=g)return e.copy(s);const _=h*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(br,a);const m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return su.subVectors(s,r),a=(f-u)/(f-u+(h-g)),e.copy(r).addScaledVector(su,a);const p=1/(m+_+d);return o=_*p,a=d*p,e.copy(i).addScaledVector(Er,o).addScaledVector(br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},no={h:0,s:0,l:0};function Pa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class xt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=oe.workingColorSpace){if(t=sc(t,1),e=Qt(e,0,1),i=Qt(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Pa(o,s,t+1/3),this.g=Pa(o,s,t),this.b=Pa(o,s,t-1/3)}return oe.colorSpaceToWorking(this,r),this}setStyle(t,e=Ke){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){const i=Pf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Hr(t.r),this.g=Hr(t.g),this.b=Hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return oe.workingToColorSpace($e.copy(this),t),Math.round(Qt($e.r*255,0,255))*65536+Math.round(Qt($e.g*255,0,255))*256+Math.round(Qt($e.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace($e.copy(this),e);const i=$e.r,r=$e.g,s=$e.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Ke){oe.workingToColorSpace($e.copy(this),t);const e=$e.r,i=$e.g,r=$e.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(no);const i=ys(bi.h,no.h,e),r=ys(bi.s,no.s,e),s=ys(bi.l,no.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $e=new xt;xt.NAMES=Pf;let lp=0;class os extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=kr,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Za,this.blendDst=Ja,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mr,this.stencilZFail=mr,this.stencilZPass=mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==kr&&(i.blending=this.blending),this.side!==zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Za&&(i.blendSrc=this.blendSrc),this.blendDst!==Ja&&(i.blendDst=this.blendDst),this.blendEquation!==tr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==qr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==mr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==mr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Df extends os{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=hf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ue=new F,io=new ee;let cp=0;class Un{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Xc,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)io.fromBufferAttribute(this,e),io.applyMatrix3(t),this.setXY(e,io.x,io.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Pr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=nn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pr(e,this.array)),e}setX(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pr(e,this.array)),e}setY(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pr(e,this.array)),e}setW(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),i=nn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),i=nn(i,this.array),r=nn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),i=nn(i,this.array),r=nn(r,this.array),s=nn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xc&&(t.usage=this.usage),t}}class Lf extends Un{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Uf extends Un{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class hn extends Un{constructor(t,e,i){super(new Float32Array(t),e,i)}}let up=0;const Ln=new me,Da=new ze,Tr=new F,xn=new xi,ms=new xi,Oe=new F;class Rn extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wf(t)?Uf:Lf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Yt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,i){return Ln.makeTranslation(t,e,i),this.applyMatrix4(Ln),this}scale(t,e,i){return Ln.makeScale(t,e,i),this.applyMatrix4(Ln),this}lookAt(t){return Da.lookAt(t),Da.updateMatrix(),this.applyMatrix4(Da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new hn(i,3))}else{const i=Math.min(t.length,e.count);for(let r=0;r<i;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const s=e[i];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const i=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];ms.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(xn.min,ms.min),xn.expandByPoint(Oe),Oe.addVectors(xn.max,ms.max),xn.expandByPoint(Oe)):(xn.expandByPoint(ms.min),xn.expandByPoint(ms.max))}xn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Oe.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Oe));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Oe.fromBufferAttribute(a,c),l&&(Tr.fromBufferAttribute(t,c),Oe.add(Tr)),r=Math.max(r,i.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Un(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new F,l[I]=new F;const c=new F,u=new F,f=new F,d=new ee,h=new ee,g=new ee,_=new F,m=new F;function p(I,S,M){c.fromBufferAttribute(i,I),u.fromBufferAttribute(i,S),f.fromBufferAttribute(i,M),d.fromBufferAttribute(s,I),h.fromBufferAttribute(s,S),g.fromBufferAttribute(s,M),u.sub(c),f.sub(c),h.sub(d),g.sub(d);const P=1/(h.x*g.y-g.x*h.y);isFinite(P)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(P),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(P),a[I].add(_),a[S].add(_),a[M].add(_),l[I].add(m),l[S].add(m),l[M].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let I=0,S=E.length;I<S;++I){const M=E[I],P=M.start,O=M.count;for(let k=P,W=P+O;k<W;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const T=new F,y=new F,R=new F,C=new F;function L(I){R.fromBufferAttribute(r,I),C.copy(R);const S=a[I];T.copy(S),T.sub(R.multiplyScalar(R.dot(S))).normalize(),y.crossVectors(C,S);const P=y.dot(l[I])<0?-1:1;o.setXYZW(I,T.x,T.y,T.z,P)}for(let I=0,S=E.length;I<S;++I){const M=E[I],P=M.start,O=M.count;for(let k=P,W=P+O;k<W;k+=3)L(t.getX(k+0)),L(t.getX(k+1)),L(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Un(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);const r=new F,s=new F,o=new F,a=new F,l=new F,c=new F,u=new F,f=new F;if(t)for(let d=0,h=t.count;d<h;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=e.count;d<h;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u);let h=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?h=l[_]*a.data.stride+a.offset:h=l[_]*u;for(let p=0;p<u;p++)d[g++]=c[h++]}return new Un(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Rn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=t(l,i);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const d=c[u],h=t(d,i);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const h=c[f];u.push(h.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const r=t.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],f=s[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ou=new me,Yi=new Rf,ro=new Vs,au=new F,so=new F,oo=new F,ao=new F,La=new F,lo=new F,lu=new F,co=new F;class ln extends ze{constructor(t=new Rn,e=new Df){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){lo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(La.fromBufferAttribute(f,t),o?lo.addScaledVector(La,u):lo.addScaledVector(La.sub(e),u))}e.add(lo)}return e}raycast(t,e){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ro.copy(i.boundingSphere),ro.applyMatrix4(s),Yi.copy(t.ray).recast(t.near),!(ro.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(ro,au)===null||Yi.origin.distanceToSquared(au)>(t.far-t.near)**2))&&(ou.copy(s).invert(),Yi.copy(t.ray).applyMatrix4(ou),!(i.boundingBox!==null&&Yi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],E=Math.max(m.start,h.start),T=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let y=E,R=T;y<R;y+=3){const C=a.getX(y),L=a.getX(y+1),I=a.getX(y+2);r=uo(this,p,t,i,c,u,f,C,L,I),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let m=g,p=_;m<p;m+=3){const E=a.getX(m),T=a.getX(m+1),y=a.getX(m+2);r=uo(this,o,t,i,c,u,f,E,T,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],E=Math.max(m.start,h.start),T=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let y=E,R=T;y<R;y+=3){const C=y,L=y+1,I=y+2;r=uo(this,p,t,i,c,u,f,C,L,I),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let m=g,p=_;m<p;m+=3){const E=m,T=m+1,y=m+2;r=uo(this,o,t,i,c,u,f,E,T,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function fp(n,t,e,i,r,s,o,a){let l;if(t.side===cn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===zi,a),l===null)return null;co.copy(a),co.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(co);return c<e.near||c>e.far?null:{distance:c,point:co.clone(),object:n}}function uo(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,so),n.getVertexPosition(l,oo),n.getVertexPosition(c,ao);const u=fp(n,t,e,i,so,oo,ao,lu);if(u){const f=new F;kn.getBarycoord(lu,so,oo,ao,f),r&&(u.uv=kn.getInterpolatedAttribute(r,a,l,c,f,new ee)),s&&(u.uv1=kn.getInterpolatedAttribute(s,a,l,c,f,new ee)),o&&(u.normal=kn.getInterpolatedAttribute(o,a,l,c,f,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new F,materialIndex:0};kn.getNormal(so,oo,ao,d.normal),u.face=d,u.barycoord=f}return u}class Gs extends Rn{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let d=0,h=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new hn(c,3)),this.setAttribute("normal",new hn(u,3)),this.setAttribute("uv",new hn(f,2));function g(_,m,p,E,T,y,R,C,L,I,S){const M=y/L,P=R/I,O=y/2,k=R/2,W=C/2,q=L+1,G=I+1;let J=0,V=0;const ot=new F;for(let ct=0;ct<G;ct++){const Ct=ct*P-k;for(let Kt=0;Kt<q;Kt++){const fe=Kt*M-O;ot[_]=fe*E,ot[m]=Ct*T,ot[p]=W,c.push(ot.x,ot.y,ot.z),ot[_]=0,ot[m]=0,ot[p]=C>0?1:-1,u.push(ot.x,ot.y,ot.z),f.push(Kt/L),f.push(1-ct/I),J+=1}}for(let ct=0;ct<I;ct++)for(let Ct=0;Ct<L;Ct++){const Kt=d+Ct+q*ct,fe=d+Ct+q*(ct+1),ge=d+(Ct+1)+q*(ct+1),ne=d+(Ct+1)+q*ct;l.push(Kt,fe,ne),l.push(fe,ge,ne),V+=6}a.addGroup(h,V,S),h+=V,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Zr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function rn(n){const t={};for(let e=0;e<n.length;e++){const i=Zr(n[e]);for(const r in i)t[r]=i[r]}return t}function dp(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function If(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const Nf={clone:Zr,merge:rn};var hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class un extends os{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hp,this.fragmentShader=pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zr(t.uniforms),this.uniformsGroups=dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Ff extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ti=new F,cu=new ee,uu=new ee;class yn extends Ff{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,cu,uu),e.subVectors(uu,cu)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ss*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const wr=-90,Ar=1;class mp extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new yn(wr,Ar,t,e);r.layers=this.layers,this.add(r);const s=new yn(wr,Ar,t,e);s.layers=this.layers,this.add(s);const o=new yn(wr,Ar,t,e);o.layers=this.layers,this.add(o);const a=new yn(wr,Ar,t,e);a.layers=this.layers,this.add(a);const l=new yn(wr,Ar,t,e);l.layers=this.layers,this.add(l);const c=new yn(wr,Ar,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===Jn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,r),t.render(e,u),t.setRenderTarget(f,d,h),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Of extends We{constructor(t=[],e=Yr,i,r,s,o,a,l,c,u){super(t,e,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class gp extends gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Of(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Gs(5,5,5),s=new un({name:"CubemapFromEquirect",uniforms:Zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:Ui});s.uniforms.tEquirect.value=e;const o=new ln(r,s),a=e.minFilter;return e.minFilter===or&&(e.minFilter=Zn),new mp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}}class Lr extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _p={type:"move"};class Ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,g=.005;c.inputState.pinching&&d>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_p)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Lr;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class ac{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new xt(t),this.density=e}clone(){return new ac(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Bf extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class vp extends We{constructor(t=null,e=1,i=1,r,s,o,a,l,c=wn,u=wn,f,d){super(null,o,a,l,c,u,r,s,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xp extends Un{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ia=new F,Mp=new F,Sp=new Yt;class Ai{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=Ia.subVectors(i,e).cross(Mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ia),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Sp.getNormalMatrix(t),r=this.coplanarPoint(Ia).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $i=new Vs,yp=new ee(.5,.5),fo=new F;class as{constructor(t=new Ai,e=new Ai,i=new Ai,r=new Ai,s=new Ai,o=new Ai){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Jn,i=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],d=s[6],h=s[7],g=s[8],_=s[9],m=s[10],p=s[11],E=s[12],T=s[13],y=s[14],R=s[15];if(r[0].setComponents(c-o,h-u,p-g,R-E).normalize(),r[1].setComponents(c+o,h+u,p+g,R+E).normalize(),r[2].setComponents(c+a,h+f,p+_,R+T).normalize(),r[3].setComponents(c-a,h-f,p-_,R-T).normalize(),i)r[4].setComponents(l,d,m,y).normalize(),r[5].setComponents(c-l,h-d,p-m,R-y).normalize();else if(r[4].setComponents(c-l,h-d,p-m,R-y).normalize(),e===Jn)r[5].setComponents(c+l,h+d,p+m,R+y).normalize();else if(e===Bo)r[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){$i.center.set(0,0,0);const e=yp.distanceTo(t.center);return $i.radius=.7071067811865476+e,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(fo.x=r.normal.x>0?t.max.x:t.min.x,fo.y=r.normal.y>0?t.max.y:t.min.y,fo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(fo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ep extends os{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const fu=new me,Ol=new Rf,ho=new Vs,po=new F;class bp extends ze{constructor(t=new Rn,e=new Ep){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ho.copy(i.boundingSphere),ho.applyMatrix4(r),ho.radius+=s,t.ray.intersectsSphere(ho)===!1)return;fu.copy(r).invert(),Ol.copy(t.ray).applyMatrix4(fu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let g=d,_=h;g<_;g++){const m=c.getX(g);po.fromBufferAttribute(f,m),du(po,m,l,r,t,e,this)}}else{const d=Math.max(0,o.start),h=Math.min(f.count,o.start+o.count);for(let g=d,_=h;g<_;g++)po.fromBufferAttribute(f,g),du(po,g,l,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function du(n,t,e,i,r,s,o){const a=Ol.distanceSqToPoint(n);if(a<e){const l=new F;Ol.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ta extends We{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class lc extends We{constructor(t,e,i=fr,r,s,o,a=wn,l=wn,c,u=Ls,f=1){if(u!==Ls&&u!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:f};super(d,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new oc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class zf extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Vi extends Rn{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=t/a,d=e/l,h=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const E=p*d-o;for(let T=0;T<c;T++){const y=T*f-s;g.push(y,-E,0),_.push(0,0,1),m.push(T/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<a;E++){const T=E+c*p,y=E+c*(p+1),R=E+1+c*(p+1),C=E+1+c*p;h.push(T,y,C),h.push(y,R,C)}this.setIndex(h),this.setAttribute("position",new hn(g,3)),this.setAttribute("normal",new hn(_,3)),this.setAttribute("uv",new hn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vi(t.width,t.height,t.widthSegments,t.heightSegments)}}class cc extends Rn{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new F,d=new F,h=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const E=[],T=p/i;let y=0;p===0&&o===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let R=0;R<=e;R++){const C=R/e;f.x=-t*Math.cos(r+C*s)*Math.sin(o+T*a),f.y=t*Math.cos(o+T*a),f.z=t*Math.sin(r+C*s)*Math.sin(o+T*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),m.push(C+y,1-T),E.push(c++)}u.push(E)}for(let p=0;p<i;p++)for(let E=0;E<e;E++){const T=u[p][E+1],y=u[p][E],R=u[p+1][E],C=u[p+1][E+1];(p!==0||o>0)&&h.push(T,y,C),(p!==i-1||l<Math.PI)&&h.push(y,R,C)}this.setIndex(h),this.setAttribute("position",new hn(g,3)),this.setAttribute("normal",new hn(_,3)),this.setAttribute("uv",new hn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Tp extends os{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bf,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class wp extends os{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ap extends os{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Na={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Rp{constructor(t,e,i){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){const f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){const h=c[f],g=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Cp=new Rp;class uc{constructor(t){this.manager=t!==void 0?t:Cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}uc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Rr=new WeakMap;class Pp extends uc{constructor(t){super(t)}load(t,e,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Na.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let f=Rr.get(o);f===void 0&&(f=[],Rr.set(o,f)),f.push({onLoad:e,onError:r})}return o}const a=Ns("img");function l(){u(),e&&e(this);const f=Rr.get(this)||[];for(let d=0;d<f.length;d++){const h=f[d];h.onLoad&&h.onLoad(this)}Rr.delete(this),s.manager.itemEnd(t)}function c(f){u(),r&&r(f),Na.remove(`image:${t}`);const d=Rr.get(this)||[];for(let h=0;h<d.length;h++){const g=d[h];g.onError&&g.onError(f)}Rr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Na.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}}class Dp extends uc{constructor(t){super(t)}load(t,e,i,r){const s=new We,o=new Pp(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},i,r),s}}class kf extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Lp extends kf{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Fa=new me,hu=new F,pu=new F;class Up{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;hu.setFromMatrixPosition(t.matrixWorld),e.position.copy(hu),pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pu),e.updateMatrixWorld(),Fa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Fa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class fc extends Ff{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ip extends Up{constructor(){super(new fc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Np extends kf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new Ip}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Fp extends Rn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Op extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function mu(n,t,e,i){const r=Bp(i);switch(e){case Mf:return n*t;case yf:return n*t/r.components*r.byteLength;case nc:return n*t/r.components*r.byteLength;case Ef:return n*t*2/r.components*r.byteLength;case ic:return n*t*2/r.components*r.byteLength;case Sf:return n*t*3/r.components*r.byteLength;case Vn:return n*t*4/r.components*r.byteLength;case rc:return n*t*4/r.components*r.byteLength;case To:case wo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ao:case Ro:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ul:case dl:return Math.max(n,16)*Math.max(t,8)/4;case cl:case fl:return Math.max(n,8)*Math.max(t,8)/2;case hl:case pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case vl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case yl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case El:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case bl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case wl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Al:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Pl:case Dl:case Ll:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ul:case Il:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Nl:case Fl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bp(n){switch(n){case $n:case gf:return{byteLength:1,components:1};case Ps:case _f:case hr:return{byteLength:2,components:1};case tc:case ec:return{byteLength:2,components:4};case fr:case Ql:case pi:return{byteLength:4,components:1};case vf:case xf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jl);function Hf(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function zp(n){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<f.length;h++){const g=f[d],_=f[h];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,f[d]=_)}f.length=d+1;for(let h=0,g=f.length;h<g;h++){const _=f[h];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hp=`#ifdef USE_ALPHAHASH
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
#endif`,Vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qp=`#ifdef USE_AOMAP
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
#endif`,Yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$p=`#ifdef USE_BATCHING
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
#endif`,jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qp=`#ifdef USE_IRIDESCENCE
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
#endif`,t0=`#ifdef USE_BUMPMAP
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,c0=`#define PI 3.141592653589793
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
} // validated`,u0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,f0=`vec3 transformedNormal = objectNormal;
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
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g0="gl_FragColor = linearToOutputTexel( gl_FragColor );",_0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A0=`#ifdef USE_GRADIENTMAP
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
}`,R0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,C0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D0=`uniform bool receiveShadow;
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
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,U0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O0=`PhysicalMaterial material;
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
#endif`,B0=`struct PhysicalMaterial {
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
}`,z0=`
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j0=`#if defined( USE_POINTS_UV )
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
#endif`,K0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`#ifdef USE_MORPHTARGETS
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
#endif`,nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lm=`#ifdef USE_NORMALMAP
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
#endif`,cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bm=`float getShadowMask() {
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
}`,Tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,Cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,km=`uniform sampler2D t2D;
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`#include <common>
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
}`,qm=`#if DEPTH_PACKING == 3200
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
}`,Ym=`#define DISTANCE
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
}`,$m=`#define DISTANCE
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`uniform float scale;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#define LAMBERT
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
}`,ng=`#define LAMBERT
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
}`,ig=`#define MATCAP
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
}`,rg=`#define MATCAP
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
}`,sg=`#define NORMAL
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
}`,og=`#define NORMAL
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
}`,ag=`#define PHONG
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
}`,lg=`#define PHONG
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
}`,cg=`#define STANDARD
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
}`,ug=`#define STANDARD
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
}`,fg=`#define TOON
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
}`,dg=`#define TOON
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
}`,hg=`uniform float size;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 color;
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
}`,_g=`uniform float rotation;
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
}`,vg=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:kp,alphahash_pars_fragment:Hp,alphamap_fragment:Vp,alphamap_pars_fragment:Gp,alphatest_fragment:Wp,alphatest_pars_fragment:Xp,aomap_fragment:qp,aomap_pars_fragment:Yp,batching_pars_vertex:$p,batching_vertex:jp,begin_vertex:Kp,beginnormal_vertex:Zp,bsdfs:Jp,iridescence_fragment:Qp,bumpmap_pars_fragment:t0,clipping_planes_fragment:e0,clipping_planes_pars_fragment:n0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:r0,color_fragment:s0,color_pars_fragment:o0,color_pars_vertex:a0,color_vertex:l0,common:c0,cube_uv_reflection_fragment:u0,defaultnormal_vertex:f0,displacementmap_pars_vertex:d0,displacementmap_vertex:h0,emissivemap_fragment:p0,emissivemap_pars_fragment:m0,colorspace_fragment:g0,colorspace_pars_fragment:_0,envmap_fragment:v0,envmap_common_pars_fragment:x0,envmap_pars_fragment:M0,envmap_pars_vertex:S0,envmap_physical_pars_fragment:L0,envmap_vertex:y0,fog_vertex:E0,fog_pars_vertex:b0,fog_fragment:T0,fog_pars_fragment:w0,gradientmap_pars_fragment:A0,lightmap_pars_fragment:R0,lights_lambert_fragment:C0,lights_lambert_pars_fragment:P0,lights_pars_begin:D0,lights_toon_fragment:U0,lights_toon_pars_fragment:I0,lights_phong_fragment:N0,lights_phong_pars_fragment:F0,lights_physical_fragment:O0,lights_physical_pars_fragment:B0,lights_fragment_begin:z0,lights_fragment_maps:k0,lights_fragment_end:H0,logdepthbuf_fragment:V0,logdepthbuf_pars_fragment:G0,logdepthbuf_pars_vertex:W0,logdepthbuf_vertex:X0,map_fragment:q0,map_pars_fragment:Y0,map_particle_fragment:$0,map_particle_pars_fragment:j0,metalnessmap_fragment:K0,metalnessmap_pars_fragment:Z0,morphinstance_vertex:J0,morphcolor_vertex:Q0,morphnormal_vertex:tm,morphtarget_pars_vertex:em,morphtarget_vertex:nm,normal_fragment_begin:im,normal_fragment_maps:rm,normal_pars_fragment:sm,normal_pars_vertex:om,normal_vertex:am,normalmap_pars_fragment:lm,clearcoat_normal_fragment_begin:cm,clearcoat_normal_fragment_maps:um,clearcoat_pars_fragment:fm,iridescence_pars_fragment:dm,opaque_fragment:hm,packing:pm,premultiplied_alpha_fragment:mm,project_vertex:gm,dithering_fragment:_m,dithering_pars_fragment:vm,roughnessmap_fragment:xm,roughnessmap_pars_fragment:Mm,shadowmap_pars_fragment:Sm,shadowmap_pars_vertex:ym,shadowmap_vertex:Em,shadowmask_pars_fragment:bm,skinbase_vertex:Tm,skinning_pars_vertex:wm,skinning_vertex:Am,skinnormal_vertex:Rm,specularmap_fragment:Cm,specularmap_pars_fragment:Pm,tonemapping_fragment:Dm,tonemapping_pars_fragment:Lm,transmission_fragment:Um,transmission_pars_fragment:Im,uv_pars_fragment:Nm,uv_pars_vertex:Fm,uv_vertex:Om,worldpos_vertex:Bm,background_vert:zm,background_frag:km,backgroundCube_vert:Hm,backgroundCube_frag:Vm,cube_vert:Gm,cube_frag:Wm,depth_vert:Xm,depth_frag:qm,distanceRGBA_vert:Ym,distanceRGBA_frag:$m,equirect_vert:jm,equirect_frag:Km,linedashed_vert:Zm,linedashed_frag:Jm,meshbasic_vert:Qm,meshbasic_frag:tg,meshlambert_vert:eg,meshlambert_frag:ng,meshmatcap_vert:ig,meshmatcap_frag:rg,meshnormal_vert:sg,meshnormal_frag:og,meshphong_vert:ag,meshphong_frag:lg,meshphysical_vert:cg,meshphysical_frag:ug,meshtoon_vert:fg,meshtoon_frag:dg,points_vert:hg,points_frag:pg,shadow_vert:mg,shadow_frag:gg,sprite_vert:_g,sprite_frag:vg},lt={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Kn={basic:{uniforms:rn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:rn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new xt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:rn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:rn([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:rn([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new xt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:rn([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:rn([lt.points,lt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:rn([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:rn([lt.common,lt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:rn([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:rn([lt.sprite,lt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:rn([lt.common,lt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:rn([lt.lights,lt.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Kn.physical={uniforms:rn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const mo={r:0,b:0,g:0},ji=new ii,xg=new me;function Mg(n,t,e,i,r,s,o){const a=new xt(0);let l=s===!0?0:1,c,u,f=null,d=0,h=null;function g(T){let y=T.isScene===!0?T.background:null;return y&&y.isTexture&&(y=(T.backgroundBlurriness>0?e:t).get(y)),y}function _(T){let y=!1;const R=g(T);R===null?p(a,l):R&&R.isColor&&(p(R,1),y=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,y){const R=g(y);R&&(R.isCubeTexture||R.mapping===Qo)?(u===void 0&&(u=new ln(new Gs(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:Zr(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ji.copy(y.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(xg.makeRotationFromEuler(ji)),u.material.toneMapped=oe.getTransfer(R.colorSpace)!==he,(f!==R||d!==R.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,f=R,d=R.version,h=n.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new ln(new Vi(2,2),new un({name:"BackgroundMaterial",uniforms:Zr(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=oe.getTransfer(R.colorSpace)!==he,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||d!==R.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=R,d=R.version,h=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,y){T.getRGB(mo,If(n)),i.buffers.color.setClear(mo.r,mo.g,mo.b,y,o)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,y=1){a.set(T),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(a,l)},render:_,addToRenderList:m,dispose:E}}function Sg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(M,P,O,k,W){let q=!1;const G=f(k,O,P);s!==G&&(s=G,c(s.object)),q=h(M,k,O,W),q&&g(M,k,O,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,y(M,P,O,k),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function f(M,P,O){const k=O.wireframe===!0;let W=i[M.id];W===void 0&&(W={},i[M.id]=W);let q=W[P.id];q===void 0&&(q={},W[P.id]=q);let G=q[k];return G===void 0&&(G=d(l()),q[k]=G),G}function d(M){const P=[],O=[],k=[];for(let W=0;W<e;W++)P[W]=0,O[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:k,object:M,attributes:{},index:null}}function h(M,P,O,k){const W=s.attributes,q=P.attributes;let G=0;const J=O.getAttributes();for(const V in J)if(J[V].location>=0){const ct=W[V];let Ct=q[V];if(Ct===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(Ct=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(Ct=M.instanceColor)),ct===void 0||ct.attribute!==Ct||Ct&&ct.data!==Ct.data)return!0;G++}return s.attributesNum!==G||s.index!==k}function g(M,P,O,k){const W={},q=P.attributes;let G=0;const J=O.getAttributes();for(const V in J)if(J[V].location>=0){let ct=q[V];ct===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor));const Ct={};Ct.attribute=ct,ct&&ct.data&&(Ct.data=ct.data),W[V]=Ct,G++}s.attributes=W,s.attributesNum=G,s.index=k}function _(){const M=s.newAttributes;for(let P=0,O=M.length;P<O;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){const O=s.newAttributes,k=s.enabledAttributes,W=s.attributeDivisors;O[M]=1,k[M]===0&&(n.enableVertexAttribArray(M),k[M]=1),W[M]!==P&&(n.vertexAttribDivisor(M,P),W[M]=P)}function E(){const M=s.newAttributes,P=s.enabledAttributes;for(let O=0,k=P.length;O<k;O++)P[O]!==M[O]&&(n.disableVertexAttribArray(O),P[O]=0)}function T(M,P,O,k,W,q,G){G===!0?n.vertexAttribIPointer(M,P,O,W,q):n.vertexAttribPointer(M,P,O,k,W,q)}function y(M,P,O,k){_();const W=k.attributes,q=O.getAttributes(),G=P.defaultAttributeValues;for(const J in q){const V=q[J];if(V.location>=0){let ot=W[J];if(ot===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor)),ot!==void 0){const ct=ot.normalized,Ct=ot.itemSize,Kt=t.get(ot);if(Kt===void 0)continue;const fe=Kt.buffer,ge=Kt.type,ne=Kt.bytesPerElement,$=ge===n.INT||ge===n.UNSIGNED_INT||ot.gpuType===Ql;if(ot.isInterleavedBufferAttribute){const K=ot.data,Mt=K.stride,Vt=ot.offset;if(K.isInstancedInterleavedBuffer){for(let Dt=0;Dt<V.locationSize;Dt++)p(V.location+Dt,K.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Dt=0;Dt<V.locationSize;Dt++)m(V.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let Dt=0;Dt<V.locationSize;Dt++)T(V.location+Dt,Ct/V.locationSize,ge,ct,Mt*ne,(Vt+Ct/V.locationSize*Dt)*ne,$)}else{if(ot.isInstancedBufferAttribute){for(let K=0;K<V.locationSize;K++)p(V.location+K,ot.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let K=0;K<V.locationSize;K++)m(V.location+K);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let K=0;K<V.locationSize;K++)T(V.location+K,Ct/V.locationSize,ge,ct,Ct*ne,Ct/V.locationSize*K*ne,$)}}else if(G!==void 0){const ct=G[J];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(V.location,ct);break;case 3:n.vertexAttrib3fv(V.location,ct);break;case 4:n.vertexAttrib4fv(V.location,ct);break;default:n.vertexAttrib1fv(V.location,ct)}}}}E()}function R(){I();for(const M in i){const P=i[M];for(const O in P){const k=P[O];for(const W in k)u(k[W].object),delete k[W];delete P[O]}delete i[M]}}function C(M){if(i[M.id]===void 0)return;const P=i[M.id];for(const O in P){const k=P[O];for(const W in k)u(k[W].object),delete k[W];delete P[O]}delete i[M.id]}function L(M){for(const P in i){const O=i[P];if(O[M.id]===void 0)continue;const k=O[M.id];for(const W in k)u(k[W].object),delete k[W];delete O[M.id]}}function I(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:L,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function yg(n,t,e){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),e.update(u,i,f))}function a(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];e.update(h,i,1)}function l(c,u,f,d){if(f===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_]*d[_];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Eg(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(L){return!(L!==Vn&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const I=L===hr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==$n&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==pi&&!I)}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:T,maxFragmentUniforms:y,vertexTextures:R,maxSamples:C}}function bg(n){const t=this;let e=null,i=0,r=!1,s=!1;const o=new Ai,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||i!==0||r;return r=d,i=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,h){const g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{const E=s?0:i,T=E*4;let y=p.clippingState||null;l.value=y,y=u(g,d,T,h);for(let R=0;R!==T;++R)y[R]=e[R];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,d,h,g){const _=f!==null?f.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=h+_*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,y=h;T!==_;++T,y+=4)o.copy(f[T]).applyMatrix4(E,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Tg(n){let t=new WeakMap;function e(o,a){return a===ol?o.mapping=Yr:a===al&&(o.mapping=$r),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===ol||a===al)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new gp(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const Ur=4,gu=[.125,.215,.35,.446,.526,.582],er=20,Oa=new fc,_u=new xt;let Ba=null,za=0,ka=0,Ha=!1;const Qi=(1+Math.sqrt(5))/2,Cr=1/Qi,vu=[new F(-Qi,Cr,0),new F(Qi,Cr,0),new F(-Cr,0,Qi),new F(Cr,0,Qi),new F(0,Qi,-Cr),new F(0,Qi,Cr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],wg=new F;class xu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){const{size:o=256,position:a=wg}=s;Ba=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ba,za,ka),this._renderer.xr.enabled=Ha,t.scissorTest=!1,go(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Yr||t.mapping===$r?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ba=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:hr,format:Vn,colorSpace:Kr,depthBuffer:!1},r=Mu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mu(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ag(s)),this._blurMaterial=Rg(s,t,e)}return r}_compileMaterial(t){const e=new ln(this._lodPlanes[0],t);this._renderer.compile(e,Oa)}_sceneToCubeUV(t,e,i,r,s){const l=new yn(90,1,e,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(_u),f.toneMapping=Ii,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const _=new Df({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),m=new ln(new Gs,_);let p=!1;const E=t.background;E?E.isColor&&(_.color.copy(E),t.background=null,p=!0):(_.color.copy(_u),p=!0);for(let T=0;T<6;T++){const y=T%3;y===0?(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[T],s.y,s.z)):y===1?(l.up.set(0,0,c[T]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[T],s.z)):(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[T]));const R=this._cubeSize;go(r,y*R,T>2?R:0,R,R),f.setRenderTarget(r),p&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=h,f.autoClear=d,t.background=E}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===Yr||t.mapping===$r;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=yu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Su());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new ln(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;go(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Oa)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=vu[(r-s-1)%vu.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new ln(this._lodPlanes[r],c),d=c.uniforms,h=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*er-1),_=s/g,m=isFinite(s)?1+Math.floor(u*_):er;m>er&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${er}`);const p=[];let E=0;for(let L=0;L<er;++L){const I=L/_,S=Math.exp(-I*I/2);p.push(S),L===0?E+=S:L<m&&(E+=2*S)}for(let L=0;L<p.length;L++)p[L]=p[L]/E;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-i;const y=this._sizeLods[r],R=3*y*(r>T-Ur?r-T+Ur:0),C=4*(this._cubeSize-y);go(e,R,C,3*y,2*y),l.setRenderTarget(e),l.render(f,Oa)}}function Ag(n){const t=[],e=[],i=[];let r=n;const s=n-Ur+1+gu.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let l=1/a;o>n-Ur?l=gu[o-n+Ur-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,_=3,m=2,p=1,E=new Float32Array(_*g*h),T=new Float32Array(m*g*h),y=new Float32Array(p*g*h);for(let C=0;C<h;C++){const L=C%3*2/3-1,I=C>2?0:-1,S=[L,I,0,L+2/3,I,0,L+2/3,I+1,0,L,I,0,L+2/3,I+1,0,L,I+1,0];E.set(S,_*g*C),T.set(d,m*g*C);const M=[C,C,C,C,C,C];y.set(M,p*g*C)}const R=new Rn;R.setAttribute("position",new Un(E,_)),R.setAttribute("uv",new Un(T,m)),R.setAttribute("faceIndex",new Un(y,p)),t.push(R),r>Ur&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Mu(n,t,e){const i=new gi(n,t,e);return i.texture.mapping=Qo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function go(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function Rg(n,t,e){const i=new Float32Array(er),r=new F(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:dc(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Su(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dc(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function yu(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function dc(){return`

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
	`}function Cg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===ol||l===al,u=l===Yr||l===$r;if(c||u){let f=t.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new xu(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const h=a.image;return c&&h&&h.height>0||u&&h&&r(h)?(e===null&&(e=new xu(n)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Pg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&Fs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Dg(n,t,e,i){const r={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];const h=s.get(d);h&&(t.remove(h),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function l(f){const d=f.attributes;for(const h in d)t.update(d[h],n.ARRAY_BUFFER)}function c(f){const d=[],h=f.index,g=f.attributes.position;let _=0;if(h!==null){const E=h.array;_=h.version;for(let T=0,y=E.length;T<y;T+=3){const R=E[T+0],C=E[T+1],L=E[T+2];d.push(R,C,C,L,L,R)}}else if(g!==void 0){const E=g.array;_=g.version;for(let T=0,y=E.length/3-1;T<y;T+=3){const R=T+0,C=T+1,L=T+2;d.push(R,C,C,L,L,R)}}else return;const m=new(wf(d)?Uf:Lf)(d,1);m.version=_;const p=s.get(f);p&&t.remove(p),s.set(f,m)}function u(f){const d=s.get(f);if(d){const h=f.index;h!==null&&d.version<h.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function Lg(n,t,e){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){n.drawElements(i,h,s,d*o),e.update(h,i,1)}function c(d,h,g){g!==0&&(n.drawElementsInstanced(i,h,s,d*o,g),e.update(h,i,g))}function u(d,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];e.update(m,i,1)}function f(d,h,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,h[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,s,d,0,_,0,g);let p=0;for(let E=0;E<g;E++)p+=h[E]*_[E];e.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Ug(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Ig(n,t,e){const i=new WeakMap,r=new Te;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let S=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let T=0;h===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let y=a.attributes.position.count*T,R=1;y>t.maxTextureSize&&(R=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const C=new Float32Array(y*R*4*f),L=new Af(C,y,R,f);L.type=pi,L.needsUpdate=!0;const I=T*4;for(let M=0;M<f;M++){const P=m[M],O=p[M],k=E[M],W=y*R*4*M;for(let q=0;q<P.count;q++){const G=q*I;h===!0&&(r.fromBufferAttribute(P,q),C[W+G+0]=r.x,C[W+G+1]=r.y,C[W+G+2]=r.z,C[W+G+3]=0),g===!0&&(r.fromBufferAttribute(O,q),C[W+G+4]=r.x,C[W+G+5]=r.y,C[W+G+6]=r.z,C[W+G+7]=0),_===!0&&(r.fromBufferAttribute(k,q),C[W+G+8]=r.x,C[W+G+9]=r.y,C[W+G+10]=r.z,C[W+G+11]=k.itemSize===4?r.w:1)}}d={count:f,texture:L,size:new ee(y,R)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let h=0;for(let _=0;_<c.length;_++)h+=c[_];const g=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Ng(n,t,e,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}const Vf=new We,Eu=new lc(1,1),Gf=new Af,Wf=new tp,Xf=new Of,bu=[],Tu=[],wu=new Float32Array(16),Au=new Float32Array(9),Ru=new Float32Array(4);function ls(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let s=bu[r];if(s===void 0&&(s=new Float32Array(r),bu[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function Ie(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ea(n,t){let e=Tu[t];e===void 0&&(e=new Int32Array(t),Tu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Fg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Og(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function Bg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function zg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function kg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ie(e,i))return;Ru.set(i),n.uniformMatrix2fv(this.addr,!1,Ru),Ne(e,i)}}function Hg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ie(e,i))return;Au.set(i),n.uniformMatrix3fv(this.addr,!1,Au),Ne(e,i)}}function Vg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ie(e,i))return;wu.set(i),n.uniformMatrix4fv(this.addr,!1,wu),Ne(e,i)}}function Gg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Wg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function Xg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function qg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function Yg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function $g(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function jg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function Kg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function Zg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Eu.compareFunction=Tf,s=Eu):s=Vf,e.setTexture2D(t||s,r)}function Jg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Wf,r)}function Qg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Xf,r)}function t_(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Gf,r)}function e_(n){switch(n){case 5126:return Fg;case 35664:return Og;case 35665:return Bg;case 35666:return zg;case 35674:return kg;case 35675:return Hg;case 35676:return Vg;case 5124:case 35670:return Gg;case 35667:case 35671:return Wg;case 35668:case 35672:return Xg;case 35669:case 35673:return qg;case 5125:return Yg;case 36294:return $g;case 36295:return jg;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return t_}}function n_(n,t){n.uniform1fv(this.addr,t)}function i_(n,t){const e=ls(t,this.size,2);n.uniform2fv(this.addr,e)}function r_(n,t){const e=ls(t,this.size,3);n.uniform3fv(this.addr,e)}function s_(n,t){const e=ls(t,this.size,4);n.uniform4fv(this.addr,e)}function o_(n,t){const e=ls(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function a_(n,t){const e=ls(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function l_(n,t){const e=ls(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function c_(n,t){n.uniform1iv(this.addr,t)}function u_(n,t){n.uniform2iv(this.addr,t)}function f_(n,t){n.uniform3iv(this.addr,t)}function d_(n,t){n.uniform4iv(this.addr,t)}function h_(n,t){n.uniform1uiv(this.addr,t)}function p_(n,t){n.uniform2uiv(this.addr,t)}function m_(n,t){n.uniform3uiv(this.addr,t)}function g_(n,t){n.uniform4uiv(this.addr,t)}function __(n,t,e){const i=this.cache,r=t.length,s=ea(e,r);Ie(i,s)||(n.uniform1iv(this.addr,s),Ne(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Vf,s[o])}function v_(n,t,e){const i=this.cache,r=t.length,s=ea(e,r);Ie(i,s)||(n.uniform1iv(this.addr,s),Ne(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Wf,s[o])}function x_(n,t,e){const i=this.cache,r=t.length,s=ea(e,r);Ie(i,s)||(n.uniform1iv(this.addr,s),Ne(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Xf,s[o])}function M_(n,t,e){const i=this.cache,r=t.length,s=ea(e,r);Ie(i,s)||(n.uniform1iv(this.addr,s),Ne(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Gf,s[o])}function S_(n){switch(n){case 5126:return n_;case 35664:return i_;case 35665:return r_;case 35666:return s_;case 35674:return o_;case 35675:return a_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return u_;case 35668:case 35672:return f_;case 35669:case 35673:return d_;case 5125:return h_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return M_}}class y_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=e_(e.type)}}class E_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S_(e.type)}}class b_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],i)}}}const Va=/(\w+)(\])?(\[|\.)?/g;function Cu(n,t){n.seq.push(t),n.map[t.id]=t}function T_(n,t,e){const i=n.name,r=i.length;for(Va.lastIndex=0;;){const s=Va.exec(i),o=Va.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Cu(e,c===void 0?new y_(a,n,t):new E_(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new b_(a),Cu(e,f)),e=f}}}class Co{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);T_(s,o,this)}}setValue(t,e,i,r){const s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&i.push(o)}return i}}function Pu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const w_=37297;let A_=0;function R_(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Du=new Yt;function C_(n){oe._getMatrix(Du,oe.workingColorSpace,n);const t=`mat3( ${Du.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case Oo:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Lu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+R_(n.getShaderSource(t),a)}else return s}function P_(n,t){const e=C_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function D_(n,t){let e;switch(t){case ph:e="Linear";break;case mh:e="Reinhard";break;case gh:e="Cineon";break;case pf:e="ACESFilmic";break;case vh:e="AgX";break;case xh:e="Neutral";break;case _h:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const _o=new F;function L_(){oe.getLuminanceCoefficients(_o);const n=_o.x.toFixed(4),t=_o.y.toFixed(4),e=_o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_s).join(`
`)}function I_(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function N_(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(t,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function _s(n){return n!==""}function Uu(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Iu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const F_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bl(n){return n.replace(F_,B_)}const O_=new Map;function B_(n,t){let e=qt[t];if(e===void 0){const i=O_.get(t);if(i!==void 0)e=qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Bl(e)}const z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nu(n){return n.replace(z_,k_)}function k_(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Fu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function H_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ff?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===df?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function V_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Yr:case $r:t="ENVMAP_TYPE_CUBE";break;case Qo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function G_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===$r&&(t="ENVMAP_MODE_REFRACTION"),t}function W_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case hf:t="ENVMAP_BLENDING_MULTIPLY";break;case dh:t="ENVMAP_BLENDING_MIX";break;case hh:t="ENVMAP_BLENDING_ADD";break}return t}function X_(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function q_(n,t,e,i){const r=n.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=H_(e),c=V_(e),u=G_(e),f=W_(e),d=X_(e),h=U_(e),g=I_(s),_=r.createProgram();let m,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_s).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_s).join(`
`),p.length>0&&(p+=`
`)):(m=[Fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),p=[Fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?qt.tonemapping_pars_fragment:"",e.toneMapping!==Ii?D_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,P_("linearToOutputTexel",e.outputColorSpace),L_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_s).join(`
`)),o=Bl(o),o=Uu(o,e),o=Iu(o,e),a=Bl(a),a=Uu(a,e),a=Iu(a,e),o=Nu(o),a=Nu(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const T=E+m+o,y=E+p+a,R=Pu(r,r.VERTEX_SHADER,T),C=Pu(r,r.FRAGMENT_SHADER,y);r.attachShader(_,R),r.attachShader(_,C),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function L(P){if(n.debug.checkShaderErrors){const O=r.getProgramInfoLog(_)||"",k=r.getShaderInfoLog(R)||"",W=r.getShaderInfoLog(C)||"",q=O.trim(),G=k.trim(),J=W.trim();let V=!0,ot=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,R,C);else{const ct=Lu(r,R,"vertex"),Ct=Lu(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+q+`
`+ct+`
`+Ct)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(G===""||J==="")&&(ot=!1);ot&&(P.diagnostics={runnable:V,programLog:q,vertexShader:{log:G,prefix:m},fragmentShader:{log:J,prefix:p}})}r.deleteShader(R),r.deleteShader(C),I=new Co(r,_),S=N_(r,_)}let I;this.getUniforms=function(){return I===void 0&&L(this),I};let S;this.getAttributes=function(){return S===void 0&&L(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(_,w_)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=A_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=C,this}let Y_=0;class $_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new j_(t),e.set(t,i)),i}}class j_{constructor(t){this.id=Y_++,this.code=t,this.usedTimes=0}}function K_(n,t,e,i,r,s,o){const a=new Cf,l=new $_,c=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let h=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,P,O,k){const W=O.fog,q=k.geometry,G=S.isMeshStandardMaterial?O.environment:null,J=(S.isMeshStandardMaterial?e:t).get(S.envMap||G),V=J&&J.mapping===Qo?J.image.height:null,ot=g[S.type];S.precision!==null&&(h=r.getMaxPrecision(S.precision),h!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));const ct=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ct=ct!==void 0?ct.length:0;let Kt=0;q.morphAttributes.position!==void 0&&(Kt=1),q.morphAttributes.normal!==void 0&&(Kt=2),q.morphAttributes.color!==void 0&&(Kt=3);let fe,ge,ne,$;if(ot){const le=Kn[ot];fe=le.vertexShader,ge=le.fragmentShader}else fe=S.vertexShader,ge=S.fragmentShader,l.update(S),ne=l.getVertexShaderID(S),$=l.getFragmentShaderID(S);const K=n.getRenderTarget(),Mt=n.state.buffers.depth.getReversed(),Vt=k.isInstancedMesh===!0,Dt=k.isBatchedMesh===!0,te=!!S.map,qe=!!S.matcap,A=!!J,ye=!!S.aoMap,Wt=!!S.lightMap,zt=!!S.bumpMap,Et=!!S.normalMap,Ee=!!S.displacementMap,bt=!!S.emissiveMap,jt=!!S.metalnessMap,Fe=!!S.roughnessMap,Pe=S.anisotropy>0,b=S.clearcoat>0,v=S.dispersion>0,B=S.iridescence>0,Y=S.sheen>0,Z=S.transmission>0,X=Pe&&!!S.anisotropyMap,Pt=b&&!!S.clearcoatMap,st=b&&!!S.clearcoatNormalMap,Tt=b&&!!S.clearcoatRoughnessMap,At=B&&!!S.iridescenceMap,it=B&&!!S.iridescenceThicknessMap,dt=Y&&!!S.sheenColorMap,Ft=Y&&!!S.sheenRoughnessMap,Rt=!!S.specularMap,ut=!!S.specularColorMap,Xt=!!S.specularIntensityMap,D=Z&&!!S.transmissionMap,rt=Z&&!!S.thicknessMap,at=!!S.gradientMap,gt=!!S.alphaMap,et=S.alphaTest>0,j=!!S.alphaHash,yt=!!S.extensions;let Gt=Ii;S.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Gt=n.toneMapping);const _e={shaderID:ot,shaderType:S.type,shaderName:S.name,vertexShader:fe,fragmentShader:ge,defines:S.defines,customVertexShaderID:ne,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:Dt,batchingColor:Dt&&k._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&k.instanceColor!==null,instancingMorph:Vt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Kr,alphaToCoverage:!!S.alphaToCoverage,map:te,matcap:qe,envMap:A,envMapMode:A&&J.mapping,envMapCubeUVHeight:V,aoMap:ye,lightMap:Wt,bumpMap:zt,normalMap:Et,displacementMap:d&&Ee,emissiveMap:bt,normalMapObjectSpace:Et&&S.normalMapType===Eh,normalMapTangentSpace:Et&&S.normalMapType===bf,metalnessMap:jt,roughnessMap:Fe,anisotropy:Pe,anisotropyMap:X,clearcoat:b,clearcoatMap:Pt,clearcoatNormalMap:st,clearcoatRoughnessMap:Tt,dispersion:v,iridescence:B,iridescenceMap:At,iridescenceThicknessMap:it,sheen:Y,sheenColorMap:dt,sheenRoughnessMap:Ft,specularMap:Rt,specularColorMap:ut,specularIntensityMap:Xt,transmission:Z,transmissionMap:D,thicknessMap:rt,gradientMap:at,opaque:S.transparent===!1&&S.blending===kr&&S.alphaToCoverage===!1,alphaMap:gt,alphaTest:et,alphaHash:j,combine:S.combine,mapUv:te&&_(S.map.channel),aoMapUv:ye&&_(S.aoMap.channel),lightMapUv:Wt&&_(S.lightMap.channel),bumpMapUv:zt&&_(S.bumpMap.channel),normalMapUv:Et&&_(S.normalMap.channel),displacementMapUv:Ee&&_(S.displacementMap.channel),emissiveMapUv:bt&&_(S.emissiveMap.channel),metalnessMapUv:jt&&_(S.metalnessMap.channel),roughnessMapUv:Fe&&_(S.roughnessMap.channel),anisotropyMapUv:X&&_(S.anisotropyMap.channel),clearcoatMapUv:Pt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:st&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:it&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&_(S.sheenRoughnessMap.channel),specularMapUv:Rt&&_(S.specularMap.channel),specularColorMapUv:ut&&_(S.specularColorMap.channel),specularIntensityMapUv:Xt&&_(S.specularIntensityMap.channel),transmissionMapUv:D&&_(S.transmissionMap.channel),thicknessMapUv:rt&&_(S.thicknessMap.channel),alphaMapUv:gt&&_(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Et||Pe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(te||gt),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Mt,skinning:k.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Kt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Gt,decodeVideoTexture:te&&S.map.isVideoTexture===!0&&oe.getTransfer(S.map.colorSpace)===he,decodeVideoTextureEmissive:bt&&S.emissiveMap.isVideoTexture===!0&&oe.getTransfer(S.emissiveMap.colorSpace)===he,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===on,flipSided:S.side===cn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:yt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&S.extensions.multiDraw===!0||Dt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(E(M,S),T(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function E(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function T(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){const M=g[S.type];let P;if(M){const O=Kn[M];P=Nf.clone(O.uniforms)}else P=S.uniforms;return P}function R(S,M){let P;for(let O=0,k=u.length;O<k;O++){const W=u[O];if(W.cacheKey===M){P=W,++P.usedTimes;break}}return P===void 0&&(P=new q_(n,M,S,s),u.push(P)),P}function C(S){if(--S.usedTimes===0){const M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function L(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:C,releaseShaderCache:L,programs:u,dispose:I}}function Z_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function J_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ou(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Bu(){const n=[];let t=0;const e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(f,d,h,g,_,m){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:h,groupOrder:g,renderOrder:f.renderOrder,z:_,group:m},n[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=h,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=_,p.group=m),t++,p}function a(f,d,h,g,_,m){const p=o(f,d,h,g,_,m);h.transmission>0?i.push(p):h.transparent===!0?r.push(p):e.push(p)}function l(f,d,h,g,_,m){const p=o(f,d,h,g,_,m);h.transmission>0?i.unshift(p):h.transparent===!0?r.unshift(p):e.unshift(p)}function c(f,d){e.length>1&&e.sort(f||J_),i.length>1&&i.sort(d||Ou),r.length>1&&r.sort(d||Ou)}function u(){for(let f=t,d=n.length;f<d;f++){const h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Q_(){let n=new WeakMap;function t(i,r){const s=n.get(i);let o;return s===void 0?(o=new Bu,n.set(i,[o])):r>=s.length?(o=new Bu,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function t1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new xt};break;case"SpotLight":e={position:new F,direction:new F,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function e1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let n1=0;function i1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function r1(n){const t=new t1,e=e1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const r=new F,s=new me,o=new me;function a(c){let u=0,f=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let h=0,g=0,_=0,m=0,p=0,E=0,T=0,y=0,R=0,C=0,L=0;c.sort(i1);for(let S=0,M=c.length;S<M;S++){const P=c[S],O=P.color,k=P.intensity,W=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=O.r*k,f+=O.g*k,d+=O.b*k;else if(P.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(P.sh.coefficients[G],k);L++}else if(P.isDirectionalLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,V=e.get(P);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,i.directionalShadow[h]=V,i.directionalShadowMap[h]=q,i.directionalShadowMatrix[h]=P.shadow.matrix,E++}i.directional[h]=G,h++}else if(P.isSpotLight){const G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(O).multiplyScalar(k),G.distance=W,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,i.spot[_]=G;const J=P.shadow;if(P.map&&(i.spotLightMap[R]=P.map,R++,J.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[_]=J.matrix,P.castShadow){const V=e.get(P);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,i.spotShadow[_]=V,i.spotShadowMap[_]=q,y++}_++}else if(P.isRectAreaLight){const G=t.get(P);G.color.copy(O).multiplyScalar(k),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=G,m++}else if(P.isPointLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){const J=P.shadow,V=e.get(P);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=P.shadow.matrix,T++}i.point[g]=G,g++}else if(P.isHemisphereLight){const G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(k),G.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[p]=G,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=lt.LTC_FLOAT_1,i.rectAreaLTC2=lt.LTC_FLOAT_2):(i.rectAreaLTC1=lt.LTC_HALF_1,i.rectAreaLTC2=lt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;const I=i.hash;(I.directionalLength!==h||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==E||I.numPointShadows!==T||I.numSpotShadows!==y||I.numSpotMaps!==R||I.numLightProbes!==L)&&(i.directional.length=h,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=y+R-C,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=L,I.directionalLength=h,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=E,I.numPointShadows=T,I.numSpotShadows=y,I.numSpotMaps=R,I.numLightProbes=L,i.version=n1++)}function l(c,u){let f=0,d=0,h=0,g=0,_=0;const m=u.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){const T=c[p];if(T.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),f++}else if(T.isSpotLight){const y=i.spot[h];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),h++}else if(T.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(T.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(T.width*.5,0,0),y.halfHeight.set(0,T.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){const y=i.point[d];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(T.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function zu(n){const t=new r1(n),e=[],i=[];function r(u){c.camera=u,e.length=0,i.length=0}function s(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function s1(n){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new zu(n),t.set(r,[a])):s>=o.length?(a=new zu(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const o1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a1=`uniform sampler2D shadow_pass;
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
}`;function l1(n,t,e){let i=new as;const r=new ee,s=new ee,o=new Te,a=new wp({depthPacking:yh}),l=new Ap,c={},u=e.maxTextureSize,f={[zi]:cn,[cn]:zi,[on]:on},d=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:o1,fragmentShader:a1}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const g=new Rn;g.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ln(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ff;let p=this.type;this.render=function(C,L,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const S=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Ui),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const k=p!==ui&&this.type===ui,W=p===ui&&this.type!==ui;for(let q=0,G=C.length;q<G;q++){const J=C[q],V=J.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);const ot=V.getFrameExtents();if(r.multiply(ot),s.copy(V.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ot.x),r.x=s.x*ot.x,V.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ot.y),r.y=s.y*ot.y,V.mapSize.y=s.y)),V.map===null||k===!0||W===!0){const Ct=this.type!==ui?{minFilter:wn,magFilter:wn}:{};V.map!==null&&V.map.dispose(),V.map=new gi(r.x,r.y,Ct),V.map.texture.name=J.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();const ct=V.getViewportCount();for(let Ct=0;Ct<ct;Ct++){const Kt=V.getViewport(Ct);o.set(s.x*Kt.x,s.y*Kt.y,s.x*Kt.z,s.y*Kt.w),O.viewport(o),V.updateMatrices(J,Ct),i=V.getFrustum(),y(L,I,V.camera,J,this.type)}V.isPointLightShadow!==!0&&this.type===ui&&E(V,I),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,M,P)};function E(C,L){const I=t.update(_);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,h.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new gi(r.x,r.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(L,null,I,d,_,null),h.uniforms.shadow_pass.value=C.mapPass.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(L,null,I,h,_,null)}function T(C,L,I,S){let M=null;const P=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)M=P;else if(M=I.isPointLight===!0?l:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const O=M.uuid,k=L.uuid;let W=c[O];W===void 0&&(W={},c[O]=W);let q=W[k];q===void 0&&(q=M.clone(),W[k]=q,L.addEventListener("dispose",R)),M=q}if(M.visible=L.visible,M.wireframe=L.wireframe,S===ui?M.side=L.shadowSide!==null?L.shadowSide:L.side:M.side=L.shadowSide!==null?L.shadowSide:f[L.side],M.alphaMap=L.alphaMap,M.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,M.map=L.map,M.clipShadows=L.clipShadows,M.clippingPlanes=L.clippingPlanes,M.clipIntersection=L.clipIntersection,M.displacementMap=L.displacementMap,M.displacementScale=L.displacementScale,M.displacementBias=L.displacementBias,M.wireframeLinewidth=L.wireframeLinewidth,M.linewidth=L.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const O=n.properties.get(M);O.light=I}return M}function y(C,L,I,S,M){if(C.visible===!1)return;if(C.layers.test(L.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===ui)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);const k=t.update(C),W=C.material;if(Array.isArray(W)){const q=k.groups;for(let G=0,J=q.length;G<J;G++){const V=q[G],ot=W[V.materialIndex];if(ot&&ot.visible){const ct=T(C,ot,S,M);C.onBeforeShadow(n,C,L,I,k,ct,V),n.renderBufferDirect(I,null,k,ct,C,V),C.onAfterShadow(n,C,L,I,k,ct,V)}}}else if(W.visible){const q=T(C,W,S,M);C.onBeforeShadow(n,C,L,I,k,q,null),n.renderBufferDirect(I,null,k,q,C,null),C.onAfterShadow(n,C,L,I,k,q,null)}}const O=C.children;for(let k=0,W=O.length;k<W;k++)y(O[k],L,I,S,M)}function R(C){C.target.removeEventListener("dispose",R);for(const I in c){const S=c[I],M=C.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const c1={[Qa]:tl,[el]:rl,[nl]:sl,[qr]:il,[tl]:Qa,[rl]:el,[sl]:nl,[il]:qr};function u1(n,t){function e(){let D=!1;const rt=new Te;let at=null;const gt=new Te(0,0,0,0);return{setMask:function(et){at!==et&&!D&&(n.colorMask(et,et,et,et),at=et)},setLocked:function(et){D=et},setClear:function(et,j,yt,Gt,_e){_e===!0&&(et*=Gt,j*=Gt,yt*=Gt),rt.set(et,j,yt,Gt),gt.equals(rt)===!1&&(n.clearColor(et,j,yt,Gt),gt.copy(rt))},reset:function(){D=!1,at=null,gt.set(-1,0,0,0)}}}function i(){let D=!1,rt=!1,at=null,gt=null,et=null;return{setReversed:function(j){if(rt!==j){const yt=t.get("EXT_clip_control");j?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),rt=j;const Gt=et;et=null,this.setClear(Gt)}},getReversed:function(){return rt},setTest:function(j){j?K(n.DEPTH_TEST):Mt(n.DEPTH_TEST)},setMask:function(j){at!==j&&!D&&(n.depthMask(j),at=j)},setFunc:function(j){if(rt&&(j=c1[j]),gt!==j){switch(j){case Qa:n.depthFunc(n.NEVER);break;case tl:n.depthFunc(n.ALWAYS);break;case el:n.depthFunc(n.LESS);break;case qr:n.depthFunc(n.LEQUAL);break;case nl:n.depthFunc(n.EQUAL);break;case il:n.depthFunc(n.GEQUAL);break;case rl:n.depthFunc(n.GREATER);break;case sl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}gt=j}},setLocked:function(j){D=j},setClear:function(j){et!==j&&(rt&&(j=1-j),n.clearDepth(j),et=j)},reset:function(){D=!1,at=null,gt=null,et=null,rt=!1}}}function r(){let D=!1,rt=null,at=null,gt=null,et=null,j=null,yt=null,Gt=null,_e=null;return{setTest:function(le){D||(le?K(n.STENCIL_TEST):Mt(n.STENCIL_TEST))},setMask:function(le){rt!==le&&!D&&(n.stencilMask(le),rt=le)},setFunc:function(le,ri,jn){(at!==le||gt!==ri||et!==jn)&&(n.stencilFunc(le,ri,jn),at=le,gt=ri,et=jn)},setOp:function(le,ri,jn){(j!==le||yt!==ri||Gt!==jn)&&(n.stencilOp(le,ri,jn),j=le,yt=ri,Gt=jn)},setLocked:function(le){D=le},setClear:function(le){_e!==le&&(n.clearStencil(le),_e=le)},reset:function(){D=!1,rt=null,at=null,gt=null,et=null,j=null,yt=null,Gt=null,_e=null}}}const s=new e,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let u={},f={},d=new WeakMap,h=[],g=null,_=!1,m=null,p=null,E=null,T=null,y=null,R=null,C=null,L=new xt(0,0,0),I=0,S=!1,M=null,P=null,O=null,k=null,W=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,J=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=J>=2);let ot=null,ct={};const Ct=n.getParameter(n.SCISSOR_BOX),Kt=n.getParameter(n.VIEWPORT),fe=new Te().fromArray(Ct),ge=new Te().fromArray(Kt);function ne(D,rt,at,gt){const et=new Uint8Array(4),j=n.createTexture();n.bindTexture(D,j),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let yt=0;yt<at;yt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(rt,0,n.RGBA,1,1,gt,0,n.RGBA,n.UNSIGNED_BYTE,et):n.texImage2D(rt+yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,et);return j}const $={};$[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(qr),zt(!1),Et(Hc),K(n.CULL_FACE),ye(Ui);function K(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Mt(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function Vt(D,rt){return f[D]!==rt?(n.bindFramebuffer(D,rt),f[D]=rt,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=rt),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=rt),!0):!1}function Dt(D,rt){let at=h,gt=!1;if(D){at=d.get(rt),at===void 0&&(at=[],d.set(rt,at));const et=D.textures;if(at.length!==et.length||at[0]!==n.COLOR_ATTACHMENT0){for(let j=0,yt=et.length;j<yt;j++)at[j]=n.COLOR_ATTACHMENT0+j;at.length=et.length,gt=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,gt=!0);gt&&n.drawBuffers(at)}function te(D){return g!==D?(n.useProgram(D),g=D,!0):!1}const qe={[tr]:n.FUNC_ADD,[jd]:n.FUNC_SUBTRACT,[Kd]:n.FUNC_REVERSE_SUBTRACT};qe[Zd]=n.MIN,qe[Jd]=n.MAX;const A={[Qd]:n.ZERO,[th]:n.ONE,[eh]:n.SRC_COLOR,[Za]:n.SRC_ALPHA,[ah]:n.SRC_ALPHA_SATURATE,[sh]:n.DST_COLOR,[ih]:n.DST_ALPHA,[nh]:n.ONE_MINUS_SRC_COLOR,[Ja]:n.ONE_MINUS_SRC_ALPHA,[oh]:n.ONE_MINUS_DST_COLOR,[rh]:n.ONE_MINUS_DST_ALPHA,[lh]:n.CONSTANT_COLOR,[ch]:n.ONE_MINUS_CONSTANT_COLOR,[uh]:n.CONSTANT_ALPHA,[fh]:n.ONE_MINUS_CONSTANT_ALPHA};function ye(D,rt,at,gt,et,j,yt,Gt,_e,le){if(D===Ui){_===!0&&(Mt(n.BLEND),_=!1);return}if(_===!1&&(K(n.BLEND),_=!0),D!==$d){if(D!==m||le!==S){if((p!==tr||y!==tr)&&(n.blendEquation(n.FUNC_ADD),p=tr,y=tr),le)switch(D){case kr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fo:n.blendFunc(n.ONE,n.ONE);break;case Vc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case kr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Vc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}E=null,T=null,R=null,C=null,L.set(0,0,0),I=0,m=D,S=le}return}et=et||rt,j=j||at,yt=yt||gt,(rt!==p||et!==y)&&(n.blendEquationSeparate(qe[rt],qe[et]),p=rt,y=et),(at!==E||gt!==T||j!==R||yt!==C)&&(n.blendFuncSeparate(A[at],A[gt],A[j],A[yt]),E=at,T=gt,R=j,C=yt),(Gt.equals(L)===!1||_e!==I)&&(n.blendColor(Gt.r,Gt.g,Gt.b,_e),L.copy(Gt),I=_e),m=D,S=!1}function Wt(D,rt){D.side===on?Mt(n.CULL_FACE):K(n.CULL_FACE);let at=D.side===cn;rt&&(at=!at),zt(at),D.blending===kr&&D.transparent===!1?ye(Ui):ye(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);const gt=D.stencilWrite;a.setTest(gt),gt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),bt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):Mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function zt(D){M!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),M=D)}function Et(D){D!==qd?(K(n.CULL_FACE),D!==P&&(D===Hc?n.cullFace(n.BACK):D===Yd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Mt(n.CULL_FACE),P=D}function Ee(D){D!==O&&(G&&n.lineWidth(D),O=D)}function bt(D,rt,at){D?(K(n.POLYGON_OFFSET_FILL),(k!==rt||W!==at)&&(n.polygonOffset(rt,at),k=rt,W=at)):Mt(n.POLYGON_OFFSET_FILL)}function jt(D){D?K(n.SCISSOR_TEST):Mt(n.SCISSOR_TEST)}function Fe(D){D===void 0&&(D=n.TEXTURE0+q-1),ot!==D&&(n.activeTexture(D),ot=D)}function Pe(D,rt,at){at===void 0&&(ot===null?at=n.TEXTURE0+q-1:at=ot);let gt=ct[at];gt===void 0&&(gt={type:void 0,texture:void 0},ct[at]=gt),(gt.type!==D||gt.texture!==rt)&&(ot!==at&&(n.activeTexture(at),ot=at),n.bindTexture(D,rt||$[D]),gt.type=D,gt.texture=rt)}function b(){const D=ct[ot];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function st(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Tt(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function At(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function dt(D){fe.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),fe.copy(D))}function Ft(D){ge.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ge.copy(D))}function Rt(D,rt){let at=c.get(rt);at===void 0&&(at=new WeakMap,c.set(rt,at));let gt=at.get(D);gt===void 0&&(gt=n.getUniformBlockIndex(rt,D.name),at.set(D,gt))}function ut(D,rt){const gt=c.get(rt).get(D);l.get(rt)!==gt&&(n.uniformBlockBinding(rt,gt,D.__bindingPointIndex),l.set(rt,gt))}function Xt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ot=null,ct={},f={},d=new WeakMap,h=[],g=null,_=!1,m=null,p=null,E=null,T=null,y=null,R=null,C=null,L=new xt(0,0,0),I=0,S=!1,M=null,P=null,O=null,k=null,W=null,fe.set(0,0,n.canvas.width,n.canvas.height),ge.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:Mt,bindFramebuffer:Vt,drawBuffers:Dt,useProgram:te,setBlending:ye,setMaterial:Wt,setFlipSided:zt,setCullFace:Et,setLineWidth:Ee,setPolygonOffset:bt,setScissorTest:jt,activeTexture:Fe,bindTexture:Pe,unbindTexture:b,compressedTexImage2D:v,compressedTexImage3D:B,texImage2D:At,texImage3D:it,updateUBOMapping:Rt,uniformBlockBinding:ut,texStorage2D:st,texStorage3D:Tt,texSubImage2D:Y,texSubImage3D:Z,compressedTexSubImage2D:X,compressedTexSubImage3D:Pt,scissor:dt,viewport:Ft,reset:Xt}}function f1(n,t,e,i,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,u=new WeakMap;let f;const d=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,v){return h?new OffscreenCanvas(b,v):Ns("canvas")}function _(b,v,B){let Y=1;const Z=Pe(b);if((Z.width>B||Z.height>B)&&(Y=B/Math.max(Z.width,Z.height)),Y<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const X=Math.floor(Y*Z.width),Pt=Math.floor(Y*Z.height);f===void 0&&(f=g(X,Pt));const st=v?g(X,Pt):f;return st.width=X,st.height=Pt,st.getContext("2d").drawImage(b,0,0,X,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+X+"x"+Pt+")."),st}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),b;return b}function m(b){return b.generateMipmaps}function p(b){n.generateMipmap(b)}function E(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(b,v,B,Y,Z=!1){if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let X=v;if(v===n.RED&&(B===n.FLOAT&&(X=n.R32F),B===n.HALF_FLOAT&&(X=n.R16F),B===n.UNSIGNED_BYTE&&(X=n.R8)),v===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(X=n.R8UI),B===n.UNSIGNED_SHORT&&(X=n.R16UI),B===n.UNSIGNED_INT&&(X=n.R32UI),B===n.BYTE&&(X=n.R8I),B===n.SHORT&&(X=n.R16I),B===n.INT&&(X=n.R32I)),v===n.RG&&(B===n.FLOAT&&(X=n.RG32F),B===n.HALF_FLOAT&&(X=n.RG16F),B===n.UNSIGNED_BYTE&&(X=n.RG8)),v===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(X=n.RG8UI),B===n.UNSIGNED_SHORT&&(X=n.RG16UI),B===n.UNSIGNED_INT&&(X=n.RG32UI),B===n.BYTE&&(X=n.RG8I),B===n.SHORT&&(X=n.RG16I),B===n.INT&&(X=n.RG32I)),v===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(X=n.RGB8UI),B===n.UNSIGNED_SHORT&&(X=n.RGB16UI),B===n.UNSIGNED_INT&&(X=n.RGB32UI),B===n.BYTE&&(X=n.RGB8I),B===n.SHORT&&(X=n.RGB16I),B===n.INT&&(X=n.RGB32I)),v===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),B===n.UNSIGNED_INT&&(X=n.RGBA32UI),B===n.BYTE&&(X=n.RGBA8I),B===n.SHORT&&(X=n.RGBA16I),B===n.INT&&(X=n.RGBA32I)),v===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),v===n.RGBA){const Pt=Z?Oo:oe.getTransfer(Y);B===n.FLOAT&&(X=n.RGBA32F),B===n.HALF_FLOAT&&(X=n.RGBA16F),B===n.UNSIGNED_BYTE&&(X=Pt===he?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function y(b,v){let B;return b?v===null||v===fr||v===Ds?B=n.DEPTH24_STENCIL8:v===pi?B=n.DEPTH32F_STENCIL8:v===Ps&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===fr||v===Ds?B=n.DEPTH_COMPONENT24:v===pi?B=n.DEPTH_COMPONENT32F:v===Ps&&(B=n.DEPTH_COMPONENT16),B}function R(b,v){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==wn&&b.minFilter!==Zn?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function C(b){const v=b.target;v.removeEventListener("dispose",C),I(v),v.isVideoTexture&&u.delete(v)}function L(b){const v=b.target;v.removeEventListener("dispose",L),M(v)}function I(b){const v=i.get(b);if(v.__webglInit===void 0)return;const B=b.source,Y=d.get(B);if(Y){const Z=Y[v.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(b),Object.keys(Y).length===0&&d.delete(B)}i.remove(b)}function S(b){const v=i.get(b);n.deleteTexture(v.__webglTexture);const B=b.source,Y=d.get(B);delete Y[v.__cacheKey],o.memory.textures--}function M(b){const v=i.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),i.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(v.__webglFramebuffer[Y]))for(let Z=0;Z<v.__webglFramebuffer[Y].length;Z++)n.deleteFramebuffer(v.__webglFramebuffer[Y][Z]);else n.deleteFramebuffer(v.__webglFramebuffer[Y]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[Y])}else{if(Array.isArray(v.__webglFramebuffer))for(let Y=0;Y<v.__webglFramebuffer.length;Y++)n.deleteFramebuffer(v.__webglFramebuffer[Y]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Y=0;Y<v.__webglColorRenderbuffer.length;Y++)v.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[Y]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const B=b.textures;for(let Y=0,Z=B.length;Y<Z;Y++){const X=i.get(B[Y]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(B[Y])}i.remove(b)}let P=0;function O(){P=0}function k(){const b=P;return b>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+r.maxTextures),P+=1,b}function W(b){const v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function q(b,v){const B=i.get(b);if(b.isVideoTexture&&jt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&B.__version!==b.version){const Y=b.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(B,b,v);return}}else b.isExternalTexture&&(B.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+v)}function G(b,v){const B=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){$(B,b,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+v)}function J(b,v){const B=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){$(B,b,v);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+v)}function V(b,v){const B=i.get(b);if(b.version>0&&B.__version!==b.version){K(B,b,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+v)}const ot={[jr]:n.REPEAT,[sr]:n.CLAMP_TO_EDGE,[ll]:n.MIRRORED_REPEAT},ct={[wn]:n.NEAREST,[Mh]:n.NEAREST_MIPMAP_NEAREST,[$s]:n.NEAREST_MIPMAP_LINEAR,[Zn]:n.LINEAR,[da]:n.LINEAR_MIPMAP_NEAREST,[or]:n.LINEAR_MIPMAP_LINEAR},Ct={[bh]:n.NEVER,[Ph]:n.ALWAYS,[Th]:n.LESS,[Tf]:n.LEQUAL,[wh]:n.EQUAL,[Ch]:n.GEQUAL,[Ah]:n.GREATER,[Rh]:n.NOTEQUAL};function Kt(b,v){if(v.type===pi&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Zn||v.magFilter===da||v.magFilter===$s||v.magFilter===or||v.minFilter===Zn||v.minFilter===da||v.minFilter===$s||v.minFilter===or)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,ot[v.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,ot[v.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,ot[v.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,ct[v.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,ct[v.minFilter]),v.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,Ct[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===wn||v.minFilter!==$s&&v.minFilter!==or||v.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(b,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function fe(b,v){let B=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",C));const Y=v.source;let Z=d.get(Y);Z===void 0&&(Z={},d.set(Y,Z));const X=W(v);if(X!==b.__cacheKey){Z[X]===void 0&&(Z[X]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Z[X].usedTimes++;const Pt=Z[b.__cacheKey];Pt!==void 0&&(Z[b.__cacheKey].usedTimes--,Pt.usedTimes===0&&S(v)),b.__cacheKey=X,b.__webglTexture=Z[X].texture}return B}function ge(b,v,B){return Math.floor(Math.floor(b/B)/v)}function ne(b,v,B,Y){const X=b.updateRanges;if(X.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,B,Y,v.data);else{X.sort((it,dt)=>it.start-dt.start);let Pt=0;for(let it=1;it<X.length;it++){const dt=X[Pt],Ft=X[it],Rt=dt.start+dt.count,ut=ge(Ft.start,v.width,4),Xt=ge(dt.start,v.width,4);Ft.start<=Rt+1&&ut===Xt&&ge(Ft.start+Ft.count-1,v.width,4)===ut?dt.count=Math.max(dt.count,Ft.start+Ft.count-dt.start):(++Pt,X[Pt]=Ft)}X.length=Pt+1;const st=n.getParameter(n.UNPACK_ROW_LENGTH),Tt=n.getParameter(n.UNPACK_SKIP_PIXELS),At=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let it=0,dt=X.length;it<dt;it++){const Ft=X[it],Rt=Math.floor(Ft.start/4),ut=Math.ceil(Ft.count/4),Xt=Rt%v.width,D=Math.floor(Rt/v.width),rt=ut,at=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xt),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),e.texSubImage2D(n.TEXTURE_2D,0,Xt,D,rt,at,B,Y,v.data)}b.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,st),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Tt),n.pixelStorei(n.UNPACK_SKIP_ROWS,At)}}function $(b,v,B){let Y=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Y=n.TEXTURE_3D);const Z=fe(b,v),X=v.source;e.bindTexture(Y,b.__webglTexture,n.TEXTURE0+B);const Pt=i.get(X);if(X.version!==Pt.__version||Z===!0){e.activeTexture(n.TEXTURE0+B);const st=oe.getPrimaries(oe.workingColorSpace),Tt=v.colorSpace===Ri?null:oe.getPrimaries(v.colorSpace),At=v.colorSpace===Ri||st===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let it=_(v.image,!1,r.maxTextureSize);it=Fe(v,it);const dt=s.convert(v.format,v.colorSpace),Ft=s.convert(v.type);let Rt=T(v.internalFormat,dt,Ft,v.colorSpace,v.isVideoTexture);Kt(Y,v);let ut;const Xt=v.mipmaps,D=v.isVideoTexture!==!0,rt=Pt.__version===void 0||Z===!0,at=X.dataReady,gt=R(v,it);if(v.isDepthTexture)Rt=y(v.format===Us,v.type),rt&&(D?e.texStorage2D(n.TEXTURE_2D,1,Rt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,Rt,it.width,it.height,0,dt,Ft,null));else if(v.isDataTexture)if(Xt.length>0){D&&rt&&e.texStorage2D(n.TEXTURE_2D,gt,Rt,Xt[0].width,Xt[0].height);for(let et=0,j=Xt.length;et<j;et++)ut=Xt[et],D?at&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,ut.width,ut.height,dt,Ft,ut.data):e.texImage2D(n.TEXTURE_2D,et,Rt,ut.width,ut.height,0,dt,Ft,ut.data);v.generateMipmaps=!1}else D?(rt&&e.texStorage2D(n.TEXTURE_2D,gt,Rt,it.width,it.height),at&&ne(v,it,dt,Ft)):e.texImage2D(n.TEXTURE_2D,0,Rt,it.width,it.height,0,dt,Ft,it.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){D&&rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Rt,Xt[0].width,Xt[0].height,it.depth);for(let et=0,j=Xt.length;et<j;et++)if(ut=Xt[et],v.format!==Vn)if(dt!==null)if(D){if(at)if(v.layerUpdates.size>0){const yt=mu(ut.width,ut.height,v.format,v.type);for(const Gt of v.layerUpdates){const _e=ut.data.subarray(Gt*yt/ut.data.BYTES_PER_ELEMENT,(Gt+1)*yt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,Gt,ut.width,ut.height,1,dt,_e)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,ut.width,ut.height,it.depth,dt,ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,Rt,ut.width,ut.height,it.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?at&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,ut.width,ut.height,it.depth,dt,Ft,ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,Rt,ut.width,ut.height,it.depth,0,dt,Ft,ut.data)}else{D&&rt&&e.texStorage2D(n.TEXTURE_2D,gt,Rt,Xt[0].width,Xt[0].height);for(let et=0,j=Xt.length;et<j;et++)ut=Xt[et],v.format!==Vn?dt!==null?D?at&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,ut.width,ut.height,dt,ut.data):e.compressedTexImage2D(n.TEXTURE_2D,et,Rt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?at&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,ut.width,ut.height,dt,Ft,ut.data):e.texImage2D(n.TEXTURE_2D,et,Rt,ut.width,ut.height,0,dt,Ft,ut.data)}else if(v.isDataArrayTexture)if(D){if(rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Rt,it.width,it.height,it.depth),at)if(v.layerUpdates.size>0){const et=mu(it.width,it.height,v.format,v.type);for(const j of v.layerUpdates){const yt=it.data.subarray(j*et/it.data.BYTES_PER_ELEMENT,(j+1)*et/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,it.width,it.height,1,dt,Ft,yt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,dt,Ft,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Rt,it.width,it.height,it.depth,0,dt,Ft,it.data);else if(v.isData3DTexture)D?(rt&&e.texStorage3D(n.TEXTURE_3D,gt,Rt,it.width,it.height,it.depth),at&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,dt,Ft,it.data)):e.texImage3D(n.TEXTURE_3D,0,Rt,it.width,it.height,it.depth,0,dt,Ft,it.data);else if(v.isFramebufferTexture){if(rt)if(D)e.texStorage2D(n.TEXTURE_2D,gt,Rt,it.width,it.height);else{let et=it.width,j=it.height;for(let yt=0;yt<gt;yt++)e.texImage2D(n.TEXTURE_2D,yt,Rt,et,j,0,dt,Ft,null),et>>=1,j>>=1}}else if(Xt.length>0){if(D&&rt){const et=Pe(Xt[0]);e.texStorage2D(n.TEXTURE_2D,gt,Rt,et.width,et.height)}for(let et=0,j=Xt.length;et<j;et++)ut=Xt[et],D?at&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,dt,Ft,ut):e.texImage2D(n.TEXTURE_2D,et,Rt,dt,Ft,ut);v.generateMipmaps=!1}else if(D){if(rt){const et=Pe(it);e.texStorage2D(n.TEXTURE_2D,gt,Rt,et.width,et.height)}at&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Ft,it)}else e.texImage2D(n.TEXTURE_2D,0,Rt,dt,Ft,it);m(v)&&p(Y),Pt.__version=X.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function K(b,v,B){if(v.image.length!==6)return;const Y=fe(b,v),Z=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+B);const X=i.get(Z);if(Z.version!==X.__version||Y===!0){e.activeTexture(n.TEXTURE0+B);const Pt=oe.getPrimaries(oe.workingColorSpace),st=v.colorSpace===Ri?null:oe.getPrimaries(v.colorSpace),Tt=v.colorSpace===Ri||Pt===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const At=v.isCompressedTexture||v.image[0].isCompressedTexture,it=v.image[0]&&v.image[0].isDataTexture,dt=[];for(let j=0;j<6;j++)!At&&!it?dt[j]=_(v.image[j],!0,r.maxCubemapSize):dt[j]=it?v.image[j].image:v.image[j],dt[j]=Fe(v,dt[j]);const Ft=dt[0],Rt=s.convert(v.format,v.colorSpace),ut=s.convert(v.type),Xt=T(v.internalFormat,Rt,ut,v.colorSpace),D=v.isVideoTexture!==!0,rt=X.__version===void 0||Y===!0,at=Z.dataReady;let gt=R(v,Ft);Kt(n.TEXTURE_CUBE_MAP,v);let et;if(At){D&&rt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,Xt,Ft.width,Ft.height);for(let j=0;j<6;j++){et=dt[j].mipmaps;for(let yt=0;yt<et.length;yt++){const Gt=et[yt];v.format!==Vn?Rt!==null?D?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt,0,0,Gt.width,Gt.height,Rt,Gt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt,Xt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt,0,0,Gt.width,Gt.height,Rt,ut,Gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt,Xt,Gt.width,Gt.height,0,Rt,ut,Gt.data)}}}else{if(et=v.mipmaps,D&&rt){et.length>0&&gt++;const j=Pe(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,Xt,j.width,j.height)}for(let j=0;j<6;j++)if(it){D?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,dt[j].width,dt[j].height,Rt,ut,dt[j].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Xt,dt[j].width,dt[j].height,0,Rt,ut,dt[j].data);for(let yt=0;yt<et.length;yt++){const _e=et[yt].image[j].image;D?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt+1,0,0,_e.width,_e.height,Rt,ut,_e.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt+1,Xt,_e.width,_e.height,0,Rt,ut,_e.data)}}else{D?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Rt,ut,dt[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Xt,Rt,ut,dt[j]);for(let yt=0;yt<et.length;yt++){const Gt=et[yt];D?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt+1,0,0,Rt,ut,Gt.image[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,yt+1,Xt,Rt,ut,Gt.image[j])}}}m(v)&&p(n.TEXTURE_CUBE_MAP),X.__version=Z.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function Mt(b,v,B,Y,Z,X){const Pt=s.convert(B.format,B.colorSpace),st=s.convert(B.type),Tt=T(B.internalFormat,Pt,st,B.colorSpace),At=i.get(v),it=i.get(B);if(it.__renderTarget=v,!At.__hasExternalTextures){const dt=Math.max(1,v.width>>X),Ft=Math.max(1,v.height>>X);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?e.texImage3D(Z,X,Tt,dt,Ft,v.depth,0,Pt,st,null):e.texImage2D(Z,X,Tt,dt,Ft,0,Pt,st,null)}e.bindFramebuffer(n.FRAMEBUFFER,b),bt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,Z,it.__webglTexture,0,Ee(v)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,Z,it.__webglTexture,X),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Vt(b,v,B){if(n.bindRenderbuffer(n.RENDERBUFFER,b),v.depthBuffer){const Y=v.depthTexture,Z=Y&&Y.isDepthTexture?Y.type:null,X=y(v.stencilBuffer,Z),Pt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=Ee(v);bt(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,X,v.width,v.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,X,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,X,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,b)}else{const Y=v.textures;for(let Z=0;Z<Y.length;Z++){const X=Y[Z],Pt=s.convert(X.format,X.colorSpace),st=s.convert(X.type),Tt=T(X.internalFormat,Pt,st,X.colorSpace),At=Ee(v);B&&bt(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,At,Tt,v.width,v.height):bt(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At,Tt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dt(b,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(v.depthTexture);Y.__renderTarget=v,(!Y.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),q(v.depthTexture,0);const Z=Y.__webglTexture,X=Ee(v);if(v.depthTexture.format===Ls)bt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0);else if(v.depthTexture.format===Us)bt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function te(b){const v=i.get(b),B=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){const Y=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Y){const Z=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Y.removeEventListener("dispose",Z)};Y.addEventListener("dispose",Z),v.__depthDisposeCallback=Z}v.__boundDepthTexture=Y}if(b.depthTexture&&!v.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const Y=b.texture.mipmaps;Y&&Y.length>0?Dt(v.__webglFramebuffer[0],b):Dt(v.__webglFramebuffer,b)}else if(B){v.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[Y]),v.__webglDepthbuffer[Y]===void 0)v.__webglDepthbuffer[Y]=n.createRenderbuffer(),Vt(v.__webglDepthbuffer[Y],b,!1);else{const Z=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,X)}}else{const Y=b.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Vt(v.__webglDepthbuffer,b,!1);else{const Z=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,X)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(b,v,B){const Y=i.get(b);v!==void 0&&Mt(Y.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&te(b)}function A(b){const v=b.texture,B=i.get(b),Y=i.get(v);b.addEventListener("dispose",L);const Z=b.textures,X=b.isWebGLCubeRenderTarget===!0,Pt=Z.length>1;if(Pt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=v.version,o.memory.textures++),X){B.__webglFramebuffer=[];for(let st=0;st<6;st++)if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer[st]=[];for(let Tt=0;Tt<v.mipmaps.length;Tt++)B.__webglFramebuffer[st][Tt]=n.createFramebuffer()}else B.__webglFramebuffer[st]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer=[];for(let st=0;st<v.mipmaps.length;st++)B.__webglFramebuffer[st]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Pt)for(let st=0,Tt=Z.length;st<Tt;st++){const At=i.get(Z[st]);At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture(),o.memory.textures++)}if(b.samples>0&&bt(b)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let st=0;st<Z.length;st++){const Tt=Z[st];B.__webglColorRenderbuffer[st]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[st]);const At=s.convert(Tt.format,Tt.colorSpace),it=s.convert(Tt.type),dt=T(Tt.internalFormat,At,it,Tt.colorSpace,b.isXRRenderTarget===!0),Ft=Ee(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,dt,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,B.__webglColorRenderbuffer[st])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Vt(B.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Kt(n.TEXTURE_CUBE_MAP,v);for(let st=0;st<6;st++)if(v.mipmaps&&v.mipmaps.length>0)for(let Tt=0;Tt<v.mipmaps.length;Tt++)Mt(B.__webglFramebuffer[st][Tt],b,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt);else Mt(B.__webglFramebuffer[st],b,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);m(v)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let st=0,Tt=Z.length;st<Tt;st++){const At=Z[st],it=i.get(At);let dt=n.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(dt=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,it.__webglTexture),Kt(dt,At),Mt(B.__webglFramebuffer,b,At,n.COLOR_ATTACHMENT0+st,dt,0),m(At)&&p(dt)}e.unbindTexture()}else{let st=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(st=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,Y.__webglTexture),Kt(st,v),v.mipmaps&&v.mipmaps.length>0)for(let Tt=0;Tt<v.mipmaps.length;Tt++)Mt(B.__webglFramebuffer[Tt],b,v,n.COLOR_ATTACHMENT0,st,Tt);else Mt(B.__webglFramebuffer,b,v,n.COLOR_ATTACHMENT0,st,0);m(v)&&p(st),e.unbindTexture()}b.depthBuffer&&te(b)}function ye(b){const v=b.textures;for(let B=0,Y=v.length;B<Y;B++){const Z=v[B];if(m(Z)){const X=E(b),Pt=i.get(Z).__webglTexture;e.bindTexture(X,Pt),p(X),e.unbindTexture()}}}const Wt=[],zt=[];function Et(b){if(b.samples>0){if(bt(b)===!1){const v=b.textures,B=b.width,Y=b.height;let Z=n.COLOR_BUFFER_BIT;const X=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=i.get(b),st=v.length>1;if(st)for(let At=0;At<v.length;At++)e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);const Tt=b.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let At=0;At<v.length;At++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),st){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[At]);const it=i.get(v[At]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,B,Y,0,0,B,Y,Z,n.NEAREST),l===!0&&(Wt.length=0,zt.length=0,Wt.push(n.COLOR_ATTACHMENT0+At),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Wt.push(X),zt.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,zt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),st)for(let At=0;At<v.length;At++){e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[At]);const it=i.get(v[At]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,it,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const v=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Ee(b){return Math.min(r.maxSamples,b.samples)}function bt(b){const v=i.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function jt(b){const v=o.render.frame;u.get(b)!==v&&(u.set(b,v),b.update())}function Fe(b,v){const B=b.colorSpace,Y=b.format,Z=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||B!==Kr&&B!==Ri&&(oe.getTransfer(B)===he?(Y!==Vn||Z!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),v}function Pe(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=O,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=J,this.setTextureCube=V,this.rebindTextures=qe,this.setupRenderTarget=A,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=bt}function d1(n,t){function e(i,r=Ri){let s;const o=oe.getTransfer(r);if(i===$n)return n.UNSIGNED_BYTE;if(i===tc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ec)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gf)return n.BYTE;if(i===_f)return n.SHORT;if(i===Ps)return n.UNSIGNED_SHORT;if(i===Ql)return n.INT;if(i===fr)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===hr)return n.HALF_FLOAT;if(i===Mf)return n.ALPHA;if(i===Sf)return n.RGB;if(i===Vn)return n.RGBA;if(i===Ls)return n.DEPTH_COMPONENT;if(i===Us)return n.DEPTH_STENCIL;if(i===yf)return n.RED;if(i===nc)return n.RED_INTEGER;if(i===Ef)return n.RG;if(i===ic)return n.RG_INTEGER;if(i===rc)return n.RGBA_INTEGER;if(i===To||i===wo||i===Ao||i===Ro)if(o===he)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===To)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ao)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===To)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ao)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ro)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===cl||i===ul||i===fl||i===dl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===cl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ul)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hl||i===pl||i===ml)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===hl||i===pl)return o===he?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ml)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===gl||i===_l||i===vl||i===xl||i===Ml||i===Sl||i===yl||i===El||i===bl||i===Tl||i===wl||i===Al||i===Rl||i===Cl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===gl)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_l)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vl)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xl)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ml)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sl)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yl)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===El)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bl)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tl)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wl)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Al)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rl)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cl)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pl||i===Dl||i===Ll)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Pl)return o===he?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ll)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ul||i===Il||i===Nl||i===Fl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ul)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Il)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ds?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const h1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p1=`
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

}`;class m1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new zf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new un({vertexShader:h1,fragmentShader:p1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ln(new Vi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class g1 extends is{constructor(t,e){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,g=null;const _=typeof XRWebGLBinding<"u",m=new m1,p={},E=e.getContextAttributes();let T=null,y=null;const R=[],C=[],L=new ee;let I=null;const S=new yn;S.viewport=new Te;const M=new yn;M.viewport=new Te;const P=[S,M],O=new Op;let k=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let K=R[$];return K===void 0&&(K=new Ua,R[$]=K),K.getTargetRaySpace()},this.getControllerGrip=function($){let K=R[$];return K===void 0&&(K=new Ua,R[$]=K),K.getGripSpace()},this.getHand=function($){let K=R[$];return K===void 0&&(K=new Ua,R[$]=K),K.getHandSpace()};function q($){const K=C.indexOf($.inputSource);if(K===-1)return;const Mt=R[K];Mt!==void 0&&(Mt.update($.inputSource,$.frame,c||o),Mt.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",J);for(let $=0;$<R.length;$++){const K=C[$];K!==null&&(C[$]=null,R[$].disconnect(K))}k=null,W=null,m.reset();for(const $ in p)delete p[$];t.setRenderTarget(T),h=null,d=null,f=null,r=null,y=null,ne.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(T=t.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",G),r.addEventListener("inputsourceschange",J),E.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(L),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Vt=null,Dt=null;E.depth&&(Dt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=E.stencil?Us:Ls,Vt=E.stencil?Ds:fr);const te={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(te),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new gi(d.textureWidth,d.textureHeight,{format:Vn,type:$n,depthTexture:new lc(d.textureWidth,d.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Mt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,e,Mt),r.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new gi(h.framebufferWidth,h.framebufferHeight,{format:Vn,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ne.setContext(r),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J($){for(let K=0;K<$.removed.length;K++){const Mt=$.removed[K],Vt=C.indexOf(Mt);Vt>=0&&(C[Vt]=null,R[Vt].disconnect(Mt))}for(let K=0;K<$.added.length;K++){const Mt=$.added[K];let Vt=C.indexOf(Mt);if(Vt===-1){for(let te=0;te<R.length;te++)if(te>=C.length){C.push(Mt),Vt=te;break}else if(C[te]===null){C[te]=Mt,Vt=te;break}if(Vt===-1)break}const Dt=R[Vt];Dt&&Dt.connect(Mt)}}const V=new F,ot=new F;function ct($,K,Mt){V.setFromMatrixPosition(K.matrixWorld),ot.setFromMatrixPosition(Mt.matrixWorld);const Vt=V.distanceTo(ot),Dt=K.projectionMatrix.elements,te=Mt.projectionMatrix.elements,qe=Dt[14]/(Dt[10]-1),A=Dt[14]/(Dt[10]+1),ye=(Dt[9]+1)/Dt[5],Wt=(Dt[9]-1)/Dt[5],zt=(Dt[8]-1)/Dt[0],Et=(te[8]+1)/te[0],Ee=qe*zt,bt=qe*Et,jt=Vt/(-zt+Et),Fe=jt*-zt;if(K.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Fe),$.translateZ(jt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Dt[10]===-1)$.projectionMatrix.copy(K.projectionMatrix),$.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Pe=qe+jt,b=A+jt,v=Ee-Fe,B=bt+(Vt-Fe),Y=ye*A/b*Pe,Z=Wt*A/b*Pe;$.projectionMatrix.makePerspective(v,B,Y,Z,Pe,b),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Ct($,K){K===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(K.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let K=$.near,Mt=$.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),O.near=M.near=S.near=K,O.far=M.far=S.far=Mt,(k!==O.near||W!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,W=O.far),O.layers.mask=$.layers.mask|6,S.layers.mask=O.layers.mask&3,M.layers.mask=O.layers.mask&5;const Vt=$.parent,Dt=O.cameras;Ct(O,Vt);for(let te=0;te<Dt.length;te++)Ct(Dt[te],Vt);Dt.length===2?ct(O,S,M):O.projectionMatrix.copy(S.projectionMatrix),Kt($,O,Vt)};function Kt($,K,Mt){Mt===null?$.matrix.copy(K.matrixWorld):($.matrix.copy(Mt.matrixWorld),$.matrix.invert(),$.matrix.multiply(K.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(K.projectionMatrix),$.projectionMatrixInverse.copy(K.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Is*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function($){return p[$]};let fe=null;function ge($,K){if(u=K.getViewerPose(c||o),g=K,u!==null){const Mt=u.views;h!==null&&(t.setRenderTargetFramebuffer(y,h.framebuffer),t.setRenderTarget(y));let Vt=!1;Mt.length!==O.cameras.length&&(O.cameras.length=0,Vt=!0);for(let A=0;A<Mt.length;A++){const ye=Mt[A];let Wt=null;if(h!==null)Wt=h.getViewport(ye);else{const Et=f.getViewSubImage(d,ye);Wt=Et.viewport,A===0&&(t.setRenderTargetTextures(y,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(y))}let zt=P[A];zt===void 0&&(zt=new yn,zt.layers.enable(A),zt.viewport=new Te,P[A]=zt),zt.matrix.fromArray(ye.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(ye.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),A===0&&(O.matrix.copy(zt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Vt===!0&&O.cameras.push(zt)}const Dt=r.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){f=i.getBinding();const A=f.getDepthInformation(Mt[0]);A&&A.isValid&&A.texture&&m.init(A,r.renderState)}if(Dt&&Dt.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let A=0;A<Mt.length;A++){const ye=Mt[A].camera;if(ye){let Wt=p[ye];Wt||(Wt=new zf,p[ye]=Wt);const zt=f.getCameraImage(ye);Wt.sourceTexture=zt}}}}for(let Mt=0;Mt<R.length;Mt++){const Vt=C[Mt],Dt=R[Mt];Vt!==null&&Dt!==void 0&&Dt.update(Vt,K,c||o)}fe&&fe($,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}const ne=new Hf;ne.setAnimationLoop(ge),this.setAnimationLoop=function($){fe=$},this.dispose=function(){}}}const Ki=new ii,_1=new me;function v1(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,If(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,E,T,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,E,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const E=t.get(p),T=E.envMap,y=E.envMapRotation;T&&(m.envMap.value=T,Ki.copy(y),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),m.envMapRotation.value.setFromMatrix4(_1.makeRotationFromEuler(Ki)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function x1(n,t,e,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,T){const y=T.program;i.uniformBlockBinding(E,y)}function c(E,T){let y=r[E.id];y===void 0&&(g(E),y=u(E),r[E.id]=y,E.addEventListener("dispose",m));const R=T.program;i.updateUBOMapping(E,R);const C=t.render.frame;s[E.id]!==C&&(d(E),s[E.id]=C)}function u(E){const T=f();E.__bindingPointIndex=T;const y=n.createBuffer(),R=E.__size,C=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,R,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,y),y}function f(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){const T=r[E.id],y=E.uniforms,R=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let C=0,L=y.length;C<L;C++){const I=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,M=I.length;S<M;S++){const P=I[S];if(h(P,C,S,R)===!0){const O=P.__offset,k=Array.isArray(P.value)?P.value:[P.value];let W=0;for(let q=0;q<k.length;q++){const G=k[q],J=_(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,O+W,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,W),W+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(E,T,y,R){const C=E.value,L=T+"_"+y;if(R[L]===void 0)return typeof C=="number"||typeof C=="boolean"?R[L]=C:R[L]=C.clone(),!0;{const I=R[L];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return R[L]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function g(E){const T=E.uniforms;let y=0;const R=16;for(let L=0,I=T.length;L<I;L++){const S=Array.isArray(T[L])?T[L]:[T[L]];for(let M=0,P=S.length;M<P;M++){const O=S[M],k=Array.isArray(O.value)?O.value:[O.value];for(let W=0,q=k.length;W<q;W++){const G=k[W],J=_(G),V=y%R,ot=V%J.boundary,ct=V+ot;y+=ot,ct!==0&&R-ct<J.storage&&(y+=R-ct),O.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=J.storage}}}const C=y%R;return C>0&&(y+=R-C),E.__size=y,E.__cache={},this}function _(E){const T={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(T.boundary=4,T.storage=4):E.isVector2?(T.boundary=8,T.storage=8):E.isVector3||E.isColor?(T.boundary=16,T.storage=12):E.isVector4?(T.boundary=16,T.storage=16):E.isMatrix3?(T.boundary=48,T.storage=48):E.isMatrix4?(T.boundary=64,T.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),T}function m(E){const T=E.target;T.removeEventListener("dispose",m);const y=o.indexOf(T.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function p(){for(const E in r)n.deleteBuffer(r[E]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class M1{constructor(t={}){const{canvas:e=Yh(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const E=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let R=!1;this._outputColorSpace=Ke;let C=0,L=0,I=null,S=-1,M=null;const P=new Te,O=new Te;let k=null;const W=new xt(0);let q=0,G=e.width,J=e.height,V=1,ot=null,ct=null;const Ct=new Te(0,0,G,J),Kt=new Te(0,0,G,J);let fe=!1;const ge=new as;let ne=!1,$=!1;const K=new me,Mt=new F,Vt=new Te,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let te=!1;function qe(){return I===null?V:1}let A=i;function ye(x,U){return e.getContext(x,U)}try{const x={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Jl}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",et,!1),A===null){const U="webgl2";if(A=ye(U,x),A===null)throw ye(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Wt,zt,Et,Ee,bt,jt,Fe,Pe,b,v,B,Y,Z,X,Pt,st,Tt,At,it,dt,Ft,Rt,ut,Xt;function D(){Wt=new Pg(A),Wt.init(),Rt=new d1(A,Wt),zt=new Eg(A,Wt,t,Rt),Et=new u1(A,Wt),zt.reversedDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),Ee=new Ug(A),bt=new Z_,jt=new f1(A,Wt,Et,bt,zt,Rt,Ee),Fe=new Tg(y),Pe=new Cg(y),b=new zp(A),ut=new Sg(A,b),v=new Dg(A,b,Ee,ut),B=new Ng(A,v,b,Ee),it=new Ig(A,zt,jt),st=new bg(bt),Y=new K_(y,Fe,Pe,Wt,zt,ut,st),Z=new v1(y,bt),X=new Q_,Pt=new s1(Wt),At=new Mg(y,Fe,Pe,Et,B,h,l),Tt=new l1(y,B,zt),Xt=new x1(A,Ee,zt,Et),dt=new yg(A,Wt,Ee),Ft=new Lg(A,Wt,Ee),Ee.programs=Y.programs,y.capabilities=zt,y.extensions=Wt,y.properties=bt,y.renderLists=X,y.shadowMap=Tt,y.state=Et,y.info=Ee}D();const rt=new g1(y,A);this.xr=rt,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const x=Wt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=Wt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(x){x!==void 0&&(V=x,this.setSize(G,J,!1))},this.getSize=function(x){return x.set(G,J)},this.setSize=function(x,U,z=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=x,J=U,e.width=Math.floor(x*V),e.height=Math.floor(U*V),z===!0&&(e.style.width=x+"px",e.style.height=U+"px"),this.setViewport(0,0,x,U)},this.getDrawingBufferSize=function(x){return x.set(G*V,J*V).floor()},this.setDrawingBufferSize=function(x,U,z){G=x,J=U,V=z,e.width=Math.floor(x*z),e.height=Math.floor(U*z),this.setViewport(0,0,x,U)},this.getCurrentViewport=function(x){return x.copy(P)},this.getViewport=function(x){return x.copy(Ct)},this.setViewport=function(x,U,z,H){x.isVector4?Ct.set(x.x,x.y,x.z,x.w):Ct.set(x,U,z,H),Et.viewport(P.copy(Ct).multiplyScalar(V).round())},this.getScissor=function(x){return x.copy(Kt)},this.setScissor=function(x,U,z,H){x.isVector4?Kt.set(x.x,x.y,x.z,x.w):Kt.set(x,U,z,H),Et.scissor(O.copy(Kt).multiplyScalar(V).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(x){Et.setScissorTest(fe=x)},this.setOpaqueSort=function(x){ot=x},this.setTransparentSort=function(x){ct=x},this.getClearColor=function(x){return x.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(x=!0,U=!0,z=!0){let H=0;if(x){let N=!1;if(I!==null){const nt=I.texture.format;N=nt===rc||nt===ic||nt===nc}if(N){const nt=I.texture.type,ft=nt===$n||nt===fr||nt===Ps||nt===Ds||nt===tc||nt===ec,St=At.getClearColor(),pt=At.getClearAlpha(),Nt=St.r,kt=St.g,Lt=St.b;ft?(g[0]=Nt,g[1]=kt,g[2]=Lt,g[3]=pt,A.clearBufferuiv(A.COLOR,0,g)):(_[0]=Nt,_[1]=kt,_[2]=Lt,_[3]=pt,A.clearBufferiv(A.COLOR,0,_))}else H|=A.COLOR_BUFFER_BIT}U&&(H|=A.DEPTH_BUFFER_BIT),z&&(H|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",et,!1),At.dispose(),X.dispose(),Pt.dispose(),bt.dispose(),Fe.dispose(),Pe.dispose(),B.dispose(),ut.dispose(),Xt.dispose(),Y.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",jn),rt.removeEventListener("sessionend",Nc),Gi.stop()};function at(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const x=Ee.autoReset,U=Tt.enabled,z=Tt.autoUpdate,H=Tt.needsUpdate,N=Tt.type;D(),Ee.autoReset=x,Tt.enabled=U,Tt.autoUpdate=z,Tt.needsUpdate=H,Tt.type=N}function et(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function j(x){const U=x.target;U.removeEventListener("dispose",j),yt(U)}function yt(x){Gt(x),bt.remove(x)}function Gt(x){const U=bt.get(x).programs;U!==void 0&&(U.forEach(function(z){Y.releaseProgram(z)}),x.isShaderMaterial&&Y.releaseShaderCache(x))}this.renderBufferDirect=function(x,U,z,H,N,nt){U===null&&(U=Dt);const ft=N.isMesh&&N.matrixWorld.determinant()<0,St=kd(x,U,z,H,N);Et.setMaterial(H,ft);let pt=z.index,Nt=1;if(H.wireframe===!0){if(pt=v.getWireframeAttribute(z),pt===void 0)return;Nt=2}const kt=z.drawRange,Lt=z.attributes.position;let Jt=kt.start*Nt,de=(kt.start+kt.count)*Nt;nt!==null&&(Jt=Math.max(Jt,nt.start*Nt),de=Math.min(de,(nt.start+nt.count)*Nt)),pt!==null?(Jt=Math.max(Jt,0),de=Math.min(de,pt.count)):Lt!=null&&(Jt=Math.max(Jt,0),de=Math.min(de,Lt.count));const Re=de-Jt;if(Re<0||Re===1/0)return;ut.setup(N,H,St,z,pt);let xe,pe=dt;if(pt!==null&&(xe=b.get(pt),pe=Ft,pe.setIndex(xe)),N.isMesh)H.wireframe===!0?(Et.setLineWidth(H.wireframeLinewidth*qe()),pe.setMode(A.LINES)):pe.setMode(A.TRIANGLES);else if(N.isLine){let It=H.linewidth;It===void 0&&(It=1),Et.setLineWidth(It*qe()),N.isLineSegments?pe.setMode(A.LINES):N.isLineLoop?pe.setMode(A.LINE_LOOP):pe.setMode(A.LINE_STRIP)}else N.isPoints?pe.setMode(A.POINTS):N.isSprite&&pe.setMode(A.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Fs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))pe.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const It=N._multiDrawStarts,we=N._multiDrawCounts,se=N._multiDrawCount,gn=pt?b.get(pt).bytesPerElement:1,pr=bt.get(H).currentProgram.getUniforms();for(let _n=0;_n<se;_n++)pr.setValue(A,"_gl_DrawID",_n),pe.render(It[_n]/gn,we[_n])}else if(N.isInstancedMesh)pe.renderInstances(Jt,Re,N.count);else if(z.isInstancedBufferGeometry){const It=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,we=Math.min(z.instanceCount,It);pe.renderInstances(Jt,Re,we)}else pe.render(Jt,Re)};function _e(x,U,z){x.transparent===!0&&x.side===on&&x.forceSinglePass===!1?(x.side=cn,x.needsUpdate=!0,qs(x,U,z),x.side=zi,x.needsUpdate=!0,qs(x,U,z),x.side=on):qs(x,U,z)}this.compile=function(x,U,z=null){z===null&&(z=x),p=Pt.get(z),p.init(U),T.push(p),z.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),x!==z&&x.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const H=new Set;return x.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const nt=N.material;if(nt)if(Array.isArray(nt))for(let ft=0;ft<nt.length;ft++){const St=nt[ft];_e(St,z,N),H.add(St)}else _e(nt,z,N),H.add(nt)}),p=T.pop(),H},this.compileAsync=function(x,U,z=null){const H=this.compile(x,U,z);return new Promise(N=>{function nt(){if(H.forEach(function(ft){bt.get(ft).currentProgram.isReady()&&H.delete(ft)}),H.size===0){N(x);return}setTimeout(nt,10)}Wt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let le=null;function ri(x){le&&le(x)}function jn(){Gi.stop()}function Nc(){Gi.start()}const Gi=new Hf;Gi.setAnimationLoop(ri),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(x){le=x,rt.setAnimationLoop(x),x===null?Gi.stop():Gi.start()},rt.addEventListener("sessionstart",jn),rt.addEventListener("sessionend",Nc),this.render=function(x,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(U),U=rt.getCamera()),x.isScene===!0&&x.onBeforeRender(y,x,U,I),p=Pt.get(x,T.length),p.init(U),T.push(p),K.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),ge.setFromProjectionMatrix(K,Jn,U.reversedDepth),$=this.localClippingEnabled,ne=st.init(this.clippingPlanes,$),m=X.get(x,E.length),m.init(),E.push(m),rt.enabled===!0&&rt.isPresenting===!0){const nt=y.xr.getDepthSensingMesh();nt!==null&&ua(nt,U,-1/0,y.sortObjects)}ua(x,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ot,ct),te=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,te&&At.addToRenderList(m,x),this.info.render.frame++,ne===!0&&st.beginShadows();const z=p.state.shadowsArray;Tt.render(z,x,U),ne===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){const nt=U.cameras;if(N.length>0)for(let ft=0,St=nt.length;ft<St;ft++){const pt=nt[ft];Oc(H,N,x,pt)}te&&At.render(x);for(let ft=0,St=nt.length;ft<St;ft++){const pt=nt[ft];Fc(m,x,pt,pt.viewport)}}else N.length>0&&Oc(H,N,x,U),te&&At.render(x),Fc(m,x,U);I!==null&&L===0&&(jt.updateMultisampleRenderTarget(I),jt.updateRenderTargetMipmap(I)),x.isScene===!0&&x.onAfterRender(y,x,U),ut.resetDefaultState(),S=-1,M=null,T.pop(),T.length>0?(p=T[T.length-1],ne===!0&&st.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function ua(x,U,z,H){if(x.visible===!1)return;if(x.layers.test(U.layers)){if(x.isGroup)z=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(U);else if(x.isLight)p.pushLight(x),x.castShadow&&p.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||ge.intersectsSprite(x)){H&&Vt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(K);const ft=B.update(x),St=x.material;St.visible&&m.push(x,ft,St,z,Vt.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||ge.intersectsObject(x))){const ft=B.update(x),St=x.material;if(H&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Vt.copy(x.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Vt.copy(ft.boundingSphere.center)),Vt.applyMatrix4(x.matrixWorld).applyMatrix4(K)),Array.isArray(St)){const pt=ft.groups;for(let Nt=0,kt=pt.length;Nt<kt;Nt++){const Lt=pt[Nt],Jt=St[Lt.materialIndex];Jt&&Jt.visible&&m.push(x,ft,Jt,z,Vt.z,Lt)}}else St.visible&&m.push(x,ft,St,z,Vt.z,null)}}const nt=x.children;for(let ft=0,St=nt.length;ft<St;ft++)ua(nt[ft],U,z,H)}function Fc(x,U,z,H){const N=x.opaque,nt=x.transmissive,ft=x.transparent;p.setupLightsView(z),ne===!0&&st.setGlobalState(y.clippingPlanes,z),H&&Et.viewport(P.copy(H)),N.length>0&&Xs(N,U,z),nt.length>0&&Xs(nt,U,z),ft.length>0&&Xs(ft,U,z),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Oc(x,U,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new gi(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?hr:$n,minFilter:or,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const nt=p.state.transmissionRenderTarget[H.id],ft=H.viewport||P;nt.setSize(ft.z*y.transmissionResolutionScale,ft.w*y.transmissionResolutionScale);const St=y.getRenderTarget(),pt=y.getActiveCubeFace(),Nt=y.getActiveMipmapLevel();y.setRenderTarget(nt),y.getClearColor(W),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),te&&At.render(z);const kt=y.toneMapping;y.toneMapping=Ii;const Lt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),ne===!0&&st.setGlobalState(y.clippingPlanes,H),Xs(x,z,H),jt.updateMultisampleRenderTarget(nt),jt.updateRenderTargetMipmap(nt),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let de=0,Re=U.length;de<Re;de++){const xe=U[de],pe=xe.object,It=xe.geometry,we=xe.material,se=xe.group;if(we.side===on&&pe.layers.test(H.layers)){const gn=we.side;we.side=cn,we.needsUpdate=!0,Bc(pe,z,H,It,we,se),we.side=gn,we.needsUpdate=!0,Jt=!0}}Jt===!0&&(jt.updateMultisampleRenderTarget(nt),jt.updateRenderTargetMipmap(nt))}y.setRenderTarget(St,pt,Nt),y.setClearColor(W,q),Lt!==void 0&&(H.viewport=Lt),y.toneMapping=kt}function Xs(x,U,z){const H=U.isScene===!0?U.overrideMaterial:null;for(let N=0,nt=x.length;N<nt;N++){const ft=x[N],St=ft.object,pt=ft.geometry,Nt=ft.group;let kt=ft.material;kt.allowOverride===!0&&H!==null&&(kt=H),St.layers.test(z.layers)&&Bc(St,U,z,pt,kt,Nt)}}function Bc(x,U,z,H,N,nt){x.onBeforeRender(y,U,z,H,N,nt),x.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),N.onBeforeRender(y,U,z,H,x,nt),N.transparent===!0&&N.side===on&&N.forceSinglePass===!1?(N.side=cn,N.needsUpdate=!0,y.renderBufferDirect(z,U,H,N,x,nt),N.side=zi,N.needsUpdate=!0,y.renderBufferDirect(z,U,H,N,x,nt),N.side=on):y.renderBufferDirect(z,U,H,N,x,nt),x.onAfterRender(y,U,z,H,N,nt)}function qs(x,U,z){U.isScene!==!0&&(U=Dt);const H=bt.get(x),N=p.state.lights,nt=p.state.shadowsArray,ft=N.state.version,St=Y.getParameters(x,N.state,nt,U,z),pt=Y.getProgramCacheKey(St);let Nt=H.programs;H.environment=x.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(x.isMeshStandardMaterial?Pe:Fe).get(x.envMap||H.environment),H.envMapRotation=H.environment!==null&&x.envMap===null?U.environmentRotation:x.envMapRotation,Nt===void 0&&(x.addEventListener("dispose",j),Nt=new Map,H.programs=Nt);let kt=Nt.get(pt);if(kt!==void 0){if(H.currentProgram===kt&&H.lightsStateVersion===ft)return kc(x,St),kt}else St.uniforms=Y.getUniforms(x),x.onBeforeCompile(St,y),kt=Y.acquireProgram(St,pt),Nt.set(pt,kt),H.uniforms=St.uniforms;const Lt=H.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Lt.clippingPlanes=st.uniform),kc(x,St),H.needsLights=Vd(x),H.lightsStateVersion=ft,H.needsLights&&(Lt.ambientLightColor.value=N.state.ambient,Lt.lightProbe.value=N.state.probe,Lt.directionalLights.value=N.state.directional,Lt.directionalLightShadows.value=N.state.directionalShadow,Lt.spotLights.value=N.state.spot,Lt.spotLightShadows.value=N.state.spotShadow,Lt.rectAreaLights.value=N.state.rectArea,Lt.ltc_1.value=N.state.rectAreaLTC1,Lt.ltc_2.value=N.state.rectAreaLTC2,Lt.pointLights.value=N.state.point,Lt.pointLightShadows.value=N.state.pointShadow,Lt.hemisphereLights.value=N.state.hemi,Lt.directionalShadowMap.value=N.state.directionalShadowMap,Lt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Lt.spotShadowMap.value=N.state.spotShadowMap,Lt.spotLightMatrix.value=N.state.spotLightMatrix,Lt.spotLightMap.value=N.state.spotLightMap,Lt.pointShadowMap.value=N.state.pointShadowMap,Lt.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=kt,H.uniformsList=null,kt}function zc(x){if(x.uniformsList===null){const U=x.currentProgram.getUniforms();x.uniformsList=Co.seqWithValue(U.seq,x.uniforms)}return x.uniformsList}function kc(x,U){const z=bt.get(x);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function kd(x,U,z,H,N){U.isScene!==!0&&(U=Dt),jt.resetTextureUnits();const nt=U.fog,ft=H.isMeshStandardMaterial?U.environment:null,St=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Kr,pt=(H.isMeshStandardMaterial?Pe:Fe).get(H.envMap||ft),Nt=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,kt=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Lt=!!z.morphAttributes.position,Jt=!!z.morphAttributes.normal,de=!!z.morphAttributes.color;let Re=Ii;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Re=y.toneMapping);const xe=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,pe=xe!==void 0?xe.length:0,It=bt.get(H),we=p.state.lights;if(ne===!0&&($===!0||x!==M)){const en=x===M&&H.id===S;st.setState(H,x,en)}let se=!1;H.version===It.__version?(It.needsLights&&It.lightsStateVersion!==we.state.version||It.outputColorSpace!==St||N.isBatchedMesh&&It.batching===!1||!N.isBatchedMesh&&It.batching===!0||N.isBatchedMesh&&It.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&It.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&It.instancing===!1||!N.isInstancedMesh&&It.instancing===!0||N.isSkinnedMesh&&It.skinning===!1||!N.isSkinnedMesh&&It.skinning===!0||N.isInstancedMesh&&It.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&It.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&It.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&It.instancingMorph===!1&&N.morphTexture!==null||It.envMap!==pt||H.fog===!0&&It.fog!==nt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==st.numPlanes||It.numIntersection!==st.numIntersection)||It.vertexAlphas!==Nt||It.vertexTangents!==kt||It.morphTargets!==Lt||It.morphNormals!==Jt||It.morphColors!==de||It.toneMapping!==Re||It.morphTargetsCount!==pe)&&(se=!0):(se=!0,It.__version=H.version);let gn=It.currentProgram;se===!0&&(gn=qs(H,U,N));let pr=!1,_n=!1,fs=!1;const Ae=gn.getUniforms(),Pn=It.uniforms;if(Et.useProgram(gn.program)&&(pr=!0,_n=!0,fs=!0),H.id!==S&&(S=H.id,_n=!0),pr||M!==x){Et.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),Ae.setValue(A,"projectionMatrix",x.projectionMatrix),Ae.setValue(A,"viewMatrix",x.matrixWorldInverse);const fn=Ae.map.cameraPosition;fn!==void 0&&fn.setValue(A,Mt.setFromMatrixPosition(x.matrixWorld)),zt.logarithmicDepthBuffer&&Ae.setValue(A,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Ae.setValue(A,"isOrthographic",x.isOrthographicCamera===!0),M!==x&&(M=x,_n=!0,fs=!0)}if(N.isSkinnedMesh){Ae.setOptional(A,N,"bindMatrix"),Ae.setOptional(A,N,"bindMatrixInverse");const en=N.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Ae.setValue(A,"boneTexture",en.boneTexture,jt))}N.isBatchedMesh&&(Ae.setOptional(A,N,"batchingTexture"),Ae.setValue(A,"batchingTexture",N._matricesTexture,jt),Ae.setOptional(A,N,"batchingIdTexture"),Ae.setValue(A,"batchingIdTexture",N._indirectTexture,jt),Ae.setOptional(A,N,"batchingColorTexture"),N._colorsTexture!==null&&Ae.setValue(A,"batchingColorTexture",N._colorsTexture,jt));const Dn=z.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&it.update(N,z,gn),(_n||It.receiveShadow!==N.receiveShadow)&&(It.receiveShadow=N.receiveShadow,Ae.setValue(A,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Pn.envMap.value=pt,Pn.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(Pn.envMapIntensity.value=U.environmentIntensity),_n&&(Ae.setValue(A,"toneMappingExposure",y.toneMappingExposure),It.needsLights&&Hd(Pn,fs),nt&&H.fog===!0&&Z.refreshFogUniforms(Pn,nt),Z.refreshMaterialUniforms(Pn,H,V,J,p.state.transmissionRenderTarget[x.id]),Co.upload(A,zc(It),Pn,jt)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Co.upload(A,zc(It),Pn,jt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Ae.setValue(A,"center",N.center),Ae.setValue(A,"modelViewMatrix",N.modelViewMatrix),Ae.setValue(A,"normalMatrix",N.normalMatrix),Ae.setValue(A,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const en=H.uniformsGroups;for(let fn=0,fa=en.length;fn<fa;fn++){const Wi=en[fn];Xt.update(Wi,gn),Xt.bind(Wi,gn)}}return gn}function Hd(x,U){x.ambientLightColor.needsUpdate=U,x.lightProbe.needsUpdate=U,x.directionalLights.needsUpdate=U,x.directionalLightShadows.needsUpdate=U,x.pointLights.needsUpdate=U,x.pointLightShadows.needsUpdate=U,x.spotLights.needsUpdate=U,x.spotLightShadows.needsUpdate=U,x.rectAreaLights.needsUpdate=U,x.hemisphereLights.needsUpdate=U}function Vd(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(x,U,z){const H=bt.get(x);H.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),bt.get(x.texture).__webglTexture=U,bt.get(x.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,U){const z=bt.get(x);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0};const Gd=A.createFramebuffer();this.setRenderTarget=function(x,U=0,z=0){I=x,C=U,L=z;let H=!0,N=null,nt=!1,ft=!1;if(x){const pt=bt.get(x);if(pt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(A.FRAMEBUFFER,null),H=!1;else if(pt.__webglFramebuffer===void 0)jt.setupRenderTarget(x);else if(pt.__hasExternalTextures)jt.rebindTextures(x,bt.get(x.texture).__webglTexture,bt.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const Lt=x.depthTexture;if(pt.__boundDepthTexture!==Lt){if(Lt!==null&&bt.has(Lt)&&(x.width!==Lt.image.width||x.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(x)}}const Nt=x.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(ft=!0);const kt=bt.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(kt[U])?N=kt[U][z]:N=kt[U],nt=!0):x.samples>0&&jt.useMultisampledRTT(x)===!1?N=bt.get(x).__webglMultisampledFramebuffer:Array.isArray(kt)?N=kt[z]:N=kt,P.copy(x.viewport),O.copy(x.scissor),k=x.scissorTest}else P.copy(Ct).multiplyScalar(V).floor(),O.copy(Kt).multiplyScalar(V).floor(),k=fe;if(z!==0&&(N=Gd),Et.bindFramebuffer(A.FRAMEBUFFER,N)&&H&&Et.drawBuffers(x,N),Et.viewport(P),Et.scissor(O),Et.setScissorTest(k),nt){const pt=bt.get(x.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+U,pt.__webglTexture,z)}else if(ft){const pt=U;for(let Nt=0;Nt<x.textures.length;Nt++){const kt=bt.get(x.textures[Nt]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Nt,kt.__webglTexture,z,pt)}}else if(x!==null&&z!==0){const pt=bt.get(x.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,pt.__webglTexture,z)}S=-1},this.readRenderTargetPixels=function(x,U,z,H,N,nt,ft,St=0){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=bt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ft!==void 0&&(pt=pt[ft]),pt){Et.bindFramebuffer(A.FRAMEBUFFER,pt);try{const Nt=x.textures[St],kt=Nt.format,Lt=Nt.type;if(!zt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=x.width-H&&z>=0&&z<=x.height-N&&(x.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+St),A.readPixels(U,z,H,N,Rt.convert(kt),Rt.convert(Lt),nt))}finally{const Nt=I!==null?bt.get(I).__webglFramebuffer:null;Et.bindFramebuffer(A.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(x,U,z,H,N,nt,ft,St=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=bt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ft!==void 0&&(pt=pt[ft]),pt)if(U>=0&&U<=x.width-H&&z>=0&&z<=x.height-N){Et.bindFramebuffer(A.FRAMEBUFFER,pt);const Nt=x.textures[St],kt=Nt.format,Lt=Nt.type;if(!zt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Jt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Jt),A.bufferData(A.PIXEL_PACK_BUFFER,nt.byteLength,A.STREAM_READ),x.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+St),A.readPixels(U,z,H,N,Rt.convert(kt),Rt.convert(Lt),0);const de=I!==null?bt.get(I).__webglFramebuffer:null;Et.bindFramebuffer(A.FRAMEBUFFER,de);const Re=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await $h(A,Re,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Jt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,nt),A.deleteBuffer(Jt),A.deleteSync(Re),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,U=null,z=0){const H=Math.pow(2,-z),N=Math.floor(x.image.width*H),nt=Math.floor(x.image.height*H),ft=U!==null?U.x:0,St=U!==null?U.y:0;jt.setTexture2D(x,0),A.copyTexSubImage2D(A.TEXTURE_2D,z,0,0,ft,St,N,nt),Et.unbindTexture()};const Wd=A.createFramebuffer(),Xd=A.createFramebuffer();this.copyTextureToTexture=function(x,U,z=null,H=null,N=0,nt=null){nt===null&&(N!==0?(Fs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=N,N=0):nt=0);let ft,St,pt,Nt,kt,Lt,Jt,de,Re;const xe=x.isCompressedTexture?x.mipmaps[nt]:x.image;if(z!==null)ft=z.max.x-z.min.x,St=z.max.y-z.min.y,pt=z.isBox3?z.max.z-z.min.z:1,Nt=z.min.x,kt=z.min.y,Lt=z.isBox3?z.min.z:0;else{const Dn=Math.pow(2,-N);ft=Math.floor(xe.width*Dn),St=Math.floor(xe.height*Dn),x.isDataArrayTexture?pt=xe.depth:x.isData3DTexture?pt=Math.floor(xe.depth*Dn):pt=1,Nt=0,kt=0,Lt=0}H!==null?(Jt=H.x,de=H.y,Re=H.z):(Jt=0,de=0,Re=0);const pe=Rt.convert(U.format),It=Rt.convert(U.type);let we;U.isData3DTexture?(jt.setTexture3D(U,0),we=A.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(jt.setTexture2DArray(U,0),we=A.TEXTURE_2D_ARRAY):(jt.setTexture2D(U,0),we=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,U.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,U.unpackAlignment);const se=A.getParameter(A.UNPACK_ROW_LENGTH),gn=A.getParameter(A.UNPACK_IMAGE_HEIGHT),pr=A.getParameter(A.UNPACK_SKIP_PIXELS),_n=A.getParameter(A.UNPACK_SKIP_ROWS),fs=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,xe.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,xe.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Nt),A.pixelStorei(A.UNPACK_SKIP_ROWS,kt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Lt);const Ae=x.isDataArrayTexture||x.isData3DTexture,Pn=U.isDataArrayTexture||U.isData3DTexture;if(x.isDepthTexture){const Dn=bt.get(x),en=bt.get(U),fn=bt.get(Dn.__renderTarget),fa=bt.get(en.__renderTarget);Et.bindFramebuffer(A.READ_FRAMEBUFFER,fn.__webglFramebuffer),Et.bindFramebuffer(A.DRAW_FRAMEBUFFER,fa.__webglFramebuffer);for(let Wi=0;Wi<pt;Wi++)Ae&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,bt.get(x).__webglTexture,N,Lt+Wi),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,bt.get(U).__webglTexture,nt,Re+Wi)),A.blitFramebuffer(Nt,kt,ft,St,Jt,de,ft,St,A.DEPTH_BUFFER_BIT,A.NEAREST);Et.bindFramebuffer(A.READ_FRAMEBUFFER,null),Et.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(N!==0||x.isRenderTargetTexture||bt.has(x)){const Dn=bt.get(x),en=bt.get(U);Et.bindFramebuffer(A.READ_FRAMEBUFFER,Wd),Et.bindFramebuffer(A.DRAW_FRAMEBUFFER,Xd);for(let fn=0;fn<pt;fn++)Ae?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Dn.__webglTexture,N,Lt+fn):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Dn.__webglTexture,N),Pn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,en.__webglTexture,nt,Re+fn):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,en.__webglTexture,nt),N!==0?A.blitFramebuffer(Nt,kt,ft,St,Jt,de,ft,St,A.COLOR_BUFFER_BIT,A.NEAREST):Pn?A.copyTexSubImage3D(we,nt,Jt,de,Re+fn,Nt,kt,ft,St):A.copyTexSubImage2D(we,nt,Jt,de,Nt,kt,ft,St);Et.bindFramebuffer(A.READ_FRAMEBUFFER,null),Et.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Pn?x.isDataTexture||x.isData3DTexture?A.texSubImage3D(we,nt,Jt,de,Re,ft,St,pt,pe,It,xe.data):U.isCompressedArrayTexture?A.compressedTexSubImage3D(we,nt,Jt,de,Re,ft,St,pt,pe,xe.data):A.texSubImage3D(we,nt,Jt,de,Re,ft,St,pt,pe,It,xe):x.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,nt,Jt,de,ft,St,pe,It,xe.data):x.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,nt,Jt,de,xe.width,xe.height,pe,xe.data):A.texSubImage2D(A.TEXTURE_2D,nt,Jt,de,ft,St,pe,It,xe);A.pixelStorei(A.UNPACK_ROW_LENGTH,se),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,gn),A.pixelStorei(A.UNPACK_SKIP_PIXELS,pr),A.pixelStorei(A.UNPACK_SKIP_ROWS,_n),A.pixelStorei(A.UNPACK_SKIP_IMAGES,fs),nt===0&&U.generateMipmaps&&A.generateMipmap(we),Et.unbindTexture()},this.initRenderTarget=function(x){bt.get(x).__webglFramebuffer===void 0&&jt.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?jt.setTextureCube(x,0):x.isData3DTexture?jt.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?jt.setTexture2DArray(x,0):jt.setTexture2D(x,0),Et.unbindTexture()},this.resetState=function(){C=0,L=0,I=null,Et.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}const qf={value:new F},Yf={value:new xt},$f={value:new xt},jf={value:new xt};let Ir;function S1(n,t){Ir=n,qf.value.copy(Ir.position).normalize(),Yf.value.copy(Ir.color).multiplyScalar(Ir.intensity/Math.PI),$f.value.copy(t.color).multiplyScalar(t.intensity/Math.PI),jf.value.copy(t.groundColor).multiplyScalar(t.intensity/Math.PI)}const Kf=new vp(new Uint8Array([255,255,255,255]),1,1);Kf.needsUpdate=!0;function y1(n,t,e){const i=new un({vertexColors:!0,side:n.side,uniforms:{sunDir:qf,sunlight:Yf,sky:$f,ground:jf,glow:e,albedo:{value:n.map||Kf},tint:{value:n.color.clone().multiplyScalar(1-n.metalness)},threshold:{value:n.alphaTest},shadow:{value:null},lightMatrix:{value:null},fog:{value:t.color},density:{value:0}},vertexShader:`
      attribute float lamp;
      uniform vec3 sunDir,sunlight,sky,ground,tint;
      uniform float glow;
      uniform mat4 lightMatrix;
      varying vec2 st;
      varying vec3 lit,ambient,shadowPos;
      void main(){
        st=uv;
        vec3 n=normalize(normal), base=tint*color;
        lit=base*sunlight*(lamp<0.?0.:max(0.,dot(n,sunDir)));
        ambient=base*(mix(ground,sky,n.y*.5+.5)+vec3(1.,.395,.09)*(lamp<0.?-lamp:lamp*glow));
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
      }`});return n.alphaTest&&(i.map=n.map,i.alphaTest=n.alphaTest),i.onBeforeRender=()=>{i.uniforms.shadow.value=Ir.shadow.map.texture,i.uniforms.lightMatrix.value=Ir.shadow.matrix,i.uniforms.density.value=t.density},i}const In=(n,t,e,i)=>({x:n,z:t,w:e,d:i}),hc=(n,t,e,i,r)=>({...In((n+e)/2,(t+i)/2,e-n,i-t),title:r}),zl=hc(-1.6,-46.4,1.6,-29.9,"地下通路"),Ci=hc(1.6,-46.4,19.6,-40,"地下牢"),Wn=hc(19.6,-46.4,26.4,-40,"拷問室"),Ot=In(1.6,-43.2,.18,1.8),pc=Ot.z+Ot.d/2,Zf=In(Ot.x+Ot.d/2,pc,Ot.d,Ot.w),cr=In(7,-40.83,2.72,1.07),mc=In(6.73,-41.92,.68,.68),Vr=In(23.54,-43.04,.64,.64),Qn=Array.from({length:5},(n,t)=>{const e=3.4+t*3.6,i=-46.4,r=t===4?-1:1;return{...In(e,i-1.8,3.6,3.6),title:t===4?"和田の牢":"牢室",wada:t===4,side:r,front:{x:e,z:i},opening:In(e+r*.92,i,1.28,.14),bars:In(e-r*.64,i,1.84,.14)}}),gc=[zl,Ci,...Qn,Wn],zo=(n,t)=>gc.find(e=>Math.abs(n-e.x)<=e.w/2+1e-6&&Math.abs(t-e.z)<=e.d/2+1e-6),vo=(n,t,e)=>In((n+t)/2,e,t-n,.32),Zi=(n,t,e)=>In(n,(t+e)/2,.32,e-t),na=Array.from({length:6},(n,t)=>In(1.6+t*3.6,-46.4,.48,.5)),_c=[Zi(-1.6,-46.4,-29.9),vo(-1.76,1.6,-46.4),Zi(Ot.x,-46.4,Ot.z-Ot.d/2),Zi(Ot.x,pc,-29.9),...na.map(n=>Zi(n.x,-50,-46.4)),vo(1.44,19.76,-50),vo(1.6,26.56,-40),Zi(19.6,-46.4,-44.3),Zi(19.6,-42.1,-40),vo(19.6,26.56,-46.4),Zi(26.4,-46.4,-40)],E1=[..._c,...na,...Qn.map(n=>n.bars),cr,mc,Vr],ku=[[0,-30.55],[0,Ot.z],[21.43,Ot.z]],b1=17+Math.SQRT2*(an.axis-2),ke={x:-ni,z:Cs,angle:-Math.PI/4,join:b1},Os=Math.cos(ke.angle),Bs=Math.sin(ke.angle),Hu=4.83,Jr={x:ke.x-Os*Hu,z:ke.z+Bs*Hu};function dn(n,t){const e=t-ke.join;return[Jr.x+Os*n+Bs*e,Jr.z-Bs*n+Os*e]}function tn(n,t){const e=n-Jr.x,i=t-Jr.z;return[Os*e-Bs*i,ke.join+Bs*e+Os*i]}function vc(n,t){const[e,i]=dn(0,0);n(e,0,i,ke.angle,t)}const ce={x:-.78,z:29.76,width:1.32},Ge={z:24.97,apothem:4.28,stairDepth:.59,stairWidth:1.14},Xe=Ge.z-Ge.apothem,Qr=Ge.z+Ge.apothem,qn={x:0,z:Ge.z,r:1.09},Po=Ge.apothem*Math.tan(Math.PI/8),Jf=[Zt.returnX,Zt.south],[Qf,zs]=tn(...Jf),cs={startLeft:dn(-Po,Xe),startRight:dn(Po,Xe),bend:dn(-Po,Xe-2.72),archLeft:dn(Qf-3.08,zs),archRight:Jf,archDepth:zs,rearLeft:[Zt.back,Zt.north],frontLeft:[Zt.front,Zt.north],frontRight:[Zt.front,Zt.south]},{startLeft:td,startRight:ed,bend:kl,archLeft:xc,archRight:nd,rearLeft:id,frontLeft:T1,frontRight:w1}=cs,vs=[td,kl,xc,id,T1,w1,nd,ed],Es=[[td,kl,1.22,.57],[kl,xc,1.14,.55],[nd,ed,1.38,.53]],A1=[...Es,[xc,id]];function ia(n,t){let e=!1;for(let i=0;i<vs.length;i++){const[r,s]=vs[i],[o,a]=vs[(i+1)%vs.length];s>t!=a>t&&n<r+(t-s)*(o-r)/(a-s)&&(e=!e)}return e}function R1(n,t){for(const[[e,i],[r,s]]of A1){const o=r-e,a=s-i,l=Math.max(0,Math.min(1,((n-e)*o+(t-i)*a)/(o*o+a*a)));if((n-e-l*o)**2+(t-i-l*a)**2<.23**2)return!1}return!0}function Mc(n){return .014+.346*Math.min(1,Math.max(0,(n-zs)/(Xe-zs)))}const Sc=Array.from({length:8},(n,t)=>{const e=-t*Math.PI/4;return{angle:e,nx:Math.sin(e),nz:Math.cos(e),shop:t%4!==0}});function Vu(n){const t=n*Math.tan(Math.PI/8);return Sc.map(({nx:e,nz:i})=>[-n*e-t*i,Ge.z-n*i+t*e])}const Qe={top:32.1,count:8,rise:.164,tread:.38,half:2.64},ur=Qe.top+Qe.count*Qe.tread,Ze={x:4.52,z:45.91,w:3.63,d:1.82},Nn={start:48,end:69.7,half:3.4,grade:.082},Pi=.36-Qe.count*Qe.rise;function nr(n){return n<ur?.36-Math.max(0,n-Qe.top)*Qe.rise/Qe.tread:Pi-Math.max(0,n-Nn.start)*Nn.grade}function C1(n,t){const e=Math.abs(n);if(t<Xe+.24)return e<Po-.24;if(t<Qr-.24){if(Math.hypot(n-qn.x,t-qn.z)<=qn.r+.24||n<-1.2&&n>-1.82&&t>ce.z-ce.width-.25)return!1;const i=t-Ge.z;for(const{nx:r,nz:s,shop:o}of Sc){if(!o)continue;const a=Ge.apothem+n*r+i*s,l=Math.abs(n*s-i*r);if(a<(l<Ge.stairWidth/2+.23?Ge.stairDepth+.23:.59))return!1}return!0}return t<=30.26?Math.abs(n-ce.x)<ce.width/2-.23:t<Qe.top?e<4.62&&Math.hypot(e-4.18,t-30.75)>.72:t<ur+.21?e<Qe.half-.24:t>Nn.end?!1:t>=Nn.start-.31?e<Nn.half-.83:Math.abs(n-Ze.x)<Ze.w/2+.28&&Math.abs(t-Ze.z)<Ze.d/2+.26?!1:e<(t>39.1?5.82:9.56)}const ko=[[ce.x,65.5],[ce.x,45.73],[ce.x,ur],[ce.x,ce.z]],rd=[[ce.x,28.54],[-1.79,qn.z+1.37],[-1.79,qn.z-.97],[0,qn.z-2.95],[.12,Xe-.59],[Qf-1.54,zs]],sd=[[Zt.back+.78,Zt.center],[-ni,Zt.center],[ke.x,ke.z],[ni,ke.z],[ni,-Cs],[0,-Cs],[0,-22]],Xn=[...[...ko,...rd].map(([n,t])=>dn(n,t)),...sd,[0,-30.55],[0,-40.55],[-.79,Ot.z]];function od([n,t],[e,i],r,s){const o=[new F(n,r,t),new F(e,r,i),new F(e,s,i),new F(n,s,t)],a=new xi().setFromPoints(o),l=new as;function c(u,f){if(!f.intersectsBox(a))return null;for(let d=0;d<4;d++)l.planes[d].setFromCoplanarPoints(u,o[(d+1)%4],o[d]);return l.planes[4].copy(f.planes[4]),l.planes[5].copy(f.planes[5]),l}return c}const[P1,D1]=cs.archLeft,[L1,U1]=cs.archRight,I1=od([P1-.12,D1-.12],[L1+.12,U1+.12],-.12,3.25),N1=od([Ot.x,Ot.z-Ot.d/2-.2],[Ot.x,Ot.z+Ot.d/2+.2],-4.15,-1.34);function F1(n,t,e,i,r){const s=t.position,o=r>cs.archDepth+.25&&r<ce.z-.23&&(r>=Xe||ia(s.x,s.z)),a=r>ce.z+.24,l=(o||a)&&I1(s,e),c=s.z<-22&&s.x<Ot.x-.24,u=c&&N1(s,e);for(const{mesh:f,layer:d,bounds:h,zone:g}of n)if(g!=="panel"&&(f.layers.mask=d,!(!f.visible||!(t.layers.mask&d)))){if(!(i&&f.castShadow)){const _=g==="outside"&&(o||a&&h.max.y<7),m=g==="cellar"&&c&&h.min.x>Ot.x+.2;if(!e.intersectsBox(h)||_&&!l?.intersectsBox(h)||m&&!u?.intersectsBox(h)){g==="outside"||g==="gate"||g==="stairwell"?f.layers.set(6):f.layers.disableAll();continue}}f.renderOrder=f.name==="leaf"?-1:-90+Math.min(88,Math.floor(h.distanceToPoint(s)/3))}}const vt=Math.PI,ue=2*vt,{sin:tt,cos:Q,sqrt:ad,abs:$t,min:_i,max:ki,pow:Gu}=Math;let ks=69971;const O1=()=>(ks=Math.imul(1664525,ks)+1013904223>>>0)/4294967296,mt=(n,t)=>n+(t-n)*O1(),Je=(n,t=0,e=1)=>_i(ki(n,t),e),Fn=new Bf,B1=new Dp,En={},yc={},ld={},vi=[],Nr={value:1},ra={value:0};function cd(n){return globalThis.shakiArt?.[n]??"./art/"+n}async function Hl(n,t=!0){let e=await B1.loadAsync(cd(n));return t&&(e.colorSpace=Ke),e.wrapS=e.wrapT=jr,e.anisotropy=1,e}function Sn(n,t,e,i=!1,r=!1){const s=new Tp({vertexColors:!0,...e});return s.onBeforeCompile=o=>{o.uniforms.uGlow=Nr,o.uniforms.uSoftShadows=fd,o.fragmentShader=o.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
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
      #endif`).replace("#include <lights_fragment_begin>",qt.lights_fragment_begin.replace("getShadow( directionalShadowMap","sunShadow( directionalShadowMap")),o.vertexShader=`attribute float lamp; varying float vLamp;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLamp = lamp;`),o.fragmentShader=`uniform float uGlow; varying float vLamp;
`+o.fragmentShader,(n==="leaf"||n==="blade")&&(o.uniforms.uWind=ra,o.vertexShader=`uniform float uWind;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        transformed.x+=smoothstep(.1,4.,position.y)*.048*
          sin(position.z*1.7+position.y*1.47+uWind*1.3);
        transformed.z+=smoothstep(.1,4.,position.y)*.025*cos(position.x+uWind*.88);
      `)),i&&(o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
        vec3 surfaceData = texture2D(normalMap,vNormalMapUv).rgb;
        float roughnessFactor = clamp(roughness * surfaceData.b,0.18,1.);
      `).replace("#include <normal_fragment_maps>",`
        vec2 nXY=surfaceData.rg*2.-1.;
        normal=normalize(tbn*vec3(nXY*normalScale,sqrt(max(.04,1.-dot(nXY,nXY)))));
      `)),n==="tile"&&(o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      diffuseColor.rgb=diffuseColor.rgb*1.10+vec3(0.215,0.177,0.149);`)),r&&(o.fragmentShader=o.fragmentShader.replace("#include <metalnessmap_fragment>",`
        float wetness=smoothstep(.18,.54,texture2D(map,vMapUv*.165).r+0.17);
        roughnessFactor=mix(roughnessFactor,.21,wetness*.8);
        #include <metalnessmap_fragment>`)),o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`
      outgoingLight+=(vLamp<0.?-vLamp:vLamp*uGlow)*(diffuseColor.rgb+0.01)*vec3(1.,.395,.09);
      #include <opaque_fragment>`)},s.customProgramCacheKey=()=>n==="tile"?"tile":n==="leaf"||n==="blade"?"leaf":(i?"p":"s")+(r?"w":"d"),s.name=n,En[n]=s,yc[n]=t,s}async function z1(n){const t={rubble:[2.6,16775409,1.05,1],wall:[3.1,14603467,.9,1],blocks:[2.4,16774630,.92,1],brick:[1.52,14929337,1,.95],roof:[3.6,9790800,.7,.98],rock:[2,15655897,.85,1],door:[2.3,12683876,.66,1],flag:[2.5,16774885,.72,.78],pave:[2.15,16181976,.83,.84],tile:[4.68,16774628,.79,1],bark:[1.9,10387550,.96,1],grass:[4.5,9092181,.7,1]};await Promise.all(Object.entries(t).map(async([e,[i,r,s,o]])=>{const[a,l]=await Promise.all([Hl(e+".webp"),Hl(e+"-n.jpg",!1)]);!n&&["pave","flag","tile","rubble","brick"].includes(e)&&(a.anisotropy=2),Sn(e,i,{map:a,normalMap:l,normalScale:new ee(s,s),color:r,roughness:o},!0,e==="pave"||e==="flag")})),Sn("wood",1.5,{map:En.door.map,color:10179370,roughness:.71}),Sn("iron",1,{color:2300953,metalness:.52,roughness:.47}),Sn("gold",1,{color:13210188,metalness:.45,roughness:.42}),Sn("clay",1.1,{map:En.rock.map,color:12473641,roughness:.79}),Sn("stone",2,{map:En.rock.map,color:13417888,roughness:.84}),Sn("shade",1,{color:1116936}),Sn("lit",1,{color:16768417,emissive:16756564}),Sn("glass",.36,{side:on,color:4400925,emissive:16676387}),await Promise.all(["pave","flag"].map(async e=>{ld[e]=new Uint8Array(await(await fetch(cd(e+".h"))).arrayBuffer())}))}let fi=[0,0,0,1,0];function ht(n,t,e,i,r){const s=fi;fi=[...Yn(n,t,e),fi[3]*Q(i)-fi[4]*tt(i),fi[3]*tt(i)+fi[4]*Q(i)],r(),fi=s}function Yn(n,t,e){let[i,r,s,o,a]=fi;return[i+o*n+a*e,r+t,s+o*e-a*n]}const Ho=new Map,Ec=[];let Tn="outside";function ud(n){try{Tn="gate",n()}finally{Tn="outside"}}function k1(n){const t=ks;try{Tn="approach",n()}finally{Tn="outside",ks=t}}const bc=new Lr;function H1(n,t,e){try{Tn="stairwell",n(),Tn="cellar",t(),Tn="panel",e()}finally{ks=2642401869,Tn="outside"}}const fd={value:!0};let Vo=0;function V1(n){if(Vo!==n){Vo=n;for(const{mesh:t,full:e,balanced:i,lite:r,material:s,quick:o}of Ec)t.material=n===2?o:s,t.geometry=n===0?e:n===1?i:r,t.visible=t.geometry.index.count>0}}const G1=new Set(["brick","rubble","wood","iron","gold","tile","leaf","blade"]);function W1(n,t,e){return Tn==="cellar"?t>1.85?1:0:G1.has(n)?Tn==="outside"?Math.floor(t/15)+10*Math.floor((e+8)/16):Tn==="approach"?Math.floor(t/22):0:0}const Ga=new xt;function Bt(n,t,e,i,r=1){const s=i(0,0),[o,,a]=Yn(s[0],s[1],s[2]),l=Tn+n+":"+W1(n,o,a);let c=Ho.get(l);c||(c={name:n,zone:Tn,p:[],n:[],uv:[],color:[],i:[],light:[]},Ho.set(l,c));const[u,f,d,h,g]=fi,{p:_,n:m,uv:p,color:E,i:T}=c,y=_.length/3;typeof r=="number"?Ga.setRGB(r,r,r):Ga.set(r);const{r:R,g:C,b:L}=Ga,I=yc[n]||1;for(let G=0;G<=e;G++)for(let J=0;J<=t;J++){let[V,ot,ct,Ct,Kt,fe,ge,ne,$=1]=J||G?i(J/t,G/e):s;if(_.push(u+h*V+g*ct,f+ot,d+h*ct-g*V),p.push(Ct/I,Kt/I),m.push(h*fe+g*ne,ge,h*ne-g*fe),E.push($*R,$*C,$*L),G<e&&J<t){let K=y+G*(t+1)+J;T.push(K,K+1,K+t+1,K+t+1,K+1,K+t+2)}}if(n==="blade"||n==="gold")return;const S=y*3,M=_.length-3,P=S+Math.floor(t/2)*3,O=$t(_[P]-_[S])+$t(_[P+2]-_[S+2])+$t(_[P+1]-_[S+1]),k=$t(_[M]-_[S])+$t(_[M+1]-_[S+1])+$t(_[M+2]-_[S+2]);if(n==="leaf"&&y%12!==0||n==="wood"&&k<.32||n==="iron"&&k<.28||t>3&&k+O<.22)return;const W=n==="pave"?6:t>=6?t>15&&t%3===0?3:2:1,q=n==="pave"?6:e>=3?2:1;for(let G=0;G<e;G+=q)for(let J=0;J<t;J+=W){const V=y+G*(t+1)+J,ot=V+_i(t-J,W),ct=_i(e-G,q)*(t+1);c.light.push(V,ot,V+ct,V+ct,ot,ot+ct)}}function Hi(n,t,e,i,r,s,o=1,a=1,l=1){Bt(n,a,l,(c,u)=>[t+r*(c-.5),e+s*(u-.5),i,t+r*(c-.5),e+s*(u-.5),0,0,1],o)}function ti(n,t,e,i,r,s,o=1,a=0,l=0){const c=ld[n],u=yc[n];Bt(n,a?Math.ceil(r/a):1,a?Math.ceil(s/a):1,(f,d)=>{const h=t+r*(f-.5),g=i-s*(d-.5),_=l?(c[(Math.floor(g/u*256)&255)*256+(Math.floor(h/u*256)&255)]-165)*l/255:0;return[h,e+_,g,h,-g,0,1,0]},o)}function w(n,t,e,i,r,s,o,a=1,l=0,c=1){const u=r/2,f=s/2,d=o/2,h=g=>l?Math.ceil(g/l):1;for(let g of[-1,1])Bt(n,h(r),h(s),(_,m)=>[t+g*(_-.5)*r,e+(m-.5)*s,i+g*d,(g*t+r*_)*c,(e+s*m)*c,0,0,g],a),Bt(n,h(o),h(s),(_,m)=>[t+g*u,e+(m-.5)*s,i-g*(_-.5)*o,(-g*i+o*_)*c,(e+s*m)*c,g,0,0],a),Bt(n,h(r),h(o),(_,m)=>[t+r*(_-.5),e+g*f,i-g*(m-.5)*o,(t+r*_)*c,(-g*i+o*m)*c,0,g,0],a)}function Ht(n,t,e,i,r,s,o=r,a=10,l=1,c=!0){if(Bt(n,a,1,(u,f)=>{const d=u*ue,h=r+(o-r)*f;return[t+h*tt(d),e+s*f,i+h*Q(d),u*ue*r,f*s,tt(d),(r-o)/s,Q(d)]},l),c)for(let u of[-1,1])Bt(n,a,1,(f,d)=>{const h=f*ue*u,g=(u===1?o:r)*(1-d);return[t+g*tt(h),e+(u===1?s:0),i+g*Q(h),g*tt(h),g*Q(h),0,u,0]},l)}function X1(){const n=(r,s)=>Math.floor(r/4)+64*Math.floor(s/4),t=new Map,e=[];for(const r of vi){const s=n(r[0],r[2]);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){const l=s+o+64*a;t.has(l)||t.set(l,[]),t.get(l).push(r)}}const i=new Map;for(const[r,s]of Ho){const o=s.name,a=new Rn;for(const[m,p,E]of[["position",s.p,3],["normal",s.n,3],["uv",s.uv,2]])a.setAttribute(m,new hn(p,E));const l=new Float32Array(s.p.length/3);for(let m=0;m<l.length;m++){const p=3*m,E=s.p[p],T=s.p[p+1],y=s.p[p+2],R=s.zone==="approach"?.06:Je(ki($t(E)-re+.1,$t(y)-Ce+.1)/4),C=y<-21.58&&(s.zone==="cellar"||$t(E)<6)&&T<4.3,L=C?.138:1-R*.61,I=Gu(Je(1-$t(T-.38)/.75),3);let S=L*(1-.44*I*R);if(o==="brick"||o==="rubble"){S*=1-.34*Je((T-8)*1.6);const P=$t(E)-re,O=$t(y)-Ce,k=ki(P,O);if((s.zone==="outside"||s.zone==="gate")&&k>-.48&&k<3.82&&T>=.35&&T<7.3){const W=-(P>O?Math.sign(E)*s.n[p]:Math.sign(y)*s.n[p+2]),q=Je((k+.38)*2);S*=1+q*(.57*W+_i(0,s.n[p+1])*.46-.12),o==="brick"&&(s.color[p]*=.78,s.color[p+1]*=1.13,s.color[p+2]*=1.38)}}if(o==="grass"&&(S*=.57),o==="iron"&&C&&(S=y<-30?.67:1.91),o!=="lit")for(let P=0;P<3;P++)s.color[p+P]*=S;let M=0;for(const P of t.get(n(E,y))??e){const O=P[0]-E,k=P[2]-y;if($t(O)>4||$t(k)>4)continue;const W=P[1]-T,q=O*O+W*W+k*k;if(q>16)continue;const G=O*s.n[p]+W*s.n[p+1]+k*s.n[p+2];M+=P[3]*Gu(1-q/16,2)*(.14+.86*Je(G/ad(q+.001)))/(.26+q)}l[m]=C?-M*6.3-.36:M*(1+.83*R)}a.setAttribute("color",new hn(s.color,3)),a.setAttribute("lamp",new Un(l,1)),a.setIndex(s.i);const c=new ln(a,En[o]),u=new Rn;for(const[m,p]of Object.entries(a.attributes))u.setAttribute(m,p);u.setIndex(s.light);const f=["leaf","blade","iron","gold","lit","kilim","glass"].includes(o)?a:u,d=c.material;let h=d;s.zone!=="panel"&&!["pave","flag","tile","lit","glass"].includes(o)&&(i.has(d)||i.set(d,y1(d,Fn.fog,Nr)),h=i.get(d)),s.zone==="gate"&&c.layers.set(5),s.zone==="stairwell"&&c.layers.set(1),s.zone==="approach"&&c.layers.set(3),s.zone==="outside"&&["bark","leaf","blade","grass"].includes(o)&&c.layers.set(4),(s.zone==="cellar"||s.zone==="panel")&&c.layers.set(2),c.name=o,c.castShadow=s.zone!=="cellar"&&s.zone!=="panel"&&!["glass","lit","shade","grass","tile","flag","pave","blade","gold"].includes(o),c.receiveShadow=!0,a.computeBoundingBox();const g=a.boundingBox;(o==="leaf"||o==="blade")&&g.expandByScalar(.06),c.boundingSphere=g.getBoundingSphere(new Vs);const _=c.layers.mask;Ec.push({mesh:c,full:a,balanced:f,lite:u,material:d,quick:h,bounds:g,layer:_,zone:s.zone}),c.matrixAutoUpdate=!1,s.zone==="panel"?bc.add(c):Fn.add(c),Ho.delete(r)}}function q1(n,t,e,i){F1(Ec,n,t,e,i)}const ve=.36,be=3.46,Hn=ve+be,Ji=Hn+be,sa=[-1,1];function mn(n,t,e,i=1,r=1.5,s=!1){vi.push([...Yn(n,t,e),r]);const o=i;s&&(w("iron",n,t-.17*o,e-.23*o,.08*o,.08*o,.5*o),w("iron",n,t-.17*o,e-.4*o,.18*o,.4*o,.08*o)),Ht("iron",n,t-.29*o,e,.07*o,.1*o,.195*o,8),Bt("lit",8,1,(a,l)=>{let c=a*ue,u=(.136+.042*l)*o;return[n+tt(c)*u,t+(.4*l-.19)*o,e+Q(c)*u,a,l,tt(c),-.12,Q(c)]}),Ht("iron",n,t+.2*o,e,.235*o,.068*o,.204*o,8);for(let a of[-.19,.187])Ht("gold",n,t+a*o,e,(.164+.104*a)*o,.023*o,(.164+.104*a)*o,8);Ht("iron",n,t+.265*o,e,.2*o,.14*o,.042*o,8),Ht("gold",n,t+.395*o,e,.05*o,.093*o,.014*o,8);for(let a=0;a<4;a++){let l=ue*(a+.5)/4;Ht("iron",n+.155*o*tt(l),t-.205*o,e+.155*o*Q(l),.019*o,.42*o,.021*o,5,1,!1)}}function Y1(n,t,e){Ht("iron",n,t,e,.155,.2,.126,8),Ht("iron",n,t+.2,e,.09,2.2,.047,10);for(const i of[.24,.36,1.68,2.21])Ht("gold",n,t+i,e,.086,.035,.088,8);mn(n,t+2.57,e,1.17,3.5)}function Cn(n,t,e,i,r,s="rubble",o=1,a=.19,l="brick",c=!0,u=1){const f=n>1.52?20:14,d=mt(0,5);for(let h of c?sa:[1])Bt(s,f,3,(g,_)=>{let m=vt*(g-.5),p=h*tt(m)*n,E=t+e*Q(m),T=E+(i-E)*_;return[p,T,h*r/2,(p+d)*u,T*u,0,0,h,1-.22*_**4]},o),a&&Bt(l,f,1,(g,_)=>{const m=vt*(g-.5),p=tt(m)*(n+a*_),E=t+(e+a*_)*Q(m);return[h*p,E,h*(r/2+.016),_*a*1.1,n*vt*g*1.36*u,0,0,h]},o.isColor?o.clone().multiplyScalar(1.14):1.14*o);Bt("brick",f,Math.ceil(r/.85),(h,g)=>{const _=(h-.5)*vt;return[tt(_)*n,t+e*Q(_),r*(g-.5),vt*n*h*u+d,g*r*u,-tt(_),-Q(_),0]},o.isColor?o.clone().multiplyScalar(.7):.7*o)}function dd(n,t,e,i=1.3,r=2.55){ht(n,t,e,0,()=>{const s=i/2;w("shade",0,r/2,0,i+.13,r+.06,.02),w("door",0,r*.5,.045,i,r,.076,.82);for(let o of sa){w("wood",o*(s+.045),r*.5,.1,.105,r+.08,.16),w("wood",o*s*.5,.2,.102,s-.02,.13,.04);for(const a of[.43,r-.49])w("iron",o*s*.66,a,.137,s*.68,.055,.042),w("gold",o*s*.39,a,.16,.05,.056,.015);w("gold",o*.092,1.04,.156,.068,.12,.074)}w("wood",0,r,.09,i+.18,.116,.14),w("wood",0,r*.5,.09,.044,r,.06,.65),w("blocks",0,.04,.16,i+.26,.08,.37)})}function $1(n,t,e){ht(n,t,e,0,()=>{w("wood",0,0,.03,.85,1.21,.08),Hi("glass",0,0,.08,.74,1.08);for(let i=-2;i<=2;i++)w("iron",i*.136,0,.108,.026,1.07,.035);for(let i of[-.36,0,.36])w("iron",0,i,.108,.76,.027,.034);w("stone",0,-.633,.08,.97,.096,.27,.78)})}function hd(n=4,t=1,e=1){w("wood",0,.078,0,n-.54,.125,.18,.71*t),w("wood",0,1.026*e,0,n-.5,.095,.17,t),w("wood",0,.959*e,0,n-.5,.046,.105,.71*t);const i=Math.max(3,Math.round((n-.96)/.216));for(let r=0;r<=i;r++){const s=(n-.96)*(r/i-.5);Ht("wood",s,.114,0,.041,.956*e-.114,.042,7,mt(.7,1.1)*t,!1);for(let o of[.22,.77])Ht("wood",s,o*e,0,.057,.07,.057,6,t,!1);Ht("wood",s,.37*e,0,.057,.22,.04,7,.96*t,!1)}}function j1(n,t,e){const{span:i,center:r,small:s,landing:o,solidBelow:a}=n,{pier:l,depth:c,wall:u}=an,f=(i-l)/2,d=!t&&o;ht(r,ve+be*t,0,0,()=>{if((t||!a)&&(Cn(f,s?1.9:1.56,s?.63:1.35,be,c,"rubble",1.66,.165,"brick",!0,1.25),t&&!o&&hd(i),t&&a&&Bt("shade",16,1,(h,g)=>[.143*g*tt(ue*h),2.947+.143*g*Q(ue*h),c/2+.01,h,g,0,0,1])),!(!t&&n===Xr)&&(d||(w(t?"brick":"rubble",0,be/2,-u-.17,i,be,.34,t?1.36:1.19,.65,t?2.05:1),(!s||o)&&(dd(0,0,-u+.02,1.05,2.14),i>=3.74&&$1((e+t)%2===0?-1.04:1.04,1.34,-u+.02))),Bt("brick",12,4,(h,g)=>{const _=(h-.5)*vt;return[f*tt(_),2.53+.61*Q(_),g*(u-c/2+.06)-u-.03,(2*f+.49)*h*1.9,6.55*g,-tt(_)*.61/f,-Q(_),0,.79+g*.48]},.83),t)){w("rubble",0,be+.065,0,i,.15,.75,1.26);const h=Math.round(i/.46);for(let g=0;g<h;g++)w("wood",i*((g+.5)/h-.5),be+.18,.41,.121,.16,.84,.84)}})}function K1(n,t){const{pier:e,depth:i}=an,{width:r,spring:s,rise:o}=Rs[t];for(const{x:a,width:l,near:c,far:u,kind:f}of Kl(n,t)){const d=u-c,h=-(c+u)/2;if(f==="wall"){w("rubble",a,be/2,h,l,be,d,1.61,.4);continue}const g=s;w(t?"brick":"rubble",a,g/2,h,l,g,d,t?1.48:1.42,.34,t?2.05:1),w("brick",a,(be+g)/2,h,l,be-g,d,1.36,.36,2.05)}n.piers.forEach((a,l)=>{ht(a,0,-1.32,vt/2,()=>{Cn(r/2,s,o,be,e,"brick",1.27,.17,"brick",!0,2.05)});const c=t?1.575:0;Hi("rubble",a,(be+c)/2,i/2+.005,e,be-c,1.66,2,6);const u=l===0||l===n.piers.length-1;if(!(u&&n.x!==0)){if(t)for(const[f,d]of[[1.49,.804],[1.56,.856]])w("brick",a,f,0,d,.067,d,1.52);!u&&(l+t)%3===1?mn(a,1.48,i/2+.35,.83,1.56,!0):!u&&(l+t)%3===2&&!(n.name==="north"&&$t(a)<2)&&ht(a+e/2,1.82,-1.32-1.35,vt/2,()=>mn(0,0,.317,.74,1.88,!0))}})}function Z1(n){const{length:t,bays:e}=n,i=e.length;for(let r=0;r<=1;r++){e.forEach((l,c)=>j1(l,r,c));const s=ve+be*r;ht(0,s,0,0,()=>K1(n,r));const o=!r&&e[0]===Xr?Xr.span-an.pier/2:0,a=t-o;if(w("blocks",o/2,s-.17,-1.7,a,.32,4.18,.89,.98),Bt("tile",Math.ceil(a/.255),14,(l,c)=>{const u=(l-.5)*a+o/2,f=.38-4.2*c;let d=t;for(const g of n.piers)d=Math.min(d,$t(u-g));const h=Je((d-.22)/1.05);return[u,s,f,u,-f,0,1,0,(.58+h*1.04)*(1.18-.4*c)]}),w("wood",o/2,s-.04,.421,a,.085,.09,.78),n.x===0)for(let l of sa){const[c,,u]=Yn(l*(t/2+an.axis),0,-1.32),f=r===0&&$t(c-ke.x)<.01&&$t(u-ke.z)<.01,d=f?13.52-re:4,h=l*(t/2+d/2);w("blocks",h,s-.18,-2.07,d,.34,4.16),ti("tile",h,s,-2.03,d,4.08,1.12,.49),w("rubble",h,s+be*.5,-3.96,d+.09,be,.392,.86),w("rubble",l*(t/2+d-.04),s+be*.5,-2,.4,be,4,.86),w("brick",h,s+be-.32,-2,d,.6,4,.45),f||(dd(h,s,-3.74,1.06,2.13),r&&mn(h+1.14,s+1.84,-3.4,.81,1.67,!0))}}w("wood",0,Ji+.21,0,t,.29,.75,.66),w("wood",0,Ji+.351,.59,t+1.5,.07,.77,.82),w("wood",0,Ji+.285,.873,t+1.62,.24,.14),w("wood",0,Ji+.401,.928,t+1.78,.054,.115,.62),w("wood",0,Ji+.166,.8,t+1.57,.043,.112,1.4),Bt("roof",i,1,(r,s)=>{const o=(r-.5)*(t-1.83+12*s+3.66);return[o,Ji+.386+s*3.15,.915-6*s,o,6.77*s,0,.885,.465]},1.13),w("blocks",0,Ji+3.54,-5.09,t+10.16,.161,.24,.62)}function J1(){const{foot:n,top:t,half:e,steps:i}=Le,r=n-t,s=r/i;for(let o=0;o<i;o++){const a=Hn*(o+1)/i,l=r-(o+.5)*s;w("blocks",0,a/2,l,e*2,a,s+.002,.96),w("stone",0,a-.04,l+s/2,e*2+.02,.08,.088);for(const c of[-1,1]){const u=c*(e-.06);w("rubble",u,a/2+.105,l,.235,a+.21,s+.003,1.12),w("rock",u,a+.21,l,.248,.058,s+.012,1.12)}}for(const o of sa){for(let a=0;a<=10;a++){const l=a/10;Ht("wood",o*(e-.06),.205+Hn*l,r*(1-l),.069,.905,.063,8)}Bt("wood",8,1,(a,l)=>{const c=ue*a;return[o*(e-.06)+.083*tt(c),1.11+l*Hn+.085*Q(c),r*(1-l),a*.45,l*7.5,tt(c),Q(c),Q(c)*Hn/r]})}w("blocks",0,Hn-.14,-.32,e*2,.28,.64)}function Q1(){for(const n of ns)ht(n.x,0,n.z,n.angle,()=>Z1(n));ht(Le.x,0,Le.top,0,J1)}const Di=(n,t,e)=>new F(n,t,e),oa=(n,t=1)=>new xt(n).multiplyScalar(t);function tv(){const n=document.createElement("canvas");n.width=n.height=768;const t=n.getContext("2d");function e(s,o,a,l,c){let u=s+l*Q(a),f=o+l*tt(a);if(t.beginPath(),t.moveTo(s,o),t.lineTo(u,f),t.lineWidth=c*1.14+.8,t.strokeStyle=c>1?"#6e5b39":"#908553",t.stroke(),c>0)for(let d=0;d<6;d++){let h=mt(.25,.4)+d*.118;e(s+(u-s)*h,o+(f-o)*h,a+mt(.32,1.06)*(d%2?1:-1),l*mt(.45,.73),c-1)}else for(let d=0;d<8;d++){const h=mt(.15,1.14);t.save(),t.translate(s+(u-s)*h,o+(f-o)*h),t.rotate(a+mt(.55,1.35)*(d%2?-1:1));const g=mt(8,24),_=g*mt(.25,.61),m=mt(26,68)+(360-f)*.033;t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(g*.41,_,g,0),t.quadraticCurveTo(g*.57,-_,0,0),t.fillStyle="hsl("+mt(64,91)+" 12% "+m+"%)",t.fill(),t.restore()}}for(let s=0;s<5;s++)e(384,429,ue*s/5-.16,mt(140,183),2);const i=t.createRadialGradient(384,384,237,384,384,384);i.addColorStop(0,"white"),i.addColorStop(1,"transparent"),t.globalCompositeOperation="destination-in",t.fillStyle=i,t.fillRect(0,0,768,768);const r=new ta(n);r.colorSpace=Ke,r.anisotropy=2,Sn("leaf",1,{map:r,alphaTest:.34,alphaToCoverage:!0,side:on,roughness:1}),Sn("blade",1,{side:on,roughness:1})}function xs(n,t,e,i,r){const s=t.clone().sub(n).normalize(),o=Di(0,0,1).cross(s).normalize(),a=s.clone().cross(o),l=n.distanceTo(t);Bt("bark",r,1,(c,u)=>{const f=-ue*c,d=o.clone().multiplyScalar(tt(f)).addScaledVector(a,Q(f)),h=n.clone().lerp(t,u).addScaledVector(d,e+(i-e)*u);return[h.x,h.y,h.z,c*e*ue,u*l,d.x,d.y,d.z]})}function dr(n,t,e,i,r,s,o=11,a=1){for(let l=0;l<o;l++){const c=mt(0,ue),u=mt(-.62,1.25),f=mt(.1,.61),d=n+f*i*tt(c),h=t+f*r*tt(u),g=e+f*i*Q(c);let _=mt(0,ue),m=mt(-1.2,1.2),p=i*mt(1.03,1.71);Bt("leaf",1,1,(E,T)=>{const y=p*(E-.5),R=p*r/i*(T-.5);return[d+y*Q(_)+tt(_)*R*tt(m),h+R*Q(m),g-y*tt(_)+Q(_)*R*tt(m),E,T,tt(c)*.67+(E-.5)*Q(_),.45+.61*tt(u)+T*.5,Q(c)*.67-(E-.5)*tt(_),.74+.48*T]},oa(s,a*mt(.71,1.64)*(1.1+tt(u)*.44)))}}function bs(n,t,e,i,r){const s=Di(n,.06,t),o=Di(n+.13,e*.17,t-.21),a=Di(n-.12,e*.35,t+.06);xs(s,o,e*.037,e*.026,10),xs(o,a,e*.028,e*.022,10);for(let l=0;l<9;l++){let c=l*2.4,u=e*mt(.43,.66),f=Di(n+tt(c)*i*.37,u,t+Q(c)*i*.37);xs(a,f,e*.018,e*.009,7);for(let d=0;d<3;d++){let h=c+mt(-.81,.81),g=i*mt(.54,1.05),_=mt(.7,1.3);const m=Di(n+tt(h)*g,u+e*mt(.08,.28),t+Q(h)*g);xs(f,m,e*.009,e*.002,5),dr(m.x,m.y,m.z,i*.55*_,e*.228*_,r,10,.94)}}dr(n,e*.86,t,i*.65,e*.225,r,20,1.1)}function ev(n,t,e){Ht("bark",n,0,t,.215,e,.15,9);for(let i=0;i<38;i++){const r=i*2.4,s=mt(1.43,2.14),o=mt(-.82,1.45),a=Di(n,e,t),l=Di(n+tt(r)*s*.63*Q(o),e+.69+s*.63*tt(o),t+Q(r)*s*.63*Q(o));xs(a,l,.042,.018,4);const c=oa(7833120,mt(.38,.93));for(let u=0;u<22;u++){let f=r+1.37*(u/21-.5),d=mt(.87,1.34);Bt("blade",1,3,(h,g)=>{let _=f+(h-.5)*.069*(1-g*.92),m=g*d*Q(o-.48);return[l.x+tt(_)*m,l.y+g*d*tt(o)-g*g*.73,l.z+Q(_)*m,h,g,tt(f),.63,Q(f),.41+g]},c)}}}function pd(n,t,e,i,r,s){for(let o=0;o<s;o++){let a=mt(0,ue),l=mt(.2,.86)*i;const c=n+l*tt(a),u=t+mt(.11,.75)*i,f=e+l*Q(a);for(let d=0;d<3;d++){let h=mt(0,ue),g=mt(.012,.043);Bt("blade",1,1,(_,m)=>[c+g*Q(h)*(_-.5)*(.54+m),u+g*(m-.5),f+g*tt(h)*(_-.5),_,m,tt(a),.77,Q(a),m+.4],oa(r,mt(1,2)))}}}function Tc(n,t,e,i){Ht("clay",n,t,e,i*.61,i*1.24,i,10),Ht("clay",n,t+i*1.16,e,i*1.08,i*.174,i*1.05,10),Ht("shade",n,t+i*1.323,e,i*.96,.01,i*.96,10),dr(n,t+i*1.55,e,i*1.51,i*1.56,9154351,15),pd(n,t+i*1.74,e,i*1.24,16336947,22)}function nv(n,t,e,i){dr(n,.22+e*.4,t,e*1.28,e,7575329,11),i&&pd(n,e*.55+.172,t,e,i,22)}function iv(){tv();for(const[n,t]of Jo)bs(n,t,11.27,2.85,8890181);for(const[n,t,e]of cf)ev(n,t,e);for(const n of[-1,1]){for(const t of[je.inner+.38,je.outer-.37])for(let e=0;e<21;e++){const i=je.south-.42-e*.49,r=n*(t+mt(-.07,.07));nv(r,i,mt(.41,.69),[13575219,16767651,11933218,15958377,15476791][e%5])}for(let t=0;t<1400;t++){const e=mt(je.north+.1,je.south-.1),i=Zl(e)+.09,r=n*mt(je.inner+i,je.outer-i),s=mt(.041,.136),o=mt(0,ue);let a=oa(8361506,mt(.4,1.18));for(let l=0;l<4;l++){let c=o+l*1.66;Bt("blade",1,1,(u,f)=>{let d=(u-.5)*(.034-.032*f);return[r+d*Q(c)+tt(c)*f*.087,.088+s*f,e-d*tt(c)+Q(c)*f*.084,u,f,tt(c),1,Q(c),.18+f]},a)}}}for(const{x:n,z:t,angle:e,bays:i}of ns)ht(n,Hn,t,e,()=>{for(const[r,{small:s,center:o,span:a}]of i.entries()){if(s||r%3!==0||r===0)continue;const l=o+a/2-.73;Tc(l,0,-.29,.26);for(let c=0;c<6;c++)dr(l+.09+mt(-.23,.22),.22-c*.194,.56,.323,.46,7639851,5)}})}function Vl(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const r=new ta(i);return r.colorSpace=Ke,r.anisotropy=4,r}function rv(){const n=Vl(1024,512,e=>{for(let i=0;i<8;i++){const r=i*128,s=e.createRadialGradient(r+64,251,4,r+64,251,277);s.addColorStop(0,"#fffde6"),s.addColorStop(.46,"#f7c980"),s.addColorStop(.85,"#ae6334"),s.addColorStop(1,"#793d1b"),e.fillStyle=s,e.fillRect(r,0,128,512),e.strokeStyle=e.fillStyle="#1d120b",e.lineWidth=8,e.strokeRect(r+4,4,120,504);for(let o of[1,-1]){e.save(),e.translate(r+64,o===1?0:512),e.scale(1,o),e.beginPath(),e.moveTo(-62,140),e.bezierCurveTo(-60,65,-31,96,0,47),e.bezierCurveTo(31,96,60,65,62,140),e.stroke();for(let a of[-34,34])e.beginPath(),e.arc(a,42,18,0,ue),e.stroke();e.restore()}}});Object.assign(En.lit,{map:n,emissiveMap:n});const t=Vl(256,256,e=>{e.fillStyle="#ffcd95",e.fillRect(0,0,256,256),e.strokeStyle="#26140e",e.lineWidth=9,e.translate(128,128);for(let i=0;i<4;i++)e.strokeRect(-128,-128,256,256),e.strokeRect(-79,-79,158,158),e.strokeRect(-34,-34,68,68),e.rotate(vt/4)});t.wrapS=t.wrapT=jr,En.glass.emissiveMap=t,En.iron.map=En.rock.map,En.iron.color.set(5653814)}function sv(){const n="#251c29",t="#f1c98e",e="#a31c1c",i="#245e61",r=Vl(512,768,s=>{s.fillStyle=n,s.fillRect(0,0,512,768);const o=(a,l,c,u,f)=>{s.fillStyle=u,s.beginPath();for(let d=0;d<16;d++){const h=d%2?c*.57:c;s.lineTo(a+h*tt(d*vt/8),l+h*Q(d*vt/8))}s.fill(),s.fillStyle=f,s.fillRect(a-c*.17,l-c*.17,c*.34,c*.34)};for(let[a,l,c]of[[6,t,7],[22,e,19],[39,t,3],[75,t,4],[92,e,24],[105,t,4]])s.strokeStyle=l,s.lineWidth=c,s.strokeRect(a,a,512-2*a,768-2*a);for(let a=0;a<17;a++)for(let l of[57,455])o(l,64+a*40,19,t,e);for(let a=0;a<9;a++)for(let l of[57,711])o(96+a*40,l,19,t,e);s.fillStyle=e,s.fillRect(108,108,296,552);for(let a of[247,521]){for(let[l,c]of[[135,t],[125,n],[104,i],[98,n],[70,e]]){s.beginPath(),s.fillStyle=c;for(let u=0;u<8;u++)s.lineTo(256+l*tt(u*vt/4),a+l*Q(u*vt/4));s.fill()}o(256,a,67,t,n);for(let l=0;l<8;l++)o(256+90*tt(l*vt/4),a+90*Q(l*vt/4),15,t,i)}for(let a of[143,369])for(let l of[145,384,623])o(a,l,33,t,n);for(let a=0;a<768;a+=2)s.fillStyle="rgba(10,0,0,"+mt(.03,.35)+")",s.fillRect(0,a,512,1)});Sn("kilim",1,{map:r,side:on})}function md(n,t,e){Bt("kilim",34,20,(i,r)=>{const s=i*ue;return[(i-.5)*n,1.1-t*(1-r)+.023*tt(s*2.4)*(1-r),.144+.016*tt(s*3)+.023*Q(s*5)*(1.4-r),i,r,.31*tt(s*5)-.23*Q(s*3),0,1]},e),Bt("kilim",22,6,(i,r)=>[(i-.5)*n,1.09+.041*tt(r*vt),.144+.016*tt(i*ue*3)+.009*Q(i*ue*5)-r*.28,i,1-r*.11,0,1,0],e);for(let i=0;i<57;i++){let r=i/56,s=r*ue;const o=mt(.055,.105);Bt("blade",1,1,(a,l)=>[(r-.5)*n+.012*a,1.11-t+.023*tt(s*2.4)-o*l,.144+.016*tt(s*3)+.0322*Q(s*5),r,l,0,0,1],"#e2bf86")}}function Wu(n,t,e,i){let r=[[0,.196],[.06,.22],[.34,.31],[.49,.321],[.68,.28],[.82,.148],[.91,.126],[.928,.164],[1,.162]];for(let s=1;s<r.length;s++){const[o,a]=r[s-1],[l,c]=r[s];Ht("clay",n,t+o*i,e,a*i,i*(l-o),c*i,16,s===7?1.5:.82,!1)}Ht("shade",n,t+i,e,.133*i,.005,.135*i,16);for(let s of[.55,.583,.616])Ht("gold",n,t+i*s,e,i*(.323-(s-.49)*.18),.014*i,i*(.323-(s-.49)*.18),16,1,!1)}function ov(){rv(),sv();for(let[n,t,e,i,r]of[[0,5,1.86,1.91,1.24],[1,6,1.69,1.71,1.32],[1,1,1.52,1.99,.73],[2,3,2.14,1.82,.93],[3,3,1.71,1.85,1.32]]){const{x:s,z:o,angle:a,bays:l}=ns[n];ht(s,Hn,o,a,()=>ht(l[t].center,0,0,0,()=>md(e,i,r)))}for(let[n,t]of[[4,-21.2],[-8,-21.12],[7.96,21.2],[-8.9,21.1]])Wu(n+1.13,ve,t,1.05),Wu(n+.67,ve,t-.14,.69)}const pn=[-1,1];function av(){ht(0,ve,ce.z,0,()=>{const t=ce.width/2,e=ce.x-t,i=ce.x+t;for(const[r,s,o]of[[-2.2,e,0],[i,2.2,0],[e,i,2.24]])w("door",(r+s)/2,(3.93+o)/2,0,s-r,3.93-o,.215,1.16,.42);ht(ce.x,0,0,0,()=>Cn(t,1.91,.335,2.25,.217,"door",1,.091,"iron"));for(const r of pn){for(let s=-8;s<=8;s++){const o=s*.256,a=o>e&&o<i?2.31:0;w("wood",o,(3.93+a)/2,r*.109,.012,3.93-a,.016,.47)}for(const s of[.32,1.47,2.57,3.55])for(const o of pn){const a=o===-1&&s<2.38?.7:2.14;w("iron",o*(2.17-a/2),s,r*.133,a,.098,.057,2.64);for(let l=0;l<a/.232;l++){const c=o*(2.066-.232*l);w("iron",c,s,r*.172,.059,.056,.052,5.6)}}w("iron",0,3.93/2,r*.134,.085,3.93,.065,2.32);for(const s of[e-.046,i+.046])w("iron",s,1.004,r*.115,.087,2.008,.068,2.5);for(const s of[-.23,.23])w("iron",s,2.39,r*.167,.198,.23,.055,2.8);for(let s=-7;s<=7;s++){const o=s*.277,a=2.69+2.15*ad(1-(o/2.21)**2);a<3.94||w("iron",o,(3.94+a)/2,r*.01,.027,a-3.94,.037,2.4)}}w("wood",0,3.96,0,4.33,.16,.31,1.12),w("door",e-.064,1.008,-t,.13,2.016,2*t,.96,.29);for(const r of[.26,1.52,1.9])w("iron",e-.055,r,-t,.183,.071,2*t,2.12)})}function lv(n,t,e,i,r,s,o){for(let a=0;a<4;a++){const l=a%2===0,c=l?i:r,u=l?r:i,f=l?i-2*o:0,d=l?r/2:o;ht(n,t,e,a*vt/2,()=>{for(const h of pn)Bt(h===1?"roof":"wood",6,2,(g,_)=>{const m=h*(c+(f-c)*_)*(g-.5),p=Math.hypot(d,s);return[m,s*_,u/2-d*_,m,p*_,0,h*d/p,h*s/p]},h===1?1.02:.64);w("wood",0,-.046,u/2-.042,c,.139,.136,.65)})}i>2*o&&w("roof",n,t+s,e,i-2*o+.22,.16,.24,1.25)}function Ts(n,t,e,i,r,s=!1){w("wood",n,t,e,i+.18,r+.19,.1,.56),Hi(s?"glass":"shade",n,t,e+.061,i,r,s?.55:.8);for(let o=-2;o<=2;o++)w("iron",n+i*o*.174,t,e+.094,.032,r,.033,2.35);for(const o of pn)w("wood",n,t+o*r*.48,e+.088,i+.09,.067,.09,.94);w("rock",n,t-r/2-.09,e+.09,i+.35,.14,.28,.98)}function cv(){for(const n of pn){w("rubble",n*3.88,3.8,29.86,3.36,6.91,.268,1.42,.63),w("blocks",n*2.35,1.698,30.046,.34,2.687,.257,1.11,.5);for(const t of[.51,2.98,3.116])w("rock",n*2.35,t,30.095,.47,.15,.37,1.16);w("rubble",n*5.28,3.76,25.98,.53,7,7.75,1.29,.82),ht(n*5.56,0,29.9,n*vt/4,()=>{w("rubble",n*19.05,3.13,-.25,38.15,8.24,.56,1.27,1.02),w("brick",n*18.98,3.635,.048,38.16,.114,.166,1.12),w("wood",n*19.08,7.23,.24,38.73,.27,1.27,.63);for(let t=0;t<9;t++){const e=n*(2.51+t*3.73);Ts(e,1.88,.038,.68,1.24),Ts(e,5.29,.038,.64,1.65,t===2)}}),Bt("roof",20,5,(t,e)=>{const i=(n>0?t:1-t)*27.86;return[n*(i+5.92*(1-e)),7.33+4.81*e,30.74-9.37*e-i,i,10.81*e,n*.318,.893,.318]},1.13),ht(n*2.91,3.92,30.41,0,()=>mn(0,0,0,1.17,2.35,!0))}Bt("roof",14,6,(n,t)=>{const e=(n-.5)*11.84*(1-t);return[e,7.33+4.81*t,30.74-9.37*t,e,10.53*t,0,.89,.457]},1.22),w("rubble",0,6.235,29.86,4.41,2.06,.268,1.42,.5),ht(0,ve,29.968,0,()=>Cn(2.19,2.7,2.145,5.19,.1,"rubble",1.42,0));for(let n=0;n<35;n++){const t=i=>vt*((n+.02+.96*i)/35-.5),e=(i,r,s,o)=>Bt("rock",2,1,(a,l)=>{const c=t(a),u=i+l*r;return[u*tt(c),3.067+(u-.046)*Q(c),s,.21*a,l*r,0,0,1]},o);e(2.14,.235,30.092,mt(.86,1.31)),e(2.37,.095,30.138,1.4),Bt("blocks",2,1,(i,r)=>{const s=t(i),o=2.14-(1-r)*(1-Math.abs(2*i-1))*.133;return[o*tt(s),3.067+(o-.046)*Q(s),30.088,i*.25,r*.16,0,0,1]},.91)}Ts(-3.72,2.04,30,.77,.95);for(const n of pn)for(let t=0;t<6;t++)w("brick",-3.72+n*(t+.5)*.095,2.84-.054*t,30.1,.102,.18,.25,.97);for(const n of pn)ht(n*.241,2.927,29.975,0,()=>{w("iron",0,.034,-.048,.155,.188,.061,2.97),Bt("iron",14,5,(t,e)=>{const i=t*ue,r=e*ue,s=.117+.019*Q(r);return[s*Q(i),s*tt(i)-.084,.019*tt(r),.73*t,.122*e,Q(i)*Q(r),tt(i)*Q(r),tt(r)]},3.18)});w("wood",0,7.16,30.19,11.94,.36,1.16,.55),w("wood",0,7.297,30.747,11.97,.11,.17,.83);for(let n=-9;n<=9;n++)w("wood",n*.594,7.006,30.09,.133,.18,1.16,.87)}function uv(){const{top:n,half:t,tread:e,rise:i,count:r}=Qe;ti("flag",0,ve,31.073,11.28,2.06,1.08,.34);for(let s=0;s<r;s++){const o=ve-s*i,a=n+(s+.5)*e;w("blocks",0,o-.111,a,t*2,.222,e+.003,1.12,.54),w("rock",0,o-.035,a+e/2,.001+t*2,.071,.068,1.28)}for(const s of pn){if(w("rubble",s*6.53,-.365,32.22,7.77,1.63,5.96,1.31,.77),w("blocks",s*6.53,.46,32.54,7.77,.2,5.43,1.11,.6),s<0)for(let o=0;o<11;o++){const a=s*mt(3.25,8.85);dr(a,.91,mt(32.74,34.42),mt(.56,.96),mt(.5,.93),10137417,11)}s<0&&ht(-9.31,.5,31.56,0,()=>bs(0,0,5.74,2.35,10005828)),Tc(s*4.18,ve,30.75,.44)}}function fv(){ht(Ze.x,Pi,Ze.z,-vt/2,()=>{const n=Ze.d/2,t=Ze.w/2;for(const e of pn)w("rubble",e*(n-.106),.295,0,.212,.59,t*2,1.28,.42),w("rock",e*(n-.11),.59,0,.24,.105,t*2+.07,1.3);w("blocks",0,.105,0,2*n,.21,2*t,1.19),w("shade",0,.207,0,1.42,.06,2*t-.11,.8),w("blocks",0,.267,t,.04+2*n,.54,.24,1.24);for(const e of pn)Bt(e===1?"blocks":"brick",20,8,(i,r)=>{const s=vt*(.5-i)*e,o=e===1?n:n-.165;return[o*tt(s),.59+o*Q(s),2*t*(r-.5),2.85*i,2*t*r,tt(s)*e,Q(s)*e,0]},e===1?1.1:.57);for(const e of pn)Bt("rock",22,1,(i,r)=>{const s=vt*(i-.5)*e,o=n-.165+.198*r;return[o*tt(s),.59+o*Q(s),t*e,2.8*i,.19*r,0,0,e]},1.61);w("rubble",0,.27,-t-.8,.43,.54,1.63,1.16)})}function xo(n,t,e){const i=t>5.3,r=["wall","rubble","blocks"][e%3],s=mt(.88,1.47);w(r,0,(t-.8)/2,-2.71,n,t+.8,5.45,s,.89),w("rock",0,.08,.045,n,.32,.13,.67,.77);const o=e%2?-n*.233:n*.218;w("wood",o,1.16,.044,1.52,2.41,.134,.58);for(const l of pn){w("door",o+.31*l,1.1,.127,.59,2.19,.097,1.26,.58);for(const c of[.35,1.79])w("iron",o+.31*l,c,.197,.58,.074,.05,2.14);w("gold",o+.114*l,1.04,.224,.082,.122,.06)}if(w("blocks",o,0,.21,1.86,.245,.5,1.04),Ts(-o,1.63,.03,1.13,1.56,e%3!==1),i){w("wood",0,3.13,.1,n+.05,.177,.45,.9);const l=e%3===0,c=l?.68:.11;l&&w("door",0,4.46,.284,n-.46,2.59,.64,.91,.76);for(const u of[-1,0,1])Ts(u*n*.278,4.46,c,.934,1.46,(e+u)%2===0);if(e%2===0){w("wood",0,3.21,.692,n-.4,.177,1.16,.95),w("wood",0,4.19,1.21,n-.42,.085,.11,.92);for(let u=-9;u<=9;u++){const f=u*(n-.55)/18;w("door",f,3.71,1.21,.055,.97,.067,1.19),u%9===0&&w("wood",f,4.58,1.21,.124,2.68,.138,1.01)}ht(.38,3.14,1.21,0,()=>md(1.47,1.8,.94))}}w("wood",0,t-.03,.23,n+.08,.19,1.04,.6);for(let l=-5;l<=5;l++)w("wood",l*n/11,t-.16,.245,.088,.11,1.16,.95);lv(0,t+.12,-2.16,n+.12,6.38,1.51,1.94),e%2===1&&mn(o<0?-.12:.17,2.33,.415,.876,1.95,!0);const a=o<0?-1:1;Tc(a*(n/2-.49),0,.39,.24),e%3===0&&dr(a*(n/2-.23),t-1.3,.23,1.02,1.93,8231737,13)}function dv(){Bt("pave",18,84,(n,t)=>{const e=(n-.5)*7.6,i=72-24*t;return[e,nr(i),i,e,-i,0,1,Nn.grade,.55+1.1*Math.sin(vt*n)]},1.09);for(const n of pn){for(let t=0;t<4;t++){const e=51+t*6,i=n*(Nn.half+(t%2===1?.19:.03));ht(i,nr(e),e,-n*vt/2,()=>xo(6.02,[6,4.31,5.75,3.87][(t+(n>0?1:0))%4],t+(n>0?5:0)))}w("rubble",n*10.91,1.32,32.28,1.07,5.13,7.04,1.05,.79),w("rock",n*10.91,3.89,32.28,1.29,.17,7.06,.88);for(let t=0;t<2;t++)ht(n*10.62,Pi,38.65+t*6.24,-n*vt/2,()=>xo(6.31,6.17-t*.71,t+(n>0?8:1)));ht(n*6.35,Pi,43.58,-n*vt/2,()=>xo(8.92,n>0?4.46:5.1,n>0?6:7)),w("rubble",n*6.35,1.22,43.6,.17,4.4,8.91,1.34,.77);for(const t of[0,1.24,2.55])w("brick",n*6.23,t,43.58,.18,.129,8.93,.8);ht(n*4.88,Pi,48.16,vt,()=>xo(3.23,n>0?4.8:5.99,n>0?7:6)),ht(n*9.48,Pi,46.98,0,()=>bs(0,0,7.89,2.67,11112505));for(let t=0;t<5;t++)ht(n*(10+t*2.48),Pi-1.15,44+t*4.87,0,()=>bs(0,0,mt(9,14),3.15,9149763))}w("rubble",0,nr(70.4)+.31,70.48,8.1,.83,.46,1.28,.68),w("rock",0,nr(70.4)+.78,70.48,8.14,.157,.55);for(const n of pn)ht(n*2.64,nr(70.48)-.15,71,0,()=>bs(0,0,6,1.93,12883766))}function hv(){ti("pave",0,Pi,38.5,22,19,1.15,.414),cv(),uv(),fv(),dv()}class aa extends ln{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new yn;const i=this,r=e.color!==void 0?new xt(e.color):new xt(8355711),s=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||aa.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,u=new Ai,f=new F,d=new F,h=new F,g=new me,_=new F(0,0,-1),m=new Te,p=new F,E=new F,T=new Te,y=new me,R=this.camera,C=new gi(s,o,{samples:c,type:hr}),L=new un({name:l.name!==void 0?l.name:"unspecified",uniforms:Nf.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});L.uniforms.tDiffuse.value=C.texture,L.uniforms.color.value=r,L.uniforms.textureMatrix.value=y,this.material=L,this.onBeforeRender=function(I,S,M){if(d.setFromMatrixPosition(i.matrixWorld),h.setFromMatrixPosition(M.matrixWorld),g.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),p.subVectors(d,h),p.dot(f)>0===!0&&this.forceUpdate===!1)return;p.reflect(f).negate(),p.add(d),g.extractRotation(M.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(h),E.subVectors(d,_),E.reflect(f).negate(),E.add(d),R.position.copy(p),R.up.set(0,1,0),R.up.applyMatrix4(g),R.up.reflect(f),R.lookAt(E),R.far=M.far,R.updateMatrixWorld(),R.projectionMatrix.copy(M.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(R.projectionMatrix),y.multiply(R.matrixWorldInverse),y.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(f,d),u.applyMatrix4(R.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const O=R.projectionMatrix;T.x=(Math.sign(m.x)+O.elements[8])/O.elements[0],T.y=(Math.sign(m.y)+O.elements[9])/O.elements[5],T.z=-1,T.w=(1+O.elements[10])/O.elements[14],m.multiplyScalar(2/m.dot(T)),O.elements[2]=m.x,O.elements[6]=m.y,O.elements[10]=m.z+1-a,O.elements[14]=m.w,i.visible=!1;const k=I.getRenderTarget(),W=I.xr.enabled,q=I.shadowMap.autoUpdate;I.xr.enabled=!1,I.shadowMap.autoUpdate=!1,I.setRenderTarget(C),I.state.buffers.depth.setMask(!0),I.autoClear===!1&&I.clear(),I.render(S,R),I.xr.enabled=W,I.shadowMap.autoUpdate=q,I.setRenderTarget(k);const G=M.viewport;G!==void 0&&I.state.viewport(G),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return C},this.dispose=function(){C.dispose(),i.material.dispose()}}}aa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const Go=[-1,1],us={value:1},Gl={value:0};function pv(n){const t=n?384:512,e=new aa(new Vi(2*ae.rx-.5,2*ae.rz-.5),{textureWidth:t,textureHeight:t*.75,clipBias:.001,multisample:0});e.camera.layers.enable(1),e.camera.layers.enable(4),e.camera.layers.enable(5),e.camera.layers.enable(6);const i=e.material;Object.assign(i.uniforms,{clock:ra,daylight:us,noiseTexture:{value:En.pave.normalMap}}),i.vertexShader=`varying vec3 pos;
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
    }`,e.rotation.x=-vt/2,e.position.set(0,.064,ae.z),Fn.add(e);const r=e.onBeforeRender,s=new me,o=new F,a=new ss,l=new me,c=new as,u=new xi(new F(-6.5,0,ae.z-ae.rz),new F(ae.rx,.11,ae.z+ae.rz));let f=-1,d=-1;return e.onBeforeRender=function(h,g,_){_.position.y<=this.position.y||_.position.z<-22||tn(_.position.x,_.position.z)[1]>22||(c.setFromProjectionMatrix(l.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse)),c.intersectsBox(u)&&(d===Vo&&s.equals(_.projectionMatrix)&&$t(f-Gl.value)<.12&&o.distanceToSquared(_.position)<.36&&a.angleTo(_.quaternion)<.18||(s.copy(_.projectionMatrix),o.copy(_.position),a.copy(_.quaternion),f=Gl.value,d=Vo,r.call(this,h,g,_))))},e}function mv(){const n=document.createElement("canvas");n.width=n.height=256;const t=n.getContext("2d");t.fillStyle="#d6c9ae",t.fillRect(0,0,256,256),t.globalCompositeOperation="destination-out";for(let i=0;i<8;i++)t.save(),t.translate(128,128),t.rotate(i*vt/4),t.beginPath(),t.moveTo(-1,29),t.lineTo(-23,67),t.lineTo(0,104),t.lineTo(23,67),t.fill(),t.restore();for(let i of[0,256])for(let r of[0,256])t.beginPath(),t.arc(i,r,49,0,ue),t.fill();t.beginPath(),t.arc(128,128,13,0,ue),t.fill();const e=new ta(n);e.colorSpace=Ke,e.wrapS=e.wrapT=jr,Sn("carving",1,{map:e,alphaTest:.45,side:on})}function gv(n){for(let e=0;e<=3;e++){const i=n*(e/3-.5);w("rock",i,.81,0,.144,.75,.154),w("stone",i,1.18,0,.163,.064,.18),Ht("stone",i,1.21,0,.082,.1,.044,8)}for(const e of[.538,1.111])w("rock",0,e,0,n,.11,.155);for(const e of Go)Bt("carving",1,1,(i,r)=>[(i-.5)*n,.583+r*.478,e*.04,i*6,r,0,0,1])}function _v(){const{rx:n,rz:t,deckX:e,deckZ:i,bridge:r,rise:s,run:o}=ae;ti("flag",0,-.78,0,2*n,2*t,.69,.42,.01),w("blocks",0,-.26,0,2*e-.66,1.07,2*i-.66,.46),w("rock",0,s-.115,0,2*e,.21,2*i),ti("flag",0,s,0,2*e,2*i,1.21,.38,.016);for(let a=0;a<4;a++){const l=a%2?e:i,c=a%2?i:e,u=a%2?n:t,f=a%2?t:n;ht(0,0,0,a*vt/2,()=>{for(let m=0;m<4;m++){const p=m*.31,E=.145-m*.235;w("blocks",.155,(E-.8)/2,u-p-.155,2*(f-p)-.31,E+.8,.31,1.01-m*.091),w("rock",.155,E-.017,u-p-.155,2*(f-p)-.31,.054,.31,1.15-m*.112)}const d=r+.12;for(const m of Go){const p=f+(m>0?.49:0)-d,E=m*(d+p/2);ti("grass",E,.024,u+.196,p,.39,.39,.24),w("stone",E,.046,u+.438,p,.098,.11,1.04)}const h=c-.54;w("iron",h,.162,l-.26,.28,.121,.18),w("lit",h,.15,l-.164,.235,.071,.015),vi.push([...Yn(h,.22,l+.12),.86]);const g=c-r-.22;for(const m of Go)ht(m*(r+.12+g/2),0,l-.12,0,()=>gv(g));const _=u-l+.04;w("rock",0,s-.111,l+_*.5,2*r,.2,_,.98,.47),ti("flag",0,s,l+_*.5,2*r,_,1.19,.37,.012);for(let m=0;m<2;m++){const p=s*(2-m)/3;w("stone",0,p/2,u+.04+(m+.5)*o/3,2*r+.15,p,o/3+.004,1.19)}})}}function vv(n){const{inner:t,outer:e,north:i,south:r,bevel:s}=je;for(const[a,l]of[[i,i+s],[i+s,r]])Bt("grass",12,Math.ceil((l-a)*2),(c,u)=>{const f=l-(l-a)*u,d=Zl(f),h=(c-.5)*(e-t-2*d)+n*(e+t)/2;return[h,.091,f,h,-f,0,1,0]},.94);const o=[[t,r],[e,r],[e,i+s],[e-s,i],[t+s,i],[t,i+s]];for(const[a,[l,c]]of o.entries()){const[u,f]=o[(a+1)%o.length],d=Math.hypot(u-l,f-c);ht(n*(u+l)/2,0,(f+c)/2,Math.atan2(c-f,n*(u-l)),()=>{w("stone",0,.058,0,d+.035,.143,.135,.88);for(const g of[.154,.22])w("wood",0,g,0,d,.032,.027,.8);const h=Math.ceil(d/.85);for(let g=0;g<h;g++)Ht("wood",d*(g/h-.5),.09,0,.026,.19,.018,5)})}}function xv(n){mv();const{rx:t,rz:e,z:i}=ae;for(const s of Go){ti("pave",s*(re+t)/2,0,0,re-t+.024,Ce*2+.04,1.14,.19,.041);const o=i+s*e;ti("pave",0,0,(s*Ce+o)/2,2*t,Ce-s*o+.042,1.14,.19,.041),vv(s);for(const[c,u]of uf)Y1(s*c,0,u);w("blocks",0,.079,s*(Ce-.52),re*2,.165,.29);const a=s<0?Zt.north:Ce-.665,l=-Ce+.665;w("blocks",s*(re-.52),.079,(a+l)/2,.29,.165,a-l)}for(const[s,o]of Jo)Ht("blocks",s,0,o,.674,.13,.681,12),Ht("grass",s,.13,o,.556,.01,.561,12,.61);ht(0,0,i,0,_v);let r;return s=>{s&&!r&&(r=pv(n)),r&&(r.visible=s)}}function Mv(){const n=[];for(let i=0;i<630;i++)n.push(mt(-13,13),mt(.25,7.7),mt(-17,17));for(let i=0;i<54;i++)n.push(mt(-1.3,1.3),mt(-3.64,-1.18),mt(-46,-31));for(let i=0;i<121;i++)n.push(mt(1.9,26),mt(-3.64,-1.18),mt(-46,-40.3));const t=new Rn;t.setAttribute("position",new hn(n,3));const e=new bp(t,new un({transparent:!0,depthWrite:!1,blending:Fo,uniforms:{clock:ra,daylight:us},vertexShader:`
      uniform float clock,daylight;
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
        if(v.y<0.)lum*=.43;
      }`,fragmentShader:`
      varying float lum;
      void main(){
        gl_FragColor=vec4(1.,.71,.32,lum*(1.-smoothstep(.05,.5,length(gl_PointCoord-.5))));
      }`}));e.layers.enable(1),Fn.add(e)}function Sv(n){const t=Array.from({length:8192},()=>mt(-.5,.5)),e=i=>{const r=Math.floor(i),s=i-r;return t[r&8191]+(t[r+1&8191]-t[r&8191])*s};for(let i=0;i<2;i++){const s=new Vi(1,1,1400,1),o=s.attributes.position,a=[];for(let c=0;c<=1400;c++){const u=c/1400*ue,f=i?122:160,d=u*18+i*400;let h=.365+Q(u*6+.7)*.048+e(d*.25)*.17+e(d)*.074+e(d*3)*.021+e(d*17)*.006;h+=.109*Math.exp(-((u-.8)**2)*11)-i*.096,o.setXYZ(c,f*tt(u),f*h,-f*Q(u)),o.setXYZ(c+1400+1,f*tt(u),-30,-f*Q(u)),a.push(1+e(d*.55)*.03)}s.setAttribute("tone",new hn(a.concat(a),1));const l=new un({uniforms:{daylight:us,sunset:n,layer:{value:i}},side:on,transparent:!0,forceSinglePass:!0,depthWrite:!1,vertexShader:`
        attribute float tone;
        varying float lum;
        void main(){
          lum=tone;
          gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying float lum;
        uniform float daylight,sunset,layer;
        void main(){
          vec3 col=mix(vec3(.246,.39,.54),vec3(.57,.364,.24),sunset);
          col=mix(vec3(.004,.013,.033),col,daylight);
          gl_FragColor=vec4(col*(.74-layer*.32)*lum,.55+layer*.14);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});Fn.add(new ln(s,l))}}const Wo={value:new F},Xo={value:0},Fr=new Lp,Be=new Np,gd={value:1},Mo=(n,t,e)=>Gn.smoothstep(e,n,t);let Wa=-1;function ws(n,t,e,i=!1){if(i!==ws.outside){ws.outside=i;const[f,d]=i?dn(0,48):[0,0];Be.target.position.set(f,0,d),Be.target.updateMatrixWorld(),t.shadowMap.needsUpdate=!0}const r=n-12,s=r*vt/13,o=Q(s)*1.08,a=s*.49,l=Mo(-.21,.19,o),c=(1-Mo(.16,.83,o))*Mo(-.23,.04,o);Gl.value=n,us.value=l,Xo.value=c,Wo.value.set(tt(a)*Q(o),tt(o),-Q(a)*Q(o)),Be.position.copy(Wo.value).multiplyScalar(64),o<0&&Be.position.set(29,34,-25),Be.color.set(16774629).lerp(new xt(16746276),c).lerp(new xt(8559871),1-l),Be.intensity=7.9*Mo(0,.41,o)+.31*(1-l),Fr.color.set(14084095).lerp(new xt(16767686),c*.41).lerp(new xt(7114991),1-l),Fr.groundColor.set(15121306).lerp(new xt(4806263),1-l),Fr.intensity=.35+l*1.55-c*.15,Fn.fog.color.set(16760201).lerp(new xt(13756415),1-c).lerp(new xt(1516615),1-l),Fn.fog.density=.00465+c*.0035,Nr.value=.035+(1-l)*1.9+c*.65,En.lit.emissiveIntensity=1.66*Nr.value+.18,En.glass.emissiveIntensity=Nr.value*.335,S1(Be,Fr),Be.position.add(Be.target.position),gd.value=.12+Nr.value*.17;const u=o<0?-2:n;u!==Wa&&$t(u-Wa)>=e&&(t.shadowMap.needsUpdate=!0,Wa=u)}async function yv(n,t){const[e,i]=await Promise.all(["kloppenheim_06","evening_road_01"].map(o=>Hl(o+".webp"))),r=new un({side:cn,depthWrite:!1,uniforms:{direction:Wo,daylight:us,sunset:Xo,photo:{value:e},blue:{value:i}},vertexShader:`
      varying vec3 dir;
      void main(){
        dir=position;
        gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
      }`,fragmentShader:`
      varying vec3 dir;
      uniform vec3 direction;
      uniform float daylight,sunset;
      uniform sampler2D photo,blue;
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
      void main(){
        vec3 d=normalize(dir);
        vec2 uv=vec2(atan(d.x,-d.z)*.15915+.685,clamp(asin(d.y)*.61733+.03,.03,.998));
        vec3 sky=texture2D(photo,uv).rgb;
        sky=mix(texture2D(blue,uv).rgb,sky,smoothstep(.0,.51,sunset));
        float f=clamp(1.-d.y*1.64,0.,1.);
        float sunD=length(direction-d);
        vec3 gold=vec3(1.,.355,.062);
        sky*=mix(vec3(.39,.73,1.19),vec3(1.6,.74,.34),sunset*f);
        sky+=gold*sunset*(.45*f+.042/(.064+sunD*sunD*3.));
        sky+=mix(vec3(1.,.66,.35),gold,sunset)*(.012/(.00012+sunD*sunD));
        sky+=vec3(5.,3.,1.)*(1.-smoothstep(.013,.021,sunD));
        vec3 night=vec3(.003,.01,.034)+vec3(.022,.038,.08)*f+sky*.017;
        float md=length(d-normalize(vec3(.99,.74,-.62)));
        night+=vec3(.67,.81,1.)*(.0011/(.0022+md*md)+3.9*(1.-smoothstep(.022,.023,md)));
        vec2 cell=uv*vec2(1600.,540.);
        night+=step(.991,hash(floor(cell)))*(1.-smoothstep(.05,.39,length(fract(cell)-.5)))*.86;
        gl_FragColor=vec4(mix(night,sky,daylight),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),s=new ln(new cc(250,42,30),r);s.frustumCulled=!1,s.renderOrder=5,Be.layers.enable(1),Fr.layers.enable(1),Fn.add(s,Be,Fr),Sv(Xo),Fn.fog=new ac(16777215,.005),Be.castShadow=!0,Be.shadow.mapSize.setScalar(t?1536:2048),Object.assign(Be.shadow.camera,{left:-29,right:29,top:29,bottom:-29,near:10,far:120}),Be.shadow.camera.updateProjectionMatrix(),Be.shadow.bias=-2e-4,Be.shadow.normalBias=.031,Be.shadow.radius=2,n.shadowMap.enabled=!0,n.shadowMap.type=df,n.shadowMap.autoUpdate=!1}function Ev(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[s,o]of[[0,1],[.125,.68],[.25,.34],[.52,.102],[1,0]])e.addColorStop(s,"rgba(255,145,43,"+o+")");t.fillStyle=e,t.fillRect(0,0,128,128);const i=new un({transparent:!0,depthWrite:!1,blending:Fo,uniforms:{sprite:{value:new ta(n)},opacity:gd},vertexShader:`
      attribute vec4 centerSize;
      varying vec2 st;
      void main() {
        st=uv;
        vec4 center=modelViewMatrix*vec4(centerSize.xyz,1.);
        center.xy+=position.xy*centerSize.w;
        gl_Position=projectionMatrix*center;
      }`,fragmentShader:`
      uniform sampler2D sprite;
      uniform float opacity;
      varying vec2 st;
      void main(){
        vec4 c=texture2D(sprite,st);
        gl_FragColor=vec4(c.rgb,c.a*opacity);
      }`}),r=new Vi(1,1);for(let s of[0,1,3]){const o=vi.filter(([u,,f,,d=!0])=>d&&(tn(u,f)[1]>30?3:+(f<-21))===s),a=o.flatMap(([u,f,d,h])=>[u,f,d,1.37+h*.4]),l=new Fp;l.setIndex(r.index),l.setAttribute("position",r.attributes.position),l.setAttribute("uv",r.attributes.uv),l.setAttribute("centerSize",new xp(new Float32Array(a),4)),l.instanceCount=o.length;const c=new ln(l,i);c.layers.set(s),c.frustumCulled=!1,Fn.add(c)}}function bv(n,t,e){const i=new gi(1,1,{type:n.extensions.has("EXT_color_buffer_float")?hr:$n,depthTexture:new lc(1,1)}),r=new F,s=new ee,o=new ee,a=new Bf,l=new fc(-1,1,1,-1,0,1),c=new un({uniforms:{solar:{value:r},sunset:Xo,effects:{value:1},depth:{value:null},screen:{value:null},pixel:{value:s},lens:{value:o}},vertexShader:`
      varying vec2 st;
      void main(){
        st=uv;
        gl_Position=vec4(position.xy,0.,1.);
      }`,fragmentShader:`
      varying vec2 st;
      uniform sampler2D depth,screen;
      uniform vec2 pixel,lens;
      uniform int effects;
      uniform vec3 solar;
      uniform float sunset;
      float noise(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
      vec3 pos(vec2 uv){
        float z=.05/(1.-.99984375*texture2D(depth,uv).x);
        return vec3((2.*uv-1.)*lens,-1.)*z;
      }
      vec3 edge(vec3 p,vec2 delta){
        vec3 a=pos(st+delta)-p,b=p-pos(st-delta);
        return abs(a.z)<abs(b.z)?a:b;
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
        if(effects>0)for(int j=0;j<4;j++){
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
        c=mix(vec3(dot(c,vec3(.25,.66,.09))),c,.99);
        c+=vec3(.003,.005,.008);
        c*=1.06-.38*dot(st-.5,st-.5);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb+=.009*(jitter-.5);
      }`});return a.add(new ln(new Vi(2,2),c)),u=>{const f=u.msaa?4:0;i.samples!==f&&(i.dispose(),i.samples=f),c.uniforms.effects.value=u.effects,c.uniforms.depth.value=i.depthTexture,c.uniforms.screen.value=i.texture;const d=n.domElement.width,h=n.domElement.height;i.setSize(d,h),s.set(1/d,1/h),o.y=Math.tan(e.fov*Math.PI/360),o.x=o.y*e.aspect,e.updateMatrixWorld(),r.copy(Wo.value).transformDirection(e.matrixWorldInverse);const g=-r.z,_=.5+.5*r.x/(o.x*g),m=.5+.5*r.y/(o.y*g),p=Gn.clamp(Math.min(_,m,1-_,1-m)*12,0,1);r.set(_,m,g>0?p:0),n.setRenderTarget(i),n.render(t,e),n.setRenderTarget(null),n.render(a,l)}}const _d=ve-4.35,An=[-1,1],Ni=3.76;function wc(n,t,e,i){Ht("iron",n,e,t,.014,Ni-e,.014,6),Ht("iron",n,e-.01,t,.097,.17,.06,12),Ht("iron",n,e-.17,t,.34,.18,.093,18),Ht("iron",n,e-.2,t,.35,.036,.35,18),Ht("lit",n,e-.208,t,.31,.012,.31,18),Ht("lit",n,e-.29,t,.054,.087,.084,12),vi.push([...Yn(n,e-.27,t),i])}function Xu(){for(let n=0;n<7;n++){let t=-1.64;for(;t<1.64;){const e=n%2&&t===-1.64?.49:mt(.8,1.25),i=t+e>1.26?1.64:t+e;Hi("rock",(t+i)/2,.24+n*.48,-3.43+mt(0,.003),i-t-.009,.472,mt(.73,1.06),2,2),t=i}}}function Tv(n){const t=-.64*n.side;for(let e=-5;e<=5;e++){const i=e%5===0?.039:.019;if(Ht("iron",t+e*.18,0,0,i,2.52,i,8,.78,!1),e%5===0)for(const r of[.14,.94,2.4])w("iron",t+e*.18,r,0,.064,.065,.149,1.23)}for(const e of[.14,.94,2.4])w("iron",t,e,0,1.84,e===.94?.137:.101,.11,.8,.32);for(const e of An)w("iron",t+e*.89,1.24,0,.077,2.48,.115,.67,.36);for(let e=-8;e<=8;e++)Ht("iron",e*.18,2.49,0,.02,.43,.02,6,.71,!1);w("iron",0,2.5,0,3.16,.089,.15,.68,.33),w("rock",0,.025,0,3.18,.05,.23,.72,.36),w("blocks",0,3.32,0,3.34,.88,.41,.76,.37),w("rock",0,2.84,0,3.28,.134,.53,.79,.4)}function wv(n){const t=Qn.includes(n),e=t?.16:n===Wn?.18:.27,i=t?-.56*n.side:0,r=n===Wn?Vr.x:n.x+i,s=n===Wn?Vr.z:n.z;Bt(t?"rock":"flag",Math.ceil(n.w/e),Math.ceil(n.d/e),(o,a)=>{const l=n.x+n.w*(o-.5),c=n.z+n.d*(.5-a),u=(l-r)**2+(c-s)**2;let f=.88;if(n===Ci&&(f+=1.25*Math.exp(-.43*((Math.sin((l-3.4)*vt/7.2)*2.3)**2+(c-n.z)**2)),f*=1-.62*Math.exp(-((l-cr.x)**2*.68+(c-cr.z)**2*2.4))),t){const d=Math.min(o,a,1-o,1-a);f=(.48+4.5*Math.exp(-1.45*u))*Math.min(1,d*6.3)}return n===Wn&&(f+=3.6*Math.exp(-.77*u)*(1-Math.exp(-6.5*u))),[l,0,c,l,-c,0,1,0,f]},t?"#d3ddf4":"#e5eaff")}function Av(n){ht(n.front.x,0,n.front.z,0,()=>{Tv(n),Xu();for(const t of An)ht(-t*1.8,0,-1.8,-t*vt/2,Xu),w("rock",t*1.56,.083,-1.84,.106,.166,3.2,.69,.42);if(w("rock",0,.083,-3.34,3.2,.166,.12,.69,.42),w("brick",0,3.46,-1.8,3.37,.3,3.48,.47,.77),wc(-.7*n.side,-2.21,2.89,n.wada?2.7:1.87),!n.wada){const t=1.19*n.side;Ht("iron",t,.02,-2.91,.116,.102,.188,14,1.22),Ht("shade",t,.123,-2.91,.164,.005,.164,14)}})}function vd(n,t){ht(n.x,0,n.z,t,()=>{for(const e of An)w("door",.224*e,.48,-.204,.053,.96,.059,1.39,.21),w("door",.224*e,.219,.204,.053,.438,.059,1.39,.21),w("door",.224*e,.175,0,.039,.053,.42,1.21);for(const e of[.69,.85])w("door",0,e,-.203,.47,.112,.041,1.28,.16);w("door",0,.447,0,.52,.068,.48,1.62,.16),w("wood",0,.398,0,.48,.07,.416,1.23)})}function Rv(){ht(cr.x,0,cr.z,vt,()=>{const{w:n,d:t}=cr;w("door",0,.78,0,n,.091,t,1.31,.2),w("wood",0,.67,0,n-.17,.144,t-.14,.76,.24);for(const e of An){for(const i of An)w("door",e*(n/2-.17),.34,i*.39,.136,.68,.133,1.38,.28);w("door",e*(n/2-.17),.19,0,.083,.092,.8,1.13)}w("wood",-.91,.47,0,.6,.38,.87,1.13,.23);for(const e of[.38,.56])w("door",-.91,e,.453,.57,.151,.041,1.43,.2),w("gold",-.91,e,.501,.128,.032,.066);ht(.16,.83,.054,.14,()=>{w("wood",0,.013,0,.53,.028,.354,.72);for(const e of An)w("stone",e*.126,.043,0,.241,.034,.319,3.7)});for(let e=0;e<3;e++)ht(-.65,.831+e*.011,-.037,-.37+e*.24,()=>w("stone",0,0,0,.34,.01,.29,2.5));Ht("iron",.98,.83,-.13,.17,.062,.13,16,1.41),Ht("gold",.98,.89,-.13,.039,.44,.021),Ht("lit",.98,1.23,-.13,.112,.11,.08,14),Ht("iron",.98,1.28,-.13,.24,.19,.076,18,1.42),Ht("gold",.98,1.28,-.13,.247,.019,.239,18),vi.push([...Yn(.98,1.18,-.13),1.44])}),vd(mc,.26)}function Cv(){for(const{x:n,z:t,w:e,d:i}of na){w("blocks",n,Ni/2,t,e,Ni,i,.94,.34);for(const r of[.143,2.84])w("rock",n,r,t,e+.1,.207,i+.1,.84,.31);w("door",n,3.48,Ci.z,.29,.54,Ci.d,.54,.51);for(const r of[-45.9,-40.5])w("door",n,3.1,r,.34,.25,.89,.52,.31),w("iron",n,3.26,r,.365,.59,.091,.58);n>2&&n<19&&w("blocks",n,1.59,-40.18,.38,3.18,.28,.73,.46)}for(const n of Qn)Av(n);for(let n=0;n<8;n++)w("wood",Ci.x,3.64,-40.56-n*.74,Ci.w,.189,.13,.42,.73);for(const n of[5.2,12.4,16])mn(n,2.12,-45.77,.82,1.52,!0);for(const n of[3.4,10.6,17.8])wc(n,Ci.z,3.08,3.61);for(const n of[3.83,12.4,16])ht(n,0,-40.66,vt,()=>mn(0,1.93,0,.96,1.69,!0));Rv()}function Pv(){ht(19.6,0,Ci.z,-vt/2,()=>Cn(1.1,1.97,.94,Ni,.34,"wall",.85,.17,"blocks"));for(const n of[-44.42,-41.98])w("blocks",19.6,1,n,.49,2,.24,.8,.34);ht(Wn.x,0,Wn.z,-vt/2,()=>{for(const n of[-2.92,-1.14,1.14,2.92])w("door",n,3.54,0,.23,.42,Wn.w,.61,.6),w("blocks",n,1.7,-3.05,.39,3.4,.38,.78,.36),w("rock",n,3.21,-3,.48,.22,.48,.65);for(const n of[-2,2])mn(n,1.98,-2.86,.81,1.25,!0)}),wc(Vr.x,Vr.z,2.84,4.8),vd(Vr,-1.91)}function Dv(){ht(0,0,zl.z,0,()=>Cn(1.45,2.02,1.41,Ni,zl.d,"brick",.58,0));for(const n of[-30.88,-34.5,-38.1,-41.65,-44.75]){ht(0,0,n,0,()=>Cn(1.33,1.98,1.25,3.52,.31,"wall",.92,.15,"blocks"));for(const t of An)w("blocks",t*1.413,1,n,.216,2,.31,.74,.41)}for(const n of[-32.7,-39.96,-44.94])ht(-1.055,0,n,vt/2,()=>mn(0,1.94,0,.91,2.42,!0));for(const n of[-36.25,-41.73])ht(.96,0,n,-vt/2,()=>mn(0,2.04,0,.96,2.09,!0));ht(Ot.x,0,Ot.z,-vt/2,()=>{w("wall",0,3.12,0,Ot.d,1.28,.32,.85,.45),w("blocks",0,2.59,0,Ot.d+.5,.295,.5,.91,.35);for(const n of An)w("blocks",n*(Ot.d/2+.12),1.23,0,.24,2.46,.48,.93,.39);w("rock",0,.017,0,Ot.d,.034,.38,.93,.47)})}function Lv(){ht(Ot.x,_d,Ot.z,-vt/2,()=>{const n=Ot.d,t=2.46,e=1.49,i=1.79,r=.68;w("door",0,e/2,0,n,e,.142,.89,.24),w("door",0,(t+i)/2,0,n,t-i,.142,.89,.24);for(const s of An)w("door",s*(n+r)/4,(e+i)/2,0,(n-r)/2,i-e,.142,.89,.23),w("iron",s*(r/2+.037),1.64,0,.074,.32,.189,1.04),w("iron",s*(n/2-.057),t/2,0,.109,t,.176,1.48,.32);for(const s of[e-.042,i+.042])w("iron",0,s,0,r+.158,.084,.187,1.04,.25);for(const s of[.14,.85,2.21]){w("iron",0,s,0,n,.132,.183,1.27,.36);for(const o of[-.78,-.41,0,.41,.78])w("iron",o,s,0,.044,.044,.209,2.43)}for(const s of An){for(const o of[1.005,1.28])w("iron",-.665,o,s*.106,.057,.053,.107,1.67);Ht("iron",-.665,1.005,s*.155,.028,.278,.028,8,2.4)}})}function Uv(){ht(0,ve,-21.9,0,()=>{Cn(1.39,1.76,1.22,be,.52,"rubble",.86,.224,"blocks");for(let n of An)w("rubble",n*1.695,be/2,0,.61,be,.52,.95,.52);for(let n of An)mn(n*1.99,1.84,.53,.92,1.85,!0);w("wood",0,3.252,.318,1.51,.253,.108),ti("flag",0,0,-.11,2.9,.52)});for(let n=0;n<25;n++){const t=ve-(n+1)*.174,e=-22.15-(n+.5)*.31;w("blocks",0,t-.143,e,2.94,.28,.317,.95,.52),w("rock",0,t-.037,e+.14,2.88,.069,.051,.74)}for(let n of An){w("wall",1.595*n,0,-26.48,.308,8.23,8.95,.63,.47);for(let t=0;t<3;t++){const e=-23.45-2.59*t,i=2.02-1.45*t;ht(1.12*n,i,e,-n*vt/2,()=>mn(0,0,0,.75,1.36,!0))}}for(let n=0;n<6;n++){const t=-22.86-n*1.36;ht(0,ve-.76*n,t,0,()=>{Cn(1.45,1.95,1.41,4.27,1.37,"brick",.61,.143),w("wall",0,4.36,0,3.17,.29,1.47)})}}function Iv(){ht(0,_d,0,0,()=>{for(const n of gc)wv(n),Qn.includes(n)||w("brick",n.x,Ni+.11,n.z,n.w,.22,n.d,.62,.75);for(const{x:n,z:t,w:e,d:i}of _c)w("wall",n,Ni/2,t,e,Ni,i,.86,.51),w("blocks",n,.131,t,e+.103,.26,i+.103,.73,.57);Dv(),Cv(),Pv()})}function Nv(n,t){const e={light:{pixels:n?96e3:t?205e3:3e5,maxRatio:1,detail:2,msaa:!1,effects:0},auto:{pixels:n?36e4:t?79e4:144e4,maxRatio:1.25,detail:1,msaa:!1,effects:1},high:{pixels:n?169e4:t?162e4:266e4,maxRatio:n?1.2:1.75,detail:0,msaa:!n,effects:2}};return i=>e[i]??e.auto}const qo=new xt(2.81,3.34,3.56),Yo=new xt(4.92,8.28,10.56),Gr=(n,t,e)=>n+(t-n)*e,Fi=(n,t,e)=>[Gr(n[0],t[0],e),Gr(n[1],t[1],e)],{startLeft:Wl,startRight:Xl,bend:qu,archLeft:Do,archRight:Lo,rearLeft:Xa,frontLeft:Yu,frontRight:$u}=cs,ju=ve+2.82,Ac=1.61,xd=1.22;function $o([n,t],[e,i],r){const s=Math.hypot(e-n,i-t);ht((n+e)/2,0,(t+i)/2,Math.atan2(t-i,e-n),()=>r(s))}function Fv(n,t){w("shade",0,1.43,-.27,n+.12,2.9,.035),w("door",0,t+1.84/2,-.189,n,1.84,.083,4.6,.28);for(const i of[-1,1]){w("wood",i*(n/2-.035),t+1.84/2,-.115,.082,1.84,.118,6.4);for(const r of[.43,1.31])w("wood",i*n*.239,t+r,-.127,n*.38,.707,.052,5.06),w("door",i*n*.239,t+r,-.093,n*.31,.623,.05,2.8);w("gold",i*.09,t+.92,-.041,.047,.156,.073,3)}for(let i=-2;i<=2;i++)w("iron",i*n*.16,t+2.064,-.168,.029,.51,.043,3.4);w("wood",0,t+1.84/2,-.077,.066,1.84,.094,5.66),w("door",0,t+1.84,-.121,n,.125,.124,6.57),w("rock",0,t-.05,-.09,n,.135,.37,3.85)}function Ku(n,t){for(let s=0;s<10;s++){const o=t+.194*(s+1),a=-(s+.5)*.274;w("blocks",0,o-.144,a,n+.035,.255,.274,1.05-s*.086),w("rock",0,o-.03,a+.013,n+.035,.062,.274+.04,1.62-s*.137)}for(const s of[-1,1])w("rubble",s*(n/2+.104),1.91,-1.52,.21,3.94,2.74,.88,.46);w("rubble",0,2.05,-2.77,n+.13,4.36,.16,.69,.36),w("brick",0,3.69,-1.51,n+.16,.18,2.74,1.1)}function qa(n,t,e,i,r){$o(n,t,s=>{const o=(i-.5)*s,a=Mc(tn(...Fi(n,t,i))[1]),l=e/2;for(const c of[-1,1]){const u=s/2-l-c*o,f=c*(s-u)/2;w("rubble",f,1.635,-.117,u+.006,3.33,.234,qo,.31),w("rock",f,.862,-.025,u,.034,.087,1.98)}ht(o,0,-.115,0,()=>Cn(l,a+1.87,.55,3.3,.23,"rubble",qo,.142,"brick",!1,1.48)),ht(o,0,0,0,()=>r(e,a))})}function Ov(){qa(...Es[0],Fv),qa(...Es[1],Ku),qa(...Es[2],Ku),$o(Wl,Xl,()=>{const n=tn(...Wl)[1]-cs.archDepth;w("wood",0,ju+.11,-n/2,5.2,.205,n+.2,3.1);for(let t=-10;t<=14;t++){const e=t*.177;w("door",e,ju+.034,-n/2,.174,.068,n+.11,new xt(4.4,6.1,7.9).multiplyScalar(1+.045*(t%3)),.6,.74)}}),$o(Do,Lo,n=>{ht(0,0,.067,0,()=>Cn(n/2,Ac,xd,3.44,.134,"brick",Yo,.204,"brick",!1,1.96));for(const t of[-1,1])w("rubble",t*(n/2+.076),.81,0,.15,1.67,.29,qo,.27),w("brick",t*(n/2+.076),2.44,0,.15,1.69,.29,Yo,.34,1.96)})}function Uo(n,t,e,i){Bt("pave",18,14,(r,s)=>{const[o,a]=Fi(Fi(n,t,r),Fi(e,i,r),s),l=Mc(tn(o,a)[1]),c=1-.51*(2*r-1)**4,u=.64+1.53*Je((o-Zt.back+2)/4);return[o,l,a,o*1.77,-a*1.77,0,1,0,c*u]},new xt(6.13,5.52,5.28))}function Zu(n,t,e,i,r,s){const o=Rs[0];Bt("brick",20,18,(a,l)=>{const c=1-l,u=Fi(n,e,c),f=Fi(t,i,c),d=vt*(a-.5),[h,g]=Fi(u,f,.5+.5*tt(d)),_=Gr(r,s,c),m=(h+ni)/(o.width/2),p=ve+o.spring+o.rise*Math.sqrt(ki(0,1-m*m));let E=Gr(Ac,ve+1.56,_)+Gr(xd,1.35,_)*Q(d);Math.abs(m)<1.01&&(E=ki(E,p+.038));const T=f[0]-u[0],y=f[1]-u[1],R=-tt(d)/Math.hypot(T,y);return[h,E,g,a*9.7,_*10.75,R*T,-Q(d),R*y,.85+_*.17]},Yo),Uo(n,t,e,i)}function Bv(){const n=Fi(Xl,Lo,.58);Uo(Wl,Xl,qu,n),Uo(qu,n,Do,Lo),Ov();const t=[-ni-Rs[0].width/2-.32,Zt.south];$o(Do,Xa,e=>{Bt("rubble",6,5,(i,r)=>{const s=r*Gr(Ac,ve+1.56,i*.36);return[e*(i-.5),s,0,i*e,s,0,0,1,.76+.46*i]},qo),Hi("brick",0,2.48,-.021,e+.01,1.82,Yo,7,4)}),Zu(Do,Lo,Xa,t,0,.36),Zu(Xa,t,Yu,$u,.36,1),Uo(Yu,$u,[-re-.006,Zt.north],[-re-.006,Zt.south]);for(const e of[-1,1]){const i=e===1?Zt.south:Zt.north,r=e===1?Zt.returnX:Zt.back,s=(Zt.front+r)/2,o=Zt.front-r;w("rubble",-re,ve/2,i+e*an.pier/2,an.depth,ve,an.pier,1.88),w("blocks",s,ve/2,i+e*.18,o,ve,.36,1.69,.45),w("rock",-ni,.104,i-e*.126,Rs[0].width-.09,.18,.271,2.54)}Ht("iron",-13.19,2.567,Zt.center,.014,.84,.014,6),mn(-13.19,2.288,Zt.center,.84,2.29)}const di=Ge.apothem,jo=Math.tan(vt/8),Li=di*jo,sn=3.06,ar=4.95,ts=5.48,es=[-1,1],zv=new xt(6.9,7.74,8.36),Wr=new xt(2.73,4.94,7.35),Io=new xt(11.6,23.5,37.5),Or=new xt(13.7,21.1,25.36),kv=[new xt(2.96,9,12.9),new xt(5.78,19.5,30.2),new xt(8.29,28.4,43.5)];function Hv(){const t=sn-.22,e=1.93,i=e/4;Hi("rubble",0,sn/2,0,Li*2+.004,sn,zv,11,9),w("blocks",0,.51/2,.032,Li*2-.071,.51,.116,2.68,.41);for(let r=0;r<3;r++){const s=Ge.stairDepth*(3-r)/3;w("rock",0,.51*(r+.5)/3,s/2,Ge.stairWidth,.51/3,s,2.94-r*.18)}w("shade",0,(t+.51)/2,.032,e+.16,t-.51+.08,.061),w("rock",0,.51-.03,.072,e+.21,.064,.126,2.22),w("door",0,(t+.51)/2,.064,e,t-.51,.047,Or,.58);for(let r=0;r<4;r++){const s=(r-1.5)*i;Hi("glass",s,(t+1.29)/2,.093,i-.082,t-1.39,kv[r%3]),w("wood",s,.891,.092,i-.11,.472,.027,Io),w("door",s,.891,.116,i-.155,.423,.031,Or)}for(let r=-2;r<=2;r++)w("wood",r*i,(t+.51)/2,.118,.081,t-.51,.082,Or);for(const r of[.51+.058,1.2,1.73,2.23,t-.04])w("door",0,r,.123,e+.12,r===1.73||r===2.23?.03:.092,.06,Or);for(const r of es)w("gold",r*.057,1.369,.171,.032,.224,.056,3.2),w("gold",r*.097,1.4,.205,.103,.037,.045,3.95)}function Vv(){for(const n of es)w("iron",n*.59,.208,0,.06,.422,.29,2.35),w("iron",n*.59,.595,-.13,.04,.513,.049,2.35);for(const n of[.415,.729,.825])w("door",0,n,n<.5?0:-.115,1.42,.072,n<.5?.335:.057,Or)}function Gv(n){if(n===4){const r=ce.z-Qr-.078;ht(0,0,-r/2,0,()=>Cn(Li,2.74,1.94,ar,r,"brick",Wr,.16,"brick",!1,1.86));for(const s of es)w("rubble",s*(Li+.23),1.41,-r/2,.46,2.86,r,3.5);return}n!==0&&Hv();const t=1.106;ht(0,sn,-.19,0,()=>{Cn(t,.53,1.06,ar-sn,.38,"brick",Wr,.234,"brick",!1,1.83);for(const r of es)w("brick",r*(t+Li)/2,(ar-sn)/2,0,Li-t,ar-sn,.38,Wr,.29,1.83);if(Hi("shade",0,.91,-.27,t*2+.11,1.94,.81),n!==0){w("door",0,.81,-.225,1.71,1.64,.069,6.72,.33);for(let r=-3;r<=3;r++)w("wood",r*.268,.794,-.163,.045,1.58,.056,6.81)}});const e=.33,i=2*(di-e)*jo;w("door",0,sn-.112,-.036,2*Li,.224,.89,Io),w("wood",0,sn-.152,e+.071,i,.278,.048,Io),w("door",0,sn-.26,e+.105,i,.043,.057,Or),ht(0,sn-.038,e,0,()=>hd(i+.54,12,.83));for(const r of[-i/2,i/2])w("wood",r,sn+.38,e,.104,.86,.105,Io);for(let r=-4;r<=4;r++){const s=i*r/9;Ht("iron",s,sn-.36,e,.024,.121,.019,5,3,!1),Bt("lit",6,4,(o,a)=>{const l=o*ue,c=(a-.5)*vt,u=tt(l)*Q(c),f=tt(c),d=Q(l)*Q(c);return[s+.042*u,sn-.393+.044*f,e+.042*d,.0625,.5,u,f,d]},5.3)}vi.push([...Yn(0,sn-.42,e),.76])}const ql=112,Oi=di-.085,As=3.62;function Wv(n){Bt("brick",ql/8,6,(t,e)=>{const i=(t-.5)*vt/4,r=e*e*(3-2*e),s=(1-r)*(2*t-1)*Li+r*Oi*tt(i),o=di-Oi*Q(i);return[s,ar+e*(ts-ar),o*r,(n+t)*1.52*5,e*1.52,-tt(i)*r,-6*o*e*(1-e)/(ts-ar),1-r+r*Q(i),.88+.12*tt(e*vt)]},Wr)}function Xv(){function n(t,e,i,r,s,o,a){Bt(t,r>.24?6:1,s>.24?6:1,(l,c)=>{const u=(e+r*(l-.5))/(Oi*.9),f=.462+(i+s*(c-.5))/As,d=(Oi-o)*Q(f);return[d*tt(u),ts+(As-o)*tt(f),-d*Q(u),l*r,c*s,-tt(u)*Q(f),-tt(f)*Oi/As,Q(u)*Q(f)]},a)}n("shade",0,0,.77,1.06,.047,1.35);for(const t of es)n("wood",0,t*.509,t===1?.99:.844,.09,.093,1.28),n("wood",t*.341,0,.082,.973,.083,1.12);for(let t=-4;t<=4;t++)n("door",.064*t,0,.014,.954,.076,7.25);for(let t=-7;t<=7;t++)n("door",0,t*.064,.612,.014,.077,7.25)}function qv(){const n=i=>i*ue-vt/8;for(const[i,r,s]of[[0,.037,.064],[.086,.017,.042]])Bt("brick",ql,2,(o,a)=>{const l=n(o),c=Oi-r*tt(a*vt);return[c*tt(l),ts+i+a*s,-c*Q(l),1.52*40*o,s*a,-tt(l),0,Q(l),.75]},Wr);const t=[[.48,40,10],[.83,34,8],[1.12,24,6],[1.36,14,6],[1.53,6,4],[vt/2,2,2]];let e=0;for(const[i,r,s]of t)Bt("brick",ql,s,(o,a)=>{const l=n(o),c=e+(i-e)*a,u=Oi*Q(c),f=-tt(c)*Oi/As,d=1.13+.6*tt(c)-.32*tt(c)**8+.09*Q(l*4)*Q(c);return[tt(l)*u,ts+As*tt(c),-Q(l)*u,o*r*1.52,a*s*.76,-tt(l)*Q(c),f,Q(l)*Q(c),d]},Wr),e=i;for(let i=0;i<4;i++)ht(0,0,0,i*vt/2,Xv)}function Yv(){Ht("shade",0,0,0,qn.r-.055,.208,qn.r-.055,8,1.28),Ht("iron",0,.192,0,.973,.019,.973,8,new xt(7.4,14.2,24.9));for(let t=0;t<8;t++)ht(0,0,0,(t+.5)*vt/4,()=>{for(const[e,i,r]of[[0,.154,.256],[.256,.185,.046]]){const s=qn.r*Q(vt/8)+(e?.017:0);Bt("rock",3,1,(o,a)=>{const l=s-i*a,c=l*jo*(2*o-1);return[c,e+r,l,c,l,0,1,0]},5.4);for(const o of es){const a=o===1?s:s-i;Bt("rock",3,1,(l,c)=>{const u=o*a*jo*(2*l-1);return[u,e+r*c,a,u,e+r*c,0,0,o]},o===1?5.28:1.65)}}});const n=new xt(48,89,129);Ht("iron",0,.204,0,.022,.516,.017,10,n),Ht("iron",0,.403,0,.044,.062,.14,16,n),Ht("iron",0,.465,0,.14,.017,.137,16,n),Bt("iron",20,6,(t,e)=>{const i=ue*t,r=ue*e,s=.062+.012*Q(r);return[s*Q(i),.77+s*tt(i),.012*tt(r),t,e,Q(i)*Q(r),tt(i)*Q(r),tt(r)]},n)}function $v(){ht(0,ve,Ge.z,0,()=>{Bt("pave",30,30,(n,t)=>{const e=(n-.5)*(2*di+.4),i=.31-(t-.5)*(2*di+.62),r=Math.hypot(e,i),s=1-.26*(r/di)**2-.67*Math.exp(-(((r-qn.r)/.3)**2));return[e,0,i,e*1.48,-i*1.48,0,1,0,s]},new xt(9.4,7.56,6.88)),Yv(),vi.push([...Yn(0,2.17,0),.85,!1],[...Yn(0,6.5,0),.76,!1]);for(const[n,{angle:t}]of Sc.entries())ht(0,0,0,t,()=>{ht(0,0,-di,0,()=>{vi.push([...Yn(0,ts-.06,1.95),.215,!1]),Gv(n),Wv(n)}),n%4!==0&&(n+1)%4!==0&&ht(0,0,0,-vt/8,()=>ht(0,0,-di/Q(vt/8)+.59,0,Vv))});qv()})}const jv={w:32,h:32,cx:12.3,cz:-36};function Md(n=!1,t=!1,e=!1){const i=u=>+u.toFixed(3),r=({x:u,z:f,w:d,d:h},g)=>`<rect x="${i(u-d/2)}" y="${i(f-h/2)}" width="${i(d)}" height="${i(h)}" fill="${g}"/>`,s=(u,f,d,h=1,g="#f7e7c6")=>`<text x="${u}" y="${f}" font-size="${h}" fill="${g}" text-anchor="middle">${d}</text>`,o="#bea985";let a='<g stroke="none">';for(const u of gc){const f=u===Wn?"#654337":u.wada?"#80572f":Qn.includes(u)?"#353a3b":"#484332";a+=r(u,f)}a+='<path d="M-1.45 -30 H1.45 V-22.15 H-1.45Z" fill="#393831"/>';for(let u=0;u<25;u++)a+=r({x:0,z:-22.15-(u+.5)*.31,w:2.72,d:.056},"#a49376");for(const u of[-1.5,1.5])a+=r({x:u,z:-26,w:.25,d:7.9},o);for(const u of _c)a+=r(u,o);for(const u of na)a+=r(u,"#ddc8a1");for(const{bars:u}of Qn){a+=r(u,"#e7d0a0");for(let f=-3;f<=3;f++)a+=r({...u,x:u.x+f*.26,w:.085,d:.38},"#e7d0a0")}const[l,c]=ku.at(-1);if(a+=`<polyline points="${ku.map(u=>u.join(",")).join(" ")}" fill="none" stroke="#ffcd76" stroke-width=".145" stroke-linecap="round" stroke-dasharray=".32 .39"/>
    <path transform="translate(${l} ${c})" d="M.5 0L-.22 -.38 -.06 0 -.22 .38Z" fill="#ffcd76"/>
    <path d="M0 -28.8V-23.5m-.42-.61L0 -23.5l.42-.61" stroke="#fff1cf" stroke-width=".15" fill="none"/>
    <path d="M1.6 -44.1A1.8 1.8 0 0 1 3.4 -42.3" fill="none" stroke="#ffda95" stroke-width=".067" stroke-dasharray=".2 .17"/>`,a+=r(t?Zf:Ot,"#ffad55"),a+=r(cr,"#d4a76b")+r(mc,"#dfc898"),a+='<path d="M6.33 -41.55v-.72h.81v.72M5.85 -40.55h.62m.5 -.1h.45" fill="none" stroke="#765334" stroke-width=".1"/>',e)return a+"</g>";a+='<path d="M0 -49.35l.65 1.98-.65-.36-.65.36Z" fill="#edcd8d"/>',a+=s(0,-49.66,"N",.86)+s(0,-20.92,"一階へ",.93),a+='<path d="M1.9 -26.3H4 M1.9 -32.4H4 M1.6 -42.3L3.52 -35.68H6.09 M7 -40.72L9 -38.05H11" stroke="#d5b881" stroke-width=".072" fill="none"/>',a+=s(5.64,-25.97,"階段")+s(6.12,-32.02,"地下通路"),a+=s(10.28,-35.3,"覗き穴付きの扉",1.04,"#ffcf8a"),a+=s(15.24,-37.71,"看守の机と椅子",1.04);for(const[u,f]of Qn.entries())!n&&(u===2||f.wada)||(a+=s(f.x,f.z+(f.wada?-.13:.29),f.wada?"和田の牢":"牢室",f.wada?.69:.86));if(n){const u=Qn.find(f=>f.wada);a+=s(u.x,u.z+.94,"空室",.64,"#ffdc9c"),a+=s(12.73,-44.59,"地下牢",1.05),a+=s(23.36,-44.44,"拷問室",.97)}else a+=s(13.36,-44.7,"地下牢",1.06),a+=s(23.3,-45.18,"拷問室",.97),a+=s(20.31,-30.39,"扉の前で",1.06,"#dfc793"),a+=s(20.31,-28.31,"「覗く」で室内を見る",1.08),a+=s(20.31,-26.47,"「扉を開ける」で入室",1.08);return a+"</g>"}const Kv={w:36,h:48,cx:0,cz:49},Zv={w:45,h:62,cx:-5.25,cz:6},Jv={w:94,h:124,cx:-15,cz:6},Sd=ke.angle*180/Math.PI,yd=`translate(${Jr.x} ${Jr.z}) rotate(${-Sd}) translate(0 ${-ke.join})`;function Rc(n,t,e,i=0){return`<g transform="translate(${n} ${t}) scale(${e})" fill="#ffe1aa" stroke="none">
    <circle r="2.06" stroke="#beaa7c" stroke-width=".1" fill="none"/>
    <path transform="rotate(${i*180/Math.PI})" d="M0 -1.68 L.86 1.32 0 .78 -.86 1.32Z"/>
    <text x="${3.25*Math.sin(i)}" y="${.52-3.25*Math.cos(i)}" font-size="1.98" font-family="Georgia,serif" text-anchor="middle">N</text>
  </g>`}function Yl(n){const[t,e]=n.at(-1);return`<g stroke="#ffcd76" stroke-width=".33">
    <polyline points="${n.join(" ")}" stroke-dasharray=".54 .68"/>
    <path d="M-0.75 1L0 0 .75 1" transform="translate(${t} ${e})"/></g>`}function Ed(){const n=Vu(Ge.apothem),t=Vu(qn.r*Math.cos(Math.PI/8));return`<path d="M${n[0]}L${n.slice(2).reverse().join(" ")} ${n[1]}" fill="#615843"/>
    <polygon points="${t.join(" ")}" fill="#325056" stroke-width=".22"/>
    ${De(ce.x-ce.width/2,Qr,ce.width,ce.z+.32-Qr,"#ba9762")}`}function Qv([[n,t],[e,i],r,s],o){const a=Math.atan2(i-t,e-n)*180/Math.PI;let l='<g transform="translate('+(n+(e-n)*s)+" "+(t+(i-t)*s)+") rotate("+a+')" stroke-width=".095">';if(o===0)l+=De(-r/2,-.18,r,.27,"#ba9762");else for(let c=0;c<5;c++)l+=De(-r/2,-.3*(c+1),r,.3,"#927b57");return l+"</g>"}function tx(){const n=[ko.at(-1),...rd].map(([t,e])=>dn(t,e));return`<g transform="${yd}">
    ${Ed()}
    </g>
    <path d="M${vs.join(" ")}" fill="#615843"/>
    ${De(Zt.front-.03,Zt.north,-re-Zt.front+.19,Zt.south-Zt.north,"#615843","none")}
    ${Es.map(Qv).join("")}`+Yl([...n,...sd])}function bd(n=!1){const{half:t,tread:e,count:i}=Qe,{start:r,end:s,half:o}=Nn;let a=De(-10.58,ur,21.16,r-ur,"#534b38")+De(-o,r,2*o,s-r,"#534b38")+De(-5.55,ce.z,11.1,Qe.top-ce.z,"#66593f")+(n?"":Ed());for(let l=0;l<i;l++)a+=De(-t,Qe.top+l*e,t*2,e,"#8c7958");for(const l of[-1,1]){a+=De(l*6.59-3.92,Qe.top,7.84,ur-Qe.top,l<0?"#48563d":"#585243","#819367"),a+=De(l*8.43-2.1,39.14,4.2,r-39.14,"#393529","#877657");for(let c=0;c<4;c++)a+=De(l*(o+2.9)-2.9,r+6*c,5.8,5.95,"#393529","#877657")}return a+=De(Ze.x-Ze.w/2,Ze.z-Ze.d/2,Ze.w,Ze.d,"#325056"),n?a+Yl(ko):a+Rc(-12.8,30.45,1,ke.angle)+`<g fill="#f7e7c6" stroke="none" font-size="1.6">
      <text x="1.4" y="28.1">城内へ</text><text x="3.8" y="34.2">石段</text>
    </g>`+Yl([...ko,[ce.x,27.3]])}function De(n,t,e,i,r="none",s="#d8c296"){return`<rect x="${+n.toFixed(3)}" y="${+t.toFixed(3)}" width="${+e.toFixed(3)}" height="${+i.toFixed(3)}" fill="${r}" stroke="${s}"/>`}function Td(n,t=!1){const e=re,i=Ce;let r=De(-e-4,-i-4,2*e+8,2*i+8,"#615843");r+=De(-e,-i,2*e,2*i,n===1?"#34362e":"#23231e");for(const o of ns){r+='<g transform="translate('+o.x+" "+o.z+") rotate("+-o.angle*180/Math.PI+')">';for(const{x:a,width:l,near:c,far:u}of Kl(o,n-1))r+=De(a-l/2,-u,l,u-c,"#ecd6a7","none");r+="</g>"}for(const o of[-1,1])if(n===1){const{inner:a,outer:l,north:c,south:u,bevel:f}=je;r+=`<path transform="scale(${o} 1)" d="M${a} ${u}V${c+f}l${f} ${-f}H${l-f}l${f} ${f}V${u}Z" fill="#57714b" stroke="#97a577"/>`}const s=(Le.foot-Le.top)/12;for(let o=0;o<12;o++)r+=De(Le.x-Le.half,Le.top+o*s,Le.half*2,s,"#927b57");if(n===1){for(const[h,g]of[...Jo,...cf])r+=`<circle cx="${h}" cy="${g}" r="1.12" fill="#354e34" stroke="#a6b881"/>`;const{rx:o,rz:a,z:l,deckX:c,deckZ:u,bridge:f,run:d}=ae;for(let h=0;h<3;h++){const g=o-h*.4,_=a-h*.4;r+=De(-g,l-_,2*g,2*_,"#345255","#8bacac")}r+=De(-f,l-a-d,2*f,2*(a+d),"#88785e")+De(-o-d,l-f,2*(o+d),2*f,"#88785e")+De(-c,l-u,2*c,2*u,"#b09a73"),r+=De(-1.45,-23.45,2.9,1.5,"#8a7955")+tx(),t||(r+=Rc(-22.42,-15.9,1.39))}return r}function ex(n=!1,t=!1){const[e,i]=dn(ce.x,55),r=Xn.map(s=>s.map(o=>+o.toFixed(3))).join(" ");return`<g transform="${yd}">${bd(!0)}</g>
      ${Td(1,!0)}
      ${Md(!1,n,!0)}
      <polyline points="${r}" fill="none" stroke="#41311d" stroke-width="${t?.55:1.18}"/>
      <polyline points="${r}" fill="none" stroke="#ffcf82" stroke-width="${t?.33:.77}" stroke-dasharray="${t?".54 .68":".87 1.21"}"/>
      <g fill="#ffe1a6" stroke="#312a1d" stroke-width=".08">
        <path d="M-.82 -42L1.25 -43.2 -.82 -44.4 -.37 -43.2Z"/>
        <path d="M-1.1 -33L0 -35 1.1 -33 0 -33.4Z"/>
        <path d="M-1.1 0L0 -2 1.1 0 0 -.4Z" transform="translate(${ni} 0)"/>
        <path d="M-1.1 -1.1L1.1 0 -1.1 1.1 -.7 0Z" transform="translate(0 ${Cs})"/>
        <path d="M1 -1.1L-1 0 1 1.1 .6 0Z" transform="translate(7 ${-Cs})"/>
        <path d="M0 -1.3L1.1 .85 0 .48 -1.1 .85Z" transform="translate(${e} ${i}) rotate(${-Sd})"/>
      </g>${t?"":Rc(-51,-39,2.44)}`}function Br(n,t,e,i,r,s=3){const[o,a]=e;return{id:n,level:s,title:t,x:o,z:a,yaw:i-ke.angle,pitch:r}}const nx=Br("dome","ドーム天井",dn(0,Ge.z+2.67),0,.826,1),ix=Br("passage","中庭へのアーチ",dn(-.39,Xe+1.44),.138,-.011,1),Bi=[Br("entrance","城門前",Xn[1],0,.16),Br("village","オルコ村の坂道",Xn[0],0,.093),Br("well","井戸の前",dn(1.08,49.98),.62,-.025),{id:"garden",level:1,title:"中庭",x:-8.97,z:16.19,yaw:.711,pitch:-.045},{id:"water",level:1,title:"水盤のテラス",x:0,z:ae.z+1.87,yaw:0,pitch:.014},{id:"arch",level:1,title:"石の回廊",x:ni,z:17.49,yaw:0,pitch:-.093},Br("gate","大門の間",dn(-.42,28.94),.066,.11,1),{id:"stairs",level:1,title:"地下への階段",x:0,z:-18.9,yaw:0,pitch:-.29},{id:"view",level:2,title:"二階の回廊",x:-ni,z:17.43,yaw:0,pitch:-.107},{id:"north",level:2,title:"北のバルコニー",x:-8.25,z:-18.48,yaw:vt-.446,pitch:-.246},{id:"corridor",level:0,title:"地下通路",x:0,z:-30.85,yaw:.035,pitch:-.04},{id:"door",level:0,title:"牢屋の扉",x:-.79,z:Ot.z,yaw:vt/2,pitch:-.084},{id:"jail",level:0,title:"地下牢",x:3.06,z:-43.48,yaw:1.55,pitch:-.087},{id:"cell",level:0,title:"牢室",x:10.43,z:-49,yaw:3.42,pitch:-.085},{id:"wada",level:0,title:"和田の牢",x:17.45,z:-48.72,yaw:3.58,pitch:-.1},{id:"chamber",level:0,title:"拷問室",x:20.39,z:-43.68,yaw:1.78,pitch:-.204}],wt={...Bi[0],floor:nr(tn(Bi[0].x,Bi[0].z)[1])},Se={open:!1,progress:0};function Cc(){const n=wt.x-Ot.x;return Math.abs(wt.z-Ot.z)<2.4&&Math.abs(n)<3.55&&(n<=-.3||n>Ot.d+.34)}const wd=Ot.x-.395;function Ad(){return!Se.open&&wt.x===wd&&wt.z===Ot.z}function Ju(){return!Cc()||wt.x>Ot.x||Se.open||Se.progress>0?!1:(Ad()?ca(Bi.find(n=>n.id==="door")):Object.assign(wt,{x:wd,z:Ot.z,yaw:vt/2,pitch:-.012}),!0)}function rx(){return!Cc()||Se.progress!==Number(Se.open)?!1:(Se.open=!Se.open,!0)}function sx(n){const t=Number(Se.open);return Se.progress===t?!1:(Se.progress=Je(Se.progress+Math.sign(t-Se.progress)*n*1.86),!0)}function ox(n,t){if(Se.progress!==Number(Se.open))return n>Ot.x-.31&&n<Ot.x+Ot.d+.32&&$t(t-Ot.z)<Ot.d/2+.33;const e=Se.open?Zf:Ot;return $t(n-e.x)<e.w/2+.23&&$t(t-e.z)<e.d/2+.23}const Rd=[];function la(n,t,e,i,r=Rd){r.push([n-e/2-.23,n+e/2+.23,t-i/2-.23,t+i/2+.23])}const ax=[0,1].map(n=>{const t=[];for(const e of ns){const i=Math.round(Q(e.angle)),r=Math.round(tt(e.angle));for(const{x:s,width:o,near:a,far:l}of Kl(e,n)){const c=(a+l)/2;la(e.x+i*s-r*c,e.z-r*s-i*c,r?l-a:o,r?o:l-a,t)}}return t});for(const[n,t]of uf)for(const e of[-1,1])la(e*n,t,.28,.28);for(const[n,t]of Jo)la(n,t,1.12,1.12);for(const{x:n,z:t,w:e,d:i}of E1)la(n,t,e,i);function Pc(n,t){return $t(n-Le.x)<Le.half+.21&&t>=Le.top&&t<=Le.foot}function Cd(n,t){if(n<-re+.74||t>ke.z){const[,s]=tn(n,t);if(s>=Xe)return nr(s);if(n<Zt.returnX&&ia(n,t))return Mc(s);if(n>=Zt.returnX&&n<-re+.74&&t>=Zt.north&&t<=Zt.south){const o=_i(t-Zt.north,Zt.south-t);return Je((-re+.74-n)/.52)*(.014+(ve-.014)*Je(1-o/.36))}}if(t<-21.94)return ve-Je((-t-22.07)/7.75)*4.35;if(Pc(n,t))return Hn*Je((Le.foot-t)/(Le.foot-Le.top));const e=$t(n),i=$t(t-ae.z),r=_i(re-e,Ce-$t(t));return r<.74?ve*Je((.74-r)/.52):e<ae.bridge||i<ae.bridge||e<ae.deckX&&i<ae.deckZ?ae.rise*Je(1-ki(e-ae.rx,i-ae.rz)/ae.run):0}function lx(n,t){const e=$t(n),i=$t(t-ae.z);if(t>=je.north-.23&&t<=je.south+.23){const r=Zl(ki(t,je.north));if(e>je.inner+r-.23&&e<je.outer-r+.23)return!1}return e<ae.rx+.2&&i<ae.rz+.2?e<ae.bridge-.19||i<ae.bridge-.19||e<ae.deckX-.37&&i<ae.deckZ-.37:!0}function Qu(n,t,e){for(const[i,r,s,o]of n)if(t>i&&t<r&&e>s&&e<o)return!0;return!1}function cx(n,t,e){const i=$t(n),r=$t(t);if(t<-21.25){if(e>1||(t>-29.9?i>1.109:!zo(n,t)||ox(n,t)))return}else{const[o,a]=tn(n,t);if(e<1&&a>=Xe){if(!C1(o,a))return}else if(e<1&&n<Zt.returnX+.46){if(!R1(n,t)||!ia(n,t)&&(t>Zt.south||i>re+3.23))return}else if(i>re+3.23||t>Ce+3.25)return}let s=Cd(n,t);if(Pc(n,t)){if($t(n-Le.x)>Le.half-.35)return}else if(e>2){if(!(t<Le.top&&$t(n-Le.x)<Le.half-.35)&&i<re+.4&&r<Ce+.39)return;s=Hn}else if(!lx(n,t))return;if(!($t(s-e)>.48)&&!Qu(Rd,n,t)&&!((i>re-.7||r>Ce-.7)&&r<Ce+4.1&&i<re+4.1&&Qu(ax[s>2?1:0],n,t)))return s}function ca(n){ie.active=!1,Se.open=n.level===0&&n.x>Ot.x,Se.progress=Number(Se.open),Object.assign(wt,n),wt.floor=n.level===2?Hn:Cd(n.x,n.z)}function ux(){let n=0,t=0;return(e,i,r=!1)=>(r&&(n=t=0),e>0?(n+=e*7.6,t=_i(1,t+i/.1)):(t=ki(0,t-i/.12),t||(n=0)),t?.022*t*tt(n):0)}function Pd(n,t){const e=wt,i=Math.ceil(Math.hypot(n,t)/.06);for(let r=0;r<i;r++)for(let s=0;s<2;s++){const o=e.x+(s?0:n/i),a=e.z+(s?t/i:0),l=cx(o,a,e.floor);l!==void 0&&Object.assign(e,{x:o,z:a,floor:l})}}function fx(){const{x:n,z:t,floor:e}=wt;if(t<-29.56)return zo(n,t)?.title??"地下通路";if(t<-21.42||t<-18.7&&$t(n)<1.17&&e<2)return"地下への階段";const[i,r]=tn(n,t);return r>=Nn.start&&i>.8&&r<51.5||r>43&&r<Nn.start&&i>2.15?"井戸の前":r>=Nn.start?"オルコ村の坂道":r>ur?"城門前":r>30.12?"門前の石段":r>29.35?"くぐり戸":r>Xe+1.55||r>Xe&&$t(i)>1.56?"大門の間":e<1&&n<-re&&(r>Xe||ia(n,t))?"中庭へのアーチ":Pc(n,t)?"中庭の石階段":e>3?t<-18.2&&$t(n)<re?"北のバルコニー":"二階の回廊":$t(n)>re-.36||$t(t)>Ce-.46?"石の回廊":$t(n)<ae.rx+.16&&$t(t-ae.z)<ae.rz+.16?"水盤のテラス":"中庭"}function Dc(){return tn(wt.x,wt.z)[1]>ce.z?3:wt.z<-22?0:wt.floor>2.2?2:1}const ie={active:!1,distance:0,segment:0},bn=[0];for(let n=1;n<Xn.length;n++){const[t,e]=Xn[n];bn.push(bn[n-1]+Math.hypot(t-Xn[n-1][0],e-Xn[n-1][1]))}function Ya(n){if(n<=0)return Xn[0];if(n>=bn.at(-1))return Xn.at(-1);const t=bn.findIndex(i=>i>=n),e=(n-bn[t-1])/(bn[t]-bn[t-1]);return Xn[t-1].map((i,r)=>i+(Xn[t][r]-i)*e)}function Mn(n){const t=Je(n);return t*t*(3-2*t)}function $l(n=!1){ca(Bi.find(t=>t.id===(n?"village":"entrance"))),ie.segment=n?0:1,ie.distance=bn[ie.segment],ie.active=!0}function dx(n){if(!ie.active)return;const t=wt,e=bn.at(-1)-ie.distance,i=tn(t.x,t.z)[1],r=i<36&&i>17||t.z<-20&&t.z>-30||e<4,s=_i(bn.at(-1),ie.distance+n*(r?1.75:2.85));for(;ie.distance<s;){const g=bn[ie.segment+1];ie.distance=_i(s,g);const[_,m]=Ya(ie.distance);if(Pd(_-t.x,m-t.z),Math.hypot(_-t.x,m-t.z)>.001){ie.active=!1;return}ie.distance===g&&ie.segment++}const[o,a]=Ya(ie.distance-2.35),[l,c]=Ya(ie.distance+2.35),u=Math.atan2(l-o,a-c),f=Mn(1-(bn.at(-1)-ie.distance)/3.2),d=.51*Mn((58-i)/7)*Mn((i-45)/5.2),h=Mn((29.4-i)/2.9)*Mn((i-Xe)/4.5);t.yaw=u+(vt/2-u)*f+d+h*.24,t.pitch=.035+.62*h+.058*Mn((i-33)/6)+.067*Mn((i-32)/10)*Mn((53-i)/9)-.24*d-.16*Mn((34-i)/5)*Mn((i-21)/4)-.416*Mn((-t.z-18.6)/4)*Mn((31+t.z)/3)-.073*Mn((-t.z-28)/3)-.046*f,ie.distance===bn.at(-1)&&(ie.active=!1)}let Ve,zr,Dd,Ld,ir=!1;function tf(n,t){const e=Ve.sampleRate*6,i=Ve.createBuffer(1,e,Ve.sampleRate),r=i.getChannelData(0);for(let l=0;l<e;l++)r[l]=Math.random()*2-1;const s=Ve.createBufferSource(),o=Ve.createBiquadFilter(),a=Ve.createGain();return s.buffer=i,s.loop=!0,o.type="bandpass",o.frequency.value=n,o.Q.value=t,s.connect(o).connect(a).connect(zr),s.start(),a}function Ud(){if(ir&&us.value>.33&&wt.z>-22&&!document.hidden){const n=Ve.currentTime;for(let t=0;t<3;t++){const e=Ve.createOscillator(),i=Ve.createGain(),r=n+.17*t;e.frequency.setValueAtTime(1900+Math.random()*560,r),e.frequency.exponentialRampToValueAtTime(3440,r+.066),e.frequency.exponentialRampToValueAtTime(2430,r+.132),i.gain.setValueAtTime(0,r),i.gain.linearRampToValueAtTime(.013,r+.031),i.gain.linearRampToValueAtTime(0,r+.132),e.connect(i).connect(zr),e.start(r),e.stop(r+.136)}}setTimeout(Ud,5200+Math.random()*12300)}async function hx(){return Ve||(Ve=new AudioContext,zr=Ve.createGain(),zr.gain.value=0,zr.connect(Ve.destination),Dd=tf(205,.89),Ld=tf(2260,.59),setTimeout(Ud,840)),ir=!ir,ir&&await Ve.resume(),zr.gain.setTargetAtTime(ir?.4:0,Ve.currentTime,.26),ir}function px(n){if(!ir)return;const t=Math.hypot(wt.x,wt.z);Dd.gain.setTargetAtTime(.24+.074*Math.sin(.58*n),Ve.currentTime,.24),Ld.gain.setTargetAtTime(.081/(.52+.009*t*t),Ve.currentTime,.37)}const Ut=n=>document.querySelector(n),hi=n=>[...document.querySelectorAll(n)],ei=Ut("#map"),Ms=Ut("#guide"),rr=Ut("#hour"),Hs=(n,t)=>Ut(n+" use").setAttribute("href","#"+t);function jl(n,t){n.title=t,n.setAttribute("aria-label",t)}const _t={hour:1010/60,playing:!1,quality:"auto",moved:!0,lighting:!0,instant:!0,keys:new Set,touchX:0,touchY:0,get modal(){return Ms.open||ei.open}};let ef=-1;function No(n){_t.hour=n,_t.lighting=!0;const t=Math.round(n*60);if(t===ef)return;ef=t,rr.value=t;const e=[Math.floor(t/60)%24,t%60].map(r=>("0"+r).slice(-2)).join(":");Ut("time").textContent=e,rr.setAttribute("aria-valuetext",e),Ut(".track").style.setProperty("--elapsed",n/24*100+"%");const i=n<5||n>=18.8?3:n<9?0:n<15.25?1:2;Hs(".reading",["sunrise","sun","sunset","moon"][i]),hi("#presets button").forEach((r,s)=>r.classList.toggle("active",s===i))}function $a(n){_t.playing=n,Hs("#flow",n?"pause":"play"),jl(Ut("#flow"),n?"時間を止める":"時間を進める")}function mx(n){_t.playing&&!_t.modal&&No((_t.hour+n*.22)%24)}let nf;function gx(){const n=fx();Ut("#area").textContent!==n&&(Ut("#area").textContent=n);const t=Ut("#tourBtn");t.hidden=!ie.active&&Dc()!==3;const e=ie.active?"自動歩行を止める":"自動で地下牢へ";Ut("#tourBtn span").textContent!==e&&(Ut("#tourBtn span").textContent=e,Hs("#tourBtn",ie.active?"pause":"play"));const i=!ie.active&&Cc()&&Se.progress===Number(Se.open);if(Ut("#doorActions").hidden=!i,i){lr(),Ut("#peek").hidden=Se.open||wt.x>Ot.x;const r=Ad()?"離れる":"覗く";Ut("#peek span").textContent!==r&&(Ut("#peek span").textContent=r);const s=Se.open?"扉を閉じる":"扉を開ける";Ut("#openDoor span").textContent!==s&&(Ut("#openDoor span").textContent=s)}if(nf!==wt.yaw){nf=wt.yaw,Ut("#dial").setAttribute("transform","rotate("+-wt.yaw*180/vt+" 54 54)");for(let r of hi("#dial text"))r.setAttribute("transform","rotate("+wt.yaw*180/vt+" "+r.getAttribute("x")+" "+r.getAttribute("y")+")")}}function Id(n){return n==="passage"?ix:n==="dome"?nx:Bi.find(t=>t.id===n)}function Nd(n){const t=n===4,e=t?["village","gate","arch","stairs","door"].map(E=>Bi.find(T=>T.id===E)):Bi.filter(E=>E.level===n);hi("#floors button").forEach(E=>E.classList.toggle("selected",+E.dataset.floor===n));const i=n===0,r=n===3,s=[jv,Zv,{w:38,h:51,cx:0,cz:0},Kv,Jv],{w:o,h:a,cx:l,cz:c}=s[n];Ut("#overviewNote").hidden=!t,ei.classList.toggle("cellar",i),ei.classList.toggle("exterior",r),Ut("#map h2").textContent=["地下牢の推定図","城内見取り図","城内見取り図","城門への道","村から地下牢へ"][n],Ut("#outsideNote").hidden=!r,Ut("#insideNote").hidden=n!==1,Ut("#upperNote").hidden=n!==2,Ut("#cellarNote").hidden=!i;let u;t?u=ex(Se.open):r?u=bd():i?u=Md(!1,Se.open):u=Td(n);const f=t||Dc()===n,[d,h]=r?tn(wt.x,wt.z):[wt.x,wt.z],g=wt.yaw+(r?ke.angle:0),_=f?'<g transform="translate('+d+" "+h+") rotate("+g*180/vt+") scale("+o/(i?57:44)+')"><path d="M0 -3.3 L1.6 0 H-1.6Z" fill="#94dcff" stroke="none"/><circle r="1.15" fill="#62bcfb" stroke="white" stroke-width=".28"/></g>':"";let m="",p="";e.forEach((E,T)=>{const y='data-to="'+E.id+'"',R=i&&zo(E.x,E.z),C=E.id==="well"?Ze:Qn.includes(R)||R===Wn?R:E,[L,I]=r&&C!==Ze?tn(C.x,C.z):[C.x,C.z],S=L+(E.id==="door"?.79:E.id==="jail"?1.26:C===Wn?.82:0),M=I,P=50+100*((S-l)/o),O=50+100*(M-c)/a,k=f&&(!i||R===zo(d,h))&&Math.hypot(S-d,M-h)<o*(i?.076:.074),W=k&&n===2?10:0,q=k&&n!==2?' class="nearby"':"";m+="<button "+y+q+' aria-label="'+E.title+'" style="left:'+(P+W)+"%;top:"+O+'%">'+(T+1)+"</button>",p+="<button "+y+q+"><b>0"+(T+1)+"</b>"+E.title+"</button>",n===1&&E.id==="gate"&&(p+='<button data-to="dome"><b aria-hidden="true">↗</b>ドームを見上げる</button><button data-to="passage"><b aria-hidden="true">→</b>中庭へのアーチ</button>')}),Ut("#drawing").innerHTML='<div style="position:relative"><svg viewBox="'+(l-o/2)+" "+(c-a/2)+" "+o+" "+a+'">'+u+_+"</svg>"+m+"</div>",Ut("#places").innerHTML=p+(f?'<div class="legend"><i></i>現在地</div>':"")+(n===2?"":'<div class="legend route">'+(i?"奥への道順":"地下牢への道順")+"</div>")+(t?'<button id="fromVillage">村から自動で歩く</button>':""),t&&(Ut("#fromVillage").onclick=()=>{ei.close(),$l(!0),_t.instant=_t.moved=!0,lr()});for(const E of hi("[data-to]"))E.onclick=()=>{ca(Id(E.dataset.to)),ei.close(),_t.moved=_t.instant=!0,lr()}}function lr(){Ut("#tips").classList.add("dismiss")}function wi(){_t.keys.clear(),_t.touchX=_t.touchY=0,Ut("#stick div").style.transform=""}function So(n=Dc()){wi(),Nd(n),ei.showModal()}const ja=()=>{document.body.classList.toggle("clean"),Ut("#hud").inert=document.body.classList.contains("clean")};function _x(n){const t=Ut("#fillPool");t.onchange=()=>{n(t.checked),_t.moved=_t.instant=!0},t.checked&&n(!0);const e=hi("#quality button"),i=u=>{if(e.some(f=>f.dataset.quality===u)){_t.quality=u;for(const f of e)f.setAttribute("aria-pressed",f.dataset.quality===u);_t.moved=_t.instant=!0}},r="shaki-quality";try{i(localStorage.getItem(r))}catch{}for(const u of e)u.onclick=()=>{i(u.dataset.quality);try{localStorage.setItem(r,_t.quality)}catch{}};No(_t.hour),Ut("#mapBtn").onclick=()=>So(),Ut("#tourBtn").onclick=()=>{ie.active?ie.active=!1:($l(tn(wt.x,wt.z)[1]>=Nn.start),_t.instant=!0),wi(),lr(),_t.moved=!0,Ut("#scene").focus()},Ut("#peek").onclick=()=>{Ju()&&(wi(),_t.instant=_t.moved=!0,Ut("#scene").focus())},Ut("#openDoor").onclick=()=>{rx()&&(wi(),_t.moved=!0,Ut("#scene").focus())},Ut("#help").onclick=()=>{wi(),Ms.showModal()},hi(".close,.back").forEach(u=>u.onclick=()=>u.closest("dialog").close()),hi("dialog").forEach(u=>{u.onclick=f=>{f.target===u&&u.close()},u.onclose=()=>Ut("#scene").focus()}),hi("#floors button").forEach(u=>u.onclick=()=>Nd(+u.dataset.floor)),Ut("#flow").onclick=()=>$a(!_t.playing),rr.oninput=()=>{$a(!1),No(+rr.value/60)},rr.onchange=()=>rr.blur();for(let u of hi("#presets button"))u.onclick=()=>{$a(!1),No(+u.dataset.t)};Ut("#sound").onclick=async()=>{let u=await hx();Hs("#sound",u?"soundOn":"soundOff"),Ut("#sound").setAttribute("aria-pressed",u),jl(Ut("#sound"),u?"環境音をオフ":"環境音をオン")},document.fullscreenEnabled||(Ut("#fullscreen").hidden=!0),Ut("#fullscreen").onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()},document.onfullscreenchange=()=>{Hs("#fullscreen",document.fullscreenElement?"small":"full"),jl(Ut("#fullscreen"),document.fullscreenElement?"全画面を終了":"全画面表示")},window.addEventListener("blur",wi),window.addEventListener("keydown",u=>{u.metaKey||u.ctrlKey||u.altKey||(u.code==="KeyM"&&!Ms.open&&!u.repeat&&(ei.open?ei.close():So()),!_t.modal&&(u.code==="Escape"&&ie.active&&(ie.active=!1,_t.moved=!0),!(ie.active&&(u.code==="KeyF"||u.code==="KeyE"))&&(!u.repeat&&u.code==="KeyF"&&Ut("#peek").click(),!u.repeat&&u.code==="KeyE"&&Ut("#openDoor").click(),u.code==="KeyH"&&!u.repeat&&ja(),u.code==="Escape"&&document.body.classList.contains("clean")&&ja(),u.target!==rr&&/^(Arrow|Key[WASD]|Shift)/.test(u.code)&&(u.preventDefault(),_t.keys.add(u.code),lr()))))}),window.addEventListener("keyup",u=>_t.keys.delete(u.code));const s=Ut("#scene");let o,a=0;s.onpointerdown=u=>{o||(s.focus(),s.setPointerCapture(u.pointerId),o={x:u.clientX,y:u.clientY,id:u.pointerId,dist:0})},s.onpointermove=u=>{if(u.pointerId!==o?.id)return;let f=u.clientX-o.x,d=u.clientY-o.y;(f||d)&&(ie.active=!1);let h=1.52/Math.min(innerHeight,innerWidth);wt.yaw-=f*h,wt.pitch=Je(wt.pitch+d*h,-1.45,1.46),o.x=u.clientX,o.y=u.clientY,o.dist+=Math.hypot(f,d),_t.moved=!0,lr()},s.onpointerup=u=>{if(u.pointerId!==o?.id)return;const f=performance.now();o.dist<5&&(f-a<330?(ja(),a=0):a=f),o=null},s.onlostpointercapture=u=>{u.pointerId===o?.id&&(o=null)};const l=Ut("#stick");l.onpointerdown=u=>{l.setPointerCapture(u.pointerId),l.onpointermove(u)},l.onpointermove=u=>{if(!l.hasPointerCapture(u.pointerId))return;let{x:f,y:d,width:h}=l.getBoundingClientRect(),g=h*.32,_=u.clientX-f-h/2,m=u.clientY-d-h/2,p=Math.max(g,Math.hypot(_,m));_t.touchX=_/p,_t.touchY=-m/p,l.firstElementChild.style.transform="translate("+_*g/p+"px,"+m*g/p+"px)"},l.onlostpointercapture=wi;function c(){const u=location.hash.slice(1),d=new Map([["tour","village"],["entry-map","entrance"],["route-map","village"],["cellar-map","corridor"],["peek","door"]]).get(u)??u,h=Id(d);h&&(Ms.open&&Ms.close(),ei.open&&ei.close(),wi(),u==="tour"?($l(!0),lr()):ca(h),u==="peek"&&Ju(),_t.moved=_t.instant=!0,u==="route-map"?So(4):(u==="entry-map"||u==="cellar-map")&&So())}window.addEventListener("hashchange",c),c()}const Lc=document.querySelector("canvas");function Uc(n){const t=document.querySelector("#loading");document.body.removeAttribute("data-ready"),t.querySelector("span").textContent=n,t.querySelector("div").hidden=!0}Lc.addEventListener("webglcontextlost",n=>{n.preventDefault(),Uc("描画が中断されました。ページを再読み込みしてください。")});Lc.addEventListener("webglcontextcreationerror",()=>Uc("WebGL 2 が利用できるブラウザーで開いてください。"));const He=new M1({canvas:Lc,antialias:!1,powerPreference:"high-performance"}),Fd=He.getContext(),rf=Fd.getExtension("WEBGL_debug_renderer_info"),Ko=/SwiftShader|llvmpipe|software rasterizer/i.test(rf&&Fd.getParameter(rf.UNMASKED_RENDERER_WEBGL));He.toneMapping=pf;He.toneMappingExposure=1.05;const Me=new yn(64,innerWidth/innerHeight,.05,320);Me.layers.enable(1);const vx=new xi(new F(-1.9,-.25,-22.3),new F(1.9,4.65,-21.2)),[sf,of]=dn(ce.x,ce.z),xx=new xi(new F(sf-.83,.3,of-.83),new F(sf+.83,2.68,of+.83)),Mx=new me,yo=new as,Sx=bv(He,Fn,Me),Od=matchMedia("(pointer:coarse)").matches,Zo=Ko||Od,yx=Nv(Ko,Od);let Bd;function Ex(n){const t=Gn.smoothstep(n,Xe-.86,Xe+1.46)*(1-Gn.smoothstep(n,Qr-.46,Qr+1.56)),e=Gn.lerp(Bd,78+11*Gn.smoothstep(wt.pitch,.35,.83),t);Me.fov!==e&&(Me.fov=e,Me.updateProjectionMatrix())}function zd(){Me.aspect=innerWidth/innerHeight,Bd=Gn.clamp(63+Math.max(1.38-Me.aspect,0)*15,63,81),Me.updateProjectionMatrix(),_t.moved=_t.instant=!0}zd();addEventListener("resize",zd);function bx({pixels:n,maxRatio:t}){const e=Math.min(devicePixelRatio,t,Math.sqrt(n/(innerWidth*innerHeight))),i=Math.max(1,Math.floor(innerWidth*e)),r=Math.max(1,Math.floor(innerHeight*e));(i!==He.domElement.width||r!==He.domElement.height)&&He.setSize(i,r,!1)}try{await Promise.all([z1(Zo),yv(He,Zo)])}catch(n){throw Uc("素材を読み込めませんでした。再読み込みしてください。"),n}Q1();ud(()=>{vc(ht,$v),Bv()});H1(Uv,Iv,Lv);const Tx=xv(Zo);iv();ov();ud(()=>vc(ht,av));k1(()=>vc(ht,hv));X1();const Ws=new Lr;Ws.position.set(Ot.x,0,pc);bc.position.copy(Ws.position).negate();Ws.add(bc);Fn.add(Ws);Ev();Mv();_x(Tx);let Ic=!1;window.addEventListener("gamepadconnected",()=>Ic=!0);window.addEventListener("gamepaddisconnected",()=>Ic=!1);let af=performance.now(),lf,Ka=!1,Eo=wt.floor+1.64;const wx=ux();let bo=0;const gs=(n,t)=>_t.keys.has(n)||_t.keys.has(t)?1:0;function Dr(n){if(document.hidden){requestAnimationFrame(Dr);return}const t=Gn.clamp((n-af)*.001,0,Ko?.21:.1);af=n,mx(t),sx(t)&&(_t.moved=!0),Ws.rotation.y=-Math.PI/2*Gn.smoothstep(Se.progress,0,1);let e=gs("KeyW","ArrowUp")-gs("KeyS","ArrowDown")+_t.touchY,i=gs("KeyD","ArrowRight")-gs("KeyA","ArrowLeft")+_t.touchX;if(!_t.modal&&Ic){const u=navigator.getGamepads?.()[0];if(u?.mapping==="standard"){const f=d=>Math.sign(u.axes[d])*Math.max(0,Math.abs(u.axes[d])-.16)/.84;e-=f(1),i+=f(0),(f(2)||f(3))&&(ie.active=!1,wt.yaw+=f(2)*2.29*t,wt.pitch=Gn.clamp(wt.pitch-f(3)*1.75*t,-1.45,1.46),_t.moved=!0)}}(e||i)&&(ie.active=!1);const r=ie.active&&!_t.modal;let s=0;if(r)dx(t),_t.moved=!0;else if(e||i){const u=(gs("ShiftLeft","ShiftRight")?5.4:2.89)*t/Math.max(Math.hypot(e,i),1),f=Math.sin(wt.yaw),d=Math.cos(wt.yaw),{x:h,z:g}=wt;Pd((f*e+d*i)*u,(f*i-d*e)*u),s=Math.hypot(wt.x-h,wt.z-g)}const o=bo;bo=wx(s,t,_t.instant||r),_t.moved||=s>0||bo!==o;const a=wt.floor+1.64;Eo=_t.instant?a:Gn.damp(Eo,a,18,t),Math.abs(Eo-a)>.004&&(_t.moved=!0),px(n*.001);const l=_t.quality==="high"&&!Ko;(l||_t.playing)&&!_t.modal&&(ra.value+=t);const c=l&&!_t.modal&&n-Dr.drawn>45;if(_t.moved||_t.lighting||c){const u=yx(_t.quality);u!==lf&&(V1(u.detail),fd.value=u.effects===2,He.shadowMap.needsUpdate=!0,lf=u);const[f,d]=tn(wt.x,wt.z);Ex(d);const h=d>Xe-.5;if(_t.lighting||h!==ws.outside){const E=_t.playing?Zo?.15:.055:0;ws(_t.hour,He,E,h)}Me.position.set(wt.x,Eo+bo,wt.z),Me.rotation.set(wt.pitch,-wt.yaw,0,"YXZ"),gx(),Me.layers.enable(0),Me.layers.enable(5),Me.updateMatrixWorld(),yo.setFromProjectionMatrix(Mx.multiplyMatrices(Me.projectionMatrix,Me.matrixWorldInverse));const g=yo.intersectsBox(vx);wt.z<-22.5&&!g&&Dr.drawn!==void 0?(Ka||=He.shadowMap.needsUpdate,He.shadowMap.needsUpdate=!1):Ka&&(He.shadowMap.needsUpdate=!0,Ka=!1);const m=d>22||d>0&&Math.abs(f-ce.x)<1.6+(30-d)*.31;d>29||m&&yo.intersectsBox(xx)||He.shadowMap.needsUpdate&&wt.z>-21?Me.layers.enable(3):Me.layers.disable(3),Me.layers.enable(2),wt.z>=0&&wt.floor<1?Me.layers.disable(2):(wt.z>-21||wt.z<-22.5&&!He.shadowMap.needsUpdate)&&(g||(Me.layers.disable(wt.z>-21?2:0),wt.z<=-21&&Me.layers.disable(5))),Me.layers.isEnabled(0)&&(d<29||He.shadowMap.needsUpdate&&!ws.outside)?Me.layers.enable(4):Me.layers.disable(4),q1(Me,yo,He.shadowMap.needsUpdate,d),bx(u),Sx(u),_t.lighting=_t.moved=_t.instant=!1,Dr.drawn=n}requestAnimationFrame(Dr)}Dr(performance.now());requestAnimationFrame(()=>document.body.dataset.ready="true");
