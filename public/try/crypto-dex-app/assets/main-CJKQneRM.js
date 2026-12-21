const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./wire-B_fCRwYh.js","./index-C7VdP_ei.js","./index-BxabbfUj.css"])))=>i.map(i=>d[i]);
import{_ as Qy}from"./index-C7VdP_ei.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const q0="183",e1=0,gm=1,t1=2,Lu=1,n1=2,ic=3,Ko=0,ws=1,_s=2,yr=0,Sa=1,Wn=2,vm=3,xm=4,_v=5,Wr=100,i1=101,s1=102,o1=103,r1=104,a1=200,wv=201,l1=202,c1=203,hd=204,Zu=205,u1=206,h1=207,f1=208,d1=209,p1=210,m1=211,g1=212,v1=213,x1=214,fd=0,dd=1,pd=2,ll=3,md=4,gd=5,vd=6,xd=7,bv=0,y1=1,_1=2,Po=0,Mv=1,Sv=2,Tv=3,Ev=4,Av=5,Cv=6,Rv=7,Pv=300,Ca=301,cl=302,uf=303,hf=304,kh=306,yd=1e3,pr=1001,_d=1002,cs=1003,w1=1004,Kc=1005,Ni=1006,ff=1007,Xr=1008,Ds=1009,Lv=1010,Dv=1011,yc=1012,Y0=1013,jo=1014,fo=1015,Zo=1016,K0=1017,j0=1018,_c=1020,kv=35902,Iv=35899,Fv=1021,Nv=1022,Qs=1023,Er=1026,_a=1027,Z0=1028,J0=1029,ul=1030,Q0=1031,ep=1033,Du=33776,ku=33777,Iu=33778,Fu=33779,wd=35840,bd=35841,Md=35842,Sd=35843,Td=36196,Ed=37492,Ad=37496,Cd=37488,Rd=37489,Pd=37490,Ld=37491,Dd=37808,kd=37809,Id=37810,Fd=37811,Nd=37812,Ud=37813,Od=37814,Bd=37815,zd=37816,Gd=37817,Vd=37818,Hd=37819,Wd=37820,$d=37821,Xd=36492,qd=36494,Yd=36495,Kd=36283,jd=36284,Zd=36285,Jd=36286,b1=3200,Uv=0,M1=1,hr="",Jn="srgb",hl="srgb-linear",Ju="linear",Vn="srgb",Oa=7680,S1=7681,T1=514,Qd=519,E1=512,A1=513,C1=514,tp=515,R1=516,P1=517,np=518,L1=519,ym=35044,_m="300 es",$o=2e3,wc=2001;function D1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Qu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function k1(){const n=Qu("canvas");return n.style.display="block",n}const wm={};function bm(...n){const e="THREE."+n.shift();console.log(e,...n)}function Ov(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qt(...n){n=Ov(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Cn(...n){n=Ov(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function eh(...n){const e=n.join(" ");e in wm||(wm[e]=!0,qt(...n))}function I1(n,e,t){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}const F1={[fd]:dd,[pd]:vd,[md]:xd,[ll]:gd,[dd]:fd,[vd]:pd,[xd]:md,[gd]:ll};class _l{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}}const vs=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Mm=1234567;const ac=Math.PI/180,bc=180/Math.PI;function wl(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vs[n&255]+vs[n>>8&255]+vs[n>>16&255]+vs[n>>24&255]+"-"+vs[e&255]+vs[e>>8&255]+"-"+vs[e>>16&15|64]+vs[e>>24&255]+"-"+vs[t&63|128]+vs[t>>8&255]+"-"+vs[t>>16&255]+vs[t>>24&255]+vs[i&255]+vs[i>>8&255]+vs[i>>16&255]+vs[i>>24&255]).toLowerCase()}function cn(n,e,t){return Math.max(e,Math.min(t,n))}function ip(n,e){return(n%e+e)%e}function N1(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function U1(n,e,t){return n!==e?(t-n)/(e-n):0}function lc(n,e,t){return(1-t)*n+t*e}function O1(n,e,t,i){return lc(n,e,1-Math.exp(-t*i))}function B1(n,e=1){return e-Math.abs(ip(n,e*2)-e)}function z1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function G1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function V1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function H1(n,e){return n+Math.random()*(e-n)}function W1(n){return n*(.5-Math.random())}function $1(n){n!==void 0&&(Mm=n);let e=Mm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function X1(n){return n*ac}function q1(n){return n*bc}function Y1(n){return(n&n-1)===0&&n!==0}function K1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function j1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Z1(n,e,t,i,s){const o=Math.cos,r=Math.sin,a=o(t/2),l=r(t/2),c=o((e+i)/2),h=r((e+i)/2),f=o((e-i)/2),u=r((e-i)/2),p=o((i-e)/2),g=r((i-e)/2);switch(s){case"XYX":n.set(a*h,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*h,a*c);break;default:qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function il(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ss(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const mr={DEG2RAD:ac,RAD2DEG:bc,generateUUID:wl,clamp:cn,euclideanModulo:ip,mapLinear:N1,inverseLerp:U1,lerp:lc,damp:O1,pingpong:B1,smoothstep:z1,smootherstep:G1,randInt:V1,randFloat:H1,randFloatSpread:W1,seededRandom:$1,degToRad:X1,radToDeg:q1,isPowerOfTwo:Y1,ceilPowerOfTwo:K1,floorPowerOfTwo:j1,setQuaternionFromProperEuler:Z1,normalize:Ss,denormalize:il};class ht{constructor(e=0,t=0){ht.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=cn(this.x,e.x,t.x),this.y=cn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=cn(this.x,e,t),this.y=cn(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(cn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(cn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*i-r*s+e.x,this.y=o*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ks{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,o,r,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=o[r+0],p=o[r+1],g=o[r+2],y=o[r+3];if(f!==y||l!==u||c!==p||h!==g){let d=l*u+c*p+h*g+f*y;d<0&&(u=-u,p=-p,g=-g,y=-y,d=-d);let m=1-a;if(d<.9995){const w=Math.acos(d),R=Math.sin(w);m=Math.sin(m*w)/R,a=Math.sin(a*w)/R,l=l*m+u*a,c=c*m+p*a,h=h*m+g*a,f=f*m+y*a}else{l=l*m+u*a,c=c*m+p*a,h=h*m+g*a,f=f*m+y*a;const w=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=w,c*=w,h*=w,f*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,o,r){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=o[r],u=o[r+1],p=o[r+2],g=o[r+3];return e[t]=a*g+h*f+l*p-c*u,e[t+1]=l*g+h*u+c*f-a*p,e[t+2]=c*g+h*p+a*u-l*f,e[t+3]=h*g-a*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(o/2),u=l(i/2),p=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"YZX":this._x=u*h*f+c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f-u*p*g;break;case"XZY":this._x=u*h*f-c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f+u*p*g;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],o=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+a+f;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(o-c)*p,this._z=(r-s)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(o+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(o-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(r-s)/p,this._x=(o+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(cn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,o=e._z,r=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-i*c,this._z=o*h+r*c+i*l-s*a,this._w=r*h-i*a-s*l-o*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,o=e._z,r=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,o=-o,r=-r,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+o*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,i=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*s,this.y=o[1]*t+o[4]*i+o[7]*s,this.z=o[2]*t+o[5]*i+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,o=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*s-a*i),h=2*(a*t-o*s),f=2*(o*i-r*t);return this.x=t+l*c+r*f-a*h,this.y=i+l*h+a*c-o*f,this.z=s+l*f+o*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s,this.y=o[1]*t+o[5]*i+o[9]*s,this.z=o[2]*t+o[6]*i+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=cn(this.x,e.x,t.x),this.y=cn(this.y,e.y,t.y),this.z=cn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=cn(this.x,e,t),this.y=cn(this.y,e,t),this.z=cn(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(cn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return df.copy(this).projectOnVector(e),this.sub(df)}reflect(e){return this.sub(df.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(cn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const df=new I,Sm=new ks;class nn{constructor(e,t,i,s,o,r,a,l,c){nn.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,c)}set(e,t,i,s,o,r,a,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=o,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],p=i[5],g=i[8],y=s[0],d=s[3],m=s[6],w=s[1],R=s[4],A=s[7],N=s[2],M=s[5],b=s[8];return o[0]=r*y+a*w+l*N,o[3]=r*d+a*R+l*M,o[6]=r*m+a*A+l*b,o[1]=c*y+h*w+f*N,o[4]=c*d+h*R+f*M,o[7]=c*m+h*A+f*b,o[2]=u*y+p*w+g*N,o[5]=u*d+p*R+g*M,o[8]=u*m+p*A+g*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*a*c-i*o*h+i*a*l+s*o*c-s*r*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*r-a*c,u=a*l-h*o,p=c*o-r*l,g=t*f+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return e[0]=f*y,e[1]=(s*c-h*i)*y,e[2]=(a*i-s*r)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*o-a*t)*y,e[6]=p*y,e[7]=(i*l-c*t)*y,e[8]=(r*t-i*o)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*a)+r+e,-s*c,s*l,-s*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(pf.makeScale(e,t)),this}rotate(e){return this.premultiply(pf.makeRotation(-e)),this}translate(e,t){return this.premultiply(pf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const pf=new nn,Tm=new nn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Em=new nn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function J1(){const n={enabled:!0,workingColorSpace:hl,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Vn&&(s.r=_r(s.r),s.g=_r(s.g),s.b=_r(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Vn&&(s.r=al(s.r),s.g=al(s.g),s.b=al(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hr?Ju:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return eh("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return eh("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[hl]:{primaries:e,whitePoint:i,transfer:Ju,toXYZ:Tm,fromXYZ:Em,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:e,whitePoint:i,transfer:Vn,toXYZ:Tm,fromXYZ:Em,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),n}const Rn=J1();function _r(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function al(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ba;class Q1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ba===void 0&&(Ba=Qu("canvas")),Ba.width=e.width,Ba.height=e.height;const s=Ba.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ba}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Qu("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=_r(o[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(_r(t[i]/255)*255):t[i]=_r(t[i]);return{data:t,width:e.width,height:e.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let e_=0;class sp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=wl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(mf(s[r].image)):o.push(mf(s[r]))}else o=mf(s);i.url=o}return t||(e.images[this.uuid]=i),i}}function mf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Q1.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}let t_=0;const gf=new I;class ds extends _l{constructor(e=ds.DEFAULT_IMAGE,t=ds.DEFAULT_MAPPING,i=pr,s=pr,o=Ni,r=Xr,a=Qs,l=Ds,c=ds.DEFAULT_ANISOTROPY,h=hr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t_++}),this.uuid=wl(),this.name="",this.source=new sp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gf).x}get height(){return this.source.getSize(gf).y}get depth(){return this.source.getSize(gf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){qt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){qt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yd:e.x=e.x-Math.floor(e.x);break;case pr:e.x=e.x<0?0:1;break;case _d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yd:e.y=e.y-Math.floor(e.y);break;case pr:e.y=e.y<0?0:1;break;case _d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ds.DEFAULT_IMAGE=null;ds.DEFAULT_MAPPING=Pv;ds.DEFAULT_ANISOTROPY=1;class Mi{constructor(e=0,t=0,i=0,s=1){Mi.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,o;const l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],g=l[9],y=l[2],d=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(g+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(c+1)/2,A=(p+1)/2,N=(m+1)/2,M=(h+u)/4,b=(f+y)/4,v=(g+d)/4;return R>A&&R>N?R<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(R),s=M/i,o=b/i):A>N?A<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(A),i=M/s,o=v/s):N<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(N),i=b/o,s=v/o),this.set(i,s,o,t),this}let w=Math.sqrt((d-g)*(d-g)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(d-g)/w,this.y=(f-y)/w,this.z=(u-h)/w,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=cn(this.x,e.x,t.x),this.y=cn(this.y,e.y,t.y),this.z=cn(this.z,e.z,t.z),this.w=cn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=cn(this.x,e,t),this.y=cn(this.y,e,t),this.z=cn(this.z,e,t),this.w=cn(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(cn(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class n_ extends _l{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Mi(0,0,e,t),this.scissorTest=!1,this.viewport=new Mi(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:i.depth},o=new ds(s),r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Ni,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new sp(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class go extends n_{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Bv extends ds{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cs,this.minFilter=cs,this.wrapR=pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class i_ extends ds{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cs,this.minFilter=cs,this.wrapR=pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gn{constructor(e,t,i,s,o,r,a,l,c,h,f,u,p,g,y,d){gn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,l,c,h,f,u,p,g,y,d)}set(e,t,i,s,o,r,a,l,c,h,f,u,p,g,y,d){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=p,m[7]=g,m[11]=y,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gn().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,i=e.elements,s=1/za.setFromMatrixColumn(e,0).length(),o=1/za.setFromMatrixColumn(e,1).length(),r=1/za.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,o=e.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),f=Math.sin(o);if(e.order==="XYZ"){const u=r*h,p=r*f,g=a*h,y=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+g*c,t[5]=u-y*c,t[9]=-a*l,t[2]=y-u*c,t[6]=g+p*c,t[10]=r*l}else if(e.order==="YXZ"){const u=l*h,p=l*f,g=c*h,y=c*f;t[0]=u+y*a,t[4]=g*a-p,t[8]=r*c,t[1]=r*f,t[5]=r*h,t[9]=-a,t[2]=p*a-g,t[6]=y+u*a,t[10]=r*l}else if(e.order==="ZXY"){const u=l*h,p=l*f,g=c*h,y=c*f;t[0]=u-y*a,t[4]=-r*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=r*h,t[9]=y-u*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const u=r*h,p=r*f,g=a*h,y=a*f;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+y,t[1]=l*f,t[5]=y*c+u,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const u=r*l,p=r*c,g=a*l,y=a*c;t[0]=l*h,t[4]=y-u*f,t[8]=g*f+p,t[1]=f,t[5]=r*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*f+g,t[10]=u-y*f}else if(e.order==="XZY"){const u=r*l,p=r*c,g=a*l,y=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+y,t[5]=r*h,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*h,t[10]=y*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s_,e,o_)}lookAt(e,t,i){const s=this.elements;return Hs.subVectors(e,t),Hs.lengthSq()===0&&(Hs.z=1),Hs.normalize(),Nr.crossVectors(i,Hs),Nr.lengthSq()===0&&(Math.abs(i.z)===1?Hs.x+=1e-4:Hs.z+=1e-4,Hs.normalize(),Nr.crossVectors(i,Hs)),Nr.normalize(),jc.crossVectors(Hs,Nr),s[0]=Nr.x,s[4]=jc.x,s[8]=Hs.x,s[1]=Nr.y,s[5]=jc.y,s[9]=Hs.y,s[2]=Nr.z,s[6]=jc.z,s[10]=Hs.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],p=i[13],g=i[2],y=i[6],d=i[10],m=i[14],w=i[3],R=i[7],A=i[11],N=i[15],M=s[0],b=s[4],v=s[8],E=s[12],Z=s[1],U=s[5],J=s[9],ne=s[13],se=s[2],B=s[6],X=s[10],Q=s[14],Me=s[3],he=s[7],_e=s[11],$e=s[15];return o[0]=r*M+a*Z+l*se+c*Me,o[4]=r*b+a*U+l*B+c*he,o[8]=r*v+a*J+l*X+c*_e,o[12]=r*E+a*ne+l*Q+c*$e,o[1]=h*M+f*Z+u*se+p*Me,o[5]=h*b+f*U+u*B+p*he,o[9]=h*v+f*J+u*X+p*_e,o[13]=h*E+f*ne+u*Q+p*$e,o[2]=g*M+y*Z+d*se+m*Me,o[6]=g*b+y*U+d*B+m*he,o[10]=g*v+y*J+d*X+m*_e,o[14]=g*E+y*ne+d*Q+m*$e,o[3]=w*M+R*Z+A*se+N*Me,o[7]=w*b+R*U+A*B+N*he,o[11]=w*v+R*J+A*X+N*_e,o[15]=w*E+R*ne+A*Q+N*$e,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],o=e[12],r=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],p=e[14],g=e[3],y=e[7],d=e[11],m=e[15],w=l*p-c*u,R=a*p-c*f,A=a*u-l*f,N=r*p-c*h,M=r*u-l*h,b=r*f-a*h;return t*(y*w-d*R+m*A)-i*(g*w-d*N+m*M)+s*(g*R-y*N+m*b)-o*(g*A-y*M+d*b)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],p=e[11],g=e[12],y=e[13],d=e[14],m=e[15],w=t*a-i*r,R=t*l-s*r,A=t*c-o*r,N=i*l-s*a,M=i*c-o*a,b=s*c-o*l,v=h*y-f*g,E=h*d-u*g,Z=h*m-p*g,U=f*d-u*y,J=f*m-p*y,ne=u*m-p*d,se=w*ne-R*J+A*U+N*Z-M*E+b*v;if(se===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/se;return e[0]=(a*ne-l*J+c*U)*B,e[1]=(s*J-i*ne-o*U)*B,e[2]=(y*b-d*M+m*N)*B,e[3]=(u*M-f*b-p*N)*B,e[4]=(l*Z-r*ne-c*E)*B,e[5]=(t*ne-s*Z+o*E)*B,e[6]=(d*A-g*b-m*R)*B,e[7]=(h*b-u*A+p*R)*B,e[8]=(r*J-a*Z+c*v)*B,e[9]=(i*Z-t*J-o*v)*B,e[10]=(g*M-y*A+m*w)*B,e[11]=(f*A-h*M-p*w)*B,e[12]=(a*E-r*U-l*v)*B,e[13]=(t*U-i*E+s*v)*B,e[14]=(y*R-g*N-d*w)*B,e[15]=(h*N-f*R+u*w)*B,this}scale(e){const t=this.elements,i=e.x,s=e.y,o=e.z;return t[0]*=i,t[4]*=s,t[8]*=o,t[1]*=i,t[5]*=s,t[9]*=o,t[2]*=i,t[6]*=s,t[10]*=o,t[3]*=i,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),o=1-i,r=e.x,a=e.y,l=e.z,c=o*r,h=o*a;return this.set(c*r+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,o,r){return this.set(1,i,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,c=o+o,h=r+r,f=a+a,u=o*c,p=o*h,g=o*f,y=r*h,d=r*f,m=a*f,w=l*c,R=l*h,A=l*f,N=i.x,M=i.y,b=i.z;return s[0]=(1-(y+m))*N,s[1]=(p+A)*N,s[2]=(g-R)*N,s[3]=0,s[4]=(p-A)*M,s[5]=(1-(u+m))*M,s[6]=(d+w)*M,s[7]=0,s[8]=(g+R)*b,s[9]=(d-w)*b,s[10]=(1-(u+y))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const o=this.determinant();if(o===0)return i.set(1,1,1),t.identity(),this;let r=za.set(s[0],s[1],s[2]).length();const a=za.set(s[4],s[5],s[6]).length(),l=za.set(s[8],s[9],s[10]).length();o<0&&(r=-r),_o.copy(this);const c=1/r,h=1/a,f=1/l;return _o.elements[0]*=c,_o.elements[1]*=c,_o.elements[2]*=c,_o.elements[4]*=h,_o.elements[5]*=h,_o.elements[6]*=h,_o.elements[8]*=f,_o.elements[9]*=f,_o.elements[10]*=f,t.setFromRotationMatrix(_o),i.x=r,i.y=a,i.z=l,this}makePerspective(e,t,i,s,o,r,a=$o,l=!1){const c=this.elements,h=2*o/(t-e),f=2*o/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s);let g,y;if(l)g=o/(r-o),y=r*o/(r-o);else if(a===$o)g=-(r+o)/(r-o),y=-2*r*o/(r-o);else if(a===wc)g=-r/(r-o),y=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,o,r,a=$o,l=!1){const c=this.elements,h=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s);let g,y;if(l)g=1/(r-o),y=r/(r-o);else if(a===$o)g=-2/(r-o),y=-(r+o)/(r-o);else if(a===wc)g=-1/(r-o),y=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const za=new I,_o=new gn,s_=new I(0,0,0),o_=new I(1,1,1),Nr=new I,jc=new I,Hs=new I,Am=new gn,Cm=new ks;class bs{constructor(e=0,t=0,i=0,s=bs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-cn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(cn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-cn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(cn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-cn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,p),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Am.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Am,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cm.setFromEuler(this),this.setFromQuaternion(Cm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bs.DEFAULT_ORDER="XYZ";class op{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let r_=0;const Rm=new I,Ga=new ks,nr=new gn,Zc=new I,Bl=new I,a_=new I,l_=new ks,Pm=new I(1,0,0),Lm=new I(0,1,0),Dm=new I(0,0,1),km={type:"added"},c_={type:"removed"},Va={type:"childadded",child:null},vf={type:"childremoved",child:null};class ps extends _l{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r_++}),this.uuid=wl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ps.DEFAULT_UP.clone();const e=new I,t=new bs,i=new ks,s=new I(1,1,1);function o(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gn},normalMatrix:{value:new nn}}),this.matrix=new gn,this.matrixWorld=new gn,this.matrixAutoUpdate=ps.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ps.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new op,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ga.setFromAxisAngle(e,t),this.quaternion.multiply(Ga),this}rotateOnWorldAxis(e,t){return Ga.setFromAxisAngle(e,t),this.quaternion.premultiply(Ga),this}rotateX(e){return this.rotateOnAxis(Pm,e)}rotateY(e){return this.rotateOnAxis(Lm,e)}rotateZ(e){return this.rotateOnAxis(Dm,e)}translateOnAxis(e,t){return Rm.copy(e).applyQuaternion(this.quaternion),this.position.add(Rm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pm,e)}translateY(e){return this.translateOnAxis(Lm,e)}translateZ(e){return this.translateOnAxis(Dm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Zc.copy(e):Zc.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Bl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(Bl,Zc,this.up):nr.lookAt(Zc,Bl,this.up),this.quaternion.setFromRotationMatrix(nr),s&&(nr.extractRotation(s.matrixWorld),Ga.setFromRotationMatrix(nr),this.quaternion.premultiply(Ga.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Cn("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(km),Va.child=e,this.dispatchEvent(Va),Va.child=null):Cn("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(c_),vf.child=e,this.dispatchEvent(vf),vf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(km),Va.child=e,this.dispatchEvent(Va),Va.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bl,e,a_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bl,l_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*i-o[8]*s,o[13]+=i-o[1]*t-o[5]*i-o[9]*s,o[14]+=s-o[2]*t-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];o(e.shapes,f)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),f=r(e.shapes),u=r(e.skeletons),p=r(e.animations),g=r(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}ps.DEFAULT_UP=new I(0,1,0);ps.DEFAULT_MATRIX_AUTO_UPDATE=!0;ps.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Cs extends ps{constructor(){super(),this.isGroup=!0,this.type="Group"}}const u_={type:"move"};class xf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const y of e.hand.values()){const d=t.getJointPose(y,i),m=this._getHandJoint(c,y);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(u_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Cs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const zv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ur={h:0,s:0,l:0},Jc={h:0,s:0,l:0};function yf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ce{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rn.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Rn.workingColorSpace){return this.r=e,this.g=t,this.b=i,Rn.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Rn.workingColorSpace){if(e=ip(e,1),t=cn(t,0,1),i=cn(i,0,1),t===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+t):i+t-i*t,r=2*i-o;this.r=yf(r,o,e+1/3),this.g=yf(r,o,e),this.b=yf(r,o,e-1/3)}return Rn.colorSpaceToWorking(this,s),this}setStyle(e,t=Jn){function i(o){o!==void 0&&parseFloat(o)<1&&qt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:qt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);qt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jn){const i=zv[e.toLowerCase()];return i!==void 0?this.setHex(i,t):qt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}copyLinearToSRGB(e){return this.r=al(e.r),this.g=al(e.g),this.b=al(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jn){return Rn.workingToColorSpace(xs.copy(this),e),Math.round(cn(xs.r*255,0,255))*65536+Math.round(cn(xs.g*255,0,255))*256+Math.round(cn(xs.b*255,0,255))}getHexString(e=Jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rn.workingColorSpace){Rn.workingToColorSpace(xs.copy(this),t);const i=xs.r,s=xs.g,o=xs.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const f=r-a;switch(c=h<=.5?f/(r+a):f/(2-r-a),r){case i:l=(s-o)/f+(s<o?6:0);break;case s:l=(o-i)/f+2;break;case o:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Rn.workingColorSpace){return Rn.workingToColorSpace(xs.copy(this),t),e.r=xs.r,e.g=xs.g,e.b=xs.b,e}getStyle(e=Jn){Rn.workingToColorSpace(xs.copy(this),e);const t=xs.r,i=xs.g,s=xs.b;return e!==Jn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ur),this.setHSL(Ur.h+e,Ur.s+t,Ur.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ur),e.getHSL(Jc);const i=lc(Ur.h,Jc.h,t),s=lc(Ur.s,Jc.s,t),o=lc(Ur.l,Jc.l,t);return this.setHSL(i,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*s,this.g=o[1]*t+o[4]*i+o[7]*s,this.b=o[2]*t+o[5]*i+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xs=new Ce;Ce.NAMES=zv;class Qr extends ps{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bs,this.environmentIntensity=1,this.environmentRotation=new bs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const wo=new I,ir=new I,_f=new I,sr=new I,Ha=new I,Wa=new I,Im=new I,wf=new I,bf=new I,Mf=new I,Sf=new Mi,Tf=new Mi,Ef=new Mi;class So{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),wo.subVectors(e,t),s.cross(wo);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,i,s,o){wo.subVectors(s,t),ir.subVectors(i,t),_f.subVectors(e,t);const r=wo.dot(wo),a=wo.dot(ir),l=wo.dot(_f),c=ir.dot(ir),h=ir.dot(_f),f=r*c-a*a;if(f===0)return o.set(0,0,0),null;const u=1/f,p=(c*l-a*h)*u,g=(r*h-a*l)*u;return o.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,sr)===null?!1:sr.x>=0&&sr.y>=0&&sr.x+sr.y<=1}static getInterpolation(e,t,i,s,o,r,a,l){return this.getBarycoord(e,t,i,s,sr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,sr.x),l.addScaledVector(r,sr.y),l.addScaledVector(a,sr.z),l)}static getInterpolatedAttribute(e,t,i,s,o,r){return Sf.setScalar(0),Tf.setScalar(0),Ef.setScalar(0),Sf.fromBufferAttribute(e,t),Tf.fromBufferAttribute(e,i),Ef.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Sf,o.x),r.addScaledVector(Tf,o.y),r.addScaledVector(Ef,o.z),r}static isFrontFacing(e,t,i,s){return wo.subVectors(i,t),ir.subVectors(e,t),wo.cross(ir).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wo.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),wo.cross(ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return So.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return So.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,o){return So.getInterpolation(e,this.a,this.b,this.c,t,i,s,o)}containsPoint(e){return So.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return So.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,o=this.c;let r,a;Ha.subVectors(s,i),Wa.subVectors(o,i),wf.subVectors(e,i);const l=Ha.dot(wf),c=Wa.dot(wf);if(l<=0&&c<=0)return t.copy(i);bf.subVectors(e,s);const h=Ha.dot(bf),f=Wa.dot(bf);if(h>=0&&f<=h)return t.copy(s);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(i).addScaledVector(Ha,r);Mf.subVectors(e,o);const p=Ha.dot(Mf),g=Wa.dot(Mf);if(g>=0&&p<=g)return t.copy(o);const y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Wa,a);const d=h*g-p*f;if(d<=0&&f-h>=0&&p-g>=0)return Im.subVectors(o,s),a=(f-h)/(f-h+(p-g)),t.copy(s).addScaledVector(Im,a);const m=1/(d+y+u);return r=y*m,a=u*m,t.copy(i).addScaledVector(Ha,r).addScaledVector(Wa,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Da{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(bo.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(bo.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=bo.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,bo):bo.fromBufferAttribute(o,r),bo.applyMatrix4(e.matrixWorld),this.expandByPoint(bo);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qc.copy(i.boundingBox)),Qc.applyMatrix4(e.matrixWorld),this.union(Qc)}const s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bo),bo.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zl),eu.subVectors(this.max,zl),$a.subVectors(e.a,zl),Xa.subVectors(e.b,zl),qa.subVectors(e.c,zl),Or.subVectors(Xa,$a),Br.subVectors(qa,Xa),ra.subVectors($a,qa);let t=[0,-Or.z,Or.y,0,-Br.z,Br.y,0,-ra.z,ra.y,Or.z,0,-Or.x,Br.z,0,-Br.x,ra.z,0,-ra.x,-Or.y,Or.x,0,-Br.y,Br.x,0,-ra.y,ra.x,0];return!Af(t,$a,Xa,qa,eu)||(t=[1,0,0,0,1,0,0,0,1],!Af(t,$a,Xa,qa,eu))?!1:(tu.crossVectors(Or,Br),t=[tu.x,tu.y,tu.z],Af(t,$a,Xa,qa,eu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bo).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bo).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(or[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),or[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),or[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),or[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),or[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),or[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),or[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),or[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(or),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const or=[new I,new I,new I,new I,new I,new I,new I,new I],bo=new I,Qc=new Da,$a=new I,Xa=new I,qa=new I,Or=new I,Br=new I,ra=new I,zl=new I,eu=new I,tu=new I,aa=new I;function Af(n,e,t,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){aa.fromArray(n,o);const a=s.x*Math.abs(aa.x)+s.y*Math.abs(aa.y)+s.z*Math.abs(aa.z),l=e.dot(aa),c=t.dot(aa),h=i.dot(aa);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Di=new I,nu=new ht;let h_=0;class xi{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:h_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ym,this.updateRanges=[],this.gpuType=fo,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)nu.fromBufferAttribute(this,t),nu.applyMatrix3(e),this.setXY(t,nu.x,nu.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Di.fromBufferAttribute(this,t),Di.applyMatrix3(e),this.setXYZ(t,Di.x,Di.y,Di.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Di.fromBufferAttribute(this,t),Di.applyMatrix4(e),this.setXYZ(t,Di.x,Di.y,Di.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Di.fromBufferAttribute(this,t),Di.applyNormalMatrix(e),this.setXYZ(t,Di.x,Di.y,Di.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Di.fromBufferAttribute(this,t),Di.transformDirection(e),this.setXYZ(t,Di.x,Di.y,Di.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=il(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ss(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=il(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ss(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=il(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ss(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=il(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ss(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=il(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ss(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ss(t,this.array),i=Ss(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Ss(t,this.array),i=Ss(i,this.array),s=Ss(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e*=this.itemSize,this.normalized&&(t=Ss(t,this.array),i=Ss(i,this.array),s=Ss(s,this.array),o=Ss(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ym&&(e.usage=this.usage),e}}class Gv extends xi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Vv extends xi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class En extends xi{constructor(e,t,i){super(new Float32Array(e),t,i)}}const f_=new Da,Gl=new I,Cf=new I;class bl{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):f_.setFromPoints(e).getCenter(i);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gl.subVectors(e,this.center);const t=Gl.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Gl,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gl.copy(e.center).add(Cf)),this.expandByPoint(Gl.copy(e.center).sub(Cf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let d_=0;const so=new gn,Rf=new ps,Ya=new I,Ws=new Da,Vl=new Da,$i=new I;class yi extends _l{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d_++}),this.uuid=wl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(D1(e)?Vv:Gv)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new nn().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return so.makeRotationFromQuaternion(e),this.applyMatrix4(so),this}rotateX(e){return so.makeRotationX(e),this.applyMatrix4(so),this}rotateY(e){return so.makeRotationY(e),this.applyMatrix4(so),this}rotateZ(e){return so.makeRotationZ(e),this.applyMatrix4(so),this}translate(e,t,i){return so.makeTranslation(e,t,i),this.applyMatrix4(so),this}scale(e,t,i){return so.makeScale(e,t,i),this.applyMatrix4(so),this}lookAt(e){return Rf.lookAt(e),Rf.updateMatrix(),this.applyMatrix4(Rf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ya).negate(),this.translate(Ya.x,Ya.y,Ya.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,o=e.length;s<o;s++){const r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new En(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Da);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Cn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const o=t[i];Ws.setFromBufferAttribute(o),this.morphTargetsRelative?($i.addVectors(this.boundingBox.min,Ws.min),this.boundingBox.expandByPoint($i),$i.addVectors(this.boundingBox.max,Ws.max),this.boundingBox.expandByPoint($i)):(this.boundingBox.expandByPoint(Ws.min),this.boundingBox.expandByPoint(Ws.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Cn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Cn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(Ws.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){const a=t[o];Vl.setFromBufferAttribute(a),this.morphTargetsRelative?($i.addVectors(Ws.min,Vl.min),Ws.expandByPoint($i),$i.addVectors(Ws.max,Vl.max),Ws.expandByPoint($i)):(Ws.expandByPoint(Vl.min),Ws.expandByPoint(Vl.max))}Ws.getCenter(i);let s=0;for(let o=0,r=e.count;o<r;o++)$i.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared($i));if(t)for(let o=0,r=t.length;o<r;o++){const a=t[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$i.fromBufferAttribute(a,c),l&&(Ya.fromBufferAttribute(e,c),$i.add(Ya)),s=Math.max(s,i.distanceToSquared($i))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Cn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Cn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xi(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let v=0;v<i.count;v++)a[v]=new I,l[v]=new I;const c=new I,h=new I,f=new I,u=new ht,p=new ht,g=new ht,y=new I,d=new I;function m(v,E,Z){c.fromBufferAttribute(i,v),h.fromBufferAttribute(i,E),f.fromBufferAttribute(i,Z),u.fromBufferAttribute(o,v),p.fromBufferAttribute(o,E),g.fromBufferAttribute(o,Z),h.sub(c),f.sub(c),p.sub(u),g.sub(u);const U=1/(p.x*g.y-g.x*p.y);isFinite(U)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(U),d.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(U),a[v].add(y),a[E].add(y),a[Z].add(y),l[v].add(d),l[E].add(d),l[Z].add(d))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let v=0,E=w.length;v<E;++v){const Z=w[v],U=Z.start,J=Z.count;for(let ne=U,se=U+J;ne<se;ne+=3)m(e.getX(ne+0),e.getX(ne+1),e.getX(ne+2))}const R=new I,A=new I,N=new I,M=new I;function b(v){N.fromBufferAttribute(s,v),M.copy(N);const E=a[v];R.copy(E),R.sub(N.multiplyScalar(N.dot(E))).normalize(),A.crossVectors(M,E);const U=A.dot(l[v])<0?-1:1;r.setXYZW(v,R.x,R.y,R.z,U)}for(let v=0,E=w.length;v<E;++v){const Z=w[v],U=Z.start,J=Z.count;for(let ne=U,se=U+J;ne<se;ne+=3)b(e.getX(ne+0)),b(e.getX(ne+1)),b(e.getX(ne+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const s=new I,o=new I,r=new I,a=new I,l=new I,c=new I,h=new I,f=new I;if(e)for(let u=0,p=e.count;u<p;u+=3){const g=e.getX(u+0),y=e.getX(u+1),d=e.getX(u+2);s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,y),r.fromBufferAttribute(t,d),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,d),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),o.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)$i.fromBufferAttribute(e,t),$i.normalize(),e.setXYZ(t,$i.x,$i.y,$i.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h);let p=0,g=0;for(let y=0,d=l.length;y<d;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let m=0;m<h;m++)u[g++]=c[p++]}return new xi(u,h,f)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new yi,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,f=c.length;h<f;h++){const u=c[h],p=e(u,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const o=e.morphAttributes;for(const c in o){const h=[],f=o[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let p_=0;class Ml extends _l{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=wl(),this.name="",this.type="Material",this.blending=Sa,this.side=Ko,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hd,this.blendDst=Zu,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=ll,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oa,this.stencilZFail=Oa,this.stencilZPass=Oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){qt(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){qt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Sa&&(i.blending=this.blending),this.side!==Ko&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==hd&&(i.blendSrc=this.blendSrc),this.blendDst!==Zu&&(i.blendDst=this.blendDst),this.blendEquation!==Wr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ll&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oa&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Oa&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Oa&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(t){const o=s(e.textures),r=s(e.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const rr=new I,Pf=new I,iu=new I,zr=new I,Lf=new I,su=new I,Df=new I;class rp{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=rr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rr.copy(this.origin).addScaledVector(this.direction,t),rr.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Pf.copy(e).add(t).multiplyScalar(.5),iu.copy(t).sub(e).normalize(),zr.copy(this.origin).sub(Pf);const o=e.distanceTo(t)*.5,r=-this.direction.dot(iu),a=zr.dot(this.direction),l=-zr.dot(iu),c=zr.lengthSq(),h=Math.abs(1-r*r);let f,u,p,g;if(h>0)if(f=r*l-a,u=r*a-l,g=o*h,f>=0)if(u>=-g)if(u<=g){const y=1/h;f*=y,u*=y,p=f*(f+r*u+2*a)+u*(r*f+u+2*l)+c}else u=o,f=Math.max(0,-(r*u+a)),p=-f*f+u*(u+2*l)+c;else u=-o,f=Math.max(0,-(r*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-r*o+a)),u=f>0?-o:Math.min(Math.max(-o,-l),o),p=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-o,-l),o),p=u*(u+2*l)+c):(f=Math.max(0,-(r*o+a)),u=f>0?o:Math.min(Math.max(-o,-l),o),p=-f*f+u*(u+2*l)+c);else u=r>0?-o:o,f=Math.max(0,-(r*u+a)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Pf).addScaledVector(iu,u),p}intersectSphere(e,t){rr.subVectors(e.center,this.origin);const i=rr.dot(this.direction),s=rr.dot(rr)-i*i,o=e.radius*e.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(o=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(o=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,rr)!==null}intersectTriangle(e,t,i,s,o){Lf.subVectors(t,e),su.subVectors(i,e),Df.crossVectors(Lf,su);let r=this.direction.dot(Df),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;zr.subVectors(this.origin,e);const l=a*this.direction.dot(su.crossVectors(zr,su));if(l<0)return null;const c=a*this.direction.dot(Lf.cross(zr));if(c<0||l+c>r)return null;const h=-a*zr.dot(Df);return h<0?null:this.at(h/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _n extends Ml{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bs,this.combine=bv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Fm=new gn,la=new rp,ou=new bl,Nm=new I,ru=new I,au=new I,lu=new I,kf=new I,cu=new I,Um=new I,uu=new I;class wt extends ps{constructor(e=new yi,t=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(o&&a){cu.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],f=o[l];h!==0&&(kf.fromBufferAttribute(f,e),r?cu.addScaledVector(kf,h):cu.addScaledVector(kf.sub(t),h))}t.add(cu)}return t}raycast(e,t){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ou.copy(i.boundingSphere),ou.applyMatrix4(o),la.copy(e.ray).recast(e.near),!(ou.containsPoint(la.origin)===!1&&(la.intersectSphere(ou,Nm)===null||la.origin.distanceToSquared(Nm)>(e.far-e.near)**2))&&(Fm.copy(o).invert(),la.copy(e.ray).applyMatrix4(Fm),!(i.boundingBox!==null&&la.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,la)))}_computeIntersections(e,t,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,f=o.attributes.normal,u=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,y=u.length;g<y;g++){const d=u[g],m=r[d.materialIndex],w=Math.max(d.start,p.start),R=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let A=w,N=R;A<N;A+=3){const M=a.getX(A),b=a.getX(A+1),v=a.getX(A+2);s=hu(this,m,e,i,c,h,f,M,b,v),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let d=g,m=y;d<m;d+=3){const w=a.getX(d),R=a.getX(d+1),A=a.getX(d+2);s=hu(this,r,e,i,c,h,f,w,R,A),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,y=u.length;g<y;g++){const d=u[g],m=r[d.materialIndex],w=Math.max(d.start,p.start),R=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let A=w,N=R;A<N;A+=3){const M=A,b=A+1,v=A+2;s=hu(this,m,e,i,c,h,f,M,b,v),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let d=g,m=y;d<m;d+=3){const w=d,R=d+1,A=d+2;s=hu(this,r,e,i,c,h,f,w,R,A),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}}function m_(n,e,t,i,s,o,r,a){let l;if(e.side===ws?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,e.side===Ko,a),l===null)return null;uu.copy(a),uu.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(uu);return c<t.near||c>t.far?null:{distance:c,point:uu.clone(),object:n}}function hu(n,e,t,i,s,o,r,a,l,c){n.getVertexPosition(a,ru),n.getVertexPosition(l,au),n.getVertexPosition(c,lu);const h=m_(n,e,t,i,ru,au,lu,Um);if(h){const f=new I;So.getBarycoord(Um,ru,au,lu,f),s&&(h.uv=So.getInterpolatedAttribute(s,a,l,c,f,new ht)),o&&(h.uv1=So.getInterpolatedAttribute(o,a,l,c,f,new ht)),r&&(h.normal=So.getInterpolatedAttribute(r,a,l,c,f,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new I,materialIndex:0};So.getNormal(ru,au,lu,u.normal),h.face=u,h.barycoord=f}return h}class Ih extends ds{constructor(e=null,t=1,i=1,s,o,r,a,l,c=cs,h=cs,f,u){super(null,r,a,l,c,h,s,o,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jn extends xi{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ka=new gn,Om=new gn,fu=[],Bm=new Da,g_=new gn,Hl=new wt,Wl=new bl;class Hn extends wt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jn(new Float32Array(i*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,g_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Da),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ka),Bm.copy(e.boundingBox).applyMatrix4(Ka),this.boundingBox.union(Bm)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bl),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ka),Wl.copy(e.boundingSphere).applyMatrix4(Ka),this.boundingSphere.union(Wl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=e*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Hl.geometry=this.geometry,Hl.material=this.material,Hl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wl.copy(this.boundingSphere),Wl.applyMatrix4(i),e.ray.intersectsSphere(Wl)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Ka),Om.multiplyMatrices(i,Ka),Hl.matrixWorld=Om,Hl.raycast(e,fu);for(let r=0,a=fu.length;r<a;r++){const l=fu[r];l.instanceId=o,l.object=this,t.push(l)}fu.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new jn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ih(new Float32Array(s*this.count),s,this.count,Z0,fo));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*e;o[l]=a,o.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const If=new I,v_=new I,x_=new nn;class ma{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=If.subVectors(i,t).cross(v_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(If),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||x_.getNormalMatrix(e),s=this.coplanarPoint(If).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ca=new bl,y_=new ht(.5,.5),du=new I;class ap{constructor(e=new ma,t=new ma,i=new ma,s=new ma,o=new ma,r=new ma){this.planes=[e,t,i,s,o,r]}set(e,t,i,s,o,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=$o,i=!1){const s=this.planes,o=e.elements,r=o[0],a=o[1],l=o[2],c=o[3],h=o[4],f=o[5],u=o[6],p=o[7],g=o[8],y=o[9],d=o[10],m=o[11],w=o[12],R=o[13],A=o[14],N=o[15];if(s[0].setComponents(c-r,p-h,m-g,N-w).normalize(),s[1].setComponents(c+r,p+h,m+g,N+w).normalize(),s[2].setComponents(c+a,p+f,m+y,N+R).normalize(),s[3].setComponents(c-a,p-f,m-y,N-R).normalize(),i)s[4].setComponents(l,u,d,A).normalize(),s[5].setComponents(c-l,p-u,m-d,N-A).normalize();else if(s[4].setComponents(c-l,p-u,m-d,N-A).normalize(),t===$o)s[5].setComponents(c+l,p+u,m+d,N+A).normalize();else if(t===wc)s[5].setComponents(l,u,d,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ca.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ca.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ca)}intersectsSprite(e){ca.center.set(0,0,0);const t=y_.distanceTo(e.center);return ca.radius=.7071067811865476+t,ca.applyMatrix4(e.matrixWorld),this.intersectsSphere(ca)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(du.x=s.normal.x>0?e.max.x:e.min.x,du.y=s.normal.y>0?e.max.y:e.min.y,du.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(du)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class __ extends Ml{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const zm=new gn,e0=new rp,pu=new bl,mu=new I;class Ff extends ps{constructor(e=new yi,t=new __){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pu.copy(i.boundingSphere),pu.applyMatrix4(s),pu.radius+=o,e.ray.intersectsSphere(pu)===!1)return;zm.copy(s).invert(),e0.copy(e.ray).applyMatrix4(zm);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const u=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let g=u,y=p;g<y;g++){const d=c.getX(g);mu.fromBufferAttribute(f,d),Gm(mu,d,l,s,e,t,this)}}else{const u=Math.max(0,r.start),p=Math.min(f.count,r.start+r.count);for(let g=u,y=p;g<y;g++)mu.fromBufferAttribute(f,g),Gm(mu,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Gm(n,e,t,i,s,o,r){const a=e0.distanceSqToPoint(n);if(a<t){const l=new I;e0.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Hv extends ds{constructor(e=[],t=Ca,i,s,o,r,a,l,c,h){super(e,t,i,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class uo extends ds{constructor(e,t,i,s,o,r,a,l,c){super(e,t,i,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mc extends ds{constructor(e,t,i=jo,s,o,r,a=cs,l=cs,c,h=Er,f=1){if(h!==Er&&h!==_a)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:f};super(u,s,o,r,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class w_ extends Mc{constructor(e,t=jo,i=Ca,s,o,r=cs,a=cs,l,c=Er){const h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,s,o,r,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Wv extends ds{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ls extends yi{constructor(e=1,t=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],f=[];let u=0,p=0;g("z","y","x",-1,-1,i,t,e,r,o,0),g("z","y","x",1,-1,i,t,-e,r,o,1),g("x","z","y",1,1,e,i,t,s,r,2),g("x","z","y",1,-1,e,i,-t,s,r,3),g("x","y","z",1,-1,e,t,i,s,o,4),g("x","y","z",-1,-1,e,t,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new En(c,3)),this.setAttribute("normal",new En(h,3)),this.setAttribute("uv",new En(f,2));function g(y,d,m,w,R,A,N,M,b,v,E){const Z=A/b,U=N/v,J=A/2,ne=N/2,se=M/2,B=b+1,X=v+1;let Q=0,Me=0;const he=new I;for(let _e=0;_e<X;_e++){const $e=_e*U-ne;for(let je=0;je<B;je++){const Se=je*Z-J;he[y]=Se*w,he[d]=$e*R,he[m]=se,c.push(he.x,he.y,he.z),he[y]=0,he[d]=0,he[m]=M>0?1:-1,h.push(he.x,he.y,he.z),f.push(je/b),f.push(1-_e/v),Q+=1}}for(let _e=0;_e<v;_e++)for(let $e=0;$e<b;$e++){const je=u+$e+B*_e,Se=u+$e+B*(_e+1),ft=u+($e+1)+B*(_e+1),nt=u+($e+1)+B*_e;l.push(je,Se,nt),l.push(Se,ft,nt),Me+=6}a.addGroup(p,Me,E),p+=Me,u+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ls(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class cc extends yi{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const o=[],r=[],a=[],l=[],c=new I,h=new ht;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){const p=i+f/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[u]/e+1)/2,h.y=(r[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new En(r,3)),this.setAttribute("normal",new En(a,3)),this.setAttribute("uv",new En(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ra extends yi{constructor(e=1,t=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const h=[],f=[],u=[],p=[];let g=0;const y=[],d=i/2;let m=0;w(),r===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new En(f,3)),this.setAttribute("normal",new En(u,3)),this.setAttribute("uv",new En(p,2));function w(){const A=new I,N=new I;let M=0;const b=(t-e)/i;for(let v=0;v<=o;v++){const E=[],Z=v/o,U=Z*(t-e)+e;for(let J=0;J<=s;J++){const ne=J/s,se=ne*l+a,B=Math.sin(se),X=Math.cos(se);N.x=U*B,N.y=-Z*i+d,N.z=U*X,f.push(N.x,N.y,N.z),A.set(B,b,X).normalize(),u.push(A.x,A.y,A.z),p.push(ne,1-Z),E.push(g++)}y.push(E)}for(let v=0;v<s;v++)for(let E=0;E<o;E++){const Z=y[E][v],U=y[E+1][v],J=y[E+1][v+1],ne=y[E][v+1];(e>0||E!==0)&&(h.push(Z,U,ne),M+=3),(t>0||E!==o-1)&&(h.push(U,J,ne),M+=3)}c.addGroup(m,M,0),m+=M}function R(A){const N=g,M=new ht,b=new I;let v=0;const E=A===!0?e:t,Z=A===!0?1:-1;for(let J=1;J<=s;J++)f.push(0,d*Z,0),u.push(0,Z,0),p.push(.5,.5),g++;const U=g;for(let J=0;J<=s;J++){const se=J/s*l+a,B=Math.cos(se),X=Math.sin(se);b.x=E*X,b.y=d*Z,b.z=E*B,f.push(b.x,b.y,b.z),u.push(0,Z,0),M.x=B*.5+.5,M.y=X*.5*Z+.5,p.push(M.x,M.y),g++}for(let J=0;J<s;J++){const ne=N+J,se=U+J;A===!0?h.push(se,se+1,ne):h.push(se+1,se,ne),v+=3}c.addGroup(m,v,A===!0?1:2),m+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ra(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Pr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),o+=i.distanceTo(s),t.push(o),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const o=i.length;let r;t?r=t:r=e*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(o-1);const h=i[s],u=i[s+1]-h,p=(r-h)/u;return(s+p)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=t||(r.isVector2?new ht:new I);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new I,s=[],o=[],r=[],a=new I,l=new gn;for(let p=0;p<=e;p++){const g=p/e;s[p]=this.getTangentAt(g,new I)}o[0]=new I,r[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let p=1;p<=e;p++){if(o[p]=o[p-1].clone(),r[p]=r[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(cn(s[p-1].dot(s[p]),-1,1));o[p].applyMatrix4(l.makeRotationAxis(a,g))}r[p].crossVectors(s[p],o[p])}if(t===!0){let p=Math.acos(cn(o[0].dot(o[e]),-1,1));p/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(p=-p);for(let g=1;g<=e;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class $v extends Pr{constructor(e=0,t=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ht){const i=t,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+e*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class b_ extends $v{constructor(e,t,i,s,o,r){super(e,t,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function lp(){let n=0,e=0,t=0,i=0;function s(o,r,a,l){n=o,e=a,t=-3*o+3*r-2*a-l,i=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,f){let u=(r-o)/c-(a-o)/(c+h)+(a-r)/h,p=(a-r)/h-(l-r)/(h+f)+(l-a)/f;u*=h,p*=h,s(r,a,u,p)},calc:function(o){const r=o*o,a=r*o;return n+e*o+t*r+i*a}}}const gu=new I,Nf=new lp,Uf=new lp,Of=new lp;class th extends Pr{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){const i=t,s=this.points,o=s.length,r=(o-(this.closed?0:1))*e;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(gu.subVectors(s[0],s[1]).add(s[0]),c=gu);const f=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(gu.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=gu),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(u),p),d=Math.pow(u.distanceToSquared(h),p);y<1e-4&&(y=1),g<1e-4&&(g=y),d<1e-4&&(d=y),Nf.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,y,d),Uf.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,y,d),Of.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,y,d)}else this.curveType==="catmullrom"&&(Nf.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Uf.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Of.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Nf.calc(l),Uf.calc(l),Of.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Vm(n,e,t,i,s){const o=(i-e)*.5,r=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+o+r)*l+(-3*t+3*i-2*o-r)*a+o*n+t}function M_(n,e){const t=1-n;return t*t*e}function S_(n,e){return 2*(1-n)*n*e}function T_(n,e){return n*n*e}function uc(n,e,t,i){return M_(n,e)+S_(n,t)+T_(n,i)}function E_(n,e){const t=1-n;return t*t*t*e}function A_(n,e){const t=1-n;return 3*t*t*n*e}function C_(n,e){return 3*(1-n)*n*n*e}function R_(n,e){return n*n*n*e}function hc(n,e,t,i,s){return E_(n,e)+A_(n,t)+C_(n,i)+R_(n,s)}class P_ extends Pr{constructor(e=new ht,t=new ht,i=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ht){const i=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(hc(e,s.x,o.x,r.x,a.x),hc(e,s.y,o.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class L_ extends Pr{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){const i=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(hc(e,s.x,o.x,r.x,a.x),hc(e,s.y,o.y,r.y,a.y),hc(e,s.z,o.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class D_ extends Pr{constructor(e=new ht,t=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ht){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ht){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class k_ extends Pr{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class I_ extends Pr{constructor(e=new ht,t=new ht,i=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ht){const i=t,s=this.v0,o=this.v1,r=this.v2;return i.set(uc(e,s.x,o.x,r.x),uc(e,s.y,o.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cp extends Pr{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){const i=t,s=this.v0,o=this.v1,r=this.v2;return i.set(uc(e,s.x,o.x,r.x),uc(e,s.y,o.y,r.y),uc(e,s.z,o.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class F_ extends Pr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ht){const i=t,s=this.points,o=(s.length-1)*e,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return i.set(Vm(a,l.x,c.x,h.x,f.x),Vm(a,l.y,c.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ht().fromArray(s))}return this}}var N_=Object.freeze({__proto__:null,ArcCurve:b_,CatmullRomCurve3:th,CubicBezierCurve:P_,CubicBezierCurve3:L_,EllipseCurve:$v,LineCurve:D_,LineCurve3:k_,QuadraticBezierCurve:I_,QuadraticBezierCurve3:cp,SplineCurve:F_});class up extends yi{constructor(e=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=cn(s,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],h=1/t,f=new I,u=new ht,p=new I,g=new I,y=new I;let d=0,m=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:d=e[w+1].x-e[w].x,m=e[w+1].y-e[w].y,p.x=m*1,p.y=-d,p.z=m*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:d=e[w+1].x-e[w].x,m=e[w+1].y-e[w].y,p.x=m*1,p.y=-d,p.z=m*0,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(g)}for(let w=0;w<=t;w++){const R=i+w*h*s,A=Math.sin(R),N=Math.cos(R);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*A,f.y=e[M].y,f.z=e[M].x*N,r.push(f.x,f.y,f.z),u.x=w/t,u.y=M/(e.length-1),a.push(u.x,u.y);const b=l[3*M+0]*A,v=l[3*M+1],E=l[3*M+0]*N;c.push(b,v,E)}}for(let w=0;w<t;w++)for(let R=0;R<e.length-1;R++){const A=R+w*e.length,N=A,M=A+e.length,b=A+e.length+1,v=A+1;o.push(N,M,v),o.push(b,v,M)}this.setIndex(o),this.setAttribute("position",new En(r,3)),this.setAttribute("uv",new En(a,2)),this.setAttribute("normal",new En(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new up(e.points,e.segments,e.phiStart,e.phiLength)}}class wn extends yi{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const o=e/2,r=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,p=[],g=[],y=[],d=[];for(let m=0;m<h;m++){const w=m*u-r;for(let R=0;R<c;R++){const A=R*f-o;g.push(A,-w,0),y.push(0,0,1),d.push(R/a),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<a;w++){const R=w+c*m,A=w+c*(m+1),N=w+1+c*(m+1),M=w+1+c*m;p.push(R,A,M),p.push(A,N,M)}this.setIndex(p),this.setAttribute("position",new En(g,3)),this.setAttribute("normal",new En(y,3)),this.setAttribute("uv",new En(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wn(e.width,e.height,e.widthSegments,e.heightSegments)}}class hp extends yi{constructor(e=1,t=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let c=0;const h=[],f=new I,u=new I,p=[],g=[],y=[],d=[];for(let m=0;m<=i;m++){const w=[],R=m/i;let A=0;m===0&&r===0?A=.5/t:m===i&&l===Math.PI&&(A=-.5/t);for(let N=0;N<=t;N++){const M=N/t;f.x=-e*Math.cos(s+M*o)*Math.sin(r+R*a),f.y=e*Math.cos(r+R*a),f.z=e*Math.sin(s+M*o)*Math.sin(r+R*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),d.push(M+A,1-R),w.push(c++)}h.push(w)}for(let m=0;m<i;m++)for(let w=0;w<t;w++){const R=h[m][w+1],A=h[m][w],N=h[m+1][w],M=h[m+1][w+1];(m!==0||r>0)&&p.push(R,A,M),(m!==i-1||l<Math.PI)&&p.push(A,N,M)}this.setIndex(p),this.setAttribute("position",new En(g,3)),this.setAttribute("normal",new En(y,3)),this.setAttribute("uv",new En(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hp(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Kr extends yi{constructor(e=1,t=.4,i=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],h=[],f=[],u=new I,p=new I,g=new I;for(let y=0;y<=i;y++){const d=r+y/i*a;for(let m=0;m<=s;m++){const w=m/s*o;p.x=(e+t*Math.cos(d))*Math.cos(w),p.y=(e+t*Math.cos(d))*Math.sin(w),p.z=t*Math.sin(d),c.push(p.x,p.y,p.z),u.x=e*Math.cos(w),u.y=e*Math.sin(w),g.subVectors(p,u).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(y/i)}}for(let y=1;y<=i;y++)for(let d=1;d<=s;d++){const m=(s+1)*y+d-1,w=(s+1)*(y-1)+d-1,R=(s+1)*(y-1)+d,A=(s+1)*y+d;l.push(m,w,A),l.push(w,R,A)}this.setIndex(l),this.setAttribute("position",new En(c,3)),this.setAttribute("normal",new En(h,3)),this.setAttribute("uv",new En(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Sc extends yi{constructor(e=new cp(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:o};const r=e.computeFrenetFrames(t,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new I,l=new I,c=new ht;let h=new I;const f=[],u=[],p=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new En(f,3)),this.setAttribute("normal",new En(u,3)),this.setAttribute("uv",new En(p,2));function y(){for(let R=0;R<t;R++)d(R);d(o===!1?t:0),w(),m()}function d(R){h=e.getPointAt(R/t,h);const A=r.normals[R],N=r.binormals[R];for(let M=0;M<=s;M++){const b=M/s*Math.PI*2,v=Math.sin(b),E=-Math.cos(b);l.x=E*A.x+v*N.x,l.y=E*A.y+v*N.y,l.z=E*A.z+v*N.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let R=1;R<=t;R++)for(let A=1;A<=s;A++){const N=(s+1)*(R-1)+(A-1),M=(s+1)*R+(A-1),b=(s+1)*R+A,v=(s+1)*(R-1)+A;g.push(N,M,v),g.push(M,b,v)}}function w(){for(let R=0;R<=t;R++)for(let A=0;A<=s;A++)c.x=R/t,c.y=A/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Sc(new N_[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function fl(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Ts(n){const e={};for(let t=0;t<n.length;t++){const i=fl(n[t]);for(const s in i)e[s]=i[s]}return e}function U_(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Xv(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rn.workingColorSpace}const O_={clone:fl,merge:Ts};var B_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bn extends Ml{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B_,this.fragmentShader=z_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fl(e.uniforms),this.uniformsGroups=U_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class G_ extends bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class jr extends Ml{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uv,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class V_ extends Ml{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=b1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class H_ extends Ml{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class qv extends ps{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Bf=new gn,Hm=new I,Wm=new I;class W_{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=Ds,this.map=null,this.mapPass=null,this.matrix=new gn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ap,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Mi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Hm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hm),Wm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wm),t.updateMatrixWorld(),Bf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bf,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===wc||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Bf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const vu=new I,xu=new ks,Oo=new I;class Yv extends ps{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gn,this.projectionMatrix=new gn,this.projectionMatrixInverse=new gn,this.coordinateSystem=$o,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vu,xu,Oo),Oo.x===1&&Oo.y===1&&Oo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vu,xu,Oo.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(vu,xu,Oo),Oo.x===1&&Oo.y===1&&Oo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vu,xu,Oo.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Gr=new I,$m=new ht,Xm=new ht;class Zs extends Yv{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=bc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ac*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bc*2*Math.atan(Math.tan(ac*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gr.x,Gr.y).multiplyScalar(-e/Gr.z),Gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gr.x,Gr.y).multiplyScalar(-e/Gr.z)}getViewSize(e,t){return this.getViewBounds(e,$m,Xm),t.subVectors(Xm,$m)}setViewOffset(e,t,i,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ac*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,t-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Uc extends Yv{constructor(e=-1,t=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-e,r=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class $_ extends W_{constructor(){super(new Uc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qm extends qv{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ps.DEFAULT_UP),this.updateMatrix(),this.target=new ps,this.shadow=new $_}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Ym extends qv{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const ja=-90,Za=1;class X_ extends ps{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Zs(ja,Za,e,t);s.layers=this.layers,this.add(s);const o=new Zs(ja,Za,e,t);o.layers=this.layers,this.add(o);const r=new Zs(ja,Za,e,t);r.layers=this.layers,this.add(r);const a=new Zs(ja,Za,e,t);a.layers=this.layers,this.add(a);const l=new Zs(ja,Za,e,t);l.layers=this.layers,this.add(l);const c=new Zs(ja,Za,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,o,r,a,l]=t;for(const c of t)this.remove(c);if(e===$o)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class q_ extends Zs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Km=new gn;class Y_{constructor(e,t,i=0,s=1/0){this.ray=new rp(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new op,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Cn("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Km.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Km),this}intersectObject(e,t=!0,i=[]){return t0(e,this,i,t),i.sort(jm),i}intersectObjects(e,t=!0,i=[]){for(let s=0,o=e.length;s<o;s++)t0(e[s],this,i,t);return i.sort(jm),i}}function jm(n,e){return n.distance-e.distance}function t0(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)t0(o[r],e,t,!0)}}function Zm(n,e,t,i){const s=K_(i);switch(t){case Fv:return n*e;case Z0:return n*e/s.components*s.byteLength;case J0:return n*e/s.components*s.byteLength;case ul:return n*e*2/s.components*s.byteLength;case Q0:return n*e*2/s.components*s.byteLength;case Nv:return n*e*3/s.components*s.byteLength;case Qs:return n*e*4/s.components*s.byteLength;case ep:return n*e*4/s.components*s.byteLength;case Du:case ku:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Iu:case Fu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bd:case Sd:return Math.max(n,16)*Math.max(e,8)/4;case wd:case Md:return Math.max(n,8)*Math.max(e,8)/2;case Td:case Ed:case Cd:case Rd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ad:case Pd:case Ld:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Id:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Fd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Nd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ud:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Od:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Bd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case zd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Gd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Vd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Hd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Wd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case $d:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Xd:case qd:case Yd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Kd:case jd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Zd:case Jd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function K_(n){switch(n){case Ds:case Lv:return{byteLength:1,components:1};case yc:case Dv:case Zo:return{byteLength:2,components:1};case K0:case j0:return{byteLength:2,components:4};case jo:case Y0:case fo:return{byteLength:4,components:1};case kv:case Iv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:q0}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=q0);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Kv(){let n=null,e=!1,t=null,i=null;function s(o,r){t(o,r),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function j_(n){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){const g=f[u],y=f[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,f[u]=y)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){const y=f[p];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var Z_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J_=`#ifdef USE_ALPHAHASH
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
#endif`,Q_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ew=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iw=`#ifdef USE_AOMAP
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
#endif`,sw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ow=`#ifdef USE_BATCHING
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
#endif`,rw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,aw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uw=`#ifdef USE_IRIDESCENCE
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
#endif`,hw=`#ifdef USE_BUMPMAP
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
#endif`,fw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_w=`#define PI 3.141592653589793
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
} // validated`,ww=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bw=`vec3 transformedNormal = objectNormal;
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
#endif`,Mw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ew=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Aw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rw=`#ifdef USE_ENVMAP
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
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Pw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Lw=`#ifdef USE_ENVMAP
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
#endif`,Dw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kw=`#ifdef USE_ENVMAP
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
#endif`,Iw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Uw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ow=`#ifdef USE_GRADIENTMAP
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
}`,Bw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vw=`uniform bool receiveShadow;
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
#endif`,Hw=`#ifdef USE_ENVMAP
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
#endif`,Ww=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$w=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yw=`PhysicalMaterial material;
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
#endif`,Kw=`uniform sampler2D dfgLUT;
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
		float v = 0.5 / ( gv + gl );
		return v;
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
}`,jw=`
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Zw=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jw=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ib=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ob=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rb=`#if defined( USE_POINTS_UV )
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
#endif`,ab=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ub=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fb=`#ifdef USE_MORPHTARGETS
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
#endif`,db=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yb=`#ifdef USE_NORMALMAP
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
#endif`,_b=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Eb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ab=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Db=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ib=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fb=`float getShadowMask() {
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
}`,Nb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ub=`#ifdef USE_SKINNING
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
#endif`,Ob=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bb=`#ifdef USE_SKINNING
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
#endif`,zb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wb=`#ifdef USE_TRANSMISSION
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
#endif`,$b=`#ifdef USE_TRANSMISSION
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
#endif`,Xb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zb=`uniform sampler2D t2D;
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
}`,Jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nM=`#include <common>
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
}`,iM=`#if DEPTH_PACKING == 3200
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
}`,sM=`#define DISTANCE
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
}`,oM=`#define DISTANCE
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
}`,rM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,aM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lM=`uniform float scale;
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
}`,cM=`uniform vec3 diffuse;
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
}`,uM=`#include <common>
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
}`,hM=`uniform vec3 diffuse;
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
}`,fM=`#define LAMBERT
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
}`,dM=`#define LAMBERT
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
}`,pM=`#define MATCAP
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
}`,mM=`#define MATCAP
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
}`,gM=`#define NORMAL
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
}`,vM=`#define NORMAL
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
}`,xM=`#define PHONG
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
}`,yM=`#define PHONG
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
}`,_M=`#define STANDARD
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
}`,wM=`#define STANDARD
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
}`,bM=`#define TOON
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
}`,MM=`#define TOON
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
}`,SM=`uniform float size;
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
}`,TM=`uniform vec3 diffuse;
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
}`,EM=`#include <common>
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
}`,AM=`uniform vec3 color;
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
}`,CM=`uniform float rotation;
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
}`,RM=`uniform vec3 diffuse;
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
}`,on={alphahash_fragment:Z_,alphahash_pars_fragment:J_,alphamap_fragment:Q_,alphamap_pars_fragment:ew,alphatest_fragment:tw,alphatest_pars_fragment:nw,aomap_fragment:iw,aomap_pars_fragment:sw,batching_pars_vertex:ow,batching_vertex:rw,begin_vertex:aw,beginnormal_vertex:lw,bsdfs:cw,iridescence_fragment:uw,bumpmap_pars_fragment:hw,clipping_planes_fragment:fw,clipping_planes_pars_fragment:dw,clipping_planes_pars_vertex:pw,clipping_planes_vertex:mw,color_fragment:gw,color_pars_fragment:vw,color_pars_vertex:xw,color_vertex:yw,common:_w,cube_uv_reflection_fragment:ww,defaultnormal_vertex:bw,displacementmap_pars_vertex:Mw,displacementmap_vertex:Sw,emissivemap_fragment:Tw,emissivemap_pars_fragment:Ew,colorspace_fragment:Aw,colorspace_pars_fragment:Cw,envmap_fragment:Rw,envmap_common_pars_fragment:Pw,envmap_pars_fragment:Lw,envmap_pars_vertex:Dw,envmap_physical_pars_fragment:Hw,envmap_vertex:kw,fog_vertex:Iw,fog_pars_vertex:Fw,fog_fragment:Nw,fog_pars_fragment:Uw,gradientmap_pars_fragment:Ow,lightmap_pars_fragment:Bw,lights_lambert_fragment:zw,lights_lambert_pars_fragment:Gw,lights_pars_begin:Vw,lights_toon_fragment:Ww,lights_toon_pars_fragment:$w,lights_phong_fragment:Xw,lights_phong_pars_fragment:qw,lights_physical_fragment:Yw,lights_physical_pars_fragment:Kw,lights_fragment_begin:jw,lights_fragment_maps:Zw,lights_fragment_end:Jw,logdepthbuf_fragment:Qw,logdepthbuf_pars_fragment:eb,logdepthbuf_pars_vertex:tb,logdepthbuf_vertex:nb,map_fragment:ib,map_pars_fragment:sb,map_particle_fragment:ob,map_particle_pars_fragment:rb,metalnessmap_fragment:ab,metalnessmap_pars_fragment:lb,morphinstance_vertex:cb,morphcolor_vertex:ub,morphnormal_vertex:hb,morphtarget_pars_vertex:fb,morphtarget_vertex:db,normal_fragment_begin:pb,normal_fragment_maps:mb,normal_pars_fragment:gb,normal_pars_vertex:vb,normal_vertex:xb,normalmap_pars_fragment:yb,clearcoat_normal_fragment_begin:_b,clearcoat_normal_fragment_maps:wb,clearcoat_pars_fragment:bb,iridescence_pars_fragment:Mb,opaque_fragment:Sb,packing:Tb,premultiplied_alpha_fragment:Eb,project_vertex:Ab,dithering_fragment:Cb,dithering_pars_fragment:Rb,roughnessmap_fragment:Pb,roughnessmap_pars_fragment:Lb,shadowmap_pars_fragment:Db,shadowmap_pars_vertex:kb,shadowmap_vertex:Ib,shadowmask_pars_fragment:Fb,skinbase_vertex:Nb,skinning_pars_vertex:Ub,skinning_vertex:Ob,skinnormal_vertex:Bb,specularmap_fragment:zb,specularmap_pars_fragment:Gb,tonemapping_fragment:Vb,tonemapping_pars_fragment:Hb,transmission_fragment:Wb,transmission_pars_fragment:$b,uv_pars_fragment:Xb,uv_pars_vertex:qb,uv_vertex:Yb,worldpos_vertex:Kb,background_vert:jb,background_frag:Zb,backgroundCube_vert:Jb,backgroundCube_frag:Qb,cube_vert:eM,cube_frag:tM,depth_vert:nM,depth_frag:iM,distance_vert:sM,distance_frag:oM,equirect_vert:rM,equirect_frag:aM,linedashed_vert:lM,linedashed_frag:cM,meshbasic_vert:uM,meshbasic_frag:hM,meshlambert_vert:fM,meshlambert_frag:dM,meshmatcap_vert:pM,meshmatcap_frag:mM,meshnormal_vert:gM,meshnormal_frag:vM,meshphong_vert:xM,meshphong_frag:yM,meshphysical_vert:_M,meshphysical_frag:wM,meshtoon_vert:bM,meshtoon_frag:MM,points_vert:SM,points_frag:TM,shadow_vert:EM,shadow_frag:AM,sprite_vert:CM,sprite_frag:RM},ct={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nn},alphaMap:{value:null},alphaMapTransform:{value:new nn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nn}},envmap:{envMap:{value:null},envMapRotation:{value:new nn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nn},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nn},alphaTest:{value:0},uvTransform:{value:new nn}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nn},alphaMap:{value:null},alphaMapTransform:{value:new nn},alphaTest:{value:0}}},Ho={basic:{uniforms:Ts([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:on.meshbasic_vert,fragmentShader:on.meshbasic_frag},lambert:{uniforms:Ts([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:on.meshlambert_vert,fragmentShader:on.meshlambert_frag},phong:{uniforms:Ts([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:on.meshphong_vert,fragmentShader:on.meshphong_frag},standard:{uniforms:Ts([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:on.meshphysical_vert,fragmentShader:on.meshphysical_frag},toon:{uniforms:Ts([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Ce(0)}}]),vertexShader:on.meshtoon_vert,fragmentShader:on.meshtoon_frag},matcap:{uniforms:Ts([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:on.meshmatcap_vert,fragmentShader:on.meshmatcap_frag},points:{uniforms:Ts([ct.points,ct.fog]),vertexShader:on.points_vert,fragmentShader:on.points_frag},dashed:{uniforms:Ts([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:on.linedashed_vert,fragmentShader:on.linedashed_frag},depth:{uniforms:Ts([ct.common,ct.displacementmap]),vertexShader:on.depth_vert,fragmentShader:on.depth_frag},normal:{uniforms:Ts([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:on.meshnormal_vert,fragmentShader:on.meshnormal_frag},sprite:{uniforms:Ts([ct.sprite,ct.fog]),vertexShader:on.sprite_vert,fragmentShader:on.sprite_frag},background:{uniforms:{uvTransform:{value:new nn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:on.background_vert,fragmentShader:on.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nn}},vertexShader:on.backgroundCube_vert,fragmentShader:on.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:on.cube_vert,fragmentShader:on.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:on.equirect_vert,fragmentShader:on.equirect_frag},distance:{uniforms:Ts([ct.common,ct.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:on.distance_vert,fragmentShader:on.distance_frag},shadow:{uniforms:Ts([ct.lights,ct.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:on.shadow_vert,fragmentShader:on.shadow_frag}};Ho.physical={uniforms:Ts([Ho.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nn},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nn},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nn},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nn},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nn},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nn}}]),vertexShader:on.meshphysical_vert,fragmentShader:on.meshphysical_frag};const yu={r:0,b:0,g:0},ua=new bs,PM=new gn;function LM(n,e,t,i,s,o){const r=new Ce(0);let a=s===!0?0:1,l,c,h=null,f=0,u=null;function p(w){let R=w.isScene===!0?w.background:null;if(R&&R.isTexture){const A=w.backgroundBlurriness>0;R=e.get(R,A)}return R}function g(w){let R=!1;const A=p(w);A===null?d(r,a):A&&A.isColor&&(d(A,1),R=!0);const N=n.xr.getEnvironmentBlendMode();N==="additive"?t.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(n.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(w,R){const A=p(R);A&&(A.isCubeTexture||A.mapping===kh)?(c===void 0&&(c=new wt(new ls(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:fl(Ho.backgroundCube.uniforms),vertexShader:Ho.backgroundCube.vertexShader,fragmentShader:Ho.backgroundCube.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(N,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),ua.copy(R.backgroundRotation),ua.x*=-1,ua.y*=-1,ua.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ua.y*=-1,ua.z*=-1),c.material.uniforms.envMap.value=A,c.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(PM.makeRotationFromEuler(ua)),c.material.toneMapped=Rn.getTransfer(A.colorSpace)!==Vn,(h!==A||f!==A.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=A,f=A.version,u=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new wt(new wn(2,2),new bn({name:"BackgroundMaterial",uniforms:fl(Ho.background.uniforms),vertexShader:Ho.background.vertexShader,fragmentShader:Ho.background.fragmentShader,side:Ko,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=Rn.getTransfer(A.colorSpace)!==Vn,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||f!==A.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=A,f=A.version,u=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function d(w,R){w.getRGB(yu,Xv(n)),t.buffers.color.setClear(yu.r,yu.g,yu.b,R,o)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(w,R=1){r.set(w),a=R,d(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,d(r,a)},render:g,addToRenderList:y,dispose:m}}function DM(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let o=s,r=!1;function a(U,J,ne,se,B){let X=!1;const Q=f(U,se,ne,J);o!==Q&&(o=Q,c(o.object)),X=p(U,se,ne,B),X&&g(U,se,ne,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,A(U,J,ne,se),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function h(U){return n.deleteVertexArray(U)}function f(U,J,ne,se){const B=se.wireframe===!0;let X=i[J.id];X===void 0&&(X={},i[J.id]=X);const Q=U.isInstancedMesh===!0?U.id:0;let Me=X[Q];Me===void 0&&(Me={},X[Q]=Me);let he=Me[ne.id];he===void 0&&(he={},Me[ne.id]=he);let _e=he[B];return _e===void 0&&(_e=u(l()),he[B]=_e),_e}function u(U){const J=[],ne=[],se=[];for(let B=0;B<t;B++)J[B]=0,ne[B]=0,se[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:ne,attributeDivisors:se,object:U,attributes:{},index:null}}function p(U,J,ne,se){const B=o.attributes,X=J.attributes;let Q=0;const Me=ne.getAttributes();for(const he in Me)if(Me[he].location>=0){const $e=B[he];let je=X[he];if(je===void 0&&(he==="instanceMatrix"&&U.instanceMatrix&&(je=U.instanceMatrix),he==="instanceColor"&&U.instanceColor&&(je=U.instanceColor)),$e===void 0||$e.attribute!==je||je&&$e.data!==je.data)return!0;Q++}return o.attributesNum!==Q||o.index!==se}function g(U,J,ne,se){const B={},X=J.attributes;let Q=0;const Me=ne.getAttributes();for(const he in Me)if(Me[he].location>=0){let $e=X[he];$e===void 0&&(he==="instanceMatrix"&&U.instanceMatrix&&($e=U.instanceMatrix),he==="instanceColor"&&U.instanceColor&&($e=U.instanceColor));const je={};je.attribute=$e,$e&&$e.data&&(je.data=$e.data),B[he]=je,Q++}o.attributes=B,o.attributesNum=Q,o.index=se}function y(){const U=o.newAttributes;for(let J=0,ne=U.length;J<ne;J++)U[J]=0}function d(U){m(U,0)}function m(U,J){const ne=o.newAttributes,se=o.enabledAttributes,B=o.attributeDivisors;ne[U]=1,se[U]===0&&(n.enableVertexAttribArray(U),se[U]=1),B[U]!==J&&(n.vertexAttribDivisor(U,J),B[U]=J)}function w(){const U=o.newAttributes,J=o.enabledAttributes;for(let ne=0,se=J.length;ne<se;ne++)J[ne]!==U[ne]&&(n.disableVertexAttribArray(ne),J[ne]=0)}function R(U,J,ne,se,B,X,Q){Q===!0?n.vertexAttribIPointer(U,J,ne,B,X):n.vertexAttribPointer(U,J,ne,se,B,X)}function A(U,J,ne,se){y();const B=se.attributes,X=ne.getAttributes(),Q=J.defaultAttributeValues;for(const Me in X){const he=X[Me];if(he.location>=0){let _e=B[Me];if(_e===void 0&&(Me==="instanceMatrix"&&U.instanceMatrix&&(_e=U.instanceMatrix),Me==="instanceColor"&&U.instanceColor&&(_e=U.instanceColor)),_e!==void 0){const $e=_e.normalized,je=_e.itemSize,Se=e.get(_e);if(Se===void 0)continue;const ft=Se.buffer,nt=Se.type,Y=Se.bytesPerElement,me=nt===n.INT||nt===n.UNSIGNED_INT||_e.gpuType===Y0;if(_e.isInterleavedBufferAttribute){const ye=_e.data,ve=ye.stride,He=_e.offset;if(ye.isInstancedInterleavedBuffer){for(let ot=0;ot<he.locationSize;ot++)m(he.location+ot,ye.meshPerAttribute);U.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let ot=0;ot<he.locationSize;ot++)d(he.location+ot);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let ot=0;ot<he.locationSize;ot++)R(he.location+ot,je/he.locationSize,nt,$e,ve*Y,(He+je/he.locationSize*ot)*Y,me)}else{if(_e.isInstancedBufferAttribute){for(let ye=0;ye<he.locationSize;ye++)m(he.location+ye,_e.meshPerAttribute);U.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let ye=0;ye<he.locationSize;ye++)d(he.location+ye);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let ye=0;ye<he.locationSize;ye++)R(he.location+ye,je/he.locationSize,nt,$e,je*Y,je/he.locationSize*ye*Y,me)}}else if(Q!==void 0){const $e=Q[Me];if($e!==void 0)switch($e.length){case 2:n.vertexAttrib2fv(he.location,$e);break;case 3:n.vertexAttrib3fv(he.location,$e);break;case 4:n.vertexAttrib4fv(he.location,$e);break;default:n.vertexAttrib1fv(he.location,$e)}}}}w()}function N(){E();for(const U in i){const J=i[U];for(const ne in J){const se=J[ne];for(const B in se){const X=se[B];for(const Q in X)h(X[Q].object),delete X[Q];delete se[B]}}delete i[U]}}function M(U){if(i[U.id]===void 0)return;const J=i[U.id];for(const ne in J){const se=J[ne];for(const B in se){const X=se[B];for(const Q in X)h(X[Q].object),delete X[Q];delete se[B]}}delete i[U.id]}function b(U){for(const J in i){const ne=i[J];for(const se in ne){const B=ne[se];if(B[U.id]===void 0)continue;const X=B[U.id];for(const Q in X)h(X[Q].object),delete X[Q];delete B[U.id]}}}function v(U){for(const J in i){const ne=i[J],se=U.isInstancedMesh===!0?U.id:0,B=ne[se];if(B!==void 0){for(const X in B){const Q=B[X];for(const Me in Q)h(Q[Me].object),delete Q[Me];delete B[X]}delete ne[se],Object.keys(ne).length===0&&delete i[J]}}}function E(){Z(),r=!0,o!==s&&(o=s,c(o.object))}function Z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:Z,dispose:N,releaseStatesOfGeometry:M,releaseStatesOfObject:v,releaseStatesOfProgram:b,initAttributes:y,enableAttribute:d,disableUnusedAttributes:w}}function kM(n,e,t){let i;function s(c){i=c}function o(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function r(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];t.update(p,i,1)}function l(c,h,f,u){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let g=0;for(let y=0;y<f;y++)g+=h[y]*u[y];t.update(g,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function IM(n,e,t,i){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(b){return!(b!==Qs&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const v=b===Zo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Ds&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==fo&&!v)}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:w,maxVaryings:R,maxFragmentUniforms:A,maxSamples:N,samples:M}}function FM(n){const e=this;let t=null,i=0,s=!1,o=!1;const r=new ma,a=new nn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){const g=f.clippingPlanes,y=f.clipIntersection,d=f.clipShadows,m=n.get(f);if(!s||g===null||g.length===0||o&&!d)o?h(null):c();else{const w=o?0:i,R=w*4;let A=m.clippingState||null;l.value=A,A=h(g,u,R,p);for(let N=0;N!==R;++N)A[N]=t[N];m.clippingState=A,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,p,g){const y=f!==null?f.length:0;let d=null;if(y!==0){if(d=l.value,g!==!0||d===null){const m=p+y*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(d===null||d.length<m)&&(d=new Float32Array(m));for(let R=0,A=p;R!==y;++R,A+=4)r.copy(f[R]).applyMatrix4(w,a),r.normal.toArray(d,A),d[A+3]=r.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,d}}const qr=4,Jm=[.125,.215,.35,.446,.526,.582],va=20,NM=256,$l=new Uc,Qm=new Ce;let zf=null,Gf=0,Vf=0,Hf=!1;const UM=new I;class nh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,o={}){const{size:r=256,position:a=UM}=o;zf=this._renderer.getRenderTarget(),Gf=this._renderer.getActiveCubeFace(),Vf=this._renderer.getActiveMipmapLevel(),Hf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ng(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(zf,Gf,Vf),this._renderer.xr.enabled=Hf,e.scissorTest=!1,Ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ca||e.mapping===cl?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zf=this._renderer.getRenderTarget(),Gf=this._renderer.getActiveCubeFace(),Vf=this._renderer.getActiveMipmapLevel(),Hf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:Zo,format:Qs,colorSpace:hl,depthBuffer:!1},s=eg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eg(e,t,i);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=OM(o)),this._blurMaterial=zM(o,e,t),this._ggxMaterial=BM(o,e,t)}return s}_compileMaterial(e){const t=new wt(new yi,e);this._renderer.compile(t,$l)}_sceneToCubeUV(e,t,i,s,o){const l=new Zs(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(Qm),f.toneMapping=Po,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new wt(new ls,new _n({name:"PMREM.Background",side:ws,depthWrite:!1,depthTest:!1})));const y=this._backgroundBox,d=y.material;let m=!1;const w=e.background;w?w.isColor&&(d.color.copy(w),e.background=null,m=!0):(d.color.copy(Qm),m=!0);for(let R=0;R<6;R++){const A=R%3;A===0?(l.up.set(0,c[R],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+h[R],o.y,o.z)):A===1?(l.up.set(0,0,c[R]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+h[R],o.z)):(l.up.set(0,c[R],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+h[R]));const N=this._cubeSize;Ja(s,A*N,R>2?N:0,N,N),f.setRenderTarget(s),m&&f.render(y,l),f.render(e,l)}f.toneMapping=p,f.autoClear=u,e.background=w}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Ca||e.mapping===cl;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ng()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tg());const o=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=o;const a=o.uniforms;a.envMap.value=e;const l=this._cubeSize;Ja(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,$l)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(e,o-1,o);t.autoClear=i}_applyGGXFilter(e,t,i){const s=this._renderer,o=this._pingPongRenderTarget,r=this._ggxMaterial,a=this._lodMeshes[i];a.material=r;const l=r.uniforms,c=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=0+c*1.25,p=f*u,{_lodMax:g}=this,y=this._sizeLods[i],d=3*y*(i>g-qr?i-g+qr:0),m=4*(this._cubeSize-y);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=g-t,Ja(o,d,m,3*y,2*y),s.setRenderTarget(o),s.render(a,$l),l.envMap.value=o.texture,l.roughness.value=0,l.mipInt.value=g-i,Ja(e,d,m,3*y,2*y),s.setRenderTarget(e),s.render(a,$l)}_blur(e,t,i,s,o){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,s,"latitudinal",o),this._halfBlur(r,e,i,i,s,"longitudinal",o)}_halfBlur(e,t,i,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&Cn("blur direction must be either latitudinal or longitudinal!");const h=3,f=this._lodMeshes[s];f.material=c;const u=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*va-1),y=o/g,d=isFinite(o)?1+Math.floor(h*y):va;d>va&&qt(`sigmaRadians, ${o}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${va}`);const m=[];let w=0;for(let b=0;b<va;++b){const v=b/y,E=Math.exp(-v*v/2);m.push(E),b===0?w+=E:b<d&&(w+=2*E)}for(let b=0;b<m.length;b++)m[b]=m[b]/w;u.envMap.value=e.texture,u.samples.value=d,u.weights.value=m,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:R}=this;u.dTheta.value=g,u.mipInt.value=R-i;const A=this._sizeLods[s],N=3*A*(s>R-qr?s-R+qr:0),M=4*(this._cubeSize-A);Ja(t,N,M,3*A,2*A),l.setRenderTarget(t),l.render(f,$l)}}function OM(n){const e=[],t=[],i=[];let s=n;const o=n-qr+1+Jm.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>n-qr?l=Jm[r-n+qr-1]:r===0&&(l=0),t.push(l);const c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,y=3,d=2,m=1,w=new Float32Array(y*g*p),R=new Float32Array(d*g*p),A=new Float32Array(m*g*p);for(let M=0;M<p;M++){const b=M%3*2/3-1,v=M>2?0:-1,E=[b,v,0,b+2/3,v,0,b+2/3,v+1,0,b,v,0,b+2/3,v+1,0,b,v+1,0];w.set(E,y*g*M),R.set(u,d*g*M);const Z=[M,M,M,M,M,M];A.set(Z,m*g*M)}const N=new yi;N.setAttribute("position",new xi(w,y)),N.setAttribute("uv",new xi(R,d)),N.setAttribute("faceIndex",new xi(A,m)),i.push(new wt(N,null)),s>qr&&s--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function eg(n,e,t){const i=new go(n,e,t);return i.texture.mapping=kh,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ja(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function BM(n,e,t){return new bn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:NM,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:yr,depthTest:!1,depthWrite:!1})}function zM(n,e,t){const i=new Float32Array(va),s=new I(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:va,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:yr,depthTest:!1,depthWrite:!1})}function tg(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:yr,depthTest:!1,depthWrite:!1})}function ng(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yr,depthTest:!1,depthWrite:!1})}function Fh(){return`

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
	`}class jv extends go{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Hv(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ls(5,5,5),o=new bn({name:"CubemapFromEquirect",uniforms:fl(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ws,blending:yr});o.uniforms.tEquirect.value=t;const r=new wt(s,o),a=t.minFilter;return t.minFilter===Xr&&(t.minFilter=Ni),new X_(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(o)}}function GM(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?r(u):o(u)}function o(u){if(u&&u.isTexture){const p=u.mapping;if(p===uf||p===hf)if(e.has(u)){const g=e.get(u).texture;return a(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const y=new jv(g.height);return y.fromEquirectangularTexture(n,u),e.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture){const p=u.mapping,g=p===uf||p===hf,y=p===Ca||p===cl;if(g||y){let d=t.get(u);const m=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new nh(n)),d=g?i.fromEquirectangular(u,d):i.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),d.texture;if(d!==void 0)return d.texture;{const w=u.image;return g&&w&&w.height>0||y&&w&&l(w)?(i===null&&(i=new nh(n)),d=g?i.fromEquirectangular(u):i.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function a(u,p){return p===uf?u.mapping=Ca:p===hf&&(u.mapping=cl),u}function l(u){let p=0;const g=6;for(let y=0;y<g;y++)u[y]!==void 0&&p++;return p===g}function c(u){const p=u.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(u){const p=u.target;p.removeEventListener("dispose",h);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function VM(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&eh("WebGLRenderer: "+i+" extension not supported."),s}}}function HM(n,e,t,i){const s={},o=new WeakMap;function r(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",r),delete s[u.id];const p=o.get(u);p&&(e.remove(p),o.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,t.memory.geometries++),u}function l(f){const u=f.attributes;for(const p in u)e.update(u[p],n.ARRAY_BUFFER)}function c(f){const u=[],p=f.index,g=f.attributes.position;let y=0;if(g===void 0)return;if(p!==null){const w=p.array;y=p.version;for(let R=0,A=w.length;R<A;R+=3){const N=w[R+0],M=w[R+1],b=w[R+2];u.push(N,M,M,b,b,N)}}else{const w=g.array;y=g.version;for(let R=0,A=w.length/3-1;R<A;R+=3){const N=R+0,M=R+1,b=R+2;u.push(N,M,M,b,b,N)}}const d=new(g.count>=65535?Vv:Gv)(u,1);d.version=y;const m=o.get(f);m&&e.remove(m),o.set(f,d)}function h(f){const u=o.get(f);if(u){const p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return o.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function WM(n,e,t){let i;function s(u){i=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function l(u,p){n.drawElements(i,p,o,u*r),t.update(p,i,1)}function c(u,p,g){g!==0&&(n.drawElementsInstanced(i,p,o,u*r,g),t.update(p,i,g))}function h(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,u,0,g);let d=0;for(let m=0;m<g;m++)d+=p[m];t.update(d,i,1)}function f(u,p,g,y){if(g===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<u.length;m++)c(u[m]/r,p[m],y[m]);else{d.multiDrawElementsInstancedWEBGL(i,p,0,o,u,0,y,0,g);let m=0;for(let w=0;w<g;w++)m+=p[w]*y[w];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function $M(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:Cn("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function XM(n,e,t){const i=new WeakMap,s=new Mi;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=i.get(a);if(u===void 0||u.count!==f){let E=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let R=0;p===!0&&(R=1),g===!0&&(R=2),y===!0&&(R=3);let A=a.attributes.position.count*R,N=1;A>e.maxTextureSize&&(N=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const M=new Float32Array(A*N*4*f),b=new Bv(M,A,N,f);b.type=fo,b.needsUpdate=!0;const v=R*4;for(let Z=0;Z<f;Z++){const U=d[Z],J=m[Z],ne=w[Z],se=A*N*4*Z;for(let B=0;B<U.count;B++){const X=B*v;p===!0&&(s.fromBufferAttribute(U,B),M[se+X+0]=s.x,M[se+X+1]=s.y,M[se+X+2]=s.z,M[se+X+3]=0),g===!0&&(s.fromBufferAttribute(J,B),M[se+X+4]=s.x,M[se+X+5]=s.y,M[se+X+6]=s.z,M[se+X+7]=0),y===!0&&(s.fromBufferAttribute(ne,B),M[se+X+8]=s.x,M[se+X+9]=s.y,M[se+X+10]=s.z,M[se+X+11]=ne.itemSize===4?s.w:1)}}u={count:f,texture:b,size:new ht(A,N)},i.set(a,u),a.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];const g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:o}}function qM(n,e,t,i,s){let o=new WeakMap;function r(c){const h=s.render.frame,f=c.geometry,u=e.get(c,f);if(o.get(u)!==h&&(e.update(u),o.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),o.set(c,h))),c.isSkinnedMesh){const p=c.skeleton;o.get(p)!==h&&(p.update(),o.set(p,h))}return u}function a(){o=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:a}}const YM={[Mv]:"LINEAR_TONE_MAPPING",[Sv]:"REINHARD_TONE_MAPPING",[Tv]:"CINEON_TONE_MAPPING",[Ev]:"ACES_FILMIC_TONE_MAPPING",[Cv]:"AGX_TONE_MAPPING",[Rv]:"NEUTRAL_TONE_MAPPING",[Av]:"CUSTOM_TONE_MAPPING"};function KM(n,e,t,i,s){const o=new go(e,t,{type:n,depthBuffer:i,stencilBuffer:s}),r=new go(e,t,{type:Zo,depthBuffer:!1,stencilBuffer:!1}),a=new yi;a.setAttribute("position",new En([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new En([0,2,0,0,2,0],2));const l=new G_({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new wt(a,l),h=new Uc(-1,1,1,-1,0,1);let f=null,u=null,p=!1,g,y=null,d=[],m=!1;this.setSize=function(w,R){o.setSize(w,R),r.setSize(w,R);for(let A=0;A<d.length;A++){const N=d[A];N.setSize&&N.setSize(w,R)}},this.setEffects=function(w){d=w,m=d.length>0&&d[0].isRenderPass===!0;const R=o.width,A=o.height;for(let N=0;N<d.length;N++){const M=d[N];M.setSize&&M.setSize(R,A)}},this.begin=function(w,R){if(p||w.toneMapping===Po&&d.length===0)return!1;if(y=R,R!==null){const A=R.width,N=R.height;(o.width!==A||o.height!==N)&&this.setSize(A,N)}return m===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=Po,!0},this.hasRenderPass=function(){return m},this.end=function(w,R){w.toneMapping=g,p=!0;let A=o,N=r;for(let M=0;M<d.length;M++){const b=d[M];if(b.enabled!==!1&&(b.render(w,N,A,R),b.needsSwap!==!1)){const v=A;A=N,N=v}}if(f!==w.outputColorSpace||u!==w.toneMapping){f=w.outputColorSpace,u=w.toneMapping,l.defines={},Rn.getTransfer(f)===Vn&&(l.defines.SRGB_TRANSFER="");const M=YM[u];M&&(l.defines[M]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=A.texture,w.setRenderTarget(y),w.render(c,h),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),r.dispose(),a.dispose(),l.dispose()}}const Zv=new ds,n0=new Mc(1,1),Jv=new Bv,Qv=new i_,ex=new Hv,ig=[],sg=[],og=new Float32Array(16),rg=new Float32Array(9),ag=new Float32Array(4);function Sl(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let o=ig[s];if(o===void 0&&(o=new Float32Array(s),ig[s]=o),e!==0){i.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,n[r].toArray(o,a)}return o}function Gi(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Vi(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Nh(n,e){let t=sg[e];t===void 0&&(t=new Int32Array(e),sg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function jM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ZM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gi(t,e))return;n.uniform2fv(this.addr,e),Vi(t,e)}}function JM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gi(t,e))return;n.uniform3fv(this.addr,e),Vi(t,e)}}function QM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gi(t,e))return;n.uniform4fv(this.addr,e),Vi(t,e)}}function e2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gi(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vi(t,e)}else{if(Gi(t,i))return;ag.set(i),n.uniformMatrix2fv(this.addr,!1,ag),Vi(t,i)}}function t2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gi(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vi(t,e)}else{if(Gi(t,i))return;rg.set(i),n.uniformMatrix3fv(this.addr,!1,rg),Vi(t,i)}}function n2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gi(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vi(t,e)}else{if(Gi(t,i))return;og.set(i),n.uniformMatrix4fv(this.addr,!1,og),Vi(t,i)}}function i2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function s2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gi(t,e))return;n.uniform2iv(this.addr,e),Vi(t,e)}}function o2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gi(t,e))return;n.uniform3iv(this.addr,e),Vi(t,e)}}function r2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gi(t,e))return;n.uniform4iv(this.addr,e),Vi(t,e)}}function a2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function l2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gi(t,e))return;n.uniform2uiv(this.addr,e),Vi(t,e)}}function c2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gi(t,e))return;n.uniform3uiv(this.addr,e),Vi(t,e)}}function u2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gi(t,e))return;n.uniform4uiv(this.addr,e),Vi(t,e)}}function h2(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(n0.compareFunction=t.isReversedDepthBuffer()?np:tp,o=n0):o=Zv,t.setTexture2D(e||o,s)}function f2(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Qv,s)}function d2(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||ex,s)}function p2(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Jv,s)}function m2(n){switch(n){case 5126:return jM;case 35664:return ZM;case 35665:return JM;case 35666:return QM;case 35674:return e2;case 35675:return t2;case 35676:return n2;case 5124:case 35670:return i2;case 35667:case 35671:return s2;case 35668:case 35672:return o2;case 35669:case 35673:return r2;case 5125:return a2;case 36294:return l2;case 36295:return c2;case 36296:return u2;case 35678:case 36198:case 36298:case 36306:case 35682:return h2;case 35679:case 36299:case 36307:return f2;case 35680:case 36300:case 36308:case 36293:return d2;case 36289:case 36303:case 36311:case 36292:return p2}}function g2(n,e){n.uniform1fv(this.addr,e)}function v2(n,e){const t=Sl(e,this.size,2);n.uniform2fv(this.addr,t)}function x2(n,e){const t=Sl(e,this.size,3);n.uniform3fv(this.addr,t)}function y2(n,e){const t=Sl(e,this.size,4);n.uniform4fv(this.addr,t)}function _2(n,e){const t=Sl(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function w2(n,e){const t=Sl(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function b2(n,e){const t=Sl(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function M2(n,e){n.uniform1iv(this.addr,e)}function S2(n,e){n.uniform2iv(this.addr,e)}function T2(n,e){n.uniform3iv(this.addr,e)}function E2(n,e){n.uniform4iv(this.addr,e)}function A2(n,e){n.uniform1uiv(this.addr,e)}function C2(n,e){n.uniform2uiv(this.addr,e)}function R2(n,e){n.uniform3uiv(this.addr,e)}function P2(n,e){n.uniform4uiv(this.addr,e)}function L2(n,e,t){const i=this.cache,s=e.length,o=Nh(t,s);Gi(i,o)||(n.uniform1iv(this.addr,o),Vi(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=n0:r=Zv;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||r,o[a])}function D2(n,e,t){const i=this.cache,s=e.length,o=Nh(t,s);Gi(i,o)||(n.uniform1iv(this.addr,o),Vi(i,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Qv,o[r])}function k2(n,e,t){const i=this.cache,s=e.length,o=Nh(t,s);Gi(i,o)||(n.uniform1iv(this.addr,o),Vi(i,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||ex,o[r])}function I2(n,e,t){const i=this.cache,s=e.length,o=Nh(t,s);Gi(i,o)||(n.uniform1iv(this.addr,o),Vi(i,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Jv,o[r])}function F2(n){switch(n){case 5126:return g2;case 35664:return v2;case 35665:return x2;case 35666:return y2;case 35674:return _2;case 35675:return w2;case 35676:return b2;case 5124:case 35670:return M2;case 35667:case 35671:return S2;case 35668:case 35672:return T2;case 35669:case 35673:return E2;case 5125:return A2;case 36294:return C2;case 36295:return R2;case 36296:return P2;case 35678:case 36198:case 36298:case 36306:case 35682:return L2;case 35679:case 36299:case 36307:return D2;case 35680:case 36300:case 36308:case 36293:return k2;case 36289:case 36303:case 36311:case 36292:return I2}}class N2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=m2(t.type)}}class U2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=F2(t.type)}}class O2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(e,t[a.id],i)}}}const Wf=/(\w+)(\])?(\[|\.)?/g;function lg(n,e){n.seq.push(e),n.map[e.id]=e}function B2(n,e,t){const i=n.name,s=i.length;for(Wf.lastIndex=0;;){const o=Wf.exec(i),r=Wf.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){lg(t,c===void 0?new N2(a,n,e):new U2(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new O2(a),lg(t,f)),t=f}}}class Nu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=e.getActiveUniform(t,r),l=e.getUniformLocation(t,a.name);B2(a,l,this)}const s=[],o=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(e,t,i,s){const o=this.map[t];o!==void 0&&o.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let o=0,r=t.length;o!==r;++o){const a=t[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,o=e.length;s!==o;++s){const r=e[s];r.id in t&&i.push(r)}return i}}function cg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const z2=37297;let G2=0;function V2(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return i.join(`
`)}const ug=new nn;function H2(n){Rn._getMatrix(ug,Rn.workingColorSpace,n);const e=`mat3( ${ug.elements.map(t=>t.toFixed(4))} )`;switch(Rn.getTransfer(n)){case Ju:return[e,"LinearTransferOETF"];case Vn:return[e,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function hg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+o+`

`+V2(n.getShaderSource(e),a)}else return o}function W2(n,e){const t=H2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const $2={[Mv]:"Linear",[Sv]:"Reinhard",[Tv]:"Cineon",[Ev]:"ACESFilmic",[Cv]:"AgX",[Rv]:"Neutral",[Av]:"Custom"};function X2(n,e){const t=$2[e];return t===void 0?(qt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const _u=new I;function q2(){Rn.getLuminanceCoefficients(_u);const n=_u.x.toFixed(4),e=_u.y.toFixed(4),t=_u.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sc).join(`
`)}function K2(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function j2(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(e,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:n.getAttribLocation(e,r),locationSize:a}}return t}function sc(n){return n!==""}function fg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Z2=/^[ \t]*#include +<([\w\d./]+)>/gm;function i0(n){return n.replace(Z2,Q2)}const J2=new Map;function Q2(n,e){let t=on[e];if(t===void 0){const i=J2.get(e);if(i!==void 0)t=on[i],qt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return i0(t)}const eS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pg(n){return n.replace(eS,tS)}function tS(n,e,t,i){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function mg(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const nS={[Lu]:"SHADOWMAP_TYPE_PCF",[ic]:"SHADOWMAP_TYPE_VSM"};function iS(n){return nS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const sS={[Ca]:"ENVMAP_TYPE_CUBE",[cl]:"ENVMAP_TYPE_CUBE",[kh]:"ENVMAP_TYPE_CUBE_UV"};function oS(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":sS[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const rS={[cl]:"ENVMAP_MODE_REFRACTION"};function aS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":rS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const lS={[bv]:"ENVMAP_BLENDING_MULTIPLY",[y1]:"ENVMAP_BLENDING_MIX",[_1]:"ENVMAP_BLENDING_ADD"};function cS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":lS[n.combine]||"ENVMAP_BLENDING_NONE"}function uS(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function hS(n,e,t,i){const s=n.getContext(),o=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=iS(t),c=oS(t),h=aS(t),f=cS(t),u=uS(t),p=Y2(t),g=K2(o),y=s.createProgram();let d,m,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(sc).join(`
`),d.length>0&&(d+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(sc).join(`
`),m.length>0&&(m+=`
`)):(d=[mg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sc).join(`
`),m=[mg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Po?"#define TONE_MAPPING":"",t.toneMapping!==Po?on.tonemapping_pars_fragment:"",t.toneMapping!==Po?X2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",on.colorspace_pars_fragment,W2("linearToOutputTexel",t.outputColorSpace),q2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sc).join(`
`)),r=i0(r),r=fg(r,t),r=dg(r,t),a=i0(a),a=fg(a,t),a=dg(a,t),r=pg(r),a=pg(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,d=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,m=["#define varying in",t.glslVersion===_m?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_m?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const R=w+d+r,A=w+m+a,N=cg(s,s.VERTEX_SHADER,R),M=cg(s,s.FRAGMENT_SHADER,A);s.attachShader(y,N),s.attachShader(y,M),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function b(U){if(n.debug.checkShaderErrors){const J=s.getProgramInfoLog(y)||"",ne=s.getShaderInfoLog(N)||"",se=s.getShaderInfoLog(M)||"",B=J.trim(),X=ne.trim(),Q=se.trim();let Me=!0,he=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Me=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,N,M);else{const _e=hg(s,N,"vertex"),$e=hg(s,M,"fragment");Cn("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+B+`
`+_e+`
`+$e)}else B!==""?qt("WebGLProgram: Program Info Log:",B):(X===""||Q==="")&&(he=!1);he&&(U.diagnostics={runnable:Me,programLog:B,vertexShader:{log:X,prefix:d},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(N),s.deleteShader(M),v=new Nu(s,y),E=j2(s,y)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let Z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Z===!1&&(Z=s.getProgramParameter(y,z2)),Z},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G2++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=N,this.fragmentShader=M,this}let fS=0;class dS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new pS(e),t.set(e,i)),i}}class pS{constructor(e){this.id=fS++,this.code=e,this.usedTimes=0}}function mS(n,e,t,i,s,o){const r=new op,a=new dS,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer;let u=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function y(v,E,Z,U,J){const ne=U.fog,se=J.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?U.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,Q=e.get(v.envMap||B,X),Me=Q&&Q.mapping===kh?Q.image.height:null,he=p[v.type];v.precision!==null&&(u=i.getMaxPrecision(v.precision),u!==v.precision&&qt("WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));const _e=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,$e=_e!==void 0?_e.length:0;let je=0;se.morphAttributes.position!==void 0&&(je=1),se.morphAttributes.normal!==void 0&&(je=2),se.morphAttributes.color!==void 0&&(je=3);let Se,ft,nt,Y;if(he){const Ge=Ho[he];Se=Ge.vertexShader,ft=Ge.fragmentShader}else Se=v.vertexShader,ft=v.fragmentShader,a.update(v),nt=a.getVertexShaderID(v),Y=a.getFragmentShaderID(v);const me=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),ve=J.isInstancedMesh===!0,He=J.isBatchedMesh===!0,ot=!!v.map,$t=!!v.matcap,mt=!!Q,Ot=!!v.aoMap,At=!!v.lightMap,yt=!!v.bumpMap,Mt=!!v.normalMap,O=!!v.displacementMap,Jt=!!v.emissiveMap,zt=!!v.metalnessMap,dt=!!v.roughnessMap,Re=v.anisotropy>0,D=v.clearcoat>0,_=v.dispersion>0,W=v.iridescence>0,ce=v.sheen>0,de=v.transmission>0,ae=Re&&!!v.anisotropyMap,Ye=D&&!!v.clearcoatMap,Fe=D&&!!v.clearcoatNormalMap,fe=D&&!!v.clearcoatRoughnessMap,Oe=W&&!!v.iridescenceMap,pe=W&&!!v.iridescenceThicknessMap,be=ce&&!!v.sheenColorMap,Xe=ce&&!!v.sheenRoughnessMap,Ze=!!v.specularMap,qe=!!v.specularColorMap,kt=!!v.specularIntensityMap,H=de&&!!v.transmissionMap,Te=de&&!!v.thicknessMap,Ne=!!v.gradientMap,Ke=!!v.alphaMap,Le=v.alphaTest>0,ue=!!v.alphaHash,Be=!!v.extensions;let Ct=Po;v.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(Ct=n.toneMapping);const Yt={shaderID:he,shaderType:v.type,shaderName:v.name,vertexShader:Se,fragmentShader:ft,defines:v.defines,customVertexShaderID:nt,customFragmentShaderID:Y,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:He,batchingColor:He&&J._colorsTexture!==null,instancing:ve,instancingColor:ve&&J.instanceColor!==null,instancingMorph:ve&&J.morphTexture!==null,outputColorSpace:me===null?n.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:hl,alphaToCoverage:!!v.alphaToCoverage,map:ot,matcap:$t,envMap:mt,envMapMode:mt&&Q.mapping,envMapCubeUVHeight:Me,aoMap:Ot,lightMap:At,bumpMap:yt,normalMap:Mt,displacementMap:O,emissiveMap:Jt,normalMapObjectSpace:Mt&&v.normalMapType===M1,normalMapTangentSpace:Mt&&v.normalMapType===Uv,metalnessMap:zt,roughnessMap:dt,anisotropy:Re,anisotropyMap:ae,clearcoat:D,clearcoatMap:Ye,clearcoatNormalMap:Fe,clearcoatRoughnessMap:fe,dispersion:_,iridescence:W,iridescenceMap:Oe,iridescenceThicknessMap:pe,sheen:ce,sheenColorMap:be,sheenRoughnessMap:Xe,specularMap:Ze,specularColorMap:qe,specularIntensityMap:kt,transmission:de,transmissionMap:H,thicknessMap:Te,gradientMap:Ne,opaque:v.transparent===!1&&v.blending===Sa&&v.alphaToCoverage===!1,alphaMap:Ke,alphaTest:Le,alphaHash:ue,combine:v.combine,mapUv:ot&&g(v.map.channel),aoMapUv:Ot&&g(v.aoMap.channel),lightMapUv:At&&g(v.lightMap.channel),bumpMapUv:yt&&g(v.bumpMap.channel),normalMapUv:Mt&&g(v.normalMap.channel),displacementMapUv:O&&g(v.displacementMap.channel),emissiveMapUv:Jt&&g(v.emissiveMap.channel),metalnessMapUv:zt&&g(v.metalnessMap.channel),roughnessMapUv:dt&&g(v.roughnessMap.channel),anisotropyMapUv:ae&&g(v.anisotropyMap.channel),clearcoatMapUv:Ye&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:Fe&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:be&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&g(v.sheenRoughnessMap.channel),specularMapUv:Ze&&g(v.specularMap.channel),specularColorMapUv:qe&&g(v.specularColorMap.channel),specularIntensityMapUv:kt&&g(v.specularIntensityMap.channel),transmissionMapUv:H&&g(v.transmissionMap.channel),thicknessMapUv:Te&&g(v.thicknessMap.channel),alphaMapUv:Ke&&g(v.alphaMap.channel),vertexTangents:!!se.attributes.tangent&&(Mt||Re),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!se.attributes.uv&&(ot||Ke),fog:!!ne,useFog:v.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||se.attributes.normal===void 0&&Mt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ye,skinning:J.isSkinnedMesh===!0,morphTargets:se.morphAttributes.position!==void 0,morphNormals:se.morphAttributes.normal!==void 0,morphColors:se.morphAttributes.color!==void 0,morphTargetsCount:$e,morphTextureStride:je,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&Z.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ct,decodeVideoTexture:ot&&v.map.isVideoTexture===!0&&Rn.getTransfer(v.map.colorSpace)===Vn,decodeVideoTextureEmissive:Jt&&v.emissiveMap.isVideoTexture===!0&&Rn.getTransfer(v.emissiveMap.colorSpace)===Vn,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===_s,flipSided:v.side===ws,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Be&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&v.extensions.multiDraw===!0||He)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function d(v){const E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(const Z in v.defines)E.push(Z),E.push(v.defines[Z]);return v.isRawShaderMaterial===!1&&(m(E,v),w(E,v),E.push(n.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function m(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapCubeUVHeight),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.morphAttributeCount),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function w(v,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),v.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),v.push(r.mask)}function R(v){const E=p[v.type];let Z;if(E){const U=Ho[E];Z=O_.clone(U.uniforms)}else Z=v.uniforms;return Z}function A(v,E){let Z=h.get(E);return Z!==void 0?++Z.usedTimes:(Z=new hS(n,E,v,s),c.push(Z),h.set(E,Z)),Z}function N(v){if(--v.usedTimes===0){const E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function M(v){a.remove(v)}function b(){a.dispose()}return{getParameters:y,getProgramCacheKey:d,getUniforms:R,acquireProgram:A,releaseProgram:N,releaseShaderCache:M,programs:c,dispose:b}}function gS(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:o}}function vS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function gg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function vg(){const n=[];let e=0;const t=[],i=[],s=[];function o(){e=0,t.length=0,i.length=0,s.length=0}function r(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,g,y,d,m){let w=n[e];return w===void 0?(w={id:u.id,object:u,geometry:p,material:g,materialVariant:r(u),groupOrder:y,renderOrder:u.renderOrder,z:d,group:m},n[e]=w):(w.id=u.id,w.object=u,w.geometry=p,w.material=g,w.materialVariant=r(u),w.groupOrder=y,w.renderOrder=u.renderOrder,w.z=d,w.group=m),e++,w}function l(u,p,g,y,d,m){const w=a(u,p,g,y,d,m);g.transmission>0?i.push(w):g.transparent===!0?s.push(w):t.push(w)}function c(u,p,g,y,d,m){const w=a(u,p,g,y,d,m);g.transmission>0?i.unshift(w):g.transparent===!0?s.unshift(w):t.unshift(w)}function h(u,p){t.length>1&&t.sort(u||vS),i.length>1&&i.sort(p||gg),s.length>1&&s.sort(p||gg)}function f(){for(let u=e,p=n.length;u<p;u++){const g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:o,push:l,unshift:c,finish:f,sort:h}}function xS(){let n=new WeakMap;function e(i,s){const o=n.get(i);let r;return o===void 0?(r=new vg,n.set(i,[r])):s>=o.length?(r=new vg,o.push(r)):r=o[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function yS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ce};break;case"SpotLight":t={position:new I,direction:new I,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function _S(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let wS=0;function bS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function MS(n){const e=new yS,t=_S(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);const s=new I,o=new gn,r=new gn;function a(c){let h=0,f=0,u=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let p=0,g=0,y=0,d=0,m=0,w=0,R=0,A=0,N=0,M=0,b=0;c.sort(bS);for(let E=0,Z=c.length;E<Z;E++){const U=c[E],J=U.color,ne=U.intensity,se=U.distance;let B=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===ul?B=U.shadow.map.texture:B=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=J.r*ne,f+=J.g*ne,u+=J.b*ne;else if(U.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(U.sh.coefficients[X],ne);b++}else if(U.isDirectionalLight){const X=e.get(U);if(X.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const Q=U.shadow,Me=t.get(U);Me.shadowIntensity=Q.intensity,Me.shadowBias=Q.bias,Me.shadowNormalBias=Q.normalBias,Me.shadowRadius=Q.radius,Me.shadowMapSize=Q.mapSize,i.directionalShadow[p]=Me,i.directionalShadowMap[p]=B,i.directionalShadowMatrix[p]=U.shadow.matrix,w++}i.directional[p]=X,p++}else if(U.isSpotLight){const X=e.get(U);X.position.setFromMatrixPosition(U.matrixWorld),X.color.copy(J).multiplyScalar(ne),X.distance=se,X.coneCos=Math.cos(U.angle),X.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),X.decay=U.decay,i.spot[y]=X;const Q=U.shadow;if(U.map&&(i.spotLightMap[N]=U.map,N++,Q.updateMatrices(U),U.castShadow&&M++),i.spotLightMatrix[y]=Q.matrix,U.castShadow){const Me=t.get(U);Me.shadowIntensity=Q.intensity,Me.shadowBias=Q.bias,Me.shadowNormalBias=Q.normalBias,Me.shadowRadius=Q.radius,Me.shadowMapSize=Q.mapSize,i.spotShadow[y]=Me,i.spotShadowMap[y]=B,A++}y++}else if(U.isRectAreaLight){const X=e.get(U);X.color.copy(J).multiplyScalar(ne),X.halfWidth.set(U.width*.5,0,0),X.halfHeight.set(0,U.height*.5,0),i.rectArea[d]=X,d++}else if(U.isPointLight){const X=e.get(U);if(X.color.copy(U.color).multiplyScalar(U.intensity),X.distance=U.distance,X.decay=U.decay,U.castShadow){const Q=U.shadow,Me=t.get(U);Me.shadowIntensity=Q.intensity,Me.shadowBias=Q.bias,Me.shadowNormalBias=Q.normalBias,Me.shadowRadius=Q.radius,Me.shadowMapSize=Q.mapSize,Me.shadowCameraNear=Q.camera.near,Me.shadowCameraFar=Q.camera.far,i.pointShadow[g]=Me,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=U.shadow.matrix,R++}i.point[g]=X,g++}else if(U.isHemisphereLight){const X=e.get(U);X.skyColor.copy(U.color).multiplyScalar(ne),X.groundColor.copy(U.groundColor).multiplyScalar(ne),i.hemi[m]=X,m++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_FLOAT_1,i.rectAreaLTC2=ct.LTC_FLOAT_2):(i.rectAreaLTC1=ct.LTC_HALF_1,i.rectAreaLTC2=ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;const v=i.hash;(v.directionalLength!==p||v.pointLength!==g||v.spotLength!==y||v.rectAreaLength!==d||v.hemiLength!==m||v.numDirectionalShadows!==w||v.numPointShadows!==R||v.numSpotShadows!==A||v.numSpotMaps!==N||v.numLightProbes!==b)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=d,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=A+N-M,i.spotLightMap.length=N,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=b,v.directionalLength=p,v.pointLength=g,v.spotLength=y,v.rectAreaLength=d,v.hemiLength=m,v.numDirectionalShadows=w,v.numPointShadows=R,v.numSpotShadows=A,v.numSpotMaps=N,v.numLightProbes=b,i.version=wS++)}function l(c,h){let f=0,u=0,p=0,g=0,y=0;const d=h.matrixWorldInverse;for(let m=0,w=c.length;m<w;m++){const R=c[m];if(R.isDirectionalLight){const A=i.directional[f];A.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),f++}else if(R.isSpotLight){const A=i.spot[p];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),p++}else if(R.isRectAreaLight){const A=i.rectArea[g];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(d),r.identity(),o.copy(R.matrixWorld),o.premultiply(d),r.extractRotation(o),A.halfWidth.set(R.width*.5,0,0),A.halfHeight.set(0,R.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),g++}else if(R.isPointLight){const A=i.point[u];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(d),u++}else if(R.isHemisphereLight){const A=i.hemi[y];A.direction.setFromMatrixPosition(R.matrixWorld),A.direction.transformDirection(d),y++}}}return{setup:a,setupView:l,state:i}}function xg(n){const e=new MS(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function o(h){t.push(h)}function r(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function SS(n){let e=new WeakMap;function t(s,o=0){const r=e.get(s);let a;return r===void 0?(a=new xg(n),e.set(s,[a])):o>=r.length?(a=new xg(n),r.push(a)):a=r[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const TS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ES=`uniform sampler2D shadow_pass;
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
}`,AS=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],CS=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],yg=new gn,Xl=new I,$f=new I;function RS(n,e,t){let i=new ap;const s=new ht,o=new ht,r=new Mi,a=new V_,l=new H_,c={},h=t.maxTextureSize,f={[Ko]:ws,[ws]:Ko,[_s]:_s},u=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:TS,fragmentShader:ES}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new yi;g.setAttribute("position",new xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new wt(g,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lu;let m=this.type;this.render=function(M,b,v){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||M.length===0)return;this.type===n1&&(qt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Lu);const E=n.getRenderTarget(),Z=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),J=n.state;J.setBlending(yr),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const ne=m!==this.type;ne&&b.traverse(function(se){se.material&&(Array.isArray(se.material)?se.material.forEach(B=>B.needsUpdate=!0):se.material.needsUpdate=!0)});for(let se=0,B=M.length;se<B;se++){const X=M[se],Q=X.shadow;if(Q===void 0){qt("WebGLShadowMap:",X,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);const Me=Q.getFrameExtents();s.multiply(Me),o.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/Me.x),s.x=o.x*Me.x,Q.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/Me.y),s.y=o.y*Me.y,Q.mapSize.y=o.y));const he=n.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=he,Q.map===null||ne===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===ic){if(X.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new go(s.x,s.y,{format:ul,type:Zo,minFilter:Ni,magFilter:Ni,generateMipmaps:!1}),Q.map.texture.name=X.name+".shadowMap",Q.map.depthTexture=new Mc(s.x,s.y,fo),Q.map.depthTexture.name=X.name+".shadowMapDepth",Q.map.depthTexture.format=Er,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=cs,Q.map.depthTexture.magFilter=cs}else X.isPointLight?(Q.map=new jv(s.x),Q.map.depthTexture=new w_(s.x,jo)):(Q.map=new go(s.x,s.y),Q.map.depthTexture=new Mc(s.x,s.y,jo)),Q.map.depthTexture.name=X.name+".shadowMap",Q.map.depthTexture.format=Er,this.type===Lu?(Q.map.depthTexture.compareFunction=he?np:tp,Q.map.depthTexture.minFilter=Ni,Q.map.depthTexture.magFilter=Ni):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=cs,Q.map.depthTexture.magFilter=cs);Q.camera.updateProjectionMatrix()}const _e=Q.map.isWebGLCubeRenderTarget?6:1;for(let $e=0;$e<_e;$e++){if(Q.map.isWebGLCubeRenderTarget)n.setRenderTarget(Q.map,$e),n.clear();else{$e===0&&(n.setRenderTarget(Q.map),n.clear());const je=Q.getViewport($e);r.set(o.x*je.x,o.y*je.y,o.x*je.z,o.y*je.w),J.viewport(r)}if(X.isPointLight){const je=Q.camera,Se=Q.matrix,ft=X.distance||je.far;ft!==je.far&&(je.far=ft,je.updateProjectionMatrix()),Xl.setFromMatrixPosition(X.matrixWorld),je.position.copy(Xl),$f.copy(je.position),$f.add(AS[$e]),je.up.copy(CS[$e]),je.lookAt($f),je.updateMatrixWorld(),Se.makeTranslation(-Xl.x,-Xl.y,-Xl.z),yg.multiplyMatrices(je.projectionMatrix,je.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(yg,je.coordinateSystem,je.reversedDepth)}else Q.updateMatrices(X);i=Q.getFrustum(),A(b,v,Q.camera,X,this.type)}Q.isPointLightShadow!==!0&&this.type===ic&&w(Q,v),Q.needsUpdate=!1}m=this.type,d.needsUpdate=!1,n.setRenderTarget(E,Z,U)};function w(M,b){const v=e.update(y);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new go(s.x,s.y,{format:ul,type:Zo})),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(b,null,v,u,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(b,null,v,p,y,null)}function R(M,b,v,E){let Z=null;const U=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)Z=U;else if(Z=v.isPointLight===!0?l:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const J=Z.uuid,ne=b.uuid;let se=c[J];se===void 0&&(se={},c[J]=se);let B=se[ne];B===void 0&&(B=Z.clone(),se[ne]=B,b.addEventListener("dispose",N)),Z=B}if(Z.visible=b.visible,Z.wireframe=b.wireframe,E===ic?Z.side=b.shadowSide!==null?b.shadowSide:b.side:Z.side=b.shadowSide!==null?b.shadowSide:f[b.side],Z.alphaMap=b.alphaMap,Z.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,Z.map=b.map,Z.clipShadows=b.clipShadows,Z.clippingPlanes=b.clippingPlanes,Z.clipIntersection=b.clipIntersection,Z.displacementMap=b.displacementMap,Z.displacementScale=b.displacementScale,Z.displacementBias=b.displacementBias,Z.wireframeLinewidth=b.wireframeLinewidth,Z.linewidth=b.linewidth,v.isPointLight===!0&&Z.isMeshDistanceMaterial===!0){const J=n.properties.get(Z);J.light=v}return Z}function A(M,b,v,E,Z){if(M.visible===!1)return;if(M.layers.test(b.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&Z===ic)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);const ne=e.update(M),se=M.material;if(Array.isArray(se)){const B=ne.groups;for(let X=0,Q=B.length;X<Q;X++){const Me=B[X],he=se[Me.materialIndex];if(he&&he.visible){const _e=R(M,he,E,Z);M.onBeforeShadow(n,M,b,v,ne,_e,Me),n.renderBufferDirect(v,null,ne,_e,M,Me),M.onAfterShadow(n,M,b,v,ne,_e,Me)}}}else if(se.visible){const B=R(M,se,E,Z);M.onBeforeShadow(n,M,b,v,ne,B,null),n.renderBufferDirect(v,null,ne,B,M,null),M.onAfterShadow(n,M,b,v,ne,B,null)}}const J=M.children;for(let ne=0,se=J.length;ne<se;ne++)A(J[ne],b,v,E,Z)}function N(M){M.target.removeEventListener("dispose",N);for(const v in c){const E=c[v],Z=M.target.uuid;Z in E&&(E[Z].dispose(),delete E[Z])}}}function PS(n,e){function t(){let H=!1;const Te=new Mi;let Ne=null;const Ke=new Mi(0,0,0,0);return{setMask:function(Le){Ne!==Le&&!H&&(n.colorMask(Le,Le,Le,Le),Ne=Le)},setLocked:function(Le){H=Le},setClear:function(Le,ue,Be,Ct,Yt){Yt===!0&&(Le*=Ct,ue*=Ct,Be*=Ct),Te.set(Le,ue,Be,Ct),Ke.equals(Te)===!1&&(n.clearColor(Le,ue,Be,Ct),Ke.copy(Te))},reset:function(){H=!1,Ne=null,Ke.set(-1,0,0,0)}}}function i(){let H=!1,Te=!1,Ne=null,Ke=null,Le=null;return{setReversed:function(ue){if(Te!==ue){const Be=e.get("EXT_clip_control");ue?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),Te=ue;const Ct=Le;Le=null,this.setClear(Ct)}},getReversed:function(){return Te},setTest:function(ue){ue?me(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(ue){Ne!==ue&&!H&&(n.depthMask(ue),Ne=ue)},setFunc:function(ue){if(Te&&(ue=F1[ue]),Ke!==ue){switch(ue){case fd:n.depthFunc(n.NEVER);break;case dd:n.depthFunc(n.ALWAYS);break;case pd:n.depthFunc(n.LESS);break;case ll:n.depthFunc(n.LEQUAL);break;case md:n.depthFunc(n.EQUAL);break;case gd:n.depthFunc(n.GEQUAL);break;case vd:n.depthFunc(n.GREATER);break;case xd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ke=ue}},setLocked:function(ue){H=ue},setClear:function(ue){Le!==ue&&(Le=ue,Te&&(ue=1-ue),n.clearDepth(ue))},reset:function(){H=!1,Ne=null,Ke=null,Le=null,Te=!1}}}function s(){let H=!1,Te=null,Ne=null,Ke=null,Le=null,ue=null,Be=null,Ct=null,Yt=null;return{setTest:function(Ge){H||(Ge?me(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(Ge){Te!==Ge&&!H&&(n.stencilMask(Ge),Te=Ge)},setFunc:function(Ge,rn,Mn){(Ne!==Ge||Ke!==rn||Le!==Mn)&&(n.stencilFunc(Ge,rn,Mn),Ne=Ge,Ke=rn,Le=Mn)},setOp:function(Ge,rn,Mn){(ue!==Ge||Be!==rn||Ct!==Mn)&&(n.stencilOp(Ge,rn,Mn),ue=Ge,Be=rn,Ct=Mn)},setLocked:function(Ge){H=Ge},setClear:function(Ge){Yt!==Ge&&(n.clearStencil(Ge),Yt=Ge)},reset:function(){H=!1,Te=null,Ne=null,Ke=null,Le=null,ue=null,Be=null,Ct=null,Yt=null}}}const o=new t,r=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},f={},u=new WeakMap,p=[],g=null,y=!1,d=null,m=null,w=null,R=null,A=null,N=null,M=null,b=new Ce(0,0,0),v=0,E=!1,Z=null,U=null,J=null,ne=null,se=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,Q=0;const Me=n.getParameter(n.VERSION);Me.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Me)[1]),X=Q>=1):Me.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Me)[1]),X=Q>=2);let he=null,_e={};const $e=n.getParameter(n.SCISSOR_BOX),je=n.getParameter(n.VIEWPORT),Se=new Mi().fromArray($e),ft=new Mi().fromArray(je);function nt(H,Te,Ne,Ke){const Le=new Uint8Array(4),ue=n.createTexture();n.bindTexture(H,ue),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<Ne;Be++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(Te,0,n.RGBA,1,1,Ke,0,n.RGBA,n.UNSIGNED_BYTE,Le):n.texImage2D(Te+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Le);return ue}const Y={};Y[n.TEXTURE_2D]=nt(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=nt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=nt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=nt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),me(n.DEPTH_TEST),r.setFunc(ll),yt(!1),Mt(gm),me(n.CULL_FACE),Ot(yr);function me(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function ye(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function ve(H,Te){return f[H]!==Te?(n.bindFramebuffer(H,Te),f[H]=Te,H===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Te),H===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Te),!0):!1}function He(H,Te){let Ne=p,Ke=!1;if(H){Ne=u.get(Te),Ne===void 0&&(Ne=[],u.set(Te,Ne));const Le=H.textures;if(Ne.length!==Le.length||Ne[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,Be=Le.length;ue<Be;ue++)Ne[ue]=n.COLOR_ATTACHMENT0+ue;Ne.length=Le.length,Ke=!0}}else Ne[0]!==n.BACK&&(Ne[0]=n.BACK,Ke=!0);Ke&&n.drawBuffers(Ne)}function ot(H){return g!==H?(n.useProgram(H),g=H,!0):!1}const $t={[Wr]:n.FUNC_ADD,[i1]:n.FUNC_SUBTRACT,[s1]:n.FUNC_REVERSE_SUBTRACT};$t[o1]=n.MIN,$t[r1]=n.MAX;const mt={[a1]:n.ZERO,[wv]:n.ONE,[l1]:n.SRC_COLOR,[hd]:n.SRC_ALPHA,[p1]:n.SRC_ALPHA_SATURATE,[f1]:n.DST_COLOR,[u1]:n.DST_ALPHA,[c1]:n.ONE_MINUS_SRC_COLOR,[Zu]:n.ONE_MINUS_SRC_ALPHA,[d1]:n.ONE_MINUS_DST_COLOR,[h1]:n.ONE_MINUS_DST_ALPHA,[m1]:n.CONSTANT_COLOR,[g1]:n.ONE_MINUS_CONSTANT_COLOR,[v1]:n.CONSTANT_ALPHA,[x1]:n.ONE_MINUS_CONSTANT_ALPHA};function Ot(H,Te,Ne,Ke,Le,ue,Be,Ct,Yt,Ge){if(H===yr){y===!0&&(ye(n.BLEND),y=!1);return}if(y===!1&&(me(n.BLEND),y=!0),H!==_v){if(H!==d||Ge!==E){if((m!==Wr||A!==Wr)&&(n.blendEquation(n.FUNC_ADD),m=Wr,A=Wr),Ge)switch(H){case Sa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wn:n.blendFunc(n.ONE,n.ONE);break;case vm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Cn("WebGLState: Invalid blending: ",H);break}else switch(H){case Sa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vm:Cn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xm:Cn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Cn("WebGLState: Invalid blending: ",H);break}w=null,R=null,N=null,M=null,b.set(0,0,0),v=0,d=H,E=Ge}return}Le=Le||Te,ue=ue||Ne,Be=Be||Ke,(Te!==m||Le!==A)&&(n.blendEquationSeparate($t[Te],$t[Le]),m=Te,A=Le),(Ne!==w||Ke!==R||ue!==N||Be!==M)&&(n.blendFuncSeparate(mt[Ne],mt[Ke],mt[ue],mt[Be]),w=Ne,R=Ke,N=ue,M=Be),(Ct.equals(b)===!1||Yt!==v)&&(n.blendColor(Ct.r,Ct.g,Ct.b,Yt),b.copy(Ct),v=Yt),d=H,E=!1}function At(H,Te){H.side===_s?ye(n.CULL_FACE):me(n.CULL_FACE);let Ne=H.side===ws;Te&&(Ne=!Ne),yt(Ne),H.blending===Sa&&H.transparent===!1?Ot(yr):Ot(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),o.setMask(H.colorWrite);const Ke=H.stencilWrite;a.setTest(Ke),Ke&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Jt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function yt(H){Z!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),Z=H)}function Mt(H){H!==e1?(me(n.CULL_FACE),H!==U&&(H===gm?n.cullFace(n.BACK):H===t1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),U=H}function O(H){H!==J&&(X&&n.lineWidth(H),J=H)}function Jt(H,Te,Ne){H?(me(n.POLYGON_OFFSET_FILL),(ne!==Te||se!==Ne)&&(ne=Te,se=Ne,r.getReversed()&&(Te=-Te),n.polygonOffset(Te,Ne))):ye(n.POLYGON_OFFSET_FILL)}function zt(H){H?me(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function dt(H){H===void 0&&(H=n.TEXTURE0+B-1),he!==H&&(n.activeTexture(H),he=H)}function Re(H,Te,Ne){Ne===void 0&&(he===null?Ne=n.TEXTURE0+B-1:Ne=he);let Ke=_e[Ne];Ke===void 0&&(Ke={type:void 0,texture:void 0},_e[Ne]=Ke),(Ke.type!==H||Ke.texture!==Te)&&(he!==Ne&&(n.activeTexture(Ne),he=Ne),n.bindTexture(H,Te||Y[H]),Ke.type=H,Ke.texture=Te)}function D(){const H=_e[he];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function _(){try{n.compressedTexImage2D(...arguments)}catch(H){Cn("WebGLState:",H)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(H){Cn("WebGLState:",H)}}function ce(){try{n.texSubImage2D(...arguments)}catch(H){Cn("WebGLState:",H)}}function de(){try{n.texSubImage3D(...arguments)}catch(H){Cn("WebGLState:",H)}}function ae(){try{n.compressedTexSubImage2D(...arguments)}catch(H){Cn("WebGLState:",H)}}function Ye(){try{n.compressedTexSubImage3D(...arguments)}catch(H){Cn("WebGLState:",H)}}function Fe(){try{n.texStorage2D(...arguments)}catch(H){Cn("WebGLState:",H)}}function fe(){try{n.texStorage3D(...arguments)}catch(H){Cn("WebGLState:",H)}}function Oe(){try{n.texImage2D(...arguments)}catch(H){Cn("WebGLState:",H)}}function pe(){try{n.texImage3D(...arguments)}catch(H){Cn("WebGLState:",H)}}function be(H){Se.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),Se.copy(H))}function Xe(H){ft.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),ft.copy(H))}function Ze(H,Te){let Ne=c.get(Te);Ne===void 0&&(Ne=new WeakMap,c.set(Te,Ne));let Ke=Ne.get(H);Ke===void 0&&(Ke=n.getUniformBlockIndex(Te,H.name),Ne.set(H,Ke))}function qe(H,Te){const Ke=c.get(Te).get(H);l.get(Te)!==Ke&&(n.uniformBlockBinding(Te,Ke,H.__bindingPointIndex),l.set(Te,Ke))}function kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},he=null,_e={},f={},u=new WeakMap,p=[],g=null,y=!1,d=null,m=null,w=null,R=null,A=null,N=null,M=null,b=new Ce(0,0,0),v=0,E=!1,Z=null,U=null,J=null,ne=null,se=null,Se.set(0,0,n.canvas.width,n.canvas.height),ft.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:me,disable:ye,bindFramebuffer:ve,drawBuffers:He,useProgram:ot,setBlending:Ot,setMaterial:At,setFlipSided:yt,setCullFace:Mt,setLineWidth:O,setPolygonOffset:Jt,setScissorTest:zt,activeTexture:dt,bindTexture:Re,unbindTexture:D,compressedTexImage2D:_,compressedTexImage3D:W,texImage2D:Oe,texImage3D:pe,updateUBOMapping:Ze,uniformBlockBinding:qe,texStorage2D:Fe,texStorage3D:fe,texSubImage2D:ce,texSubImage3D:de,compressedTexSubImage2D:ae,compressedTexSubImage3D:Ye,scissor:be,viewport:Xe,reset:kt}}function LS(n,e,t,i,s,o,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap;let f;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,_){return p?new OffscreenCanvas(D,_):Qu("canvas")}function y(D,_,W){let ce=1;const de=Re(D);if((de.width>W||de.height>W)&&(ce=W/Math.max(de.width,de.height)),ce<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ae=Math.floor(ce*de.width),Ye=Math.floor(ce*de.height);f===void 0&&(f=g(ae,Ye));const Fe=_?g(ae,Ye):f;return Fe.width=ae,Fe.height=Ye,Fe.getContext("2d").drawImage(D,0,0,ae,Ye),qt("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+ae+"x"+Ye+")."),Fe}else return"data"in D&&qt("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),D;return D}function d(D){return D.generateMipmaps}function m(D){n.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(D,_,W,ce,de=!1){if(D!==null){if(n[D]!==void 0)return n[D];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ae=_;if(_===n.RED&&(W===n.FLOAT&&(ae=n.R32F),W===n.HALF_FLOAT&&(ae=n.R16F),W===n.UNSIGNED_BYTE&&(ae=n.R8)),_===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(ae=n.R8UI),W===n.UNSIGNED_SHORT&&(ae=n.R16UI),W===n.UNSIGNED_INT&&(ae=n.R32UI),W===n.BYTE&&(ae=n.R8I),W===n.SHORT&&(ae=n.R16I),W===n.INT&&(ae=n.R32I)),_===n.RG&&(W===n.FLOAT&&(ae=n.RG32F),W===n.HALF_FLOAT&&(ae=n.RG16F),W===n.UNSIGNED_BYTE&&(ae=n.RG8)),_===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(ae=n.RG8UI),W===n.UNSIGNED_SHORT&&(ae=n.RG16UI),W===n.UNSIGNED_INT&&(ae=n.RG32UI),W===n.BYTE&&(ae=n.RG8I),W===n.SHORT&&(ae=n.RG16I),W===n.INT&&(ae=n.RG32I)),_===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),W===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),W===n.UNSIGNED_INT&&(ae=n.RGB32UI),W===n.BYTE&&(ae=n.RGB8I),W===n.SHORT&&(ae=n.RGB16I),W===n.INT&&(ae=n.RGB32I)),_===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),W===n.UNSIGNED_INT&&(ae=n.RGBA32UI),W===n.BYTE&&(ae=n.RGBA8I),W===n.SHORT&&(ae=n.RGBA16I),W===n.INT&&(ae=n.RGBA32I)),_===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(ae=n.R11F_G11F_B10F)),_===n.RGBA){const Ye=de?Ju:Rn.getTransfer(ce);W===n.FLOAT&&(ae=n.RGBA32F),W===n.HALF_FLOAT&&(ae=n.RGBA16F),W===n.UNSIGNED_BYTE&&(ae=Ye===Vn?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function A(D,_){let W;return D?_===null||_===jo||_===_c?W=n.DEPTH24_STENCIL8:_===fo?W=n.DEPTH32F_STENCIL8:_===yc&&(W=n.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===jo||_===_c?W=n.DEPTH_COMPONENT24:_===fo?W=n.DEPTH_COMPONENT32F:_===yc&&(W=n.DEPTH_COMPONENT16),W}function N(D,_){return d(D)===!0||D.isFramebufferTexture&&D.minFilter!==cs&&D.minFilter!==Ni?Math.log2(Math.max(_.width,_.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?_.mipmaps.length:1}function M(D){const _=D.target;_.removeEventListener("dispose",M),v(_),_.isVideoTexture&&h.delete(_)}function b(D){const _=D.target;_.removeEventListener("dispose",b),Z(_)}function v(D){const _=i.get(D);if(_.__webglInit===void 0)return;const W=D.source,ce=u.get(W);if(ce){const de=ce[_.__cacheKey];de.usedTimes--,de.usedTimes===0&&E(D),Object.keys(ce).length===0&&u.delete(W)}i.remove(D)}function E(D){const _=i.get(D);n.deleteTexture(_.__webglTexture);const W=D.source,ce=u.get(W);delete ce[_.__cacheKey],r.memory.textures--}function Z(D){const _=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(_.__webglFramebuffer[ce]))for(let de=0;de<_.__webglFramebuffer[ce].length;de++)n.deleteFramebuffer(_.__webglFramebuffer[ce][de]);else n.deleteFramebuffer(_.__webglFramebuffer[ce]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[ce])}else{if(Array.isArray(_.__webglFramebuffer))for(let ce=0;ce<_.__webglFramebuffer.length;ce++)n.deleteFramebuffer(_.__webglFramebuffer[ce]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ce=0;ce<_.__webglColorRenderbuffer.length;ce++)_.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[ce]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const W=D.textures;for(let ce=0,de=W.length;ce<de;ce++){const ae=i.get(W[ce]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),r.memory.textures--),i.remove(W[ce])}i.remove(D)}let U=0;function J(){U=0}function ne(){const D=U;return D>=s.maxTextures&&qt("WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),U+=1,D}function se(D){const _=[];return _.push(D.wrapS),_.push(D.wrapT),_.push(D.wrapR||0),_.push(D.magFilter),_.push(D.minFilter),_.push(D.anisotropy),_.push(D.internalFormat),_.push(D.format),_.push(D.type),_.push(D.generateMipmaps),_.push(D.premultiplyAlpha),_.push(D.flipY),_.push(D.unpackAlignment),_.push(D.colorSpace),_.join()}function B(D,_){const W=i.get(D);if(D.isVideoTexture&&zt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&W.__version!==D.version){const ce=D.image;if(ce===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(W,D,_);return}}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+_)}function X(D,_){const W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){Y(W,D,_);return}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+_)}function Q(D,_){const W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){Y(W,D,_);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+_)}function Me(D,_){const W=i.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&W.__version!==D.version){me(W,D,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+_)}const he={[yd]:n.REPEAT,[pr]:n.CLAMP_TO_EDGE,[_d]:n.MIRRORED_REPEAT},_e={[cs]:n.NEAREST,[w1]:n.NEAREST_MIPMAP_NEAREST,[Kc]:n.NEAREST_MIPMAP_LINEAR,[Ni]:n.LINEAR,[ff]:n.LINEAR_MIPMAP_NEAREST,[Xr]:n.LINEAR_MIPMAP_LINEAR},$e={[E1]:n.NEVER,[L1]:n.ALWAYS,[A1]:n.LESS,[tp]:n.LEQUAL,[C1]:n.EQUAL,[np]:n.GEQUAL,[R1]:n.GREATER,[P1]:n.NOTEQUAL};function je(D,_){if(_.type===fo&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Ni||_.magFilter===ff||_.magFilter===Kc||_.magFilter===Xr||_.minFilter===Ni||_.minFilter===ff||_.minFilter===Kc||_.minFilter===Xr)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,he[_.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,he[_.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,he[_.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,_e[_.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,_e[_.minFilter]),_.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,$e[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===cs||_.minFilter!==Kc&&_.minFilter!==Xr||_.type===fo&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Se(D,_){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,_.addEventListener("dispose",M));const ce=_.source;let de=u.get(ce);de===void 0&&(de={},u.set(ce,de));const ae=se(_);if(ae!==D.__cacheKey){de[ae]===void 0&&(de[ae]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,W=!0),de[ae].usedTimes++;const Ye=de[D.__cacheKey];Ye!==void 0&&(de[D.__cacheKey].usedTimes--,Ye.usedTimes===0&&E(_)),D.__cacheKey=ae,D.__webglTexture=de[ae].texture}return W}function ft(D,_,W){return Math.floor(Math.floor(D/W)/_)}function nt(D,_,W,ce){const ae=D.updateRanges;if(ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,W,ce,_.data);else{ae.sort((pe,be)=>pe.start-be.start);let Ye=0;for(let pe=1;pe<ae.length;pe++){const be=ae[Ye],Xe=ae[pe],Ze=be.start+be.count,qe=ft(Xe.start,_.width,4),kt=ft(be.start,_.width,4);Xe.start<=Ze+1&&qe===kt&&ft(Xe.start+Xe.count-1,_.width,4)===qe?be.count=Math.max(be.count,Xe.start+Xe.count-be.start):(++Ye,ae[Ye]=Xe)}ae.length=Ye+1;const Fe=n.getParameter(n.UNPACK_ROW_LENGTH),fe=n.getParameter(n.UNPACK_SKIP_PIXELS),Oe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let pe=0,be=ae.length;pe<be;pe++){const Xe=ae[pe],Ze=Math.floor(Xe.start/4),qe=Math.ceil(Xe.count/4),kt=Ze%_.width,H=Math.floor(Ze/_.width),Te=qe,Ne=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,kt),n.pixelStorei(n.UNPACK_SKIP_ROWS,H),t.texSubImage2D(n.TEXTURE_2D,0,kt,H,Te,Ne,W,ce,_.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),n.pixelStorei(n.UNPACK_SKIP_ROWS,Oe)}}function Y(D,_,W){let ce=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ce=n.TEXTURE_3D);const de=Se(D,_),ae=_.source;t.bindTexture(ce,D.__webglTexture,n.TEXTURE0+W);const Ye=i.get(ae);if(ae.version!==Ye.__version||de===!0){t.activeTexture(n.TEXTURE0+W);const Fe=Rn.getPrimaries(Rn.workingColorSpace),fe=_.colorSpace===hr?null:Rn.getPrimaries(_.colorSpace),Oe=_.colorSpace===hr||Fe===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let pe=y(_.image,!1,s.maxTextureSize);pe=dt(_,pe);const be=o.convert(_.format,_.colorSpace),Xe=o.convert(_.type);let Ze=R(_.internalFormat,be,Xe,_.colorSpace,_.isVideoTexture);je(ce,_);let qe;const kt=_.mipmaps,H=_.isVideoTexture!==!0,Te=Ye.__version===void 0||de===!0,Ne=ae.dataReady,Ke=N(_,pe);if(_.isDepthTexture)Ze=A(_.format===_a,_.type),Te&&(H?t.texStorage2D(n.TEXTURE_2D,1,Ze,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,Ze,pe.width,pe.height,0,be,Xe,null));else if(_.isDataTexture)if(kt.length>0){H&&Te&&t.texStorage2D(n.TEXTURE_2D,Ke,Ze,kt[0].width,kt[0].height);for(let Le=0,ue=kt.length;Le<ue;Le++)qe=kt[Le],H?Ne&&t.texSubImage2D(n.TEXTURE_2D,Le,0,0,qe.width,qe.height,be,Xe,qe.data):t.texImage2D(n.TEXTURE_2D,Le,Ze,qe.width,qe.height,0,be,Xe,qe.data);_.generateMipmaps=!1}else H?(Te&&t.texStorage2D(n.TEXTURE_2D,Ke,Ze,pe.width,pe.height),Ne&&nt(_,pe,be,Xe)):t.texImage2D(n.TEXTURE_2D,0,Ze,pe.width,pe.height,0,be,Xe,pe.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){H&&Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,Ze,kt[0].width,kt[0].height,pe.depth);for(let Le=0,ue=kt.length;Le<ue;Le++)if(qe=kt[Le],_.format!==Qs)if(be!==null)if(H){if(Ne)if(_.layerUpdates.size>0){const Be=Zm(qe.width,qe.height,_.format,_.type);for(const Ct of _.layerUpdates){const Yt=qe.data.subarray(Ct*Be/qe.data.BYTES_PER_ELEMENT,(Ct+1)*Be/qe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Le,0,0,Ct,qe.width,qe.height,1,be,Yt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Le,0,0,0,qe.width,qe.height,pe.depth,be,qe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Le,Ze,qe.width,qe.height,pe.depth,0,qe.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?Ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Le,0,0,0,qe.width,qe.height,pe.depth,be,Xe,qe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Le,Ze,qe.width,qe.height,pe.depth,0,be,Xe,qe.data)}else{H&&Te&&t.texStorage2D(n.TEXTURE_2D,Ke,Ze,kt[0].width,kt[0].height);for(let Le=0,ue=kt.length;Le<ue;Le++)qe=kt[Le],_.format!==Qs?be!==null?H?Ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,Le,0,0,qe.width,qe.height,be,qe.data):t.compressedTexImage2D(n.TEXTURE_2D,Le,Ze,qe.width,qe.height,0,qe.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?Ne&&t.texSubImage2D(n.TEXTURE_2D,Le,0,0,qe.width,qe.height,be,Xe,qe.data):t.texImage2D(n.TEXTURE_2D,Le,Ze,qe.width,qe.height,0,be,Xe,qe.data)}else if(_.isDataArrayTexture)if(H){if(Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,Ze,pe.width,pe.height,pe.depth),Ne)if(_.layerUpdates.size>0){const Le=Zm(pe.width,pe.height,_.format,_.type);for(const ue of _.layerUpdates){const Be=pe.data.subarray(ue*Le/pe.data.BYTES_PER_ELEMENT,(ue+1)*Le/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ue,pe.width,pe.height,1,be,Xe,Be)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,be,Xe,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ze,pe.width,pe.height,pe.depth,0,be,Xe,pe.data);else if(_.isData3DTexture)H?(Te&&t.texStorage3D(n.TEXTURE_3D,Ke,Ze,pe.width,pe.height,pe.depth),Ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,be,Xe,pe.data)):t.texImage3D(n.TEXTURE_3D,0,Ze,pe.width,pe.height,pe.depth,0,be,Xe,pe.data);else if(_.isFramebufferTexture){if(Te)if(H)t.texStorage2D(n.TEXTURE_2D,Ke,Ze,pe.width,pe.height);else{let Le=pe.width,ue=pe.height;for(let Be=0;Be<Ke;Be++)t.texImage2D(n.TEXTURE_2D,Be,Ze,Le,ue,0,be,Xe,null),Le>>=1,ue>>=1}}else if(kt.length>0){if(H&&Te){const Le=Re(kt[0]);t.texStorage2D(n.TEXTURE_2D,Ke,Ze,Le.width,Le.height)}for(let Le=0,ue=kt.length;Le<ue;Le++)qe=kt[Le],H?Ne&&t.texSubImage2D(n.TEXTURE_2D,Le,0,0,be,Xe,qe):t.texImage2D(n.TEXTURE_2D,Le,Ze,be,Xe,qe);_.generateMipmaps=!1}else if(H){if(Te){const Le=Re(pe);t.texStorage2D(n.TEXTURE_2D,Ke,Ze,Le.width,Le.height)}Ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,Xe,pe)}else t.texImage2D(n.TEXTURE_2D,0,Ze,be,Xe,pe);d(_)&&m(ce),Ye.__version=ae.version,_.onUpdate&&_.onUpdate(_)}D.__version=_.version}function me(D,_,W){if(_.image.length!==6)return;const ce=Se(D,_),de=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+W);const ae=i.get(de);if(de.version!==ae.__version||ce===!0){t.activeTexture(n.TEXTURE0+W);const Ye=Rn.getPrimaries(Rn.workingColorSpace),Fe=_.colorSpace===hr?null:Rn.getPrimaries(_.colorSpace),fe=_.colorSpace===hr||Ye===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const Oe=_.isCompressedTexture||_.image[0].isCompressedTexture,pe=_.image[0]&&_.image[0].isDataTexture,be=[];for(let ue=0;ue<6;ue++)!Oe&&!pe?be[ue]=y(_.image[ue],!0,s.maxCubemapSize):be[ue]=pe?_.image[ue].image:_.image[ue],be[ue]=dt(_,be[ue]);const Xe=be[0],Ze=o.convert(_.format,_.colorSpace),qe=o.convert(_.type),kt=R(_.internalFormat,Ze,qe,_.colorSpace),H=_.isVideoTexture!==!0,Te=ae.__version===void 0||ce===!0,Ne=de.dataReady;let Ke=N(_,Xe);je(n.TEXTURE_CUBE_MAP,_);let Le;if(Oe){H&&Te&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ke,kt,Xe.width,Xe.height);for(let ue=0;ue<6;ue++){Le=be[ue].mipmaps;for(let Be=0;Be<Le.length;Be++){const Ct=Le[Be];_.format!==Qs?Ze!==null?H?Ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be,0,0,Ct.width,Ct.height,Ze,Ct.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be,kt,Ct.width,Ct.height,0,Ct.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?Ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be,0,0,Ct.width,Ct.height,Ze,qe,Ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be,kt,Ct.width,Ct.height,0,Ze,qe,Ct.data)}}}else{if(Le=_.mipmaps,H&&Te){Le.length>0&&Ke++;const ue=Re(be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ke,kt,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(pe){H?Ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,be[ue].width,be[ue].height,Ze,qe,be[ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,kt,be[ue].width,be[ue].height,0,Ze,qe,be[ue].data);for(let Be=0;Be<Le.length;Be++){const Yt=Le[Be].image[ue].image;H?Ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be+1,0,0,Yt.width,Yt.height,Ze,qe,Yt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be+1,kt,Yt.width,Yt.height,0,Ze,qe,Yt.data)}}else{H?Ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ze,qe,be[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,kt,Ze,qe,be[ue]);for(let Be=0;Be<Le.length;Be++){const Ct=Le[Be];H?Ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be+1,0,0,Ze,qe,Ct.image[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Be+1,kt,Ze,qe,Ct.image[ue])}}}d(_)&&m(n.TEXTURE_CUBE_MAP),ae.__version=de.version,_.onUpdate&&_.onUpdate(_)}D.__version=_.version}function ye(D,_,W,ce,de,ae){const Ye=o.convert(W.format,W.colorSpace),Fe=o.convert(W.type),fe=R(W.internalFormat,Ye,Fe,W.colorSpace),Oe=i.get(_),pe=i.get(W);if(pe.__renderTarget=_,!Oe.__hasExternalTextures){const be=Math.max(1,_.width>>ae),Xe=Math.max(1,_.height>>ae);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,ae,fe,be,Xe,_.depth,0,Ye,Fe,null):t.texImage2D(de,ae,fe,be,Xe,0,Ye,Fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),Jt(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,de,pe.__webglTexture,0,O(_)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,de,pe.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(D,_,W){if(n.bindRenderbuffer(n.RENDERBUFFER,D),_.depthBuffer){const ce=_.depthTexture,de=ce&&ce.isDepthTexture?ce.type:null,ae=A(_.stencilBuffer,de),Ye=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Jt(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,O(_),ae,_.width,_.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,O(_),ae,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ae,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ye,n.RENDERBUFFER,D)}else{const ce=_.textures;for(let de=0;de<ce.length;de++){const ae=ce[de],Ye=o.convert(ae.format,ae.colorSpace),Fe=o.convert(ae.type),fe=R(ae.internalFormat,Ye,Fe,ae.colorSpace);Jt(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,O(_),fe,_.width,_.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,O(_),fe,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,fe,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function He(D,_,W){const ce=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const de=i.get(_.depthTexture);if(de.__renderTarget=_,(!de.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),ce){if(de.__webglInit===void 0&&(de.__webglInit=!0,_.depthTexture.addEventListener("dispose",M)),de.__webglTexture===void 0){de.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,de.__webglTexture),je(n.TEXTURE_CUBE_MAP,_.depthTexture);const Oe=o.convert(_.depthTexture.format),pe=o.convert(_.depthTexture.type);let be;_.depthTexture.format===Er?be=n.DEPTH_COMPONENT24:_.depthTexture.format===_a&&(be=n.DEPTH24_STENCIL8);for(let Xe=0;Xe<6;Xe++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,be,_.width,_.height,0,Oe,pe,null)}}else B(_.depthTexture,0);const ae=de.__webglTexture,Ye=O(_),Fe=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,fe=_.depthTexture.format===_a?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===Er)Jt(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,Fe,ae,0,Ye):n.framebufferTexture2D(n.FRAMEBUFFER,fe,Fe,ae,0);else if(_.depthTexture.format===_a)Jt(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,Fe,ae,0,Ye):n.framebufferTexture2D(n.FRAMEBUFFER,fe,Fe,ae,0);else throw new Error("Unknown depthTexture format")}function ot(D){const _=i.get(D),W=D.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==D.depthTexture){const ce=D.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ce){const de=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ce.removeEventListener("dispose",de)};ce.addEventListener("dispose",de),_.__depthDisposeCallback=de}_.__boundDepthTexture=ce}if(D.depthTexture&&!_.__autoAllocateDepthBuffer)if(W)for(let ce=0;ce<6;ce++)He(_.__webglFramebuffer[ce],D,ce);else{const ce=D.texture.mipmaps;ce&&ce.length>0?He(_.__webglFramebuffer[0],D,0):He(_.__webglFramebuffer,D,0)}else if(W){_.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[ce]),_.__webglDepthbuffer[ce]===void 0)_.__webglDepthbuffer[ce]=n.createRenderbuffer(),ve(_.__webglDepthbuffer[ce],D,!1);else{const de=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=_.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,ae)}}else{const ce=D.texture.mipmaps;if(ce&&ce.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),ve(_.__webglDepthbuffer,D,!1);else{const de=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,ae)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(D,_,W){const ce=i.get(D);_!==void 0&&ye(ce.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&ot(D)}function mt(D){const _=D.texture,W=i.get(D),ce=i.get(_);D.addEventListener("dispose",b);const de=D.textures,ae=D.isWebGLCubeRenderTarget===!0,Ye=de.length>1;if(Ye||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=_.version,r.memory.textures++),ae){W.__webglFramebuffer=[];for(let Fe=0;Fe<6;Fe++)if(_.mipmaps&&_.mipmaps.length>0){W.__webglFramebuffer[Fe]=[];for(let fe=0;fe<_.mipmaps.length;fe++)W.__webglFramebuffer[Fe][fe]=n.createFramebuffer()}else W.__webglFramebuffer[Fe]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){W.__webglFramebuffer=[];for(let Fe=0;Fe<_.mipmaps.length;Fe++)W.__webglFramebuffer[Fe]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Ye)for(let Fe=0,fe=de.length;Fe<fe;Fe++){const Oe=i.get(de[Fe]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=n.createTexture(),r.memory.textures++)}if(D.samples>0&&Jt(D)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Fe=0;Fe<de.length;Fe++){const fe=de[Fe];W.__webglColorRenderbuffer[Fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[Fe]);const Oe=o.convert(fe.format,fe.colorSpace),pe=o.convert(fe.type),be=R(fe.internalFormat,Oe,pe,fe.colorSpace,D.isXRRenderTarget===!0),Xe=O(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,be,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,W.__webglColorRenderbuffer[Fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),ve(W.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),je(n.TEXTURE_CUBE_MAP,_);for(let Fe=0;Fe<6;Fe++)if(_.mipmaps&&_.mipmaps.length>0)for(let fe=0;fe<_.mipmaps.length;fe++)ye(W.__webglFramebuffer[Fe][fe],D,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,fe);else ye(W.__webglFramebuffer[Fe],D,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0);d(_)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ye){for(let Fe=0,fe=de.length;Fe<fe;Fe++){const Oe=de[Fe],pe=i.get(Oe);let be=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(be=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,pe.__webglTexture),je(be,Oe),ye(W.__webglFramebuffer,D,Oe,n.COLOR_ATTACHMENT0+Fe,be,0),d(Oe)&&m(be)}t.unbindTexture()}else{let Fe=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Fe=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Fe,ce.__webglTexture),je(Fe,_),_.mipmaps&&_.mipmaps.length>0)for(let fe=0;fe<_.mipmaps.length;fe++)ye(W.__webglFramebuffer[fe],D,_,n.COLOR_ATTACHMENT0,Fe,fe);else ye(W.__webglFramebuffer,D,_,n.COLOR_ATTACHMENT0,Fe,0);d(_)&&m(Fe),t.unbindTexture()}D.depthBuffer&&ot(D)}function Ot(D){const _=D.textures;for(let W=0,ce=_.length;W<ce;W++){const de=_[W];if(d(de)){const ae=w(D),Ye=i.get(de).__webglTexture;t.bindTexture(ae,Ye),m(ae),t.unbindTexture()}}}const At=[],yt=[];function Mt(D){if(D.samples>0){if(Jt(D)===!1){const _=D.textures,W=D.width,ce=D.height;let de=n.COLOR_BUFFER_BIT;const ae=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ye=i.get(D),Fe=_.length>1;if(Fe)for(let Oe=0;Oe<_.length;Oe++)t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer);const fe=D.texture.mipmaps;fe&&fe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let Oe=0;Oe<_.length;Oe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),Fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ye.__webglColorRenderbuffer[Oe]);const pe=i.get(_[Oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pe,0)}n.blitFramebuffer(0,0,W,ce,0,0,W,ce,de,n.NEAREST),l===!0&&(At.length=0,yt.length=0,At.push(n.COLOR_ATTACHMENT0+Oe),D.depthBuffer&&D.resolveDepthBuffer===!1&&(At.push(ae),yt.push(ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,yt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,At))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Fe)for(let Oe=0;Oe<_.length;Oe++){t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,Ye.__webglColorRenderbuffer[Oe]);const pe=i.get(_[Oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const _=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function O(D){return Math.min(s.maxSamples,D.samples)}function Jt(D){const _=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function zt(D){const _=r.render.frame;h.get(D)!==_&&(h.set(D,_),D.update())}function dt(D,_){const W=D.colorSpace,ce=D.format,de=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==hl&&W!==hr&&(Rn.getTransfer(W)===Vn?(ce!==Qs||de!==Ds)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Cn("WebGLTextures: Unsupported texture color space:",W)),_}function Re(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=ne,this.resetTextureUnits=J,this.setTexture2D=B,this.setTexture2DArray=X,this.setTexture3D=Q,this.setTextureCube=Me,this.rebindTextures=$t,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=Ot,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Jt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function DS(n,e){function t(i,s=hr){let o;const r=Rn.getTransfer(s);if(i===Ds)return n.UNSIGNED_BYTE;if(i===K0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===j0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kv)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Iv)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lv)return n.BYTE;if(i===Dv)return n.SHORT;if(i===yc)return n.UNSIGNED_SHORT;if(i===Y0)return n.INT;if(i===jo)return n.UNSIGNED_INT;if(i===fo)return n.FLOAT;if(i===Zo)return n.HALF_FLOAT;if(i===Fv)return n.ALPHA;if(i===Nv)return n.RGB;if(i===Qs)return n.RGBA;if(i===Er)return n.DEPTH_COMPONENT;if(i===_a)return n.DEPTH_STENCIL;if(i===Z0)return n.RED;if(i===J0)return n.RED_INTEGER;if(i===ul)return n.RG;if(i===Q0)return n.RG_INTEGER;if(i===ep)return n.RGBA_INTEGER;if(i===Du||i===ku||i===Iu||i===Fu)if(r===Vn)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Du)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ku)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Iu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Du)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ku)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Iu)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fu)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wd||i===bd||i===Md||i===Sd)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===wd)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bd)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Md)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sd)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Td||i===Ed||i===Ad||i===Cd||i===Rd||i===Pd||i===Ld)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Td||i===Ed)return r===Vn?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Ad)return r===Vn?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Cd)return o.COMPRESSED_R11_EAC;if(i===Rd)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Pd)return o.COMPRESSED_RG11_EAC;if(i===Ld)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Dd||i===kd||i===Id||i===Fd||i===Nd||i===Ud||i===Od||i===Bd||i===zd||i===Gd||i===Vd||i===Hd||i===Wd||i===$d)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Dd)return r===Vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kd)return r===Vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Id)return r===Vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fd)return r===Vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nd)return r===Vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ud)return r===Vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Od)return r===Vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bd)return r===Vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zd)return r===Vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gd)return r===Vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vd)return r===Vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hd)return r===Vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wd)return r===Vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$d)return r===Vn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xd||i===qd||i===Yd)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===Xd)return r===Vn?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qd)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yd)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kd||i===jd||i===Zd||i===Jd)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===Kd)return o.COMPRESSED_RED_RGTC1_EXT;if(i===jd)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zd)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jd)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_c?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const kS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IS=`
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

}`;class FS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Wv(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new bn({vertexShader:kS,fragmentShader:IS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class NS extends _l{constructor(e,t){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,g=null;const y=typeof XRWebGLBinding<"u",d=new FS,m={},w=t.getContextAttributes();let R=null,A=null;const N=[],M=[],b=new ht;let v=null;const E=new Zs;E.viewport=new Mi;const Z=new Zs;Z.viewport=new Mi;const U=[E,Z],J=new q_;let ne=null,se=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let me=N[Y];return me===void 0&&(me=new xf,N[Y]=me),me.getTargetRaySpace()},this.getControllerGrip=function(Y){let me=N[Y];return me===void 0&&(me=new xf,N[Y]=me),me.getGripSpace()},this.getHand=function(Y){let me=N[Y];return me===void 0&&(me=new xf,N[Y]=me),me.getHandSpace()};function B(Y){const me=M.indexOf(Y.inputSource);if(me===-1)return;const ye=N[me];ye!==void 0&&(ye.update(Y.inputSource,Y.frame,c||r),ye.dispatchEvent({type:Y.type,data:Y.inputSource}))}function X(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<N.length;Y++){const me=M[Y];me!==null&&(M[Y]=null,N[Y].disconnect(me))}ne=null,se=null,d.reset();for(const Y in m)delete m[Y];e.setRenderTarget(R),p=null,u=null,f=null,s=null,A=null,nt.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){o=Y,i.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",X),s.addEventListener("inputsourceschange",Q),w.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(b),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,ve=null,He=null;w.depth&&(He=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=w.stencil?_a:Er,ve=w.stencil?_c:jo);const ot={colorFormat:t.RGBA8,depthFormat:He,scaleFactor:o};f=this.getBinding(),u=f.createProjectionLayer(ot),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),A=new go(u.textureWidth,u.textureHeight,{format:Qs,type:Ds,depthTexture:new Mc(u.textureWidth,u.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ye={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new go(p.framebufferWidth,p.framebufferHeight,{format:Qs,type:Ds,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function Q(Y){for(let me=0;me<Y.removed.length;me++){const ye=Y.removed[me],ve=M.indexOf(ye);ve>=0&&(M[ve]=null,N[ve].disconnect(ye))}for(let me=0;me<Y.added.length;me++){const ye=Y.added[me];let ve=M.indexOf(ye);if(ve===-1){for(let ot=0;ot<N.length;ot++)if(ot>=M.length){M.push(ye),ve=ot;break}else if(M[ot]===null){M[ot]=ye,ve=ot;break}if(ve===-1)break}const He=N[ve];He&&He.connect(ye)}}const Me=new I,he=new I;function _e(Y,me,ye){Me.setFromMatrixPosition(me.matrixWorld),he.setFromMatrixPosition(ye.matrixWorld);const ve=Me.distanceTo(he),He=me.projectionMatrix.elements,ot=ye.projectionMatrix.elements,$t=He[14]/(He[10]-1),mt=He[14]/(He[10]+1),Ot=(He[9]+1)/He[5],At=(He[9]-1)/He[5],yt=(He[8]-1)/He[0],Mt=(ot[8]+1)/ot[0],O=$t*yt,Jt=$t*Mt,zt=ve/(-yt+Mt),dt=zt*-yt;if(me.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(dt),Y.translateZ(zt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),He[10]===-1)Y.projectionMatrix.copy(me.projectionMatrix),Y.projectionMatrixInverse.copy(me.projectionMatrixInverse);else{const Re=$t+zt,D=mt+zt,_=O-dt,W=Jt+(ve-dt),ce=Ot*mt/D*Re,de=At*mt/D*Re;Y.projectionMatrix.makePerspective(_,W,ce,de,Re,D),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function $e(Y,me){me===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(me.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let me=Y.near,ye=Y.far;d.texture!==null&&(d.depthNear>0&&(me=d.depthNear),d.depthFar>0&&(ye=d.depthFar)),J.near=Z.near=E.near=me,J.far=Z.far=E.far=ye,(ne!==J.near||se!==J.far)&&(s.updateRenderState({depthNear:J.near,depthFar:J.far}),ne=J.near,se=J.far),J.layers.mask=Y.layers.mask|6,E.layers.mask=J.layers.mask&-5,Z.layers.mask=J.layers.mask&-3;const ve=Y.parent,He=J.cameras;$e(J,ve);for(let ot=0;ot<He.length;ot++)$e(He[ot],ve);He.length===2?_e(J,E,Z):J.projectionMatrix.copy(E.projectionMatrix),je(Y,J,ve)};function je(Y,me,ye){ye===null?Y.matrix.copy(me.matrixWorld):(Y.matrix.copy(ye.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(me.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(me.projectionMatrix),Y.projectionMatrixInverse.copy(me.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=bc*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(J)},this.getCameraTexture=function(Y){return m[Y]};let Se=null;function ft(Y,me){if(h=me.getViewerPose(c||r),g=me,h!==null){const ye=h.views;p!==null&&(e.setRenderTargetFramebuffer(A,p.framebuffer),e.setRenderTarget(A));let ve=!1;ye.length!==J.cameras.length&&(J.cameras.length=0,ve=!0);for(let mt=0;mt<ye.length;mt++){const Ot=ye[mt];let At=null;if(p!==null)At=p.getViewport(Ot);else{const Mt=f.getViewSubImage(u,Ot);At=Mt.viewport,mt===0&&(e.setRenderTargetTextures(A,Mt.colorTexture,Mt.depthStencilTexture),e.setRenderTarget(A))}let yt=U[mt];yt===void 0&&(yt=new Zs,yt.layers.enable(mt),yt.viewport=new Mi,U[mt]=yt),yt.matrix.fromArray(Ot.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(Ot.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(At.x,At.y,At.width,At.height),mt===0&&(J.matrix.copy(yt.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),ve===!0&&J.cameras.push(yt)}const He=s.enabledFeatures;if(He&&He.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=i.getBinding();const mt=f.getDepthInformation(ye[0]);mt&&mt.isValid&&mt.texture&&d.init(mt,s.renderState)}if(He&&He.includes("camera-access")&&y){e.state.unbindTexture(),f=i.getBinding();for(let mt=0;mt<ye.length;mt++){const Ot=ye[mt].camera;if(Ot){let At=m[Ot];At||(At=new Wv,m[Ot]=At);const yt=f.getCameraImage(Ot);At.sourceTexture=yt}}}}for(let ye=0;ye<N.length;ye++){const ve=M[ye],He=N[ye];ve!==null&&He!==void 0&&He.update(ve,me,c||r)}Se&&Se(Y,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),g=null}const nt=new Kv;nt.setAnimationLoop(ft),this.setAnimationLoop=function(Y){Se=Y},this.dispose=function(){}}}const ha=new bs,US=new gn;function OS(n,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function i(d,m){m.color.getRGB(d.fogColor.value,Xv(n)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,w,R,A){m.isMeshBasicMaterial?o(d,m):m.isMeshLambertMaterial?(o(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(o(d,m),f(d,m)):m.isMeshPhongMaterial?(o(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(o(d,m),u(d,m),m.isMeshPhysicalMaterial&&p(d,m,A)):m.isMeshMatcapMaterial?(o(d,m),g(d,m)):m.isMeshDepthMaterial?o(d,m):m.isMeshDistanceMaterial?(o(d,m),y(d,m)):m.isMeshNormalMaterial?o(d,m):m.isLineBasicMaterial?(r(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?l(d,m,w,R):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===ws&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===ws&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);const w=e.get(m),R=w.envMap,A=w.envMapRotation;R&&(d.envMap.value=R,ha.copy(A),ha.x*=-1,ha.y*=-1,ha.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ha.y*=-1,ha.z*=-1),d.envMapRotation.value.setFromMatrix4(US.makeRotationFromEuler(ha)),d.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function r(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,w,R){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*w,d.scale.value=R*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function f(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function u(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,w){d.ior.value=m.ior,m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ws&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=w.texture,d.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function y(d,m){const w=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(w.matrixWorld),d.nearDistance.value=w.shadow.camera.near,d.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function BS(n,e,t,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,R){const A=R.program;i.uniformBlockBinding(w,A)}function c(w,R){let A=s[w.id];A===void 0&&(g(w),A=h(w),s[w.id]=A,w.addEventListener("dispose",d));const N=R.program;i.updateUBOMapping(w,N);const M=e.render.frame;o[w.id]!==M&&(u(w),o[w.id]=M)}function h(w){const R=f();w.__bindingPointIndex=R;const A=n.createBuffer(),N=w.__size,M=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,N,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,R,A),A}function f(){for(let w=0;w<a;w++)if(r.indexOf(w)===-1)return r.push(w),w;return Cn("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){const R=s[w.id],A=w.uniforms,N=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let M=0,b=A.length;M<b;M++){const v=Array.isArray(A[M])?A[M]:[A[M]];for(let E=0,Z=v.length;E<Z;E++){const U=v[E];if(p(U,M,E,N)===!0){const J=U.__offset,ne=Array.isArray(U.value)?U.value:[U.value];let se=0;for(let B=0;B<ne.length;B++){const X=ne[B],Q=y(X);typeof X=="number"||typeof X=="boolean"?(U.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,J+se,U.__data)):X.isMatrix3?(U.__data[0]=X.elements[0],U.__data[1]=X.elements[1],U.__data[2]=X.elements[2],U.__data[3]=0,U.__data[4]=X.elements[3],U.__data[5]=X.elements[4],U.__data[6]=X.elements[5],U.__data[7]=0,U.__data[8]=X.elements[6],U.__data[9]=X.elements[7],U.__data[10]=X.elements[8],U.__data[11]=0):(X.toArray(U.__data,se),se+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,J,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,R,A,N){const M=w.value,b=R+"_"+A;if(N[b]===void 0)return typeof M=="number"||typeof M=="boolean"?N[b]=M:N[b]=M.clone(),!0;{const v=N[b];if(typeof M=="number"||typeof M=="boolean"){if(v!==M)return N[b]=M,!0}else if(v.equals(M)===!1)return v.copy(M),!0}return!1}function g(w){const R=w.uniforms;let A=0;const N=16;for(let b=0,v=R.length;b<v;b++){const E=Array.isArray(R[b])?R[b]:[R[b]];for(let Z=0,U=E.length;Z<U;Z++){const J=E[Z],ne=Array.isArray(J.value)?J.value:[J.value];for(let se=0,B=ne.length;se<B;se++){const X=ne[se],Q=y(X),Me=A%N,he=Me%Q.boundary,_e=Me+he;A+=he,_e!==0&&N-_e<Q.storage&&(A+=N-_e),J.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=A,A+=Q.storage}}}const M=A%N;return M>0&&(A+=N-M),w.__size=A,w.__cache={},this}function y(w){const R={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(R.boundary=4,R.storage=4):w.isVector2?(R.boundary=8,R.storage=8):w.isVector3||w.isColor?(R.boundary=16,R.storage=12):w.isVector4?(R.boundary=16,R.storage=16):w.isMatrix3?(R.boundary=48,R.storage=48):w.isMatrix4?(R.boundary=64,R.storage=64):w.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):qt("WebGLRenderer: Unsupported uniform value type.",w),R}function d(w){const R=w.target;R.removeEventListener("dispose",d);const A=r.indexOf(R.__bindingPointIndex);r.splice(A,1),n.deleteBuffer(s[R.id]),delete s[R.id],delete o[R.id]}function m(){for(const w in s)n.deleteBuffer(s[w]);r=[],s={},o={}}return{bind:l,update:c,dispose:m}}const zS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Bo=null;function GS(){return Bo===null&&(Bo=new Ih(zS,16,16,ul,Zo),Bo.name="DFG_LUT",Bo.minFilter=Ni,Bo.magFilter=Ni,Bo.wrapS=pr,Bo.wrapT=pr,Bo.generateMipmaps=!1,Bo.needsUpdate=!0),Bo}class VS{constructor(e={}){const{canvas:t=k1(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Ds}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;const y=p,d=new Set([ep,Q0,J0]),m=new Set([Ds,jo,yc,_c,K0,j0]),w=new Uint32Array(4),R=new Int32Array(4);let A=null,N=null;const M=[],b=[];let v=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Po,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let Z=!1;this._outputColorSpace=Jn;let U=0,J=0,ne=null,se=-1,B=null;const X=new Mi,Q=new Mi;let Me=null;const he=new Ce(0);let _e=0,$e=t.width,je=t.height,Se=1,ft=null,nt=null;const Y=new Mi(0,0,$e,je),me=new Mi(0,0,$e,je);let ye=!1;const ve=new ap;let He=!1,ot=!1;const $t=new gn,mt=new I,Ot=new Mi,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let yt=!1;function Mt(){return ne===null?Se:1}let O=i;function Jt(P,j){return t.getContext(P,j)}try{const P={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${q0}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",Ct,!1),t.addEventListener("webglcontextcreationerror",Yt,!1),O===null){const j="webgl2";if(O=Jt(j,P),O===null)throw Jt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw Cn("WebGLRenderer: "+P.message),P}let zt,dt,Re,D,_,W,ce,de,ae,Ye,Fe,fe,Oe,pe,be,Xe,Ze,qe,kt,H,Te,Ne,Ke;function Le(){zt=new VM(O),zt.init(),Te=new DS(O,zt),dt=new IM(O,zt,e,Te),Re=new PS(O,zt),dt.reversedDepthBuffer&&u&&Re.buffers.depth.setReversed(!0),D=new $M(O),_=new gS,W=new LS(O,zt,Re,_,dt,Te,D),ce=new GM(E),de=new j_(O),Ne=new DM(O,de),ae=new HM(O,de,D,Ne),Ye=new qM(O,ae,de,Ne,D),qe=new XM(O,dt,W),be=new FM(_),Fe=new mS(E,ce,zt,dt,Ne,be),fe=new OS(E,_),Oe=new xS,pe=new SS(zt),Ze=new LM(E,ce,Re,Ye,g,l),Xe=new RS(E,Ye,dt),Ke=new BS(O,D,dt,Re),kt=new kM(O,zt,D),H=new WM(O,zt,D),D.programs=Fe.programs,E.capabilities=dt,E.extensions=zt,E.properties=_,E.renderLists=Oe,E.shadowMap=Xe,E.state=Re,E.info=D}Le(),y!==Ds&&(v=new KM(y,t.width,t.height,s,o));const ue=new NS(E,O);this.xr=ue,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const P=zt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=zt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(P){P!==void 0&&(Se=P,this.setSize($e,je,!1))},this.getSize=function(P){return P.set($e,je)},this.setSize=function(P,j,k=!0){if(ue.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}$e=P,je=j,t.width=Math.floor(P*Se),t.height=Math.floor(j*Se),k===!0&&(t.style.width=P+"px",t.style.height=j+"px"),v!==null&&v.setSize(t.width,t.height),this.setViewport(0,0,P,j)},this.getDrawingBufferSize=function(P){return P.set($e*Se,je*Se).floor()},this.setDrawingBufferSize=function(P,j,k){$e=P,je=j,Se=k,t.width=Math.floor(P*k),t.height=Math.floor(j*k),this.setViewport(0,0,P,j)},this.setEffects=function(P){if(y===Ds){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let j=0;j<P.length;j++)if(P[j].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(X)},this.getViewport=function(P){return P.copy(Y)},this.setViewport=function(P,j,k,T){P.isVector4?Y.set(P.x,P.y,P.z,P.w):Y.set(P,j,k,T),Re.viewport(X.copy(Y).multiplyScalar(Se).round())},this.getScissor=function(P){return P.copy(me)},this.setScissor=function(P,j,k,T){P.isVector4?me.set(P.x,P.y,P.z,P.w):me.set(P,j,k,T),Re.scissor(Q.copy(me).multiplyScalar(Se).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(P){Re.setScissorTest(ye=P)},this.setOpaqueSort=function(P){ft=P},this.setTransparentSort=function(P){nt=P},this.getClearColor=function(P){return P.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(P=!0,j=!0,k=!0){let T=0;if(P){let F=!1;if(ne!==null){const z=ne.texture.format;F=d.has(z)}if(F){const z=ne.texture.type,q=m.has(z),ie=Ze.getClearColor(),oe=Ze.getClearAlpha(),Ee=ie.r,Ae=ie.g,rt=ie.b;q?(w[0]=Ee,w[1]=Ae,w[2]=rt,w[3]=oe,O.clearBufferuiv(O.COLOR,0,w)):(R[0]=Ee,R[1]=Ae,R[2]=rt,R[3]=oe,O.clearBufferiv(O.COLOR,0,R))}else T|=O.COLOR_BUFFER_BIT}j&&(T|=O.DEPTH_BUFFER_BIT),k&&(T|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T!==0&&O.clear(T)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",Ct,!1),t.removeEventListener("webglcontextcreationerror",Yt,!1),Ze.dispose(),Oe.dispose(),pe.dispose(),_.dispose(),ce.dispose(),Ye.dispose(),Ne.dispose(),Ke.dispose(),Fe.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Sn),ue.removeEventListener("sessionend",ci),Qt.stop()};function Be(P){P.preventDefault(),bm("WebGLRenderer: Context Lost."),Z=!0}function Ct(){bm("WebGLRenderer: Context Restored."),Z=!1;const P=D.autoReset,j=Xe.enabled,k=Xe.autoUpdate,T=Xe.needsUpdate,F=Xe.type;Le(),D.autoReset=P,Xe.enabled=j,Xe.autoUpdate=k,Xe.needsUpdate=T,Xe.type=F}function Yt(P){Cn("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ge(P){const j=P.target;j.removeEventListener("dispose",Ge),rn(j)}function rn(P){Mn(P),_.remove(P)}function Mn(P){const j=_.get(P).programs;j!==void 0&&(j.forEach(function(k){Fe.releaseProgram(k)}),P.isShaderMaterial&&Fe.releaseShaderCache(P))}this.renderBufferDirect=function(P,j,k,T,F,z){j===null&&(j=At);const q=F.isMesh&&F.matrixWorld.determinant()<0,ie=ko(P,j,k,T,F);Re.setMaterial(T,q);let oe=k.index,Ee=1;if(T.wireframe===!0){if(oe=ae.getWireframeAttribute(k),oe===void 0)return;Ee=2}const Ae=k.drawRange,rt=k.attributes.position;let ze=Ae.start*Ee,lt=(Ae.start+Ae.count)*Ee;z!==null&&(ze=Math.max(ze,z.start*Ee),lt=Math.min(lt,(z.start+z.count)*Ee)),oe!==null?(ze=Math.max(ze,0),lt=Math.min(lt,oe.count)):rt!=null&&(ze=Math.max(ze,0),lt=Math.min(lt,rt.count));const Nt=lt-ze;if(Nt<0||Nt===1/0)return;Ne.setup(F,T,ie,k,oe);let Pt,vt=kt;if(oe!==null&&(Pt=de.get(oe),vt=H,vt.setIndex(Pt)),F.isMesh)T.wireframe===!0?(Re.setLineWidth(T.wireframeLinewidth*Mt()),vt.setMode(O.LINES)):vt.setMode(O.TRIANGLES);else if(F.isLine){let Ut=T.linewidth;Ut===void 0&&(Ut=1),Re.setLineWidth(Ut*Mt()),F.isLineSegments?vt.setMode(O.LINES):F.isLineLoop?vt.setMode(O.LINE_LOOP):vt.setMode(O.LINE_STRIP)}else F.isPoints?vt.setMode(O.POINTS):F.isSprite&&vt.setMode(O.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)eh("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))vt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Ut=F._multiDrawStarts,De=F._multiDrawCounts,xn=F._multiDrawCount,pt=oe?de.get(oe).bytesPerElement:1,In=_.get(T).currentProgram.getUniforms();for(let Ht=0;Ht<xn;Ht++)In.setValue(O,"_gl_DrawID",Ht),vt.render(Ut[Ht]/pt,De[Ht])}else if(F.isInstancedMesh)vt.renderInstances(ze,Nt,F.count);else if(k.isInstancedBufferGeometry){const Ut=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,De=Math.min(k.instanceCount,Ut);vt.renderInstances(ze,Nt,De)}else vt.render(ze,Nt)};function vn(P,j,k){P.transparent===!0&&P.side===_s&&P.forceSinglePass===!1?(P.side=ws,P.needsUpdate=!0,ii(P,j,k),P.side=Ko,P.needsUpdate=!0,ii(P,j,k),P.side=_s):ii(P,j,k)}this.compile=function(P,j,k=null){k===null&&(k=P),N=pe.get(k),N.init(j),b.push(N),k.traverseVisible(function(F){F.isLight&&F.layers.test(j.layers)&&(N.pushLight(F),F.castShadow&&N.pushShadow(F))}),P!==k&&P.traverseVisible(function(F){F.isLight&&F.layers.test(j.layers)&&(N.pushLight(F),F.castShadow&&N.pushShadow(F))}),N.setupLights();const T=new Set;return P.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const z=F.material;if(z)if(Array.isArray(z))for(let q=0;q<z.length;q++){const ie=z[q];vn(ie,k,F),T.add(ie)}else vn(z,k,F),T.add(z)}),N=b.pop(),T},this.compileAsync=function(P,j,k=null){const T=this.compile(P,j,k);return new Promise(F=>{function z(){if(T.forEach(function(q){_.get(q).currentProgram.isReady()&&T.delete(q)}),T.size===0){F(P);return}setTimeout(z,10)}zt.get("KHR_parallel_shader_compile")!==null?z():setTimeout(z,10)})};let $n=null;function es(P){$n&&$n(P)}function Sn(){Qt.stop()}function ci(){Qt.start()}const Qt=new Kv;Qt.setAnimationLoop(es),typeof self<"u"&&Qt.setContext(self),this.setAnimationLoop=function(P){$n=P,ue.setAnimationLoop(P),P===null?Qt.stop():Qt.start()},ue.addEventListener("sessionstart",Sn),ue.addEventListener("sessionend",ci),this.render=function(P,j){if(j!==void 0&&j.isCamera!==!0){Cn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Z===!0)return;const k=ue.enabled===!0&&ue.isPresenting===!0,T=v!==null&&(ne===null||k)&&v.begin(E,ne);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(j),j=ue.getCamera()),P.isScene===!0&&P.onBeforeRender(E,P,j,ne),N=pe.get(P,b.length),N.init(j),b.push(N),$t.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),ve.setFromProjectionMatrix($t,$o,j.reversedDepth),ot=this.localClippingEnabled,He=be.init(this.clippingPlanes,ot),A=Oe.get(P,M.length),A.init(),M.push(A),ue.enabled===!0&&ue.isPresenting===!0){const q=E.xr.getDepthSensingMesh();q!==null&&Ui(q,j,-1/0,E.sortObjects)}Ui(P,j,0,E.sortObjects),A.finish(),E.sortObjects===!0&&A.sort(ft,nt),yt=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,yt&&Ze.addToRenderList(A,P),this.info.render.frame++,He===!0&&be.beginShadows();const F=N.state.shadowsArray;if(Xe.render(F,P,j),He===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset(),(T&&v.hasRenderPass())===!1){const q=A.opaque,ie=A.transmissive;if(N.setupLights(),j.isArrayCamera){const oe=j.cameras;if(ie.length>0)for(let Ee=0,Ae=oe.length;Ee<Ae;Ee++){const rt=oe[Ee];ms(q,ie,P,rt)}yt&&Ze.render(P);for(let Ee=0,Ae=oe.length;Ee<Ae;Ee++){const rt=oe[Ee];ts(A,P,rt,rt.viewport)}}else ie.length>0&&ms(q,ie,P,j),yt&&Ze.render(P),ts(A,P,j)}ne!==null&&J===0&&(W.updateMultisampleRenderTarget(ne),W.updateRenderTargetMipmap(ne)),T&&v.end(E),P.isScene===!0&&P.onAfterRender(E,P,j),Ne.resetDefaultState(),se=-1,B=null,b.pop(),b.length>0?(N=b[b.length-1],He===!0&&be.setGlobalState(E.clippingPlanes,N.state.camera)):N=null,M.pop(),M.length>0?A=M[M.length-1]:A=null};function Ui(P,j,k,T){if(P.visible===!1)return;if(P.layers.test(j.layers)){if(P.isGroup)k=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(j);else if(P.isLight)N.pushLight(P),P.castShadow&&N.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ve.intersectsSprite(P)){T&&Ot.setFromMatrixPosition(P.matrixWorld).applyMatrix4($t);const q=Ye.update(P),ie=P.material;ie.visible&&A.push(P,q,ie,k,Ot.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ve.intersectsObject(P))){const q=Ye.update(P),ie=P.material;if(T&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ot.copy(P.boundingSphere.center)):(q.boundingSphere===null&&q.computeBoundingSphere(),Ot.copy(q.boundingSphere.center)),Ot.applyMatrix4(P.matrixWorld).applyMatrix4($t)),Array.isArray(ie)){const oe=q.groups;for(let Ee=0,Ae=oe.length;Ee<Ae;Ee++){const rt=oe[Ee],ze=ie[rt.materialIndex];ze&&ze.visible&&A.push(P,q,ze,k,Ot.z,rt)}}else ie.visible&&A.push(P,q,ie,k,Ot.z,null)}}const z=P.children;for(let q=0,ie=z.length;q<ie;q++)Ui(z[q],j,k,T)}function ts(P,j,k,T){const{opaque:F,transmissive:z,transparent:q}=P;N.setupLightsView(k),He===!0&&be.setGlobalState(E.clippingPlanes,k),T&&Re.viewport(X.copy(T)),F.length>0&&ni(F,j,k),z.length>0&&ni(z,j,k),q.length>0&&ni(q,j,k),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function ms(P,j,k,T){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[T.id]===void 0){const ze=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[T.id]=new go(1,1,{generateMipmaps:!0,type:ze?Zo:Ds,minFilter:Xr,samples:dt.samples,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Rn.workingColorSpace})}const z=N.state.transmissionRenderTarget[T.id],q=T.viewport||X;z.setSize(q.z*E.transmissionResolutionScale,q.w*E.transmissionResolutionScale);const ie=E.getRenderTarget(),oe=E.getActiveCubeFace(),Ee=E.getActiveMipmapLevel();E.setRenderTarget(z),E.getClearColor(he),_e=E.getClearAlpha(),_e<1&&E.setClearColor(16777215,.5),E.clear(),yt&&Ze.render(k);const Ae=E.toneMapping;E.toneMapping=Po;const rt=T.viewport;if(T.viewport!==void 0&&(T.viewport=void 0),N.setupLightsView(T),He===!0&&be.setGlobalState(E.clippingPlanes,T),ni(P,k,T),W.updateMultisampleRenderTarget(z),W.updateRenderTargetMipmap(z),zt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let lt=0,Nt=j.length;lt<Nt;lt++){const Pt=j[lt],{object:vt,geometry:Ut,material:De,group:xn}=Pt;if(De.side===_s&&vt.layers.test(T.layers)){const pt=De.side;De.side=ws,De.needsUpdate=!0,Os(vt,k,T,Ut,De,xn),De.side=pt,De.needsUpdate=!0,ze=!0}}ze===!0&&(W.updateMultisampleRenderTarget(z),W.updateRenderTargetMipmap(z))}E.setRenderTarget(ie,oe,Ee),E.setClearColor(he,_e),rt!==void 0&&(T.viewport=rt),E.toneMapping=Ae}function ni(P,j,k){const T=j.isScene===!0?j.overrideMaterial:null;for(let F=0,z=P.length;F<z;F++){const q=P[F],{object:ie,geometry:oe,group:Ee}=q;let Ae=q.material;Ae.allowOverride===!0&&T!==null&&(Ae=T),ie.layers.test(k.layers)&&Os(ie,j,k,oe,Ae,Ee)}}function Os(P,j,k,T,F,z){P.onBeforeRender(E,j,k,T,F,z),P.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),F.onBeforeRender(E,j,k,T,P,z),F.transparent===!0&&F.side===_s&&F.forceSinglePass===!1?(F.side=ws,F.needsUpdate=!0,E.renderBufferDirect(k,j,T,F,P,z),F.side=Ko,F.needsUpdate=!0,E.renderBufferDirect(k,j,T,F,P,z),F.side=_s):E.renderBufferDirect(k,j,T,F,P,z),P.onAfterRender(E,j,k,T,F,z)}function ii(P,j,k){j.isScene!==!0&&(j=At);const T=_.get(P),F=N.state.lights,z=N.state.shadowsArray,q=F.state.version,ie=Fe.getParameters(P,F.state,z,j,k),oe=Fe.getProgramCacheKey(ie);let Ee=T.programs;T.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?j.environment:null,T.fog=j.fog;const Ae=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;T.envMap=ce.get(P.envMap||T.environment,Ae),T.envMapRotation=T.environment!==null&&P.envMap===null?j.environmentRotation:P.envMapRotation,Ee===void 0&&(P.addEventListener("dispose",Ge),Ee=new Map,T.programs=Ee);let rt=Ee.get(oe);if(rt!==void 0){if(T.currentProgram===rt&&T.lightsStateVersion===q)return Si(P,ie),rt}else ie.uniforms=Fe.getUniforms(P),P.onBeforeCompile(ie,E),rt=Fe.acquireProgram(ie,oe),Ee.set(oe,rt),T.uniforms=ie.uniforms;const ze=T.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ze.clippingPlanes=be.uniform),Si(P,ie),T.needsLights=ai(P),T.lightsStateVersion=q,T.needsLights&&(ze.ambientLightColor.value=F.state.ambient,ze.lightProbe.value=F.state.probe,ze.directionalLights.value=F.state.directional,ze.directionalLightShadows.value=F.state.directionalShadow,ze.spotLights.value=F.state.spot,ze.spotLightShadows.value=F.state.spotShadow,ze.rectAreaLights.value=F.state.rectArea,ze.ltc_1.value=F.state.rectAreaLTC1,ze.ltc_2.value=F.state.rectAreaLTC2,ze.pointLights.value=F.state.point,ze.pointLightShadows.value=F.state.pointShadow,ze.hemisphereLights.value=F.state.hemi,ze.directionalShadowMatrix.value=F.state.directionalShadowMatrix,ze.spotLightMatrix.value=F.state.spotLightMatrix,ze.spotLightMap.value=F.state.spotLightMap,ze.pointShadowMatrix.value=F.state.pointShadowMatrix),T.currentProgram=rt,T.uniformsList=null,rt}function ns(P){if(P.uniformsList===null){const j=P.currentProgram.getUniforms();P.uniformsList=Nu.seqWithValue(j.seq,P.uniforms)}return P.uniformsList}function Si(P,j){const k=_.get(P);k.outputColorSpace=j.outputColorSpace,k.batching=j.batching,k.batchingColor=j.batchingColor,k.instancing=j.instancing,k.instancingColor=j.instancingColor,k.instancingMorph=j.instancingMorph,k.skinning=j.skinning,k.morphTargets=j.morphTargets,k.morphNormals=j.morphNormals,k.morphColors=j.morphColors,k.morphTargetsCount=j.morphTargetsCount,k.numClippingPlanes=j.numClippingPlanes,k.numIntersection=j.numClipIntersection,k.vertexAlphas=j.vertexAlphas,k.vertexTangents=j.vertexTangents,k.toneMapping=j.toneMapping}function ko(P,j,k,T,F){j.isScene!==!0&&(j=At),W.resetTextureUnits();const z=j.fog,q=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?j.environment:null,ie=ne===null?E.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:hl,oe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap,Ee=ce.get(T.envMap||q,oe),Ae=T.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,rt=!!k.attributes.tangent&&(!!T.normalMap||T.anisotropy>0),ze=!!k.morphAttributes.position,lt=!!k.morphAttributes.normal,Nt=!!k.morphAttributes.color;let Pt=Po;T.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Pt=E.toneMapping);const vt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ut=vt!==void 0?vt.length:0,De=_.get(T),xn=N.state.lights;if(He===!0&&(ot===!0||P!==B)){const et=P===B&&T.id===se;be.setState(T,P,et)}let pt=!1;T.version===De.__version?(De.needsLights&&De.lightsStateVersion!==xn.state.version||De.outputColorSpace!==ie||F.isBatchedMesh&&De.batching===!1||!F.isBatchedMesh&&De.batching===!0||F.isBatchedMesh&&De.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&De.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&De.instancing===!1||!F.isInstancedMesh&&De.instancing===!0||F.isSkinnedMesh&&De.skinning===!1||!F.isSkinnedMesh&&De.skinning===!0||F.isInstancedMesh&&De.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&De.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&De.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&De.instancingMorph===!1&&F.morphTexture!==null||De.envMap!==Ee||T.fog===!0&&De.fog!==z||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==be.numPlanes||De.numIntersection!==be.numIntersection)||De.vertexAlphas!==Ae||De.vertexTangents!==rt||De.morphTargets!==ze||De.morphNormals!==lt||De.morphColors!==Nt||De.toneMapping!==Pt||De.morphTargetsCount!==Ut)&&(pt=!0):(pt=!0,De.__version=T.version);let In=De.currentProgram;pt===!0&&(In=ii(T,j,F));let Ht=!1,Bn=!1,un=!1;const xt=In.getUniforms(),Kt=De.uniforms;if(Re.useProgram(In.program)&&(Ht=!0,Bn=!0,un=!0),T.id!==se&&(se=T.id,Bn=!0),Ht||B!==P){Re.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),xt.setValue(O,"projectionMatrix",P.projectionMatrix),xt.setValue(O,"viewMatrix",P.matrixWorldInverse);const en=xt.map.cameraPosition;en!==void 0&&en.setValue(O,mt.setFromMatrixPosition(P.matrixWorld)),dt.logarithmicDepthBuffer&&xt.setValue(O,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(T.isMeshPhongMaterial||T.isMeshToonMaterial||T.isMeshLambertMaterial||T.isMeshBasicMaterial||T.isMeshStandardMaterial||T.isShaderMaterial)&&xt.setValue(O,"isOrthographic",P.isOrthographicCamera===!0),B!==P&&(B=P,Bn=!0,un=!0)}if(De.needsLights&&(xn.state.directionalShadowMap.length>0&&xt.setValue(O,"directionalShadowMap",xn.state.directionalShadowMap,W),xn.state.spotShadowMap.length>0&&xt.setValue(O,"spotShadowMap",xn.state.spotShadowMap,W),xn.state.pointShadowMap.length>0&&xt.setValue(O,"pointShadowMap",xn.state.pointShadowMap,W)),F.isSkinnedMesh){xt.setOptional(O,F,"bindMatrix"),xt.setOptional(O,F,"bindMatrixInverse");const et=F.skeleton;et&&(et.boneTexture===null&&et.computeBoneTexture(),xt.setValue(O,"boneTexture",et.boneTexture,W))}F.isBatchedMesh&&(xt.setOptional(O,F,"batchingTexture"),xt.setValue(O,"batchingTexture",F._matricesTexture,W),xt.setOptional(O,F,"batchingIdTexture"),xt.setValue(O,"batchingIdTexture",F._indirectTexture,W),xt.setOptional(O,F,"batchingColorTexture"),F._colorsTexture!==null&&xt.setValue(O,"batchingColorTexture",F._colorsTexture,W));const Nn=k.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&qe.update(F,k,In),(Bn||De.receiveShadow!==F.receiveShadow)&&(De.receiveShadow=F.receiveShadow,xt.setValue(O,"receiveShadow",F.receiveShadow)),(T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial)&&T.envMap===null&&j.environment!==null&&(Kt.envMapIntensity.value=j.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=GS()),Bn&&(xt.setValue(O,"toneMappingExposure",E.toneMappingExposure),De.needsLights&&_i(Kt,un),z&&T.fog===!0&&fe.refreshFogUniforms(Kt,z),fe.refreshMaterialUniforms(Kt,T,Se,je,N.state.transmissionRenderTarget[P.id]),Nu.upload(O,ns(De),Kt,W)),T.isShaderMaterial&&T.uniformsNeedUpdate===!0&&(Nu.upload(O,ns(De),Kt,W),T.uniformsNeedUpdate=!1),T.isSpriteMaterial&&xt.setValue(O,"center",F.center),xt.setValue(O,"modelViewMatrix",F.modelViewMatrix),xt.setValue(O,"normalMatrix",F.normalMatrix),xt.setValue(O,"modelMatrix",F.matrixWorld),T.isShaderMaterial||T.isRawShaderMaterial){const et=T.uniformsGroups;for(let en=0,$=et.length;en<$;en++){const ke=et[en];Ke.update(ke,In),Ke.bind(ke,In)}}return In}function _i(P,j){P.ambientLightColor.needsUpdate=j,P.lightProbe.needsUpdate=j,P.directionalLights.needsUpdate=j,P.directionalLightShadows.needsUpdate=j,P.pointLights.needsUpdate=j,P.pointLightShadows.needsUpdate=j,P.spotLights.needsUpdate=j,P.spotLightShadows.needsUpdate=j,P.rectAreaLights.needsUpdate=j,P.hemisphereLights.needsUpdate=j}function ai(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(P,j,k){const T=_.get(P);T.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,T.__autoAllocateDepthBuffer===!1&&(T.__useRenderToTexture=!1),_.get(P.texture).__webglTexture=j,_.get(P.depthTexture).__webglTexture=T.__autoAllocateDepthBuffer?void 0:k,T.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,j){const k=_.get(P);k.__webglFramebuffer=j,k.__useDefaultFramebuffer=j===void 0};const Li=O.createFramebuffer();this.setRenderTarget=function(P,j=0,k=0){ne=P,U=j,J=k;let T=null,F=!1,z=!1;if(P){const ie=_.get(P);if(ie.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(O.FRAMEBUFFER,ie.__webglFramebuffer),X.copy(P.viewport),Q.copy(P.scissor),Me=P.scissorTest,Re.viewport(X),Re.scissor(Q),Re.setScissorTest(Me),se=-1;return}else if(ie.__webglFramebuffer===void 0)W.setupRenderTarget(P);else if(ie.__hasExternalTextures)W.rebindTextures(P,_.get(P.texture).__webglTexture,_.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Ae=P.depthTexture;if(ie.__boundDepthTexture!==Ae){if(Ae!==null&&_.has(Ae)&&(P.width!==Ae.image.width||P.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(P)}}const oe=P.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(z=!0);const Ee=_.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ee[j])?T=Ee[j][k]:T=Ee[j],F=!0):P.samples>0&&W.useMultisampledRTT(P)===!1?T=_.get(P).__webglMultisampledFramebuffer:Array.isArray(Ee)?T=Ee[k]:T=Ee,X.copy(P.viewport),Q.copy(P.scissor),Me=P.scissorTest}else X.copy(Y).multiplyScalar(Se).floor(),Q.copy(me).multiplyScalar(Se).floor(),Me=ye;if(k!==0&&(T=Li),Re.bindFramebuffer(O.FRAMEBUFFER,T)&&Re.drawBuffers(P,T),Re.viewport(X),Re.scissor(Q),Re.setScissorTest(Me),F){const ie=_.get(P.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+j,ie.__webglTexture,k)}else if(z){const ie=j;for(let oe=0;oe<P.textures.length;oe++){const Ee=_.get(P.textures[oe]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+oe,Ee.__webglTexture,k,ie)}}else if(P!==null&&k!==0){const ie=_.get(P.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ie.__webglTexture,k)}se=-1},this.readRenderTargetPixels=function(P,j,k,T,F,z,q,ie=0){if(!(P&&P.isWebGLRenderTarget)){Cn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let oe=_.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&q!==void 0&&(oe=oe[q]),oe){Re.bindFramebuffer(O.FRAMEBUFFER,oe);try{const Ee=P.textures[ie],Ae=Ee.format,rt=Ee.type;if(P.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ie),!dt.textureFormatReadable(Ae)){Cn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!dt.textureTypeReadable(rt)){Cn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=P.width-T&&k>=0&&k<=P.height-F&&O.readPixels(j,k,T,F,Te.convert(Ae),Te.convert(rt),z)}finally{const Ee=ne!==null?_.get(ne).__webglFramebuffer:null;Re.bindFramebuffer(O.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(P,j,k,T,F,z,q,ie=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let oe=_.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&q!==void 0&&(oe=oe[q]),oe)if(j>=0&&j<=P.width-T&&k>=0&&k<=P.height-F){Re.bindFramebuffer(O.FRAMEBUFFER,oe);const Ee=P.textures[ie],Ae=Ee.format,rt=Ee.type;if(P.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ie),!dt.textureFormatReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!dt.textureTypeReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ze=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ze),O.bufferData(O.PIXEL_PACK_BUFFER,z.byteLength,O.STREAM_READ),O.readPixels(j,k,T,F,Te.convert(Ae),Te.convert(rt),0);const lt=ne!==null?_.get(ne).__webglFramebuffer:null;Re.bindFramebuffer(O.FRAMEBUFFER,lt);const Nt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await I1(O,Nt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ze),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,z),O.deleteBuffer(ze),O.deleteSync(Nt),z}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,j=null,k=0){const T=Math.pow(2,-k),F=Math.floor(P.image.width*T),z=Math.floor(P.image.height*T),q=j!==null?j.x:0,ie=j!==null?j.y:0;W.setTexture2D(P,0),O.copyTexSubImage2D(O.TEXTURE_2D,k,0,0,q,ie,F,z),Re.unbindTexture()};const yo=O.createFramebuffer(),Bs=O.createFramebuffer();this.copyTextureToTexture=function(P,j,k=null,T=null,F=0,z=0){let q,ie,oe,Ee,Ae,rt,ze,lt,Nt;const Pt=P.isCompressedTexture?P.mipmaps[z]:P.image;if(k!==null)q=k.max.x-k.min.x,ie=k.max.y-k.min.y,oe=k.isBox3?k.max.z-k.min.z:1,Ee=k.min.x,Ae=k.min.y,rt=k.isBox3?k.min.z:0;else{const Kt=Math.pow(2,-F);q=Math.floor(Pt.width*Kt),ie=Math.floor(Pt.height*Kt),P.isDataArrayTexture?oe=Pt.depth:P.isData3DTexture?oe=Math.floor(Pt.depth*Kt):oe=1,Ee=0,Ae=0,rt=0}T!==null?(ze=T.x,lt=T.y,Nt=T.z):(ze=0,lt=0,Nt=0);const vt=Te.convert(j.format),Ut=Te.convert(j.type);let De;j.isData3DTexture?(W.setTexture3D(j,0),De=O.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(W.setTexture2DArray(j,0),De=O.TEXTURE_2D_ARRAY):(W.setTexture2D(j,0),De=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,j.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,j.unpackAlignment);const xn=O.getParameter(O.UNPACK_ROW_LENGTH),pt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),In=O.getParameter(O.UNPACK_SKIP_PIXELS),Ht=O.getParameter(O.UNPACK_SKIP_ROWS),Bn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Pt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Pt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ee),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ae),O.pixelStorei(O.UNPACK_SKIP_IMAGES,rt);const un=P.isDataArrayTexture||P.isData3DTexture,xt=j.isDataArrayTexture||j.isData3DTexture;if(P.isDepthTexture){const Kt=_.get(P),Nn=_.get(j),et=_.get(Kt.__renderTarget),en=_.get(Nn.__renderTarget);Re.bindFramebuffer(O.READ_FRAMEBUFFER,et.__webglFramebuffer),Re.bindFramebuffer(O.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let $=0;$<oe;$++)un&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_.get(P).__webglTexture,F,rt+$),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_.get(j).__webglTexture,z,Nt+$)),O.blitFramebuffer(Ee,Ae,q,ie,ze,lt,q,ie,O.DEPTH_BUFFER_BIT,O.NEAREST);Re.bindFramebuffer(O.READ_FRAMEBUFFER,null),Re.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(F!==0||P.isRenderTargetTexture||_.has(P)){const Kt=_.get(P),Nn=_.get(j);Re.bindFramebuffer(O.READ_FRAMEBUFFER,yo),Re.bindFramebuffer(O.DRAW_FRAMEBUFFER,Bs);for(let et=0;et<oe;et++)un?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Kt.__webglTexture,F,rt+et):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Kt.__webglTexture,F),xt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Nn.__webglTexture,z,Nt+et):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Nn.__webglTexture,z),F!==0?O.blitFramebuffer(Ee,Ae,q,ie,ze,lt,q,ie,O.COLOR_BUFFER_BIT,O.NEAREST):xt?O.copyTexSubImage3D(De,z,ze,lt,Nt+et,Ee,Ae,q,ie):O.copyTexSubImage2D(De,z,ze,lt,Ee,Ae,q,ie);Re.bindFramebuffer(O.READ_FRAMEBUFFER,null),Re.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else xt?P.isDataTexture||P.isData3DTexture?O.texSubImage3D(De,z,ze,lt,Nt,q,ie,oe,vt,Ut,Pt.data):j.isCompressedArrayTexture?O.compressedTexSubImage3D(De,z,ze,lt,Nt,q,ie,oe,vt,Pt.data):O.texSubImage3D(De,z,ze,lt,Nt,q,ie,oe,vt,Ut,Pt):P.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,z,ze,lt,q,ie,vt,Ut,Pt.data):P.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,z,ze,lt,Pt.width,Pt.height,vt,Pt.data):O.texSubImage2D(O.TEXTURE_2D,z,ze,lt,q,ie,vt,Ut,Pt);O.pixelStorei(O.UNPACK_ROW_LENGTH,xn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,pt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,In),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ht),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Bn),z===0&&j.generateMipmaps&&O.generateMipmap(De),Re.unbindTexture()},this.initRenderTarget=function(P){_.get(P).__webglFramebuffer===void 0&&W.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?W.setTextureCube(P,0):P.isData3DTexture?W.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?W.setTexture2DArray(P,0):W.setTexture2D(P,0),Re.unbindTexture()},this.resetState=function(){U=0,J=0,ne=null,Re.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $o}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Rn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rn._getUnpackColorSpace()}}const HS=!0,WS="Crypto DEX App",$S="crypto-dex-app",XS=20261210,qS=[{key:"btc",symbol:"BTC",name:"Bitcoin",network_name:"Test Bitcoin",price_usd:48649.04,tap:2},{key:"eth",symbol:"ETH",name:"Ethereum",network_name:"Test Ethereum",price_usd:1478.34,tap:70},{key:"sol",symbol:"SOL",name:"Solana",network_name:"Test Solana",price_usd:60.833,tap:1600},{key:"doge",symbol:"DOGE",name:"Dogecoin",network_name:"Test Dogecoin",price_usd:.048841,tap:2e6},{key:"ada",symbol:"ADA",name:"Cardano",network_name:"Test Cardano",price_usd:.13052,tap:75e4},{key:"ltc",symbol:"LTC",name:"Litecoin",network_name:"Test Litecoin",price_usd:36.027,tap:2800},{key:"usd",symbol:"USD",name:"Test Dollar",network_name:"Test Dollar",price_usd:1,tap:1e5}],YS={x:0,y:.05,z:9,fov:45},KS={R:6.1,A:.75,H:4.1},jS={network:"Base Sepolia test network",chain_id:84532,rpc:["https://sepolia.base.org","https://base-sepolia-rpc.publicnode.com"],explorer:"https://base-sepolia.blockscout.com",addresses:{pool:"0xba30830e92dc066e1661af8df5ee3f1d63aa8511",tap:"0xbdfbb33b532729bb6279d9915284c2ef4299e66f",lens:"0xa3d2f576430de753975a02ed5223616203df5b97",coins:{btc:"0xe6fc17b99da1e44af71b5c03e50c5b5223795970",eth:"0x59c03249e36ec4d192f3782602b406b48e4300d2",sol:"0xada24db93087c36d838211cbecd751da0c1653ec",doge:"0x0db29a04a8afc9a26b291b6122f2c42b7f4c036d",ada:"0xba9ea6e1cfbb7b9cf0b194af6ca6331472a67d16",ltc:"0x535b08409c3f7d511556bc7eda8fb7a28c145645",usd:"0x852b24d00fb15f55faf96e72abc7882eb18913e2"}},practice:{block_seconds:2,block_start:4812907,fee:.003,pool_usd:125e5}},ZS=["live","capture","autopilot","probe"],s0={hosted:HS,name:WS,slug:$S,seed:XS,coins:qS,camera:YS,display:KS,chain:jS,modes:ZS},JS=["name","slug","seed","repo","plan","coins","never_coins","camera.x","camera.y","camera.z","camera.fov","display.R","display.A","display.H","chain.network","chain.addresses","chain.practice.block_seconds","chain.practice.block_start","chain.practice.fee","chain.practice.pool_usd","film.fps","film.bpm","film.beats_per_bar","film.bars","film.seconds","film.cues","quality.aim","quality.minimum","quality.hours","quality.clock","sound.elevenlabs_credit_cap","exports.picture","exports.preview","exports.clip","exports.reference","exports.final_with_prompt","exports.final_without_prompt","references.folder","references.world","references.coins","references.C1","views","modes"],QS=(n,e)=>e.split(".").reduce((t,i)=>t?.[i],n);function eT(n){const e=[];if(!n||typeof n!="object")return["the settings file is not an object"];for(const t of JS){const i=QS(n,t);(i==null||i==="")&&e.push(`"${t}" is missing`)}if(Array.isArray(n.coins)){n.coins.length!==7&&e.push(`"coins" must list 7 coins, it lists ${n.coins.length}`);const t=new Set((n.never_coins||[]).map(i=>String(i).toUpperCase()));for(const i of n.coins){for(const s of["key","symbol","name","network_name","metal","mark"])i[s]||e.push(`coin "${i.key||i.name||"?"}" has no "${s}"`);for(const s of["price_usd","tap"])typeof i[s]=="number"&&i[s]>0||e.push(`coin "${i.key||i.name||"?"}" needs a number above zero for "${s}"`);t.has(String(i.symbol).toUpperCase())&&e.push(`coin "${i.symbol}" is on the never list`)}}else n.coins!==void 0&&e.push('"coins" must be a list');if(n.quality&&(n.quality.aim!==9&&e.push('"quality.aim" must be 9'),n.quality.minimum!==7&&e.push('"quality.minimum" must be 7'),[12,24,36].includes(n.quality.hours)||e.push('"quality.hours" must be 12, 24 or 36')),n.film&&n.film.fps&&n.film.bpm&&n.film.bars&&n.film.beats_per_bar&&n.film.seconds){const t=n.film.bars*n.film.beats_per_bar*60/n.film.bpm;Math.abs(t-n.film.seconds)>1e-9&&e.push(`"film.seconds" is ${n.film.seconds} but bars and tempo give ${t}`)}if(n.views&&typeof n.views=="object")for(const[t,i]of Object.entries(n.views)){const s=i.tape&&typeof i.t=="string"&&/^[a-z]+\d+\.[a-z]+\s*([+-]\s*[\d.]+)?$/.test(i.t.trim());typeof i.t!="number"&&!s&&e.push(`view "${t}" has no time "t"`),i.tape&&!(n.tapes||{})[i.tape]&&e.push(`view "${t}" names tape "${i.tape}", which is not in "tapes"`),i.group||e.push(`view "${t}" has no "group"`),i.reference&&!(n.references||{})[i.reference]&&e.push(`view "${t}" names reference "${i.reference}", which is not in "references"`)}if(Array.isArray(n.modes))for(const t of["live","capture","autopilot","probe"])n.modes.includes(t)||e.push(`mode "${t}" is missing from "modes"`);return e}const _g=s0.hosted?[]:eT(s0);if(_g.length){const n="The settings file config/showcase.json is incomplete: "+_g.join("; ")+".";if(typeof document<"u"){const e=document.getElementById("loading");if(e){const t=e.querySelector("span");t&&(t.textContent=n),e.hidden=!1,document.body.classList.remove("is-loading")}document.documentElement.dataset.settings="incomplete"}throw new Error(n)}const Zi=Object.freeze(s0),tx=new URLSearchParams(typeof location<"u"?location.search:""),tT=tx.get("mode"),Qo=tT==="probe"||tx.has("probe")?"probe":"live",nT=new URLSearchParams(typeof location<"u"?location.search:""),fp=typeof window<"u"&&window.innerWidth||1600,Uh=typeof window<"u"&&window.innerHeight||900,fc=nT.get("layout"),iT=.8,nx=(n,e)=>n/e<iT,sT=fc==="tall"||fc==="wide"?fc:null,xe=fc==="tall"||fc!=="wide"&&nx(fp,Uh),oc=Uh<720,zi={fov:50,R:6.1,H:11.6,foot:-2.05,minW:6.2,maxW:7.8,fill:.85,maxFill:.9,bar:oc?46:50,strip:oc?56:62,tabs:oc?50:56,air:oc?22:34,stageY:-2.34,keyZ:1.9,keyScale:1.15,keyFront:1.9+(1.14+.3)*1.15/2},oo=zi.H/2,qi={mode:oo-.185,payLabel:oo-.74,payAmount:oo-1.36,payCoin:oo-2.72,payName:oo-4.02,ring:oo-5.62,recvCoin:-oo+3.8,recvName:-oo+2.5,recvLabel:-oo+2.06,recvAmount:-oo+1.46,rate:-oo+.9,impact:-oo+.5};function dp(n,e,t,i=0){const s=zi,o=Math.tan(s.fov/2*Math.PI/180),r=n/e,a=s.foot+s.H,l=s.R*(1-Math.cos(t)),c=s.stageY,h=s.keyFront,f=1-2*(s.bar+s.strip)/e,u=-1+2*(s.tabs+i+s.air)/e;let p=((a-c)/o+f*l-u*h)/(f-u);p=Math.max(p,l+s.R*Math.sin(t)/(s.maxFill*o*r));const g=(p-l)*o,y=(p-h)*o;return{y:(.55*c/y+.45*a/g-.55*u-.45*f)/(.45/g+.55/y),z:p,tanV:o,fill:s.R*Math.sin(t)/((p-l)*o*r)}}function oT(n,e){const t=zi;let i=7;for(let s=0;s<16;s++){const o=i/(2*t.R),r=dp(n,e,o),a=t.fill*(r.z-t.R*(1-Math.cos(o)))*r.tanV*(n/e);i=Math.min(t.maxW,Math.max(t.minW,2*t.R*Math.asin(Math.min(.99,a/t.R))))}return Math.round(i*20)/20}const ix=xe?oT(fp,Uh):zi.maxW,ar=dp(xe?fp:390,xe?Uh:844,ix/(2*zi.R)),us=xe?Object.freeze({R:zi.R,A:ix/(2*zi.R),H:zi.H}):Zi.display,js=xe?zi.foot+zi.H/2:0,Fi=Zi.camera,Ys=xe?qi.ring:-.02,rT=xe?zi.keyZ:2.22,fa=-2.62,lr=-2.34,ih=xe?{y:lr+.1+.58*zi.keyScale-.06,z:zi.keyZ-.02}:{y:-1.72,z:2.2},cr=Zi.chain.practice.block_seconds,wg=Zi.chain.practice.block_start,ro=n=>new Ce(n),Xf={skyTop:ro("#182536"),mist:ro("#3f4f63"),glow:ro("#5a7f9c"),teal:ro("#2fe3d0"),tealDeep:ro("#12a7a0"),ice:ro("#cfe9ff"),white:ro("#eef5ff"),gold:ro("#f4bb52"),goldHot:ro("#ffd98a"),blue:ro("#3d6cf0"),blueHot:ro("#8fb8ff"),navy:ro("#0b1626")};function Es(n,e,t=0,i=new I){const s=us.R-t;return i.set(s*Math.sin(n),e+js,us.R-s*Math.cos(n))}function aT(n,e=new I){return e.set(-Math.sin(n),0,Math.cos(n))}const Ri={chTurn:1.5,chPitch:0,chEnv:.9,chStand:.12,chHud:0,chDim:.62,chLines:.9,chRing:0,chWorld:.65,chSoft:.9,chStage:.5,chKey:.75,chFall:.6,chRoom:{},keyGlass:1},lT=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,cT=`
precision highp float;
uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uSpread;
varying vec2 vUv;
// (every tap is kept a real, finite brightness: one bad value in the picture would otherwise be spread by the blur over
// everything near it. On most graphics cards max() and min() hand back the other value when one is not a number.)
vec4 tap(vec2 uv){ return min(max(texture2D(tSrc, uv), 0.0), 60000.0); }
void main(){
  vec2 o = uTexel * uSpread;
  vec4 s = tap(vUv) * 4.0;
  s += tap(vUv + vec2(-o.x, -o.y));
  s += tap(vUv + vec2( o.x, -o.y));
  s += tap(vUv + vec2(-o.x,  o.y));
  s += tap(vUv + vec2( o.x,  o.y));
  gl_FragColor = s / 8.0;
}`,uT=`
precision highp float;
uniform sampler2D tSrc; uniform sampler2D tAdd; uniform vec2 uTexel; uniform float uSpread; uniform float uAdd;
varying vec2 vUv;
void main(){
  vec2 o = uTexel * 0.5 * uSpread;
  vec4 s = texture2D(tSrc, vUv + vec2(-o.x * 2.0, 0.0));
  s += texture2D(tSrc, vUv + vec2(-o.x,  o.y)) * 2.0;
  s += texture2D(tSrc, vUv + vec2(0.0,  o.y * 2.0));
  s += texture2D(tSrc, vUv + vec2( o.x,  o.y)) * 2.0;
  s += texture2D(tSrc, vUv + vec2( o.x * 2.0, 0.0));
  s += texture2D(tSrc, vUv + vec2( o.x, -o.y)) * 2.0;
  s += texture2D(tSrc, vUv + vec2(0.0, -o.y * 2.0));
  s += texture2D(tSrc, vUv + vec2(-o.x, -o.y)) * 2.0;
  s /= 12.0;
  gl_FragColor = s + texture2D(tAdd, vUv) * uAdd;
}`,hT=`
precision highp float;
uniform sampler2D tSrc; uniform float uThreshold; uniform float uKnee;
varying vec2 vUv;
void main(){
  vec3 c = min(max(texture2D(tSrc, vUv).rgb, 0.0), vec3(24.0));
  float br = max(c.r, max(c.g, c.b));
  float rq = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
  rq = rq * rq / (4.0 * uKnee + 1e-5);
  c *= max(rq, br - uThreshold) / max(br, 1e-4);
  gl_FragColor = vec4(c, 1.0);
}`,fT=`
precision highp float;
uniform sampler2D tMain; uniform sampler2D tBloom;
uniform float uBloom; uniform float uExposure; uniform float uTime; uniform float uFade; uniform float uAberration;
uniform float uVignette;
varying vec2 vUv;
vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
void main(){
  vec2 dc = vUv - 0.5;
  float r2 = dot(dc, dc);
  vec2 ab = dc * r2 * uAberration;
  vec3 col;
  col.r = texture2D(tMain, vUv + ab).r;
  col.g = texture2D(tMain, vUv).g;
  col.b = texture2D(tMain, vUv - ab).b;
  col = min(max(col, 0.0), 60000.0);       // (a value that is not a number stays one dark dot; it never reaches the glow)
  vec3 bl = texture2D(tBloom, vUv).rgb;
  col += bl * uBloom;
  float vig = 1.0 - smoothstep(0.30, 0.92, length(dc * vec2(1.0, 0.92))) * uVignette;
  col *= uExposure * vig;
  col = aces(col);
  // gentle grade: cool shadows, a touch more contrast
  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(col, col * vec3(0.94, 1.0, 1.07), (1.0 - l) * 0.5);
  col = mix(vec3(l), col, 1.06);
  col = pow(max(col, 0.0), vec3(1.0 / 2.2));
  col = mix(col, smoothstep(0.0, 1.0, col), 0.22);
  col += (h21(gl_FragCoord.xy + fract(uTime) * 61.0) - 0.5) * (1.6 / 255.0);
  col *= uFade;
  gl_FragColor = vec4(col, 1.0);
}`;class dT{constructor(e){this.renderer=e;const t=e.getContext();this.hdr=!!(t.getExtension("EXT_color_buffer_float")||t.getExtension("EXT_color_buffer_half_float")),this.type=this.hdr?Zo:Ds,this.cam=new Uc(-1,1,1,-1,0,1),this.quad=new wt(new wn(2,2),null),this.quad.frustumCulled=!1,this.qscene=new Qr,this.qscene.add(this.quad);const i=(s,o)=>new bn({vertexShader:lT,fragmentShader:s,uniforms:o,depthTest:!1,depthWrite:!1});this.mDown=i(cT,{tSrc:{value:null},uTexel:{value:new ht},uSpread:{value:1}}),this.mUp=i(uT,{tSrc:{value:null},tAdd:{value:null},uTexel:{value:new ht},uSpread:{value:1},uAdd:{value:0}}),this.mPre=i(hT,{tSrc:{value:null},uThreshold:{value:1},uKnee:{value:.5}}),this.mFinal=i(fT,{tMain:{value:null},tBloom:{value:null},uBloom:{value:.13},uExposure:{value:1},uTime:{value:0},uFade:{value:1},uAberration:{value:.0014},uVignette:{value:.5}}),this.black=new Ih(new Uint8Array([0,0,0,255]),1,1),this.black.needsUpdate=!0,this.samples=4,this.glassLevels=4,this.bloomLevels=5,this.w=0,this.h=0}_rt(e,t,i={}){const s=new go(Math.max(1,e),Math.max(1,t),{type:this.type,format:Qs,minFilter:Ni,magFilter:Ni,depthBuffer:!!i.depth,samples:i.samples||0,stencilBuffer:!!i.stencil});return s.texture.generateMipmaps=!1,s}setSize(e,t){if(e===this.w&&t===this.h)return;this.dispose(),this.w=e,this.h=t,this.rtWorld=this._rt(e,t,{depth:!0,samples:this.samples}),this.rtMain=this._rt(e,t,{depth:!0,samples:this.samples,stencil:!0}),this.glassDown=[],this.glassUp=[];let i=e,s=t;for(let a=0;a<this.glassLevels;a++)i=Math.ceil(i/2),s=Math.ceil(s/2),this.glassDown.push(this._rt(i,s));for(let a=0;a<this.glassLevels-1;a++){const l=this.glassDown[a];this.glassUp.push(this._rt(l.width,l.height))}this.bloomPre=this._rt(Math.ceil(e/2),Math.ceil(t/2)),this.bloomDown=[],this.bloomUp=[];let o=this.bloomPre.width,r=this.bloomPre.height;for(let a=0;a<this.bloomLevels;a++)o=Math.ceil(o/2),r=Math.ceil(r/2),this.bloomDown.push(this._rt(o,r));for(let a=0;a<this.bloomLevels;a++){const l=a===0?this.bloomPre:this.bloomDown[a-1];this.bloomUp.push(this._rt(l.width,l.height))}}dispose(){[this.rtWorld,this.rtMain,this.bloomPre,...this.glassDown||[],...this.glassUp||[],...this.bloomDown||[],...this.bloomUp||[]].forEach(t=>t&&t.dispose())}_pass(e,t){this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.qscene,this.cam)}get glassTexture(){return(this.glassUp[0]||this.glassDown[0]).texture}get glassTextureSoft(){return(this.glassUp[1]||this.glassUp[0]||this.glassDown[0]).texture}get worldTexture(){return this.rtWorld.texture}render(e,t,i,s){const o=this.renderer;o.setRenderTarget(this.rtWorld),o.setClearColor(0,1),o.clear(),o.render(e,i);let r=this.rtWorld;for(let l=0;l<this.glassLevels;l++){const c=this.glassDown[l];this.mDown.uniforms.tSrc.value=r.texture,this.mDown.uniforms.uTexel.value.set(1/r.width,1/r.height),this.mDown.uniforms.uSpread.value=1,this._pass(this.mDown,c),r=c}for(let l=this.glassLevels-2;l>=0;l--){const c=this.glassUp[l];this.mUp.uniforms.tSrc.value=r.texture,this.mUp.uniforms.tAdd.value=this.black,this.mUp.uniforms.uAdd.value=0,this.mUp.uniforms.uTexel.value.set(1/r.width,1/r.height),this.mUp.uniforms.uSpread.value=1,this._pass(this.mUp,c),r=c}o.setRenderTarget(this.rtMain),o.clear(),o.render(t,i),this.mPre.uniforms.tSrc.value=this.rtMain.texture,this._pass(this.mPre,this.bloomPre),r=this.bloomPre;for(let l=0;l<this.bloomLevels;l++){const c=this.bloomDown[l];this.mDown.uniforms.tSrc.value=r.texture,this.mDown.uniforms.uTexel.value.set(1/r.width,1/r.height),this._pass(this.mDown,c),r=c}for(let l=this.bloomLevels-1;l>=0;l--){const c=this.bloomUp[l],h=l===0?this.bloomPre:this.bloomDown[l-1];this.mUp.uniforms.tSrc.value=r.texture,this.mUp.uniforms.tAdd.value=h.texture,this.mUp.uniforms.uAdd.value=l===0?.35:1,this.mUp.uniforms.uTexel.value.set(1/r.width,1/r.height),this._pass(this.mUp,c),r=c}const a=this.mFinal.uniforms;a.tMain.value=this.rtMain.texture,a.tBloom.value=this.bloomUp[0].texture,a.uTime.value=s,this._pass(this.mFinal,null)}}function Co(n){return function(){n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Qe=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Ie=(n,e,t)=>n+(e-n)*t,le=(n,e,t)=>{const i=Qe((t-n)/(e-n));return i*i*(3-2*i)},eo=n=>1-Math.pow(1-Qe(n),3),pT=n=>Math.pow(Qe(n),3),ri=n=>(n=Qe(n),n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2),Oh=n=>{n=Qe(n);const e=1.70158;return 1+(e+1)*Math.pow(n-1,3)+e*Math.pow(n-1,2)},mT=n=>{const e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},Fs=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,",");function ho(n){if(!isFinite(n))return"0";const e=Math.abs(n);if(e===0)return"0";const t=e>=1e3?1:e>=100?2:e>=1?3:Math.min(12,3-Math.floor(Math.log10(e)));let i=n.toFixed(t);i.includes(".")&&(i=i.replace(/0+$/,"").replace(/\.$/,""));const[s,o]=i.split(".");return s.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(o?"."+o:"")}function gT(n){if(!isFinite(n)||n<=0)return"0";const e=n>=1e3?1:n>=100?2:n>=1?3:Math.min(12,3-Math.floor(Math.log10(n))),t=Math.pow(10,e);return ho(Math.floor(n*t*(1+1e-12))/t)}function Xo(n){if(!isFinite(n)||n===0)return"0";const e=Math.abs(n);return e>=1e4?Fs(n):e>=1?n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,","):ho(n)}function bg(n){const[e,t]=String(n).split(".");return(e||"0").replace(/\B(?=(\d{3})+(?!\d))/g,",")+(t!==void 0?"."+t:"")}function Ar(n){if(!isFinite(n)||n===0)return"0";const e=Math.abs(n),t=e>=1?6:Math.min(14,5-Math.floor(Math.log10(e)));let i=n.toFixed(Math.max(0,t));return i.includes(".")&&(i=i.replace(/0+$/,"").replace(/\.$/,"")),i}const ki={willReadFrequently:!0},vT={btc:{room:"warm",text:"#ffeccb",glow:"rgba(255,176,84,0.50)",ink:"#f1d093",bar:"#f4bb52",hot:[1.75,1.42,.92],pool:[1,.66,.26],stage:[1,.62,.18],ring:[.98,.74,.38],pulse:[1,.72,.28],cube:{color:"#c4a67a",metalness:.8,roughness:.48,emissive:"#5a4424",emissiveIntensity:.45}},eth:{room:"silver",text:"#e3eeff",glow:"rgba(92,150,255,0.50)",ink:"#a8c6f6",bar:"#5a8cff",hot:[.9,1.38,1.95],pool:[.2,.42,1],stage:[.22,.45,1],ring:[.34,.56,.98],pulse:[.35,.6,1],cube:{color:"#4f74c4",metalness:.6,roughness:.4,emissive:"#0e2460",emissiveIntensity:.5}},sol:{room:"silver",text:"#efe6ff",glow:"rgba(153,69,255,0.55)",ink:"#c9b3ff",bar:"#a25cff",hot:[.8,1.9,1.55],pool:[.56,.26,1],stage:[.52,.24,1],ring:[.66,.42,1],pulse:[.62,.36,1],cube:{color:"#7a5ad0",metalness:.65,roughness:.4,emissive:"#2c1668",emissiveIntensity:.55}},doge:{room:"warm",text:"#ffe2cf",glow:"rgba(255,138,84,0.50)",ink:"#f0b795",bar:"#ec9668",hot:[1.85,1.22,.92],pool:[1,.46,.22],stage:[1,.44,.18],ring:[.98,.6,.4],pulse:[1,.54,.3],cube:{color:"#bb7a5c",metalness:.85,roughness:.45,emissive:"#5a2a1a",emissiveIntensity:.45}},ada:{room:"silver",text:"#eef3ff",glow:"rgba(60,104,255,0.55)",ink:"#b5c7f8",bar:"#4673ff",hot:[1.55,1.72,1.98],pool:[.1,.26,1],stage:[.1,.25,1],ring:[.36,.5,1],pulse:[.3,.46,1],cube:{color:"#dfe4f0",metalness:.75,roughness:.34,emissive:"#27356a",emissiveIntensity:.45}},ltc:{room:"silver",text:"#f3f6fb",glow:"rgba(188,204,230,0.50)",ink:"#d6dce8",bar:"#c4cfe0",hot:[1.7,1.8,1.95],pool:[.6,.69,.86],stage:[.56,.66,.84],ring:[.8,.86,.95],pulse:[.74,.82,.96],cube:{color:"#c9ced8",metalness:.9,roughness:.3,emissive:"#3c424e",emissiveIntensity:.35}},usd:{room:"silver",text:"#dcffe9",glow:"rgba(40,220,120,0.50)",ink:"#9be8b8",bar:"#2fd67a",hot:[.92,1.92,1.3],pool:[.1,.86,.4],stage:[.08,.8,.36],ring:[.3,.92,.55],pulse:[.28,.95,.55],cube:{color:"#2f9b62",metalness:.6,roughness:.4,emissive:"#0b4a26",emissiveIntensity:.5}}},ql=n=>new Ce(n[0],n[1],n[2]),Dn=Zi.coins.map((n,e)=>{const t=vT[n.key];if(!t)throw new Error(`coin "${n.key}" is in config/showcase.json but has no look in src/registry.js`);return Object.freeze({...n,index:e,price:n.price_usd,tap:n.tap,...t,hotC:ql(t.hot),poolC:ql(t.pool),stageC:ql(t.stage),ringC:ql(t.ring),pulseC:ql(t.pulse)})}),Pn=Object.freeze(Object.fromEntries(Dn.map(n=>[n.key,n]))),hs=Dn.map(n=>n.key),Js=n=>Object.prototype.hasOwnProperty.call(Pn,n),ur=`
uniform vec3 uSkyTop; uniform vec3 uMist; uniform vec3 uGlow; uniform float uFogDensity; uniform float uFloorY;
vec3 skyColor(vec3 dir){
  float ahead = max(dot(normalize(vec3(dir.x, dir.y * 1.6, dir.z)), vec3(0.0, 0.0, -1.0)), 0.0);
  float glow = pow(max(ahead, 0.0), 9.0);
  float band = exp(-abs(dir.y) * 2.8);
  vec3 c = mix(uSkyTop, uMist, band * 0.9 + 0.08);
  c = mix(c, uGlow, glow * 0.55 * (0.35 + 0.65 * band));
  c *= 1.0 - smoothstep(0.0, -0.45, dir.y) * 0.75;
  return c;
}
vec3 applyFog(vec3 col, vec3 wpos){
  vec3 v = wpos - cameraPosition;
  float d = length(v);
  float low = exp(-max(wpos.y - uFloorY, 0.0) * 0.055);
  float f = 1.0 - exp(-uFogDensity * max(d - 11.0, 0.0) * (0.55 + 0.75 * low));   // the first stretch is clear air
  return mix(col, skyColor(v / d), clamp(f, 0.0, 1.0));
}`,Qa=`
float h11(float n){ return fract(sin(n * 127.1 + 311.7) * 43758.5453); }
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }`;function*sx(){const n=new Qr,e=Co(29011),t={uTime:{value:0},uSkyTop:{value:Xf.skyTop.clone()},uMist:{value:Xf.mist.clone()},uGlow:{value:Xf.glow.clone()},uFogDensity:{value:.021},uFloorY:{value:fa},uSend:{value:1},uPixelRatio:{value:1},uViewH:{value:720},uApproach:{value:0},uColL:{value:new Ce(1,.72,.28)},uColR:{value:new Ce(.35,.6,1)}},i=14,s=150,o=Co(88213);yield"sky";const r=new wt(new hp(400,32,16),new bn({side:ws,depthWrite:!1,uniforms:t,vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0); gl_Position = p.xyww; }",fragmentShader:`precision highp float; uniform float uTime; varying vec3 vDir; ${ur} ${Qa}
        void main(){ vec3 d = normalize(vDir); vec3 c = skyColor(d);
          float n = vnoise(vec2(d.x * 3.0 + uTime * 0.01, d.y * 9.0)) * 0.5 + vnoise(vec2(d.x * 7.0 - uTime * 0.017, d.y * 17.0)) * 0.25;
          c *= 0.86 + 0.34 * n * exp(-abs(d.y) * 4.0);
          gl_FragColor = vec4(c, 1.0); }`}));r.frustumCulled=!1,r.renderOrder=-10,n.add(r),yield"ground";const a=new wt(new wn(900,900).rotateX(-Math.PI/2),new bn({uniforms:t,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`precision highp float; uniform float uTime; uniform float uSend; uniform float uApproach; uniform vec3 uColL; uniform vec3 uColR; varying vec3 vW; ${ur} ${Qa}
        float line(float x, float w){ float fw = fwidth(x) * 1.2; return 1.0 - smoothstep(w, w + fw, abs(fract(x - 0.5) - 0.5)); }
        void main(){
          vec3 V = normalize(cameraPosition - vW);
          float fres = pow(max(1.0 - max(V.y, 0.0), 0.0), 4.0);
          vec3 refl = skyColor(reflect(-V, vec3(0.0, 1.0, 0.0)));
          vec3 col = vec3(0.004, 0.008, 0.016) + refl * (0.10 + 0.75 * fres);
          float lane = line(vW.x / 2.6, 0.012);
          float crossLine = line(vW.z / 5.2, 0.006) * 0.35;
          float id = floor(vW.x / 2.6 - 0.5);
          float dir = mod(id, 2.0) * 2.0 - 1.0;
          float run = fract(vW.z * 0.035 * dir + uTime * (0.16 + 0.1 * h11(id)) + h11(id * 3.1));
          float pulse = smoothstep(0.86, 1.0, run) * smoothstep(1.0, 0.985, run);
          float away = smoothstep(4.5, 9.0, abs(vW.x));           // keep the avenue behind the display calm
          col += vec3(0.10, 0.55, 0.62) * lane * (0.10 + 0.25 * away);
          col += vec3(0.35, 0.95, 1.0) * lane * pulse * 2.2 * uSend * (0.25 + 0.75 * away);
          col += vec3(0.08, 0.35, 0.42) * crossLine * 0.25;
          if (uApproach > 0.001) {
            // the runway: seven bright lines down the middle of the avenue to the foot of the stage, with lights running along them toward the display
            float inRun = smoothstep(2.95, 2.75, abs(vW.x)) * smoothstep(3.3, 5.0, vW.z);
            float rid = floor(vW.x / 0.84 + 0.5);
            float rl = line(vW.x / 0.84, 0.012) * inRun;
            float rrun = fract(-vW.z * 0.030 - uTime * (0.55 + 0.25 * h11(rid + 7.0)) + h11(rid * 5.3));
            float rhead = smoothstep(0.90, 1.0, rrun) * smoothstep(1.0, 0.99, rrun);
            col += vec3(0.62, 0.86, 1.0) * rl * (0.20 + 1.25 * rhead) * uApproach;
            col += vec3(0.10, 0.22, 0.30) * inRun * 0.10 * uApproach;
            // the streams of cubes along both sides, mirrored in the polished floor as soft bands of their colour
            float ax = abs(vW.x), behind = smoothstep(6.0, 16.0, vW.z);
            float bandS = exp(-pow(abs((ax - 7.4) / 1.5), 2.0));
            float flick = 0.55 + 0.45 * vnoise(vec2(vW.z * 0.22 + uTime * 3.0, ax * 2.0));
            float thin = exp(-pow(abs((ax - 7.0) / 0.10), 2.0)) + exp(-pow(abs((ax - 7.9) / 0.08), 2.0)) * 0.7;
            vec3 sc = vW.x < 0.0 ? uColL : uColR;
            col += sc * (bandS * 0.050 * flick + thin * 0.10 * flick) * (0.35 + 0.65 * fres) * behind * uApproach;
          }
          gl_FragColor = vec4(applyFog(col, vW), 1.0); }`}));a.position.y=fa,n.add(a),yield"towers";const l=[],c=($,ke,We,at,ut,Xt=0)=>l.push({x:$,z:ke,w:We,d:at,h:ut,kind:Xt,seed:Math.floor(e()*6400)/64});for(const $ of[-1,1]){let ke=1.5;for(;ke>-150;){const We=3+e()*2.6,at=3+e()*3.5,ut=15+e()*22+(e()<.2?14:0);c($*(8.6+We/2+e()*1.6),ke-at/2,We,at,ut,0),ke-=at+1+e()*2.6}for(let We=1;We<=3;We++){let at=6-e()*6;for(;at>-170;){const ut=4+e()*5,Xt=4+e()*6,pi=22+e()*34+We*7;c($*(10.5+We*8.5+e()*5),at-Xt/2,ut,Xt,pi,We),at-=Xt+2+e()*6}}}for(let $=0;$<26;$++){const ke=(e()-.5)*120;c(ke,-190-e()*60,6+e()*8,6+e()*8,30+e()*60*(.4+Math.abs(ke)/60),4)}const h=($,ke,We,at,ut,Xt)=>l.push({x:$,z:ke,w:We,d:at,h:ut,kind:Xt,seed:Math.floor(o()*6400)/64,approach:!0});for(const $ of[-1,1]){let ke=2.6;for(;ke<s-18;){const We=3+o()*2.6,at=3+o()*3.5,ut=15+o()*22+(o()<.2?14:0);h($*(8.6+We/2+o()*1.6),ke+at/2,We,at,ut,0),ke+=at+1+o()*2.6}for(let We=1;We<=3;We++){let at=8+o()*6;for(;at<s-14;){const ut=4+o()*5,Xt=4+o()*6,pi=22+o()*34+We*7;h($*(10.5+We*8.5+o()*5),at+Xt/2,ut,Xt,pi,We),at+=Xt+2+o()*6}}}const f=new ls(1,1,1),u=new Float32Array(l.length*3),p=new Float32Array(l.length),g=new bn({uniforms:t,vertexShader:`attribute vec3 aScale; attribute float aSeed;
      varying vec3 vW; varying vec3 vL; varying vec3 vN; varying float vSeed; varying vec3 vS;
      void main(){ vL = position * aScale; vS = aScale; vN = normal; vSeed = aSeed;
        vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`precision highp float; uniform float uTime; uniform float uSend;
      varying vec3 vW; varying vec3 vL; varying vec3 vN; varying float vSeed; varying vec3 vS; ${ur} ${Qa}
      void main(){
        vec3 n = normalize(vN);
        vec3 V = normalize(cameraPosition - vW);
        float sd = floor(vSeed * 64.0 + 0.5) / 64.0;                  // exact per tower
        float top = step(0.5, n.y);
        vec2 uv; float halfW;
        if (abs(n.x) > 0.5) { uv = vec2(vL.z, vL.y); halfW = vS.z * 0.5; } else { uv = vec2(vL.x, vL.y); halfW = vS.x * 0.5; }
        float faceId = abs(n.x) > 0.5 ? 1.0 : 2.0;
        float hgt = uv.y + vS.y * 0.5;                                // height above the ground
        // body: a dark glass slab, lit from the avenue side and by the haze it reflects
        float toAvenue = max(dot(n, vec3(-sign(vW.x), 0.0, 0.0)), 0.0);
        float fres = pow(max(1.0 - max(dot(V, n), 0.0), 0.0), 3.0);
        vec3 col = vec3(0.0042, 0.0075, 0.014);
        col += vec3(0.010, 0.021, 0.032) * toAvenue * (0.40 + 0.60 * exp(-hgt * 0.06));
        col += skyColor(reflect(-V, n)) * (0.05 + 0.34 * fres) * (1.0 - 0.5 * top);
        // windows
        vec2 cs = vec2(0.27, 0.25);
        vec2 g = vec2(uv.x / cs.x, hgt / cs.y);
        vec2 id = floor(g); vec2 f = fract(g);
        float fw = max(fwidth(g.x), fwidth(g.y));
        float farFade = 1.0 - smoothstep(0.30, 0.85, fw);
        float aa = clamp(fw, 0.02, 0.4);
        float edgeX = smoothstep(halfW, halfW - 0.45, abs(uv.x));
        float win = smoothstep(0.24, 0.24 + aa, f.x) * smoothstep(0.76, 0.76 - aa, f.x) * smoothstep(0.26, 0.26 + aa, f.y) * smoothstep(0.74, 0.74 - aa, f.y);
        float r = h21(id + sd * 17.0 + faceId * 31.0);
        float colR = h11(id.x * 7.3 + sd * 3.0 + faceId);
        // lit windows gather in patches and along some storeys, like a city that is in use
        float patchN = vnoise(id * vec2(0.16, 0.08) + sd * 3.0 + faceId * 9.0);
        float storey = h11(id.y * 1.7 + sd * 2.3 + faceId);
        float dens = 0.05 + 0.26 * smoothstep(0.46, 0.80, patchN) + 0.10 * step(0.92, storey);
        float lit = step(1.0 - dens, r);
        lit *= 0.62 + 0.38 * sin(uTime * (0.3 + r * 1.1) + r * 40.0);
        // data pulses running up or down some channels: this is the sending
        float chan = step(0.80, colR);
        float sp = (0.25 + 0.5 * h11(id.x * 3.7 + sd)) * (h11(id.x + sd * 9.0) > 0.5 ? 1.0 : -1.0);
        float ph = fract(id.y * 0.021 - uTime * sp * 0.22 + colR * 9.0);
        float pulse = smoothstep(0.78, 1.0, ph);
        float send = chan * pulse * uSend;
        vec3 cool = mix(vec3(0.72, 0.88, 1.0), vec3(0.50, 0.93, 0.92), step(0.7, h11(r * 91.0)));
        vec3 wc = mix(cool, vec3(1.0, 0.82, 0.56), step(0.975, h11(r * 53.0)));
        vec3 light = (wc * lit * (0.55 + 0.75 * r) + vec3(0.35, 1.0, 0.95) * send * 1.8) * win;
        // faint storey lines so the faces read as built surfaces
        float sl = smoothstep(0.09, 0.0, min(f.y, 1.0 - f.y)) * farFade * step(0.5, fract(id.y * 0.5));
        light += vec3(0.012, 0.026, 0.034) * sl;
        // far away the cells merge into a faint average shimmer
        light = mix(vec3(0.05, 0.10, 0.13) * (dens * 1.6 + 0.25 * chan), light, farFade) * edgeX * (1.0 - top);
        col += light;
        // thin lit seams on the vertical edges and the roof line
        float seam = smoothstep(0.07, 0.0, halfW - abs(uv.x)) * (1.0 - top);
        float roof = smoothstep(0.10, 0.0, vS.y * 0.5 - vL.y) * (1.0 - top);
        col += vec3(0.10, 0.50, 0.58) * (seam * 0.22 + roof * 0.50);
        gl_FragColor = vec4(applyFog(col, vW), 1.0); }`}),y=new Hn(f,g,l.length),d=new gn;l.forEach(($,ke)=>{d.makeScale($.w,$.h,$.d),d.setPosition($.x,fa+$.h/2,$.z),y.setMatrixAt(ke,d),u.set([$.w,$.h,$.d],ke*3),p[ke]=$.seed}),f.setAttribute("aScale",new jn(u,3)),f.setAttribute("aSeed",new jn(p,1)),y.frustumCulled=!1,n.add(y),yield"rails gates packets";const m=[];for(const $ of[-1,1])[[7,-.7,1,.27],[7.05,1.85,-1,.27],[8.4,4.6,1,.17],[7.6,1.15,1,.024],[7.9,-1.3,-1,.024],[7.4,2.95,1,.024],[8,-2.05,-1,.024]].forEach(([We,at,ut,Xt])=>m.push({x:$*We,y:at,dir:ut*$,thick:Xt,speed:(Xt>.06?.58:1)*(5+e()*6),phase:e(),seed:e()}));const w=-150,R=14,A=R-w,N=new ls(1,1,A),M=new Float32Array(m.length),b=new Float32Array(m.length),v=new bn({uniforms:t,transparent:!0,depthWrite:!1,blending:Wn,vertexShader:`attribute float aSeed; attribute float aThick; varying vec3 vW; varying float vSeed; varying float vThick; varying vec2 vL; varying vec3 vN;
      void main(){ vSeed = aSeed; vThick = aThick; vL = position.xy; vN = normal;
        vec4 w = modelMatrix * instanceMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`precision highp float; uniform float uTime; uniform float uSend;
      varying vec3 vW; varying float vSeed; varying float vThick; varying vec2 vL; varying vec3 vN; ${ur} ${Qa}
      void main(){
        float sd = floor(vSeed * 64.0 + 0.5) / 64.0;                   // exact per rail
        float dir = h11(sd * 3.3) > 0.5 ? 1.0 : -1.0;
        float run = fract(vW.z * 0.045 * dir + uTime * (0.22 + 0.2 * h11(sd)) + sd * 7.0);
        float dash = smoothstep(0.80, 1.0, run);
        float across = abs(vN.x) > 0.5 ? vL.y : vL.x;                 // -0.5 .. 0.5 across the visible face
        float mid = 1.0 - abs(across) * 2.0;
        float rim = smoothstep(0.36, 0.5, abs(across));               // bright glass edges
        vec3 thin = vec3(0.30, 0.78, 0.92) * (0.16 + 1.9 * dash * uSend);
        vec3 glass = vec3(0.30, 0.66, 0.86) * (rim * 0.80 + 0.06 + 0.10 * mid)
                   + vec3(0.55, 0.95, 1.0) * dash * uSend * (0.13 + 0.50 * mid * mid);   // a soft pulse of light inside the glass
        vec3 c = mix(thin, glass, step(0.06, vThick));
        float d = distance(vW, cameraPosition);
        float fog = exp(-uFogDensity * d * 0.9);
        gl_FragColor = vec4(c * fog, 1.0); }`}),E=new Hn(N,v,m.length);m.forEach(($,ke)=>{d.makeScale($.thick,$.thick,1),d.setPosition($.x,$.y,(w+R)/2),E.setMatrixAt(ke,d),M[ke]=Math.floor($.seed*640)/64,b[ke]=$.thick}),N.setAttribute("aSeed",new jn(M,1)),N.setAttribute("aThick",new jn(b,1)),E.frustumCulled=!1,n.add(E);const Z=new Hn(N,v,m.length);m.forEach(($,ke)=>{d.makeScale($.thick,$.thick,1),d.setPosition($.x,$.y,R+A/2),Z.setMatrixAt(ke,d)}),Z.frustumCulled=!1,n.add(Z);const U=[],J={0:1.16,2:1.45,7:1.14,8:1.14,9:1.22};m.forEach(($,ke)=>{if(!(ke in J))return;const We=Math.abs($.x)/.736*J[ke];U.push({rail:ke,x:$.x,y:$.y,z:9-We,flash:0})});const ne=new Kr(.34,.016,8,48),se=new _n({color:16777215,transparent:!0,blending:Wn,depthWrite:!1}),B=new Hn(ne,se,U.length*2);B.instanceColor=new jn(new Float32Array(U.length*2*3),3),B.frustumCulled=!1,n.add(B);const X=pp(),Q=new _n({map:X,transparent:!0,blending:Wn,depthWrite:!1}),Me=new Hn(new wn(1,1),Q,U.length);Me.instanceColor=new jn(new Float32Array(U.length*3),3),Me.frustumCulled=!1,n.add(Me);const he=3,_e=[],$e=Co(60131);m.forEach(($,ke)=>{const We=$.thick>.06,at=We?9:he;for(let ut=0;ut<at;ut++)_e.push({rail:ke,off:(ut+$e()*.6)/at,size:We?.25+$e()*.09:.12+$e()*.06,spin:$e()*6,warm:$e()<(We?.3:.18)})});for(let $=0;$<m.length*he*3;$++)e();const je=o0(t,!0),Se=new ls(1,1,1),ft=new Float32Array(_e.length*4);Se.setAttribute("aColor",new jn(ft,4));const nt=new Hn(Se,je,_e.length);nt.frustumCulled=!1,n.add(nt),yield"links between towers the sending";const Y=[];l.forEach($=>{$.kind>2||$.z>-4||$.z<-120||(e()<($.kind===0?.75:.45)&&Y.push(new I($.x,fa+$.h+.5,$.z)),e()<.35&&Y.push(new I($.x-Math.sign($.x)*($.w/2+.05),fa+$.h*(.45+e()*.4),$.z)))});const me=[],ye=[],ve=[],He=[],ot=[];let $t=0,mt=0;const Ot=($,ke,We,at,ut=e)=>{const Xt=$.clone().add(ke).multiplyScalar(.5);Xt.y+=We;const pi=new cp($,Xt,ke),mi=40,Ti=5,is=.05+.035*at,Un=pi.getPoints(mi),kr=ut(),no=.1+ut()*.16,Ms=ut(),Rl=new I(0,1,0),Rt=new I,Je=new I,Gt=new I;for(let gt=0;gt<=mi;gt++){Rt.copy(Un[Math.min(gt+1,mi)]).sub(Un[Math.max(gt-1,0)]).normalize(),Je.crossVectors(Rt,Rl).normalize(),Gt.crossVectors(Rt,Je).normalize();for(let jt=0;jt<Ti;jt++){const an=jt/Ti*Math.PI*2;me.push(Un[gt].x+(Je.x*Math.cos(an)+Gt.x*Math.sin(an))*is,Un[gt].y+(Je.y*Math.cos(an)+Gt.y*Math.sin(an))*is,Un[gt].z+(Je.z*Math.cos(an)+Gt.z*Math.sin(an))*is),ye.push(gt/mi),ve.push(kr,no,Ms)}}for(let gt=0;gt<mi;gt++)for(let jt=0;jt<Ti;jt++){const an=$t+gt*Ti+jt,Ei=$t+gt*Ti+(jt+1)%Ti,Ai=an+Ti,gi=Ei+Ti;He.push(an,Ai,Ei,Ei,Ai,gi)}$t+=(mi+1)*Ti,mt++,ot.push({curve:pi,phase:kr,speed:no,tier:Ms,strength:at})},At=Y.filter($=>$.x<0),yt=Y.filter($=>$.x>0),Mt=$=>$[Math.floor(e()*$.length)];for(let $=0;$<46;$++){const ke=e()<.45,We=Mt(e()<.5?At:yt),at=ke?We.x<0?At:yt:We.x<0?yt:At;let ut=Mt(at),Xt=0;for(;(ut===We||Math.abs(ut.z-We.z)>42||We.distanceTo(ut)<6)&&Xt++<12;)ut=Mt(at);if(ut===We)continue;const pi=ke?1.5+e()*3:Math.max(3,9-Math.min(We.y,ut.y)*.2)+e()*5;Ot(We,ut,pi,e())}const O=[];l.forEach($=>{!$.approach||$.kind>2||$.z<12||$.z>s-24||(o()<($.kind===0?.6:.35)&&O.push(new I($.x,fa+$.h+.5,$.z)),o()<.3&&O.push(new I($.x-Math.sign($.x)*($.w/2+.05),fa+$.h*(.45+o()*.4),$.z)))});{const $=O.filter(at=>at.x<0),ke=O.filter(at=>at.x>0),We=at=>at[Math.floor(o()*at.length)];for(let at=0;at<34&&$.length>1&&ke.length>1;at++){const ut=o()<.4,Xt=We(o()<.5?$:ke),pi=ut?Xt.x<0?$:ke:Xt.x<0?ke:$;let mi=We(pi),Ti=0;for(;(mi===Xt||Math.abs(mi.z-Xt.z)>38||Xt.distanceTo(mi)<6)&&Ti++<12;)mi=We(pi);if(mi===Xt)continue;const is=ut?1.5+o()*3:Math.max(3,9-Math.min(Xt.y,mi.y)*.2)+o()*5;Ot(Xt,mi,is,o(),o)}}Y.push(...O);const Jt=new yi;Jt.setAttribute("position",new En(me,3)),Jt.setAttribute("aU",new En(ye,1)),Jt.setAttribute("aP",new En(ve,3)),Jt.setIndex(He);const zt=new bn({uniforms:t,transparent:!0,depthWrite:!1,blending:Wn,vertexShader:`attribute float aU; attribute vec3 aP; varying float vU; varying vec3 vP; varying vec3 vW;
      void main(){ vU = aU; vP = aP; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`precision highp float; uniform float uTime; uniform float uSend; varying float vU; varying vec3 vP; varying vec3 vW; ${ur}
      void main(){
        float show = smoothstep(vP.z - 0.05, vP.z + 0.05, uSend * 0.62);   // more links appear as sending rises
        float head = fract(uTime * vP.y + vP.x);
        float d = head - vU; if (d < 0.0) d += 1.0;
        float pulse = exp(-d * 11.0) + exp(-fract(d + 0.5) * 11.0) * 0.6;
        float ends = smoothstep(0.0, 0.04, vU) * smoothstep(1.0, 0.96, vU);
        vec3 c = mix(vec3(0.18, 0.75, 0.80), vec3(0.75, 0.95, 1.0), pulse) * (0.20 + 2.6 * pulse) * ends * show;
        float dist = distance(vW, cameraPosition);
        gl_FragColor = vec4(c * exp(-uFogDensity * dist * 0.75), 1.0); }`}),dt=new wt(Jt,zt);dt.frustumCulled=!1,n.add(dt);const Re=new _n({map:X,transparent:!0,blending:Wn,depthWrite:!1}),D=new Hn(new wn(1,1),Re,ot.length*2);D.instanceColor=new jn(new Float32Array(ot.length*2*3),3),D.frustumCulled=!1,n.add(D);const _=new _n({map:X,transparent:!0,blending:Wn,depthWrite:!1}),W=new Hn(new wn(1,1),_,Y.length);W.instanceColor=new jn(new Float32Array(Y.length*3),3),W.frustumCulled=!1,n.add(W),yield"data streams drifting teal particles at";const ce=2600,de=new Float32Array(ce*3),ae=new Float32Array(ce*4);for(let $=0;$<ce;$++){const ke=$%2?1:-1,We=Math.floor(e()*3),at=[7.3,6.7,9.2][We],ut=[.42,-1.72,3.5][We];de[$*3]=ke*(at+(e()-.5)*[.1,.5,.5][We]),de[$*3+1]=ut+(e()-.5)*[.78,.3,.45][We],de[$*3+2]=e(),ae.set([e(),e(),e(),ke],$*4)}const Ye=new yi;Ye.setAttribute("position",new xi(de,3)),Ye.setAttribute("aSeed",new xi(ae,4));const Fe=($,ke,We,at,ut)=>new bn({uniforms:t,transparent:!0,depthWrite:!1,blending:Wn,vertexShader:`uniform float uTime; uniform float uViewH; uniform float uSend; attribute vec4 aSeed; varying float vA; varying float vS;
      void main(){ vec3 p = position;
        float sp = 0.035 + 0.05 * aSeed.x;
        float z = fract(p.z + uTime * sp * (aSeed.y > 0.5 ? 1.0 : -1.0));
        p.z = mix(${$.toFixed(1)}, ${ke.toFixed(1)}, z);
        p.y += sin(uTime * 0.6 + aSeed.z * 30.0 + z * 20.0) * 0.05;
        vec4 mv = viewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float s = (${We.toFixed(3)} + ${at.toFixed(3)} * aSeed.z * aSeed.z);
        gl_PointSize = max(1.0, s * uViewH / max(-mv.z, 0.1));
        vA = smoothstep(0.0, 0.05, z) * smoothstep(1.0, 0.9, z) * exp(-0.02 * -mv.z) * (0.35 + 0.65 * uSend);
        vS = aSeed.x; }`,fragmentShader:`precision highp float; varying float vA; varying float vS;
      void main(){ vec2 q = gl_PointCoord - 0.5; float d = length(q); float a = smoothstep(0.5, 0.0, d);
        vec3 c = mix(vec3(0.15, 0.85, 0.85), vec3(0.7, 0.95, 1.0), vS * vS);
        gl_FragColor = vec4(c * a * a * vA * ${ut.toFixed(2)}, 1.0); }`}),fe=Fe(-70,6,.035,.05,1.5),Oe=new Ff(Ye,fe);Oe.frustumCulled=!1,n.add(Oe),yield"data bands a slab of teal light full of";const pe=7.3,be=.42,Xe=.74,Ze=-64,qe=3,kt=new wn(qe-Ze,Xe),H=new bn({uniforms:t,transparent:!0,depthWrite:!1,blending:Wn,side:_s,vertexShader:`varying vec3 vW; varying vec2 vUv;
      void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`precision highp float; uniform float uTime; uniform float uSend; varying vec3 vW; varying vec2 vUv; ${ur} ${Qa}
      void main(){
        float a = abs(vUv.y - 0.5) * 2.0;                        // 0 in the middle, 1 at the top and bottom edge
        float dir = vW.x > 0.0 ? 1.0 : -1.0;
        float edge = smoothstep(0.88, 1.0, a);
        float body = 1.0 - a * a;
        float flow = vW.z * 0.55 + uTime * 0.9 * dir;
        float n = vnoise(vec2(flow, vUv.y * 5.0)) * 0.65 + vnoise(vec2(flow * 2.7 + 9.0, vUv.y * 13.0)) * 0.35;
        float streak = smoothstep(0.35, 0.9, n);
        vec3 c = vec3(0.08, 0.58, 0.66) * (0.13 + 0.24 * body + 0.46 * streak * body) + vec3(0.40, 0.92, 1.0) * edge * 0.36;
        c *= exp(-uFogDensity * distance(vW, cameraPosition) * 0.9) * (0.45 + 0.55 * uSend);
        gl_FragColor = vec4(c, 1.0); }`});for(const $ of[-1,1]){const ke=new wt(kt,H);ke.rotation.y=Math.PI/2,ke.position.set($*pe,be,(Ze+qe)/2),ke.frustumCulled=!1,n.add(ke)}const Te=2400,Ne=Co(4411),Ke=new Float32Array(Te*3),Le=new Float32Array(Te*4);for(let $=0;$<Te;$++){const ke=$%2?1:-1;Ke[$*3]=ke*(pe+(Ne()-.5)*.18),Ke[$*3+1]=be+(Ne()-.5)*Xe*.94,Ke[$*3+2]=Ne(),Le.set([Ne(),Ne(),Ne(),ke],$*4)}const ue=new yi;ue.setAttribute("position",new xi(Ke,3)),ue.setAttribute("aSeed",new xi(Le,4));const Be=new Ff(ue,Fe(-22,2.5,.016,.04,2.4));Be.frustumCulled=!1,n.add(Be),yield"the approach what a visitor flies throug";const Ct=new Ff(Ye,Fe(i,s,.035,.05,1.5));Ct.frustumCulled=!1,n.add(Ct);const Yt=[];for(let $=18;$<s-22;$+=10+o()*6+$*.07)Yt.push({z:$,y:4.7+o()*3.4+Math.min($,80)*.02,d:2.4+o()*2.4,h:.16+o()*.12,seed:Math.floor(o()*640)/64});const Ge=new ls(1,1,1),rn=new Float32Array(Yt.length*3),Mn=new Float32Array(Yt.length),vn=new bn({uniforms:t,transparent:!0,depthWrite:!1,blending:Wn,side:_s,vertexShader:`attribute vec3 aScale; attribute float aSeed; varying vec3 vL; varying vec3 vS; varying vec3 vN; varying vec3 vW; varying float vSeed;
      void main(){ vL = position * aScale; vS = aScale; vN = normal; vSeed = aSeed;
        vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`precision highp float; uniform float uTime; uniform float uSend; uniform float uApproach;
      varying vec3 vL; varying vec3 vS; varying vec3 vN; varying vec3 vW; varying float vSeed; ${ur} ${Qa}
      void main(){
        vec3 n = normalize(vN); vec3 V = normalize(cameraPosition - vW);
        float wide = step(0.5, abs(n.y));                              // the wide faces (seen from below), or the thin edges
        float acr = abs(vL.z) / (vS.z * 0.5);                          // 0 down the middle of the beam, 1 at its long edges
        float rim = smoothstep(1.0 - 0.16 / (vS.z * 0.5), 1.0, acr);     // its two long edges catch the light: a hand's width each
        float dir = h11(vSeed * 3.0) > 0.5 ? 1.0 : -1.0;
        float run = fract(vL.x * 0.045 * dir + uTime * (0.10 + 0.12 * h11(vSeed * 9.0)) + vSeed * 5.0);
        float dash = smoothstep(0.84, 1.0, run);
        float fres = pow(abs(1.0 - abs(dot(n, V))), 2.0);
        // small lamps set into the underside at even steps
        float lx = abs(fract(vL.x / 2.6 + vSeed) - 0.5);
        float lamp = smoothstep(0.030, 0.012, lx) * smoothstep(0.34, 0.22, acr);
        vec3 glass = vec3(0.30, 0.66, 0.86) * (0.020 + 0.075 * fres + 0.70 * rim) + vec3(0.55, 0.95, 1.0) * dash * (0.04 + 0.60 * rim) * uSend
                   + vec3(0.85, 0.97, 1.0) * lamp * 0.9;
        float up = abs(vL.y) / (vS.y * 0.5);                               // on a thin face: 0 along its middle, 1 at its two corners
        vec3 edge = vec3(0.36, 0.76, 0.92) * (0.10 + 0.55 * smoothstep(0.45, 1.0, up) + 0.9 * dash * uSend);
        vec3 c = mix(edge, glass, wide);
        float ends = smoothstep(vS.x * 0.5, vS.x * 0.5 - 1.4, abs(vL.x));   // it fades out where it meets the towers
        c *= exp(-uFogDensity * distance(vW, cameraPosition) * 0.9) * ends * uApproach;
        gl_FragColor = vec4(c, 1.0); }`}),$n=new Hn(Ge,vn,Yt.length);Yt.forEach(($,ke)=>{d.makeScale(19.5,$.h,$.d),d.setPosition(0,$.y,$.z),$n.setMatrixAt(ke,d),rn.set([19.5,$.h,$.d],ke*3),Mn[ke]=$.seed}),Ge.setAttribute("aScale",new jn(rn,3)),Ge.setAttribute("aSeed",new jn(Mn,1)),$n.frustumCulled=!1,$n.visible=!1,n.add($n);const es=new wt(new wn(1,1),new _n({map:X,transparent:!0,blending:Wn,depthWrite:!1,color:0}));es.position.set(0,2.2,-9),es.scale.set(40,26,1),es.frustumCulled=!1,es.visible=!1,n.add(es);const Sn=172,ci=68,Qt=12,Ui=s-8,ts=Array.from({length:Sn},($,ke)=>{const We=ke%2?1:-1,at=o()<.22,ut=ke<ci,Xt=ke%4<2&&ke<ci+40,pi=o(),mi=o();return{side:We,cube:ut,x:We*(5.3+pi*3.1),y:-2.25+mi*7.4,phase:o(),z1:Xt?58+o()*14:Ui,speed:(ut?9+o()*8:17+o()*15)*(Xt?.62:1),tx:We*(5.1+pi*1.5),ty:-1.1+mi*2.9,size:ut?at?.36+o()*.24:.12+o()*.16:0,len:ut?7+o()*10:12+o()*20,wide:.1+o()*.1,spin:(.5+o()*1.4)*(o()<.5?-1:1),r:o()*6.28,hot:.5+o()*.5}}),ms=new ls(1,1,1),ni=new Float32Array(Sn*4);ms.setAttribute("aColor",new jn(ni,4));const Os=new bn({uniforms:t,vertexShader:`attribute vec4 aColor; varying vec4 vColor; varying vec3 vN; varying vec3 vW;
      void main(){ vColor = aColor; mat4 mm = modelMatrix * instanceMatrix; vN = normalize(mat3(mm) * normal);
        vec4 w = mm * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`precision highp float; varying vec4 vColor; varying vec3 vN; varying vec3 vW; ${ur}
      void main(){
        vec3 n = normalize(vN), V = normalize(cameraPosition - vW);
        float ndl = max(dot(n, normalize(vec3(-0.30, 0.85, 0.45))), 0.0);
        float fres = pow(max(1.0 - max(dot(n, V), 0.0), 0.0), 3.0);
        vec3 c = vColor.rgb * (0.10 + 0.62 * ndl + 0.30 * vColor.a) + skyColor(reflect(-V, n)) * (0.20 + 0.60 * fres);
        gl_FragColor = vec4(applyFog(c, vW), 1.0); }`}),ii=new Hn(ms,Os,Sn);ii.frustumCulled=!1,ii.visible=!1,n.add(ii);const ns=new wn(1,1),Si=new Float32Array(Sn*4);ns.setAttribute("aColor",new jn(Si,4));const ko=new bn({uniforms:t,transparent:!0,depthWrite:!1,blending:Wn,side:_s,vertexShader:`attribute vec4 aColor; varying vec4 vColor; varying vec2 vUv; varying vec3 vW;
      void main(){ vColor = aColor; vUv = uv; vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`precision highp float; uniform float uFogDensity; varying vec4 vColor; varying vec2 vUv; varying vec3 vW;
      void main(){
        float across = exp(-pow(abs((vUv.y - 0.5) / 0.20), 2.0));
        float core = exp(-pow(abs((vUv.y - 0.5) / 0.055), 2.0));
        float along = pow(max(vUv.x, 0.0), 1.6) * smoothstep(1.0, 0.985, vUv.x);       // brightest just behind the cube, gone at the far end
        vec3 c = (vColor.rgb * across * 0.75 + mix(vColor.rgb, vec3(1.0), 0.55) * core * 0.9) * along * vColor.a;
        gl_FragColor = vec4(c * exp(-uFogDensity * distance(vW, cameraPosition) * 0.8), 1.0); }`}),_i=new Hn(ns,ko,Sn);_i.frustumCulled=!1,_i.visible=!1,n.add(_i);const ai=[];m.forEach(($,ke)=>{if($.thick>.06)for(let We=26+o()*22;We<s-30;We+=24+o()*30)ai.push({x:$.x,y:$.y,z:We,ph:o()*6.28})});const Li=new Hn(ne,se,ai.length*2);Li.instanceColor=new jn(new Float32Array(ai.length*2*3),3),Li.frustumCulled=!1,Li.visible=!1,n.add(Li);const yo=new Ce,Bs=new Ce,P=new Ce,j=new Ce,k=$=>Math.max(.2,.2126*$.r+.7152*$.g+.0722*$.b),T=new I,F=new I,z=new I,q=new I;yield"the chain of blocks arcing over the disp";const ie=xe?14:32,oe=xe?4:10,Ee=ie+3,Ae=xe?.27:.21,rt={y:us.H/2+.34,off:.06,wait:[1.45,us.H/2-.58,.95]},ze=new ls(1,1,1),lt=new Float32Array(Ee*4);ze.setAttribute("aColor",new jn(lt,4));const Nt=new Hn(ze,o0(t,!1),Ee);Nt.frustumCulled=!1,n.add(Nt);const Pt=new Ra(.013,.013,1,6).rotateZ(Math.PI/2),vt=new _n({color:new Ce(.5,.8,.95),transparent:!0,blending:Wn,depthWrite:!1}),Ut=new Hn(Pt,vt,Ee);Ut.frustumCulled=!1,n.add(Ut);const De=new wt(new wn(1,1),new _n({map:X,transparent:!0,blending:Wn,depthWrite:!1,color:16777215}));n.add(De);const xn=$=>.14+$/ie*(Math.PI-.28),pt=xe?($,ke)=>Es((1-2*$/ie)*us.A,rt.y,rt.off,ke):($,ke)=>{const We=xn($);return ke.set(5.2*Math.cos(We),.75+3.25*Math.sin(We),-1.6-1.3*Math.sin(We))};let In=!1;const Ht=new I,Bn=new I,un=new ks,xt=new I,Kt=new bs,Nn=new I(1,0,0),et=new Ce;return{scene:n,U:t,towers:l,nodes:Y,linkCount:mt,headPosition($){return pt(oe,$)},assemblingPosition($){return pt(oe-1,$)},blockPosition($,ke,We){const at=Math.floor(ke),ut=1-eo(Qe((ke-at)/.35));return pt(Qe(oe+(at-$)-ut,0,ie),We)},archShown:ie-oe-3,waitingPosition($){return xe?Es(0,rt.wait[1],0,$).setX(rt.wait[0]).setZ(rt.wait[2]):$.set(2.7,2.35,-.9)},stats:{towers:l.length,rails:m.length,gates:U.length,packets:_e.length,links:mt,nodes:Y.length,streamPoints:ce},update($,ke,We){t.uTime.value=$;const at=ke.approach||0,ut=1-(ke.haze||0);t.uApproach.value=at;const Xt=Pn[ke.pay]||Pn.btc,pi=Pn[ke.recv]||Pn.eth;t.uColL.value.copy(Xt.pulseC),t.uColR.value.copy(pi.pulseC);const mi=at>.002;if($n.visible=ii.visible=_i.visible=Li.visible=es.visible=mi,mi){es.material.color.setRGB(.05*at,.15*at,.165*at),yo.copy(Xt.pulseC).multiplyScalar(1/k(Xt.pulseC)),Bs.copy(pi.pulseC).multiplyScalar(1/k(pi.pulseC)),P.set(Xt.cube.color),j.set(pi.cube.color);const Rt=(Je,Gt,gt)=>{const jt=le(56,14,Gt);return gt.set(Ie(Je.x,Je.tx,jt),Ie(Je.y,Je.ty,jt),Gt)};ts.forEach((Je,Gt)=>{const gt=Je.z1-Qt,jt=Je.z1-(($*Je.speed+Je.phase*gt)%gt+gt)%gt,an=le(Je.z1,Je.z1-14,jt)*le(Qt,Qt+10,jt)*at;Rt(Je,jt,Ht),Ht.y+=Math.sin($*.7+Je.r)*.06,Kt.set($*Je.spin+Je.r,$*Je.spin*.7+Je.r*2,Je.r),un.setFromEuler(Kt),xt.setScalar(Math.max(Je.size*an,1e-4)),d.compose(Ht,un,xt),ii.setMatrixAt(Gt,d);const Ei=Je.side<0?P:j,Ai=Je.side<0?yo:Bs;ni.set([Ei.r,Ei.g,Ei.b,.25*Je.hot],Gt*4),Rt(Je,jt+Je.len,Bn),Bn.y+=Ht.y-Ie(Je.y,Je.ty,le(56,14,jt)),T.copy(Ht).sub(Bn);const gi=T.length();T.multiplyScalar(1/gi),q.copy(Ht).add(Bn).multiplyScalar(.5),z.copy(We.position).sub(q),F.crossVectors(T,z).normalize(),z.crossVectors(T,F);const na=Je.cube?Je.size*.9+.06:Je.wide;d.makeBasis(T.multiplyScalar(gi),F.multiplyScalar(na),z),d.setPosition(q),_i.setMatrixAt(Gt,d),Si.set([Ai.r,Ai.g,Ai.b,(Je.cube?.62+.75*Je.hot:.34+.5*Je.hot)*an],Gt*4)}),ii.instanceMatrix.needsUpdate=!0,ms.attributes.aColor.needsUpdate=!0,_i.instanceMatrix.needsUpdate=!0,ns.attributes.aColor.needsUpdate=!0,ai.forEach((Je,Gt)=>{const gt=Math.exp(-t.uFogDensity.value*We.position.distanceTo(Ht.set(Je.x,Je.y,Je.z))*.9)*at,jt=.5+.5*Math.sin($*1.7+Je.ph),an=jt*jt*jt;un.identity(),xt.setScalar(1+.12*an),d.compose(Ht,un,xt),Li.setMatrixAt(Gt*2,d),xt.setScalar(.62-.05*an),d.compose(Ht,un,xt),Li.setMatrixAt(Gt*2+1,d),et.setRGB((.24+.85*an)*gt,(.55+1.05*an)*gt,(.68+1.1*an)*gt),Li.setColorAt(Gt*2,et),et.setRGB((.18+.48*an)*gt,(.5+.63*an)*gt,(.6+.7*an)*gt),Li.setColorAt(Gt*2+1,et)}),Li.instanceMatrix.needsUpdate=!0,Li.instanceColor.needsUpdate=!0}U.forEach(Rt=>Rt.flash=0),_e.forEach((Rt,Je)=>{const Gt=m[Rt.rail],gt=($*Gt.speed/A*Gt.dir+Rt.off+Gt.phase)%1,jt=gt<0?gt+1:gt,an=w+jt*A;Ht.set(Gt.x,Gt.y,an),Kt.set($*.7+Rt.spin,$*.9+Rt.spin*2,0),un.setFromEuler(Kt);const Ei=le(0,.04,jt)*le(1,.96,jt);xt.setScalar(Rt.size*Ei),d.compose(Ht,un,xt),nt.setMatrixAt(Je,d),ft.set(Rt.warm?[1,.72,.3,1.5]:[.45,.85,1,1.5],Je*4),U.forEach(Ai=>{if(Ai.rail===Rt.rail){const gi=1-Math.abs(an-Ai.z)/2.4;gi>Ai.flash&&(Ai.flash=gi,Ai.warm=Rt.warm)}})}),nt.instanceMatrix.needsUpdate=!0,Se.attributes.aColor.needsUpdate=!0,U.forEach((Rt,Je)=>{const Gt=Rt.flash*Rt.flash;Ht.set(Rt.x,Rt.y,Rt.z),un.identity(),xt.setScalar(1+.12*Gt),d.compose(Ht,un,xt),B.setMatrixAt(Je*2,d),xt.setScalar(.62-.05*Gt),d.compose(Ht,un,xt),B.setMatrixAt(Je*2+1,d);const gt=Rt.warm?[2.3,1.05,.22]:[.85,1.05,1.1];et.setRGB(.24+gt[0]*Gt,.55+gt[1]*Gt,.68+gt[2]*Gt),ut<1&&et.multiplyScalar(ut),B.setColorAt(Je*2,et),et.setRGB(.18+gt[0]*.56*Gt,.5+gt[1]*.6*Gt,.6+gt[2]*.64*Gt),ut<1&&et.multiplyScalar(ut),B.setColorAt(Je*2+1,et),xt.setScalar(1.5+1.6*Gt),d.compose(Ht,un,xt),Me.setMatrixAt(Je,d);const jt=Rt.warm?[.95,.5,.12]:[.22,.4,.44];et.setRGB(.05+jt[0]*Gt,.16+jt[1]*Gt,.2+jt[2]*Gt),ut<1&&et.multiplyScalar(ut),Me.setColorAt(Je,et)}),B.instanceMatrix.needsUpdate=!0,B.instanceColor.needsUpdate=!0,Me.instanceMatrix.needsUpdate=!0,Me.instanceColor.needsUpdate=!0,Y.forEach((Rt,Je)=>{const Gt=.6+.4*Math.sin($*(1.2+Je%7*.23)+Je*1.7);xt.setScalar(1.3+.5*Gt),d.compose(Rt,We.quaternion,xt),W.setMatrixAt(Je,d),et.setRGB(.1*Gt,.42*Gt,.45*Gt),W.setColorAt(Je,et)}),W.instanceMatrix.needsUpdate=!0,W.instanceColor.needsUpdate=!0;const Ti=t.uSend.value*.62;ot.forEach((Rt,Je)=>{const Gt=le(Rt.tier-.05,Rt.tier+.05,Ti);for(let gt=0;gt<2;gt++){const jt=(($*Rt.speed+Rt.phase+gt*.5)%1+1)%1;Rt.curve.getPoint(jt,Ht);const an=Gt*le(0,.05,jt)*le(1,.95,jt)*(gt===0?1:.6);xt.setScalar((gt===0?1.15:.85)*(.9+.5*Rt.strength)),d.compose(Ht,We.quaternion,xt),D.setMatrixAt(Je*2+gt,d),et.setRGB(.26*an,.8*an,.95*an),D.setColorAt(Je*2+gt,et)}}),D.instanceMatrix.needsUpdate=!0,D.instanceColor.needsUpdate=!0;const is=ke.blockFloat,Un=ke.grey||0,kr=Math.floor(is),no=is-kr,Ms=eo(Qe(no/.35)),Rl=1-Ms;for(let Rt=0;Rt<Ee;Rt++){const Je=Rt-(oe+1),Gt=kr-Je,gt=oe+Je-Rl;pt(Qe(gt,0,ie),Ht);const jt=le(-.2,1.6,gt)*(1-le(ie-2.5,ie-.2,gt));let an,Ei;Je<-1?(an=.075,Ei=.45):Je===-1?(an=.075+.12*no,Ei=.45+.75*no+.25*Math.sin($*14)*no):Je===0?(an=.21*(1+.55*Math.exp(-no*8)),Ei=.8+3*Math.exp(-no*4.5)):(an=.21,Ei=.8),xe&&(an*=Ae/.21);const Ai=xe?Math.PI/2:xn(Qe(gt,0,ie));Kt.set(.25,-.35,Ai-Math.PI/2),un.setFromEuler(Kt),xt.setScalar(Math.max(an*jt,1e-4)),d.compose(Ht,un,xt),Nt.setMatrixAt(Rt,d);const gi=ke.blockInfo?ke.blockInfo(Gt):null;if(gi&&gi.kind==="swap"&&(Je>=0||gi.arrived)?lt.set([1,.8,.4,Ei*(Je>=0?2:2.6)],Rt*4):gi&&gi.kind==="tap"&&(Je>=0||gi.arrived)?lt.set([.32,1,.62,Ei*(Je>=0?2:2.6)],Rt*4):lt.set([.5,.8,1,Ei],Rt*4),Un>0){const ss=Rt*4;lt[ss]=Ie(lt[ss],.4,Un),lt[ss+1]=Ie(lt[ss+1],.44,Un),lt[ss+2]=Ie(lt[ss+2],.5,Un),lt[ss+3]=Ie(lt[ss+3],Math.min(lt[ss+3],.34),Un)}if(ut<1&&(lt[Rt*4]*=ut,lt[Rt*4+1]*=ut,lt[Rt*4+2]*=ut,lt[Rt*4+3]*=ut),Je===0){De.position.copy(Ht),De.quaternion.copy(We.quaternion);const ss=Math.exp(-no*4);De.scale.setScalar(xe?.55+1.05*ss:1+3.2*ss),De.material.color.setRGB(.16+.9*ss,.36+.8*ss,.5+.7*ss),ut<1&&De.material.color.multiplyScalar(ut),Un>0&&De.material.color.multiplyScalar(1-.9*Un)}const na=Qe(gt+1,0,ie);pt(na,Bn);const Pl=Ht.distanceTo(Bn),Qh=Bn.clone().add(Ht).multiplyScalar(.5);un.setFromUnitVectors(Nn,Bn.clone().sub(Ht).normalize());let ia=Je>=0?Je===0?Ms:1:0;ia*=1-le(ie-3.5,ie-1.2,gt),xt.set(Math.max(Pl-(xe?Ae+.02:.23),.001),ia,ia),ia<.001&&xt.set(1e-4,1e-4,1e-4),d.compose(Qh,un,xt),Ut.setMatrixAt(Rt,d)}if(Nt.instanceMatrix.needsUpdate=!0,ze.attributes.aColor.needsUpdate=!0,Ut.instanceMatrix.needsUpdate=!0,ut<1||Un>0||In){const Rt=ut*(1-.72*Un);vt.color.setRGB(Ie(.5,.46,Un)*Rt,Ie(.8,.5,Un)*Rt,Ie(.95,.56,Un)*Rt),In=ut<1||Un>0}}}}function xT(){const n=sx();let e;for(;!(e=n.next()).done;);return e.value}function pp(){const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d",ki),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,0.55)"),t.addColorStop(.45,"rgba(255,255,255,0.14)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);const i=new uo(n);return i.colorSpace=Jn,i}function o0(n,e){return new bn({uniforms:n,vertexShader:`attribute vec4 aColor; varying vec4 vColor; varying vec2 vUv; varying vec3 vN; varying vec3 vW;
      void main(){ vColor = aColor; vUv = uv;
        mat4 mm = modelMatrix * instanceMatrix;
        vN = normalize(mat3(mm) * normal);
        vec4 w = mm * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`precision highp float; varying vec4 vColor; varying vec2 vUv; varying vec3 vN; varying vec3 vW;
      uniform float uFogDensity;
      void main(){
        vec3 n = normalize(vN); vec3 V = normalize(cameraPosition - vW);
        vec2 d2 = min(vUv, 1.0 - vUv); float e = min(d2.x, d2.y);
        float edge = smoothstep(0.11, 0.03, e);
        float inner = smoothstep(0.035, 0.0, abs(e - 0.27)) * 0.55;
        float core = smoothstep(0.30, 0.50, e) * 0.22;
        float ndl = max(dot(n, normalize(vec3(-0.35, 0.8, 0.5))), 0.0);
        float fres = pow(max(1.0 - max(dot(n, V), 0.0), 0.0), 2.5);
        vec3 base = vColor.rgb * (0.10 + 0.28 * ndl) + vColor.rgb * fres * 0.35;
        vec3 c = base + vColor.rgb * (edge * 1.75 + inner + core) * vColor.a;
        c += vec3(1.0) * edge * edge * 0.35 * vColor.a;
        ${e?"c *= exp(-uFogDensity * distance(vW, cameraPosition) * 0.7);":""}
        gl_FragColor = vec4(c, 1.0); }`})}const Yl=new I;function ao(n,e,t,i,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;Yl.copy(e),Yl[i]=0,Yl.normalize();const c=.5*r/(r+a),h=1-Yl.angleTo(n)/l;return Math.sign(Yl[t])===1?h*c:a/(r+a)+c+c*(1-h)}class Ta extends ls{constructor(e=1,t=1,i=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(e/2,t/2,i/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new I,c=new I,h=new I(e,t,i).divideScalar(2).subScalar(o),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,g=f.length/6,y=new I,d=.5/r;for(let m=0,w=0;m<f.length;m+=3,w+=2)switch(l.fromArray(f,m),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),f[m+0]=h.x*Math.sign(l.x)+c.x*o,f[m+1]=h.y*Math.sign(l.y)+c.y*o,f[m+2]=h.z*Math.sign(l.z)+c.z*o,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/g)){case 0:y.set(1,0,0),p[w+0]=ao(y,c,"z","y",o,i),p[w+1]=1-ao(y,c,"y","z",o,t);break;case 1:y.set(-1,0,0),p[w+0]=1-ao(y,c,"z","y",o,i),p[w+1]=1-ao(y,c,"y","z",o,t);break;case 2:y.set(0,1,0),p[w+0]=1-ao(y,c,"x","z",o,e),p[w+1]=ao(y,c,"z","x",o,i);break;case 3:y.set(0,-1,0),p[w+0]=1-ao(y,c,"x","z",o,e),p[w+1]=1-ao(y,c,"z","x",o,i);break;case 4:y.set(0,0,1),p[w+0]=1-ao(y,c,"x","y",o,e),p[w+1]=1-ao(y,c,"y","x",o,t);break;case 5:y.set(0,0,-1),p[w+0]=ao(y,c,"x","y",o,e),p[w+1]=1-ao(y,c,"y","x",o,t);break}}static fromJSON(e){return new Ta(e.width,e.height,e.depth,e.segments,e.radius)}}function qf(n,e="cool"){const t=new Qr,i=e==="warm";t.background=new Ce(i?657156:e==="silver"?659480:198156);const s=(a,l,c,h)=>{const f=new wt(new wn(h[0],h[1]),new _n({color:new Ce(a).multiplyScalar(l),side:_s}));f.position.set(...c),f.lookAt(0,0,0),t.add(f)};i?(s("#fff0de",6,[0,9,3],[9,4]),s("#ffdcb0",.85,[-9,2.5,5],[8,8]),s("#fff0e0",.75,[9,1.5,4],[8,8]),s("#ffb878",1.5,[0,-7,5],[14,3]),s("#8a94a4",1.6,[0,2,-10],[18,7]),s("#fff6ea",1.9,[1.5,1,11],[6,3]),s("#ffe8c8",2.6,[-5,-2,9],[3,1.2]),s("#fff2e2",4,[7.2,.4,8.3],[7,5]),s("#fff2e2",4,[-7.2,.4,8.3],[7,5])):e==="silver"?(s("#fff4e6",5,[0,9,3],[9,4]),s("#ffd3a0",4,[-9,2.5,5],[2.4,8]),s("#9fdcff",3.6,[9,1.5,4],[2.4,8]),s("#3a66ff",2.6,[0,-7,5],[14,3]),s("#8fc4e6",2.2,[0,2,-10],[18,7]),s("#ffffff",3,[1.5,1,11],[5,2.2]),s("#cfe6ff",3,[-5,-2,9],[3,1.2]),s("#eef4ff",3.4,[7.2,.4,8.3],[7,5]),s("#eef4ff",3.4,[-7.2,.4,8.3],[7,5]),s("#eaf1ff",.62,[-11,0,2.9],[10,8]),s("#eaf1ff",.62,[11,0,2.9],[10,8])):(s("#fff4e6",6,[0,9,3],[9,4]),s("#ffd3a0",8,[-9,2.5,5],[2.4,8]),s("#9fdcff",3.6,[9,1.5,4],[2.4,8]),s("#3a66ff",4,[0,-7,5],[14,3]),s("#8fc4e6",2.2,[0,2,-10],[18,7]),s("#ffffff",5.5,[1.5,1,11],[5,2.2]),s("#cfe6ff",3,[-5,-2,9],[3,1.2]));const o=new nh(n),r=o.fromScene(t,.03).texture;return o.dispose(),r}function yT(n,e,t){const i=new Qr;i.background=new Ce(e);const s=new _n({vertexColors:!0,side:_s});for(const a of t){if(a&&a.wall){const{color:w,d:R=11,w:A=34,h:N=26,roll:M=0,stops:b}=a.wall,v=new Ce(w),E=[],Z=[],U=[];b.forEach(([se,B],X)=>{if(E.push(-A/2,se*N/2,0,A/2,se*N/2,0),Z.push(v.r*B,v.g*B,v.b*B,v.r*B,v.g*B,v.b*B),X){const Q=2*(X-1);U.push(Q,Q+1,Q+3,Q,Q+3,Q+2)}});const J=new yi;J.setAttribute("position",new En(E,3)),J.setAttribute("color",new En(Z,3)),J.setIndex(U);const ne=new wt(J,s);ne.position.set(0,0,R),ne.rotation.z=M,i.add(ne);continue}const[l,c,h,f,u]=a,p=new wn(f[0],f[1],1,8),g=p.attributes.position.count,y=new Float32Array(g*3),d=new Ce(l);for(let w=0;w<g;w++){const R=p.attributes.uv.getY(w),A=u==null?c:u+(c-u)*R;y[3*w]=d.r*A,y[3*w+1]=d.g*A,y[3*w+2]=d.b*A}p.setAttribute("color",new xi(y,3));const m=new wt(p,s);m.position.set(...h),m.lookAt(0,0,0),i.add(m)}const o=new nh(n),r=o.fromScene(i,.03).texture;return o.dispose(),i.traverse(a=>{a.geometry&&a.geometry.dispose()}),s.dispose(),r}function Mg(n,e={}){const t=n==="warm",{top:i=1.25,far:s=.7,low:o=.05,edge:r=.1,roll:a=.6,shift:l=0,key:c=6,keyAz:h=-.55,keyEl:f=.73,side:u=1.2,under:p=t?.7:1.2,back:g=1.2}=e,y=(m,w,R=10)=>[R*Math.cos(w)*Math.sin(m),R*Math.sin(w),R*Math.cos(w)*Math.cos(m)],d=[{wall:{color:t?"#fff0dc":"#eef4ff",d:11,w:40,h:40,roll:a,stops:[[-1,o],[l-r,o],[l+r,i],[l+.5,(i+s)/2],[1,s]]}},[t?"#fff4e6":"#ffffff",c,y(h,f),[5.5,3.2]],[t?"#ffdcb0":"#cfe2ff",u,y(-1.9,.05),[8,6]],[t?"#ffe6c8":"#bcd8ff",u,y(1.9,.05),[8,6]],[t?"#ffb878":"#3a66ff",p,[0,-7,5],[14,3]],["#8fc4e6",g,[0,2,-10],[18,7]]];return{bg:t?657156:659480,boxes:d}}const Zr=.92,sh=.064,Vo=.118,_T=120,Yf=[8,4,4];function wu(n){return new Promise((e,t)=>{const i=new Image;i.crossOrigin="anonymous",i.onload=()=>e(i),i.onerror=()=>t(new Error("coin map missing: "+n+" (run: npm run coins)")),i.src=n})}function bu(n,e){return fetch(n).then(t=>{if(!t.ok)throw new Error("coin map missing: "+n+" (run: npm run coins)");return t.blob()}).then(t=>createImageBitmap(t,{imageOrientation:e?"flipY":"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}))}let Mu=null;function wT(){return Mu||(Mu=(async()=>{try{const n=document.createElement("canvas");n.width=1,n.height=2;const e=n.getContext("2d",ki);e.fillStyle="#ff0000",e.fillRect(0,0,1,1),e.fillStyle="#0000ff",e.fillRect(0,1,1,1);const t=await new Promise(a=>n.toBlob(a,"image/png")),i=await createImageBitmap(t,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),s=document.createElement("canvas");s.width=1,s.height=2;const o=s.getContext("2d",ki);o.drawImage(i,0,0);const r=o.getImageData(0,0,1,2).data;return i.width===1&&i.height===2&&r[2]>200&&r[0]<50&&r[4]>200&&r[6]<50}catch{return!1}})(),Mu)}async function bT(n,{base:e="./coins/",gentle:t=!1,pause:i=null,gate:s=null}={}){const o=`${e}${n}/`,r=await fetch(o+"meta.json");if(!r.ok)throw new Error("coin maps missing: "+o+" (run: npm run coins)");const a=await r.json(),l=a.files||{normal:"normal.png",orm:"orm.png",color:"color.png",height:"height.png"};let c=null;if(t&&typeof createImageBitmap=="function"&&await wT())try{c=await Promise.all([bu(o+l.normal,!0),bu(o+l.orm,!0),bu(o+l.color,!0),bu(o+l.height,!1)])}catch{c=null}const[h,f,u,p]=c||await Promise.all([wu(o+l.normal),wu(o+l.orm),wu(o+l.color),wu(o+l.height)]);s&&await s;const g=(R,A,N)=>{const M=new ds(R);return M.colorSpace=A?Jn:hr,c&&(M.flipY=!1),M.anisotropy=N,M.minFilter=Xr,M.needsUpdate=!0,M},y=p.width,d=document.createElement("canvas");d.width=d.height=y;const m=d.getContext("2d",ki);i&&await i(),m.drawImage(p,0,0);const w=new Float32Array(y*y);if(i)for(let A=0;A<y;A+=256){await i();const N=Math.min(256,y-A),M=m.getImageData(0,A,y,N).data,b=A*y;for(let v=0;v<y*N;v++)w[b+v]=(M[4*v]<<8|M[4*v+1])/65535*sh}else{const R=m.getImageData(0,0,y,y).data;for(let A=0;A<y*y;A++)w[A]=(R[4*A]<<8|R[4*A+1])/65535*sh}return Math.abs((a.face_radius??Zr)-Zr)>1e-6&&console.warn(`coin maps for ${n} were baked for a face radius of ${a.face_radius}; run: npm run coins -- ${n}`),{coin:n,meta:a,base:e,flipped:!!c,normal:g(h,!1,Yf[0]),orm:g(f,!1,Yf[1]),color:g(u,!0,Yf[2]),H:w,S:y}}function MT(n,e){return(t,i)=>{const s=(t/Zr*.5+.5)*e-.5,o=(.5-i/Zr*.5)*e-.5,r=Math.max(0,Math.min(e-2,Math.floor(s))),a=Math.max(0,Math.min(e-2,Math.floor(o))),l=Math.max(0,Math.min(1,s-r)),c=Math.max(0,Math.min(1,o-a)),h=a*e+r;return(n[h]*(1-l)+n[h+1]*l)*(1-c)+(n[h+e]*(1-l)+n[h+e+1]*l)*c}}function Sg(n,e=112,t=448){const i=MT(n.H,n.S),s=1+e*t,o=new Float32Array(s*3),r=new Float32Array(s*3),a=new Float32Array(s*2),l=(u,p,g,y)=>{o[3*u]=p,o[3*u+1]=g,o[3*u+2]=y,r[3*u+2]=1,a[2*u]=p/Zr*.5+.5,a[2*u+1]=g/Zr*.5+.5};l(0,0,0,i(0,0));for(let u=1;u<=e;u++){const p=Zr*u/e;for(let g=0;g<t;g++){const y=g/t*Math.PI*2,d=Math.cos(y)*p,m=Math.sin(y)*p;l(1+(u-1)*t+g,d,m,u===e?0:i(d,m))}}const c=new Uint32Array(t*3+(e-1)*t*6);let h=0;for(let u=0;u<t;u++)c[h++]=0,c[h++]=1+u,c[h++]=1+(u+1)%t;for(let u=1;u<e;u++){const p=1+(u-1)*t,g=p+t;for(let y=0;y<t;y++){const d=(y+1)%t,m=p+y,w=p+d,R=g+y,A=g+d;c[h++]=m,c[h++]=R,c[h++]=A,c[h++]=m,c[h++]=A,c[h++]=w}}const f=new yi;return f.setAttribute("position",new xi(o,3)),f.setAttribute("normal",new xi(r,3)),f.setAttribute("uv",new xi(a,2)),f.setIndex(new xi(c,1)),f.computeBoundingSphere(),f}function ST(n=Vo,e=256){const t=[[Zr,0],[.9225,.011],[.927,.021],[.934,.028],[.943,.0305],[.979,.0305],[.988,.028],[.995,.021],[.9995,.009],[1,-.004],[.99,-.008]],i=[...t.map(([s,o])=>new ht(s,-n-o)),...t.slice().reverse().map(([s,o])=>new ht(s,n+o))];return new up(i,e).rotateX(Math.PI/2)}function TT(n=Vo,e=150,t=6,i=.0062){const s=e*t,o=[-(n-.005),-(n-.014),n-.014,n-.005],r=[0,1,1,0],a=new Float32Array((s+1)*o.length*3),l=[];let c=0;for(let f=0;f<o.length;f++)for(let u=0;u<=s;u++){const p=u/s*Math.PI*2,g=.5-.5*Math.cos(u/t*Math.PI*2),y=1.0005-i*(1-g*r[f]);a[c++]=Math.cos(p)*y,a[c++]=Math.sin(p)*y,a[c++]=o[f]}for(let f=0;f<o.length-1;f++)for(let u=0;u<s;u++){const p=f*(s+1)+u,g=p+1,y=p+s+1,d=y+1;l.push(p,g,y,g,d,y)}const h=new yi;return h.setAttribute("position",new xi(a,3)),h.setIndex(l),h.computeVertexNormals(),h}function ET(n,e,t={}){const i=Vo,s=new Cs,o=new Ce().setRGB(...(n.meta.rim||n.meta.color_hi||[255,208,112]).map(M=>M/255),Jn),r=new jr({color:16777215,map:n.color,normalMap:n.normal,normalScale:new ht(1,1),aoMap:n.orm,aoMapIntensity:1,roughnessMap:n.orm,roughness:1,metalnessMap:n.orm,metalness:1,envMap:e,envMapIntensity:t.envIntensity??1.2,emissive:new Ce(16777215),emissiveMap:n.color,emissiveIntensity:t.floor??.1}),a=new jr({color:t.rim?new Ce(t.rim):o,metalness:1,roughness:n.meta.rim_rough??.16,envMap:e,envMapIntensity:t.envIntensity??1.2}),l=a.clone();l.roughness=Math.max(.24,a.roughness);const c={},h=M=>{var b;return c[b=M?"fine":"coarse"]||(c[b]=M?Sg(n,t.rings??112,t.segs??448):Sg(n,56,224))},f=new wt(h(!1),r);f.position.z=i,s.add(f);const u=new wt(f.geometry,r);u.position.z=-i,u.rotation.y=Math.PI,s.add(u),s.add(new wt(ST(i),a)),s.add(new wt(TT(i),l));const p=M=>{const b=h(!!M);f.geometry!==b&&(f.geometry=b,u.geometry=b)},g=new gn,y=new I,d=(M,b)=>{s.updateWorldMatrix(!0,!1),y.copy(M.position).applyMatrix4(g.copy(s.matrixWorld).invert()),f.visible=y.z>i-.08,u.visible=y.z<-.03799999999999999,p(b>=_T)},m=t.envIntensity??1.2,w=[r,a,l],R={value:0},A={value:new ht(-.64,.77)};for(const M of w)M.onBeforeCompile=b=>{b.uniforms.uFall=R,b.uniforms.uFallDir=A,b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vFallP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFallP = ((modelMatrix * vec4(position, 1.0)).xy - modelMatrix[3].xy) / length(modelMatrix[0].xyz);`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
uniform float uFall; uniform vec2 uFallDir; varying vec2 vFallP;`).replace("#include <opaque_fragment>",`outgoingLight *= 1.0 + uFall * clamp(dot(vFallP, uFallDir), -1.0, 1.0);
#include <opaque_fragment>`)};const N=(M,b=1,v=0,E=0)=>{R.value=E;for(const Z of w)Z.envMap!==M&&(Z.envMap=M),Z.envMapIntensity=m*b,Z.envMapRotation.y=v};return s.userData={faceMat:r,rimMat:a,emblem:null,solid:!0,setDetail:p,setLight:N,fit:d},s}const ox=n=>n.wrong?"WALLET ON ANOTHER NETWORK":n.practice===!1?"BASE SEPOLIA TEST NETWORK":"PRACTICE MODE",Uu=n=>n?"Your practice swaps, newest first":"Everyone's swaps, newest first",ga=xe?[0,js+1.6,.5]:[0,3.55,.35],r0=us.H/2,rx=2*us.R*us.A,fi=xe?{w:rx-.56,rowH:1.22,y0:r0-2.66,n:7,headY:r0-1.22,headH:1.36,slide:.55,rim:.13}:{w:7.64,rowH:.41,y0:.62,n:6,headY:1.26,headH:.8,slide:.55,rim:.075},Tg=n=>fi.y0-fi.rowH*n,Kl={w:3.56,h:3,y:xe?js+.75:.17,z:.8,s:xe?Qe((rx-.7)/3.56,1.3,2):1},jl={w:1.56,h:.92,d:.96,t:.052,from:.135,coin:.205},wi={w:.96,h:.92,d:.96,first:1.88,a:8.6,b:4.2,tilt:.223,n:11},da=xe?{w:1.4,h:.484,dy:-1.22,dz:.6,of:2.75,s:1.85}:{w:1.4,h:.484,dy:-.8,dz:.6,of:2.75,s:1},Su=64,AT=`
varying vec3 vL; varying vec3 vN; varying vec3 vW;
void main(){ vL = position; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,CT=`
precision highp float;
uniform vec3 uHalf; uniform vec3 uTint; uniform vec3 uEdge; uniform float uBody; uniform float uAlpha; uniform float uBand; uniform float uFloor; uniform float uGather; uniform float uLamp; uniform float uGain; uniform float uK;
varying vec3 vL; varying vec3 vN; varying vec3 vW;
void main(){
  vec3 V = normalize(cameraPosition - vW); vec3 n = normalize(vN);
  if (!gl_FrontFacing) n = -n;
  float ndv = abs(dot(n, V));
  float fres = pow(max(1.0 - ndv, 0.0), 2.2);
  vec3 dd = uHalf - abs(vL);
  float med = max(min(dd.x, dd.y), min(max(dd.x, dd.y), dd.z));     // how far it is to the nearest edge of this face
  float edge = 1.0 - smoothstep(0.0, uBand, med);
  float line = 1.0 - smoothstep(0.003, 0.021, med); line *= line;
  float lamp = pow(max(dot(n, normalize(vec3(-0.35, 0.80, 0.50))), 0.0), 2.0);
  float low = smoothstep(0.35, -1.0, vL.y / uHalf.y);
  vec3 col = uTint * (uBody + uGather * edge * edge + 0.26 * fres + 0.20 * uLamp * lamp + uFloor * low) + uEdge * line;
  float a = clamp(uAlpha + 0.42 * edge * edge + 0.35 * fres + 0.9 * line + 0.5 * uFloor * low, 0.0, 0.97);
  gl_FragColor = vec4(col, a) * (uK * uGain);                        // (light is added in full; a says how much of what is behind is hidden)
}`;function RT(n){const{scene:e,hits:t,api:i,Patch:s,Frost:o,rr:r,fitText:a,FONT:l,mkGlow:c,envSilver:h,cubeGeo:f,cubeMats:u,coinOf:p,onDisplay:g}=n,y=new I,d=new I,m=new I,w=new ks,R=new bs,A=new I,N=new gn,M=new I(1,0,0),b=new I(0,1,0),v=new I(...ga),E="rgba(214,226,244,0.92)",Z="rgba(250,252,255,1)",U="rgba(160,182,214,0.82)",J="rgba(196,212,236,0.94)",ne="#93c2ff",se="#d8e9ff",B=(k,T,F,z,q)=>{const ie=i.pics[T];ie?(k.imageSmoothingEnabled=!0,k.imageSmoothingQuality="high",k.drawImage(ie,F-q*1.04,z-q*1.04,q*2.08,q*2.08)):(k.beginPath(),k.arc(F,z,q*.96,0,6.2832),k.fillStyle=Pn[T].ink,k.fill())},X=(k,T,F,z,q)=>{k.strokeStyle=q,k.lineWidth=z*.42,k.lineCap="round",k.lineJoin="round",k.beginPath(),k.moveTo(T-z*.5,F-z),k.lineTo(T+z*.5,F),k.lineTo(T-z*.5,F+z),k.stroke()},Q=(k,T,F,z,q,ie,oe,Ee,Ae,rt)=>{k.font=`${oe} ${ie}px ${l}`;const ze=k.measureText(`${z} for ${q}`).width;return ze>Ee&&(ie*=Ee/ze,k.font=`${oe} ${ie}px ${l}`),k.fillStyle=Ae,k.fillText(z,T,F),T+=k.measureText(z+" ").width,k.fillStyle=rt,k.fillText("for",T,F),T+=k.measureText("for ").width,k.fillStyle=Ae,k.fillText(q,T,F),T+k.measureText(q).width},Me=(k,T,F,z,q)=>{k.strokeStyle=q,k.lineWidth=z*.34,k.lineCap="round",k.lineJoin="round",k.beginPath(),k.moveTo(T-z,F+z),k.lineTo(T+z,F-z),k.moveTo(T-z*.35,F-z),k.lineTo(T+z,F-z),k.lineTo(T+z,F+z*.35),k.stroke()},he=new s({x:0,y:fi.headY,w:fi.w,h:fi.headH,ppu:300,order:12,boost:1.05});he.mesh.visible=!1,e.add(he.mesh);const _e=k=>he.draw((T,F,z,q)=>{if(xe){const Ae=.3*q;T.textBaseline="middle",T.textAlign="left",T.shadowColor="rgba(0,0,0,0.45)",T.shadowBlur=.03*q,T.font=`400 ${.5*q}px ${l}`,T.fillStyle="rgba(246,250,255,0.98)",T.fillText("Activity",Ae,z*.36),a(T,Uu(k),400,.245*q,F-2*Ae),T.fillStyle="rgba(150,192,244,0.94)",T.fillText(Uu(k),Ae,z*.78),T.shadowBlur=0;return}const ie=Ae=>(Ae+fi.w/2)*q,oe=Ae=>(fi.headY+fi.headH/2-Ae)*q;T.textBaseline="middle",T.textAlign="left",T.shadowColor="rgba(0,0,0,0.45)",T.shadowBlur=.03*q,T.font=`400 ${.3*q}px ${l}`,T.fillStyle="rgba(246,250,255,0.98)",T.fillText("Activity",ie(-3.6),oe(1.45));const Ee=T.measureText("Activity").width;T.font=`400 ${.185*q}px ${l}`,T.fillStyle="rgba(150,192,244,0.94)",T.fillText(Uu(k),ie(-3.6)+Ee+.17*q,oe(1.428)),T.font=`400 ${.15*q}px ${l}`,T.fillStyle="rgba(168,196,234,0.88)",T.fillText("Time",ie(-3.6),oe(1.03)),T.fillText("Swap",ie(-.72),oe(1.03)),T.textAlign="right",T.fillText("Block",ie(3.6),oe(1.03)),T.shadowBlur=0},k?"practice":"network"),$e=(()=>{const T=Math.round(fi.w*300),F=Math.round(fi.rowH*300),z=document.createElement("canvas");z.width=T,z.height=F;const q=z.getContext("2d",ki),ie=.018*300;r(q,ie,ie,T-2*ie,F-2*ie,fi.rim*300);const oe=q.createLinearGradient(0,0,0,F);oe.addColorStop(0,"rgba(120,172,240,0.26)"),oe.addColorStop(1,"rgba(90,140,220,0.12)"),q.fillStyle=oe,q.fill(),q.shadowColor="rgba(140,200,255,0.95)",q.shadowBlur=.035*300,q.strokeStyle="rgba(224,240,255,1)",q.lineWidth=.011*300,q.stroke(),q.shadowBlur=0,q.stroke();const Ee=new uo(z);return Ee.colorSpace=Jn,Ee.anisotropy=8,Ee})(),je=[];for(let k=0;k<fi.n;k++){const T=new s({x:0,y:Tg(k),w:fi.w,h:fi.rowH,ppu:300,order:12,boost:1.05});T.mesh.visible=!1,e.add(T.mesh);const F=new wt(T.mesh.geometry,new _n({map:$e,color:0,transparent:!0,blending:Wn,depthWrite:!1}));F.renderOrder=11,F.visible=!1,e.add(F),t["row:"+k]=F,je.push({p:T,rim:F})}const Se=(k,T,F)=>k.p.draw((z,q,ie,oe)=>{const Ee=F?Z:E,Ae=F?J:U;if(xe){const Pt=.3*oe,vt=q-.3*oe,Ut=ie*.49,De=ie*.325,xn=ie*.685,pt=.215*oe;z.textBaseline="middle",B(z,T.pay,Pt+pt,Ut,pt),X(z,Pt+2*pt+.15*oe,Ut,.056*oe,Ae),B(z,T.recv,Pt+3*pt+.3*oe,Ut,pt);const In=Pt+4*pt+.52*oe;let Ht=vt;if(T.you){const Kt=.66*oe,Nn=.33*oe,et=vt-Kt,en=De-Nn/2;r(z,et,en,Kt,Nn,.095*oe),z.fillStyle=F?"rgba(206,226,255,0.24)":"rgba(190,214,250,0.15)",z.fill(),z.strokeStyle=F?"rgba(220,236,255,0.75)":"rgba(196,218,248,0.45)",z.lineWidth=Math.max(1,.008*oe),z.stroke(),z.textAlign="center",z.font=`500 ${.195*oe}px ${l}`,z.fillStyle=Z,z.fillText("You",et+Kt/2,De+.005*oe),Ht=et-.14*oe}z.textAlign="left",z.shadowColor="rgba(0,0,0,0.5)",z.shadowBlur=.025*oe,Q(z,In,De,T.payText,T.recvText,.31*oe,400,Ht-In,Ee,Ae);const Bn="Block "+T.blockText;let un=.25*oe;z.font=`400 ${un}px ${l}`;const xt=z.measureText(T.time).width+z.measureText(Bn).width+.22*oe;xt>vt-In&&(un*=(vt-In)/xt,z.font=`400 ${un}px ${l}`),z.fillStyle=Ae,z.fillText(T.time,In,xn),z.textAlign="right",z.fillText(Bn,vt,xn),z.shadowBlur=0,z.fillStyle="rgba(200,220,245,0.17)",z.fillRect(Pt*.6,ie-Math.max(1,Math.round(.005*oe)),q-1.2*Pt,Math.max(1,Math.round(.005*oe)));return}const rt=Pt=>(Pt+fi.w/2)*oe,ze=ie*.49;z.textBaseline="middle",z.textAlign="left",z.shadowColor="rgba(0,0,0,0.5)",z.shadowBlur=.025*oe,z.font=`400 ${.18*oe}px ${l}`,z.fillStyle=Ee,z.fillText(T.time,rt(-3.6),ze),z.textAlign="right",z.font=`400 ${.185*oe}px ${l}`,z.fillText(T.blockText,rt(3.6),ze);const lt=z.measureText(T.blockText).width;let Nt=rt(3.6)-lt-.22*oe;if(T.you){const Pt=.5*oe,vt=.245*oe,Ut=Nt-Pt,De=ze-vt/2;z.shadowBlur=0,r(z,Ut,De,Pt,vt,.07*oe),z.fillStyle=F?"rgba(206,226,255,0.24)":"rgba(190,214,250,0.15)",z.fill(),z.strokeStyle=F?"rgba(220,236,255,0.75)":"rgba(196,218,248,0.45)",z.lineWidth=Math.max(1,.006*oe),z.stroke(),z.textAlign="center",z.font=`500 ${.142*oe}px ${l}`,z.fillStyle=Z,z.fillText("You",Ut+Pt/2,ze+.004*oe),Nt=Ut-.16*oe}z.shadowBlur=0,B(z,T.pay,rt(-1.88),ze,.15*oe),X(z,rt(-1.56),ze,.048*oe,Ae),B(z,T.recv,rt(-1.24),ze,.15*oe),z.textAlign="left",z.shadowBlur=.025*oe,Q(z,rt(-.72),ze,T.payText,T.recvText,.185*oe,400,Nt-rt(-.72),Ee,Ae),z.shadowBlur=0,z.fillStyle="rgba(200,220,245,0.17)",z.fillRect(rt(-3.72),ie-Math.max(1,Math.round(.004*oe)),7.44*oe,Math.max(1,Math.round(.004*oe)))},`${T.time}|${T.pay}|${T.recv}|${T.payText}|${T.recvText}|${T.blockText}|${T.you?1:0}|${F?1:0}|${i.picsN}`),ft=new s(xe?{x:0,y:fi.y0-.35,w:fi.w,h:1,ppu:300,order:12}:{x:0,y:-.2,w:6,h:.4,ppu:300,order:12});ft.mesh.visible=!1,e.add(ft.mesh),ft.draw((k,T,F,z)=>{k.textAlign="center",k.textBaseline="middle",k.shadowColor="rgba(0,0,0,0.5)",k.shadowBlur=.03*z,k.fillStyle=E,xe?(k.font=`400 ${.275*z}px ${l}`,k.fillText("No swaps yet.",T/2,F*.3),k.fillText("Press Swap to make the first one.",T/2,F*.72)):(k.font=`400 ${.19*z}px ${l}`,k.fillText("No swaps yet. Press Swap to make the first one.",T/2,F/2)),k.shadowBlur=0},"empty");const nt=(()=>{const k=document.createElement("canvas");k.width=4,k.height=32;const T=k.getContext("2d",ki),F=T.createLinearGradient(0,0,0,32);F.addColorStop(0,"rgba(255,255,255,0)"),F.addColorStop(.5,"rgba(255,255,255,1)"),F.addColorStop(1,"rgba(255,255,255,0)"),T.fillStyle=F,T.fillRect(0,0,4,32);const z=new uo(k);return z.colorSpace=Jn,z})(),Y=new wt(new wn(1,1),new _n({map:nt,color:0,transparent:!0,blending:Wn,depthWrite:!1,depthTest:!1}));Y.matrixAutoUpdate=!1,Y.frustumCulled=!1,Y.renderOrder=13,Y.visible=!1,e.add(Y);const me=k=>{const T=c(new Ce(0,0,0),1,1,k);return T.material.depthTest=!1,T.visible=!1,e.add(T),T},ye=me(13),ve=me(13),He=new I,ot=new I,$t=new I,mt=new I,Ot=new I,At=new Ce(.8,.9,1),yt=new Ce(1,.72,.3),Mt=new o(Kl.w,Kl.h,{ppu:400,order:30,radius:.13,milk:[.036,.05,.08],milkK:.85,ink:1.3,edge:[.55,.66,.8]});e.add(Mt.mesh),t.detailCard=Mt.mesh;const O=Mt.area("detail:block"),Jt=Mt.area("detail:explorer"),zt=Mt.area("detailClose"),dt=(k,T,F,z,q,ie,oe)=>{k.position.set((T+z/2-ie.cw/2)/oe,(ie.ch/2-(F+q/2))/oe,.01),k.scale.set(z/oe,q/oe,1)},Re=k=>Mt.draw((T,F,z,q)=>{const ie=k.row,oe=.3*q,Ee=k.hover;T.textBaseline="middle",T.textAlign="left",T.lineCap="round",T.lineJoin="round";const Ae=.185*q,rt=.47*q;B(T,ie.pay,oe+Ae,rt,Ae),X(T,oe+2*Ae+.135*q,rt,.058*q,"rgba(190,206,230,0.9)"),B(T,ie.recv,oe+3*Ae+.27*q,rt,Ae);const ze=F-.33*q,lt=.33*q,Nt=.062*q,Pt=Ee==="detailClose";Pt&&(T.beginPath(),T.arc(ze,lt,.15*q,0,6.2832),T.fillStyle="rgba(200,220,255,0.15)",T.fill()),T.strokeStyle=Pt?"#ffffff":"rgba(206,218,236,0.85)",T.lineWidth=.019*q,T.beginPath(),T.moveTo(ze-Nt,lt-Nt),T.lineTo(ze+Nt,lt+Nt),T.moveTo(ze+Nt,lt-Nt),T.lineTo(ze-Nt,lt+Nt),T.stroke(),dt(zt,ze-.17*q,lt-.17*q,.34*q,.34*q,Mt,q),T.shadowColor="rgba(4,10,20,0.45)",T.shadowBlur=.02*q,Q(T,oe,.895*q,ie.payFull,ie.recvFull,.235*q,500,F-2*oe,"rgba(250,252,255,1)","rgba(176,194,222,0.92)"),T.shadowBlur=0,T.fillStyle="rgba(200,220,245,0.16)",T.fillRect(oe,1.115*q,F-2*oe,Math.max(1,Math.round(.004*q))),[["Price",ie.rate],["Fee",ie.fee],["Block",ie.blockText],["Time",ie.when],["Wallet",ie.wallet]].forEach(([Bn,un],xt)=>{const Kt=(1.315+.208*xt)*q;T.font=`400 ${.15*q}px ${l}`,T.fillStyle="rgba(160,182,214,0.90)",T.fillText(Bn,oe,Kt);let Nn=.155*q;T.font=`400 ${Nn}px ${l}`;const et=F-2*oe-.8*q,en=T.measureText(un).width;en>et&&(Nn*=et/en,T.font=`400 ${Nn}px ${l}`),T.fillStyle="rgba(240,246,255,0.98)",T.fillText(un,oe+.8*q,Kt)});const Ut=1.38*q,De=.4*q,xn=oe,pt=z-.27*q-De,In=Ee==="detail:block",Ht=T.createLinearGradient(0,pt,0,pt+De);if(Ht.addColorStop(0,In?"rgba(255,255,255,1)":"rgba(244,248,255,0.97)"),Ht.addColorStop(1,In?"rgba(232,240,255,1)":"rgba(208,220,240,0.95)"),T.shadowColor="rgba(2,8,18,0.55)",T.shadowBlur=.06*q,T.shadowOffsetY=.02*q,r(T,xn,pt,Ut,De,.075*q),T.fillStyle=Ht,T.fill(),T.shadowBlur=0,T.shadowOffsetY=0,T.strokeStyle="rgba(255,255,255,0.9)",T.lineWidth=.008*q,r(T,xn+.006*q,pt+.006*q,Ut-.012*q,De-.012*q,.07*q),T.stroke(),T.textAlign="center",T.font=`700 ${.165*q}px ${l}`,T.fillStyle="#0a142b",T.strokeStyle="#0a142b",T.lineWidth=.011*q,T.strokeText("See its block",xn+Ut/2,pt+De/2+.006*q),T.fillText("See its block",xn+Ut/2,pt+De/2+.006*q),dt(O,xn,pt,Ut,De,Mt,q),ie.link){const Bn=Ee==="detail:explorer",un=Bn?se:ne,xt="View on explorer",Kt=.04*q;T.textAlign="right",T.font=`500 ${.155*q}px ${l}`;const Nn=T.measureText(xt).width,et=F-oe-Kt*2-.07*q,en=pt+De/2;T.fillStyle=un,T.fillText(xt,et,en+.004*q),Me(T,F-oe-Kt,en,Kt,un),Bn&&T.fillRect(et-Nn,en+.095*q,Nn,Math.max(2,.008*q)),dt(Jt,et-Nn-.08*q,pt,Nn+Kt*2+.23*q,De,Mt,q)}},`${k.row.payFull}|${k.row.recvFull}|${k.row.blockText}|${k.row.when}|${k.row.wallet}|${k.row.link?1:0}|${k.hover||""}|${i.picsN}`),D=new Cs;D.visible=!1,e.add(D);const _={value:1},W=(k,T,F,z={})=>new bn({uniforms:{uHalf:{value:k},uTint:{value:new Ce(...T)},uEdge:{value:new Ce(...F)},uBody:{value:z.body??.16},uAlpha:{value:z.alpha??.2},uBand:{value:z.band??.12},uFloor:{value:z.floor??0},uGather:{value:z.gather??.55},uLamp:{value:z.lamp??1},uGain:{value:z.gain??1},uK:_},vertexShader:AT,fragmentShader:CT,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:z.side??Ko}),ce=[1,.4,.06],de=[.72,.26,.045],ae=(k,T,F,z,q,ie,oe,Ee)=>{const Ae=new wt(new ls(k,T,F),W(new I(k/2,T/2,F/2),ce,de,{band:.13,...Ee}));return Ae.position.set(z,q,ie),Ae.renderOrder=20,oe.add(Ae),Ae},{w:Ye,h:Fe,d:fe,t:Oe}=jl,pe={body:.1,alpha:.4,gather:.5};ae(Ye,Oe,fe,0,-Fe/2+Oe/2,0,D,{body:.16,alpha:.5,gather:.5}),ae(Ye,Fe,Oe,0,0,-fe/2+Oe/2,D,{body:.075,alpha:.66,gather:.42}),ae(Oe,Fe,fe,-Ye/2+Oe/2,0,0,D,pe),ae(Oe,Fe,fe,Ye/2-Oe/2,0,0,D,pe),ae(Ye,Fe,Oe,0,0,fe/2-Oe/2,D,{body:.012,alpha:.04,gather:.42,lamp:.25});const be=new Cs;be.position.set(0,Fe/2+Oe/2,-fe/2),D.add(be),ae(Ye+.02,Oe,fe+.02,0,0,fe/2,be,{body:.12,alpha:.62,gather:.55});const Xe=c(new Ce(0,0,0),2.3,1.5,21);Xe.position.set(0,-.02,-fe/2+.1),D.add(Xe);const Ze=c(new Ce(0,0,0),3.4,1,19);Ze.position.set(0,-Fe/2-.05,.1),D.add(Ze);const qe=()=>{const k=new Hn(f,u[Object.keys(u)[0]],Su);return k.frustumCulled=!1,k.count=0,D.add(k),k},kt=qe(),H=qe(),Te=Co(9051),Ne=Array.from({length:Su},(k,T)=>({o:(T+Te()*.6)/Su,jy:Te()-.5,jz:Te()-.5,r:Te()*6.28,s:.75+Te()*.5,w:.6+Te()*.8})),Ke={pay:new I(-.41,.03,.03),recv:new I(.41,-.07,.07)},Le=[.5,.74,1],ue=[.95,1.12,1.3],Be=(()=>{const T=[0];for(let F=1;F<=720;F++){const z=Math.PI*(F-1)/720,q=Math.PI*F/720;T.push(T[F-1]+Math.hypot(wi.a*(Math.sin(q)-Math.sin(z)),wi.b*(Math.cos(q)-Math.cos(z))))}return{N:720,S:T}})(),Ct=(2*Be.S[Be.N]-2*wi.first)/(2*wi.n-1),Yt=k=>{if(k===0)return 0;const T=wi.first+Ct*(Math.abs(k)-1);let F=1;for(;F<Be.N&&Be.S[F]<T;)F++;return Math.sign(k)*Math.PI*(F-1+(T-Be.S[F-1])/(Be.S[F]-Be.S[F-1]))/Be.N},Ge=k=>wi.b*(1-Math.cos(Yt(k))),rn=k=>{const T=Yt(k);return Math.atan2(wi.b*Math.sin(T),wi.a*Math.cos(T))},Mn=(k,T)=>{const F=Yt(k),z=Ge(k);return T.set(wi.a*Math.sin(F),z*Math.sin(wi.tilt),-z*Math.cos(wi.tilt))},vn=(k,T)=>{const F=rn(k);return T.set(Math.cos(F),0,-Math.sin(F))},$n=k=>Ie(1,.5,le(1.5,8,Ge(k))),es=new ls(wi.w,wi.h,wi.d),Sn=new jr({color:12831962,metalness:1,roughness:.3,envMap:h,envMapIntensity:1.1}),ci=new jr({color:7173507,metalness:.74,roughness:.42,envMap:h,envMapIntensity:.78});for(const k of[Sn,ci])k.transparent=!0;const Qt={nx:3,ny:8,nz:3,w:.226,h:.061,pitch:.074,gap:.252},Ui=new Hn(f,ci,wi.n*2*Qt.nx*Qt.ny*Qt.nz);Ui.frustumCulled=!1,Ui.renderOrder=18,D.add(Ui);const ts=[],ms=[],ni=new Ce;{let k=0;for(let T=-11;T<=wi.n;T++){if(T===0)continue;const F=$n(T),z=new Cs;Mn(T,z.position),z.rotation.y=rn(T),D.add(z);const q=new wt(es,W(new I(wi.w/2,wi.h/2,wi.d/2),Le,ue,{body:.022,alpha:.05,band:.1,floor:.2,gather:.2,gain:F,side:_s}));q.renderOrder=20,z.add(q),ms.push({u:q.material.uniforms.uGain,gain:F});const ie=c(new Ce(0,0,0),2,.7,19);ie.position.set(0,-.92/2-.04,.1),ie.userData.gain=F,z.add(ie),ts.push(ie),z.updateMatrix();for(let oe=0;oe<Qt.nx;oe++)for(let Ee=0;Ee<Qt.ny;Ee++)for(let Ae=0;Ae<Qt.nz;Ae++)y.set((oe-(Qt.nx-1)/2)*Qt.gap,-.92/2+.065+Qt.h/2+Ee*Qt.pitch,(Ae-(Qt.nz-1)/2)*Qt.gap),y.x+=(Te()-.5)*.008,y.z+=(Te()-.5)*.008,R.set(0,(Te()-.5)*.03,0),w.setFromEuler(R),A.set(Qt.w,Qt.h,Qt.w),N.compose(y,w,A).premultiply(z.matrix),Ui.setMatrixAt(k,N),Ui.setColorAt(k++,ni.setScalar(F))}Ui.instanceMatrix.needsUpdate=!0,Ui.instanceColor.needsUpdate=!0}const Os=wi.n*2,ii=3,ns=new Kr(.105,.027,12,36),Si=new Hn(ns,Sn,Os*ii);Si.frustumCulled=!1,Si.renderOrder=18,D.add(Si);const ko=new Ra(.092,.092,.06,28).rotateZ(Math.PI/2),_i=new Hn(ko,Sn,Os*2);_i.frustumCulled=!1,_i.renderOrder=18,D.add(_i);{let k=0,T=0;const F=new I,z=new I,q=new I,ie=new I,oe=new I,Ee=Ae=>Ae===0?Ye/2:wi.w/2;for(let Ae=-11;Ae<wi.n;Ae++){Mn(Ae,F).addScaledVector(vn(Ae,y),Ee(Ae)),Mn(Ae+1,z).addScaledVector(vn(Ae+1,y),-Ee(Ae+1)),q.copy(z).sub(F);const rt=q.length();q.normalize(),ie.copy(b).addScaledVector(q,-q.y).normalize(),oe.copy(q).cross(ie).normalize();const ze=1.5,lt=(.105+.027)*ze*2,Nt=lt-.027*4.4,Pt=lt+Nt*(ii-1),vt=(rt+.05)/Pt;for(let Ut=0;Ut<ii;Ut++){y.copy(F).addScaledVector(q,-.025+vt*(lt/2+Nt*Ut)),y.y-=.012*Math.sin(Math.PI*(Ut+.5)/ii);const De=Ut%2===0;d.copy(q).multiplyScalar(ze*vt),m.copy(De?ie:oe).multiplyScalar(vt),A.copy(De?oe:ie).multiplyScalar(De?vt:-vt),N.makeBasis(d,m,A).setPosition(y),Si.setMatrixAt(k,N),Si.setColorAt(k++,ni.setScalar(Math.min($n(Ae),$n(Ae+1))))}for(const[Ut,De]of[[F,vn(Ae,d).clone()],[z,vn(Ae+1,d).clone().negate()]])w.setFromUnitVectors(M,De),y.copy(Ut).addScaledVector(De,.012),A.set(1,1,1),N.compose(y,w,A),_i.setMatrixAt(T,N),_i.setColorAt(T++,ni.setScalar(Math.min($n(Ae),$n(Ae+1))))}Si.instanceMatrix.needsUpdate=!0,_i.instanceMatrix.needsUpdate=!0,Si.instanceColor.needsUpdate=!0,_i.instanceColor.needsUpdate=!0}const ai=new o(da.w,da.h,{ppu:760,order:31,radius:.058,milk:[.085,.11,.15],milkK:.78,ink:1.3,edge:[.62,.74,.88]});e.add(ai.mesh);const Li=ai.area("blockExplorer"),yo=k=>ai.draw((T,F,z,q)=>{const ie=q*da.w/da.of,oe=k.row,Ee=.2*ie;T.textBaseline="middle",T.textAlign="left",T.shadowColor="rgba(4,10,20,0.45)",T.shadowBlur=.02*ie,Q(T,Ee,.275*ie,oe.payText,oe.recvText,.225*ie,500,F-2*Ee,"rgba(250,252,255,1)","rgba(190,206,230,0.95)"),T.font=`400 ${.158*ie}px ${l}`,T.fillStyle="rgba(176,194,222,0.92)",T.fillText("Block",Ee,.575*ie);const Ae=T.measureText("Block ").width;if(T.fillStyle=ne,T.fillText(oe.blockText,Ee+Ae,.575*ie),T.fillStyle="rgba(176,194,222,0.92)",T.fillText(oe.clock,Ee,.77*ie),oe.link){const rt=k.hover?se:ne,ze="View on explorer",lt=.038*ie,Nt=.77*ie;T.textAlign="right",T.font=`500 ${.15*ie}px ${l}`;const Pt=T.measureText(ze).width,vt=F-Ee-lt*2-.065*ie;T.fillStyle=rt,T.fillText(ze,vt,Nt+.004*ie),T.shadowBlur=0,Me(T,F-Ee-lt,Nt,lt,rt),k.hover&&T.fillRect(vt-Pt,Nt+.092*ie,Pt,Math.max(2,.008*ie)),dt(Li,vt-Pt-.08*ie,Nt-.18*ie,Pt+lt*2+.23*ie,.36*ie,ai,q)}T.shadowBlur=0},`${k.row.payText}|${k.row.recvText}|${k.row.blockText}|${k.row.clock}|${k.row.link?1:0}|${k.hover?1:0}`),Bs=new I,P=new Ce(1,.45,.1),j=new Ce(.5,.74,1);return{update(k,T,F){const z=T.activity||null,q=T.detail||null,ie=T.blockView||null,oe=1-.8*(T.cardBack||0),Ee=q?q.k:0,Ae=z?z.k:0,rt=Ae>.004,ze=Ae*oe*(1-.62*le(0,1,Ee));he.mesh.visible=rt,rt&&(_e(z.practice),he.mat.opacity=ze);const lt=rt&&z.fresh>=0&&z.fresh<fi.slide?1-eo(z.fresh/fi.slide):0,Nt=rt&&z.fresh>=0&&z.fresh<1.6?Math.exp(-z.fresh*2.6):0;for(let et=0;et<fi.n;et++){const en=je[et],$=rt?z.rows[et]:null;if(en.p.mesh.visible=!!$,en.rim.visible=!1,en.p.mesh.position.y=en.rim.position.y=fi.rowH*lt,!$)continue;const ke=et===z.mark;Se(en,$,ke),en.p.mat.opacity=ze*(et===0?1-lt:1)*(1-.12*et/fi.n);const We=((ke?.92:0)+(et===0?1.1*Nt:0))*ze;We>.004&&(en.rim.visible=!0,en.rim.material.color.setScalar(We))}ft.mesh.visible=rt&&!z.rows.length,ft.mesh.visible&&(ft.mat.opacity=ze);const Pt=rt&&z.lineTo&&z.mark>=0?Ae*oe*(1-le(0,.6,Ee))*le(.3,1,Ae):0;if(Y.visible=ye.visible=ve.visible=Pt>.004,Y.visible){ot.copy(z.lineTo);const et=Tg(z.mark)+fi.rowH/2-.018+fi.rowH*lt;y.copy(ot).project(F);const en=y.x;let $=-.6,ke=.6;for(let We=0;We<18;We++){const at=($+ke)/2;g(at,et,.03,y).project(F),y.x<en?$=at:ke=at}g(($+ke)/2,et,.03,He),y.copy(ot).sub(He),$t.copy(He).add(ot).multiplyScalar(.5),mt.copy(F.position).sub($t).cross(y).normalize(),Ot.copy(y).cross(mt).normalize(),N.makeBasis(y,mt.multiplyScalar(.024),Ot).setPosition($t),Y.matrix.copy(N),Y.matrixWorldNeedsUpdate=!0,Y.material.color.copy(At).multiplyScalar(.95*Pt),ye.position.copy(ot),ye.quaternion.copy(F.quaternion),ye.scale.setScalar(.95+.06*Math.sin(k*2.2)),ye.material.color.copy(yt).multiplyScalar(.62*Pt),ve.position.copy(He),ve.quaternion.copy(F.quaternion),ve.scale.setScalar(.16),ve.material.color.copy(At).multiplyScalar(1.2*Pt)}if(Mt.mesh.visible=Ee>.01,Mt.mesh.visible){Re(q);const et=1-(1-Ee)*(1-Ee);Mt.mesh.position.set(0,Kl.y-.09*(1-et),Kl.z),Mt.mesh.quaternion.copy(F.quaternion),Mt.mesh.scale.setScalar((.95+.05*et)*Kl.s),Mt.u.uAlpha.value=Math.min(1,Ee*1.2)*oe}const vt=ie?ie.k:0;if(D.visible=vt>.02,ai.mesh.visible=!1,!D.visible){kt.count=H.count=0;return}const Ut=ri(le(.06,.8,vt)),De=Math.exp(Ie(Math.log(jl.from),0,Ut));ie.from?Bs.fromArray(ie.from):Bs.set(0,xe?js+r0+.34:4,xe?.06:-2.9),D.position.lerpVectors(Bs,v,Ut),D.position.y+=.3*Math.sin(Math.PI*Ut)*(1-Ut),D.scale.setScalar(De),D.rotation.y=Ie(-.55,.13,Ut),D.rotation.x=Ie(.25,0,Ut),_.value=le(.02,.16,vt);const xn=ie.lid;be.rotation.x=-.86*xn,Xe.material.color.copy(P).multiplyScalar(.15*_.value*(.75+.25*xn)),Ze.material.color.copy(P).multiplyScalar(.3*_.value);const pt=le(.34,.8,vt);for(const et of ts)et.material.color.copy(j).multiplyScalar(.34*_.value*et.userData.gain*pt);for(const et of ms)et.u.value=et.gain*pt;Sn.opacity=ci.opacity=pt,Ui.visible=Si.visible=_i.visible=pt>.004,D.updateMatrixWorld(!0);const In=le(.5,.86,vt),Ht=ie.row;for(const et of["pay","recv"]){const en=p[Ht[et]];if(!en||!en.coin||In<.01)continue;const $=en.pose,ke=et==="pay"?1:-1;$.pos.copy(Ke[et]),$.pos.y+=Math.sin(k*.9+(ke>0?0:2.1))*.012,D.localToWorld($.pos);const We=Math.atan2(F.position.x-$.pos.x,F.position.z-$.pos.z);$.on=!0,$.free=!0,$.s=jl.coin*De*In,$.sway=0,$.spin=0,$.k=0,$.ph=0,$.turn=We+ke*.34+(1-In)*2.4*ke+Math.sin(k*.5+ke)*.06,$.pitch=-.14,$.envTurn=2*$.turn-We}const Bn=u[Ht.pay],un=u[Ht.recv];kt.material!==Bn&&(kt.material=Bn),H.material!==un&&(H.material=un);let xt=0,Kt=0;if(In>.01){const et=Ke.pay,en=Ke.recv,$=et.x+jl.coin*.8,ke=en.x-jl.coin*.8;for(let We=0;We<Su;We++){const at=Ne[We],ut=(at.o+k*.035)%1,Xt=Math.pow(Math.sin(Math.PI*ut),.5);y.set(Ie($,ke,ut),Ie(et.y,en.y,ut)+.135*Math.sin(Math.PI*2*ut)+at.jy*.125*Xt,Ie(et.z,en.z,ut)+.05*Math.sin(Math.PI*ut)+at.jz*.15*Xt),R.set(at.r+k*.5*at.w,at.r*2+k*.7*at.w,at.r*3),w.setFromEuler(R),A.setScalar(Math.max(1e-4,.046*at.s*(.45+.55*Xt)*In)),N.compose(y,w,A),ut<.5?kt.setMatrixAt(xt++,N):H.setMatrixAt(Kt++,N)}kt.instanceMatrix.needsUpdate=!0,H.instanceMatrix.needsUpdate=!0}kt.count=xt,H.count=Kt;const Nn=le(.74,1,vt);if(ai.mesh.visible=Nn>.01,ai.mesh.visible){yo(ie);const et=1-(1-Nn)*(1-Nn);ai.mesh.position.set(v.x,v.y+da.dy-.08*(1-et),v.z+da.dz),ai.mesh.quaternion.copy(F.quaternion),ai.mesh.rotateY(-.1),ai.mesh.rotateZ(-.028),ai.mesh.scale.setScalar((.95+.05*et)*da.s),ai.u.uAlpha.value=Math.min(1,Nn*1.2)}}}}const co=xe?{y:-.12,off:.9,s:.56}:{y:.12,off:1.02,s:.52},Dt=xe?{off:.5,r:.5,y0:0,y1:1.8,coinY:2.32,coinR:.36,past:1.25,full:120,layer:12,size:.197,rise:.178,label:[1.66,.72,400],glow:[2.5,.82]}:{span:.62,off:.5,r:.38,y0:-1.04,y1:.8,coinY:1.13,coinR:.27,labelY:-1.355,past:1.25,full:168,layer:12,size:.15,rise:.135,label:[1.1,.42,520],glow:[1.9,.62]},xa=xe?{step:(us.R*us.A-.8)*.6666666666666666/us.R,n:[3,4],y0:[.83,-3.87],title:us.H/2-1.02}:null,PT=(n,e)=>{if(!xe)return{a:e>1?Ie(-Dt.span,Dt.span,n/(e-1)):0,y0:Dt.y0,coinY:Dt.coinY,labelY:Dt.labelY,row:0,j:n-(e-1)/2};const t=n<xa.n[0]?0:1,i=(t?n-xa.n[0]:n)-(xa.n[t]-1)/2,s=xa.y0[t];return{a:i*xa.step,y0:s,coinY:s+Dt.coinY,labelY:t?s-.52:s+Dt.coinY+Dt.coinR+.45,row:t,j:i}},LT=`
varying vec3 vN; varying vec3 vW; varying vec2 vUv;
void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,DT=`
precision highp float;
uniform vec3 uCol; uniform vec3 uGlow; uniform float uK;
varying vec3 vN; varying vec3 vW; varying vec2 vUv;
void main(){
  vec3 V = normalize(cameraPosition - vW); vec3 n = normalize(vN);
  float ndv = min(abs(dot(n, V)), 1.0);
  // light gathers where the glass turns away from the viewer: a bright line at the very edge, a short soft fall inside it
  float rim = pow(max(1.0 - ndv, 0.0), 5.0) * 0.95 + pow(max(1.0 - ndv, 0.0), 1.6) * 0.050;
  // two tall windows of light on the near wall, as studio lamps leave on a glass: a broad one left, a thin one right
  float tall = smoothstep(0.03, 0.16, vUv.y) * smoothstep(0.985, 0.86, vUv.y);
  float near = gl_FrontFacing ? 1.0 : 0.0;
  float lampA = pow(max(dot(n, normalize(vec3(-0.66, 0.0, 0.75))), 0.0), 90.0);
  float lampB = pow(max(dot(n, normalize(vec3(0.80, 0.0, 0.60))), 0.0), 420.0);
  float ends = smoothstep(0.05, 0.0, vUv.y) + smoothstep(0.95, 1.0, vUv.y);
  vec3 col = uCol * (0.010 + rim + (0.20 * lampA + 0.16 * lampB) * tall * near + 0.10 * ends) + uGlow * (0.06 + 0.9 * rim);
  gl_FragColor = vec4(col * uK, 1.0);
}`;function kT(n){const{scene:e,Patch:t,Card:i,fitText:s,FONT:o,mkGlow:r,envSilver:a,cubeGeo:l,cubeMats:c,coins:h,coinOf:f,put:u,onDisplay:p}=n,g=Dn.length,y=(g-1)/2,d=new Cs;d.visible=!1,e.add(d);const m=new I;new I;const w=new ks,R=new bs,A=new I,N=new gn,M=new Ce(1,1,1),b=new Ce(.62,.8,1);new Ce;const v=new t(xe?{x:0,y:xa.title,w:4.2,h:.64,ppu:300,boost:1.08}:{x:0,y:1.68,w:3.4,h:.46,ppu:340,boost:1.08});v.mesh.visible=!1,e.add(v.mesh),v.draw((Se,ft,nt)=>{Se.textAlign="center",Se.textBaseline="middle",Se.font=`400 ${nt*.8}px ${o}`,Se.shadowColor="rgba(0,0,0,0.5)",Se.shadowBlur=nt*.1,Se.fillStyle="rgba(246,250,255,0.98)",Se.fillText("The pool",ft/2,nt*.52),Se.shadowBlur=0},"title");const E=Dt.y1-Dt.y0,Z=new Ra(Dt.r,Dt.r,E,56,1,!0).translate(0,E/2,0),U=Dt.r/.38,J=new Ra(Dt.r+.055,Dt.r+.055,.07,56),ne=new Kr(Dt.r+.02,.016,10,72).rotateX(Math.PI/2),se=new jr({color:12174550,metalness:1,roughness:.26,envMap:a,envMapIntensity:1.15}),B=Co(4107),X=[];for(let Se=0;Se*Dt.layer<Dt.full;Se++){const ft=[];for(let nt=0;nt<Dt.layer;nt++){const Y=nt<9,me=(Y?nt/9:(nt-9)/3)*Math.PI*2+Se*(Y?.37:1.1)+(B()-.5)*.22,ye=((Y?.232:.088)+(B()-.5)*.024)*U;ft.push({x:Math.cos(me)*ye,z:Math.sin(me)*ye,y:.085*U+Se*Dt.rise+(B()-.5)*.03,rx:B()*6.28,ry:B()*6.28,rz:B()*6.28,s:Dt.size*(.9+B()*.2),o:B()})}ft.sort((nt,Y)=>nt.o-Y.o),X.push(...ft)}const Q=14,Me=Dn.map((Se,ft)=>{const nt=PT(ft,g),Y=nt.a,me=new Cs;p(Y,nt.y0,Dt.off,me.position),me.rotation.y=-Y,d.add(me);const ye={uCol:{value:b.clone()},uGlow:{value:new Ce(0,0,0)},uK:{value:1}},ve=new wt(Z,new bn({uniforms:ye,vertexShader:LT,fragmentShader:DT,transparent:!0,depthWrite:!1,blending:Wn,side:_s}));ve.renderOrder=18,me.add(ve);const He=new wt(J,se);He.position.y=E+.035,me.add(He);const ot=new wt(J,se);ot.position.y=-.035,me.add(ot);const $t=new wt(ne,new _n({color:0,transparent:!0,blending:Wn,depthWrite:!1}));$t.position.y=.012,$t.renderOrder=18,me.add($t);const mt=new Hn(l,c[Se.key],Dt.full);mt.frustumCulled=!1,me.add(mt),X.forEach((dt,Re)=>{R.set(dt.rx,dt.ry,dt.rz),w.setFromEuler(R),m.set(dt.x,dt.y,dt.z),A.setScalar(dt.s),N.compose(m,w,A),mt.setMatrixAt(Re,N)}),mt.instanceMatrix.needsUpdate=!0,mt.count=0;const Ot=r(new Ce(0,0,0),Dt.glow[0],Dt.glow[1],13);p(Y,nt.y0-.1,Dt.off+.04,Ot.position),d.add(Ot);const At=new i(Dt.label[0],Dt.label[1],Dt.label[2],16);p(Y,nt.labelY,Dt.off+.02,At.mesh.position),e.add(At.mesh);const yt=new Hn(l,c[Se.key],Q);yt.frustumCulled=!1,yt.count=0,d.add(yt);const Mt=Array.from({length:Q},(dt,Re)=>({o:Re*.6180339887%1,r:B()*6.28,s:.75+B()*.5,j:B()-.5})),O=p(Y,nt.coinY,Dt.off,new I),Jt=xe?Math.atan2(-O.x,ar.z-O.z):Math.atan2(Fi.x-O.x,Fi.z-O.z),zt=Jt*Dt.past;return{def:Se,i:ft,a:Y,at:nt,g:me,u:ye,tube:ve,lip:$t,cubes:mt,glow:Ot,card:At,trav:yt,seeds:Mt,yaw:zt,camA:Jt,line:null,shown:-1}}),he=p(0,co.y,co.off,new I),_e=()=>new _n({color:0,transparent:!0,blending:Wn,depthWrite:!1}),$e=(Se,ft,nt)=>p(Se/us.R,ft,nt,new I);for(const Se of xe?Me:[]){const ft=Se.a*us.R,nt=Math.sign(Se.at.j)||1,Y=.93*co.s*1.06,me=co.y,ye=[],ve=He=>$e(Math.sin(He)*Y,me+Math.cos(He)*Y,co.off);if(Se.at.row===0){const He=Se.at.y0-.045;ye.push(ve(.62*Se.at.j),$e(ft*.62,Ie(me+Y,He,.52),Ie(co.off,Dt.off,.5)),$e(ft,He-.26,Dt.off),$e(ft,He,Dt.off))}else if(Math.abs(Se.at.j)<1){const He=ft-nt*Dt.r*.97,ot=Se.at.y0+Dt.y1-.3;ye.push(ve(Math.PI-.3*nt),$e(He*.8,Ie(me-Y,ot,.55),Ie(co.off,Dt.off,.6)),$e(He-nt*.02,ot+.22,Dt.off),$e(He,ot,Dt.off))}else{const He=ft-nt*Dt.r*.97,ot=Se.at.y0+Dt.y1-.34,$t=nt*xa.step*us.R,mt=Se.at.coinY+Dt.coinR+.2;ye.push(ve(Math.PI-1.12*nt),$e($t*.62,mt+.1,Ie(co.off,Dt.off,.5)),$e($t*1.04,mt-.42,Dt.off+.05),$e(He-nt*.1,ot+.42,Dt.off),$e(He,ot,Dt.off))}Se.curve=new th(ye,!1,"centripetal"),Se.line=new wt(new Sc(Se.curve,48,.0085,6,!1),_e()),Se.line.renderOrder=17,d.add(Se.line),Se.far=Math.abs(Se.at.j)/1.5}for(const Se of xe?[]:Me){const ft=p(Se.a,Dt.y1-.3-.05*Math.abs(Se.i-y),Dt.off+(Se.i===y?Dt.r:0),new I);Se.i!==y&&(ft.x-=Math.sign(Se.a)*Dt.r*.96*Math.cos(Se.a),ft.z+=0);const nt=m.copy(ft).sub(he);nt.z=0,nt.lengthSq()<1e-6&&nt.set(0,1,0),nt.normalize();const Y=he.clone().addScaledVector(nt,.93*co.s*1.06),me=Math.abs(Se.i-y)/y,ye=Y.clone().lerp(ft,.34);ye.y+=.26+.2*me,ye.z+=.1;const ve=Y.clone().lerp(ft,.72);ve.y+=.2+.1*me,Se.curve=new th([Y,ye,ve,ft],!1,"centripetal"),Se.line=new wt(new Sc(Se.curve,40,.0065,6,!1),_e()),Se.line.renderOrder=17,d.add(Se.line),Se.far=me}const je=(Se,ft,nt)=>Se.card.draw((Y,me,ye)=>{Y.textAlign="center",Y.textBaseline="middle",Y.shadowColor="rgba(0,0,0,0.6)",Y.shadowBlur=ye*.09,s(Y,Se.def.name,400,ye*.365,me*.96),Y.fillStyle="rgba(244,248,255,0.97)",Y.fillText(Se.def.name,me/2,ye*.27),s(Y,ft,500,ye*.365,me*.96),Y.fillStyle=Se.def.ink,Y.fillText(ft,me/2,ye*.74),Y.shadowBlur=0},ft);return{update(Se,ft,nt){const Y=ft.pool||null;if(d.visible=!!Y&&Y.body>.002,v.mesh.visible=!!Y&&Y.k>.004,!Y){for(const ve of Me)ve.card.mesh.visible=!1;return}const me=1-.8*(ft.cardBack||0);v.mat.opacity=Y.k*me;const ye=Y.flow||0;for(const ve of Me){const He=xe?Math.abs(ve.at.j)+1.2*ve.at.row:Math.abs(ve.i-y),ot=Y.stores[ve.i],$t=ve.def.key===Y.pay,mt=ve.def.key===Y.recv,Ot=Qe(Y.body*1.36-.06*He),At=Ot>=1?1:Oh(Ot)*le(0,.25,Ot);ve.g.visible=At>.003,ve.g.scale.setScalar(Math.max(At,1e-4));const yt=Math.round(Dt.full*ot.fill);yt!==ve.shown&&(ve.shown=yt,ve.cubes.count=yt);const Mt=$t||mt?ye:0;ve.u.uK.value=At,ve.u.uGlow.value.copy(ve.def.poolC).multiplyScalar(.1+.55*Mt),ve.lip.material.color.copy(ve.def.hotC).multiplyScalar(.55*At*(1+1.4*Mt)),ve.glow.material.color.copy(ve.def.poolC).multiplyScalar(.2*At*(1+1.6*Mt)),ve.card.mesh.visible=Y.k>.004,ve.card.mesh.visible&&(ve.card.mesh.quaternion.copy(nt.quaternion),ve.card.mat.opacity=Y.k*me,je(ve,ot.short));const O=Y.k*le(.55,1,Ot);ve.line.visible=O>.004,ve.line.material.color.copy(ve.def.poolC).lerp(M,.45).multiplyScalar(O*(.22+.5*Mt));const Jt=Mt,zt=O>.05?Math.round(Ie(2,Q,Jt)):0;if(ve.trav.count=zt,zt){const W=$t||!mt&&ve.i%2===0,ce=Ie(.045,.55,Jt);for(let de=0;de<zt;de++){const ae=ve.seeds[de];let Ye=((Se*ce*(.8+.4*ae.o)+ae.o)%1+1)%1;W||(Ye=1-Ye),ve.curve.getPoint(Ye,m),m.y+=ae.j*.05*Jt,m.z+=.03,R.set(Se*1.1*ae.s+ae.r,Se*1.5*ae.s+ae.r*2,ae.r),w.setFromEuler(R);const Fe=Ie(.06,.082,Jt)*(xe?1.3:1)*ae.s*Math.pow(Math.sin(Ye*Math.PI),.45)*O;A.setScalar(Math.max(Fe,1e-4)),N.compose(m,w,A),ve.trav.setMatrixAt(de,N)}ve.trav.instanceMatrix.needsUpdate=!0}const dt=f[ve.def.key];if(!dt||!dt.coin)continue;const Re=dt.pose,D=Y.each[ve.i],_=ve.yaw+ve.a;if(Re.on&&!Re.free&&D<1){const W=Math.sin(Math.PI*D),ce=ve.a<Re.a?1:-1;u(dt,Ie(Re.a,ve.a,D),Ie(Re.y,ve.at.coinY,D)+.22*W,Ie(Re.off,Dt.off,D)+.5*W,Ie(Re.turn,_,D)+D*Math.PI*2*ce,Ie(Re.s,Dt.coinR,D),Ie(Re.sway,.4,D),Re.ph,Re.spin*(1-D),D)}else if(D>.002)u(dt,ve.a,ve.at.coinY,Dt.off,_+(1-D)*1.5,Dt.coinR*D*Y.grow,.4,.7+ve.i*.9,0,1);else{Re.on=!1;continue}if(!(Re.s>.002)){Re.on=!1;continue}Re.lightTurn=2*ve.yaw-ve.camA}}}}const{R:Kn,A:sl,H:Mo}=us,An='Satoshi, "Helvetica Neue", Arial, sans-serif',$s=2*sl*Kn;function rc(n,e,t,i,s=0,o=24){const r=[],a=[],l=[],c=[];for(let f=0;f<=1;f++)for(let u=0;u<=o;u++){const p=Ie(n,e,u/o),g=f?i:t,y=Kn-s;r.push(y*Math.sin(p),g+js,Kn-y*Math.cos(p)),a.push(u/o,f),l.push(-Math.sin(p),0,Math.cos(p))}for(let f=0;f<o;f++){const u=f,p=f+1,g=f+o+1,y=g+1;c.push(u,p,y,u,y,g)}const h=new yi;return h.setAttribute("position",new En(r,3)),h.setAttribute("uv",new En(a,2)),h.setAttribute("normal",new En(l,3)),h.setIndex(c),h}const Eg={rich:1.28,deep:1.55},a0=(()=>{try{const n=Number(new URLSearchParams(location.search).get("sharp"));return n>1&&n<=2?n:1}catch{return 1}})();class Xi{constructor({x:e,y:t,w:i,h:s,off:o=.02,ppu:r=300,order:a=12,additive:l=!1,boost:c=1,sharp:h=!0}){h&&(r*=a0),this.cw=Math.round(i*r),this.ch=Math.round(s*r),this.ppu=r,this.canvas=document.createElement("canvas"),this.canvas.width=this.cw,this.canvas.height=this.ch,this.ctx=this.canvas.getContext("2d",ki),this.tex=new uo(this.canvas),this.tex.colorSpace=Jn,this.tex.anisotropy=8;const f=e/Kn,u=i/2/Kn;this.mat=new _n({map:this.tex,transparent:!0,depthWrite:!1,blending:l?Wn:Sa,color:new Ce(c,c,c)}),this.mesh=new wt(rc(f-u,f+u,t-s/2,t+s/2,o,Math.max(4,Math.round(i*7))),this.mat),this.mesh.renderOrder=a,this.key=null}draw(e,t){t!==void 0&&t===this.key||(this.key=t,this.ctx.clearRect(0,0,this.cw,this.ch),e(this.ctx,this.cw,this.ch,this.ppu),this.tex.needsUpdate=!0)}}const Kf=(n,e=1)=>`rgba(${Math.round(n.r*255)},${Math.round(n.g*255)},${Math.round(n.b*255)},${e})`,jf=n=>{const e=new Ce;e.setStyle(n,Jn);const t=new Ce;return t.copy(e).convertLinearToSRGB(),t};function zo(n,e,t,i,s){n.font=`${t} ${i}px ${An}`;const o=n.measureText(e).width;return o>s&&(i*=s/o,n.font=`${t} ${i}px ${An}`),i}function Ag(n,e,t,i,s,o,r){n.shadowColor=o,n.shadowBlur=r,n.fillStyle=s,n.fillText(e,t,i),n.shadowBlur=0,n.fillText(e,t,i)}const ax=`
precision highp float;
uniform sampler2D tBlur; uniform sampler2D tBlurSoft; uniform vec2 uRes; uniform vec2 uSize; uniform float uFrost; uniform float uTime;
uniform float uBoot; uniform vec3 uPulse; uniform float uDim; uniform float uLines;
varying vec2 vUv; varying vec3 vW; varying vec3 vN;
float sdRoundBox(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
void main(){
  vec2 suv = gl_FragCoord.xy / uRes;
  vec3 V = normalize(cameraPosition - vW); vec3 n = normalize(vN);
  float ndv = max(dot(n, V), 0.0);
  vec2 p = (vUv - 0.5) * uSize;
  float d = sdRoundBox(p, uSize * 0.5, 0.17);
  float aa = max(fwidth(d), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, d);
  vec2 off = vec2(-n.x, 0.0) * 0.010;
  vec3 bgA = texture2D(tBlur, suv + off).rgb;
  vec3 bgB = texture2D(tBlurSoft, suv + off).rgb;
  vec3 bg = mix(bgA, bgB, uFrost);
  bg = mix(bg, vec3(dot(bg, vec3(0.2126, 0.7152, 0.0722))), 0.40);
  // glass body: the world, softened, cooled and slightly dimmed; a faint sky sheen toward the top
  vec3 col = bg * vec3(0.50, 0.56, 0.64) + vec3(0.004, 0.007, 0.012);
  col += vec3(0.006, 0.014, 0.022) * smoothstep(-0.35, 0.5, p.y / uSize.y);
  col *= 1.0 - uDim;                                         // the glass steps back while the coin chooser is open
  float fres = pow(max(1.0 - ndv, 0.0), 3.0);
  col += vec3(0.20, 0.45, 0.55) * fres * 0.30;
  // slow light sweep across the glass
  float sweep = exp(-pow(abs((p.x / uSize.x - (fract(uTime * 0.045) * 2.4 - 1.2) + p.y * 0.06) * 5.0), 2.0));
  col += vec3(0.05, 0.10, 0.13) * sweep * 0.5;
  // thick edge of the glass and the thin teal frame line
  vec3 body = col;
  float rim = smoothstep(0.045, 0.0, -d);
  col += vec3(0.34, 0.58, 0.74) * rim * rim * 0.34;
  col += vec3(0.80, 0.94, 1.0) * (1.0 - smoothstep(0.0038, 0.0038 + aa, abs(d + 0.008))) * 0.95;
  col += vec3(0.55, 0.75, 0.88) * (1.0 - smoothstep(0.0022, 0.0022 + aa, abs(d + 0.050))) * 0.26;
  float frame = 1.0 - smoothstep(0.0034, 0.0034 + aa, abs(d + 0.185));
  col += vec3(0.30, 0.90, 0.95) * frame * 0.80 * uBoot;
  float bezel = 1.0 - smoothstep(0.0026, 0.0026 + aa, abs(d + 0.262));
  col += vec3(0.62, 0.76, 0.90) * bezel * 0.22 * uBoot;
  col = mix(col, body, uLines);                             // the frame lines step back while the coin chooser is open (the end coins' labels stand in front of them)
  col *= mix(0.90, 1.0, smoothstep(-0.275, -0.255, d));
  // event pulse (colour in xyz) washing over the glass
  col += uPulse * (0.35 + 0.65 * smoothstep(0.6, 0.0, length(p / uSize))) * 0.5;
  col += (h21(gl_FragCoord.xy) - 0.5) * 0.010;
  gl_FragColor = vec4(col, mask);
}`,lx=(n,e,t)=>{if(!n.includes(e))throw new Error("shader text not found: "+e.slice(0,60));return n.replace(e,t)},IT=[["uniform float uBoot;","uniform float uGap; uniform float uBoot;"],["float frame = 1.0 - smoothstep(0.0034, 0.0034 + aa, abs(d + 0.185));",`float gap = step(uSize.y * 0.5 - 0.6, p.y) * (1.0 - smoothstep(uGap, uGap + 0.03, abs(p.x)));
  float frame = (1.0 - smoothstep(0.0034, 0.0034 + aa, abs(d + 0.185))) * (1.0 - gap);`],["float bezel = 1.0 - smoothstep(0.0026, 0.0026 + aa, abs(d + 0.262));","float bezel = (1.0 - smoothstep(0.0026, 0.0026 + aa, abs(d + 0.262))) * (1.0 - gap);"]].reduce((n,[e,t])=>lx(n,e,t),ax),Cg=`
varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vL;
void main(){ vUv = uv; vL = position; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,FT=`
attribute vec3 aOrig; attribute vec3 aN0;
varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vO; varying vec3 vN0;
void main(){ vUv = uv; vO = aOrig; vN0 = aN0; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,NT=`
precision highp float;
uniform sampler2D tBlurSoft; uniform vec2 uRes; uniform float uHover; uniform float uPress; uniform float uTime; uniform float uCharge; uniform vec3 uHalf; uniform float uBack; uniform vec3 uGlowCol; uniform float uTint; uniform float uWarm; uniform float uGlass;
varying vec2 vUv; varying vec3 vW; varying vec3 vN; varying vec3 vO; varying vec3 vN0;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
void main(){
  vec3 n = normalize(vN); vec3 V = normalize(cameraPosition - vW);
  float ndv = max(dot(n, V), 0.0);
  vec3 n0 = normalize(vN0);
  // which face of the keycap this is (from the undeformed normal); what is left over is the rounded bevel
  float top = smoothstep(0.55, 0.95, n0.y);
  float front = smoothstep(0.55, 0.95, n0.z);
  float side = smoothstep(0.55, 0.95, max(abs(n0.x), -n0.z));
  float bevel = clamp(1.0 - top - front - side, 0.0, 1.0) * step(-0.3, n0.y);
  vec2 suv = gl_FragCoord.xy / uRes;
  vec3 bg = texture2D(tBlurSoft, suv + n.xy * 0.035).rgb;
  // top face: milky glass. The thick wall of the cap runs round the edge and is clearer than the middle.
  float eX = uHalf.x - abs(vO.x), eF = uHalf.z - vO.z, eB = uHalf.z + vO.z;
  float e = min(eX, min(eF, eB));
  float inner = smoothstep(0.07, 0.24, e);
  float toward = smoothstep(-uHalf.z, uHalf.z, vO.z);
  vec3 milk = mix(vec3(0.20, 0.295, 0.46), vec3(0.37, 0.50, 0.73), toward);
  milk *= 0.93 + 0.09 * smoothstep(1.0, 0.0, abs(vO.x) / uHalf.x);
  float clear = (1.0 - inner) * 0.26 + smoothstep(0.55, 0.10, eX) * 0.36;      // clearer glass in the walls, most at the two ends
  vec3 topCol = mix(milk, bg * 1.25 + vec3(0.03, 0.05, 0.085), clear);
  float frontWall = smoothstep(0.30, 0.13, eF) * smoothstep(0.03, 0.11, eF);   // soft light gathered by the front wall
  float backWall = smoothstep(0.24, 0.05, eB);                                  // and the far edge catching the display
  topCol += vec3(0.50, 0.62, 0.78) * (frontWall * 0.30 + backWall * 0.34);
  // front lip: light from inside the cap leaves through it
  float upY = smoothstep(-uHalf.y, uHalf.y, vO.y);
  float lipProfile = exp(-pow(abs((upY - 0.40) / 0.30), 2.0));
  vec3 lip = mix(vec3(0.50, 0.64, 0.86), vec3(1.42, 1.62, 1.78), lipProfile);
  lip *= 0.80 + 0.20 * smoothstep(1.0, 0.25, abs(vO.x) / uHalf.x);
  // (uGlass: the cap as a thick block of glass seen edge on, Round 8 C1. The lip is no longer one even white: a bright
  // line where it meets the top, a clearer middle that lets the dark stage through, most at the two ends where the side
  // walls are seen through it, and the light the block gathers along its foot. The top face darkens a little toward the
  // far edge and shows the inside of its wall as a soft line.)
  float endX = smoothstep(0.58, 0.98, abs(vO.x) / uHalf.x);
  float lipTop = smoothstep(0.80, 0.97, upY), lipFoot = exp(-pow(abs((upY - 0.10) / 0.09), 2.0)), lipMid = exp(-pow(abs((upY - 0.55) / 0.30), 2.0));
  vec3 through = bg * 1.15 + vec3(0.05, 0.075, 0.12);
  vec3 lipG = mix(vec3(0.30, 0.39, 0.56), through, 0.40 + 0.40 * endX) * (0.80 + 0.22 * lipMid);
  lipG += vec3(0.80, 0.92, 1.06) * lipFoot * (1.0 - 0.55 * endX) + vec3(0.92, 1.04, 1.16) * lipTop;
  lip = mix(lip, lipG, uGlass);
  float wallLine = smoothstep(0.05, 0.11, e) * smoothstep(0.24, 0.14, e);
  topCol *= mix(1.0, mix(0.84, 1.07, toward) * (1.0 - 0.11 * wallLine), uGlass);
  // sides: lit from the glowing foot, darker toward the top
  vec3 sideCol = mix(vec3(0.62, 0.82, 1.10), vec3(0.14, 0.23, 0.40), smoothstep(0.0, 0.9, upY));
  sideCol = mix(bg * 1.2, sideCol, 0.80);
  vec3 col = topCol * top + lip * front + sideCol * side;
  // bevels catch the light of the display; the edge between top and front is the brightest line
  float upFront = clamp(n0.y * 0.55 + n0.z * 0.85, 0.0, 1.0);
  col += vec3(0.62, 0.75, 0.90) * bevel * (0.34 + 0.80 * upFront);
  float fres = pow(max(1.0 - ndv, 0.0), 3.0);
  col += vec3(0.80, 0.92, 1.0) * fres * 0.30 * (1.0 - front);
  float spec = pow(max(dot(reflect(-V, n), normalize(vec3(-0.25, 0.85, 0.45))), 0.0), 70.0);
  col += vec3(1.0) * spec * 0.45;
  // (uGlass) the two near corners of the cap catch a small hard light, as cut glass does
  float cornerD = length(vec2(uHalf.x - abs(vO.x), uHalf.z - vO.z));
  col += vec3(1.25, 1.36, 1.50) * smoothstep(0.30, 0.03, cornerD) * bevel * smoothstep(0.1, 0.8, upY) * 0.85 * uGlass;
  // soft sheen travelling across the top face
  float sh = exp(-pow(abs((vO.x / uHalf.x - (fract(uTime * 0.11) * 3.4 - 1.7) + vO.z * 0.3) * 3.0), 2.0));
  col += vec3(0.14, 0.18, 0.22) * sh * top;
  // inner light answering hover, press and the charge of a running swap
  col += uGlowCol * (0.22 * uHover + 0.75 * uCharge) * top * inner;
  col *= 1.0 + 0.12 * uHover + 0.9 * uPress + 0.30 * uCharge;
  // the tap's key is lit mint from inside; the key that offers to switch a wallet's network is lit amber (uWarm)
  col = mix(col, col * mix(vec3(0.70, 1.04, 0.86), vec3(1.10, 0.84, 0.50), uWarm) + mix(vec3(0.0, 0.035, 0.02), vec3(0.05, 0.022, 0.0), uWarm), uTint);
  col += (h21(gl_FragCoord.xy) - 0.5) * 0.022 * top;
  col *= 1.0 - uBack;                                        // the key steps back while the coin chooser is open
  gl_FragColor = vec4(col, 1.0);
}`,cx=`
precision highp float;
uniform sampler2D tBlur; uniform vec2 uRes; uniform float uTime; uniform vec2 uAxes; uniform vec3 uCentre;
uniform vec3 uCoinA; uniform vec3 uCoinB; uniform vec3 uColA; uniform vec3 uColB; uniform vec3 uKeyPos; uniform float uKeyGlow; uniform float uR;
uniform vec3 uPulse; uniform vec2 uKeyHalf; uniform float uBack;
varying vec3 vW;
void main(){
  vec2 q = (vW.xz - uCentre.xz) / uAxes;
  float rr = length(q);
  vec3 V = normalize(cameraPosition - vW);
  float fres = pow(max(1.0 - max(V.y, 0.0), 0.0), 3.0);
  vec2 suv = gl_FragCoord.xy / uRes;
  vec3 refl = texture2D(tBlur, vec2(suv.x, 1.0 - suv.y)).rgb;
  vec3 col = vec3(0.004, 0.007, 0.013) + refl * (0.13 + 0.62 * fres);
  // light spilling from the foot of the glass (plan-view distance to the display arc)
  float dArc = abs(length(vec2(vW.x, vW.z - uR)) - uR);
  float within = smoothstep(0.80, 0.70, abs(atan(vW.x, uR - vW.z)));
  col += vec3(0.10, 0.42, 0.55) * exp(-dArc * 3.2) * within * 0.15;
  col += vec3(0.5, 0.9, 1.0) * exp(-dArc * 26.0) * within * 0.32;
  // colour pools under the two coins
  col += uColA * exp(-length(vW.xz - uCoinA.xz) * 1.5) * 0.42;
  col += uColB * exp(-length(vW.xz - uCoinB.xz) * 1.5) * 0.42;
  // glow around the Swap key
  vec2 kd = abs(vW.xz - uKeyPos.xz) - uKeyHalf;
  float kdist = length(max(kd, 0.0)) + min(max(kd.x, kd.y), 0.0);
  col += vec3(0.55, 0.80, 1.0) * exp(-max(kdist, 0.0) * 3.0) * (0.16 + uKeyGlow);
  col += vec3(0.9, 0.97, 1.0) * (1.0 - smoothstep(0.005, 0.013, abs(kdist - 0.03))) * (0.34 + 2.0 * uKeyGlow);
  // fine concentric lines and the bright rim of the stage
  float aa = fwidth(rr) * 1.5;
  float l1 = 1.0 - smoothstep(0.003, 0.003 + aa, abs(rr - 0.80));
  float l2 = 1.0 - smoothstep(0.002, 0.002 + aa, abs(rr - 0.885));
  float l3 = 1.0 - smoothstep(0.002, 0.002 + aa, abs(rr - 0.60));
  float l4 = 1.0 - smoothstep(0.002, 0.002 + aa, abs(rr - 0.705));
  col += vec3(0.30, 0.66, 0.80) * (l1 * 0.42 + l2 * 0.26) + vec3(0.42, 0.56, 0.72) * (l3 * 0.13 + l4 * 0.17);
  float ang = atan(q.y, q.x);
  float ticks = step(0.5, fract(ang * 28.6)) * (1.0 - smoothstep(0.004, 0.004 + aa, abs(rr - 0.842)) * 0.0) * smoothstep(0.835, 0.84, rr) * smoothstep(0.85, 0.845, rr);
  col += vec3(0.25, 0.8, 0.9) * ticks * 0.35;
  float rim = 1.0 - smoothstep(0.0035, 0.0035 + aa, abs(rr - 0.972));
  col += vec3(0.80, 0.93, 1.0) * rim * (1.15 + 0.2 * sin(uTime * 0.8));
  col += vec3(0.30, 0.55, 0.75) * exp(-abs(rr - 0.972) * 46.0) * 0.30;
  float band = smoothstep(0.983, 0.988, rr);
  col = mix(col, vec3(0.022, 0.034, 0.055) + refl * 0.7, band);
  col += uPulse * exp(-abs(rr - 0.5) * 2.0) * 0.25;
  col *= 1.0 - uBack;                                        // the stage steps back while the coin chooser is open
  gl_FragColor = vec4(col, 1.0);
}`,UT=n=>lx(cx,"smoothstep(0.80, 0.70, abs(atan(vW.x, uR - vW.z)))",`smoothstep(${(n+.05).toFixed(4)}, ${(n-.05).toFixed(4)}, abs(atan(vW.x, uR - vW.z)))`),OT=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,BT=`
precision highp float;
uniform sampler2D tBlurSoft; uniform sampler2D tInk; uniform vec2 uRes; uniform vec2 uSize; uniform float uAlpha; uniform float uRadius;
uniform vec3 uMilk; uniform float uMilkK; uniform float uInk; uniform vec3 uEdge; uniform vec3 uWash;
varying vec2 vUv;
float sdRoundBox(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
void main(){
  vec2 p = (vUv - 0.5) * uSize;
  float d = sdRoundBox(p, uSize * 0.5, uRadius);
  float aa = max(fwidth(d), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, d);
  vec3 bg = texture2D(tBlurSoft, gl_FragCoord.xy / uRes).rgb;
  float up = p.y / uSize.y + 0.5;
  vec3 col = mix(bg * 1.15, uMilk * (0.80 + 0.36 * up), uMilkK);
  col += uWash * (0.35 + 0.65 * up);                          // a breath of colour when it arrives
  // the thick edge of the sheet: a bright line just inside the rim, light gathered behind it, most along the top
  float line = 1.0 - smoothstep(0.0032, 0.0032 + aa, abs(d + 0.0062));
  col += uEdge * line * (0.50 + 0.50 * smoothstep(-0.2, 0.5, p.y / uSize.y));
  col += uEdge * smoothstep(0.075, 0.0, -d) * 0.13;
  vec4 ink = texture2D(tInk, vUv);
  col = mix(col, ink.rgb * uInk, ink.a);
  col += (h21(gl_FragCoord.xy) - 0.5) * 0.010;
  gl_FragColor = vec4(col, mask * uAlpha);
}`;function*ux(n,e,t,i={}){const s=new Qr,o=qf(n);yield"lit room, warm";const r=qf(n,"warm");yield"lit room, silver";const a=qf(n,"silver");yield"backdrop and lights",s.environment=o;const l={},c={tWorld:{value:null},tBlur:{value:null},tBlurSoft:{value:null},uRes:{value:new ht(1,1)},uTime:t.uTime},h={tWorld:c.tWorld,tBlur:c.tBlur,uSoft:{value:0},uDark:{value:0}},f=new wt(new wn(2,2),new bn({uniforms:h,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tWorld; uniform sampler2D tBlur; uniform float uSoft; uniform float uDark; varying vec2 vUv;
      void main(){ vec3 c = min(max(texture2D(tWorld, vUv).rgb, 0.0), 60000.0); if (uSoft > 0.001) c = mix(c, texture2D(tBlur, vUv).rgb, uSoft); gl_FragColor = vec4(c * (1.0 - uDark), 1.0); }`}));f.frustumCulled=!1,f.renderOrder=-1e3,f.userData.noHaze=!0,s.add(f);const u=new qm(16773856,1.6);u.position.set(-3,5,7),s.add(u);const p=new qm(10475775,.55);p.position.set(5,2,-4),s.add(p),s.add(new Ym(1714756,.6)),yield"stage";const g=new I(0,lr,.42),y=xe?new ht(6.05,3.6):new ht(6.05,2.62),d=new I(0,lr,rT),m=xe?0:-.515*Kn,w=xe?0:.515*Kn,R=xe?qi.payCoin:-.02,A=xe?qi.recvCoin:-.02,N=Es(m/Kn,R,.42),M=Es(w/Kn,A,.42),b={tBlur:c.tBlurSoft,uRes:c.uRes,uTime:c.uTime,uAxes:{value:y},uCentre:{value:g},uCoinA:{value:xe?new I(-1.45,lr,.55):N.clone()},uCoinB:{value:xe?new I(1.45,lr,.55):M.clone()},uColA:{value:new Ce(1,.62,.18)},uColB:{value:new Ce(.22,.45,1)},uKeyPos:{value:d},uKeyHalf:{value:new ht(1.6,.75)},uKeyGlow:{value:0},uR:{value:Kn},uPulse:{value:new Ce(0,0,0)},uBack:{value:0}},v=new cc(1,128).rotateX(-Math.PI/2),E=new wt(v,new bn({uniforms:b,vertexShader:Cg,fragmentShader:xe?UT(sl):cx}));E.scale.set(y.x,1,y.y),E.position.copy(g),s.add(E);const Z=new wt(new Ra(1,.985,.3,128,1,!0),new jr({color:660256,metalness:.9,roughness:.35,envMap:o,envMapIntensity:.8}));Z.scale.set(y.x,1,y.y),Z.position.set(g.x,lr-.15,g.z),s.add(Z),yield"glass display";const U={tBlur:c.tBlur,tBlurSoft:c.tBlurSoft,uRes:c.uRes,uSize:{value:new ht($s,Mo)},uFrost:{value:.3},uTime:c.uTime,uBoot:{value:1},uPulse:{value:new Ce(0,0,0)},uDim:{value:0},uGap:{value:0},uLines:{value:0}},J=new wt(rc(-sl,sl,-Mo/2,Mo/2,0,96),new bn({uniforms:U,vertexShader:Cg,fragmentShader:xe?IT:ax,transparent:!0,depthWrite:!1}));J.renderOrder=10,s.add(J);const ne=xe?190:4096/$s,se=new Xi({x:0,y:0,w:$s,h:Mo,off:.012,ppu:ne,order:11,additive:!0,boost:1.15,sharp:!1});se.mesh.geometry.dispose(),se.mesh.geometry=rc(-sl,sl,-Mo/2,Mo/2,.012,96),s.add(se.mesh);const B=()=>se.draw((C,x,L,re)=>{const V=Tt=>(Tt+$s/2)*re,K=Tt=>(Mo/2-Tt)*re,Pe="rgba(120,235,240,",we="rgba(214,236,255,";C.lineCap="butt";const it=$s/2-.36,Ve=Mo/2-.36,Ue=.34;C.strokeStyle=we+"0.95)",C.lineWidth=.014*re;for(const Tt of[-1,1])for(const Et of[-1,1])C.beginPath(),C.moveTo(V(Tt*(it-Ue)),K(Et*Ve)),C.lineTo(V(Tt*it),K(Et*Ve)),C.lineTo(V(Tt*it),K(Et*(Ve-Ue))),C.stroke();if(xe||((Tt,Et,Wt,Vt,fn)=>{C.strokeStyle=Pe+.55*fn+")",C.lineWidth=.004*re,C.beginPath(),C.moveTo(V(Et),K(Tt)),C.lineTo(V(Wt),K(Tt)),C.stroke();const sn=Math.round((Wt-Et)/.064);for(let Bt=0;Bt<=sn;Bt++){const Xn=Et+Bt/sn*(Wt-Et),zn=Bt%5===0;C.strokeStyle=we+(zn?.85:.45)*fn+")",C.lineWidth=(zn?.006:.004)*re,C.beginPath(),C.moveTo(V(Xn),K(Tt)),C.lineTo(V(Xn),K(Tt+Vt*(zn?.075:.04))),C.stroke()}})(-1.835,-4,4,1,.7),xe)for(const Tt of[-1,1]){const Et=Tt*($s/2-.215),Wt=qi.recvCoin-.75,Vt=qi.payCoin+.75,fn=Math.round((Vt-Wt)/.064);C.strokeStyle=Pe+"0.38)",C.lineWidth=.006*re,C.beginPath(),C.moveTo(V(Et),K(Wt)),C.lineTo(V(Et),K(Vt)),C.stroke();for(let sn=0;sn<=fn;sn++){const Bt=Wt+sn/fn*(Vt-Wt),Xn=sn%5===0;C.strokeStyle=we+(Xn?"0.60)":"0.32)"),C.lineWidth=(Xn?.008:.006)*re,C.beginPath(),C.moveTo(V(Et),K(Bt)),C.lineTo(V(Et-Tt*(Xn?.085:.045)),K(Bt)),C.stroke()}}},"hud"),X=xe?{w:5.6,y0:Ys-1.5,y1:Ys+1.5}:{w:4.2,y0:-1.6,y1:1.9},Q=new Xi({x:0,y:(X.y0+X.y1)/2,w:X.w,h:X.y1-X.y0,off:.012,ppu:ne,order:11,additive:!0,boost:1.15,sharp:!1});s.add(Q.mesh);const Me=()=>Q.draw((C,x,L,re)=>{const V=Ve=>(Ve+X.w/2)*re,K=Ve=>(X.y1-Ve)*re,Pe="rgba(120,235,240,",we="rgba(214,236,255,";if(C.lineCap="butt",xe){for(const Ve of[-1,1]){const Ue=V(0),St=K(Ys),Tt=1.62*re,Et=Ve<0?Math.PI:0;C.strokeStyle=we+"0.30)",C.lineWidth=.008*re,C.beginPath(),C.arc(Ue,St,Tt,Et-.5,Et+.5),C.stroke(),C.strokeStyle=we+"0.9)",C.lineWidth=.04*re,C.lineCap="round",C.beginPath(),C.arc(Ue,St,Tt,Ve<0?Et+.1:Et-.4,Ve<0?Et+.4:Et-.1),C.stroke(),C.lineCap="butt"}return}((Ve,Ue,St,Tt,Et)=>{C.strokeStyle=Pe+.55*Et+")",C.lineWidth=.004*re,C.beginPath(),C.moveTo(V(Ue),K(Ve)),C.lineTo(V(St),K(Ve)),C.stroke();const Wt=Math.round((St-Ue)/.064);for(let Vt=0;Vt<=Wt;Vt++){const fn=Ue+Vt/Wt*(St-Ue),sn=Vt%5===0;C.strokeStyle=we+(sn?.85:.45)*Et+")",C.lineWidth=(sn?.006:.004)*re,C.beginPath(),C.moveTo(V(fn),K(Ve)),C.lineTo(V(fn),K(Ve+Tt*(sn?.075:.04))),C.stroke()}})(1.78,-1.92,1.92,-1,1);for(const Ve of[-1,1]){const Ue=C.createLinearGradient(0,K(1.45),0,K(-1.5));Ue.addColorStop(0,we+"0)"),Ue.addColorStop(.2,we+"0.34)"),Ue.addColorStop(.8,we+"0.34)"),Ue.addColorStop(1,we+"0)"),C.strokeStyle=Ue,C.lineWidth=.005*re,C.beginPath(),C.moveTo(V(Ve*1.96),K(1.45)),C.lineTo(V(Ve*1.96),K(-1.5)),C.stroke()}for(const Ve of[-1,1]){const Ue=V(Ve*1.3),St=K(.78),Tt=.52*re,Et=Ve<0?Math.PI*1.02:Math.PI*1.54,Wt=Ve<0?Math.PI*1.46:Math.PI*1.98;C.strokeStyle=we+"0.30)",C.lineWidth=.006*re,C.beginPath(),C.arc(Ue,St,Tt,Et,Wt),C.stroke(),C.strokeStyle=we+"0.9)",C.lineWidth=.034*re,C.lineCap="round";const Vt=Ve<0?Math.PI*1.08:Math.PI*1.7,fn=Ve<0?Math.PI*1.3:Math.PI*1.92;C.beginPath(),C.arc(Ue,St,Tt,Vt,fn),C.stroke(),C.lineCap="butt"}C.strokeStyle=we+"0.28)",C.lineWidth=.004*re,C.beginPath(),C.ellipse(V(0),K(.55),1.55*re,.62*re,0,Math.PI*1.12,Math.PI*1.88),C.stroke()},"hudMid");yield"readouts";const he=xe?{payLabel:{x:0,y:qi.payLabel,w:3.9,h:.52},payAmount:{x:0,y:qi.payAmount,w:3.9,h:.82},payName:{x:0,y:qi.payName,w:2.7,h:.46},recvLabel:{x:0,y:qi.recvLabel,w:3.9,h:.5},recvAmount:{x:0,y:qi.recvAmount,w:3.9,h:.8},recvName:{x:0,y:qi.recvName,w:2.7,h:.46},rate:{x:0,y:qi.rate,w:5.2,h:.46},impact:{x:0,y:qi.impact,w:5.2,h:.46},fee:{x:0,y:qi.impact,w:.4,h:.46},barsL:{x:-2.14,y:Ys-.52,w:.9,h:.4},barsR:{x:2.14,y:Ys-.52,w:.9,h:.4},info:{x:0,y:(qi.rate+qi.impact)/2,w:Math.min(6.9,$s-.9),h:.5},mode:{x:0,y:qi.mode,w:Math.min(5.9,$s-1.9),h:.36},settings:{x:$s/2-.69,y:Mo/2-.71,w:.8,h:.8}}:{payLabel:{x:m,y:1.56,w:1.9,h:.3},payAmount:{x:m,y:1.13,w:2.7,h:.66},payName:{x:m,y:-1.24,w:1.9,h:.3},recvLabel:{x:w,y:1.56,w:1.9,h:.3},recvAmount:{x:w,y:1.13,w:2.7,h:.66},recvName:{x:w,y:-1.24,w:1.9,h:.3},rate:{x:m,y:-1.65,w:2.9,h:.25},impact:{x:0,y:-1.65,w:2.6,h:.25},fee:{x:w,y:-1.65,w:2.2,h:.25},barsL:{x:-1.22,y:-1.16,w:1,h:.4},barsR:{x:1.22,y:-1.16,w:1,h:.4},info:{x:0,y:-1.65,w:3.6,h:.25},mode:{x:0,y:1.955,w:2.8,h:.13},settings:{x:$s/2-.595,y:1.555,w:.4,h:.4}},_e={payLabel:new Xi({...he.payLabel}),payAmount:new Xi({...he.payAmount,ppu:340,boost:1.25}),payName:new Xi({...he.payName,boost:1}),recvLabel:new Xi({...he.recvLabel}),recvAmount:new Xi({...he.recvAmount,ppu:340,boost:1.25}),recvName:new Xi({...he.recvName,boost:1}),rate:new Xi({...he.rate,boost:1.15}),impact:new Xi({...he.impact,boost:1.1}),fee:new Xi({...he.fee,boost:1.1}),barsL:new Xi({...he.barsL,additive:!0,boost:1.2}),barsR:new Xi({...he.barsR,additive:!0,boost:1.2}),info:new Xi({...he.info,boost:1.1}),mode:new Xi({...he.mode,off:.012,ppu:440,boost:1}),settings:new Xi({...he.settings,ppu:420,boost:1.1})};if(Object.values(_e).forEach(C=>s.add(C.mesh)),l.payAmount=_e.payAmount.mesh,l.max=_e.payLabel.mesh,l.settings=_e.settings.mesh,xe){const C=new wt(rc(-1.95/Kn,1.95/Kn,he.payLabel.y-.27,he.payLabel.y+.4,.03,8),new _n);C.visible=!1,s.add(C),l.max=C}if(xe){const C=he.settings,x=new wt(rc((C.x-.52)/Kn,(C.x+.52)/Kn,C.y-.5,C.y+.5,.03,4),new _n);x.visible=!1,s.add(x),l.settings=x}l.recvAmount=_e.recvAmount.mesh;const $e=C=>_e.settings.draw((x,L,re)=>{const V=C?"rgba(255,255,255,1)":"rgba(214,236,255,0.86)",K=L/(xe?.5:.4);x.lineCap="round",x.strokeStyle=V,x.fillStyle=V,x.lineWidth=.017*K,C&&(x.shadowColor="rgba(150,215,255,0.9)",x.shadowBlur=.05*K);const Pe=L/2-.105*K,we=L/2+.105*K;for(const[it,Ve]of[[re/2-.052*K,.045],[re/2+.052*K,-.045]]){const Ue=L/2+Ve*K,St=.033*K;x.beginPath(),x.moveTo(Pe,it),x.lineTo(Ue-St-.012*K,it),x.moveTo(Ue+St+.012*K,it),x.lineTo(we,it),x.stroke(),x.beginPath(),x.arc(Ue,it,St,0,6.2832),x.stroke()}x.shadowBlur=0},"set"+(C?1:0)),je=(C,x,L)=>C.draw((re,V,K)=>{re.textAlign="center",re.textBaseline="middle",zo(re,x,400,K*.62,V*.94),re.fillStyle="rgba(226,238,255,0.86)",re.fillText(x,V/2,K/2)},x),Se=(C,x,L,re,V=1,K=!1)=>{const Pe=x==="0"&&!K?"0.0":x;return C.draw((we,it,Ve)=>{we.textAlign="center",we.textBaseline="middle";const Ue=zo(we,Pe,500,Ve*.84,it*.9);if(we.globalAlpha=V,Ag(we,Pe,it/2,Ve/2+Ue*.03,L.text,L.glow,Ve*.13),re){const St=we.measureText(Pe).width;we.fillStyle=L.text,we.fillRect(it/2+St/2+Ue*.06,Ve/2-Ue*.36,Math.max(3,Ue*.05),Ue*.74)}we.globalAlpha=1},Pe+"|"+L.text+"|"+(re?1:0)+"|"+V.toFixed(2))},ft=xe?.8:.64,nt=xe?1.3:1,Y=(C,x)=>C.draw((L,re,V)=>{L.textBaseline="middle",L.lineJoin="round";let K=V*.56,Pe=0,we=0;const it=()=>(L.font=`400 ${K}px ${An}`,Pe=L.measureText(x.text).width,L.font=`700 ${K*ft}px ${An}`,we=L.measureText("MAX").width+K*.66,Pe+K*.42+we);let Ve=it();Ve>re*.98&&(K*=re*.98/Ve,Ve=it());let Ue=re/2-Ve/2;L.textAlign="left",L.font=`400 ${K}px ${An}`,L.fillStyle=x.over?"rgba(255,198,122,0.99)":"rgba(226,238,255,0.90)",L.fillText(x.text,Ue,V/2),Ue+=Pe+K*.42;const St=K*nt,Tt=V/2-St/2,Et=St*.3;L.beginPath(),L.moveTo(Ue+Et,Tt),L.arcTo(Ue+we,Tt,Ue+we,Tt+St,Et),L.arcTo(Ue+we,Tt+St,Ue,Tt+St,Et),L.arcTo(Ue,Tt+St,Ue,Tt,Et),L.arcTo(Ue,Tt,Ue+we,Tt,Et),L.closePath(),L.fillStyle=x.hover?"rgba(120,235,240,0.34)":"rgba(120,235,240,0.12)",L.fill(),L.strokeStyle="rgba(140,240,244,0.95)",L.lineWidth=Math.max(1.5,K*.045),L.stroke(),L.font=`700 ${K*ft}px ${An}`,L.textAlign="center",L.fillStyle="rgba(196,250,252,1)",L.fillText("MAX",Ue+we/2,V/2+K*.03)},"bal|"+x.text+"|"+(x.over?1:0)+"|"+(x.hover?1:0)),me=(C,x,L)=>C.draw((re,V,K)=>{re.textAlign="center",re.textBaseline="middle";const Pe=zo(re,x,700,K*.74,V*.9);re.letterSpacing="1px",Ag(re,x,V/2,K/2+Pe*.03,L.ink,L.glow,K*.2)},x+L.ink);yield"coins";const ye=Dn.length,ve=.87,He=xe?{r:.78,y:0,label:1.37,rho:6.6,z0:.95,half:3.7}:{r:.6,y:0,label:1.07,rho:6.6,z0:.95,half:3.7},ot=xe?[[-1.05,3.05],[1.05,3.05],[-2.08,.05],[0,.05],[2.08,.05],[-1.05,-2.95],[1.05,-2.95]]:null,$t=(C,x)=>Math.atan2(js+C-ar.y,ar.z-x),mt=xe?{pay:{a:0,y:R,turn:.48,ph:0,tilt:$t(R,.42),env:2*.48-1.307},recv:{a:0,y:A,turn:-.26,ph:2.1,tilt:$t(A,.42),env:1.307-2*.26}}:{pay:{a:m/Kn,y:R,turn:.31,ph:0,tilt:0,env:0},recv:{a:w/Kn,y:A,turn:-.31,ph:2.1,tilt:0,env:0}},Ot=C=>C==="warm"?r:C==="silver"?a:o,At={},yt=(C,x=Mg(C,Ri.chRoom))=>{At[C]&&At[C].dispose(),At[C]=yT(n,x.bg,x.boxes)};for(const C of new Set(Dn.map(x=>x.room)))yield"chooser room, "+C,yt(C);yield"coin mounts and stands";const Mt=Dn.map((C,x)=>{const L=new Cs;L.visible=!1,s.add(L);const re=ot?Math.asin(ot[x][0]/He.rho):(x-(ye-1)/2)/((ye-1)/2)*Math.asin(He.half/He.rho),V=He.rho*Math.sin(re),K=He.z0+He.rho*(1-Math.cos(re)),Pe=ot?ot[x][1]:He.y,we=Math.atan2(V,Kn-K),it=Kn-Math.hypot(V,Kn-K),Ve=Es(we,Pe,it),Ue=xe?Math.atan2(-Ve.x,ar.z-Ve.z):Math.atan2(Fi.x-Ve.x,Fi.z-Ve.z);return{def:C,key:C.key,i:x,mount:L,coin:null,slot:{a:we,y:Pe,off:it,pos:Ve,camA:Ue,yaw:Ue,turn:Ue+we,ph:.7+x*.9,tilt:xe?$t(Pe,it):0},pose:{on:!1,a:0,y:0,off:0,turn:0,s:0,sway:1,ph:0,spin:0,k:0,free:!1,pos:new I,pitch:0,envTurn:0,tilt:0,env:0}}}),O=Object.fromEntries(Mt.map(C=>[C.key,C])),Jt=(C,x=-.02)=>{const L=new Cs;return L.position.copy(Es(C/Kn,x,.42)),L.quaternion.setFromUnitVectors(new I(0,0,1),aT(C/Kn)),s.add(L),L},zt=Jt(m,R),dt=Jt(w,A),Re=pp(),D=(C,x,L,re=9)=>{const V=new wt(new wn(1,1),new _n({map:Re,color:C,transparent:!0,blending:Wn,depthWrite:!1}));return V.scale.set(x,L,1),V.renderOrder=re,V},_=C=>{const x=new wt(new Kr(.8,.011,8,96),new _n({color:16777215}));x.position.set(0,-.93,0),C.add(x),x.scale.set(1,.42,1),x.rotation.x=Math.PI/2-.42;const L=D(new Ce(0,0,0),2.6,.75,13);L.position.set(0,-.94,.05),C.add(L);const re=D(new Ce(0,0,0),3.7,3.7,13);return re.position.set(0,0,-.34),C.add(re),{tor:x,g:L,halo:re}},W=_(zt),ce=_(dt);for(const[C,x]of[["payCoin",zt],["recvCoin",dt]]){const L=new wt(xe?new wn(2.4,2.45):new wn(2.1,2.7),new _n);L.visible=!1,L.position.set(0,xe?-.34:-.28,.1),x.add(L),l[C]=L}yield"the coin chooser a title on the glass un";const de=new Xi(xe?{x:0,y:Mo/2-.98,w:Math.min(5.8,$s-.9),h:.62,ppu:300,boost:1.06}:{x:0,y:1.3,w:5.8,h:.5,ppu:340,boost:1.06});de.mesh.visible=!1,s.add(de.mesh);class ae{constructor(x,L,re=420,V=16){re*=a0,this.cw=Math.round(x*re),this.ch=Math.round(L*re),this.canvas=document.createElement("canvas"),this.canvas.width=this.cw,this.canvas.height=this.ch,this.ctx=this.canvas.getContext("2d",ki),this.tex=new uo(this.canvas),this.tex.colorSpace=Jn,this.tex.anisotropy=8,this.mat=new _n({map:this.tex,transparent:!0,depthWrite:!1}),this.mesh=new wt(new wn(x,L),this.mat),this.mesh.renderOrder=V,this.mesh.visible=!1,this.key=null}draw(x,L){L!==this.key&&(this.key=L,this.ctx.clearRect(0,0,this.cw,this.ch),x(this.ctx,this.cw,this.ch),this.tex.needsUpdate=!0)}}const Ye=new Kr(1.09,.016,8,128),Fe=Mt.map(C=>{const x=xe?new ae(2.0100000000000002,.8400000000000001,280):new ae(1.34,.56);s.add(x.mesh);const L=new wt(Ye,new _n({color:0,transparent:!0,blending:Wn,depthWrite:!1}));L.renderOrder=13,L.visible=!1,s.add(L);const re=D(new Ce(0,0,0),1,1,13);re.visible=!1,s.add(re);const V=new wt(xe?new wn(2,2.85):new wn(1.32,2.2),new _n);return V.visible=!1,V.position.copy(C.slot.pos),V.position.y-=xe?.52:.42,V.lookAt(xe?0:Fi.x,V.position.y,xe?ar.z:Fi.z),s.add(V),l["pick:"+C.key]=V,{card:x,sel:L,halo:re,hit:V}});yield"frosted sheets in front of the glass the";class fe{constructor(x,L,{ppu:re=420,order:V=17,radius:K=.08,milk:Pe=[.2,.25,.33],milkK:we=.55,ink:it=1.35,edge:Ve=[.62,.74,.88]}={}){re*=a0,this.w=x,this.h=L,this.ppu=re,this.cw=Math.round(x*re),this.ch=Math.round(L*re),this.canvas=document.createElement("canvas"),this.canvas.width=this.cw,this.canvas.height=this.ch,this.ctx=this.canvas.getContext("2d",ki),this.tex=new uo(this.canvas),this.tex.colorSpace=Jn,this.tex.anisotropy=8,this.u={tBlurSoft:c.tBlurSoft,tInk:{value:this.tex},uRes:c.uRes,uSize:{value:new ht(x,L)},uAlpha:{value:0},uRadius:{value:K},uMilk:{value:new Ce(...Pe)},uMilkK:{value:we},uInk:{value:it},uEdge:{value:new Ce(...Ve)},uWash:{value:new Ce(0,0,0)}},this.mesh=new wt(new wn(x,L),new bn({uniforms:this.u,vertexShader:OT,fragmentShader:BT,transparent:!0,depthWrite:!1})),this.mesh.renderOrder=V,this.mesh.visible=!1,this.key=null}draw(x,L){L!==this.key&&(this.key=L,this.ctx.clearRect(0,0,this.cw,this.ch),x(this.ctx,this.cw,this.ch,this.ppu),this.tex.needsUpdate=!0)}area(x){const L=new wt(new wn(1,1),new _n);return L.visible=!1,L.position.z=.01,this.mesh.add(L),l[x]=L,L}}const Oe=(C,x,L,re,V,K)=>{C.beginPath(),C.moveTo(x+K,L),C.arcTo(x+re,L,x+re,L+V,K),C.arcTo(x+re,L+V,x,L+V,K),C.arcTo(x,L+V,x,L,K),C.arcTo(x,L,x+re,L,K),C.closePath()},pe=xe?{w:3.9,h:.6,y:js+qi.impact+.21,z:.3,s:Qe(($s-.8)/3.9,1.25,1.6)}:{w:3.5,h:.6,y:-1.485,z:.3,s:1},be=new fe(pe.w,pe.h,{radius:.1,milk:[.15,.19,.255],milkK:.66});s.add(be.mesh);const Xe=be.area("explorer");l.receipt=be.mesh;const Ze={x:1.5,y:-.12,z:.01};be.mesh.position.set(0,pe.y,pe.z);const qe=(C,x,L,re)=>be.draw((V,K,Pe,we)=>{const it=.118*we,Ve=.15*we,Ue=(xe?.2:.19)*we,St=(xe?.172:.15)*we,Tt=.2*we,Et=L?.135*we:0;V.textBaseline="middle",V.textAlign="left",V.font=`500 ${Ue}px ${An}`;const Wt=V.measureText(C).width;V.font=`400 ${St}px ${An}`;const Vt=V.measureText(x).width;V.font=`500 ${St}px ${An}`;const fn=L?V.measureText(L).width:0,sn=Math.max(Wt,Vt+(L?Tt+fn+Et:0)),Bt=it*2+Ve+sn,Xn=(K-Bt)/2,zn=Xn+it*2+Ve,hi=Pe*.325,qn=Pe*.7;if(Ze.x=(zn+Math.max(Wt,Vt+(L?Tt+fn:0))-K/2)/we,Ze.y=(Pe/2-qn)/we,V.beginPath(),V.arc(Xn+it,hi,it,0,6.2832),V.fillStyle="#35d49a",V.fill(),V.strokeStyle="#ffffff",V.lineWidth=it*.25,V.lineCap="round",V.lineJoin="round",V.beginPath(),V.moveTo(Xn+it*.56,hi+it*.03),V.lineTo(Xn+it*.88,hi+it*.35),V.lineTo(Xn+it*1.46,hi-it*.31),V.stroke(),V.shadowColor="rgba(4,10,20,0.45)",V.shadowBlur=Pe*.05,V.font=`500 ${Ue}px ${An}`,V.fillStyle="rgba(250,252,255,1)",V.fillText(C,zn,hi+Ue*.03),V.font=`400 ${St}px ${An}`,V.fillStyle="rgba(206,218,236,0.90)",V.fillText(x,zn,qn),L){const ei=zn+Vt+Tt,Yn=re?"#d8e9ff":"#93c2ff";V.font=`500 ${St}px ${An}`,V.fillStyle=Yn,V.fillText(L,ei,qn),V.shadowBlur=0;const Hi=ei+fn+Et*.62,gs=St*.22;V.strokeStyle=Yn,V.lineWidth=St*.105,V.beginPath(),V.moveTo(Hi-gs*.55,qn-gs),V.lineTo(Hi+gs*.55,qn),V.lineTo(Hi-gs*.55,qn+gs),V.stroke(),re&&V.fillRect(ei,qn+St*.56,fn,Math.max(2,St*.055)),xe?(Xe.position.set(0,0,.01),Xe.scale.set(pe.w,pe.h,1)):(Xe.position.set((ei+(fn+Et)/2-K/2)/we,(Pe/2-qn)/we,.01),Xe.scale.set((fn+Et)/we+.2,.3,1))}V.shadowBlur=0},C+"|"+x+"|"+(L||"")+"|"+(re?1:0)),kt=xe?Qe(($s-.9)/3,1.4,2.1):1,H=xe?{w:3,h:2.3,y:js+Ys+.05,z:.78}:{w:3,h:2.3,y:.03,z:.78},Te=new fe(H.w,H.h,{ppu:400,order:30,radius:.13,milk:[.036,.05,.08],milkK:.85,ink:1.3,edge:[.55,.66,.8]});s.add(Te.mesh);const Ne=Te.area("retry"),Ke={w:2.5,h:.44,y:-.74};Ne.position.set(0,Ke.y,.01),Ne.scale.set(Ke.w,Ke.h,1);const Le=(C,x,L)=>{const re=[];let V="";for(const K of x.split(" ")){const Pe=V?V+" "+K:K;V&&C.measureText(Pe).width>L?(re.push(V),V=K):V=Pe}return V&&re.push(V),re},ue=(C,x)=>Te.draw((L,re,V,K)=>{L.textAlign="center",L.textBaseline="middle",L.lineCap="round",L.lineJoin="round";const Pe=re/2,we=.4*K,it=.33*K,Ve=it*1.16,Ue="#ffb650";L.strokeStyle=Ue,L.lineWidth=.03*K,L.shadowColor="rgba(255,170,60,0.55)",L.shadowBlur=.05*K,L.beginPath(),L.moveTo(Pe,we-it*.52),L.lineTo(Pe+Ve/2,we+it*.48),L.lineTo(Pe-Ve/2,we+it*.48),L.closePath(),L.stroke(),L.beginPath(),L.moveTo(Pe,we-it*.16),L.lineTo(Pe,we+it*.14),L.stroke(),L.shadowBlur=0,L.fillStyle=Ue,L.beginPath(),L.arc(Pe,we+it*.31,.019*K,0,6.2832),L.fill(),L.shadowColor="rgba(4,10,20,0.5)",L.shadowBlur=.03*K;const St=zo(L,C.title,500,.205*K,re-.36*K);L.fillStyle="rgba(250,252,255,1)",L.fillText(C.title,Pe,.86*K+St*.03),L.font=`400 ${.15*K}px ${An}`,L.fillStyle="rgba(176,205,246,0.98)";const Tt=Le(L,C.sub,re-.6*K).slice(0,2),Et=Tt.length>1?1.17*K:1.28*K;Tt.forEach((Xn,zn)=>L.fillText(Xn,Pe,Et+zn*.215*K)),L.shadowBlur=0;const Wt=Ke.w*K,Vt=Ke.h*K,fn=Pe-Wt/2,sn=V/2-Ke.y*K-Vt/2,Bt=L.createLinearGradient(0,sn,0,sn+Vt);Bt.addColorStop(0,x?"rgba(255,255,255,1)":"rgba(244,248,255,0.97)"),Bt.addColorStop(1,x?"rgba(232,240,255,1)":"rgba(208,220,240,0.95)"),L.shadowColor="rgba(2,8,18,0.55)",L.shadowBlur=.06*K,L.shadowOffsetY=.02*K,Oe(L,fn,sn,Wt,Vt,.075*K),L.fillStyle=Bt,L.fill(),L.shadowBlur=0,L.shadowOffsetY=0,L.strokeStyle="rgba(255,255,255,0.9)",L.lineWidth=.008*K,Oe(L,fn+.006*K,sn+.006*K,Wt-.012*K,Vt-.012*K,.07*K),L.stroke(),L.font=`700 ${.18*K}px ${An}`,L.fillStyle="#0a142b",L.strokeStyle="#0a142b",L.lineJoin="round",L.lineWidth=.013*K,L.strokeText(C.action,Pe,sn+Vt/2+.006*K),L.fillText(C.action,Pe,sn+Vt/2+.006*K)},C.title+"|"+C.sub+"|"+C.action+"|"+(x?1:0)),Be=xe?{w:3,h:1.92,y:js+Ys+.1,z:.78,pad:.24}:{w:3,h:1.92,y:.08,z:.78,pad:.24},Ct={y:1.025,h:.44},Yt={x:Be.w-.3,y:.31,r:.118},Ge=new fe(Be.w,Be.h,{ppu:400,order:30,radius:.13,milk:[.036,.05,.08],milkK:.85,ink:1.3,edge:[.55,.66,.8]});s.add(Ge.mesh),l.limitCard=Ge.mesh;const rn=(Be.w-2*Be.pad)/3;[0,1,2].forEach(C=>{const x=Ge.area("limit:"+C);x.position.set(-3/2+Be.pad+rn*(C+.5),Be.h/2-Ct.y-Ct.h/2,.01),x.scale.set(rn,Ct.h,1)});{const C=Ge.area("limitClose");C.position.set(-3/2+Yt.x,Be.h/2-Yt.y,.01),C.scale.set(.36,.36,1)}const Mn=C=>Ge.draw((x,L,re,V)=>{const K=Be.pad*V;x.textBaseline="middle",x.lineCap="round",x.lineJoin="round",x.shadowColor="rgba(4,10,20,0.5)",x.shadowBlur=.03*V,x.textAlign="left",x.font=`500 ${.2*V}px ${An}`,x.fillStyle="rgba(250,252,255,1)",x.fillText("Price limit",K,Yt.y*V+.006*V),x.shadowBlur=0;const Pe=Yt.x*V,we=Yt.y*V,it=Yt.r*V;x.beginPath(),x.arc(Pe,we,it,0,6.2832),x.fillStyle=C.closeHover?"rgba(255,255,255,0.20)":"rgba(255,255,255,0.09)",x.fill(),x.strokeStyle=C.closeHover?"rgba(236,244,255,0.9)":"rgba(214,236,255,0.42)",x.lineWidth=.007*V,x.stroke(),x.strokeStyle="rgba(240,246,255,0.96)",x.lineWidth=.015*V;const Ve=it*.36;x.beginPath(),x.moveTo(Pe-Ve,we-Ve),x.lineTo(Pe+Ve,we+Ve),x.moveTo(Pe+Ve,we-Ve),x.lineTo(Pe-Ve,we+Ve),x.stroke(),x.font=`400 ${.14*V}px ${An}`,x.fillStyle="rgba(176,205,246,0.98)",Le(x,"The swap is cancelled if the price moves against you by more than this.",L-2*K).slice(0,2).forEach((sn,Bt)=>x.fillText(sn,K,(.615+Bt*.2)*V));const Ue=Ct.y*V,St=Ct.h*V,Tt=L-2*K,Et=Tt/3;Oe(x,K,Ue,Tt,St,.085*V),x.fillStyle="rgba(255,255,255,0.055)",x.fill(),x.strokeStyle="rgba(214,236,255,0.20)",x.lineWidth=.006*V,x.stroke(),C.options.forEach((sn,Bt)=>{const Xn=K+Et*Bt,zn=.03*V;if(sn.on){const hi=x.createLinearGradient(0,Ue,0,Ue+St);hi.addColorStop(0,"rgba(176,212,255,0.44)"),hi.addColorStop(1,"rgba(112,158,226,0.30)"),x.shadowColor="rgba(120,190,255,0.75)",x.shadowBlur=(.045+.1*C.flash)*V,Oe(x,Xn+zn,Ue+zn,Et-2*zn,St-2*zn,.062*V),x.fillStyle=hi,x.fill(),x.shadowBlur=0,x.strokeStyle="rgba(206,232,255,0.98)",x.lineWidth=.01*V,x.stroke()}else sn.hover&&(Oe(x,Xn+zn,Ue+zn,Et-2*zn,St-2*zn,.062*V),x.fillStyle="rgba(255,255,255,0.10)",x.fill(),x.strokeStyle="rgba(214,236,255,0.36)",x.lineWidth=.006*V,x.stroke());x.textAlign="center",x.font=`${sn.on?700:500} ${.172*V}px ${An}`,x.fillStyle=sn.on?"rgba(255,255,255,1)":sn.hover?"rgba(240,247,255,0.98)":"rgba(206,220,240,0.86)",x.fillText(sn.text,Xn+Et/2,Ue+St/2+.006*V)}),x.textAlign="left",x.font=`400 ${.14*V}px ${An}`,x.fillStyle="rgba(176,205,246,0.98)";const Wt="You receive at least ",Vt=1.685*V;x.fillText(Wt,K,Vt);const fn=x.measureText(Wt).width;x.font=`500 ${.14*V}px ${An}`,x.fillStyle=C.leastInk,x.fillText(C.least,K+fn,Vt)},C.options.map(x=>x.on?"O":x.hover?"h":"-").join("")+"|"+C.least+"|"+(C.closeHover?1:0)+"|"+C.flash.toFixed(2)),vn=(()=>{const C=document.createElement("canvas");C.width=C.height=512;const x=C.getContext("2d",ki),L=Co(77);x.translate(256,256);for(let K=0;K<64;K++){const Pe=K/64*6.2832+(L()-.5)*.06,we=150+L()*100,it=.01+L()*.022,Ve=.25+L()*.65,Ue=x.createLinearGradient(0,0,Math.cos(Pe)*we,Math.sin(Pe)*we);Ue.addColorStop(0,`rgba(255,255,255,${Ve})`),Ue.addColorStop(.45,`rgba(255,255,255,${Ve*.55})`),Ue.addColorStop(1,"rgba(255,255,255,0)"),x.fillStyle=Ue,x.beginPath(),x.moveTo(0,0),x.lineTo(Math.cos(Pe-it)*we,Math.sin(Pe-it)*we),x.lineTo(Math.cos(Pe+it)*we,Math.sin(Pe+it)*we),x.closePath(),x.fill()}const re=x.createRadialGradient(0,0,150,0,0,250);re.addColorStop(0,"rgba(255,255,255,0)"),re.addColorStop(.22,"rgba(255,255,255,0.10)"),re.addColorStop(1,"rgba(255,255,255,0)"),x.globalCompositeOperation="lighter",x.fillStyle=re,x.beginPath(),x.arc(0,0,250,0,6.2832),x.fill();const V=new uo(C);return V.colorSpace=Jn,V})(),$n=C=>{const x=new wt(new wn(1,1),new _n({map:vn,color:0,transparent:!0,blending:Wn,depthWrite:!1}));return x.position.set(0,0,-.3),x.renderOrder=13,x.visible=!1,C.add(x),x},es={pay:$n(zt),recv:$n(dt)};yield"the ring of chained blocks";const Sn=new Cs;Sn.position.copy(Es(0,Ys,.34)),s.add(Sn);const ci=18,Qt=.93,Ui=o0(t,!1),ts=new ls(1,1,1),ms=new Float32Array(ci*4);ts.setAttribute("aColor",new jn(ms,4));const ni=new Hn(ts,Ui,ci);ni.frustumCulled=!1,Sn.add(ni);const Os=new Kr(.034,.0075,6,18),ii=new Hn(Os,new _n({color:new Ce(.9,.95,1)}),ci*2);ii.instanceColor=new jn(new Float32Array(ci*2*3),3),ii.frustumCulled=!1,Sn.add(ii);const ns=D(new Ce(.55,.75,1),2.5,2.5,13);ns.position.z=-.2,Sn.add(ns);const Si=D(new Ce(.9,.95,1),.9,.9,13);Si.position.z=-.1,Sn.add(Si);const ko=(()=>{const C=document.createElement("canvas");C.width=256,C.height=4;const x=C.getContext("2d",ki),L=x.createLinearGradient(0,0,256,0);L.addColorStop(0,"rgba(255,255,255,0)"),L.addColorStop(.2,"rgba(255,255,255,0.7)"),L.addColorStop(.5,"rgba(255,255,255,1)"),L.addColorStop(.8,"rgba(255,255,255,0.7)"),L.addColorStop(1,"rgba(255,255,255,0)"),x.fillStyle=L,x.fillRect(0,0,256,4);const re=new uo(C);return re.colorSpace=Jn,re})(),_i=(C,x)=>{const L=new wt(new wn(C,x),new _n({map:ko,color:new Ce(.7,.85,1).multiplyScalar(.55),transparent:!0,blending:Wn,depthWrite:!1}));return L.renderOrder=13,L},ai=_i(xe?3:3.3,.008),Li=_i(xe?2.3:2.5,.008);Li.rotation.z=Math.PI/2,ai.position.z=Li.position.z=-.12,Sn.add(ai,Li);const yo=document.createElement("canvas");yo.width=yo.height=256;const Bs=new uo(yo);Bs.colorSpace=Jn,Bs.anisotropy=8;const P=C=>{const x=yo.getContext("2d",ki);x.clearRect(0,0,256,256),x.beginPath(),x.arc(128,128,118,0,6.2832),x.fillStyle=C?"#2a3a55":"#1c2738",x.fill(),x.lineWidth=5,x.strokeStyle=C?"rgba(210,235,255,0.95)":"rgba(170,200,235,0.55)",x.stroke(),x.strokeStyle="#f2f7ff",x.fillStyle="#f2f7ff",x.lineWidth=13,x.lineCap="round",x.lineJoin="round";const L=(re,V)=>{x.beginPath(),x.moveTo(128-52*V,re),x.lineTo(128+48*V,re),x.stroke(),x.beginPath(),x.moveTo(128+52*V,re),x.lineTo(128+24*V,re-24),x.lineTo(128+24*V,re+24),x.closePath(),x.fill()};L(101,1),L(156,-1),Bs.needsUpdate=!0};P(!1);const j=new wt(new cc(xe?.29:.215,48),new _n({map:Bs,transparent:!0}));if(j.position.z=.06,j.renderOrder=14,Sn.add(j),l.flip=j,xe){const C=new wt(new cc(.5,24),new _n);C.visible=!1,C.position.z=.07,Sn.add(C),l.flip=C}yield"cube streams pay coin  ring  receive coi";const k=44,T=.804,F=[],z=new Ta(1,1,1,2,.085),q=Object.fromEntries(Dn.map(C=>[C.key,new jr({color:new Ce(C.cube.color),metalness:C.cube.metalness,roughness:C.cube.roughness,envMap:C.room==="warm"?r:o,envMapIntensity:.55,emissive:new Ce(C.cube.emissive),emissiveIntensity:C.cube.emissiveIntensity})])),ie=()=>{const C=new Hn(z,q[Dn[0].key],k);return C.frustumCulled=!1,s.add(C),{m:C}},oe=ie(),Ee=ie(),Ae=Co(77),rt=Array.from({length:k},(C,x)=>({o:(Ae(),x*.6180339887%1),j1:Ae()-.5,j2:Ae()-.5,s:.6+Ae()*.7,r:Ae()*6.28}));yield"the swap key";const ze=2.72,lt=.58,Nt=1.14,Pt=.46,vt=xe?zi.keyScale:1,Ut=lr+.1+lt*vt/2,De=new Cs;De.position.set(d.x,Ut,d.z),De.scale.setScalar(vt),s.add(De);const xn=new Ta(ze,lt,Nt,8,.115);{const C=xn.attributes.position,x=xn.attributes.normal;xn.setAttribute("aOrig",new xi(new Float32Array(C.array),3)),xn.setAttribute("aN0",new xi(new Float32Array(x.array),3));for(let L=0;L<C.count;L++){const re=(C.getY(L)+lt/2)/lt,V=C.getX(L)*(1-.11*re),K=C.getZ(L)*(1-.17*re);C.setXYZ(L,V,C.getY(L)-re*K*Pt,K);const Pe=x.getX(L),we=x.getY(L),it=x.getZ(L)+Pt*re*x.getY(L),Ve=Math.hypot(Pe,we,it)||1;x.setXYZ(L,Pe/Ve,we/Ve,it/Ve)}C.needsUpdate=!0,x.needsUpdate=!0,xn.computeBoundingSphere(),xn.computeBoundingBox()}const pt={tBlurSoft:c.tBlurSoft,uRes:c.uRes,uHover:{value:0},uPress:{value:0},uTime:c.uTime,uCharge:{value:0},uHalf:{value:new I(ze/2,lt/2,Nt/2)},uBack:{value:0},uGlowCol:{value:new Ce(.3,.52,.85)},uTint:{value:0},uWarm:{value:0},uGlass:{value:Ri.keyGlass}},In=new Ce(.3,.52,.85),Ht=new Ce(.16,.8,.5),Bn=new Ce(.95,.58,.16),un=new wt(xn,new bn({uniforms:pt,vertexShader:FT,fragmentShader:NT}));De.add(un),l.swap=un;const xt=document.createElement("canvas");xt.width=1024,xt.height=384;const Kt=new uo(xt);Kt.colorSpace=Jn,Kt.anisotropy=8;let Nn="";const et=C=>{if(C===Nn)return;Nn=C;const x=xt.getContext("2d",ki);x.clearRect(0,0,1024,384),x.textAlign="center",x.textBaseline="middle",x.fillStyle="#14223c";let L=-1;if(xe&&C.length>16){let re=1e9;for(let V=0;V<C.length;V++)C[V]===" "&&Math.abs(V-C.length/2)<re&&(re=Math.abs(V-C.length/2),L=V)}if(L>0){const re=C.slice(0,L),V=C.slice(L+1),K=Math.min(zo(x,re,700,138,900),zo(x,V,700,138,900));x.font=`700 ${K}px ${An}`,x.fillText(re,512,192-K*.55),x.fillText(V,512,192+K*.58)}else{const re=zo(x,C,700,250,940);x.fillText(C,512,192+re*.03)}Kt.needsUpdate=!0},en=new wt(new wn(2.14,.8025),new _n({map:Kt,transparent:!0,depthWrite:!1}));en.rotation.x=-Math.PI/2+Math.atan(Pt),en.position.set(0,lt/2+.008,0),en.renderOrder=15,De.add(en);const $=ze+.34,ke=Nt+.3;b.uKeyHalf.value.set($*vt/2,ke*vt/2);const We=new wt(new Ta($,.1,ke,5,.045),new jr({color:263948,metalness:.9,roughness:.32,envMap:o,envMapIntensity:.55}));We.position.set(d.x,lr+.05,d.z),We.scale.set(vt,1,vt),s.add(We);const at=document.createElement("canvas");at.width=1024,at.height=512;{const C=at.getContext("2d",ki);C.strokeStyle="rgba(190,225,255,0.9)",C.lineWidth=3,C.shadowColor="rgba(120,200,255,1)",C.shadowBlur=10;for(let x=-6;x<=6;x++){if(x===0)continue;const L=512+x*40,re=512+x*62+Math.sign(x)*60;C.beginPath(),C.moveTo(L,0),C.lineTo(L,150+Math.abs(x)*14),C.lineTo(re,300+Math.abs(x)*14),C.lineTo(re,512),C.stroke(),C.beginPath(),C.arc(L,150+Math.abs(x)*14,4,0,6.2832),C.fillStyle="rgba(220,240,255,1)",C.fill()}}const ut=new uo(at);ut.colorSpace=Jn,ut.anisotropy=8;const Xt=new wt(new wn(3.2,1.6),new _n({map:ut,transparent:!0,blending:Wn,depthWrite:!1,color:new Ce(.5,.7,.9)}));Xt.rotation.x=-Math.PI/2,Xt.position.set(d.x,lr+.006,d.z+1.72*vt),Xt.scale.setScalar(vt),Xt.renderOrder=5,s.add(Xt);const pi=new ls(1,1,1),mi=new Float32Array(4);pi.setAttribute("aColor",new jn(mi,4));const Ti=new Hn(pi,Ui,1);Ti.frustumCulled=!1,Ti.renderOrder=20,s.add(Ti);const is=D(new Ce(1,1,1),1,1,21);is.material.depthTest=!1,s.add(is),yield"outoffocus cubes close to the camera dep";const Un=(C,x,L,re,V)=>{const Pe=document.createElement("canvas");Pe.width=Pe.height=256;const we=Pe.getContext("2d",ki);we.translate(256/2,256/2),we.rotate(re);const it=256*.25,Ve=[];for(let Wt=0;Wt<6;Wt++){const Vt=Math.PI/6+Wt*Math.PI/3;Ve.push([Math.cos(Vt)*it,Math.sin(Vt)*it])}const Ue=(Wt,Vt)=>{we.fillStyle=Vt,we.strokeStyle=Vt,we.lineWidth=1.5,we.beginPath(),we.moveTo(0,0),Wt.forEach(fn=>we.lineTo(Ve[fn][0],Ve[fn][1])),we.closePath(),we.fill(),we.stroke()};Ue([3,4,5],C),Ue([1,2,3],x),Ue([5,0,1],L);const St=document.createElement("canvas");St.width=St.height=256;const Tt=St.getContext("2d",ki);if("filter"in Tt)Tt.filter="blur("+V+"px)",Tt.drawImage(Pe,0,0);else{const Wt=Math.max(8,Math.round(256/(V*1.6))),Vt=document.createElement("canvas");Vt.width=Vt.height=Wt,Vt.getContext("2d",ki).drawImage(Pe,0,0,Wt,Wt),Tt.imageSmoothingEnabled=!0,Tt.imageSmoothingQuality="high",Tt.drawImage(Vt,0,0,256,256)}const Et=new uo(St);return Et.colorSpace=Jn,Et},kr=(xe?[{tex:Un("#cfc2aa","#5d554b","#232429",.42,7),nx:-1.04,ny:.3,h:.08,d:2.2,ph:.3,spin:1},{tex:Un("#6088c8","#2a4575","#0c162c",-.3,6),nx:1.05,ny:-.47,h:.092,d:2.2,ph:1.9,spin:-1},{tex:Un("#d6c5a2","#7b6b52","#34312d",.9,3),nx:-.92,ny:.765,h:.03,d:3.2,ph:4,spin:1}]:[{tex:Un("#cfc2aa","#5d554b","#232429",.42,7),nx:-.624,ny:.735,h:.27,d:2.2,ph:.3,spin:1},{tex:Un("#6088c8","#2a4575","#0c162c",-.3,6),nx:.955,ny:.6,h:.36,d:2.2,ph:1.9,spin:-1},{tex:Un("#d6c5a2","#7b6b52","#34312d",.9,3),nx:.806,ny:.356,h:.085,d:3.2,ph:4,spin:1}]).map(C=>{const x=new wt(new wn(1,1),new _n({map:C.tex,transparent:!0,depthTest:!1,depthWrite:!1,opacity:.95}));return x.renderOrder=40,x.frustumCulled=!1,x.userData.noHaze=!0,s.add(x),{...C,mesh:x}});yield"the way in cubes the visitor flies past";const no={warm:[Un("#d9c9a8","#6f6250","#2a2826",.3,4),Un("#cdbb96","#5a5044","#211f20",-.62,6)],cool:[Un("#6f97d6","#2f4d84","#0e1930",-.25,4),Un("#5c84c4","#263f70","#0b1428",.7,6)]},Ms=Co(41077),Rl=Array.from({length:14},(C,x)=>{const L=x%2?1:-1,re=Ms()<.5?1:0,V=(x>>1)%2===0,K=new wt(new wn(1,1),new _n({map:no[L<0?"warm":"cool"][re],transparent:!0,depthTest:!1,depthWrite:!1,opacity:0}));return K.renderOrder=41,K.frustumCulled=!1,K.visible=!1,K.userData.noHaze=!0,s.add(K),{mesh:K,x:L*(2.9+Ms()*1.9)*(xe?.5:1),y:(V?2+Ms()*2:-1.8+Ms()*1.7)+(xe?ar.y:0),z:17+x*4.4+Ms()*2.2+(xe?ar.z-9:0),size:.8+Ms()*.5,ph:Ms()*6.28,spin:(.25+Ms()*.5)*(Ms()<.5?-1:1)}});yield"the citys haze over the display seen fro";const Rt={uSkyTop:t.uSkyTop,uMist:t.uMist,uGlow:t.uGlow,uFogDensity:t.uFogDensity,uFloorY:t.uFloorY,uHaze:{value:0},uProjInv:{value:new gn},uCamWorld:{value:new gn}},Je=new wt(new wn(2,2),new bn({uniforms:Rt,depthTest:!1,depthWrite:!1,transparent:!0,stencilWrite:!0,stencilFunc:T1,stencilRef:1,stencilWriteMask:0,vertexShader:`uniform mat4 uProjInv; uniform mat4 uCamWorld; varying vec3 vDir;
      void main(){ vec4 p = uProjInv * vec4(position.xy, 0.5, 1.0); vDir = mat3(uCamWorld) * (p.xyz / p.w); gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`precision highp float; uniform float uHaze; varying vec3 vDir; ${ur}
      void main(){ gl_FragColor = vec4(skyColor(normalize(vDir)), uHaze); }`}));Je.frustumCulled=!1,Je.renderOrder=39,Je.visible=!1,Je.userData.noHaze=!0,s.add(Je);const Gt=C=>C.traverse(x=>{if(!(!x.material||x.userData.noHaze))for(const L of Array.isArray(x.material)?x.material:[x.material])L.blending!==Wn&&(L.stencilWrite=!0,L.stencilRef=1,L.stencilFunc=Qd,L.stencilZPass=S1)});yield"the way of the test coins from the seale";const gt=xe?{w1:[-1.3,js+Mo/2-.5,.7],w2:[-1.55,js+R-.2,2.5],w3:[.3,js+R+1.3,3.3],chipDist:ar.z-4.4,big:.3,small:.09,turns:1,streaks:3,rush:.6}:{w1:[-1.5,2.7,.5],w2:[-1.75,.62,2.6],w3:[.2,1.5,3.3],chipDist:4.6,big:.3,small:.09,turns:1,streaks:3,rush:.6},jt=[new I,new I(...gt.w1),new I(...gt.w2),new I(...gt.w3),new I],an=(C,x,L,re,V)=>.5*(2*x+(-C+L)*V+(2*C-5*x+4*L-re)*V*V+(-C+3*x-3*L+re)*V*V*V),Ei=(C,x)=>{const L=Math.min(3,Math.floor(C)),re=C-L,V=jt[Math.max(0,L-1)],K=jt[L],Pe=jt[L+1],we=jt[Math.min(4,L+2)];return x.set(an(V.x,K.x,Pe.x,we.x,re),an(V.y,K.y,Pe.y,we.y,re),an(V.z,K.z,Pe.z,we.z,re))},Ai=48,gi=new Float32Array(Ai+1),na=new I,Pl=new I,Qh=()=>{gi[0]=0,Ei(0,na);for(let C=1;C<=Ai;C++)Ei(4*C/Ai,Pl),gi[C]=gi[C-1]+Pl.distanceTo(na),na.copy(Pl)},ia=(C,x,L=0)=>{C=Qe(C);const re=Ie(C,1-(1-C)*(1-C),gt.rush)*gi[Ai];let V=0;for(;V<Ai-1&&gi[V+1]<re;)V++;Ei(4*(V+Qe((re-gi[V])/Math.max(1e-6,gi[V+1]-gi[V])))/Ai,x);const K=Math.sin(C*Math.PI)*.07;return x.x+=Math.sin(L*2.4)*K,x.y+=Math.cos(L*1.7)*K,x},ss=C=>Ie(gt.small,gt.big,le(0,.42,C))*Ie(1,gt.small/gt.big,le(.7,.97,C))*le(0,.05,C)*(1-le(.955,1,C)),By=(()=>{const L=new Uint8Array(4096);for(let V=0;V<16;V++)for(let K=0;K<64;K++){const Pe=Math.pow(K/63,1.7)*Math.exp(-Math.pow((V-7.5)/2.6,2))*(1-le(.9,1,K/63)*.5),we=(V*64+K)*4,it=Math.round(255*Pe);L[we]=it,L[we+1]=it,L[we+2]=it,L[we+3]=255}const re=new Ih(L,64,16,Qs);return re.magFilter=Ni,re.minFilter=Ni,re.needsUpdate=!0,re})(),ef=5*gt.streaks,io=new Hn(new wn(1,1),new _n({map:By,transparent:!0,blending:Wn,depthWrite:!1}),ef);io.instanceColor=new jn(new Float32Array(ef*3),3),io.frustumCulled=!1,io.renderOrder=19,io.count=0,io.visible=!1,s.add(io);const tf=new I,nf=new I,Zp=new ks,zy=new I(0,0,1),Io=new gn,tn=new I,ui=new I,Fo=new ks,No=new I,Fa=new bs,Gy=new I,Ir=new Ce,sf=new Ce(1,1,1),Jp=new bs(0,0,0,"ZYX"),of=new Ce(0,0,0);new I(0,0,1);const Vy=(C,x,L,re,V,K,Pe,we=0)=>{const it=xe?Ie(x,re,C)+Math.sin(C*Math.PI)*K:Ie(x,re,C),Ve=xe?Ie(L,V,C):Ie(L,V,C)+Math.sin(C*Math.PI)*K;return Es(it/Kn,Ve,.36+Math.sin(C*Math.PI)*(.1+we),Pe)},Hy=["payLabel","payAmount","payName","recvLabel","recvAmount","recvName","rate","impact","fee","barsL","barsR"],Wy=new Set(["rate","impact","fee"]),$y=se.mat.color.r,Qp=ai.material.color.clone(),Xy={swap:1,pools:0,activity:0},zs={listDim:.38,listFrost:.7,listSoft:.35,listDark:.25,poolDim:.12,poolFrost:.45,poolSoft:.2,poolDark:.15,blockDim:.62,blockSoft:.85,blockDark:.62,blockStage:.7,blockKey:.8},rf=.1,em=.04,tm=[[.92,Vo+sh],[.979,Vo+.0305],[.988,Vo+.028],[.995,Vo+.021],[.9995,Vo+.009],[1.0005,Vo-.014]],nm=Array.from({length:48},(C,x)=>[Math.cos(x/48*Math.PI*2),Math.sin(x/48*Math.PI*2)]),af=(Kn-rf)*(Kn-rf),im=(C,x)=>C<=-x?0:C>=x?C:(C+x)*(C+x)/(4*x),sm=(C,x,L)=>{const re=Math.cos(x),V=Math.sin(x),K=Math.cos(C),Pe=Math.sin(C);let we=0;for(const[it,Ve]of tm)for(const[Ue,St]of nm){const Tt=it*Ue,Et=it*St*Pe;for(let Wt=-1;Wt<=1;Wt+=2){const Vt=Wt*Ve,fn=L*(Tt*re+Vt*V),sn=L*(Et+(Vt*re-Tt*V)*K),Bt=Kn-sn-Math.sqrt(af-fn*fn);Bt>we&&(we=Bt)}}return we};let Wc=0;const om=(C,x,L,re,V,K,Pe,we)=>{const it=Math.cos(L),Ve=Math.sin(L),Ue=Math.cos(V),St=Math.sin(V),Tt=Math.cos(re),Et=Math.sin(re),Wt=Pe,Vt=we-Kn,fn=Wt*Wt+Vt*Vt-af;let sn=1/0,Bt=1/0;Wc=0;for(const[Xn,zn]of tm)for(const[hi,qn]of nm){const ei=Xn*hi,Yn=Xn*qn*Et;for(let Hi=-1;Hi<=1;Hi+=2){const gs=Hi*zn,Uo=K*(ei*Ue+gs*St),Wi=K*(Yn+(gs*Ue-ei*St)*Tt),Gs=C+Uo*it-Wi*Ve-Pe,Fr=x+Uo*Ve+Wi*it-we,Na=Wt*Gs+Vt*Fr,sa=Gs*Gs+Fr*Fr,oa=Na*Na-sa*fn;if(oa<0)return-1;const kl=(Math.sqrt(oa)-Na)/sa;kl<sn&&(sn=kl),oa<Bt*sa&&(Bt=oa/sa)}}return Wc=Kn-rf-Math.sqrt(Math.max(0,af-Bt)),sn},$c=(C,x,L,re,V,K,Pe,we,it,Ve)=>{const Ue=C.pose;Ue.on=!0,Ue.a=x,Ue.y=L,Ue.off=re,Ue.turn=V,Ue.s=K,Ue.sway=Pe,Ue.ph=we,Ue.spin=it,Ue.k=Ve},Ll={};if(xe){const C=x=>{const L=x.geometry.getAttribute("position"),re=L.count/2-1;return{mesh:x,end:{x:L.getX(re),y:(L.getY(re)+L.getY(L.count-1))/2,z:L.getZ(re)},edge:null}};Ll.receipt=Ll.explorer={mesh:be.mesh,end:Ze,edge:pe.w/2},Ll["payAmount.off"]=C(_e.payAmount.mesh),Ll["recvAmount.off"]=C(_e.recvAmount.mesh)}const Dl={scene:s,hits:l,U:c,P:_e,FLY:gt,flyW:jt,glassU:U,stageU:b,keyU:pt,env:o,envWarm:r,envSilver:a,envChoose:At,buildChooseRoom:yt,chooseRoom:Mg,keyGroup:De,ring:Sn,holderA:zt,holderB:dt,bokeh:kr,coins:Mt,coinOf:O,ringCentre:Sn.position,coinApos:N,coinBpos:M,streams:[oe.m,Ee.m],restY:xe?ar.y:.05,tips:Ll,pics:{},picsN:0,drawStatic(){B(),Me()},resize(C,x){c.uRes.value.set(C,x)},addCoin(C,x){const L=O[C];return!L||L.coin?!1:(L.coin=ET(x,Ot(L.def.room)),L.maps=x,L.mount.add(L.coin),Gt(L.coin),!0)},hasCoin:C=>!!(O[C]&&O[C].coin),warm(C){const x=O[C];if(x&&x.maps)for(const L of["normal","orm","color"])n.initTexture(x.maps[L])},fineGrid(C){const x=O[C];x&&x.coin&&(x.coin.userData.setDetail(!0),x.coin.userData.setDetail(!1))},thumbs(C=96,x=null){const L=C*2,re={},V=document.createElement("canvas");V.width=V.height=L;const K=V.getContext("2d",ki),Pe=document.createElement("canvas");Pe.width=Pe.height=C;const we=Pe.getContext("2d",ki),it=new go(L,L,{type:fo,depthBuffer:!0}),Ve=new Qr;Ve.add(u.clone(),p.clone(),new Ym(1714756,.6));const Ue=new Uc(-1.04,1.04,1.04,-1.04,.1,20);Ue.position.set(0,0,6),Ue.lookAt(0,0,0),Ue.updateMatrixWorld();const St=new Float32Array(L*L*4),Tt=K.createImageData(L,L),Et=Tt.data,Wt=Bt=>Math.min(1,Math.max(0,Bt*(2.51*Bt+.03)/(Bt*(2.43*Bt+.59)+.14))),Vt=n.getRenderTarget(),fn=n.getClearColor(new Ce),sn=n.getClearAlpha();for(const Bt of Mt){if(!Bt.coin||x&&!x.includes(Bt.key))continue;let Xn=!1;try{Ve.add(Bt.coin),Bt.coin.position.set(0,0,0),Bt.coin.rotation.set(0,0,0),Bt.coin.scale.setScalar(1),Bt.coin.userData.setLight(At[Bt.def.room],Ri.chEnv,0,Ri.chFall),Bt.coin.userData.fit(Ue,0),n.setRenderTarget(it),n.setClearColor(0,0),n.clear(),n.render(Ve,Ue),St.fill(0),n.readRenderTargetPixels(it,0,0,L,L,St);let qn=0;for(let ei=0;ei<L;ei++)for(let Yn=0;Yn<L;Yn++){const Hi=((L-1-ei)*L+Yn)*4,gs=(ei*L+Yn)*4,Uo=St[Hi+3];for(let Wi=0;Wi<3;Wi++)Et[gs+Wi]=Math.round(255*Math.pow(Wt(St[Hi+Wi]),1/2.2));Et[gs+3]=Math.round(255*Math.min(1,Math.max(0,Uo))),Uo>.5&&qn++}Xn=qn>L*L*.3,Xn&&K.putImageData(Tt,0,0)}catch(qn){console.warn("coin pictures: "+qn.message)}if(Bt.mount.add(Bt.coin),!Xn){K.clearRect(0,0,L,L),K.save(),K.beginPath(),K.arc(L/2,L/2,L*.48,0,Math.PI*2),K.clip(),K.fillStyle=Kf(jf(Bt.def.bar)),K.fillRect(0,0,L,L);const qn=Bt.maps&&Bt.maps.color.image;qn&&Bt.maps.flipped&&(K.translate(0,L),K.scale(1,-1)),qn&&K.drawImage(qn,L*.06,L*.06,L*.88,L*.88),K.restore()}we.clearRect(0,0,C,C),we.imageSmoothingQuality="high",we.drawImage(V,0,0,C,C),re[Bt.key]=Pe.toDataURL("image/png");const zn=document.createElement("canvas");zn.width=zn.height=L;const hi=zn.getContext("2d",ki);hi.drawImage(V,0,0);try{const qn=hi.getImageData(0,0,L,L),ei=qn.data;for(let Yn=0;Yn<ei.length;Yn+=4){if(!ei[Yn+3])continue;const Hi=ei[Yn]/255,gs=ei[Yn+1]/255,Uo=ei[Yn+2]/255,Wi=.2126*Hi+.7152*gs+.0722*Uo;for(let Gs=0;Gs<3;Gs++){const Fr=Math.min(1,Math.max(0,Wi+(ei[Yn+Gs]/255-Wi)*Eg.rich));ei[Yn+Gs]=Math.round(255*Math.pow(Fr,Eg.deep))}}hi.putImageData(qn,0,0)}catch{}Dl.pics[Bt.key]=zn,Dl.picsN++}return n.setRenderTarget(Vt),n.setClearColor(fn,sn),it.dispose(),re},update(C,x,L){c.tWorld.value=e.worldTexture,c.tBlur.value=e.glassTexture,c.tBlurSoft.value=e.glassTextureSoft;const re=Pn[x.payCoin],V=Pn[x.recvCoin],K=x.chooser||null,Pe=K?K.K:0,we=le(0,.45,Pe),it=le(.55,1,Pe),Ve=x.tab||Xy,Ue=le(.55,1,Ve.swap),St=x.blockK?ri(x.blockK):0,Tt=1-le(0,.35,x.blockK||0),Et=Math.max(we,1-Ue),Wt=x.pool?x.pool.move:0,Vt=x.pool?x.pool.k:0,fn=(x.readAlpha??1)*(1-Et);x.payHint?Y(_e.payLabel,x.payHint):je(_e.payLabel,"You pay"),je(_e.recvLabel,"You receive"),Se(_e.payAmount,x.payText,re,x.caret,1,!!x.editing),Se(_e.recvAmount,x.recvText,V,!1,x.recvAlpha??1),me(_e.payName,x.payName,re),me(_e.recvName,x.recvName,V),_e.rate.draw((G,te,st)=>{G.textBaseline="middle";const tt=[[`1 ${x.paySym}`,re.ink],[" = ","rgba(226,238,255,0.8)"],[`${x.rateText} ${x.recvSym}`,V.ink]];let Lt=st*.66,It=0;G.font=`500 ${Lt}px ${An}`,tt.forEach(([yn])=>It+=G.measureText(yn).width),It>te*.96&&(Lt*=te*.96/It,G.font=`500 ${Lt}px ${An}`,It=te*.96);let ln=te/2-It/2;G.textAlign="left",tt.forEach(([yn,dn])=>{G.fillStyle=dn,G.shadowColor=dn,G.shadowBlur=st*.12,G.fillText(yn,ln,st/2),ln+=G.measureText(yn).width}),G.shadowBlur=0},x.paySym+x.rateText+x.recvSym);const sn=(G,te,st)=>G.draw((tt,Lt,It)=>{tt.textBaseline="middle",tt.font=`400 ${It*.62}px ${An}`;const ln=tt.measureText(te+" ").width;tt.font=`500 ${It*.62}px ${An}`;const yn=tt.measureText(st).width;let dn=Lt/2-(ln+yn)/2;tt.textAlign="left",tt.font=`400 ${It*.62}px ${An}`,tt.fillStyle="rgba(205,220,240,0.78)",tt.fillText(te+" ",dn,It/2),tt.font=`500 ${It*.62}px ${An}`,tt.fillStyle="rgba(240,247,255,0.98)",tt.fillText(st,dn+ln,It/2)},te+st);xe?_e.impact.draw((G,te,st)=>{G.textBaseline="middle",G.textAlign="left";const tt=[["Price impact ",400,"rgba(205,220,240,0.78)"],[x.impactText,500,"rgba(240,247,255,0.98)"],["   ·   ",400,"rgba(205,220,240,0.55)"],["Fee ",400,"rgba(205,220,240,0.78)"],[x.feeText,500,"rgba(240,247,255,0.98)"]];let Lt=st*.64;const It=()=>tt.reduce((dn,[Gn,Ft])=>(G.font=`${Ft} ${Lt}px ${An}`,dn+G.measureText(Gn).width),0);let ln=It();ln>te*.97&&(Lt*=te*.97/ln,ln=It());let yn=te/2-ln/2;for(const[dn,Gn,Ft]of tt)G.font=`${Gn} ${Lt}px ${An}`,G.fillStyle=Ft,G.fillText(dn,yn,st/2),yn+=G.measureText(dn).width},"pf|"+x.impactText+"|"+x.feeText):(sn(_e.impact,"Price impact",x.impactText),sn(_e.fee,"Fee",x.feeText));const Bt=(G,te,st,tt)=>G.draw((Lt,It,ln)=>{const dn=It/11;for(let Gn=0;Gn<11;Gn++){const li=(.18+.82*Math.pow(mT(st+(x.beat-(10-Gn))*1.37),1.6))*ln*.92;Lt.fillStyle=Kf(te,.3+.6*(Gn/10)*(Gn===10?1.2:1)),Lt.fillRect(Gn*dn+dn*.2,ln-li,dn*.6,li)}Lt.fillStyle=Kf(te,.5),Lt.fillRect(0,ln-2,It,2)},"bars"+x.beat+tt);Bt(_e.barsL,jf(re.bar),11.3,x.payCoin),Bt(_e.barsR,jf(V.bar),47.9,x.recvCoin);const Xn=x.detailAlpha??1,zn=x.infoAlpha??0,hi=(x.receiptAlpha??0)*(1-Et),qn=x.fail?x.fail.k*(1-we)*Tt:0,ei=x.limit?x.limit.k*(1-Et):0,Yn=Math.max(x.fail?x.fail.back??x.fail.k:0,x.limit?x.limit.back:0)*(1-we);x.cardBack=Yn;for(const G of Hy){const te=fn*(Wy.has(G)?Xn:1)*(G==="impact"||xe&&G==="rate"?1-hi:G==="barsL"||G==="barsR"?(xe?1:1-.94*hi)*(1-Yn):1);_e[G].mat.opacity=te,_e[G].mesh.visible=te>.004}_e.info.mat.opacity=fn*zn*(1-hi),_e.info.mesh.visible=fn*zn*(1-hi)>.004,_e.info.mesh.visible&&je(_e.info,x.infoText||"");const Hi=ox(x);if(xe?_e.mode.draw((G,te,st)=>{G.textAlign="center",G.textBaseline="middle";let tt=st*.72;const Lt=.2,It=()=>(G.font=`700 ${tt}px ${An}`,G.letterSpacing=`${(tt*Lt).toFixed(1)}px`,G.measureText(Hi).width);let ln=It();ln>te*.98&&(tt*=te*.98/ln,ln=It()),G.fillStyle=x.practice===!1&&!x.wrong?"rgba(120,246,190,0.95)":"rgba(255,198,112,0.95)",G.fillText(Hi,te/2+tt*Lt*.5,st/2+st*.03),G.letterSpacing="0px",U.uGap.value=ln/te*he.mode.w/2+.16},Hi):_e.mode.draw((G,te,st)=>{G.textAlign="center",G.textBaseline="middle",G.font=`700 ${st*.7}px ${An}`,G.letterSpacing=`${(st*.3).toFixed(1)}px`,G.fillStyle=x.practice===!1&&!x.wrong?"rgba(120,246,190,0.95)":"rgba(255,198,112,0.95)",G.fillText(Hi,te/2+st*.15,st/2+st*.04),G.letterSpacing="0px"},Hi),_e.mode.mat.opacity=.9*(1-.5*Pe)*Tt,be.mesh.visible=hi>.01,be.mesh.visible){qe(x.receiptTitle||"",x.receiptSub||"",x.receiptLink?"View on explorer":null,!!x.linkHover);const G=1-(1-hi)*(1-hi);be.mesh.position.set(0,pe.y-.07*(1-G),pe.z),be.mesh.quaternion.copy(L.quaternion),be.mesh.scale.setScalar((.96+.04*G)*pe.s),be.u.uAlpha.value=hi,be.u.uWash.value.copy(x.receiptWash??of)}const gs=fn*Xn*(x.settingsHover||ei>.01?1:.74)*(1-.6*(x.fail?Yn:0));if(_e.settings.mat.opacity=gs,_e.settings.mesh.visible=gs>.004,_e.settings.mesh.visible&&$e(!!x.settingsHover||ei>.01),Ge.mesh.visible=ei>.01,Ge.mesh.visible){Mn(x.limit);const G=1-(1-ei)*(1-ei);Ge.mesh.position.set(0,Be.y-.09*(1-G),Be.z),Ge.mesh.quaternion.copy(L.quaternion),Ge.mesh.scale.setScalar((.95+.05*G)*kt),Ge.u.uAlpha.value=Math.min(1,ei*1.2)}if(Te.mesh.visible=qn>.01,Te.mesh.visible){ue(x.fail,!!x.retryHover);const G=1-(1-qn)*(1-qn);Te.mesh.position.set(0,H.y-.09*(1-G),H.z),Te.mesh.quaternion.copy(L.quaternion),Te.mesh.scale.setScalar((.95+.05*G)*kt),Te.u.uAlpha.value=Math.min(1,qn*1.2)}for(const G of Mt)G.pose.on=!1,G.pose.free=!1,G.pose.lightTurn=null,G.pose.tilt=0,G.pose.env=0,G.pose.hold=0,G.slot.yaw=G.slot.camA*Ri.chTurn,G.slot.turn=G.slot.yaw+G.slot.a;const Uo=x.flipU??-1;if(K)for(const G of Mt){const te=K.each[G.i],st=G.key===x.payCoin?"pay":G.key===x.recvCoin?"recv":null,tt=G.slot,Lt=1+(.12*(K.markW[G.key]||0)+.06*(K.hoverW[G.key]||0))*te;if(st){const It=mt[st],ln=Math.sin(Math.PI*te);$c(G,Ie(It.a,tt.a,te),Ie(It.y,tt.y,te)+.2*ln,Ie(.42,tt.off,te)+.45*ln,Ie(It.turn,tt.turn,te)+te*Math.PI*2*(st==="pay"?1:-1),Ie(ve,He.r,te)*Lt,Ie(1,.4,te),Ie(It.ph,tt.ph,te),0,te),G.pose.tilt=Ie(It.tilt,tt.tilt,te),G.pose.env=It.env}else te>.002&&($c(G,tt.a,tt.y,tt.off,tt.turn+(1-te)*1.5,He.r*te*Lt,.4,tt.ph,0,1),G.pose.tilt=tt.tilt)}else for(const G of["pay","recv"]){const te=mt[G],st=G==="pay"?1:-1;let tt=O[G==="pay"?x.payCoin:x.recvCoin],Lt=te.a,It=te.y,ln=.42,yn=te.turn,dn=ve,Gn=te.ph,Ft=te.tilt,li=te.env;const Zt=x.turn&&x.turn[G];if(Uo>=0){const pn=mt[G==="pay"?"recv":"pay"],Ln=ri(Uo),Vs=Math.sin(Math.PI*Ln);xe?(Lt=st*(.8/Kn)*Vs,It=Ie(pn.y,te.y,Ln),Ft=Ie(pn.tilt,te.tilt,Ln),li=Ie(pn.env,te.env,Ln)):(Lt=Ie(pn.a,te.a,Ln),It+=st*.78*Vs),ln+=.55*Vs,yn=Ie(pn.turn,te.turn,Ln)-st*Ln*Math.PI*2,dn*=1-.17*Vs,Gn=Ie(pn.ph,te.ph,Ln)}else if(Zt&&O[Zt.from]&&O[Zt.from].coin){const pn=st*ri(Zt.u)*Math.PI,Ln=-te.a+te.turn;Es(te.a,te.y,.42,tn);const Vs=L.position.x-tn.x,Ol=L.position.z-tn.z,tr=mm=>Math.sin(mm)*Vs+Math.cos(mm)*Ol>0;tr(Ln+pn)===tr(Ln)?(tt=O[Zt.from],yn+=pn):yn+=pn-st*Math.PI}const Tn=x.coinHover&&x.coinHover[G]||0,vi=x.coinTurn?(x.coinTurn[G]||0)*Math.PI:0,os=x.coinScale??1;if(os>.002){const pn=(G==="pay"?x.paySpin:x.recvSpin)??0,Ln=dn*(1+.03*Tn)*os;$c(tt,Lt,It,ln,yn+vi,Ln,1,Gn,pn,0),tt.pose.tilt=Ft,tt.pose.env=li,pn>0&&pn<1&&(tt.pose.hold=le(0,.2,pn)*(1-le(.8,1,pn)))}}let Wi=0;if(x.fly&&!K){jt[0].copy(x.flyFrom),tn.set(x.chip?x.chip[0]:.86,x.chip?x.chip[1]:.93,.5).unproject(L).sub(L.position).normalize(),jt[4].copy(L.position).addScaledVector(tn,gt.chipDist),tf.setFromMatrixColumn(L.matrixWorld,0),nf.setFromMatrixColumn(L.matrixWorld,1),Qh();for(const G of x.fly){const te=O[G.key];if(!te||!te.coin||te.pose.on)continue;const st=te.pose,tt=G.u,Lt=ss(tt);ia(tt,st.pos,G.j),st.on=!0,st.free=!0,st.s=Lt,st.sway=0,st.spin=0,st.k=0,st.ph=0;const It=Math.atan2(L.position.x-st.pos.x,L.position.z-st.pos.z),ln=.3*Math.sin(tt*5+G.j*1.3);st.turn=It+(1-ri(Qe(tt/.44)))*Math.PI*2*gt.turns*(G.j%2?-1:1)+ln,st.pitch=0,st.envTurn=2*st.turn-It,ia(tt-.03,ui,G.j),tn.copy(st.pos).sub(ui);const yn=tn.dot(tf),dn=tn.dot(nf),Gn=Math.hypot(yn,dn)/.03,Ft=Math.atan2(dn,yn),li=le(.03,.14,tt)*(1-le(.9,.985,tt))*Qe(Gn/9);if(li>.01){Zp.setFromAxisAngle(zy,Ft),Fo.copy(L.quaternion).multiply(Zp);const Zt=yn/(Gn*.03||1),Tn=dn/(Gn*.03||1);for(let vi=0;vi<gt.streaks&&Wi<ef;vi++){const os=(vi-(gt.streaks-1)/2)*.62*Lt,pn=Lt*(vi===1?3.6:2.5)*(.75+.25*Math.sin(G.j*3.1+vi*1.9)),Ln=Lt*.55+pn/2;ui.copy(st.pos).addScaledVector(tf,-Zt*Ln-Tn*os).addScaledVector(nf,-Tn*Ln+Zt*os),tn.copy(ui).sub(L.position).normalize(),ui.addScaledVector(tn,.25),No.set(pn,Lt*(vi===1?.26:.19),1),Io.compose(ui,Fo,No),io.setMatrixAt(Wi,Io),Ir.copy(te.def.poolC).lerp(sf,.3).multiplyScalar((vi===1?.95:.6)*li),io.setColorAt(Wi,Ir),Wi++}}}}io.count=Wi,io.visible=Wi>0,Wi&&(io.instanceMatrix.needsUpdate=!0,io.instanceColor.needsUpdate=!0),Yy.update(C,x,L),Ky.update(C,x,L);for(const G of Mt){const te=G.pose,st=te.on&&!!G.coin;if(G.mount.visible=st,!st)continue;if(te.free){G.mount.position.copy(te.pos),G.mount.rotation.y=0,G.coin.rotation.set(te.pitch,te.turn,0),G.coin.position.y=0,G.coin.scale.setScalar(Math.max(te.s,1e-4)),G.coin.userData.fit(L,te.s*c.uRes.value.y*.5/(Math.tan(mr.degToRad(L.fov/2))*Math.max(.1,G.mount.position.distanceTo(L.position)))),G.coin.userData.setLight(At[G.def.room],Ri.chEnv,te.envTurn,Ri.chFall);continue}const tt=Math.sin(C*.41+te.ph*2)*.04*te.sway-Ri.chPitch*te.k+te.tilt,Lt=te.turn+Math.sin(C*.55+te.ph)*.11*te.sway+te.spin*Math.PI*2;Es(te.a,te.y,te.off,tn);const It=L.position,ln=It.x-tn.x,yn=It.y-tn.y,dn=It.z-tn.z,Gn=Math.hypot(ln,yn,dn),Ft=te.off+im(Math.max(sm(tt,Lt,te.s),te.hold>0?sm(te.tilt,Math.PI/2,te.s)*te.hold:0)-te.off,em),li=(Math.cos(te.a)*dn-Math.sin(te.a)*ln)/Gn;let Zt=1,Tn=0;if(li>.25){const vi=om(tn.x,tn.z,te.a,tt,Lt,te.s,It.x,It.z),os=Wc,pn=te.hold>0?om(tn.x,tn.z,te.a,te.tilt,Math.PI/2,te.s,It.x,It.z):2,Ln=te.hold>0?Math.min(os,Wc):os;vi>0&&pn>0&&(Zt=1-im(te.hold>0?Math.max(1-vi,(1-pn)*te.hold):1-vi,em/Gn),Tn=le(.25,.55,li)*le(.6,.7,Zt)*le(0,.5,Ln))}te.sNow=te.s,te.wCam=Tn,te.share=Zt,(Tn>=1||Ft===te.off)&&(Tn<=0||Zt===1)?G.mount.position.copy(tn):(Es(te.a,te.y,Ft,ui),G.mount.position.set(Ie(ui.x,It.x-ln*Zt,Tn),Ie(ui.y,It.y-yn*Zt,Tn),Ie(ui.z,It.z-dn*Zt,Tn)),te.sNow=te.s*Ie(1,Zt,Tn)),te.moved=G.mount.position.distanceTo(tn),G.mount.rotation.y=-te.a,G.coin.rotation.set(tt,Lt,0),G.coin.position.y=Math.sin(C*.8+te.ph)*.025*te.sway*(te.sNow/te.s),G.coin.scale.setScalar(te.sNow),G.coin.userData.fit(L,te.sNow*c.uRes.value.y*.5/(Math.tan(mr.degToRad(L.fov/2))*Math.max(.1,G.mount.position.distanceTo(L.position)))),te.k>.25?G.coin.userData.setLight(At[G.def.room],Ri.chEnv,te.lightTurn??2*G.slot.yaw-G.slot.camA,Ri.chFall):G.coin.userData.setLight(Ot(G.def.room),1,te.env,0)}de.mesh.visible=it>.01,K&&(de.mat.opacity=it,de.draw((G,te,st)=>{G.textAlign="center",G.textBaseline="middle",zo(G,K.title,400,st*.64,te*.96),G.fillStyle="rgba(246,250,255,0.98)",G.shadowColor="rgba(0,0,0,0.5)",G.shadowBlur=st*.1,G.fillText(K.title,te/2,st/2),G.shadowBlur=0},K.title));for(const G of Mt){const te=Fe[G.i],st=K?K.each[G.i]:0,tt=!!K&&!!G.coin&&st>.01;if(te.card.mesh.visible=tt,te.sel.visible=tt,te.halo.visible=tt,!tt)continue;const Lt=K.markW[G.key]||0,It=K.hoverW[G.key]||0,ln=le(.55,1,st),yn=K.mark===G.key,dn=x.balances&&x.balances[G.key]||"";te.card.mesh.position.copy(G.slot.pos),te.card.mesh.position.y-=He.label,te.card.mesh.quaternion.copy(L.quaternion),te.card.mat.opacity=ln*it,te.card.draw((Ft,li,Zt)=>{Ft.textAlign="center",Ft.textBaseline="middle";const Tn=yn?Zt*.3:0,vi=zo(Ft,G.def.name,yn?500:400,Zt*.4,li*.96-Tn*1.5),os=Ft.measureText(G.def.name).width,pn=li/2-Tn*.62,Ln=dn?Zt*.27:Zt*.5;if(yn?(Ft.shadowColor="rgba(0,0,0,0.55)",Ft.shadowBlur=Zt*.08,Ft.fillStyle=G.def.ink,Ft.fillText(G.def.name,pn,Ln),Ft.shadowBlur=0):(Ft.fillStyle="rgba(240,246,255,0.96)",Ft.shadowColor="rgba(0,0,0,0.55)",Ft.shadowBlur=Zt*.08,Ft.fillText(G.def.name,pn,Ln),Ft.shadowBlur=0),yn){const Vs=pn+os/2+Tn*.95,Ol=Ln-vi*.02,tr=Tn*.42;Ft.strokeStyle=G.def.ink,Ft.lineWidth=Math.max(2,vi*.085),Ft.lineCap="round",Ft.lineJoin="round",Ft.shadowColor="rgba(0,0,0,0.55)",Ft.shadowBlur=Zt*.06,Ft.beginPath(),Ft.moveTo(Vs-tr,Ol+tr*.05),Ft.lineTo(Vs-tr*.3,Ol+tr*.72),Ft.lineTo(Vs+tr,Ol-tr*.78),Ft.stroke(),Ft.shadowBlur=0}if(dn){Ft.font=`400 ${Zt*.37}px ${An}`;const Vs=Ft.measureText(dn).width;Vs>li*.96&&(Ft.font=`400 ${Zt*.37*(li*.96)/Vs}px ${An}`),Ft.fillStyle=yn?G.def.text:"rgba(226,236,250,0.90)",Ft.shadowColor="rgba(0,0,0,0.55)",Ft.shadowBlur=Zt*.08,Ft.fillText(dn,li/2,Zt*.75),Ft.shadowBlur=0}},G.def.name+"|"+dn+"|"+(yn?1:0));const Gn=Math.min(1,Lt+.35*It)*ln*it;te.sel.position.copy(G.mount.position),te.sel.rotation.y=G.slot.yaw,te.sel.scale.setScalar(G.pose.s*(1+.07*(K.flash||0)*Lt)),te.sel.material.color.copy(G.def.hotC).multiplyScalar(.85*Gn*(1+.8*(K.flash||0))),tn.copy(G.mount.position).sub(L.position).normalize(),te.halo.position.copy(G.mount.position).addScaledVector(tn,.3),te.halo.quaternion.copy(L.quaternion),te.halo.scale.setScalar(G.pose.s*4.4),te.halo.material.color.copy(G.def.poolC).multiplyScalar(.15*Gn)}const Gs=(1-(1-Ri.chStand)*Pe)*Ue,Fr=1+(x.payPulse??0),Na=1+(x.recvPulse??0),sa=(G,te,st,tt)=>{const Lt=st*(1-Pe)*(1-Pe)*Ue;G.tor.visible=Lt>.004,G.tor.material.color.copy(te.hotC).multiplyScalar(Lt*(1+.5*tt)),G.g.material.color.copy(te.poolC).multiplyScalar(.3*st*Gs*(1+.6*tt)),G.halo.material.color.copy(te.poolC).multiplyScalar((.09+.2*(st-1)+.05*tt)*Gs)};sa(W,re,Fr,x.coinHover&&x.coinHover.pay||0),sa(ce,V,Na,x.coinHover&&x.coinHover.recv||0),b.uColA.value.copy(re.stageC).multiplyScalar(Fr*Gs),b.uColB.value.copy(V.stageC).multiplyScalar(Na*Gs);const oa=re.ringC,kl=V.ringC,jy=x.ringAngle,Ua=x.ringEnergy??0,Il=(1-(1-Ri.chRing)*we)*(1-.9*Yn)*le(.55,1,Qe(Ve.swap+Ve.pools))*Tt;Es(0,Ie(Ys,co.y,Wt),Ie(.34,co.off,Wt),Sn.position),Sn.visible=Il>.02,Sn.scale.setScalar(Ie(1,.8,Pe)*(1-.24*Yn)*Ie(1,co.s,Wt));for(let G=0;G<ci;G++){const te=jy+G/ci*Math.PI*2;tn.set(Math.cos(te)*Qt,Math.sin(te)*Qt,0),Fa.set(.35,.5,te),Fo.setFromEuler(Fa),No.setScalar(.118*(1+.25*Ua)),Io.compose(tn,Fo,No),ni.setMatrixAt(G,Io);const st=xe?le(-.22,.22,Math.sin(te)):le(.22,-.22,Math.cos(te));Ir.copy(kl).lerp(oa,st),ms.set([Ir.r,Ir.g,Ir.b,(1.25+1.6*Ua)*Il],G*4);for(let tt=0;tt<2;tt++){const Lt=te+(tt+1)/3*(Math.PI*2/ci);tn.set(Math.cos(Lt)*Qt,Math.sin(Lt)*Qt,0),Jp.set(tt?Math.PI/2:0,0,Lt+Math.PI/2,"ZYX"),Fo.setFromEuler(Jp),No.set(1.55,1,1),Io.compose(tn,Fo,No),ii.setMatrixAt(G*2+tt,Io);const It=xe?le(-.22,.22,Math.sin(Lt)):le(.22,-.22,Math.cos(Lt));Ir.copy(kl).lerp(oa,It).lerp(sf,.55).multiplyScalar((.95+Ua)*Il),ii.setColorAt(G*2+tt,Ir)}}ni.instanceMatrix.needsUpdate=!0,ts.attributes.aColor.needsUpdate=!0,ii.instanceMatrix.needsUpdate=!0,ii.instanceColor.needsUpdate=!0;const lm=.5+.5*Math.sin(C*1.3);ns.material.color.setRGB(.42,.62,.95).multiplyScalar((.55+.12*lm+.7*Ua)*Il),Si.material.color.setRGB(.85,.92,1).multiplyScalar((.55+.1*lm+.9*Ua)*Il),Si.scale.setScalar(.9+.6*Ua);const lf=(1-Et)*(1-Yn);ai.material.color.copy(Qp).multiplyScalar(lf),Li.material.color.copy(Qp).multiplyScalar(lf),qy(x.flipHover),j.rotation.z=(x.flipTurn??0)*Math.PI;const cm=Math.max(lf,Vt*(1-Yn));j.material.opacity=cm,j.visible=cm>.03;for(const G of["pay","recv"]){const te=x.burst?x.burst[G]:-1,st=es[G],tt=te>=0&&te<1.7&&!K&&Ve.swap>.99;if(st.visible=tt,!tt)continue;const Lt=Math.exp(-te*2.6)*(1-Math.exp(-te*26));st.scale.setScalar(2.5+2.7*(1-Math.exp(-te*3))),st.rotation.z=(G==="pay"?1:-1)*(.4+te*.2),st.material.color.copy((G==="pay"?re:V).poolC).lerp(sf,.16).multiplyScalar(2*Lt)}const Zy=(1-Yn)*Ue;let Fl=0;for(const G of Mt){if(!G.mount.visible||G.pose.free||!G.coin)continue;G.mount.updateWorldMatrix(!0,!0);const te=F[Fl]||(F[Fl]={inv:new gn,cam:new I,s:1});Fl++,te.inv.copy(G.coin.matrixWorld).invert(),te.cam.copy(L.position).applyMatrix4(te.inv),te.s=G.coin.scale.x}const Jy=G=>{let te=0;const st=tn.distanceTo(L.position);for(let tt=0;tt<Fl;tt++){const Lt=F[tt];ui.copy(tn).applyMatrix4(Lt.inv);const It=T*G/Lt.s,ln=1.0005+It,yn=Vo+sh+It,dn=Lt.cam.x-ui.x,Gn=Lt.cam.y-ui.y,Ft=Lt.cam.z-ui.z;let li=-1/0,Zt=1/0;const Tn=dn*dn+Gn*Gn,vi=ui.x*dn+ui.y*Gn,os=ui.x*ui.x+ui.y*ui.y-ln*ln;if(Tn<1e-12){if(os>=0)continue}else{const pn=vi*vi-Tn*os;if(pn<=0)continue;const Ln=Math.sqrt(pn);li=(-vi-Ln)/Tn,Zt=(-vi+Ln)/Tn}if(Math.abs(Ft)<1e-9){if(Math.abs(ui.z)>=yn)continue}else{const pn=(-yn-ui.z)/Ft,Ln=(yn-ui.z)/Ft;li=Math.max(li,Math.min(pn,Ln)),Zt=Math.min(Zt,Math.max(pn,Ln))}Zt<=li||Zt<=0||Zt>=.6||(te=Math.max(te,Zt+.01/st))}return te},Xc=(G,te,st,tt,Lt,It,ln,yn,dn,Gn)=>{const Ft=q[te];G.m.material!==Ft&&(G.m.material=Ft);const li=Qe((yn-.22)/.78);for(let Zt=0;Zt<k;Zt++){const Tn=rt[Zt],vi=Tn.o<yn?1:0,os=((C*dn+Gn+Zt/k+Tn.j1*.02)%1+1)%1;Vy(os,st,tt,Lt,It,ln+Tn.j2*(.3+.16*li),tn,(Tn.r/6.2832-.5)*.34),tn.y+=Tn.j1*.12*Math.sin(os*Math.PI),Fa.set(C*1.3*Tn.s+Tn.r,C*1.7*Tn.s+Tn.r*2,Tn.r),Fo.setFromEuler(Fa);let pn=(.15-.045*li)*Tn.s*Math.pow(Math.sin(os*Math.PI),.5)*vi*Zy;if(pn>.002&&Fl){const Ln=Jy(pn);Ln>0&&(tn.lerp(L.position,Ln),pn*=1-Ln)}No.setScalar(Math.max(pn,1e-4)),Io.compose(tn,Fo,No),G.m.setMatrixAt(Zt,Io)}G.m.instanceMatrix.needsUpdate=!0},um=ve*.92;xe?(Xc(oe,x.payCoin,ve*.78,R-ve*.62,Qt*.6,Ys+Qt*.82,.74,x.streamIn,x.streamInSpeed??.16,0),Xc(Ee,x.recvCoin,-Qt*.6,Ys-Qt*.82,-ve*.6,A+ve*.8,-.2,x.streamOut,x.streamOutSpeed??.16,.37)):(Xc(oe,x.payCoin,m+um,.22,-Qt*.62,-.02+Qt*.86,-.16,x.streamIn,x.streamInSpeed??.16,0),Xc(Ee,x.recvCoin,Qt*.8,-.02-Qt*.62,w-um,-.04,.05,x.streamOut,x.streamOutSpeed??.16,.37)),pt.uHover.value=x.keyHover??0,pt.uPress.value=x.keyFlash??0,pt.uCharge.value=x.keyCharge??0;const cf=x.keyAmber??0;pt.uGlowCol.value.lerpColors(In,Ht,x.tapMint??0).lerp(Bn,cf),pt.uTint.value=Qe(Math.max(x.tapMint??0,cf)*(.4+1.2*(x.keyCharge??0))),pt.uWarm.value=cf,pt.uGlass.value=Ri.keyGlass,De.position.y=Ut-.07*(x.keyDown??0),b.uKeyGlow.value=.35*(x.keyHover??0)+1.4*(x.keyFlash??0)+.6*(x.keyCharge??0),et(x.keyText??"Swap"),U.uPulse.value.copy(x.glassPulse??of),b.uPulse.value.copy(x.glassPulse??of);const qc=Ve.activity,Nl=Ve.pools;U.uDim.value=Math.max(Pe*Ri.chDim,zs.listDim*qc,zs.poolDim*Nl,zs.blockDim*St),U.uLines.value=xe?0:Pe*Ri.chLines,U.uFrost.value=Math.max(Ie(.3,.86,Pe),Ie(.3,zs.listFrost,qc),Ie(.3,zs.poolFrost,Nl));const hm=$y*(1-(1-Ri.chHud)*Pe)*(1-.55*Yn)*(1-.85*St);se.mat.color.setScalar(hm*(1-.88*Nl)),Q.mat.color.setScalar(hm*Ue),Q.mesh.visible=Ue>.004,h.uSoft.value=Math.max(Pe*Ri.chSoft,zs.listSoft*qc,zs.poolSoft*Nl,zs.blockSoft*St),h.uDark.value=Math.max(Pe*Ri.chWorld,zs.listDark*qc,zs.poolDark*Nl,zs.blockDark*St),b.uBack.value=Math.max(Pe*Ri.chStage,zs.blockStage*St),pt.uBack.value=Math.max(Pe*Ri.chKey,zs.blockKey*St);const Ul=x.boot||null,fm=x.haze||0;U.uBoot.value=Ul?Ul.glass:1,Je.visible=fm>.002,Je.visible&&(Rt.uHaze.value=fm,Rt.uProjInv.value.copy(L.projectionMatrixInverse),Rt.uCamWorld.value.copy(L.matrixWorld));for(const G of Rl){let te=0;if(Ul){tn.set(G.x+Math.sin(C*.31+G.ph)*.12,G.y+Math.sin(C*.23+G.ph*2)*.1,G.z);const st=ui.copy(tn).sub(L.position).dot(Gy.set(0,0,-1).applyQuaternion(L.quaternion));st>1.6&&(te=.95*le(26,13,st)*le(1.8,4.4,st))}G.mesh.visible=te>.004,G.mesh.visible&&(G.mesh.position.copy(tn),G.mesh.quaternion.copy(L.quaternion),G.mesh.rotateZ(C*G.spin*.25+G.ph),G.mesh.scale.setScalar(G.size*2),G.mesh.material.opacity=te)}const dm=Ul?Ul.near:1,Yc=Math.tan(mr.degToRad(L.fov)/2),pm=Yc*L.aspect;for(const G of kr)G.mesh.visible=dm>.004,G.mesh.material.opacity=.95*dm,xe?tn.set(G.nx*pm*G.d-.2*L.position.x+Math.sin(C*.21+G.ph)*.012,G.ny*Yc*G.d-.4*(L.position.y-Dl.restY)+Math.sin(C*.17+G.ph*2)*.025,-G.d):tn.set(G.nx*pm*G.d-.75*L.position.x+Math.sin(C*.21+G.ph)*.03,G.ny*Yc*G.d-.75*(L.position.y-.05)+Math.sin(C*.17+G.ph*2)*.025,-G.d),G.mesh.position.copy(tn.applyQuaternion(L.quaternion).add(L.position)),G.mesh.quaternion.copy(L.quaternion),G.mesh.rotateZ(C*.05*G.spin+G.ph),G.mesh.scale.setScalar(G.h*2*Yc*G.d);x.packet?(tn.copy(x.packet.pos),Fa.set(C*3.1,C*2.3,0),Fo.setFromEuler(Fa),No.setScalar(x.packet.size),Io.compose(tn,Fo,No),Ti.setMatrixAt(0,Io),Ti.instanceMatrix.needsUpdate=!0,Ti.visible=!0,mi.set([x.packet.color.r,x.packet.color.g,x.packet.color.b,2.6]),pi.attributes.aColor.needsUpdate=!0,is.visible=!0,is.position.copy(tn),is.quaternion.copy(L.quaternion),is.scale.setScalar(x.packet.size*9),is.material.color.copy(x.packet.color).multiplyScalar(.9)):(Ti.visible=!1,is.visible=!1)}};let rm=null;function qy(C){C=!!C,C!==rm&&(rm=C,P(C))}yield"the other views the pool the list of swa";const am={scene:s,hits:l,api:Dl,Patch:Xi,Frost:fe,Card:ae,rr:Oe,fitText:zo,FONT:An,mkGlow:D,envSilver:a,cubeGeo:z,cubeMats:q,coins:Mt,coinOf:O,put:$c,onDisplay:Es},Yy=kT(am),Ky=RT(am);return Gt(s),Dl}function zT(n,e,t,i={}){const s=ux(n,e,t,i);let o;for(;!(o=s.next()).done;);return o.value}const si=1e9,GT=2,VT=5,HT=1.5,WT=2,Zl={launch:1.25,wait:2.15,land:1.15,done:2.4},Zf={launch:.9,wait:2},lo={lead:.1,rest:.05,dive:.55,hold:.35,run:1.5,runMax:1.5,close:.8},hx=.3,$T=.6,l0=45,Rg="Your wallet is waiting for your answer. Say no there to stop.",Pg="Your wallet is on another network. Switch it to Base Sepolia first.",XT=10n**18n,qT=n=>BigInt(Math.round(n*1e6))*XT/1000000n,pa=n=>Number(n)/1e18,Jf=n=>Object.fromEntries(Object.entries(n).map(([e,t])=>[e,BigInt(t)]));class YT{constructor({coins:e,fee:t=.003,tapShow:i,tapEvery:s=86400,fmtWait:o=null,address:r="",explorer:a="",clock:l=null,tape:c=null,record:h=!1,kept:f=!0,held:u=!0,pace:p=VT,wallet:g=null}){this.net=!0,this.connected=!0,this.pace0=p,this.coins=e,this.keys=e.map(d=>d.key),this.fee=t,this.tapShow=i,this.tapEvery=s,this.fmtWait=o||(d=>Math.ceil(d/60)+" min"),this.nameOf=Object.fromEntries(e.map(d=>[d.key,d.name])),this.tapUnits=Object.fromEntries(e.map(d=>[d.key,qT(d.tap)])),this.replay=!!c,this.record=!!h,this.clock=l,this.events=c?c.events:[],this.meta=c?c.meta:null,this.explorer=c&&c.meta&&c.meta.explorer||a;const y=c?c.meta&&c.meta.wallet||null:g;this.account={kind:y&&y.kind==="own"?"own":"guest",name:y&&y.name||"",practice:!1,address:c&&c.meta&&c.meta.address||r,kept:f,held:u},this.send=null,this.onEvent=null,this.clear()}clear(){this.readings=[],this.pieces=[],this.caps=[],this.heads=[],this.swaps=[],this.taps=[],this.byBlock=new Map,this.drips=[],this.recent=[],this.head=0,this.own=0,this.ownSlot=0,this.frozen=!1,this.hold=-1/0,this.up=!0,this.skew=1/0,this.wrong=!1,this.wrongT=null,this.setPace(this.pace0),this.cursor=0,this.lastT=-1/0,this.shownKey="",this.shown=null,this.wallet={},this.reserves={},this.exact={};for(const e of this.keys)this.wallet[e]=0,this.reserves[e]=1,this.exact[e]=0n}reset(){this.replay&&this.clear()}setPace(e){this.pace=e,this.stride=Math.max(1,Math.round(e*GT)),this.rate=e/this.stride}slotOf(e){return Math.floor(e/this.stride)+1}get funded(){for(const e of this.keys)if(this.wallet[e]>0)return!0;return!1}fill(){return!1}push(e){return e.t==null&&(e.t=this.clock?this.clock():0),this.record&&this.events.push(e),this.apply(e),this.onEvent&&this.onEvent(e),e}settle(e){if(this.replay){this.cursor>0&&this.events[this.cursor-1].t>e+1e-9&&this.clear();const t=this.events;for(;this.cursor<t.length&&(t[this.cursor].t<=e+1e-9||!this.readings.length);)this.apply(t[this.cursor++])}this.lastT=e,this.show(e)}ahead(e){const t=this.events;for(;this.cursor<t.length&&t[this.cursor].t<=e+.02;)this.apply(t[this.cursor++])}apply(e){switch(e.k){case"look":this.onLook(e);break;case"press":this.onPress(e);break;case"ask":{const t=this.find(e);t&&t.asks&&t.asks.push({t:e.t,step:e.step,n:e.n||0,of:e.of||0});break}case"sent":{const t=this.find(e);if(!t)break;if(t.tSent=e.t,t.hash=e.hash,t.approve=e.approve||null,e.amountIn&&(t.inUnits=BigInt(e.amountIn),t.amountIn=pa(t.inUnits)),e.minOut&&(t.minOut=pa(BigInt(e.minOut))),t.own&&t.tGo>=si){const i=t.kind==="tap"?Zf:Zl;t.tGo=e.t,t.tLaunch=e.t+i.launch,t.tWait=e.t+i.wait,this.frozen=!0}break}case"mined":this.onMined(e);break;case"fail":this.onFail(e);break;case"gone":{const t=this.find(e);t&&t.tGone>e.t&&(t.tGone=e.t);break}case"late":{const t=this.find(e);t&&(t.late={t:e.t,block:e.block,ok:!!e.ok});break}case"net":this.up=!!e.up;break;case"chain":this.wrong=!e.ok,this.wrongT=e.t;break;case"drip":this.drips.push({t:e.t,hash:e.hash,amount:e.amount});break;case"recent":this.recent=e.rows.map(t=>({...t,amountIn:pa(BigInt(t.amountIn)),amountOut:pa(BigInt(t.amountOut)),unitsIn:t.amountIn,unitsOut:t.amountOut}));break}}find(e){const t=e.kind==="tap"?this.taps:this.swaps;for(let i=t.length-1;i>=0;i--)if(t[i].id===e.id)return t[i];return null}blockFloat(e){const t=this.pieces;if(!t.length)return 0;let i=t.length-1;for(;i>0&&t[i].t>e;)i--;let s=t[i].b+t[i].rate*Math.max(0,e-t[i].t);const o=this.caps;let r=o.length-1;for(;r>0&&o[r].t>e;)r--;return o.length&&s>o[r].cap&&(s=o[r].cap),s}rateAt(e){const t=this.pieces;let i=t.length-1;for(;i>0&&t[i].t>e;)i--;return t.length?t[i].rate:this.rate}cut(e){const t=this.pieces;for(;t.length&&t[t.length-1].t>e;)t.pop()}limit(){return Math.max((this.head+1)/this.stride,this.ownSlot)}setCap(e,t=this.limit()){const i=this.caps[this.caps.length-1];if(i&&t<=i.cap)return;const s=this.pieces.length?this.blockFloat(e):null;this.caps.push({t:e,cap:t}),s!=null&&this.blockFloat(e)>s+1e-9&&(this.cut(e),this.pieces.push({t:e,b:s,rate:this.rate}))}target(e){const t=this.readings[this.readings.length-1];return t.est+this.rate*(e-t.t)-HT}plan(e){const t=this.target(e),i=this.rate;if(!this.pieces.length){this.pieces.push({t:e,b:t,rate:i});return}const s=this.blockFloat(e),o=t-s;if(this.cut(e),o>4){this.pieces.push({t:e,b:t,rate:i});return}if(Math.abs(o)<.03){this.rateAt(e)!==i&&this.pieces.push({t:e,b:s,rate:i});return}if(Math.abs(o)<=.5){const l=i+o/2;this.pieces.push({t:e,b:s,rate:l},{t:e+2,b:s+l*2,rate:i});return}if(o>0){const a=Qe(o*2,1,2.5),l=i+o/a;this.pieces.push({t:e,b:s,rate:l},{t:e+a,b:s+l*a,rate:i});return}const r=-o/(i/2);this.pieces.push({t:e,b:s,rate:i/2},{t:e+r,b:s+i/2*r,rate:i})}trackHead(e,t){const i=this.heads,s=this.pace;if(!i.length){i.push({t:e,b:t,rate:s});return}const o=this.headFloat(e),r=t-o;i.push(Math.abs(r)>20*s?{t:e,b:Math.max(t,o),rate:s}:{t:e,b:o,rate:Qe(s+r/2,.4*s,2.5*s)})}headFloat(e){const t=this.heads;if(!t.length)return 0;let i=t.length-1;for(;i>0&&t[i].t>e;)i--;return t[i].b+t[i].rate*Qe(e-t[i].t,0,6)}blockAt(e){return Math.floor(this.headFloat(e))}onLook(e){const t=this.readings[this.readings.length-1]||null,i=(r,a)=>e[r]!=null?e[r]:t?t[r]:a,s={t:e.t,block:e.block,time:e.time,w:e.w,fee:i("fee","0"),next:i("next",0),swapCount:e.swaps!=null?e.swaps:t?t.swapCount:0,claimCount:e.claims!=null?e.claims:t?t.claimCount:0,res:e.res?Jf(e.res):t?t.res:this.zero(),bal:e.bal?Jf(e.bal):t?t.bal:this.zero(),alw:e.alw?Jf(e.alw):t?t.alw:this.zero()};e.pace&&!this.readings.length&&this.setPace(e.pace);let o=0;if(this.pace<=.67){const r=e.w/1e3-e.time;r<this.skew&&(this.skew=r),o=Qe((r-this.skew)*this.pace,0,1.2)}s.est=(e.block+1+o)/this.stride,this.readings.push(s),this.trackHead(e.t,e.block-WT),e.block>this.head&&(this.head=e.block),this.frozen||this.setCap(e.t),e.t>=this.hold&&this.plan(e.t),!this.replay&&!this.record&&this.prune()}zero(){return Object.fromEntries(this.keys.map(e=>[e,0n]))}prune(){this.readings.length>80&&this.readings.splice(0,this.readings.length-40),this.pieces.length>80&&this.pieces.splice(0,this.pieces.length-40),this.caps.length>80&&this.caps.splice(0,this.caps.length-40),this.heads.length>80&&this.heads.splice(0,this.heads.length-40),this.shownKey=""}onPress(e){this.show(e.t);for(const r of[this.swaps,this.taps])for(const a of r)a.failed&&a.tGone>e.t&&(a.tGone=e.t),a.tNext>e.t&&(a.tNext=e.t);const t=e.t,i=!!e.own,s=i?si:t,o={net:!0,kind:e.kind,id:e.id,t0:t,tGo:s,tSent:si,tDive:si,tArrive:si,tSeal:si,tLand:si,tDone:si,tFail:si,tGone:si,tNext:si,block:null,slot:null,hash:null,approve:null,applied:!1,failed:null,late:null};if(i&&(o.own=!0,o.asks=[]),e.kind==="tap")o.tLaunch=i?si:t+Zf.launch,o.tWait=i?si:t+Zf.wait,o.tShow=si,o.amounts=Object.fromEntries(this.coins.map(r=>[r.key,r.tap])),o.first=!this.funded,this.taps.push(o);else{const r=e.all?this.wallet[e.pay]:parseFloat(e.amount),a=this.quote(e.pay,e.recv,r);Object.assign(o,{payCoin:e.pay,recvCoin:e.recv,amountIn:r,amountOut:a.out,quoteOut:a.out,rate:a.rate,price:a.price,all:!!e.all,text:String(e.amount),tLaunch:i?si:t+Zl.launch,tWait:i?si:t+Zl.wait}),this.swaps.push(o)}i||(this.frozen=!0)}onMined(e){const t=this.find(e);if(!t)return;const i=e.t,s=e.block,o=this.slotOf(s),r=this.rate;t.block=s,t.slot=o,t.cost=e.cost||null,t.kind==="swap"&&e.out&&(t.outUnits=BigInt(e.out),t.amountOut=pa(t.outUnits),t.amountIn>0&&(t.rate=t.amountOut/t.amountIn)),this.frozen=!1,s>this.own&&(this.own=s),o>this.ownSlot&&(this.ownSlot=o),this.setCap(i);const a=this.blockFloat(i);if(a<o-1e-6){this.cut(i);let l=i,c=a;if(a<o-1){const h=o-1-a,f=Math.min(h/lo.run,lo.runMax);this.pieces.push({t:i,b:a,rate:h/f}),l=i+f,c=o-1}t.tDive=Math.max(i+lo.lead,l+lo.lead,t.tWait+lo.rest),t.tArrive=t.tDive+lo.dive,t.tSeal=Math.max(t.tArrive+lo.hold,l+(o-c)/lo.close),this.pieces.push({t:l,b:c,rate:(o-c)/(t.tSeal-l)},{t:t.tSeal,b:o,rate:r}),this.hold=t.tSeal}else t.tDive=Math.max(i+lo.lead,t.tWait+lo.rest),t.tArrive=t.tDive+lo.dive,t.tSeal=t.tArrive+lo.hold;if(t.kind==="tap"){const l=this.tapShow;t.tShow=t.tSeal+l.show,t.tLand=t.tSeal+l.first+l.stagger*(this.coins.length-3)+l.flight,t.tDone=t.tLand+l.settle}else t.tLand=t.tSeal+Zl.land,t.tDone=t.tSeal+Zl.done;this.byBlock.set(o,t),this.shownKey=""}onFail(e){const t=this.find(e);if(!t||t.failed)return;const i=e.why==="send"||e.why==="fees"||e.why==="service"||t.tLaunch>=si?e.t:Math.max(e.t,t.tLaunch+$T);t.failed={why:e.why,detail:e.detail||""},t.tFail=i,t.tDone=i,e.block!=null&&(t.block=e.block),this.frozen=!1,this.setCap(e.t),e.t>=this.hold&&this.readings.length&&this.plan(e.t)}show(e){const t=this.readings;if(!t.length)return;let i=this.blockFloat(e)*this.stride-1+1e-6;for(const h of[this.swaps,this.taps])for(const f of h)f.applied=e>=f.tSeal,!f.applied&&!f.failed&&f.block!=null&&f.block-1<i&&(i=f.block-1);let s=0;for(let h=t.length-1;h>0;h--)if(t[h].block<=i){s=h;break}const o=t[s];let r=s+":"+o.t;const a=[];for(const h of[this.swaps,this.taps])for(const f of h)f.applied&&!f.failed&&f.block>o.block&&(a.push(f),r+="|"+f.kind+f.id);if(this.shown=o,r===this.shownKey)return;this.shownKey=r;const l={...o.bal},c={...o.res};for(const h of a){if(h.kind==="tap"){for(const p of this.keys)l[p]+=this.tapUnits[p];continue}const f=h.inUnits??0n,u=h.outUnits??0n;l[h.payCoin]-=f,l[h.recvCoin]+=u,c[h.payCoin]+=f,c[h.recvCoin]-=u}this.exact=l;for(const h of this.keys)this.wallet[h]=pa(l[h]>0n?l[h]:0n),this.reserves[h]=Math.max(pa(c[h]),1e-18)}recentAt(e,t=6){let i=this.blockFloat(e)*this.stride-1+1e-6;for(const r of this.swaps)!(e>=r.tSeal)&&!r.failed&&r.block!=null&&r.block-1<i&&(i=r.block-1);const s=(this.account.address||"").toLowerCase(),o=[];for(const r of this.recent){if(r.block>i)continue;const a=r.trader.toLowerCase()===s?this.swaps.find(l=>!l.failed&&l.block===r.block):null;if(o.push({...r,you:r.trader.toLowerCase()===s,tIn:a?a.tSeal:null}),o.length>=t)break}return o}swapCountAt(){return this.shown?this.shown.swapCount+this.swaps.filter(e=>e.applied&&!e.failed&&e.block>this.shown.block).length:0}quote(e,t,i,s=this.reserves){const o=s[e],r=s[t],a=i*(1-this.fee),l=i>0?a*r/(o+a):0,c=r/o,h=c*(1-this.fee),f=i>0?l/i:h,u=i>0?Math.max(0,1-f/h):0;return{recvCoin:t,out:l,rate:f,price:c,impact:u,fee:this.fee}}submit(e,t,i,s,o={}){if(!this.nameOf[t]||!this.nameOf[i]||t===i)return"Choose two different coins";if(this.replay)return this.ahead(e),this.swaps.find(a=>Math.abs(a.t0-e)<.02)||"This press is not on the tape";if(this.wrong)return Pg;if(!(s>0))return"Enter an amount";if(s>this.wallet[t]&&!o.all)return`Not enough ${this.nameOf[t]} in your wallet`;if(this.busy(e)){if(this.askAt(e))return Rg;const a=this.taps[this.taps.length-1];return a&&e<a.tDone?"Your test coins are still on their way":"A swap is already on its way"}if(!this.up)return"The test network is not answering right now";const r=this.push({k:"press",kind:"swap",id:this.swaps.length+1,pay:t,recv:i,amount:o.text!=null?String(o.text):String(s),all:!!o.all,...this.account.kind==="own"?{own:!0}:{},t:e});return this.send&&this.send(r),this.swaps[this.swaps.length-1]}claim(e){if(this.replay)return this.ahead(e),this.taps.find(s=>Math.abs(s.t0-e)<.02)||"This press is not on the tape";if(this.wrong)return Pg;if(this.busy(e))return this.askAt(e)?Rg:"One moment: something is already on its way to the chain";const t=this.tapWait(e);if(t>0)return`You already took today's test coins. The next ones are ready in ${this.fmtWait(t)}.`;if(!this.up)return"The test network is not answering right now";const i=this.push({k:"press",kind:"tap",id:this.taps.length+1,...this.account.kind==="own"?{own:!0}:{},t:e});return this.send&&this.send(i),this.taps[this.taps.length-1]}tapWait(e){const t=this.readings;if(!t.length)return 0;const i=this.shown||t[0],s=t[t.length-1];for(let r=this.taps.length-1;r>=0;r--){const a=this.taps[r];if(!a.failed&&a.block!=null&&e>=a.tSeal&&a.block>i.block)return Math.max(0,this.tapEvery-(e-a.tSeal))}const o=s.time+(e-s.t);return Math.max(0,i.next-o)}askAt(e){let t=null;for(const s of[this.swaps,this.taps]){const o=s[s.length-1];o&&o.own&&e>=o.t0&&e<o.tGo&&!(o.failed&&e>=o.tFail)&&(!t||o.t0>t.t0)&&(t=o)}if(!t)return null;let i=null;for(const s of t.asks)s.t<=e&&(i=s);return i?{rec:t,step:i.step,n:i.n,of:i.of,t:i.t}:{rec:t,step:"open",n:0,of:0,t:t.t0}}lastTap(e){const t=this.taps[this.taps.length-1];return t&&e<t.tDone+(t.failed?6:l0)?t:null}busy(e){const t=this.swaps[this.swaps.length-1],i=this.taps[this.taps.length-1];return!!t&&e<t.tDone||!!i&&e<i.tDone}current(e){const t=this.swaps[this.swaps.length-1];return t&&e<t.tDone+(t.failed?6:l0)?t:null}failure(e){let t=null;for(const i of[this.swaps,this.taps])for(let s=i.length-1;s>=Math.max(0,i.length-2);s--){const o=i[s];o.failed&&e>=o.tFail&&e<o.tGone+hx&&(!t||o.tFail>t.tFail)&&(t=o)}return t}dismiss(e){const t=this.failure(e);return this.replay?!!t:!t||t.tGone<=e?!1:(this.push({k:"gone",kind:t.kind,id:t.id,t:e}),!0)}blockInfo(e,t){const i=this.byBlock.get(e);return i&&!i.failed&&t>=i.tArrive?{kind:i.kind,arrived:!0}:null}}const di={worth:.25,dust:.002,rest:.35,in:.3,out:.45,cut:.2,swap:.14,line:.24,erase:.075,type:.17,give:.75,key:[.025,-.088],aside:[.37,-.1],off:[.135,-.06],under:[.02,-.105],chip:[.22,-.03],read:17,least:1.9},KT=["No","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten"],Ci={back:"First, back to the swap screen.",coins:"A new wallet starts empty. This key asks for free test coins.",coinsOnWay:n=>n?"The practice chain is sending them.":"The public test network is sending them: a real transaction.",coinsHere:n=>`${KT[n]||n} test coins, now in the guest wallet.`,pair:(n,e)=>`This wallet holds no ${n} now, so it pays with ${e}.`,amount:n=>`Type how much ${n} to pay.`,quote:n=>`The pool answers at once: the ${n} you receive, at its own price.`,press:"One press of the key sends the swap.",onWay:n=>n?"Sent to the practice chain. A block will seal it.":"Sent to the public test network. A block will seal it.",sealed:(n,e)=>n?`Sealed in block ${Fs(e)} of the practice chain.`:`Sealed in block ${Fs(e)}. The receipt opens its public record.`,turn:"Your turn: click a coin to change it, type an amount, press the key.",refused:"This one did not go through, and nothing left the wallet. The notice says why.",nothing:"That press did not go through. Nothing changed."},Vr=n=>Math.max(di.least,n.length/di.read);function jT(n){let e=null,t=[];const i=()=>n.chain(),s=()=>!!i().account.practice,o=M=>{const b=i();return(b.wallet[M]||0)*b.reserves.btc/b.reserves[M]},r=()=>o(n.input.payCoin)<di.dust,a=(M,b)=>{const v=M[M.length-1];return v&&v.t0>=b-.05?v:null},l=(M,b)=>{e.stage=M,e.t0=b,e.sub={}},c=M=>{const b=e.plan.indexOf(M);b>=0&&(e.n=b+1)},h=(M,b,v=!1)=>n.beside(M,b[0],b[1],v),f=(M,b)=>n.tall?n.point(M==="receipt"?M:M+".off"):h(M,b),u=()=>h("swap",di.key,!0)||n.point("swap"),p=()=>h("swap",di.aside);function g(M,b){const v=e.cap;v&&v.text===b||(e.cap=v?{text:b,t:M+di.swap,was:v.text,tWas:M}:{text:b,t:M,was:null,tWas:M},e.said.push(b),t=e.said)}const y=()=>e.cap?e.cap.t+Vr(e.cap.text)-di.swap:0;function d(M){e.on=!1,e.tEnd=M,e.typing=null}function m(M,b){g(M,b),l("over",M),e.sub.hold=Vr(b)+.6}function w(M,b,v,...E){if(e.steps){let Z=null,U=e.si;for(let J=e.si;J<Math.min(e.steps.length,e.si+3);J++)if(e.steps[J].do===v&&e.steps[J].at<=b+2){Z=e.steps[J],U=J;break}return Z?M<Z.at-1e-6?null:(e.si=U+1,{ok:Z.ok!==!1,at:Z.at}):M<b?null:{ok:!0,at:b}}return M<b?null:{ok:n.act(v,...E),at:M}}function R(M){const b=i().wallet[M]||0;let v=n.sameValue(di.worth,"btc",M);return v>b*.5&&(v=Number((b*.5).toPrecision(2))),Ar(v)}const A=()=>i().funded?r()?"pair":"amount":"coins",N={ready(M,b){for(b.on||(b.on=!0,b.acts=n.away(),b.i=0,b.acts.length&&g(M,Ci.back));b.i<b.acts.length;){if(!w(M,e.t0,...b.acts[b.i]))return;b.i++}if(!n.resting(M))return;b.tRest==null&&(b.tRest=b.acts.length?M:e.t0);const v=b.tRest+(b.acts.length?Math.max(di.rest,Vr(Ci.back)-(b.tRest-e.t0)):di.rest);M>=v&&l(A(),v)},coins(M,b){b.on||(b.on=!0,c("coins"),g(M,Ci.coins),u(),b.tPress=Math.max(e.t0+n.reach()+.6,y()));const v=w(M,b.tPress,"pressSwap");if(v){if(n.tap(),!v.ok)return m(M,Ci.nothing);e.tPress=v.at,l("coinsWait",v.at)}},coinsWait(M,b){const v=a(i().taps,e.tPress);if(!v){M>e.tPress+di.give&&m(M,Ci.nothing);return}if(b.on||(b.on=!0,g(M,Ci.coinsOnWay(s())),b.by=y()),!b.aside&&M>=e.tPress+.55&&(b.aside=!0,p()),v.failed){M>=v.tFail&&m(M,Ci.refused);return}if(v.tSeal>=si)return;const E=Ci.coinsHere(Dn.length),Z=Math.max(v.tShow!=null&&v.tShow<si?v.tShow:v.tSeal,b.by);!b.here&&M>=Z&&(b.here=!0,g(M,E));const U=Math.max(v.tDone+.35,Z+Vr(E));M>=U&&l(r()?"pair":"amount",U)},pair(M,b){if(!b.on){b.on=!0;const E=n.input.payCoin;let Z=E;for(const U of hs)o(U)>o(Z)&&(Z=U);b.pay=Z,b.recv=Z===n.input.recvCoin?E:n.input.recvCoin,b.text=Ci.pair(Pn[E].name,Pn[Z].name),g(M,b.text),b.tDo=e.t0+.6}if(b.done==null){const E=w(M,b.tDo,"setPair",b.pay,b.recv);if(!E)return;if(!E.ok)return m(M,Ci.nothing);b.done=E.at}const v=b.done+Math.max(1.4,Vr(b.text)-.6);M>=v&&n.resting(M)&&l("amount",Math.max(v,e.t0))},amount(M,b){const v=n.input;if(b.on||(b.on=!0,c("amount"),g(M,Ci.amount(Pn[v.payCoin].name)),n.point("payAmount"),b.tTap=e.t0+Math.max(n.reach()+.5,1.4),b.was=String(v.text),b.text=R(v.payCoin)),!b.keys){const E=w(M,b.tTap,"startEdit");if(!E)return;if(n.tap(),!E.ok)return m(M,Ci.nothing);b.out=b.was==="0"?0:b.was.length,b.keys=[...Array(b.out).fill("Backspace"),...b.text],b.i=0,b.tKey=E.at+.62,e.typing=b.was,b.tOff=E.at+.22}for(b.tOff!=null&&M>=b.tOff&&(b.tOff=null,f("payAmount",di.off));b.i<b.keys.length;){const E=w(M,b.tKey,"typeKey",b.keys[b.i]);if(!E)return;if(b.i++,b.i===b.keys.length)return e.typing=null,l("quote",E.at+.6);b.tKey=E.at+(b.i===b.out?.34:b.keys[b.i]==="Backspace"?di.erase:di.type)}},quote(M,b){if(!b.on){b.on=!0,c("quote");const v=Ci.quote(Pn[n.input.recvCoin].name);g(M,v),f("recvAmount",di.under),b.tNext=e.t0+Math.max(Vr(v),n.reach()+1.6)}M>=b.tNext&&l("press",b.tNext)},press(M,b){b.on||(b.on=!0,c("press"),g(M,Ci.press),u(),b.tPress=Math.max(e.t0+n.reach()+.6,y()));const v=w(M,b.tPress,"pressSwap");if(v){if(n.tap(),!v.ok)return m(M,Ci.nothing);e.tPress=v.at,l("travel",v.at)}},travel(M,b){const v=a(i().swaps,e.tPress);if(!v){M>e.tPress+di.give&&m(M,Ci.nothing);return}if(b.on||(b.on=!0,g(M,Ci.onWay(s())),b.by=y()),!b.aside&&M>=e.tPress+.55&&(b.aside=!0,p()),v.failed){M>=v.tFail&&m(M,Ci.refused);return}if(v.tSeal>=si)return;const E=Math.max(v.tSeal+.05,b.by);M>=E&&(e.rec=v,l("sealed",E))},sealed(M,b){const v=e.rec;b.on||(b.on=!0,c("sealed"),b.text=Ci.sealed(s(),v.block),g(M,b.text)),!b.at&&M>=v.tSeal+1.45&&(b.at=!0,s()?f("receipt",di.chip):n.point("explorer"));const E=e.t0+Math.max(Vr(b.text)+.6,4.4);M>=E&&l("turn",E)},turn(M,b){b.on||(b.on=!0,c("turn"),g(M,Ci.turn),n.unpoint(M,!1)),M>=e.t0+Vr(Ci.turn)+.4&&d(M)},over(M,b){b.on||(b.on=!0,n.unpoint(M,!1)),M>=e.t0+b.hold&&d(M)}};return{get on(){return!!e&&e.on},get stage(){return e?e.stage:""},get said(){return t.slice()},start(M){if(e&&e.on)return!1;t=[],e={on:!0,tStart:M,tEnd:null,cut:!1,stage:"ready",t0:M,sub:{},cap:null,said:[],n:0,plan:[],tPress:null,rec:null,typing:null,steps:null,si:0};const b=n.steps();if(b){e.steps=b;const v=b.findIndex(E=>E.do==="watch"&&Math.abs(E.at-M)<.02);e.si=v<0?b.length:v+1}return e.plan=[...i().funded?[]:["coins"],"amount","quote","press","sealed","turn"],n.point("dom:watchBtn")||n.point(null,-.82,-.8),!0},stop(M){return!e||!e.on?!1:(e.steps||(e.typing!=null?n.restore(e.typing):n.input.editing&&n.commit()),n.unpoint(M,!0),e.on=!1,e.tEnd=M,e.cut=!0,e.typing=null,!0)},reset(){e=null,t=[]},step(M){if(!e||e.busy)return;if(e.tEnd!=null){M>=e.tEnd+(e.cut?di.cut:di.out)&&(e=null);return}const b=e;b.busy=!0;try{for(let v=0;v<8&&b===e&&b.tEnd==null&&M>=b.t0;v++){const E=b.stage,Z=b.t0;if(N[b.stage](M,b.sub),b.stage===E&&b.t0===Z)break}}finally{b.busy=!1}},view(M){if(!e)return null;const b=e.tEnd!=null?1-le(0,e.cut?di.cut:di.out,M-e.tEnd):1,v=le(0,di.in,M-e.tStart)*b,E=e.cap;let Z="",U=0;return E&&(M<E.t&&E.was!=null?(Z=E.was,U=1-le(0,di.swap,M-E.tWas)):(Z=E.text,U=le(0,di.line,M-E.t))),{on:e.on,k:v,text:Z,kt:U,n:e.n,of:e.plan.length}}}}const Ou=Zi.chain.practice.fee,fx=Zi.chain.practice.pool_usd,dx=24*3600,To={first:.4,stagger:.2,flight:1.8,show:2,settle:.6},Lg="0x7a3f9b2c41d85e6f0a1b2c3d4e5f60718293c41e",mp=n=>{const e=Math.ceil(n/60);return e>=60?e%60?`${Math.floor(e/60)} h ${e%60} min`:`${e/60} hour${e===60?"":"s"}`:e>1?`${e} min`:"under a minute"};class ZT{constructor(){this.reset()}reset({funded:e=!0}={}){this.reserves={},this.wallet={};for(const t of Dn)this.reserves[t.key]=fx/t.price,this.wallet[t.key]=e?t.tap:0;this.connected=!0,this.account={kind:"guest",practice:!0,address:Lg},this.swaps=[],this.taps=[],this.blockInfoMap=new Map,this.base=wg}save(e){this.settle(e);const t=Math.floor(e/cr+1e-9)+1,i=-t*cr,s=(o,r)=>{const a={};for(const l of r)o[l]!==void 0&&(a[l]=typeof o[l]=="number"&&l[0]==="t"?o[l]+i:o[l]);return a};return{v:1,base:this.base+t,reserves:{...this.reserves},wallet:{...this.wallet},swaps:this.swaps.filter(o=>o.applied).map(o=>s(o,["id","t0","payCoin","recvCoin","amountIn","amountOut","rate","price","tLaunch","tArrive","tSeal","block","applied","tLand","tDone"])),taps:this.taps.filter(o=>o.applied).map(o=>s(o,["id","t0","tLaunch","tArrive","tSeal","block","applied","amounts","first","tShow","tLand","tDone"]))}}restore(e){const t=o=>typeof o=="number"&&Number.isFinite(o),i=o=>!!o&&Dn.every(r=>t(o[r.key])&&o[r.key]>=0),s=(o,r)=>!!o&&r.every(a=>t(o[a])&&o[a]<=0)&&Number.isInteger(o.block)&&o.block<e.base&&o.applied===!0;if(!e||e.v!==1||!Number.isInteger(e.base)||e.base<=wg||!i(e.reserves)||!i(e.wallet)||!Array.isArray(e.swaps)||!Array.isArray(e.taps)||!e.swaps.every(o=>s(o,["t0","tLaunch","tArrive","tSeal"])&&!!Pn[o.payCoin]&&!!Pn[o.recvCoin]&&t(o.amountIn)&&t(o.amountOut)&&t(o.tLand)&&t(o.tDone))||!e.taps.every(o=>s(o,["t0","tLaunch","tArrive","tSeal"])&&i(o.amounts)&&t(o.tLand)&&t(o.tDone)))return!1;this.base=e.base,this.swaps=e.swaps,this.taps=e.taps;for(const o of Dn)this.reserves[o.key]=e.reserves[o.key],this.wallet[o.key]=e.wallet[o.key];this.blockInfoMap=new Map;for(const o of this.taps)this.blockInfoMap.set(o.block,{kind:"tap",swap:o});for(const o of this.swaps)this.blockInfoMap.set(o.block,{kind:"swap",swap:o});return!0}get funded(){for(const e of Dn)if(this.wallet[e.key]>0)return!0;return!1}fill(){if(this.funded)return!1;for(const e of Dn)this.wallet[e.key]=e.tap;return!0}quote(e,t,i,s=this.reserves){const o=s[e],r=s[t],a=i*(1-Ou),l=i>0?a*r/(o+a):0,c=r/o,h=c*(1-Ou),f=i>0?l/i:h,u=i>0?Math.max(0,1-f/h):0;return{recvCoin:t,out:l,rate:f,price:c,impact:u,fee:Ou}}blockAt(e){return this.base+Math.floor(e/cr+1e-9)}blockFloat(e){return this.base+e/cr}submit(e,t,i,s){if(!Pn[t]||!Pn[i]||t===i)return"Choose two different coins";if(!(s>0))return"Enter an amount";if(s>this.wallet[t])return`Not enough ${Pn[t].name} in your wallet`;if(this.busy(e)){const h=this.taps[this.taps.length-1];return h&&e<h.tDone?"Your test coins are still on their way":"A swap is already on its way"}const o=this.quote(t,i,s),r=e+1.25,a=e+2.5,l=Math.ceil((a+.2)/cr),c={id:this.swaps.length+1,t0:e,payCoin:t,recvCoin:i,amountIn:s,amountOut:o.out,rate:o.rate,price:o.price,tLaunch:r,tArrive:a,tSeal:l*cr,block:this.base+l,applied:!1};return c.tLand=c.tSeal+1.15,c.tDone=c.tSeal+2.4,this.swaps.push(c),this.blockInfoMap.set(c.block,{kind:"swap",swap:c}),c}claim(e){if(this.busy(e))return"One moment: something is already on its way to the chain";const t=this.tapWait(e);if(t>0)return`You already took today's test coins. The next ones are ready in ${mp(t)}.`;const i=e+.9,s=e+2,o=Math.ceil((s+.2)/cr),r={id:this.taps.length+1,t0:e,tLaunch:i,tArrive:s,tSeal:o*cr,block:this.base+o,applied:!1,amounts:{},first:!this.funded};for(const a of Dn)r.amounts[a.key]=a.tap;return r.tShow=r.tSeal+To.show,r.tLand=r.tSeal+To.first+To.stagger*(Dn.length-3)+To.flight,r.tDone=r.tLand+To.settle,this.taps.push(r),this.blockInfoMap.set(r.block,{kind:"tap",swap:r}),r}tapWait(e){const t=this.taps[this.taps.length-1];return t?Math.max(0,t.t0+dx-e):0}lastTap(e){const t=this.taps[this.taps.length-1];return t&&e<t.tDone+6?t:null}busy(e){const t=this.swaps[this.swaps.length-1],i=this.taps[this.taps.length-1];return!!t&&e<t.tDone||!!i&&e<i.tDone}current(e){const t=this.swaps[this.swaps.length-1];return t&&e<t.tDone+6?t:null}settle(e){for(const t of this.swaps)!t.applied&&e>=t.tSeal&&(this.reserves[t.payCoin]+=t.amountIn,this.reserves[t.recvCoin]-=t.amountOut,this.wallet[t.payCoin]-=t.amountIn,this.wallet[t.recvCoin]+=t.amountOut,t.applied=!0);for(const t of this.taps)if(!t.applied&&e>=t.tSeal){for(const i of Dn)this.wallet[i.key]+=t.amounts[i.key];t.applied=!0}}recentAt(e,t=6){const i=[];for(let s=this.swaps.length-1;s>=0&&i.length<t;s--){const o=this.swaps[s];e<o.tSeal||i.push({trader:Lg,block:o.block,time:null,ago:e-o.tSeal,pay:o.payCoin,recv:o.recvCoin,amountIn:o.amountIn,amountOut:o.amountOut,hash:null,you:!0,tIn:o.tSeal})}return i}swapCountAt(e){return this.swaps.filter(t=>e>=t.tSeal).length}blockInfo(e,t){const i=this.blockInfoMap.get(e);return i?{kind:i.kind,arrived:t>=i.swap.tArrive}:null}}const px=new Map;let Dg=!1;const JT=n=>String(n||"").replace(/\s+/g," ").trim().slice(0,28),QT=n=>typeof n=="string"&&n.length<2e5&&/^data:image\/(png|jpeg|webp|gif|svg\+xml)[;,]/.test(n)?n:null,mx=()=>{try{window.dispatchEvent(new Event("eip6963:requestProvider"))}catch{}};function gx(){Dg||typeof window>"u"||(Dg=!0,window.addEventListener("eip6963:announceProvider",n=>{const e=n.detail;if(!e||!e.info||!e.provider||typeof e.provider.request!="function")return;const t=String(e.info.rdns||e.info.uuid||e.info.name||"");t&&px.set(t,{id:t,name:JT(e.info.name)||"Browser wallet",icon:QT(e.info.icon),provider:e.provider})}),mx())}function Tc(){if(typeof window>"u")return[];gx(),mx();const n=[...px.values()],e=window.ethereum;return!n.length&&e&&typeof e.request=="function"&&n.push({id:"window.ethereum",name:e.isMetaMask?"MetaMask":e.isCoinbaseWallet?"Coinbase Wallet":"Browser wallet",icon:null,provider:e}),n}const vx=(n,e,t)=>Promise.race([n,new Promise((i,s)=>setTimeout(()=>s(new Error(`${t} did not answer`)),e))]),xx=n=>{let e=n,t=0;for(;e&&t++<5;){if(typeof e.code=="number")return e.code;e=e.cause||e.data&&e.data.originalError||null}return null},yx=n=>xx(n)===4001||/user (rejected|denied|cancell?ed)|rejected by (the )?user|request rejected/i.test(String(n&&n.message||"")),_x=n=>typeof n=="number"?n:parseInt(String(n),/^0x/i.test(String(n))?16:10);async function wx(n){return _x(await vx(n.request({method:"eth_chainId"}),4e3,"the wallet"))}async function eE(n){try{const e=await vx(n.request({method:"eth_accounts"}),2500,"the wallet");return e&&e[0]?String(e[0]):null}catch{return null}}async function bx(n){const e=await n.request({method:"eth_requestAccounts"});if(!e||!e[0])throw new Error("the wallet gave no address");return String(e[0])}async function tE(n,e){const t="0x"+e.chain_id.toString(16);try{await n.request({method:"wallet_switchEthereumChain",params:[{chainId:t}]})}catch(i){if(yx(i)||xx(i)!==4902&&!/unrecognized chain|not been added|unknown chain|addEthereumChain/i.test(String(i&&i.message||"")))throw i;await n.request({method:"wallet_addEthereumChain",params:[{chainId:t,chainName:"Base Sepolia",nativeCurrency:{name:"Sepolia Ether",symbol:"ETH",decimals:18},rpcUrls:e.rpc.slice(0,1),blockExplorerUrls:[e.explorer]}]})}return await wx(n)===e.chain_id}function nE(n,{accounts:e,chain:t}){if(typeof n.on!="function")return()=>{};const i=o=>e(o&&o[0]?String(o[0]):null),s=o=>t(_x(o));return n.on("accountsChanged",i),n.on("chainChanged",s),()=>{try{n.removeListener("accountsChanged",i),n.removeListener("chainChanged",s)}catch{}}}const Wo={seconds:4.4,from:[0,2.2,118],fov:62,power:3,boot:1.5,skip:.7};function iE(n,e=null){let t=Qe(n/Wo.seconds);e&&n>=e.d&&(t=Math.max(t,Ie(e.u,1,eo((n-e.d)/Wo.skip))));const i=1-Wo.boot/Wo.seconds;return{u:t,k:Math.pow(1-t,Wo.power),lens:Math.pow(1-t,Wo.power*.5),b:Qe((t-i)/(1-i)),done:t>=1}}const qs={read:n=>le(.1,.55,n),count:n=>eo(Qe((n-.15)/.6)),turn:n=>Qe((n-.04)/.86),swell:n=>Math.pow(Math.sin(Math.PI*le(.02,.98,n)),2),glass:n=>.4+.6*le(0,.3,n),near:n=>le(.5,1,n),streams:n=>le(.4,.9,n),chrome:n=>le(.35,.9,n),send:n=>Ie(1.6,1,le(0,1,n))},ys={open:.62,stagger:.035,hold:.3,close:.6,growFrom:.14,shrink:.5},Lo=[.001,.005,.01],gp=.005,oh={open:.42,close:.3},c0=n=>(n*100).toFixed(1)+"%",sE=.6,Mx="This app runs on the Base Sepolia test network",Sx=.9,Bh=.5,vp=new Ce(1,1,1),xp=new Ce(.3,1,.62),Qf=new Ce(.42,.86,1),yp=new I,Pa=new Ce,dc=new Ce,po=new I,dl=new I,Yr=new I,Ea=new I,Bu=(n,e)=>(e.wt??n)*.14,bi=(n,e,t)=>n<0?0:Math.exp(-n*e)*(1-Math.exp(-n*t)),Ec=Dn.length,Tx=(n,e)=>{let t=null;for(const i of[n.lastChangeT,n.lastEditT])i!=null&&i>e&&(t==null||i<t)&&(t=i);return t},_p=(n,e)=>!e||e.tClose!=null&&n>=e.tClose+ys.close+ys.stagger*(Ec-1)*.5,wp=(n,e)=>!!e&&e.tClose==null&&n>=e.tOpen+ys.open;function oE(n,e,t){if(!e||n<e.tOpen||_p(n,e))return null;const i=n-e.tOpen,s=e.tClose!=null?n-e.tClose:-1,o=e.side==="pay"?0:Ec-1,r=ys.open-ys.stagger*(Ec-1),a=r-ys.growFrom,l=Dn.map((p,g)=>{const y=Math.abs(g-o)*ys.stagger;if(p.key===t.payCoin||p.key===t.recvCoin){let m=eo(Qe((i-y)/r));return s>=0&&(m*=1-ri(Qe((s-(p.key===e.picked?0:y*.5))/ys.close))),m}let d=eo(Qe((i-ys.growFrom-y)/a));return s>=0&&(d*=1-ri(Qe((s-y*.25)/(ys.close*ys.shrink)))),d}),c=le(0,.4,i)*(s>=0?1-le(0,ys.close*.85,s):1),h=e.side==="pay"?t.payCoin:t.recvCoin,f={},u=e.tPick!=null?le(0,.22,n-e.tPick):1;return f[h]=u,e.prevMark&&e.prevMark!==h&&(f[e.prevMark]=1-u),{K:c,each:l,side:e.side,mark:h,markW:f,hoverW:t.hoverK||{},title:e.side==="pay"?"Choose a coin to pay with":"Choose a coin to receive",flash:e.tPick!=null?bi(n-e.tPick,6,40):0}}const rE=n=>{const e=n*100;return e>0&&e<.005?"<0.01%":e.toFixed(2)+"%"};function rh(n,e){if(e>=1)return n;const t=String(n).replace(/,/g,""),i=parseFloat(t);if(!isFinite(i))return n;const s=(t.split(".")[1]||"").length,[o,r]=(i*e).toFixed(s).split(".");return o.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(r?"."+r:"")}function aE(n,e,t,i){const s=cE(n,e,t,i);return e.net&&mE(n,e,s),s.fail&&s.limit&&(s.limit=null),TE(n,e,t,i,s),t.arrive&&lE(s,t.arrive),s}function lE(n,e){if(e.still)return;if(e.lit){n.send=Math.max(n.send,qs.send(e.b)),n.boot={glass:1,near:qs.near(e.b),u:e.u,b:e.b},n.haze=e.haze||0;return}const t=e.b,i=qs.swell(t),s=qs.streams(t);if(n.readAlpha=(n.readAlpha??1)*qs.read(t),n.detailAlpha=(n.detailAlpha??1)*qs.read(t),n.infoAlpha=(n.infoAlpha??0)*qs.read(t),!n.empty){const r=qs.count(t);n.payText=rh(n.payText,r),n.recvText=rh(n.recvText,r)}const o=1-eo(qs.turn(t));if(n.paySpin=Math.max(n.paySpin,o),n.recvSpin=Math.max(n.recvSpin,o),n.payPulse=Math.max(n.payPulse,i*1.5),n.recvPulse=Math.max(n.recvPulse,i*1.5),n.ringEnergy=Math.max(n.ringEnergy,i*.9),n.ringAngle+=(1-eo(t))*Math.PI*1.5,n.streamIn*=s,n.streamOut*=s,n.send=Math.max(n.send,qs.send(t)),i>.001){const r=n.glassPulse;n.glassPulse=Pa.setRGB(r.r+Qf.r*i*.5,r.g+Qf.g*i*.5,r.b+Qf.b*i*.5)}n.keyCharge=Math.max(n.keyCharge,i*.5),n.boot={glass:qs.glass(t),near:qs.near(t),u:e.u,b:t},n.haze=e.haze||0}function cE(n,e,t,i){const s=t.payCoin,o=t.recvCoin,r=Pn[s],a=Pn[o],l=e.current(n),c=l&&n<l.tDone,h=c?l.amountIn:t.amount,f=e.quote(s,o,h),u=t.lastFlipT!=null?(n-t.lastFlipT)/Sx:-1,p=B=>{if(!B)return null;const X=(n-B.t)/Bh;return X<1&&X>-1?{u:Math.max(0,X),from:B.from}:null},g=oE(n,t.chooser,t),y=g?g.K:0,d={payCoin:s,recvCoin:o,payName:r.name,recvName:a.name,paySym:r.symbol,recvSym:a.symbol,payText:t.editing?t.text===""?"0":bg(t.text):parseFloat(t.text)===h?bg(t.text):ho(h),caret:t.editing&&Math.floor(n*2)%2===0,editing:!!t.editing,recvText:ho(f.out),recvAlpha:1,rateText:ho(Number(f.price.toPrecision(4))),impactText:rE(f.impact),feeText:(f.fee*100).toFixed(2)+"%",block:e.blockAt(n),blockFloat:e.blockFloat(n),beat:e.net?Math.floor(e.blockFloat(n)+1e-9):e.blockAt(n),ringAngle:Bu(n,t),ringIdle:Bu(n,t),ringEnergy:0,streamIn:.22*(1-y),streamOut:.22*(1-y),streamInSpeed:.16,streamOutSpeed:.16,keyHover:t.keyHover,keyDown:0,keyFlash:0,keyCharge:0,keyText:"Swap",flipHover:t.flipHover,flipTurn:u>=0&&u<1?ri(Qe(u/.8)):0,flipU:u>=0&&u<1?u:-1,turn:{pay:p(t.standChange&&t.standChange.pay),recv:p(t.standChange&&t.standChange.recv)},coinTurn:t.coinTurn||null,coinHover:t.coinHover||null,chooser:g,balances:null,connected:e.connected,readAlpha:u>=0&&u<1?le(.05,.6,u):1,paySpin:0,recvSpin:0,payPulse:0,recvPulse:0,send:1,receiptAlpha:0,receiptText:"",glassPulse:Pa.setRGB(0,0,0),packet:null,phase:"idle",burst:{pay:-1,recv:-1},linkHover:t.hoverTarget==="explorer",retryHover:t.hoverTarget==="retry"},m=e.lastTap?e.lastTap(n):null,w=!!m&&n<m.tDone,R=!!m&&m.first,A=e.connected&&(!e.funded||R&&n<m.tShow);if(d.empty=A,d.practice=!!(e.account&&e.account.practice),d.chipFunded=e.connected&&e.funded&&!(R&&n<m.tLand),d.detailAlpha=1,d.infoAlpha=0,d.infoText="Free test coins, once a day",A)d.payText="0",d.recvText="0",d.caret=!1,d.editing=!1,d.detailAlpha=0,d.infoAlpha=1,d.streamIn=0,d.streamOut=0,d.keyText="Get test coins",w||(d.keyCharge=.2+.14*Math.sin(n*2.4),d.tapMint=1);else if(R&&n<m.tShow+1.2){const B=n-m.tShow,X=eo(Qe(B/.7));d.payText=rh(d.payText,X),d.recvText=rh(d.recvText,X),d.detailAlpha=le(.25,.75,B),d.infoAlpha=1-le(0,.3,B);const Q=le(.1,1.1,B);d.streamIn*=Q,d.streamOut*=Q}if(e.connected&&d.chipFunded&&!A&&!g&&!c&&!(u>=0&&u<1)){const B=e.wallet[s]||0,X=t.amount>B*(1+1e-12)&&!e.busy(n);(X||t.editing||t.hoverTarget==="payAmount"||t.hoverTarget==="max")&&(d.payHint={text:`Balance ${Xo(B)} ${r.symbol}`,over:X,hover:t.hoverTarget==="max"},X&&(d.keyText=`Not enough ${r.name}`,d.short=!0))}const N=t.limit??gp,M=t.limitPanel;if(d.limitText=c0(N),d.settingsHover=t.hoverTarget==="settings",M&&!g){const B=n-M.tOpen,X=M.tClose==null?-1:n-M.tClose,Q=t.hoverTarget||"";d.limit={k:le(.12,oh.open,B)*(1-le(0,.18,X)),back:le(0,.22,B)*(1-le(.1,oh.close,X)),value:N,options:Lo.map((Me,he)=>({text:c0(Me),on:Me===N,hover:Q==="limit:"+he||M.kb===he})),closeHover:Q==="limitClose",least:`${gT(f.out*(1-N))} ${a.symbol}`,leastInk:a.text,flash:M.tPick!=null?bi(n-M.tPick,7,40):0}}if(g){d.balances={};for(const B of Dn)d.balances[B.key]=e.connected?d.chipFunded?Xo(e.wallet[B.key]):"0":""}if(t.lastLand){const B=bi(n-t.lastLand.t,5,30)*1.6;t.lastLand.sides.includes("pay")&&(d.payPulse=B),t.lastLand.sides.includes("recv")&&(d.recvPulse=B)}if(t.pressT!=null){const B=n-t.pressT;B>=0&&B<.5&&(d.keyDown=Math.max(d.keyDown,Math.sin(Qe(B/.32)*Math.PI)))}if(e.net&&e.wrongT!=null){const B=le(0,sE,n-e.wrongT);d.archGrey=e.wrong?B:1-B,e.wrong&&(d.wrong=!0,d.keyText="Switch network",d.payHint=null,d.short=!1,d.keyAmber=B,d.tapMint=0,d.keyCharge=Math.max(d.keyCharge*(1-B),B*(.22+.14*Math.sin(n*2.4))),d.infoText=Mx,d.infoAlpha=Math.max(d.infoAlpha*(1-B),B),d.detailAlpha=Math.min(d.detailAlpha,1-B))}const b=m&&m.net?pE:kg;if(m&&(!l||m.t0<=l.t0)&&b(n,m,w,d,t,i,e),!l)return d;if(l.net)return dE(n,l,d,t,i,e),m&&m.t0>l.t0&&b(n,m,w,d,t,i,e),d;const v=Pn[l.payCoin].pulseC,E=Pn[l.recvCoin].pulseC,Z=n-l.t0,U=n-l.tSeal,J=s===l.payCoin&&o===l.recvCoin;n<l.tDone+3.2&&J&&!t.editing&&(d.recvText=ho(l.amountOut),d.rateText=ho(Number(l.price.toPrecision(4)))),d.keyDown=Math.max(d.keyDown,Z<.5?Math.sin(Qe(Z/.34)*Math.PI):0),d.keyFlash=bi(Z,5.5,40)*1.5,d.keyCharge=c?le(.2,.8,Z)*(1-le(-.2,.9,U))*(.55+.25*Math.sin(n*9)):0,c&&(d.keyText=n<l.tArrive?"Sending":n<l.tSeal?"Sealing":"Done"),d.paySpin=ri(Qe(Z/1.1)),d.payPulse=Math.max(d.payPulse,bi(Z,1.6,12)*2.2);const ne=le(.05,.5,Z)*(1-le(1.2,2,Z));d.streamIn=Ie(d.streamIn,1,ne),d.streamInSpeed=.16,d.inBoost=ne;const se=l.tDone-l.t0;if(d.ringAngle=Bu(n,t)+ri(Qe(Z/se))*Math.PI*2*1.5,d.ringEnergy=c?le(.2,1.2,Z)*(1-le(.2,1.6,U))*.8+bi(U,3,30)*1.2:0,d.send=1+.5*le(l.tLaunch-.3,l.tLaunch+.4,n)*(1-le(l.tSeal+.2,l.tSeal+1.6,n)),n>=l.tLaunch&&n<l.tSeal+.25){const B=ri(Qe((n-l.tLaunch)/(l.tArrive-l.tLaunch)));Es(0,Ys,.5,po),i.assemblingPosition(Yr),dl.set(po.x*.4+Yr.x*.6+zu[0],Math.max(po.y,Yr.y)+zu[1],zu[2]),Ea.copy(po).multiplyScalar((1-B)*(1-B)).addScaledVector(dl,2*B*(1-B)).addScaledVector(Yr,B*B);const Q=n>=l.tArrive?Ie(.17,0,Qe((n-l.tArrive)/.35)):Ie(.05,.17,Oh(Qe((n-l.tLaunch)/.35)));Q>.002&&(d.packet={pos:Ea,size:Q,color:dc.copy(v).lerp(vp,.35+.4*B)})}if(U<0)d.recvAlpha=Ie(1,.42,le(.1,.7,Z)),d.phase=n<l.tLaunch?"pouring":n<l.tArrive?"sending":"sealing";else{Ex(n,l,d,U,E);const B=le(.25,.7,U)*(1-le(l.tDone-l.tSeal+4.2,l.tDone-l.tSeal+5.4,U));d.receiptAlpha=B,d.receiptText=`Swap confirmed in block ${Fs(l.block)}`,d.receiptTitle="Swap confirmed",d.receiptBlock=l.block,d.receiptLink=null,d.receiptSub=`Block ${Fs(l.block)} · practice chain`;const X=Tx(t,l.tSeal);X!=null&&n>=X&&(d.receiptAlpha*=1-le(0,.35,n-X))}return m&&m.t0>l.t0&&kg(n,m,w,d,t,i),d}function Ex(n,e,t,i,s){const o=le(0,.35,i)*(1-le(1.2,2.1,i));t.streamOut=Ie(t.streamOut,1,o),t.outBoost=o,t.recvSpin=ri(Qe((i-.25)/1.1));const r=n-e.tLand;t.recvAlpha=r<0?.42:1,t.recvPulse=Math.max(t.recvPulse,bi(r,1.4,14)*2.6),t.landPop=bi(r,5,30),t.burst.recv=r,Pa.copy(s).multiplyScalar(bi(i,2.2,25)*.55+bi(r,2.6,25)*.35),t.glassPulse=Pa,t.phase=n<e.tLand?"sealed":n<e.tDone?"landed":"idle"}function kg(n,e,t,i,s,o){const r=n-e.t0,a=n-e.tSeal;i.keyDown=Math.max(i.keyDown,r<.5?Math.sin(Qe(r/.34)*Math.PI):0),i.keyFlash=bi(r,5.5,40)*1.5;const l=e.first?(.2+.14*Math.sin(n*2.4))*(1-le(.1,.7,r)):0;i.keyCharge=t?Math.max(l,le(.2,.8,r)*(1-le(-.2,.9,a))*(.55+.25*Math.sin(n*9))):0,t&&(i.keyText=n<e.tArrive?"Sending":n<e.tSeal?"Sealing":n<e.tLand?"Coins arriving":"Done"),i.tapMint=t?(e.first?1:le(.1,.6,r))*(1-le(.4,1.4,a)):0;const c=e.tDone-e.t0;if(i.ringAngle=Bu(n,s)+ri(Qe(r/c))*Math.PI*2,i.ringEnergy=t?le(.2,1.2,r)*(1-le(.2,1.6,a))*.6+bi(a,3,30)*1:0,i.send=1+.5*le(e.tLaunch-.3,e.tLaunch+.4,n)*(1-le(e.tSeal+.2,e.tSeal+1.6,n)),n>=e.tLaunch&&n<e.tSeal+.25){const u=ri(Qe((n-e.tLaunch)/(e.tArrive-e.tLaunch)));po.set(0,ih.y,ih.z),o.assemblingPosition(Yr),dl.set(po.x*.4+Yr.x*.6+Gu[0],Math.max(po.y,Yr.y)+Gu[1],Gu[2]),Ea.copy(po).multiplyScalar((1-u)*(1-u)).addScaledVector(dl,2*u*(1-u)).addScaledVector(Yr,u*u);const g=n>=e.tArrive?Ie(.17,0,Qe((n-e.tArrive)/.35)):Ie(.05,.17,Oh(Qe((n-e.tLaunch)/.35)));g>.002&&(i.packet={pos:Ea,size:g,color:dc.copy(xp).lerp(vp,.25+.4*u)})}if(a<0){i.phase=n<e.tLaunch?"asking":n<e.tArrive?"sending":"sealing";return}o.headPosition(yp);const h=Ax(n,e,t,i,a),f=(e.first?le(.05,.5,h):le(.25,.7,a))*(1-le(e.tDone-e.tSeal+4.2,e.tDone-e.tSeal+5.4,a));i.receiptAlpha=f,i.receiptText=`Test coins issued in block ${Fs(e.block)}`,i.receiptTitle="Test coins issued",i.receiptBlock=e.block,i.receiptLink=null,i.receiptSub=`Block ${Fs(e.block)} · practice chain`}function Ax(n,e,t,i,s){const o=n-e.tShow;Pa.copy(xp).multiplyScalar(bi(s,2.2,25)*.45+bi(o,2.6,25)*.25),i.glassPulse=Pa;const r=[];let a=0,l=0,c=null;for(const h of Dn){if(h.key===i.payCoin||h.key===i.recvCoin)continue;const f=e.tSeal+To.first+To.stagger*a,u=(n-f)/To.flight;u>=0&&u<1&&r.push({key:h.key,u,j:a});const p=bi(n-(f+To.flight)+.03,4.5,40);p>l&&(l=p,c=h.key),a++}if(i.fly=r.length?r:null,i.flyFrom=yp,c&&(i.chipFlash={k:Math.min(1,l*1.5),key:c}),e.first){const h=ri(Qe((s-.5)/(To.show-.35)));i.paySpin=Math.max(i.paySpin,h<1?h:0),i.recvSpin=Math.max(i.recvSpin,h<1?h:0),i.payPulse=Math.max(i.payPulse,bi(o,1.4,14)*2.6),i.recvPulse=Math.max(i.recvPulse,bi(o,1.4,14)*2.6),i.landPop=bi(o,5,30),i.burst.pay=o,i.burst.recv=o}return i.phase=n<e.tShow?"issued":t?"landing":"idle",o}const zh={ramp:.8,swap:2.2,tap:1.5,fail:1.2},Ig=Math.PI/9,wa={r:.17,grow:.35,fade:.35,back:.9},zu=xe?[1.5,-2,2.6]:[.3,-.5,3],Gu=xe?[-3.4,-2.6,3.2]:[-.5,-.9,3.6],Fg=l0-5,Vu=new Ce(1,.62,.22),el=new I,Ng=new I;function uE(n,e,t,i,s){const o=n-e;if(o<=0)return 0;const r=zh.ramp,a=g=>g<r?s*g*g/(2*r):s*(g-r/2);if(n<=t)return a(o);const l=t-e,c=a(l),h=s*Math.min(1,l/r),f=Math.min(1,(n-t)/i),u=c+h*i/2,p=Math.ceil(u/Ig-1e-9)*Ig;return c+h*i*(f-f*f/2)+(p-u)*f*f*(3-2*f)}const Ug=n=>n>0?.04*Math.sin(n*2.6)*le(0,.5,n):0,hE=n=>n>0?1+.07*Math.sin(n*6.5)*le(0,.4,n):1;function fE(n,e,t,i,s,o,r){if(s.waitingPosition(el),n<e.tDive){const l=ri(Qe((n-e.tLaunch)/(e.tWait-e.tLaunch)));dl.set(t.x*.4+el.x*.6+i[0],Math.max(t.y,el.y)+i[1],i[2]),r.copy(t).multiplyScalar((1-l)*(1-l)).addScaledVector(dl,2*l*(1-l)).addScaledVector(el,l*l),r.y+=Ug(n-e.tWait)}else el.y+=Ug(e.tDive-e.tWait),s.blockPosition(e.slot,o,Ng),r.copy(el).lerp(Ng,le(0,1,(n-e.tDive)/(e.tArrive-e.tDive)));const a=Ie(.05,wa.r,Oh(Qe((n-e.tLaunch)/wa.grow)))*hE(Math.min(n,e.tArrive)-e.tWait);return n>=e.tArrive?a*(1-Qe((n-e.tArrive)/wa.fade)):a}function Cx(n,e,t,i,s){const o=n-e.tGo,r=n-e.tSeal,a=!!e.failed&&n>=e.tFail,l=a?n-e.tFail:0,c=n<e.tDone,h=c?1:a?1-le(0,.7,l):0;if(t.keyDown=Math.max(t.keyDown,o<.5?Math.sin(Qe(o/.34)*Math.PI):0),t.keyFlash=bi(o,5.5,40)*1.5,t.ringAngle=t.ringIdle+uE(n,e.tGo,a?e.tFail:e.tSeal,a?zh.fail:e.tDone-e.tSeal,s.ring),t.ringEnergy=h*le(.2,1.2,o)*(1-le(.2,1.6,r))*s.energy+(c?bi(r,3,30)*s.seal:0),t.send=1+.5*le(e.tLaunch-.3,e.tLaunch+.4,n)*(1-le(e.tSeal+.2,e.tSeal+1.6,n))*(a?h:1),n>=e.tLaunch&&n<e.tArrive+wa.fade&&!(a&&(e.tFail<e.tLaunch||l>=wa.back))){const f=a?e.tFail:n;let u=fE(f,e,s.from,s.bend,i,t.blockFloat,Ea);dc.copy(s.color).lerp(vp,s.white+.4*ri(Qe((f-e.tLaunch)/(e.tWait-e.tLaunch)))),a&&(Ea.lerp(s.from,ri(l/wa.back)),u*=1-le(.25,wa.back,l),dc.lerp(Vu,le(0,.35,l)*.85)),u>.002&&(t.packet={pos:Ea,size:u,color:dc})}return{d0:o,dS:r,failed:a,live:c,on:h}}const Jl={in:.5,out:.45,send:.34,line:.3},Og={open:"Opening your wallet",fees:"Adding test ETH",allowing:"Allowing",confirm:"Confirm in your wallet"};function Rx(n,e,t,i){if(!e.own)return;const s=Math.min(e.tGo,e.failed?e.tFail:si),o=e.kind==="swap"?Pn[e.payCoin].name:"",r=i.askAt(n);r&&r.rec===e&&(t.ask={step:r.step,n:r.n,of:r.of},t.phase="wallet",t.keyText=r.step==="allow"?`Allow ${o}`:Og[r.step]||Og.open);const a=le(0,Jl.in,n-e.t0)*(1-le(0,Jl.out,n-s));if(a<=0)return;t.hold=a,t.send=Ie(t.send,Jl.send,a),t.keyCharge=Math.max(t.keyCharge,a*(.26+.18*Math.sin((n-e.t0)*3.2-1.2)));let l=null,c=null;for(const u of e.asks)u.of>1&&u.t<=n&&(l||(l=u),u.t<=s&&(c=u));if(!l||!c)return;const h=le(0,Jl.line,n-l.t)*(1-le(0,Jl.line,n-s)),f=c.step==="allow"?`Let the pool move your ${o}`:c.step==="allowing"?"Permission on its way to a block":"Confirm the swap in your wallet";t.infoText=`Step ${c.n} of ${c.of} · ${f}`,t.infoAlpha=Math.max(t.infoAlpha*(1-h),h),t.detailAlpha=Math.min(t.detailAlpha,1-h)}function Px(n,e,t,i,s,o,r){let a=r*(1-le(Fg,Fg+1.2,n-e.tDone))*(1-le(0,.3,n-e.tNext));const l=Tx(i,e.tSeal);l!=null&&n>=l&&(a*=1-le(0,.35,n-l)),t.receiptAlpha=a,t.receiptText=`${o} in block ${Fs(e.block)}`,t.receiptTitle=o,t.receiptBlock=e.block,t.receiptSub=`Block ${Fs(e.block)}`,t.receiptLink=s.explorer&&e.hash?`${s.explorer}/tx/${e.hash}`:null}function dE(n,e,t,i,s,o){const r=Pn[e.payCoin].pulseC,a=Pn[e.recvCoin].pulseC;Es(0,Ys,.5,po);const{d0:l,dS:c,failed:h,live:f,on:u}=Cx(n,e,t,s,{ring:zh.swap,energy:.8,seal:1.2,from:po,bend:zu,color:r,white:.35}),p=t.payCoin===e.payCoin&&t.recvCoin===e.recvCoin;!h&&n<e.tDone+3.2&&p&&!i.editing&&(t.recvText=ho(n<e.tSeal?e.quoteOut:e.amountOut),t.rateText=ho(Number(e.price.toPrecision(4)))),t.keyCharge=u*le(.2,.8,l)*(1-le(-.2,.9,c))*(.55+.25*Math.sin(n*9)),f&&(t.keyText=n<Math.max(e.tWait,e.tSent)?"Sending":n<e.tSeal?"Sealing":"Done");const g=h?u:1,y=e.own&&n<e.tGo;t.paySpin=ri(Qe(l/1.1)),t.payPulse=Math.max(t.payPulse,bi(l,1.6,12)*2.2);const d=le(.05,.5,l)*(1-le(1.2,2,l))*g;if(t.streamIn=Ie(t.streamIn,1,d),t.streamInSpeed=.16,t.inBoost=d,c<0){t.recvAlpha=Ie(1,.42,le(.1,.7,l)*g),t.phase=h?"idle":y?"wallet":n<e.tLaunch?"pouring":n<Math.max(e.tWait,e.tSent)?"sending":"sealing",Rx(n,e,t,o);return}Ex(n,e,t,c,a),Px(n,e,t,i,o,"Swap confirmed",le(.25,.7,c))}function pE(n,e,t,i,s,o,r){po.set(0,ih.y,ih.z);const{d0:a,dS:l,failed:c,live:h,on:f}=Cx(n,e,i,o,{ring:zh.tap,energy:.6,seal:1,from:po,bend:Gu,color:xp,white:.25}),u=.2+.14*Math.sin(n*2.4),p=e.first?u*(1-le(.1,.7,a)):0,g=le(.2,.8,a)*(1-le(-.2,.9,l))*(.55+.25*Math.sin(n*9));if(i.keyCharge=h?Math.max(p,g):c?Ie(i.empty?u:0,g,f):0,h&&(i.keyText=n<Math.max(e.tWait,e.tSent)?"Sending":n<e.tSeal?"Sealing":n<e.tLand?"Coins arriving":"Done"),i.tapMint=h?(e.first?1:le(.1,.6,a))*(1-le(.4,1.4,l)):c?i.empty?1:f:0,l<0){i.phase=c?"idle":n<e.tLaunch?"asking":n<Math.max(e.tWait,e.tSent)?"sending":"sealing",Rx(n,e,i,r);return}o.blockPosition(e.slot,i.blockFloat,yp);const y=Ax(n,e,h,i,l);Px(n,e,i,s,r,"Test coins issued",e.first?le(.05,.5,y):le(.25,.7,l))}const Tu="Nothing was swapped. Your coins are where they were.",Bg={swap:{price:["The price moved past your limit",Tu],refused:["The pool refused the swap",Tu],balance:["Not enough coins for this swap",Tu],send:["The network did not take the swap","Nothing was sent. Your coins are where they were."],fees:["No test ETH for the network fee","Nothing was sent. The fee wallet of this showcase needs a refill."],service:["The fee service did not answer","Nothing was sent. Try again in a moment."],slow:["The network is taking longer than usual","The swap may still arrive. The display will show it if it does."],cancel:["You cancelled in your wallet","Nothing was sent. Your coins are where they were."],allow:["The permission did not go through",Tu],network:["Your wallet is on another network","Nothing was sent. Switch it to Base Sepolia and try again."]},tap:{refused:["The tap refused the request","It hands out test coins once a day to each wallet."],send:["The network did not take the request","Nothing was sent. Try again in a moment."],fees:["No test ETH for the network fee","Nothing was sent. The fee wallet of this showcase needs a refill."],service:["The fee service did not answer","Nothing was sent. Try again in a moment."],slow:["The network is taking longer than usual","The test coins may still arrive."],cancel:["You cancelled in your wallet","Nothing was sent. The test coins are still there for you."],network:["Your wallet is on another network","Nothing was sent. Switch it to Base Sepolia and try again."]}};function mE(n,e,t){t.netUp=e.up;const i=e.failure(n);if(!i)return;const s=Bg[i.kind]||Bg.swap,[o,r]=s[i.failed.why]||s.send,a=1-le(0,hx,n-i.tGone);t.fail={k:le(.45,.9,n-i.tFail)*a,back:le(.05,.55,n-i.tFail)*a,kind:i.kind,why:i.failed.why,title:o,sub:r,action:"Try again"},n<i.tGone&&!e.busy(n)&&(t.keyText="Try again",t.phase="refused");const l=bi(n-i.tFail,2.4,22)*(i.failed.why==="cancel"?.14:.42);if(l>.002){const c=t.glassPulse;t.glassPulse=Pa.setRGB(c.r+Vu.r*l,c.g+Vu.g*l,c.b+Vu.b*l)}}const Gh=.7,ah=["swap","pools","activity"],Lx=xe?7:6,Oc={open:.36,close:.26},bp={open:1.9,close:1.3},gE={open:.9,close:.9},vE=new I,Dx=n=>n.replace(/\B(?=(\d{3})+(?!\d))/g,",");function xE(n,e){const t=e.tab||"swap",i=e.tabChange,s=i?Qe((n-i.t)/Gh):1,o=i&&s<1?i.from:t,r=a=>t===a?o===a?1:s:o===a?1-s:0;return{name:t,from:o,u:s,swap:r("swap"),pools:r("pools"),activity:r("activity")}}function yE(n,e,t){if(!e||n<e.tOpen)return 0;const i=s=>Qe((s-e.tOpen)/t.open);return e.tClose!=null&&n>=e.tClose?i(e.tClose)*(1-Qe((n-e.tClose)/t.close)):i(n)}const kx=(n,e,t)=>!e||e.tClose!=null&&n>=e.tClose+t.close;function Ix(n,e){if(!e||n<e.t0)return 0;const t=e.T||bp,i=s=>Qe((s-e.t0)/t.open);return e.tBack!=null&&n>=e.tBack?i(e.tBack)*(1-Qe((n-e.tBack)/t.close)):i(n)}function Fx(n,e){const t=Ix(n,e);return e&&e.T?t>=.5?1:0:t}const _E=(n,e)=>e&&e.T?le(0,1,Math.abs(2*Ix(n,e)-1)):1,Nx=(n,e)=>!e||e.tBack!=null&&n>=e.tBack+(e.T||bp).close;function zg(n){const e=Math.abs(n);if(!isFinite(n)||e===0)return"0";if(e>=1e4)return Fs(n);if(e>=100){const[t,i]=n.toFixed(2).split(".");return Dx(t)+(i==="00"?"":"."+i)}return e>=1||e>=.1&&Math.abs(n*100-Math.round(n*100))<1e-9?n.toFixed(2):ho(n)}const wE=n=>Math.abs(n)>=1e6?(n/1e6).toFixed(2)+"M":Xo(n);function Gg(n){const[e,t]=Ar(n).split(".");return Dx(e)+(t?"."+t:"")}const Eu=new Map;function Ux(n,e=n){const t=n+"|"+Math.floor(e/60);let i=Eu.get(t);if(i===void 0){const s=new Date(n*1e3),o=new Date(e*1e3);i=s.toDateString()===o.toDateString()?s.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",second:"2-digit"}):s.toLocaleDateString("en-US",{month:"short",day:"numeric"})+", "+s.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"}),Eu.size>600&&Eu.clear(),Eu.set(t,i)}return i}const bE=n=>{const e=new Date(n*1e3);return e.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})+", "+e.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",second:"2-digit"})},Ox=n=>n<5?"just now":n<60?`${Math.floor(n)} s ago`:`${Math.floor(n/60)} min ago`,ME=n=>n&&n.length>12?n.slice(0,6)+"…"+n.slice(-4):n||"";function Bx(n,e,t){const i=Pn[n.pay],s=Pn[n.recv];return{pay:n.pay,recv:n.recv,block:n.block,blockText:Fs(n.block),time:n.time!=null?Ux(n.time,t??n.time):Ox(n.ago??0),payText:`${zg(n.amountIn)} ${i.symbol}`,recvText:`${zg(n.amountOut)} ${s.symbol}`,you:!!n.you,trader:n.trader,hash:n.hash||null,tIn:n.tIn??null,link:e.explorer?n.hash?`${e.explorer}/tx/${n.hash}`:`${e.explorer}/block/${n.block}`:null}}function Vg(n,e){const t=Bx(n,e,null),i=Pn[n.pay],s=Pn[n.recv],o=e.quote(n.pay,n.recv,0).fee;return t.line=`${t.payText} for ${t.recvText}`,t.payFull=`${Gg(n.amountIn)} ${i.symbol}`,t.recvFull=`${Gg(n.amountOut)} ${s.symbol}`,t.rate=`1 ${i.symbol} = ${ho(Number((n.amountOut/n.amountIn).toPrecision(5)))} ${s.symbol}`,t.fee=`${ho(Number((n.amountIn*o).toPrecision(4)))} ${i.symbol} (${(o*100).toFixed(2)}%)`,t.when=n.time!=null?bE(n.time):"Practice chain · no clock time",t.clock=n.time!=null?Ux(n.time,n.time):Ox(n.ago??0),t.wallet=ME(n.trader)+(n.you?" · you":""),t.payInk=i.ink,t.recvInk=s.ink,t}const SE=(n,e)=>!!n&&!!e&&n.block===e.block&&n.trader===e.trader&&n.pay===e.pay&&n.recv===e.recv&&n.amountIn===e.amountIn;function TE(n,e,t,i,s){const o=xE(n,t);s.tab=o;const r=t.blockView||null,a=Fx(n,r),l=1-le(0,.35,a);if(s.blockK=a,o.activity>0||t.detail||r){const f=e.shown?e.shown.time:null,u=e.recentAt?e.recentAt(n,Lx):[],p=u.map(w=>Bx(w,e,f)),g=t.hoverTarget||"",y=r?r.row:t.detail?t.detail.row:null;let d=p.length?Qe(g.startsWith("row:")?Number(g.slice(4)):t.rowMark??0,0,p.length-1):-1;if(y){const w=u.findIndex(R=>SE(R,y));w>=0&&(d=w)}const m={k:le(.55,1,o.activity)*l,rows:p,raw:u,mark:d,practice:!!s.practice,lineTo:null,fresh:p.length&&p[0].tIn!=null?n-p[0].tIn:99};if(d>=0&&i&&(m.k>.3||a>0)){const w=e.slotOf?e.slotOf(p[d].block):p[d].block,R=Math.floor(s.blockFloat)-w;R>=0&&R<=i.archShown&&(m.lineTo=i.blockPosition(w,s.blockFloat,vE),s.markSlot=w)}s.activity=m}const c=yE(n,t.detail,Oc);if(c>0){const f=t.hoverTarget||"";s.detail={k:c*l,row:Vg(t.detail.row,e),hover:f.startsWith("detail")?f:null,kb:t.detail.kb??null}}a>0&&(s.blockView={k:a,e:ri(a),lid:ri(le(.66,1,a)),row:Vg(r.row,e),from:r.from||null,hover:t.hoverTarget==="blockExplorer"});let h=1;if(o.pools>0){const f=o.swap>0,u=(Ec-1)/2;h=f?1:le(.55,1,o.pools),s.pool={k:le(.55,1,o.pools)*l,lin:o.pools,grow:h,body:f?eo(le(.15,1,o.pools)):le(.35,1,o.pools),each:Dn.map((p,g)=>f?ri(Qe(o.pools*1.18-.06*Math.abs(g-u))):1),move:f?ri(o.pools):1,stores:Dn.map(p=>({key:p.key,name:p.name,amount:Xo(e.reserves[p.key]),short:wE(e.reserves[p.key]),fill:Qe(.62*e.reserves[p.key]/(fx/p.price),.05,.98)})),fee:s.feeText,swaps:Fs(e.swapCountAt?e.swapCountAt(n):0),coins:Ec,flow:s.outBoost||0,pay:s.payCoin,recv:s.recvCoin}}s.coinScale=(o.pools>0?h:le(.55,1,o.swap))*l}const Vh={blocks:9,spacing:1.6,lead:4.15,size:1.12,floor:-.6,plates:9,cam:[0,1,16.5],look:[0,-.1,0],fov:26},ed=`
vec3 env(vec3 d){
  float up = d.y * 0.5 + 0.5;
  vec3 c = mix(vec3(0.008, 0.012, 0.022), vec3(0.045, 0.062, 0.10), smoothstep(0.35, 1.0, up));
  c += vec3(1.0, 0.98, 0.95) * smoothstep(0.72, 0.97, d.y) * 1.25;
  c += vec3(0.70, 0.84, 1.0) * smoothstep(0.62, 0.96, dot(d, normalize(vec3(0.75, 0.22, 0.62)))) * 0.85;
  c += vec3(1.0, 0.76, 0.46) * smoothstep(0.66, 0.97, dot(d, normalize(vec3(-0.80, 0.12, 0.58)))) * 0.75;
  c += vec3(0.42, 0.55, 0.80) * pow(max(1.0 - abs(d.y), 0.0), 7.0) * 0.30;
  return c;
}`,Hg=(n,e,t)=>n<0?0:Math.exp(-n*e)*(1-Math.exp(-n*t)),EE=[[0,[1,.7,.28]],[.27,[.98,.82,.58]],[.37,[.72,.83,1]],[1,[.34,.54,1]]],AE=[[0,[.95,.6,.22]],[.27,[.86,.63,.36]],[.36,[.46,.56,.84]],[1,[.24,.42,.95]]],td=(n,e,t=EE)=>{let i=0;for(;i<t.length-2&&n>t[i+1][0];)i++;const s=t[i],o=t[i+1],r=Qe((n-s[0])/(o[0]-s[0]));return e.setRGB(Ie(s[1][0],o[1][0],r),Ie(s[1][1],o[1][1],r),Ie(s[1][2],o[1][2],r))};function CE(n,e,t){const i=[],s=(n-e)/2,o=e/2,r=40;for(let a=0;a<r;a++){const l=a/r*Math.PI*2,c=Math.cos(l),h=Math.sin(l);i.push(new I(c*o+Math.sign(c||1)*s,h*o,0))}return new Sc(new th(i,!0,"catmullrom",.5),72,t,10,!0)}function zx(n,e){const t=Vh,i=t.blocks,s=t.size,o=t.floor,r=new Qr,a=new Qr,l=new Zs(t.fov,16/9,.1,400),c={uTime:{value:0},tWorld:{value:null},tBlur:{value:null},tBlurSoft:{value:null},uHorizon:{value:.63},uSweep:{value:-99},uAll:{value:0}},h=fe=>(fe-t.lead)*t.spacing,f=new wt(new wn(2,2),new bn({uniforms:c,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:`precision highp float; uniform float uHorizon; varying vec2 vUv;
      void main(){ float h = abs(vUv.y - uHorizon); float x = vUv.x - 0.5;
        vec3 c = mix(vec3(0.0155, 0.021, 0.038), vec3(0.007, 0.010, 0.020), smoothstep(0.0, 0.42, h));
        c += vec3(0.008, 0.012, 0.022) * exp(-h * 9.0) * exp(-x * x * 3.0);
        gl_FragColor = vec4(c, 1.0); }`}));f.frustumCulled=!1,f.renderOrder=-100,r.add(f);const u=Co(51907),p=[];for(let fe=0;fe<54;fe++){const Oe=u(),pe=(u()-.5)*2*(30+Oe*46),be=2.6+u()*5.2,Xe=5+u()*17+(u()<.22?12:0);Math.abs(pe)<3.4&&Xe>13||p.push({x:pe,z:-26-Oe*60,w:be,d:3+u()*4,h:Xe,seed:Math.floor(u()*640)/64})}const g=new ls(1,1,1),y=new Float32Array(p.length*3),d=new Float32Array(p.length),m=new bn({uniforms:c,vertexShader:`attribute vec3 aScale; attribute float aSeed; varying vec3 vL; varying vec3 vN; varying vec3 vS; varying float vSeed; varying vec3 vW;
      void main(){ vL = position * aScale; vS = aScale; vN = normal; vSeed = aSeed; vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`precision highp float; uniform float uTime; varying vec3 vL; varying vec3 vN; varying vec3 vS; varying float vSeed; varying vec3 vW;
      float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      void main(){
        vec2 uv = abs(vN.x) > 0.5 ? vec2(vL.z, vL.y) : vec2(vL.x, vL.y);
        float hgt = uv.y + vS.y * 0.5;
        vec2 g = vec2(uv.x / 0.42, hgt / 0.40); vec2 id = floor(g), f = fract(g);
        float fw = max(fwidth(g.x), fwidth(g.y)); float aa = clamp(fw, 0.03, 0.45);
        float win = smoothstep(0.26, 0.26 + aa, f.x) * smoothstep(0.74, 0.74 - aa, f.x) * smoothstep(0.30, 0.30 + aa, f.y) * smoothstep(0.70, 0.70 - aa, f.y);
        float r = h21(id + vSeed * 13.0);
        float lit = step(0.90, r) * (0.7 + 0.3 * sin(uTime * (0.4 + r) + r * 40.0));
        vec3 wc = mix(vec3(0.42, 0.62, 0.86), vec3(0.30, 0.80, 0.78), step(0.5, h21(id * 1.7 + 3.0)));
        float dist = clamp((-vW.z - 20.0) / 70.0, 0.0, 1.0);
        vec3 col = vec3(0.007, 0.010, 0.019) + wc * win * lit * 0.11 * (1.0 - smoothstep(0.3, 0.9, fw)) * step(abs(vN.y), 0.5);
        col = mix(col, vec3(0.013, 0.018, 0.034), 0.30 + 0.45 * dist);
        gl_FragColor = vec4(col, 1.0); }`}),w=new gn,R=()=>{const fe=new Hn(g,m,p.length);return fe.frustumCulled=!1,fe},A=R();p.forEach((fe,Oe)=>{w.makeScale(fe.w,fe.h,fe.d),w.setPosition(fe.x,o+fe.h/2,fe.z),A.setMatrixAt(Oe,w),y.set([fe.w,fe.h,fe.d],Oe*3),d[Oe]=fe.seed}),g.setAttribute("aScale",new jn(y,3)),g.setAttribute("aSeed",new jn(d,1)),r.add(A);const N=pp(),M=[];for(let fe=0;fe<9;fe++){const Oe=u()<.3,pe=(u()-.5)*60,be=o+1.2+u()*6.5,Xe=-30-u()*30,Ze=2.2+u()*3.2;M.push({x:pe,y:be,z:Xe,sc:Ze,c:Oe?[.105,.062,.02]:[.016,.075,.08],ph:u()*6.28})}const b=fe=>{const Oe=new Hn(new wn(1,1),new _n({map:N,transparent:!0,blending:Wn,depthWrite:!1,depthTest:!1}),fe);return Oe.instanceColor=new jn(new Float32Array(fe*3),3),Oe.frustumCulled=!1,Oe},v=b(M.length);v.renderOrder=-50,r.add(v);const E=new Ta(s,s,s,4,.085),Z=new Float32Array(i*3),U=new Float32Array(i*4);E.setAttribute("aTint",new jn(Z,3)),E.setAttribute("aState",new jn(U,4));const J=fe=>new bn({uniforms:c,side:fe,transparent:!0,depthWrite:!1,blending:_v,blendEquation:Wr,blendSrc:wv,blendDst:Zu,vertexShader:`attribute vec3 aTint; attribute vec4 aState; varying vec3 vL; varying vec3 vN; varying vec3 vW; varying vec3 vTint; varying vec4 vState;
      void main(){ vL = position / ${(s/2).toFixed(4)}; vTint = aTint; vState = aState;
        mat4 mm = modelMatrix * instanceMatrix; vN = normalize(mat3(mm) * normal);
        vec4 w = mm * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`precision highp float; uniform float uTime; uniform float uSweep;
      varying vec3 vL; varying vec3 vN; varying vec3 vW; varying vec3 vTint; varying vec4 vState; ${ed}
      void main(){
        vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
        vec3 V = normalize(cameraPosition - vW);
        vec3 a = abs(vL);
        float mx = max(a.x, max(a.y, a.z));
        float mid = a.x + a.y + a.z - mx - min(a.x, min(a.y, a.z));                         // near 1 along the twelve edges
        vec2 fuv = a.z >= mx ? vL.xy : (a.x >= mx ? vec2(-vL.z * sign(vL.x), vL.y) : vL.xz);    // where on its face this point is
        float rim = smoothstep(0.922, 0.962, mid);                                            // the polished bevel: one thin bright line
        float wall = exp(-pow(abs((mid - 0.845) / 0.013), 2.0));                                    // the inner edge of the glass wall: a second, fainter line
        float dense = smoothstep(0.58, 0.95, mid);                                            // glass is denser to look through near its edges
        float line = smoothstep(0.936, 0.956, mid);
        float fres = pow(max(1.0 - abs(dot(n, V)), 0.0), 3.0);
        vec3 refl = env(reflect(-V, n));
        float solid = vState.x, glow = vState.y, flash = vState.z;
        float sweep = exp(-pow(abs((vW.x - uSweep) * 0.9), 2.0));
        // a pane of polished glass catches the room as a soft band of light across it, brightest toward the upper left
        float sheen = pow(clamp(0.5 + 0.42 * (fuv.y - fuv.x), 0.0, 1.0), 3.0) * (1.0 - 0.6 * rim);
        float band = exp(-pow(abs((fuv.y - fuv.x * 0.6 - 0.30) / 0.16), 2.0)) * 0.6;
        vec3 edgeCol = mix(vec3(0.84, 0.91, 1.0), vTint, 0.66);
        // the edges carry the block's light; the panes between them stay clear, so what is inside can be seen
        vec3 edges = edgeCol * (rim * 0.78 + wall * 0.085) + refl * (0.42 * fres + 0.30 * rim) * mix(vec3(1.0), vTint, 0.30);
        vec3 panes = vTint * (0.008 + 0.030 * dense) + mix(vec3(0.62, 0.74, 0.95), vTint, 0.55) * (sheen * 0.052 + band * 0.012) + refl * 0.012;
        vec3 glass = edges * (0.56 + glow * 2.5 + flash * 3.4 + sweep * 0.45) + panes * (0.56 + glow * 0.55 + flash * 1.8 + sweep * 0.30);
        vec3 wire = vec3(0.30, 0.42, 0.64) * (line * (0.115 + 0.5 * sweep) + 0.006 * dense);
        vec3 col = mix(wire, glass, solid);
        float alpha = mix(line * 0.22 + 0.04 * dense, 0.025 + 0.30 * rim + 0.05 * dense + 0.10 * fres + 0.04 * sheen, solid);
        gl_FragColor = vec4(col, alpha * (gl_FrontFacing ? 1.0 : 0.6)); }`}),ne=J(ws),se=J(Ko),B=t.plates,X=i*B,Q=11,Me=new Ta(1,1,1,2,.06),he=new Float32Array((X+Q)*4);Me.setAttribute("aColor",new jn(he,4));const _e=new bn({uniforms:c,vertexShader:`attribute vec4 aColor; varying vec4 vColor; varying vec3 vN; varying vec3 vW;
      void main(){ vColor = aColor; mat4 mm = modelMatrix * instanceMatrix; vN = normalize(mat3(mm) * normal);
        vec4 w = mm * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`precision highp float; varying vec4 vColor; varying vec3 vN; varying vec3 vW; ${ed}
      void main(){
        vec3 n = normalize(vN), V = normalize(cameraPosition - vW);
        float ndl = max(dot(n, normalize(vec3(-0.25, 0.9, 0.42))), 0.0);
        float fres = pow(max(1.0 - max(dot(n, V), 0.0), 0.0), 3.0);
        vec3 c = vColor.rgb * (0.030 + 0.30 * ndl) + env(reflect(-V, n)) * mix(vec3(1.0), vColor.rgb, 0.80) * (0.035 + 0.30 * fres);
        c += vColor.rgb * vColor.a;
        gl_FragColor = vec4(c, 1.0); }`}),$e=(i-1)*3,je=CE(.345,.205,.037),Se=new Float32Array($e*4);je.setAttribute("aState",new jn(Se,4));const ft=new bn({uniforms:c,vertexShader:`attribute vec4 aState; varying vec4 vState; varying vec3 vN; varying vec3 vW;
      void main(){ vState = aState; mat4 mm = modelMatrix * instanceMatrix; vN = normalize(mat3(mm) * normal);
        vec4 w = mm * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`precision highp float; uniform float uSweep; varying vec4 vState; varying vec3 vN; varying vec3 vW; ${ed}
      void main(){
        vec3 n = normalize(vN), V = normalize(cameraPosition - vW);
        float fres = pow(max(1.0 - max(dot(n, V), 0.0), 0.0), 3.0);
        float sweep = exp(-pow(abs((vW.x - uSweep) * 0.9), 2.0));
        vec3 chrome = env(reflect(-V, n)) * (0.72 + 0.7 * fres) * mix(vec3(1.0), vState.rgb, 0.36) + vState.rgb * 0.030;
        chrome *= 1.0 + 0.8 * sweep;
        vec3 ghost = vec3(0.005, 0.008, 0.014) + vec3(0.26, 0.36, 0.56) * pow(max(fres, 0.0), 0.7) * (0.30 + 0.4 * sweep);
        gl_FragColor = vec4(mix(ghost, chrome, vState.a), 1.0); }`}),nt=new Cs;nt.scale.y=-1,nt.position.y=2*o,r.add(nt);const Y=(fe,Oe,pe,be=0)=>{const Xe=new Hn(fe,Oe,pe),Ze=new Hn(fe,Oe,pe);return Ze.instanceMatrix=Xe.instanceMatrix,Xe.frustumCulled=Ze.frustumCulled=!1,Xe.renderOrder=Ze.renderOrder=be,a.add(Xe),nt.add(Ze),Xe},me=Y(Me,_e,X+Q,0),ye=Y(je,ft,$e,0),ve=Y(E,ne,i,2),He=Y(E,se,i,4);He.instanceMatrix=ve.instanceMatrix,nt.children.forEach(fe=>{fe.geometry===E&&(fe.instanceMatrix=ve.instanceMatrix)});const ot=R();ot.instanceMatrix=A.instanceMatrix,nt.add(ot);const $t=3,mt=b($t),Ot=b($t);Ot.instanceMatrix=mt.instanceMatrix,Ot.instanceColor=mt.instanceColor,mt.renderOrder=6,a.add(mt),nt.add(Ot);const At=new wt(new wn(2,2),new bn({uniforms:c,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tWorld; uniform sampler2D tBlur; uniform sampler2D tBlurSoft; uniform float uHorizon; varying vec2 vUv;
      void main(){
        vec3 sharp = texture2D(tWorld, vUv).rgb;
        float d = uHorizon - vUv.y;                                   // how far down the floor this point is
        float below = smoothstep(-0.002, 0.010, d);
        // the mirror picture: nearly sharp at the foot of the blocks, smeared downward more and more toward the viewer, as a
        // polished floor smears it, and dimmer the farther down it goes
        float sm = 0.004 + d * 0.085;
        vec3 a = sharp * 0.22;
        a += (texture2D(tWorld, vUv + vec2(0.0, sm * 0.5)).rgb + texture2D(tWorld, vUv - vec2(0.0, sm * 0.5)).rgb) * 0.17;
        a += (texture2D(tWorld, vUv + vec2(0.0, sm)).rgb + texture2D(tWorld, vUv - vec2(0.0, sm)).rgb) * 0.12;
        a += (texture2D(tWorld, vUv + vec2(0.0, sm * 1.6)).rgb + texture2D(tWorld, vUv - vec2(0.0, sm * 1.6)).rgb) * 0.10;
        vec3 b = texture2D(tBlur, vUv).rgb * 0.5 + (texture2D(tBlur, vUv + vec2(0.0, 0.02)).rgb + texture2D(tBlur, vUv - vec2(0.0, 0.02)).rgb) * 0.25;
        vec3 fl = mix(a, b * 0.55, smoothstep(0.07, 0.30, d)) * (0.62 * exp(-d * 6.0));
        fl += vec3(0.0030, 0.0044, 0.0085) + vec3(0.0030, 0.0042, 0.0075) * exp(-d * 7.0);       // the glossy floor itself: a little of the sky near the horizon
        gl_FragColor = vec4(mix(sharp, fl, below), 1.0); }`}));At.frustumCulled=!1,At.renderOrder=-1e3,a.add(At);const yt=Co(7741),Mt=Array.from({length:Q},(fe,Oe)=>({off:Oe/Q+yt()*.05,x:(yt()-.5)*.52,z:(yt()-.5)*.4,s:.115+yt()*.085,r:yt()*6.28,sp:.7+yt()*.9,c:Oe%3})),O=[[1,.7,.32],[.94,.86,.74],[.62,.74,1]],Jt=new ks,zt=new bs,dt=new I,Re=new I,D=new Ce,_=new Ce,W=new ks().setFromAxisAngle(new I(1,0,0),Math.PI/2),ce=new ks,de=new Ce(1,.8,.5),ae={w:.58,h:.046,pitch:.066,y0:-.3};let Ye=16/9;const Fe={back:r,front:a,camera:l,U:c,resize(fe,Oe){Ye=fe/Oe,l.aspect=Ye,l.updateProjectionMatrix()},update(fe,Oe,pe=[],be=0,Xe=void 0){c.uTime.value=fe,Fe.clock=fe,c.tWorld.value=e.worldTexture,c.tBlur.value=e.glassTexture,c.tBlurSoft.value=e.glassTextureSoft;const Ze=Qe(Oe)*i,qe=Math.min(i,Math.floor(Ze+1e-6)),kt=Ze-qe,H=Math.tan(mr.degToRad(t.fov/2)),Te=t.cam[2],Ne=H*Te*Ye,Ke=Math.max(0,(t.lead+.35)*t.spacing-Ne),Le=Xe??Qe(Ze-.5,0,i-1),ue=Qe(h(Le)*.9,-Ke,Ke)+Math.sin(fe*.21)*.1;l.position.set(ue+t.cam[0],t.cam[1]+Math.sin(fe*.17+1)*.03,Te),l.lookAt(ue+t.look[0],t.look[1],t.look[2]),l.updateMatrixWorld(),c.uHorizon.value=.5+.5*((t.cam[1]-t.look[1])/Te-(t.cam[1]-o)/(Te+48))/H,c.uSweep.value=-11+fe*5.2%30;let Be=0;for(let Ge=0;Ge<i;Ge++){const rn=h(Ge),Mn=Ge<qe,vn=Ge===qe,$n=pe[Ge]!=null?fe-pe[Ge]:Mn?99:-1,es=Ge===0?fe-be:pe[Ge-1]!=null?fe-pe[Ge-1]:Ge<=qe?99:-1,Sn=Mn?Hg($n,3.2,26):0,ci=Mn?1:vn?le(0,.32,es):0;td(Ge/(i-1),D),vn?D.lerp(de,.85):Mn&&D.lerp(de,Qe(Sn*1.6));const Qt=Mn?.2+.25*Math.exp(-Math.max(0,$n)*1.2):vn?.8+.1*Math.sin(fe*5):0;Z.set([D.r,D.g,D.b],Ge*3),U.set([ci,Qt,Sn,0],Ge*4);const Ui=1+.07*Sn;dt.set(rn,0,0),Re.setScalar(Ui),w.compose(dt,ce,Re),ve.setMatrixAt(Ge,w),td(Ge/(i-1),_,AE),vn&&_.lerp(de,.35);const ts=Mn?B:vn?Math.floor(kt*B+1e-6):0,ms=vn?kt*B-ts:0;for(let ni=0;ni<B;ni++){const Os=Ge*B+ni,ii=ni<ts,ns=vn&&ni===ts&&ts<B;if(!ii&&!ns){Re.setScalar(1e-5),dt.set(rn,0,0),w.compose(dt,ce,Re),me.setMatrixAt(Os,w);continue}const Si=ae.y0+ni*ae.pitch+(ns?(1-ms*ms)*.55:0),ko=ns?le(0,.35,ms):1;dt.set(rn,Si,0),Re.set(ae.w*ko,ae.h,ae.w*ko),w.compose(dt,ce,Re),me.setMatrixAt(Os,w);const _i=ni===ts-1&&vn?.22:0;he.set([_.r,_.g,_.b,.012+_i+.5*Sn+(ns?.3:0)],Os*4)}if(vn||Mn&&$n<1.4){const ni=vn?(.25+.03*Math.sin(fe*5))*ci:.55*Hg($n,2.6,22);Be<$t&&(dt.set(rn,0,-.2),Re.setScalar(vn?3.1:4.2),w.compose(dt,l.quaternion,Re),mt.setMatrixAt(Be,w),_.copy(D).multiplyScalar(ni),mt.setColorAt(Be,_),Be++)}}for(;Be<$t;Be++)Re.setScalar(1e-5),dt.set(0,0,0),w.compose(dt,ce,Re),mt.setMatrixAt(Be,w),mt.setColorAt(Be,_.setRGB(0,0,0));const Ct=h(Math.min(qe,i-1)),Yt=qe<i?le(0,.3,pe[qe-1]!=null?fe-pe[qe-1]:99):0;for(let Ge=0;Ge<Q;Ge++){const rn=Mt[Ge],Mn=X+Ge,vn=((fe*.92+rn.off)%1+1)%1,$n=ae.y0+Math.floor(kt*B)*ae.pitch+.06,es=Ie(1.34,$n,vn*vn),Sn=rn.s*le(0,.12,vn)*(1-le(.9,1,vn))*Yt;dt.set(Ct+rn.x*(1-.45*vn),es,rn.z*(1-.45*vn)),zt.set(fe*2.1*rn.sp+rn.r,fe*1.6*rn.sp+rn.r*2,rn.r),Jt.setFromEuler(zt),Re.setScalar(Math.max(Sn,1e-5)),w.compose(dt,Jt,Re),me.setMatrixAt(Mn,w);const ci=O[rn.c];he.set([ci[0],ci[1],ci[2],.1],Mn*4)}for(let Ge=0;Ge<i-1;Ge++){const rn=Ge+1<=qe?Ge+1===qe?le(0,.3,pe[Ge]!=null?fe-pe[Ge]:99):1:0,Mn=h(Ge)+t.spacing/2;td((Ge+.5)/(i-1),D);for(let vn=0;vn<3;vn++){const $n=Ge*3+vn;dt.set(Mn+(vn-1)*.215,0,0),Re.setScalar(1),w.compose(dt,vn===1?W:ce,Re),ye.setMatrixAt($n,w),Se.set([D.r,D.g,D.b,rn],$n*4)}}M.forEach((Ge,rn)=>{dt.set(Ge.x,Ge.y,Ge.z),Re.setScalar(Ge.sc),w.compose(dt,l.quaternion,Re),v.setMatrixAt(rn,w);const Mn=.75+.25*Math.sin(fe*.7+Ge.ph);v.setColorAt(rn,_.setRGB(Ge.c[0]*Mn,Ge.c[1]*Mn,Ge.c[2]*Mn))});for(const Ge of[me,ye,ve,mt,v])Ge.instanceMatrix.needsUpdate=!0;mt.instanceColor.needsUpdate=!0,v.instanceColor.needsUpdate=!0,E.attributes.aTint.needsUpdate=!0,E.attributes.aState.needsUpdate=!0,Me.attributes.aColor.needsUpdate=!0,je.attributes.aState.needsUpdate=!0},dispose(){for(const fe of[g,E,Me,je])fe.dispose();for(const fe of[m,ne,se,_e,ft,f.material,At.material])fe.dispose();N.dispose()}};return Fe}const u0=n=>(n=Qe(n),.14*n+.86*(n*n*(3-2*n)));function RE(n){let e=0,t=1;for(let i=0;i<30;i++){const s=(e+t)/2;u0(s)<n?e=s:t=s}return(e+t)/2}const lh="cdx1:",h0="cdx1";function Gx(n){try{const e=window[n],t="cdx.try";return e.setItem(t,"1"),e.removeItem(t),e}catch{return null}}const Hu=Gx("localStorage"),PE=Gx("sessionStorage"),ch=n=>!!n&&typeof n=="object"&&!Array.isArray(n),Vx=()=>{try{const n=window.name||"";return n===""||n.startsWith(lh)}catch{return!1}};function LE(){try{const n=window.name||"";if(!n.startsWith(lh))return null;const e=JSON.parse(n.slice(lh.length));return ch(e)?e:null}catch{return null}}function Wg(n){try{return Vx()?(window.name=Object.keys(n).length?lh+JSON.stringify(n):"",!0):!1}catch{return!1}}function DE(){try{const n=history.state,e=ch(n)?n[h0]:null;return ch(e)?e:null}catch{return null}}function $g(n){try{const e=history.state,t=ch(e)?{...e}:{};return Object.keys(n).length?t[h0]={...n}:delete t[h0],history.replaceState(Object.keys(t).length?t:null,""),!0}catch{return!1}}const Wu=()=>LE()||DE(),kE=!Hu&&!!Wu(),IE=Vx(),FE={getItem(n){const e=Wu();return e&&typeof e[n]=="string"?e[n]:null},setItem(n,e){const t=Wu()||{};t[n]=String(e);const i=Wg(t),s=$g(t);if(!i&&!s)throw new Error("nothing here can be written")},removeItem(n){const e=Wu();e&&n in e&&(delete e[n],Wg(e),$g(e))}};function Hx(n){const e=n||FE;return{get(t){try{return e.getItem(t)}catch{return null}},set(t,i){try{return e.setItem(t,String(i)),!0}catch{return!1}},remove(t){try{e.removeItem(t)}catch{}}}}const Eo=Object.assign(Hx(Hu),{lasting:!!Hu,inTab:!Hu&&(IE||kE)}),f0=Hx(PE),kn=new URLSearchParams(location.search),Qn=Qo==="capture";Qn&&document.documentElement.classList.add("capture");const vo=!1,NE=Qo==="probe",Wx=parseFloat(kn.get("t")||"0"),Jo=document.getElementById("gl"),bt=n=>document.getElementById(n),Hh=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,tl=Hh?"tap":"click";Hh&&!xe&&(document.querySelector(".cap-hint").textContent="Any key or tap takes over");if(xe){document.body.classList.add("tall"),oc&&document.body.classList.add("short");const n=document.documentElement.style;n.setProperty("--bar",zi.bar+"px"),n.setProperty("--strip",zi.strip+"px"),n.setProperty("--tabs",zi.tabs+"px"),n.setProperty("--air",zi.air+"px"),document.querySelector(".bar").after(document.querySelector(".tabs")),bt("ui").insertBefore(bt("poolline"),bt("backBtn")),document.querySelector(".cap-hint").textContent="Tap anywhere to take over",document.querySelector("#cursor svg").innerHTML='<circle cx="12" cy="12" r="9.6" fill="rgba(255,255,255,0.24)" stroke="rgba(255,255,255,0.92)" stroke-width="1.3"/>',bt("amt").setAttribute("enterkeyhint","done")}const UE=()=>{const n=bt("safe");return n&&parseFloat(getComputedStyle(n).paddingBottom)||0},d0="cdx.turn.v1",Bi=(()=>{if(Qn||vo)return null;try{const n=f0.get(d0);if(!n)return null;f0.remove(d0);const e=JSON.parse(n);return e&&typeof e=="object"&&Date.now()-e.at<12e4?e:null}catch{return null}})();function OE(){try{f0.set(d0,JSON.stringify({at:Date.now(),pay:S.payCoin,recv:S.recvCoin,amount:S.amount,text:S.text,tab:S.tab,practice:ge===mo&&(mo.swaps.length||mo.taps.length)?mo.save(ee):null}))}catch{}}if(!Qn&&!vo&&!sT){let n=window.innerWidth;window.addEventListener("resize",()=>{const e=window.innerWidth;e!==n&&(n=e,nx(e,window.innerHeight)!==xe&&(OE(),location.reload()))})}const Jr={high:{cap:1.5,samples:4},medium:{cap:1,samples:2},low:{cap:.75,samples:0}},Xg=["high","medium","low"],p0="cdx.gfx.v1",m0="cdx.motion.v1",BE=!Eo.lasting&&(()=>{try{return window.self!==window.top}catch{return!0}})(),pl=n=>Qn?null:Eo.get(n),Mp=(n,e)=>{Qn||Eo.set(n,e)},Sp=n=>{Qn||Eo.remove(n)},$x=!Qn&&typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,uh=Jr[kn.get("gfx")]?kn.get("gfx"):Jr[pl(p0)]?pl(p0):null,Is={level:uh||"high",chosen:!!uh},pc=["full","calm"].includes(kn.get("motion"))?kn.get("motion"):["full","calm"].includes(pl(m0))?pl(m0):null,Fn={calm:pc?pc==="calm":$x,chosen:!!pc,k:0};Fn.k=Fn.calm?1:0;const Tp=.2,wr={base:0,at:0,rate:Fn.calm?Tp:1},Xx=n=>wr.base+(n-wr.at)*wr.rate,ti=new VS({canvas:Jo,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:Qn});ti.outputColorSpace=Jn;ti.toneMapping=Po;ti.autoClear=!1;let br=Math.min(window.devicePixelRatio||1,kn.has("pr")?parseFloat(kn.get("pr")):Jr[Is.level].cap);ti.setPixelRatio(br);const oi=new dT(ti);let g0=null;Jo.addEventListener("webglcontextlost",n=>{n.preventDefault(),g0&&g0()});oi.samples=kn.has("samples")?parseInt(kn.get("samples"),10):Jr[Is.level].samples;const On=new Zs(Fi.fov,16/9,.1,900);let Ki=null,hn=null,Ro=null;const qx=n=>n===!0||n===1||n==="1"||n==="true"||n==="",Yx=kn.has("fresh")?qx(kn.get("fresh")):Qo==="live"&&!kn.has("funded"),mo=new ZT;mo.reset({funded:!Yx});const zE=!!(Bi&&Bi.practice)&&mo.restore(Bi.practice);let ge=mo;const Kx=Bi&&ah.includes(Bi.tab)?Bi.tab:ah.includes(kn.get("view"))?kn.get("view"):"swap",ml=Bi&&Js(Bi.pay)?Bi.pay:Js(kn.get("pay"))?kn.get("pay"):"btc";let hh=Bi&&Js(Bi.recv)?Bi.recv:Js(kn.get("recv"))?kn.get("recv"):ml==="eth"?"btc":"eth";hh===ml&&(hh=ml==="eth"?"btc":"eth");const Ac=(n,e,t)=>e===t?n:Number((n*ge.reserves[t]/ge.reserves[e]).toPrecision(3)),jx=n=>n==="btc"?{amount:.1,text:"0.10"}:{amount:Ac(.1,"btc",n),text:Ar(Ac(.1,"btc",n))},S={payCoin:ml,recvCoin:hh,...Bi&&Bi.amount>0&&Number(Bi.text)===Bi.amount?{amount:Bi.amount,text:String(Bi.text)}:jx(ml),editing:!1,keyHover:0,flipHover:!1,pressT:null,lastFlipT:null,lastChangeT:null,lastEditT:null,all:null,lastLand:null,chooser:null,standChange:{pay:null,recv:null},coinTurn:null,coinHover:{pay:0,recv:0},hoverK:{},kbPick:null,pointer:new ht(0,0),pointerSmooth:new ht(0,0),hoverTarget:null,cursor:null,panel:null,panelWas:null,wt:0,limit:gp,limitPanel:null,arrive:null,tab:Kx,tabChange:null,rowMark:null,detail:null,blockView:null};let ee=Wx,fh=-1,v0=-1,Cc=1;function Hr(){const n=window.innerWidth,e=window.innerHeight;ti.setPixelRatio(br),ti.setSize(n,e,!1);const t=Math.round(n*br),i=Math.round(e*br);oi.glassLevels=Qe(Math.round(Math.log2(i/720))+4,3,6),oi.setSize(t,i);const s=n/e,o=Math.tan(mr.degToRad(Fi.fov/2))*(16/9);let r=s>=16/9?Math.tan(mr.degToRad(Fi.fov/2)):o/s;Cc=1;const a=Math.tan(mr.degToRad(33));r>a&&(Cc=r/a,r=a),$r=mr.radToDeg(Math.atan(r))*2,xe&&(Ao=dp(n,e,us.A,UE()),r=Ao.tanV,$r=zi.fov,hn&&(hn.restY=Ao.y)),On.fov=$r,On.aspect=s,On.updateProjectionMatrix(),Ki&&(Ki.U.uViewH.value=i/(2*r)),hn&&hn.resize(t,i),Ro&&Ro.resize(n,e),wh()}let $r=Fi.fov,Ao=null;function Au(n){Math.abs(n-On.fov)<1e-4||(On.fov=n,On.updateProjectionMatrix(),Ki&&(Ki.U.uViewH.value=oi.h/(2*Math.tan(mr.degToRad(n/2)))))}let dh=null;function GE(n,e=null){if(dh){const u=dh;Au(u.fov||Fi.fov),On.position.set(u.pos[0],u.pos[1],u.pos[2]),On.up.set(0,1,0),On.lookAt(u.look[0],u.look[1],u.look[2]),u.roll&&On.rotateZ(u.roll),On.updateMatrixWorld();return}const t=1-Fn.k,i=S.pointerSmooth.x*(1-Fn.k),s=S.pointerSmooth.y*(1-Fn.k);let o=Fi.x+Math.sin(n*.13)*.1*t+i*.55,r=Fi.y+Math.sin(n*.17+1)*.035*t+s*.22,a=Fi.z*Cc+(Cc-1)*0;Ao&&(o=Math.sin(n*.13)*.18*t+i*.9,r=Ao.y+Math.sin(n*.17+1)*.06*t+s*.36,a=Ao.z),e&&e.k>0?(o+=(Wo.from[0]-o)*e.k,r+=(Wo.from[1]-r)*e.k,a+=(Wo.from[2]-a)*e.k,Au(Ie($r,Math.max($r+8,Wo.fov),e.lens))):Au($r);let l=i*.1,c=.02+s*.04,h=0;Ao&&(c=Ao.y+s*.04);const f=Fx(n,S.blockView);if(f>0){const u=ri(f),p=ri(Math.min(1,f/.66)),g=Math.max(1,(xe?.95:1.5)/On.aspect),y=Xs.look[0]+(Xs.pos[0]-Xs.look[0])*g+i*.3,d=Xs.look[1]+(Xs.pos[1]-Xs.look[1])*g+s*.12,m=Xs.look[2]+(Xs.pos[2]-Xs.look[2])*g;o=Ie(o,y,u),r=Ie(r,d,u)+.55*Math.sin(Math.PI*u),a=Ie(a,m,u),l=Ie(l,Xs.look[0],p),c=Ie(c,Xs.look[1],p),h=Ie(h,Xs.look[2],p),Au(Ie($r,Math.min($r,Xs.fov),u))}On.position.set(o,r,a),On.lookAt(l,c,h),On.updateMatrixWorld()}const Xs=xe?{pos:[ga[0],ga[1]+.75,ga[2]+4.11],look:[ga[0],ga[1]-.3,ga[2]],fov:42}:{pos:[0,4.3,4.46],look:[0,3.53,.35],fov:42},VE={kind:"swap",arrived:!0};let x0=null,y0=null;function Aa(n){const e=Cr(n);if(e&&e.stage==="loading"){qE(n,e);return}_0(n,e)}function ph(n,e=null){ge.settle(n),x0&&x0(n),S.arrive=e;const t=Xx(n);S.wt=t,GE(n,e),e&&(e.haze=e.still?0:HE()*(e.lit?WE:1));const i=aE(n,ge,S,Ki);i.chip=A0,Ki.U.uSend.value=Ie(i.send,Math.min(i.send,1),Fn.k);const s=i.markSlot??null;return Ki.update(t,{blockFloat:i.blockFloat,blockInfo:o=>ge.blockInfo(o,n)||(o===s?VE:null),approach:e?e.approach:0,haze:e?e.haze:0,pay:i.payCoin,recv:i.recvCoin,grey:i.archGrey||0},On),hn.update(t,i,On),i}const Ql=new I(0,js,.3);function HE(){const n=Ao?Math.hypot(Ao.y-Ql.y,Ao.z-Ql.z):Math.hypot(Fi.x,Fi.y,Fi.z*Cc-Ql.z),e=Math.hypot(Fi.x,Fi.y,Fi.z-Ql.z),t=On.position.distanceTo(Ql)-(n-e);return 1-Math.exp(-.021*Math.max(t-11,0)*1.2)}function _0(n,e=null,t=!1){const i=ph(n,e),s=e?e.fade:_E(n,S.blockView);e||s<1?(oi.mFinal.uniforms.uFade.value=s,$u=!0):$u&&(oi.mFinal.uniforms.uFade.value=1,$u=!1),oi.render(Ki.scene,hn.scene,On,n),!t&&(Jx(n,i),xy(i),Cp(e),Zn=i)}let Zn=null,$u=!1;const Ks={hold:.25,out:.35,in:.4,minLoad:1.6,load:2.2},Ep=Qo==="live"&&!Qn&&!vo,WE=.45;let mn=null;function $E(n={}){Ro||(Ro=zx(ti,oi),Ro.resize(window.innerWidth,window.innerHeight));const e=Vh.blocks,t=n.load!=null?Number(n.load):Ks.load,i=n.pin!=null?Qe(Number(n.pin)):null;mn={t0:ee,load:t,pin:i,real:0,shown:0,sealT:[],tDone:i!=null?null:ee+t,flight:n.flight!=null?n.flight!==!1:!Fn.calm,skip:null};for(let s=0;s<e;s++)(i==null||(s+1)/e<=i+1e-9)&&(mn.sealT[s]=ee+t*RE((s+1)/e));return!0}function Cr(n){if(y0)return y0(n);const e=mn;if(!e||n<e.t0)return null;if(e.tDone==null||n<e.tDone+Ks.hold+Ks.out){const o=e.load==null?e.shown:e.pin!=null?Math.min(e.pin,u0((n-e.t0)/e.load)):u0((n-e.t0)/e.load);return{stage:"loading",p:Qe(o),fade:e.tDone==null?1:1-le(e.tDone+Ks.hold,e.tDone+Ks.hold+Ks.out,n)}}const t=n-(e.tDone+Ks.hold+Ks.out),i=le(0,Ks.in,t);if(!e.flight)return t>=Ks.in?null:{stage:"flight",u:1,k:0,lens:0,b:1,approach:0,fade:i,still:!0};const s=iE(t,e.skip);return s.done?null:{stage:"flight",...s,approach:1-le(.72,1,s.u),fade:i,lit:Ep}}const Pi=(n=ee)=>!!mn&&!!Cr(n);function Ap(){const n=mn,e=n&&Cr(ee);return!e||e.stage!=="flight"||e.still||n.skip?!1:(n.skip={d:ee-(n.tDone+Ks.hold+Ks.out),u:e.u},!0)}function XE(n,e){const t=mn;if(!t||t.load!=null||t.tDone!=null)return;const i=Vh.blocks,s=t.shown,o=t.real<1?Math.max(0,t.next-t.real)*.7*(1-Math.exp(-(e-t.realT)/1.5)):0,r=Math.max(0,Math.min(1,t.real+o)-t.shown),a=Math.min(1/Ks.minLoad,Math.max(r*3.2,t.real>=1?.3:0));t.v+=(a-t.v)*(1-Math.exp(-n*7)),t.shown=Math.min(1,t.shown+Math.min(r,t.v*n)),t.follow+=(Qe(t.shown*i-.5,0,i-1)-t.follow)*(1-Math.exp(-n*5));for(let l=Math.floor(s*i+1e-6);l<Math.floor(t.shown*i+1e-6);l++)t.sealT[l]=e;t.shown>=1-1e-9&&(t.shown=1,t.tDone=e)}function fr(n){const e=mn;e&&e.load==null&&n>e.real&&(e.real=Math.min(1,n),e.realT=ee)}function qE(n,e){Ro.update(n,e.p,mn.sealT,mn.t0,mn.load==null?mn.follow:void 0),oi.mFinal.uniforms.uFade.value=e.fade,$u=!0,oi.render(Ro.back,Ro.front,Ro.camera,n),Cp(e)}const qg=bt("ui"),w0=bt("loader"),b0=bt("loadPct");let M0="boot";function Cp(n){const e=!!n&&n.stage==="loading",t=e?Math.min(100,Math.floor(n.p*100+1e-6)):100,i=n?Math.round(n.fade*50)/50:1,s=n?e?0:Math.round((n.still||n.lit?n.fade:qs.chrome(n.b))*50)/50:1,o=`${n?n.stage:""}|${t}|${i}|${s}`;o!==M0&&(M0=o,document.body.classList.toggle("is-loading",e),document.body.classList.toggle("is-intro",!!n),w0.hidden=!e,e&&(b0.textContent=t+"%",b0.setAttribute("aria-valuenow",String(t)),w0.style.opacity=i.toFixed(2)),s<1?qg.style.setProperty("--chrome",s.toFixed(2)):qg.style.removeProperty("--chrome"))}const nd=bt("blockno"),rs=bt("wallet"),id=bt("toast"),S0=document.querySelector(".blockline"),Zx=[...document.querySelectorAll(".tab")],La=bt("backBtn"),ol=bt("poolline"),YE=bt("plFee"),KE=bt("plSwaps"),jE=bt("plCoins"),ZE=bt("poolList"),JE=bt("recList");let Yg=0;function ji(n,e=2600){window.demo.said=n,!Qn&&(id.textContent=n,id.classList.add("show"),clearTimeout(Yg),Yg=setTimeout(()=>id.classList.remove("show"),e))}let mh="";function Jx(n,e){e.block!==fh&&(fh=e.block,nd.textContent=Fs(e.block));const t=(e.blockFloat-Math.floor(e.blockFloat))*cr,i=t<.5?Math.round((1-t/.5)**2*40)/40:0;if(i!==v0){v0=i;const p=(g,y)=>Math.round(g+(y-g)*(1-i));nd.style.color=`rgb(${p(255,95)},${p(255,240)},${p(255,180)})`,nd.style.textShadow=i>0?`0 0 12px rgba(95,240,180,${i.toFixed(3)}), 0 1px 6px rgba(0,0,0,0.8)`:""}const s=Pn[S.payCoin],o=Pn[S.recvCoin],r=ge.connected?e.chipFunded?`${s.key}:${Xo(ge.wallet[s.key])}|${o.key}:${Xo(ge.wallet[o.key])}`:"empty":"off";r!==mh&&(mh=r,ge.connected?(rs.classList.add("is-on"),rs.innerHTML=`${iy()}<span class="bal">${e.chipFunded?`${Xo(ge.wallet[s.key])} ${s.symbol} · ${Xo(ge.wallet[o.key])} ${o.symbol}`:"no coins yet"}</span>`):(rs.classList.remove("is-on"),rs.textContent="Connect wallet"),bh(),wh());const a=e.chipFlash?Math.round(e.chipFlash.k*40)/40:0,l=a>0?e.chipFlash.key+a:"";if(l!==E0)if(E0=l,a>0){const p=Pn[e.chipFlash.key].poolC,g=`${Math.round(Math.min(1,p.r)*255)},${Math.round(Math.min(1,p.g)*255)},${Math.round(Math.min(1,p.b)*255)}`;rs.style.boxShadow=`0 0 ${(6+22*a).toFixed(1)}px rgba(${g},${(.85*a).toFixed(3)}), 0 0 14px rgba(${g},${(.55*a).toFixed(3)}) inset`,rs.style.borderColor=`rgba(${g},${(.6+.4*a).toFixed(3)})`,rs.style.transform=`scale(${(1+.05*a).toFixed(3)})`}else rs.style.boxShadow="",rs.style.borderColor="",rs.style.transform="";const c=e.netUp===!1,h=e.blockK>.5?"block":S.tab,f=!!e.wrong,u=(e.practice?"p":"n")+(e.empty?"e":"f")+(c?"d":"")+(f?"w":"")+h;if(u!==_h){_h=u,T0.classList.toggle("is-practice",e.practice||c||f),Qx.textContent=e.practice?"Practice":f?"Wrong network":c?"Reconnecting":"Testnet";const p=e.practice?"Practice mode":"Public test network";xe?qo.textContent=f?"Press the key to switch your wallet · nothing is sent until then":h==="block"?"The block that holds this swap":h==="activity"?e.practice?"The swaps you make here · tap a row to see it in full":"Every swap this pool has made · tap a row":h==="pools"?"One pool holds all seven coins":e.empty?"Test coins only · press the key for your first coins":"Test coins · no real money · tap a coin to change it":(gh=f?"Press the key to switch your wallet · nothing is sent until then":h==="block"?`${p} · the block that holds this swap · Back or Esc returns to the list`:h==="activity"?e.practice?`${p} · the swaps you make here are listed · ${tl} a row to see it in full`:`${p} · every swap this pool has made · ${tl} a row to see it in full`:h==="pools"?`${p} · one pool holds all seven coins · every swap puts one coin in and takes another out`:e.empty?`${p} · test coins only · press the key for your first coins`:`${p} · test coins · no real money · ${tl} a coin to change it`,ey=f?"Press the key to switch your wallet":h==="block"?"The block that holds this swap":h==="activity"?e.practice?"The swaps you make here":"Every swap this pool has made":h==="pools"?"One pool holds all seven coins":e.empty?"Press the key for your first test coins":"Test coins · no real money",ty=f?"Press the key to switch your wallet":h==="block"?"The block that holds this swap":h==="activity"?e.practice?`The swaps you make here · ${tl} a row`:`Every swap this pool has made · ${tl} a row`:h==="pools"?"One pool holds all seven coins":e.empty?"Press the key for your first test coins":`No real money · ${tl} a coin to change it`,ny=h!=="block",Rp())}QE(n,e),tA(n,e),dA(n),uA(n)}const T0=document.querySelector(".pill"),Qx=bt("net"),qo=bt("note");let gh="",ey="",ty="",ny=!0;function Rp(){if(xe||!gh)return;const n=window.innerHeight<=520,e=n?ty:gh;qo.textContent!==e&&(qo.textContent=e);let t=Math.max(S0.getBoundingClientRect().right,La.hidden?0:La.getBoundingClientRect().right);n&&ny&&(t=Math.max(t,window.innerWidth*.63)),qo.getBoundingClientRect().left<t+10&&(qo.textContent=ey)}xe||window.addEventListener("resize",Rp);let vh="",xh="",yh="";function QE(n,e){const t=e.pool?Math.round(e.pool.k*50)/50:0,i=Math.round(le(.55,.9,e.blockK||0)*50)/50,s=Math.round((1-le(0,.3,e.blockK||0))*50)/50,o=`${t}|${i}|${s}|${e.pool?e.pool.swaps:""}|${e.pool?e.pool.fee:""}`;if(o!==vh){vh=o;const r=ol.hidden;ol.hidden=!(t>0),ol.style.opacity=t.toFixed(2),xe&&document.body.style.setProperty("--pool",t.toFixed(2)),e.pool&&(YE.textContent=e.pool.fee,KE.textContent=e.pool.swaps,jE.textContent=String(e.pool.coins)),La.hidden=!(i>0),La.style.opacity=i.toFixed(2),S0.style.visibility=s>0?"":"hidden",S0.style.opacity=s<1?`calc(var(--chrome, 1) * ${s.toFixed(2)})`:"",r!==ol.hidden&&Rp()}if(e.pool){const r=e.pool.stores.map(a=>a.amount).join("|");r!==xh&&(xh=r,ZE.replaceChildren(...e.pool.stores.map(a=>{const l=document.createElement("li");return l.textContent=`${a.name}: ${a.amount} ${Pn[a.key].symbol} in the pool`,l})))}if(e.activity){const r=e.activity.rows,a=r.map(l=>l.block+l.payText+l.recvText+(l.hash||"")+l.time).join("|");a!==yh&&(yh=a,JE.replaceChildren(...r.map(l=>{const c=document.createElement("li");if(c.textContent=`${l.time}: ${l.payText} for ${l.recvText}, block ${l.blockText}${l.you?", your swap":""}. `,l.link){const h=document.createElement("a");h.href=l.link,h.target="_blank",h.rel="noopener",h.textContent="See it on the public record",c.appendChild(h)}return c})))}}let E0="",_h="";const iy=()=>ge.account&&ge.account.kind==="own"?"Your wallet":"Guest wallet",A0=[.86,.93];function wh(){const n=rs.getBoundingClientRect();n.width&&(A0[0]=(n.left+n.width/2)/window.innerWidth*2-1,A0[1]=-((n.top+n.height/2)/window.innerHeight*2-1))}const nl=document.querySelector(".bar");function bh(){xe||Qn||vo||!nl||(nl.classList.add("is-run"),nl.classList.remove("is-brief"),nl.scrollWidth>nl.clientWidth+.5&&nl.classList.add("is-brief"))}bh();!xe&&!Qn&&!vo&&(window.addEventListener("resize",()=>{bh(),wh()}),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{bh(),wh()}));const C0={open:.3,close:.22},R0=bt("scrim"),Oi=bt("walletPanel"),sy=bt("wpTitle"),oy=bt("wpAddrText"),Kg=bt("wpCopied"),Bc=bt("aboutBtn"),mc=bt("aboutDuo"),ry=bt("abNet"),ba=bt("abPool"),ay=bt("abNoPool"),Pp=[...document.querySelectorAll("[data-gfx]")],Lp=[...document.querySelectorAll("[data-motion]")],Mh={wallet:Oi,about:mc},eA=bt("wpList"),jg=bt("wpExplore"),P0=bt("wpNoRecord"),ea=bt("wpTap"),L0=bt("wpTapNote"),ly=bt("wpFoot"),Rc={};for(const n of Dn){const e=document.createElement("li");e.dataset.coin=n.key,e.innerHTML=`<span class="ico" style="--c:${n.bar}"></span><span class="nm">${n.name}</span><span class="bal">0</span>`,eA.appendChild(e),Rc[n.key]={li:e,ico:e.firstChild,bal:e.lastChild,text:""}}function Dp(n=null){if(!hn||!Dc())return!1;const e=hn.thumbs(88,n);for(const t of Dn)if(e[t.key]){const i=new Image;i.alt="",i.src=e[t.key],Rc[t.key].ico.replaceChildren(i)}return!0}const kp=n=>n.slice(0,6)+"…"+n.slice(-4),Pc=(n,e)=>!!n&&(n.tClose==null||e<n.tClose+C0.close),Zg=(n,e)=>{if(!n)return 0;const t=eo(Qe((e-n.tOpen)/C0.open));return n.tClose==null||e<n.tClose?t:t*(1-pT(Qe((e-n.tClose)/C0.close)))},Ns=n=>!!S.panel&&S.panel.tClose==null,Jg=(n,e)=>[S.panel,S.panelWas].some(t=>!!t&&t.name===n&&Pc(t,e)),Sh=(n,e)=>Math.max(S.panel&&S.panel.name===n?Zg(S.panel,e):0,S.panelWas&&S.panelWas.name===n?Zg(S.panelWas,e):0);let Do="",Xu="",D0="",k0=!1,Qg=!1,gc=null;function tA(n,e){const t=Math.round(Sh("wallet",n)*100)/100,i=Math.round(Sh("about",n)*100)/100,s=Math.max(t,i).toFixed(2);s!==D0&&(D0=s,R0.hidden=!(s>0),R0.style.opacity=s,qo.style.opacity=s>0?(1-s).toFixed(2):""),sA(n,e,t),nA(n,i)}function nA(n,e){const t=e>0;if(t!==Qg&&(Qg=t,mc.hidden=!t,Bc.setAttribute("aria-expanded",t?"true":"false")),!t){Xu="";return}const i=ge.account,s=`${e}|${i.practice}|${Is.level}|${Fn.calm}`;if(s!==Xu){Xu=s,mc.style.opacity=Math.min(1,e*1.25).toFixed(2),mc.style.transform=e<1?`translateY(${((e-1)*12).toFixed(1)}px) scale(${(.975+.025*e).toFixed(4)})`:"",ry.textContent=i.practice?"Practice chain in this page":"Base Sepolia test network",ba.hidden=i.practice,ay.hidden=!i.practice,i.practice||(ba.textContent=kp(Fc.pool),ba.href=`${ge.explorer}/address/${Fc.pool}`);for(const o of Pp)o.setAttribute("aria-pressed",o.dataset.gfx===Is.level?"true":"false");for(const o of Lp)o.setAttribute("aria-pressed",o.dataset.motion==="calm"===Fn.calm?"true":"false")}}const iA=.16,ev=bt("wpMain"),sd=bt("wpPick"),Mr=bt("wpOwn"),cy=bt("wpPickLede"),Lc=bt("wpWallets"),I0=bt("wpPickNote"),uy=bt("wpPickBack");let F0="?";function sA(n,e,t){const i=t>0;if(i!==k0&&(k0=i,Oi.hidden=!i,rs.setAttribute("aria-expanded",i?"true":"false")),!i){Do="";return}const s=ge.account,o=ge.tapWait(n),r=!!ge.lastTap(n)&&n<ge.lastTap(n).tDone,a=s.kind==="own",l=!!ge.wrong,c=ge.busy(n),h=_t.face==="pick",f=Math.round(le(0,iA,n-_t.faceT)*20)/20,u=o>0?mp(o):"";let p=`${t}|${s.kind}|${s.address}|${s.name||""}|${s.practice}|${u}|${r}|${l}|${c}|${_t.face}|${f}|${_t.state}|${_t.id}|${_t.busy}|${_t.list.map(y=>y.id).join(",")}`;for(const y of Dn)p+="|"+(e.chipFunded?Xo(ge.wallet[y.key]):"0");if(p===Do)return;Do=p,Oi.style.opacity=Math.min(1,t*1.25).toFixed(2),Oi.style.transform=t<1?`translate(${((1-t)*22).toFixed(1)}px, ${((t-1)*10).toFixed(1)}px) scale(${(.975+.025*t).toFixed(4)})`:"",sy.textContent=h?"Choose your wallet":iy();const g=!sd.hidden;if(h&&!g?Oi.style.minHeight=Oi.offsetHeight+"px":!h&&g&&(Oi.style.minHeight=""),ev.hidden=h,sd.hidden=!h,(h?sd:ev).style.opacity=f<1?f.toFixed(2):"",h){oA(),Th();return}oy.textContent=kp(s.address);for(const y of Dn){const d=Rc[y.key],m=e.chipFunded?Xo(ge.wallet[y.key]):"0";m!==d.text&&(d.text=m,d.bal.textContent=m,d.li.classList.toggle("is-zero",m==="0"))}P0.hidden=!s.practice,jg.hidden=s.practice,s.practice||(jg.href=`${ge.explorer}/address/${s.address}`),ea.disabled=!l&&(o>0||r),ea.textContent=l?"Switch network":r?"Coins arriving":"Get test coins",L0.textContent=l?"Your wallet is on another network":r?"Sealed in a block, then they land here":o>0?`Next test coins in ${u}`:"Free test coins, once a day",L0.classList.toggle("is-warn",l),Mr.textContent=a?"Use the guest wallet":"Connect your own wallet",Mr.disabled=!!s.practice||_t.busy||a&&c,Mr.title=s.practice?"Your own wallet works on the public test network":"",ly.textContent=a?`Connected from ${s.name||"your own wallet"}`:s.kept&&!s.practice?"This wallet is kept in this browser for your next visit":s.practice||s.held!==!1&&!BE?"This wallet lives in this browser tab":"This wallet lasts until this page is loaded again",Th()}function Th(){const n=Oi.scrollHeight-Oi.clientHeight>6;Oi.classList.toggle("is-long",n),Oi.classList.toggle("at-end",!n||Oi.scrollHeight-Oi.scrollTop-Oi.clientHeight<=6)}function oA(){const n=!_t.list.length,e=_t.state;cy.textContent=n?"No wallet was found in this browser":"Wallets found in this browser";const t=_t.list.map(i=>i.id+"="+i.name).join("|");t!==F0&&(F0=t,Lc.replaceChildren(..._t.list.map(i=>{const s=document.createElement("li"),o=document.createElement("button"),r=document.createElement("span"),a=document.createElement("span"),l=document.createElement("span");if(o.type="button",o.className="wrow",o.dataset.wallet=i.id,r.className="wico",i.icon){const c=new Image;c.alt="",c.src=i.icon,r.appendChild(c)}else r.textContent=i.name.slice(0,1).toUpperCase();return a.className="nm",a.textContent=i.name,l.className="go",l.setAttribute("aria-hidden","true"),l.textContent="›",o.append(r,a,l),o.addEventListener("click",()=>Ay(i.id)),s.appendChild(o),s})));for(const i of Lc.querySelectorAll(".wrow"))i.classList.toggle("is-on",e==="connecting"&&_t.id===i.dataset.wallet),e==="connecting"?i.setAttribute("aria-disabled","true"):i.removeAttribute("aria-disabled");I0.textContent=n?"The guest wallet does everything here: test coins, swaps and the public record.":e==="connecting"?`Waiting for ${_t.name}. Answer in its window.`:e==="refused"?"The wallet did not connect. Nothing changed.":"Your wallet asks before it shares its address. Its key never leaves it.",I0.classList.toggle("is-warn",e==="refused")}function Wh(n="main"){if(!Ns()||S.panel.name!=="wallet")return!1;const e=n==="pick"?"pick":"main";return e==="pick"&&ge.account.practice?!1:(e==="pick"&&(_t.list=Tc(),_t.state="idle",Qn||setTimeout(()=>{const t=Tc();_t.face==="pick"&&t.length!==_t.list.length&&(_t.list=t,Do="")},300)),_t.face!==e&&(_t.face=e,_t.faceT=ee),Do="",Eh(e==="pick"?null:Mr),!0)}function Eh(n=null,e=!1){Qn||requestAnimationFrame(()=>{if(!Ns()||S.panel.name!=="wallet"||e&&Oi.contains(document.activeElement)&&document.activeElement!==Oi&&!document.activeElement.disabled&&document.activeElement.offsetParent!==null)return;((_t.face==="pick"?[Lc.querySelector("button"),uy]:[n,ea,Mr]).find(s=>s&&!s.disabled&&s.offsetParent!==null)||Oi).focus({preventScroll:!0})})}function Ip(n="wallet"){return!Mh[n]||Pi()||Ns()&&S.panel.name===n?!1:(Pc(S.panel,ee)&&(S.panelWas=S.panel.tClose==null?{...S.panel,tClose:ee}:S.panel),Ji(ee)&&Rr(),Rs()&&to(),S.editing&&Qi(),S.panel={name:n,tOpen:ee,tClose:null},n==="wallet"&&(_t.face="main",_t.faceT=-si,_t.state="idle"),S.hoverTarget=null,S.pointer.set(0,0),Qn||(gc||(gc=document.activeElement),requestAnimationFrame(()=>{Ns()&&S.panel.name===n&&Mh[n].focus({preventScroll:!0})})),!0)}function Lr(){return Ns()?(S.panel.tClose=ee,!Qn&&gc&&Mh[S.panel.name].contains(document.activeElement)&&gc.focus({preventScroll:!0}),gc=null,!0):!1}function $h(n,e=!0){return Jr[n]?(Is.level=n,e&&(Is.chosen=!0,Mp(p0,n)),kn.has("pr")||(br=Math.min(window.devicePixelRatio||1,Jr[n].cap)),kn.has("samples")||(oi.samples=Jr[n].samples),oi.w=0,Hr(),!0):!1}function hy(n,e=!0){if(n!=="full"&&n!=="calm")return!1;const t=n==="calm";return e&&(Fn.chosen=!0,Mp(m0,n)),t===Fn.calm||(Fn.calm=t,wr.base=Xx(ee),wr.at=ee,wr.rate=t?Tp:1),!0}Pp.forEach(n=>n.addEventListener("click",()=>$h(n.dataset.gfx)));Lp.forEach(n=>n.addEventListener("click",()=>hy(n.dataset.motion)));Bc.setAttribute("aria-haspopup","dialog");Bc.setAttribute("aria-controls","aboutDuo");Bc.setAttribute("aria-expanded","false");Bc.addEventListener("click",()=>{Pi()||(Ns()&&S.panel.name==="about"?Lr():Ip("about"))});bt("abClose").addEventListener("click",()=>Lr());mc.tabIndex=-1;function fy(){return!Ns()||ea.disabled||ge.wrong?null:(Lr(),S.pressT=ee,Np())}Oi.tabIndex=-1;Oi.addEventListener("scroll",Th,{passive:!0});window.addEventListener("resize",()=>{k0&&Th()});R0.addEventListener("pointerdown",()=>Lr());bt("wpClose").addEventListener("click",()=>Lr());ea.addEventListener("click",()=>{ge.wrong?Yp():fy()});Mr.addEventListener("click",()=>{ge.account.kind==="own"?Cy():Wh("pick")});uy.addEventListener("click",()=>Wh("main"));let tv=0;function rA(n){let e=!1;const t=document.createElement("textarea"),i=document.activeElement;try{t.value=n,t.readOnly=!0,t.setAttribute("aria-hidden","true"),t.tabIndex=-1,t.style.cssText="position:fixed;left:0;top:0;width:1px;height:1px;padding:0;border:0;opacity:0;font-size:16px",document.body.appendChild(t),t.select(),t.setSelectionRange(0,n.length),e=document.execCommand("copy")}catch{e=!1}if(t.remove(),i&&i.focus)try{i.focus({preventScroll:!0})}catch{}return e}bt("wpAddr").addEventListener("click",async()=>{let n=rA(ge.account.address);if(!n)try{await navigator.clipboard.writeText(ge.account.address),n=!0}catch{}Kg.textContent=n?"Copied":ge.account.address,clearTimeout(tv),tv=setTimeout(()=>{Kg.textContent=""},n?1600:6e3)});const rl=bt("cursor"),aA=rl.querySelector("svg"),nv=rl.querySelector("b"),dy=.25,Go=new I;let Cu="";function Ah(n){if(n.startsWith("dom:")){const s=document.getElementById(n.slice(4)),o=s&&s.getBoundingClientRect();return!o||!o.width?null:[(o.left+o.width/2)/window.innerWidth*2-1,-((o.top+o.height/2)/window.innerHeight*2-1)]}const e=hn&&hn.tips[n];if(e)return lA(e);let t=hn&&hn.hits[n];if(!t)return null;const i=n==="payCoin"||n==="recvCoin";return i&&(t=t.parent),t.updateWorldMatrix(!0,!1),i||!t.geometry?Go.set(0,0,0):(t.geometry.boundingBox||t.geometry.computeBoundingBox(),t.geometry.boundingBox.getCenter(Go)),Go.applyMatrix4(t.matrixWorld),n.startsWith("pick:")&&(Go.y+=.42),n==="swap"&&(Go.y+=.3),Go.project(On),[Go.x,Go.y]}const iv=36;function lA(n){n.mesh.updateWorldMatrix(!0,!1);const e=o=>Go.set(o,n.end.y,n.end.z).applyMatrix4(n.mesh.matrixWorld).project(On).x,t=2/window.innerWidth,i=Math.min(e(n.end.x)+(iv/2+3)*t,1-(iv/2+4)*t),s=Go.y;return[n.edge!=null?Math.min(i,e(n.edge)-3*t):i,s]}function Fp(n,e,t){const i=typeof e=="number"?[e,t]:Ah(n);if(!i)return!1;const s=S.cursor;return s?(s.from.copy(s.pos),s.target=n||null,s.to=i,s.t0=ee,s.tOut=null,s.beside=null,s.dur=Qe(.34+.42*Math.hypot((i[0]-s.pos.x)*(16/9),i[1]-s.pos.y),.34,.95),S.hoverTarget!==s.target&&(S.hoverTarget=null),!0):(S.cursor={pos:new ht(i[0],i[1]),from:new ht(i[0],i[1]),target:n||null,to:i,t0:ee,dur:.01,tapT:null},!0)}function py(n,e,t,i=!1){const s=Ah(n);return!s||!Fp(null,s[0]+e,s[1]+t)?!1:(S.cursor.beside={target:n,dx:e,dy:t},i&&(S.cursor.target=n),!0)}function my(){return S.cursor?(S.cursor.tapT=ee,!0):!1}function cA(n){const e=S.cursor;if(!e)return;if(e.tOut!=null&&n>=e.tOut+dy){S.cursor=null,S.hoverTarget=null;return}const t=e.beside?Ah(e.beside.target):null,i=t?[t[0]+e.beside.dx,t[1]+e.beside.dy]:e.target&&Ah(e.target)||e.to,s=ri(Qe((n-e.t0)/e.dur));e.pos.set(Ie(e.from.x,i[0],s),Ie(e.from.y,i[1],s)),S.pointer.copy(e.pos),s>.8&&(S.hoverTarget=e.target)}function uA(n){const e=S.cursor;if(!e){Cu!==""&&(Cu="",rl.style.display="none");return}const t=(e.pos.x*.5+.5)*window.innerWidth,i=(-e.pos.y*.5+.5)*window.innerHeight,s=e.tapT!=null?n-e.tapT:-1,o=s>=0&&s<.3?Math.sin(s/.3*Math.PI):0,r=s>=0&&s<.55?s/.55:-1,a=e.tOut!=null?1-Qe((n-e.tOut)/dy):1,l=`${t.toFixed(1)},${i.toFixed(1)},${o.toFixed(3)},${r.toFixed(3)}${a<1?","+a.toFixed(3):""}`;l!==Cu&&(Cu=l,rl.style.display="block",rl.style.opacity=a<1?a.toFixed(3):"",rl.style.transform=`translate(${t.toFixed(1)}px,${i.toFixed(1)}px)`,aA.style.transform=`scale(${(1-.14*o).toFixed(3)})`,nv.style.opacity=r>=0?((1-r)*(1-r)*.9).toFixed(3):"0",nv.style.transform=`scale(${(r>=0?1+2.4*eo(r):1).toFixed(3)})`)}const gr=bt("watchBtn"),qu=bt("caption"),od=bt("capText"),hA=bt("capDots");function fA(n,...e){const t=window.demo[n](...e),i=t!==!1&&t!==null&&typeof t!="string";return Jh&&Kp.push({at:ee,do:n,args:e,ok:i}),i}const fs=jT({chain:()=>ge,input:S,act:fA,steps:()=>ge.replay&&Tr&&Sr[Tr]?Sr[Tr].steps:null,point:Fp,tap:my,beside:py,reach:()=>S.cursor?S.cursor.dur:0,tall:xe,unpoint(n,e){const t=S.cursor;t&&(e?(S.cursor=null,S.hoverTarget=null):t.tOut==null&&(t.tOut=n))},away(){const n=[];return Ns()&&n.push(["closePanel"]),S.tab!=="swap"||ta(ee)||El(ee)?n.push(["setTab","swap"]):(Ji(ee)&&S.chooser.tClose==null&&n.push(["closeChooser"]),Rs()&&n.push(["closeLimit"]),S.editing&&n.push(["commitAmount"])),xo()&&n.push(["dismiss"]),n},resting:n=>!Pi()&&ka()&&!Ji(n)&&!Gc(n)&&!Pc(S.panel,n)&&!Dr(n)&&!Ia(n)&&!ge.busy(n)&&!xo(n)&&!S.editing,sameValue:Ac,restore(n){ge.busy(ee)||(S.text=n,Qi())},commit(){S.editing&&Qi()}});function gy(){return Pi()||fs.on||vo?!1:ge.account.kind==="own"?(ji("Watch a swap uses the guest wallet: switch back to it in the wallet panel.",4200),!1):fs.start(ee)}function Tl(){return fs.stop(ee)}let N0="?",sv="";function dA(n){const e=fs.view(n),t=ge.account.kind==="own",i=e?Math.round(e.k*40)/40:0,s=e?Math.round(e.kt*40)/40:0,o=e?`${i}|${s}|${e.text}|${e.n}/${e.of}`:t?"own":"";if(o===N0||(N0=o,document.body.style.setProperty("--watch",String(i)),gr.style.visibility=i>.5?"hidden":"",gr.disabled=t,gr.title=t?"Watch a swap uses the guest wallet":"",qu.hidden=!(i>0),!e))return;qu.style.opacity=String(i),qu.style.transform=`translateY(${((1-i)*10).toFixed(1)}px)`;const r=xe||Hh?e.text.replace("click a coin","tap a coin"):e.text;od.textContent!==r&&(od.textContent=r),od.style.opacity=String(s);const a=`${e.n}/${e.of}`;a!==sv&&(sv=a,hA.innerHTML=Array.from({length:e.of},(l,c)=>`<i${c<e.n?' class="is-on"':""}></i>`).join(""))}function vy(){return ge.connected=!0,ge.fill()}function Np(){if(Pi())return null;Ji(ee)&&Rr(),Rs()&&to(),S.editing&&Qi();const n=ge.claim(ee);return typeof n=="string"?(ji(n,3600),null):n}const Xh=()=>!ge.funded||!!(Zn&&Zn.empty),ka=()=>S.tab==="swap"&&!(S.tabChange&&ee<S.tabChange.t+Gh)&&!S.blockView&&!S.detail,Dr=n=>S.lastFlipT!=null&&n>=S.lastFlipT&&n<S.lastFlipT+Sx,Ia=n=>["pay","recv"].some(e=>S.standChange[e]&&n<S.standChange[e].t+Bh),Ji=n=>!!S.chooser&&!_p(n,S.chooser),Dc=()=>!!hn&&hs.every(n=>hn.hasCoin(n)),Ii=bt("amt"),Ch=bt("paySel"),Rh=bt("recvSel"),pA=bt("says"),ov=bt("recLink"),mA=bt("swapBtn"),Ph=bt("limitSel");let U0="";function xy(n){const e=n.fail&&n.fail.k>.5?n.fail:null,t=n.receiptAlpha>.5,i=e?`${e.title}. ${e.sub}`:t?`${n.receiptTitle}. ${n.receiptSub}.`:n.wrong?`Your wallet is on another network. ${Mx}.`:n.ask&&n.infoAlpha>.5&&/^Step /.test(n.infoText)?`${n.infoText}.`:n.payHint&&n.payHint.over?`${n.keyText}. ${n.payHint.text}.`:"",s=t&&n.receiptLink?n.receiptLink:"",o=`${n.keyText}|${i}|${s}`;o!==U0&&(U0=o,pA.textContent=i,mA.textContent=n.keyText,ov.hidden=!s,s&&(ov.href=s))}for(const n of[Ch,Rh])for(const e of Dn){const t=document.createElement("option");t.value=e.key,t.textContent=`${e.name} (${e.symbol})`,n.appendChild(t)}for(const n of Lo){const e=document.createElement("option");e.value=String(n),e.textContent=c0(n),Ph.appendChild(e)}function Us(){if(Ch.value=S.payCoin,Rh.value=S.recvCoin,Ph.value=Lo.includes(S.limit)?String(S.limit):"",document.activeElement!==Ii&&(Ii.value=S.text===""?"0":S.text),!Qn&&!vo){const n=new URL(location.href);if(n.searchParams.set("pay",S.payCoin),n.searchParams.set("recv",S.recvCoin),S.tab==="swap"?n.searchParams.delete("view"):n.searchParams.set("view",S.tab),n.href!==location.href)try{history.replaceState(history.state,"",n)}catch{}}}function Qi(){const n=parseFloat(S.text);S.amount=isFinite(n)&&n>0?n:0,S.amount>0||(S.text="0"),S.editing=!1,S.editFrom=null,Us()}function gA(){const n=S.editFrom;n?(S.amount=n.amount,S.text=n.text):S.text=Ar(S.amount),S.editing=!1,S.editFrom=null,Us()}function dr(){if(Pi())return null;if(Ji(ee))return Rr(),null;if(Rs())return to(),null;if(Ns())return Lr(),null;if(ta(ee))return null;if(Al())return Cl(),null;if(gl(ee))return null;if(S.pressT=ee,S.editing&&Qi(),ge.wrong)return Yp(),null;if(Dr(ee)||Ia(ee))return null;if(!ge.funded)return S.tab!=="swap"&&Kh("swap"),Np();const n=ge.submit(ee,S.payCoin,S.recvCoin,S.amount,{text:String(S.text).replace(/\.$/,""),all:yy()});return typeof n=="string"?(ji(n),null):n}const yy=()=>!!S.all&&S.all.coin===S.payCoin&&S.all.text===S.text&&!S.editing;function qh(){if(!ka()||(xo()&&er(),Rs()&&to(),ge.busy(ee)||Dr(ee)||Ia(ee)||Ji(ee)||Xh()||Pi()))return!1;const n=ge.wallet[S.payCoin]||0;return n>0?(S.amount=n,S.text=Ar(n),S.editing=!1,S.lastEditT=ee,S.all={coin:S.payCoin,text:S.text},Us(),!0):!1}function O0(){return!ka()||(xo()&&er(),Rs()&&to(),ge.busy(ee)||Dr(ee)||Xh()||Ji(ee)||Pi())?!1:(S.editing||(S.editFrom={amount:S.amount,text:S.text},S.editing=!0,S.lastEditT=ee,S.text=S.text==="0"?"":S.text),!0)}function Up(){const n=Zn;return!n||!(n.receiptAlpha>.5)||!n.receiptLink?!1:(Qn||window.open(n.receiptLink,"_blank","noopener"),n.receiptLink)}function zc(){if(!ka()||(xo()&&er(),Rs()&&to(),ge.busy(ee)||Dr(ee)||Ia(ee)||Ji(ee)||Pi()))return!1;S.editing&&Qi();const n=ge.quote(S.payCoin,S.recvCoin,S.amount),e=S.payCoin;return S.payCoin=S.recvCoin,S.recvCoin=e,S.amount=Number(n.out.toPrecision(6)),S.text=Ar(S.amount),S.lastFlipT=ee,S.lastChangeT=ee,Us(),!0}function Op(n,e){if(!Js(n)||!Js(e)||n===e)return!1;if(n===S.payCoin&&e===S.recvCoin)return!0;if(Rs()&&to(),ge.busy(ee)||Dr(ee)||Ia(ee)||Ji(ee)||Pi()||!hn||!hn.hasCoin(n)||!hn.hasCoin(e))return!1;if(n===S.recvCoin&&e===S.payCoin)return zc();S.editing&&Qi();const t=Bh*.5;return n!==S.payCoin&&(S.standChange.pay={t:ee+(n===S.recvCoin?t:0),from:S.payCoin}),e!==S.recvCoin&&(S.standChange.recv={t:ee+(e===S.payCoin?t:0),from:S.recvCoin}),n!==S.payCoin&&(S.amount=Ac(S.amount,S.payCoin,n),S.text=Ar(S.amount)),S.payCoin=n,S.recvCoin=e,S.lastChangeT=ee,Us(),!0}function kc(n){return n!=="pay"&&n!=="recv"||!ka()||(xo()&&er(),Rs()&&to(),Ji(ee)||ge.busy(ee)||Dr(ee)||Ia(ee)||Pi())?!1:Dc()?(S.editing&&Qi(),S.chooser={side:n,tOpen:ee,tPick:null,tClose:null,picked:null,prevMark:null},S.kbPick=null,S.hoverTarget=null,!0):(ji(Dh?"Not every coin arrived. Load the page again.":"The other coins are still arriving. One moment."),!1)}function Bp(n){const e=S.chooser;if(!e||!Js(n)||!wp(ee,e))return!1;const t=e.side==="pay"?S.payCoin:S.recvCoin,i=e.side==="pay"?S.recvCoin:S.payCoin;if(e.prevMark=t,e.picked=n,e.tPick=ee,e.tClose=ee+ys.hold,n===i){const s=ge.quote(S.payCoin,S.recvCoin,S.amount);S.amount=Number(s.out.toPrecision(6)),S.text=Ar(S.amount),S.payCoin=e.side==="pay"?n:t,S.recvCoin=e.side==="pay"?t:n}else e.side==="pay"?(S.amount=Ac(S.amount,t,n),S.text=Ar(S.amount),S.payCoin=n):S.recvCoin=n;return n!==t&&(S.lastChangeT=ee),S.lastLand={t:e.tClose+ys.close,sides:["pay","recv"]},S.kbPick=null,Us(),!0}function Rr(){const n=S.chooser;return!n||n.tClose!=null||!Ji(ee)?!1:(n.tClose=ee,S.kbPick=null,S.lastLand={t:n.tClose+ys.close,sides:["pay","recv"]},!0)}function vA(n){S.hoverTarget=n||null,S.keyHover=n==="swap"?1:0,S.flipHover=n==="flip",S.coinHover.pay=n==="payCoin"?1:0,S.coinHover.recv=n==="recvCoin"?1:0;for(const e of hs)S.hoverK[e]=n==="pick:"+e?1:0;return!0}function _y(n){if(!ka()||(xo()&&er(),Rs()&&to(),ge.busy(ee)||Ji(ee)||Dr(ee)||Xh()||Pi()))return;S.editing||(S.editFrom={amount:S.amount,text:S.text},S.editing=!0,S.text="",S.lastEditT=ee),n==="Backspace"?S.text=S.text.slice(0,-1):n==="."?S.text.includes(".")||(S.text+=S.text===""?"0.":"."):/^\d$/.test(n)&&S.text.replace(".","").length<12&&(S.text=S.text==="0"?n:S.text+n);const e=parseFloat(S.text);S.amount=isFinite(e)?e:0}function rv(n){const e=S.chooser;if(!e)return;const t=S.kbPick||(e.side==="pay"?S.payCoin:S.recvCoin);S.kbPick=hs[(hs.indexOf(t)+n+hs.length)%hs.length]}const gl=n=>!!S.tabChange&&n<S.tabChange.t+Gh,El=n=>!!S.detail&&!kx(n,S.detail,Oc),Al=()=>!!S.detail&&S.detail.tClose==null,ta=n=>!!S.blockView&&!Nx(n,S.blockView),Yh=()=>!!S.blockView&&S.blockView.tBack==null;function zp(){for(const n of Zx){const e=n.dataset.view===S.tab;n.classList.toggle("is-active",e),e?n.setAttribute("aria-current","page"):n.removeAttribute("aria-current")}}function Kh(n){if(!ah.includes(n)||Pi())return!1;let e=0;return ta(ee)&&(Yh()&&jh(),e=Math.max(e,S.blockView.tBack+(S.blockView.T||bp).close-ee)),El(ee)&&(Al()&&Cl(),e=Math.max(e,S.detail.tClose+Oc.close-ee)),n===S.tab?!0:gl(ee)?!1:(Ji(ee)&&(Rr(),e=Math.max(e,S.chooser.tClose+ys.close-ee)),Gc(ee)&&(Rs()&&to(),e=Math.max(e,S.limitPanel.tClose+oh.close-ee)),S.editing&&Qi(),S.tabChange={t:ee+Math.max(0,e),from:S.tab},S.tab=n,S.rowMark=null,S.hoverTarget=null,zp(),Us(),!0)}const Gp=()=>ge.recentAt?ge.recentAt(ee,Lx):[];function B0(n){const e=Gp().length;if(!e||S.tab!=="activity")return!1;const t=S.hoverTarget,i=t&&t.startsWith("row:")?Number(t.slice(4)):S.rowMark??0;return S.rowMark=Qe(i+n,0,e-1),t&&t.startsWith("row:")&&(S.hoverTarget=null),!0}function Vp(n){if(Pi()||S.tab!=="activity"||gl(ee)||ta(ee)||El(ee))return!1;const e=Gp(),t=S.hoverTarget,i=n!=null?Number(n):t&&t.startsWith("row:")?Number(t.slice(4)):S.rowMark??0,s=e[i];return s?(xo()&&er(),S.rowMark=i,S.detail={tOpen:ee,tClose:null,row:{...s},kb:null},S.hoverTarget=null,!0):!1}function Cl(){return Al()?(S.detail.tClose=ee,S.hoverTarget&&S.hoverTarget.startsWith("detail")&&(S.hoverTarget=null),!0):!1}const av=new I;function Hp(){if(!Al()||ta(ee)||!Ki)return!1;const n=S.detail.row,e=ge.slotOf?ge.slotOf(n.block):n.block;return Ki.blockPosition(e,ge.blockFloat(ee),av),Cl(),S.blockView={t0:ee+Oc.close*.5,tBack:null,row:n,from:av.toArray(),...Fn.calm?{T:gE}:{}},S.hoverTarget=null,!0}function jh(){return!Yh()||ee<S.blockView.t0?!1:(S.blockView.tBack=ee,S.hoverTarget=null,!0)}function Ic(){const n=Zn,e=n&&(n.blockView?n.blockView.row:n.detail?n.detail.row:null);return!e||!e.link?!1:(Qn||window.open(e.link,"_blank","noopener"),e.link)}const wy="cdx.limit.v1",by=Qo==="live"&&!Qn&&!vo;if(by){const n=Number(Eo.get(wy));Lo.includes(n)&&(S.limit=n)}const Gc=n=>!!S.limitPanel&&(S.limitPanel.tClose==null||n<S.limitPanel.tClose+oh.close),Rs=()=>!!S.limitPanel&&S.limitPanel.tClose==null;function Wp(){return Pi()||Ns()||!ka()||(xo()&&er(),Gc(ee)||Ji(ee)||ge.busy(ee)||Dr(ee)||Ia(ee)||Xh())?!1:(S.editing&&Qi(),S.limitPanel={tOpen:ee,tClose:null,tPick:null,kb:null},S.hoverTarget=null,!0)}function to(){return Rs()?(S.limitPanel.tClose=ee,S.limitPanel.kb=null,S.hoverTarget&&S.hoverTarget.startsWith("limit")&&(S.hoverTarget=null),!0):!1}function Vc(n){const e=Lo.includes(Number(n))?Number(n):Lo[n];return e==null||ge.busy(ee)?!1:(e!==S.limit&&S.limitPanel&&S.limitPanel.tClose==null&&(S.limitPanel.tPick=ee),S.limit=e,S.limitPanel&&(S.limitPanel.kb=null),by&&Eo.set(wy,String(e)),Us(),!0)}function lv(n){const e=Lo.indexOf(S.limit),t=e<0?n>0?0:Lo.length-1:Qe(e+n,0,Lo.length-1);return Vc(t)}rs.setAttribute("aria-haspopup","dialog");rs.setAttribute("aria-controls","walletPanel");rs.setAttribute("aria-expanded","false");rs.addEventListener("click",()=>{if(!Pi()){if(!ge.connected){vy();return}Ns()&&S.panel.name==="wallet"?Lr():Ip("wallet")}});Zx.forEach(n=>n.addEventListener("click",()=>{Kh(n.dataset.view),n.blur()}));La.addEventListener("click",()=>{jh(),La.blur()});gr.addEventListener("click",()=>{gy(),gr.blur()});qu.addEventListener("pointerdown",()=>{fs.on&&Tl()});document.addEventListener("pointerdown",n=>{fs.on&&n.target instanceof Element&&n.target.closest("#ui button, #ui a, #ui input, #ui select")&&Tl()},!0);for(const n of["input","change","submit"])bt("a11y").addEventListener(n,()=>{fs.on&&Tl()},!0);zp();bt("a11y").addEventListener("submit",n=>{n.preventDefault(),S.text=Ii.value.trim(),Qi(),dr()});let vl=!1,My="mouse";const xA=n=>{let e="",t=!1,i=0;for(const s of String(n).replace(/,/g,"."))s==="."?t||(t=!0,e+=e===""?"0.":"."):/\d/.test(s)&&i<12&&(e=e==="0"?s:e+s,i++);return e};let vc=null;const rd=(n,e)=>{n.pointerType&&n.pointerType!=="mouse"&&!Qn?vc={fn:e,at:performance.now()}:e()};Jo.addEventListener("pointerdown",n=>{My=n.pointerType||"mouse",vc=null},!0);Jo.addEventListener("click",()=>{if(vc){const n=vc;vc=null,performance.now()-n.at<4e3&&n.fn()}if(!(My==="mouse"||Qn))if(S.editing&&document.activeElement!==Ii){vl=!0,Ii.value=S.text,Ii.focus({preventScroll:!0});try{Ii.setSelectionRange(Ii.value.length,Ii.value.length)}catch{}}else!S.editing&&document.activeElement===Ii&&Ii.blur()});Ii.addEventListener("input",()=>{if(!vl||ge.busy(ee))return;const n=xA(Ii.value);n!==Ii.value&&(Ii.value=n),S.editing=!0,S.text=n,S.lastEditT=ee;const e=parseFloat(n);S.amount=isFinite(e)?e:0});Ii.addEventListener("keydown",n=>{vl&&n.key==="Enter"&&(n.preventDefault(),Ii.blur())});Ii.addEventListener("blur",()=>{vl&&(vl=!1,S.editing&&Qi())});Ii.addEventListener("change",()=>{ge.busy(ee)||vl||(S.text=Ii.value.trim(),S.lastEditT=ee,Qi())});bt("maxBtn").addEventListener("click",qh);bt("flipBtn").addEventListener("click",zc);Ph.addEventListener("change",()=>{Vc(Number(Ph.value))||Us()});Ch.addEventListener("change",()=>{const n=Ch.value;Op(n,n===S.recvCoin?S.payCoin:S.recvCoin)||Us()});Rh.addEventListener("change",()=>{const n=Rh.value;Op(n===S.payCoin?S.recvCoin:S.payCoin,n)||Us()});window.addEventListener("keydown",n=>{if(n.target instanceof HTMLInputElement||n.target instanceof HTMLSelectElement||n.metaKey||n.ctrlKey||n.altKey)return;if(Pi()){n.key!=="Tab"&&n.key!=="Shift"&&(Ap(),n.preventDefault());return}if(fs.on){!n.repeat&&!["Tab","Shift","Control","Alt","Meta","CapsLock"].includes(n.key)&&(Tl(),n.preventDefault());return}const e=n.target instanceof HTMLButtonElement||n.target instanceof HTMLAnchorElement;if(!(e&&(n.key==="Enter"||n.key===" "))){if(Ns()){if(n.key==="Escape")S.panel.name==="wallet"&&_t.face==="pick"?Wh("main"):Lr(),n.preventDefault();else if(n.key==="Tab"){const t=[...Mh[S.panel.name].querySelectorAll("button:not([disabled]), a[href]")].filter(i=>i.offsetParent!==null);if(t.length){const i=t.indexOf(document.activeElement),s=n.shiftKey?i<=0?t.length-1:i-1:i<0||i===t.length-1?0:i+1;t[s].focus(),n.preventDefault()}}return}if(e&&!n.target.closest(".sr")&&/^(\d|\.|Backspace|Escape|Arrow(Left|Right|Up|Down)|[prfmesbPRFMESB])$/.test(n.key)&&n.target.blur(),Ji(ee)){if(n.key==="Escape")Rr();else if(n.key==="ArrowLeft"||n.key==="ArrowUp")rv(-1);else if(n.key==="ArrowRight"||n.key==="ArrowDown")rv(1);else if(n.key==="Enter"||n.key===" ")S.kbPick?Bp(S.kbPick):Rr();else return;n.preventDefault();return}if(xo()){if(n.key==="Enter"||n.key===" ")dr();else if(n.key==="Escape"||n.key==="Backspace"||/^[\d.prfmesPRFMES]$/.test(n.key))er();else return;n.preventDefault();return}if(ta(ee)){if(n.key==="Escape"||n.key==="Backspace"||n.key==="b"||n.key==="B")jh();else if(n.key==="e"||n.key==="E")Ic();else return;n.preventDefault();return}if(El(ee)){if(n.key==="Escape"||n.key==="Backspace")Cl();else if(n.key==="Enter"||n.key==="b"||n.key==="B")Hp();else if(n.key==="e"||n.key==="E")Ic();else return;n.preventDefault();return}if(S.tab!=="swap"){if(S.tab==="activity"&&n.key==="ArrowDown")B0(1);else if(S.tab==="activity"&&n.key==="ArrowUp")B0(-1);else if(n.key==="Enter")S.tab==="activity"?Vp():dr();else if(n.key===" ")dr();else if(n.key==="Escape")Kh("swap");else return;n.preventDefault();return}if(Rs()){if(n.key==="Escape"||n.key==="Enter"||n.key==="s"||n.key==="S"||n.key===" ")to();else if(n.key==="ArrowLeft"||n.key==="ArrowDown")lv(-1);else if(n.key==="ArrowRight"||n.key==="ArrowUp")lv(1);else if(/^[123]$/.test(n.key))Vc(Number(n.key)-1);else return;n.preventDefault();return}n.key==="Enter"?(S.editing?Qi():dr(),n.preventDefault()):n.key===" "?(dr(),n.preventDefault()):n.key==="Escape"?S.editing&&gA():/^\d$/.test(n.key)||n.key==="."||n.key==="Backspace"?(_y(n.key),n.preventDefault()):n.key==="p"||n.key==="P"?kc("pay"):n.key==="r"||n.key==="R"?kc("recv"):n.key==="f"||n.key==="F"?zc():n.key==="m"||n.key==="M"?qh():n.key==="e"||n.key==="E"?Up():(n.key==="s"||n.key==="S")&&Wp()}});const cv=new Y_,uv=new ht,hv=48,yA={max:"up",payAmount:"down",explorer:"up",retry:"up"},_A={blockExplorer:!0},ad=new I;function ld(n){n.updateWorldMatrix(!0,!1),n.geometry.boundingBox||n.geometry.computeBoundingBox();const e=n.geometry.boundingBox,t=Jo.getBoundingClientRect();let i=1/0,s=1/0,o=-1/0,r=-1/0;for(let a=0;a<8;a++){ad.set(a&1?e.max.x:e.min.x,a&2?e.max.y:e.min.y,a&4?e.max.z:e.min.z).applyMatrix4(n.matrixWorld).project(On);const l=t.left+(ad.x+1)/2*t.width,c=t.top+(1-ad.y)/2*t.height;i=Math.min(i,l),o=Math.max(o,l),s=Math.min(s,c),r=Math.max(r,c)}return{x0:i,y0:s,x1:o,y1:r}}function wA(n,e,t){const i=hn.hits[n];if(!i||!i.geometry||n.startsWith("row:"))return!1;const s=ld(i);let o=yA[n];n==="payAmount"&&hn.hits.max&&(s.y0=Math.max(s.y0,ld(hn.hits.max).y1)),n==="swap"&&Zn&&Zn.receiptAlpha>.5&&Zn.receiptLink&&hn.hits.explorer&&(s.y0=Math.max(s.y0,ld(hn.hits.explorer).y1),o="down");const r=Math.max(0,hv-(s.x1-s.x0))/2,a=Math.max(0,hv-(s.y1-s.y0));if(!r&&!a&&!_A[n])return!1;const l=o==="up"?a:o==="down"?0:a/2;return e>=s.x0-r&&e<=s.x1+r&&t>=s.y0-l&&t<=s.y1+(a-l)}function $p(n){if(!hn||Pi())return null;const e=Jo.getBoundingClientRect();uv.set((n.clientX-e.left)/e.width*2-1,-((n.clientY-e.top)/e.height*2-1)),cv.setFromCamera(uv,On);const t=n.pointerType?n.pointerType!=="mouse":Hh,i=s=>{const o=hn.hits[s];return!!o&&(cv.intersectObject(o,!1).length>0||t&&wA(s,n.clientX,n.clientY))};if(ta(ee))return Yh()&&Zn&&Zn.blockView&&Zn.blockView.k>.9&&Zn.blockView.row.link&&i("blockExplorer")?"blockExplorer":null;if(Ji(ee)){if(wp(ee,S.chooser)){for(const s of hs)if(i("pick:"+s))return"pick:"+s}return"chooser"}if(xo())return i("retry")?"retry":i("swap")?"swap":null;if(Rs()){for(let s=0;s<Lo.length;s++)if(i("limit:"+s))return"limit:"+s;return i("limitClose")?"limitClose":i("limitCard")?"limitCard":"limitAway"}if(El(ee))return Al()?i("detail:block")?"detail:block":Zn&&Zn.detail&&Zn.detail.row.link&&i("detail:explorer")?"detail:explorer":i("detailClose")?"detailClose":i("detailCard")?"detailCard":"detailAway":null;if(S.tab!=="swap"||gl(ee)){if(S.tab==="activity"&&!gl(ee)){const s=Gp().length;for(let o=0;o<s;o++)if(i("row:"+o))return"row:"+o}return i("swap")?"swap":null}if(Zn&&Zn.receiptAlpha>.5&&Zn.receiptLink&&i("explorer"))return"explorer";for(const s of["swap","flip","max","payAmount","payCoin","recvCoin"])if(i(s))return s;return Zn&&!Zn.empty&&i("settings")?"settings":null}Jo.addEventListener("pointermove",n=>{if(fs.on)return;S.pointer.set(n.clientX/window.innerWidth*2-1,-(n.clientY/window.innerHeight*2-1));const e=$p(n);S.hoverTarget=e,e&&e.startsWith("pick:")&&(S.kbPick=null),Jo.style.cursor=!e||e==="chooser"||e==="limitCard"||e==="limitAway"||e==="detailCard"||e==="detailAway"?"default":e==="payAmount"||e==="max"&&!(Zn&&Zn.payHint)?"text":"pointer"});Jo.addEventListener("pointerleave",()=>{S.hoverTarget=null,S.pointer.set(0,0)});Jo.addEventListener("pointerdown",n=>{if(Pi()){Ap();return}if(fs.on){Tl();return}const e=$p(n);if(xo()){e==="swap"||e==="retry"?dr():er();return}if(e&&e.startsWith("limit")){e.startsWith("limit:")?Vc(Number(e.slice(6))):e!=="limitCard"&&to();return}if(ta(ee)){e==="blockExplorer"&&rd(n,Ic);return}if(El(ee)){e==="detail:block"?Hp():e==="detail:explorer"?rd(n,Ic):(e==="detailClose"||e==="detailAway")&&Cl();return}if(e&&e.startsWith("row:")){Vp(Number(e.slice(4)));return}e&&e.startsWith("pick:")?Bp(e.slice(5)):e==="settings"?Wp():e==="chooser"?Rr():e==="swap"?dr():e==="flip"?zc():e==="payCoin"?kc("pay"):e==="recvCoin"?kc("recv"):e==="explorer"?rd(n,Up):e==="max"?Zn&&Zn.payHint?qh():O0():e==="payAmount"?O0():S.editing&&Qi()});function Zh(n,e){fs.step(e),cA(e);const t=1-Math.exp(-n*9),i=S.hoverTarget;S.keyHover=Ie(S.keyHover,i==="swap"?1:0,t),S.flipHover=i==="flip",S.coinHover.pay=Ie(S.coinHover.pay,i==="payCoin"?1:0,t),S.coinHover.recv=Ie(S.coinHover.recv,i==="recvCoin"?1:0,t);for(const o of hs)S.hoverK[o]=Ie(S.hoverK[o]||0,i==="pick:"+o||S.kbPick===o?1:0,t);const s=1-Math.exp(-n*3.2);S.pointerSmooth.lerp(S.pointer,s),S.chooser&&_p(e,S.chooser)&&(S.chooser=null,S.kbPick=null),S.panel&&!Pc(S.panel,e)&&(S.panel=null),S.panelWas&&!Pc(S.panelWas,e)&&(S.panelWas=null),Fn.k=Ie(Fn.k,Fn.calm?1:0,1-Math.exp(-n*4)),Math.abs(Fn.k-(Fn.calm?1:0))<.002&&(Fn.k=Fn.calm?1:0),S.limitPanel&&!Gc(e)&&(S.limitPanel=null),S.tabChange&&e>=S.tabChange.t+Gh&&(S.tabChange=null),S.detail&&kx(e,S.detail,Oc)&&(S.detail=null),S.blockView&&Nx(e,S.blockView)&&(S.blockView=null),mn&&mn.load==null&&mn.tDone!=null&&!Cr(e)&&(mn=null);for(const o of["pay","recv"])S.standChange[o]&&e>=S.standChange[o].t+Bh&&(S.standChange[o]=null)}const z0="./api/fee",Fc=Zi.chain.addresses,G0=Qn?kn.get("tape"):null,vr=Qn&&kn.get("clock")==="wall",Sy=!!(Fc&&Fc.pool)&&(vr||Qo==="live"&&!kn.has("practice")&&!0);if(Sy&&!vr&&z0&&!kn.has("nofee"))try{fetch(z0,{cache:"no-store"}).then(()=>{},()=>{})}catch{}const fv="cdx.guest.v1",bA=Dn.map(n=>({key:n.key,name:n.name,tap:n.tap})),Ty=n=>new YT({coins:bA,fee:Ou,tapShow:To,tapEvery:dx,fmtWait:mp,explorer:Zi.chain.explorer,...n});let xl=null,xc=null;async function dv(){const{Wire:n,Driver:e}=await Qy(async()=>{const{Wire:h,Driver:f}=await import("./wire-B_fCRwYh.js").then(u=>u.p);return{Wire:h,Driver:f}},__vite__mapDeps([0,1,2]),import.meta.url),t=kn.get("guest")==="new";let i=null,s=!1;if(!t){const h=Eo.get(fv);h&&/^0x[0-9a-fA-F]{64}$/.test(h)&&(i=h)}const o=new n({chain:Zi.chain,coins:hs,feeKey:(kn.has("nofee"),null),feeUrl:kn.has("nofee")?null:z0,guestKey:i});let r=!1;if(!t){const h=Eo.set(fv,o.guestKey);s=h&&Eo.lasting,r=h&&(Eo.lasting||Eo.inTab)}const a=await MA();a&&o.useOwn(a.w.provider,a.address);const[l,c]=await Promise.all([o.look(),o.pace().catch(()=>null)]);return Ey({wire:o,Driver:e,kept:s,held:r},l,c,a)}function Ey(n,e,t,i=null){const{wire:s,Driver:o}=n,r=Ty({address:s.address,clock:TA,record:vr,kept:n.kept,held:n.held,wallet:i?{kind:"own",name:i.w.name}:null}),a=new o(s,{emit:l=>r.push(l),tolerance:()=>S.limit,hidden:()=>document.hidden});return r.send=l=>{l.kind==="tap"?a.claim(l.id):a.swap(l.id,l.pay,l.recv,l.amount,l.all)},r.onEvent=Py,{wire:s,Driver:o,kept:n.kept,held:n.held,chain:r,driver:a,first:e,pace:t,mine:i}}function Yu(n){xl=n,ge=n.chain,n.driver.start(n.first,n.pace),n.driver.kick(0),fh=-1,mh="",_h="",Do="",vh="?",xh="?",yh="?",_t.stop&&(_t.stop(),_t.stop=null),_t.w=n.mine?n.mine.w:null,n.mine&&(_t.stop=nE(n.mine.w.provider,{accounts:SA,chain:e=>Ry(e===Zi.chain.chain_id)}),n.mine.wrong&&ge.push({k:"chain",ok:!1}))}const yl="cdx.own.v1",_t={w:null,stop:null,face:"main",faceT:-si,list:[],state:"idle",name:"",id:"",busy:!1,switching:!1};gx();const Hc=()=>!!xl&&ge===xl.chain&&!ge.replay,Xp=async n=>{try{return await wx(n)!==Zi.chain.chain_id}catch{return!1}};async function MA(){const n=vr?kn.get("wallet")==="own"?"*":null:Qo==="live"?pl(yl):null;if(!n)return null;let e=null;for(let t=0;t<4&&!e;t++){const i=Tc();e=n==="*"?i[0]:i.find(s=>s.id===n),!e&&t<3&&await new Promise(s=>setTimeout(s,150))}if(!e){if(vr)throw new Error("no wallet was found in this browser");return null}try{const t=vr?await bx(e.provider):await eE(e.provider);return t?{w:e,address:t,wrong:await Xp(e.provider)}:(Sp(yl),null)}catch(t){if(vr)throw t;return null}}async function Lh(n){const e=xl,t=e.wire,i=t.own;e.driver.stop(),e.chain.onEvent=null,n?t.useOwn(n.w.provider,n.address):t.useGuest();let s;try{s=await t.look()}catch(o){throw t.own=i,e.chain.onEvent=Py,e.driver.start(),o}return xl!==e?!1:(Ji(ee)&&Rr(),S.editing&&Qi(),Object.assign(S,{detail:null,blockView:null,rowMark:null,all:null,limitPanel:null,pressT:null}),Yu(Ey(e,s,e.pace,n)),!0)}let pv=Promise.resolve();const qp=n=>{const e=pv.then(n);return pv=e.catch(()=>{}),e};async function Ay(n=null){if(!Hc()||_t.busy)return!1;const e=Tc(),t=n?e.find(i=>i.id===n):e[0];if(!t)return!1;if(ge.busy(ee))return ji("One moment: something is still on its way to the chain"),!1;_t.busy=!0,_t.state="connecting",_t.name=t.name,_t.id=t.id,Do="";try{const i=await bx(t.provider),s=await Xp(t.provider);if(!await qp(()=>Lh({w:t,address:i,wrong:s})))throw new Error("the page moved on");return Mp(yl,t.id),_t.state="idle",_t.face="main",_t.faceT=ee,ji(`${t.name} connected`,3200),Eh(ea),!0}catch(i){return _t.state="refused",console.warn("own wallet: "+(i&&i.message||i)),!1}finally{_t.busy=!1,Do="",Eh(null,!0)}}async function Cy(n="The guest wallet is in use again"){if(!Hc()||ge.account.kind!=="own"||_t.busy)return!1;if(ge.busy(ee))return ji("One moment: something is still on its way to the chain"),!1;_t.busy=!0,Do="";const e=_t.w;try{return await qp(()=>Lh(null)),Sp(yl),e&&Promise.resolve().then(()=>e.provider.request({method:"wallet_revokePermissions",params:[{eth_accounts:{}}]})).catch(()=>{}),ji(n,3600),!0}catch(t){return console.warn("guest wallet: "+(t&&t.message||t)),ji("The test network did not answer. Nothing changed.",4200),!1}finally{_t.busy=!1,Do="",Eh(Mr,!0)}}function SA(n){if(!Hc()||ge.account.kind!=="own"||!_t.w||n&&n.toLowerCase()===ge.account.address.toLowerCase())return;const e=_t.w;qp(async()=>{if(!n){await Lh(null),Sp(yl),ji("Your wallet disconnected. The guest wallet is in use again.",4600);return}await Lh({w:e,address:n,wrong:await Xp(e.provider)}),ji(`Now on ${kp(n)}`,3200)}).catch(t=>console.warn("own wallet: "+(t&&t.message||t)))}function Ry(n){Hc()&&ge.account.kind==="own"&&ge.wrong===n&&ge.push({k:"chain",ok:n})}function Yp(){return ge.net&&ge.replay?!0:!Hc()||!ge.wrong||!_t.w?!1:(_t.switching||(_t.switching=!0,tE(_t.w.provider,Zi.chain).then(n=>{n?Ry(!0):ji("Your wallet is still on another network",4200)},n=>ji(yx(n)?"You cancelled the switch in your wallet":"The wallet could not switch. Choose Base Sepolia in the wallet itself.",5200)).finally(()=>{_t.switching=!1})),!0)}function Py(n){n.k==="late"?ji(n.ok?`The ${n.kind==="tap"?"test coins":"swap"} that was late arrived in block ${Fs(n.block)}`:"The network refused the one that was late",5200):n.k==="net"&&ji(n.up?"The test network is answering again":"The test network is not answering. Trying again.",4200)}const xo=(n=ee)=>{const e=ge.failure?ge.failure(n):null;return!!e&&n<e.tGone};function er(){return ge.dismiss?ge.dismiss(ee):!1}const Kp=[];let Ly=0,V0=0,mv=-1,Jh=!1,Dy=null;function jp(){const n=(performance.now()-Ly)/1e3,e=Math.max(0,n-V0);V0=n,ee=n,Zh(e,n),ge.settle(ee),window.demo&&window.demo.ready&&n-mv>=1/60&&(mv=n,window.demo.pose(n))}const TA=()=>(Jh&&jp(),ee);function EA(){Ly=performance.now(),V0=0,ee=0,Jh=!0,setInterval(jp,8),Dy={pay:S.payCoin,recv:S.recvCoin,amount:S.amount,text:S.text}}function AA(n,...e){Jh&&jp();const t=ee,i=window.demo[n](...e),s=i!==!1&&i!==null&&typeof i!="string";return Kp.push({at:t,do:n,args:e,ok:s}),s}const CA=[["press","t0"],["launch","tLaunch"],["wait","tWait"],["sent","tSent"],["dive","tDive"],["arrive","tArrive"],["seal","tSeal"],["show","tShow"],["land","tLand"],["done","tDone"],["fail","tFail"],["gone","tGone"]];function ky(n){const e={};for(const s of[...n.taps,...n.swaps]){for(const[o,r]of CA)s[r]!=null&&s[r]<si&&(e[`${s.kind}${s.id}.${o}`]=Number(s[r].toFixed(3)));if(s.own){for(const o of s.asks){const r=`${s.kind}${s.id}.${o.step}`;e[r]==null&&(e[r]=Number(o.t.toFixed(3)))}s.tGo<si&&(e[`${s.kind}${s.id}.go`]=Number(s.tGo.toFixed(3)))}}let t=0,i=0;for(const s of n.events||[])s.k==="chain"&&(e[s.ok?`wallet${++i}.right`:`wallet${++t}.wrong`]=Number(s.t.toFixed(3)));return e}function RA(n={}){if(!ge.net)return null;const e=t=>t.map(i=>({kind:i.kind,id:i.id,hash:i.hash,approve:i.approve||void 0,block:i.block,refused:i.failed?i.failed.why:void 0,...i.kind==="swap"?{pay:i.payCoin,recv:i.recvCoin,amountIn:i.amountIn,amountOut:i.failed?void 0:i.amountOut}:{}}));return JSON.stringify({meta:{made:new Date().toISOString(),network:Zi.chain.network,chain_id:Zi.chain.chain_id,explorer:ge.explorer,pool:Fc.pool,address:ge.account.address,...ge.account.kind==="own"?{wallet:{kind:"own",name:ge.account.name}}:{},...Dy||{},seconds:Number(ee.toFixed(3)),marks:ky(ge),did:e([...ge.taps,...ge.swaps]),...n},events:ge.events,steps:Kp})}const Sr={};let Tr=null;async function Iy(n){if(!Sr[n]){const t=await fetch(`./tapes/${n}.json`,{cache:"no-store"});if(!t.ok)throw new Error(`there is no tape called "${n}"`);Sr[n]=await t.json()}const e=Sr[n];return{name:n,seconds:e.meta.seconds,events:e.events.length,steps:e.steps.length,address:e.meta.address}}const PA=new Set(kn.get("maps")==="hi"?hs:(kn.get("hi")||"").split(",").filter(Js)),Yo=[],LA=[0,700,2200],Ru=new Map;let gv=Promise.resolve(),H0;const DA=new Promise(n=>{H0=n});function Ma(n){if(hn&&hn.hasCoin(n))return Promise.resolve(!0);if(Ru.has(n))return Ru.get(n);const e=(async()=>{let t=null;for(const s of LA){s&&await new Promise(o=>setTimeout(o,s));try{const o=n===S.payCoin||n===S.recvCoin,r=await bT(n,{base:PA.has(n)?"./coins-hi/":"./coins/",gentle:xr,pause:xr?as:null,gate:xr&&!o?NA():null});if(await DA,xr){const l=o?as:async()=>{await as(),await as()};if(!o){const c=gv;let h;gv=new Promise(f=>{h=f}),await c;var i=h}try{await l();let c=performance.now();hn.addCoin(n,r),As.push([`coin ${n}: built`,Yi(c)]);for(const h of["normal","orm","color"])await l(),c=performance.now(),ti.initTexture(r[h]),As.push([`coin ${n}: ${h} to the graphics card`,Yi(c)]);await l(),c=performance.now(),hn.fineGrid(n),As.push([`coin ${n}: fine grid`,Yi(c)])}finally{i&&i()}}else hn.addCoin(n,r),hn.warm(n);const a=Yo.indexOf(n);return a>=0&&Yo.splice(a,1),!0}catch(o){t=o,window.demo.coinsAskedAgain.push(`${n}: ${String(o&&o.message||o).slice(0,120)}`)}}return console.error(t),Yo.includes(n)||Yo.push(n),!1})();return Ru.set(n,e),e.then(()=>Ru.delete(n)),e}let Dh=!1;const vv=()=>{window.demo.coinsReady=Dc(),window.demo.missingCoins=Yo.slice(),xr?Dc()&&kA():Dp()};let xv=!1;async function kA(){if(!xv){xv=!0;for(const n of hs){await as(),await as();const e=performance.now();Dp([n]),As.push([`coin ${n}: small picture`,Yi(e)])}}}async function IA(){if(xr)await Promise.all(hs.map(n=>Ma(n)));else for(const n of hs)await Ma(n);vv();for(let n=0;n<5&&Yo.length&&!Qn&&!vo;n++){await new Promise(e=>setTimeout(e,8e3));for(const e of Yo.slice())await Ma(e);vv()}Dh=Yo.length>0,window.demo.coinsGivenUp=Dh}const ya=Qo==="live"&&kn.get("intro")!=="0";ya||document.body.classList.remove("is-loading");const Fy=new MessageChannel;let W0=[];Fy.port1.onmessage=()=>{const n=W0;W0=[];for(const e of n)e()};const Ny=()=>new Promise(n=>{let e=!1;const t=()=>{e||(e=!0,n())};requestAnimationFrame(()=>{W0.push(t),Fy.port2.postMessage(0)}),setTimeout(t,160)});let Nc=!1;const xr=Qo==="live"&&!Qn&&!vo,As=[],Yi=n=>Math.round((performance.now()-n)*10)/10,FA=6;let $0=0;const Ls=()=>ya&&!!mn&&mn.load==null&&mn.tDone==null,Ku=async()=>{xr&&performance.now()-$0>FA&&(await Ny(),$0=performance.now())},as=async()=>{await Ny(),$0=performance.now()},NA=()=>new Promise(n=>{const e=()=>{window.demo.ready&&!Pi()?n():setTimeout(e,150)};e()});async function UA(n,e,t){Ls()&&(mn.next=Math.max(mn.next,e));const i=performance.now(),s=await t();return Yi(i)>2&&As.push([n,Yi(i)]),Ls()&&(fr(e),await as()),s}async function yv(n,e,t,i,s){Ls()&&(mn.next=Math.max(mn.next,t));let o,r="first lines",a=0;for(;;){const l=performance.now();if(o=i.next(),Yi(l)>2&&As.push([`${n}: ${r}`,Yi(l)]),o.done)break;r=String(o.value||""),a++,Ls()&&(fr(Ie(e,t,Math.min(1,a/s))),await Ku())}return Ls()&&(fr(t),await as()),o.value}async function OA(){const n=performance.now(),e=Sy&&!vr&&!zE?dv().then(l=>({n:l}),l=>({err:l})):null;ya&&(Ro=zx(ti,oi),Hr(),window.addEventListener("resize",Hr),mn={t0:ee,load:null,pin:null,real:0,realT:ee,next:.04,shown:0,v:0,follow:0,sealT:[],tDone:null,flight:!Fn.calm&&!Bi,skip:null},requestAnimationFrame(X0),await as());const t=["400 32px Satoshi","500 32px Satoshi","700 32px Satoshi"];let i=!1;const s=Promise.all(t.map(l=>document.fonts.load(l))).then(l=>{i=l.every(c=>c.length>0)});await Promise.race([s.then(()=>document.fonts.ready),new Promise(l=>setTimeout(l,8e3))]).catch(()=>{}),window.demo.typeface=i,Ls()&&(fr(.04),await as());const o=xr?Promise.all([Ma(S.payCoin),Ma(S.recvCoin)]):null;if(xr?(Ki=await yv("world",.04,.22,sx(),9),Hr(),hn=await yv("display",.22,.42,ux(ti,oi,Ki.U),21),await UA("display: its fixed words",.44,()=>hn.drawStatic()),H0()):(Ki=xT(),Hr(),hn=zT(ti,oi,Ki.U),hn.drawStatic(),H0()),Ls()&&(mn.next=Math.max(mn.next,.56)),await(o||Promise.all([Ma(S.payCoin),Ma(S.recvCoin)])),Yo.length)throw new Error("coin maps missing for "+Yo.join(", ")+" (run: npm run coins)");const r=IA();(Qn||vo)&&await r,Ls()&&(fr(.56),await as());const a=performance.now();if(Hr(),ya||window.addEventListener("resize",Hr),Us(),ya&&await BA(.56,.9),e){Ls()&&(mn.next=Math.max(mn.next,.94));const l=await Promise.race([e,new Promise(c=>setTimeout(()=>c({late:!0}),Math.max(1500,6e3-(performance.now()-n))))]);l.n?Yu(l.n):(xc="The public test network did not answer, so this is practice mode: the same app, with no public record.",l.err&&console.warn("test network: "+(l.err&&l.err.message||l.err)),e.then(c=>{c.n&&ge===mo&&!mo.taps.length&&!mo.swaps.length&&!Nc&&(xc=null,Yu(c.n),ji("Now on the public test network",4200))})),Ls()&&(fr(.94),await as())}if(G0&&(await Iy(G0),Oy()),ya){Ls()&&(mn.next=1),await as();let l=performance.now();_0(ee,ju,!0),Aa(ee),As.push(["first frame of the flight, unseen",Yi(l)]),Ls()&&fr(.97),await as(),l=performance.now(),_0(ee,Uy,!0),Aa(ee),As.push(["the resting view, unseen",Yi(l)]),await as(),fr(1)}else Aa(ee),ti.getContext().finish();if(console.log(`start: build ${(a-n).toFixed(0)} ms, first frame ${(performance.now()-a).toFixed(0)} ms`),vr){const l=await dv();EA(),Yu(l)}window.demo.ready=!0,!Qn&&!ya&&!vo&&requestAnimationFrame(X0)}const ju={stage:"flight",u:0,k:1,lens:1,b:0,approach:1,fade:0,lit:Ep},Uy={stage:"flight",u:1,k:0,lens:0,b:1,approach:0,fade:0,lit:Ep},cd=n=>(n.isMesh||n.isPoints||n.isLine||n.isSprite)&&!!n.material;async function BA(n=0,e=1){const t=o=>{Ls()&&fr(Ie(n,e,o))};Ls()&&(mn.next=Math.max(mn.next,e));const i=[[Ki.scene,oi.rtWorld],[hn.scene,oi.rtMain]],s=new Set;try{let o=performance.now();ph(ee,ju);for(const[f,u]of i){const p=[];f.traverse(g=>{cd(g)&&p.push(g)});for(let g=0;g<p.length;g++){await Ku(),ti.setRenderTarget(u);try{for(const y of ti.compile(p[g],On,f))s.add(y)}finally{ti.setRenderTarget(null)}}}As.push(["shaders: asked for",Yi(o),s.size]),t(.3),o=performance.now();const r=new Set,a=f=>{f&&f.isTexture&&!f.isRenderTargetTexture&&f.image&&!(f.image instanceof HTMLImageElement&&!f.image.complete)&&r.add(f)};for(const f of s){for(const u in f)a(f[u]);if(f.uniforms)for(const u in f.uniforms){const p=f.uniforms[u]&&f.uniforms[u].value;Array.isArray(p)?p.forEach(a):a(p)}}let l=0;for(const f of r){await Ku();const u=performance.now();try{ti.initTexture(f)}catch{}Yi(u)>2&&As.push(["picture to the graphics card",Yi(u)]),t(.3+.25*(++l/r.size))}As.push(["pictures: sent",Yi(o),r.size]),o=performance.now(),l=0;const c=new Set;for(const f of[ju,Uy]){await as(),ph(ee,f);for(const[u,p]of i){const g=[];u.traverseVisible(R=>{cd(R)&&g.push(R)});const y=g.map(R=>[R,R.visible,R.frustumCulled]),d=p.viewport.clone(),m=p.scissor.clone(),w=p.scissorTest;try{for(const R of g)R.visible=!1;p.viewport.set(0,0,2,2),p.scissor.set(0,0,2,2),p.scissorTest=!0;for(let R=0;R<g.length;){await Ku();const A=[];let N=0;for(;R<g.length&&A.length<6&&N<3e4;){const v=g[R++];if(c.has(v))continue;c.add(v),A.push(v);const E=v.geometry,Z=E&&E.attributes&&E.attributes.position;N+=Z?Z.count:0}if(!A.length)continue;const M=new Set;for(const v of A)for(let E=v;E&&E!==u;E=E.parent)cd(E)&&(M.add(E),E.visible=!0,E.frustumCulled=!1);const b=performance.now();ti.setRenderTarget(p);try{ti.render(u,On)}finally{ti.setRenderTarget(null)}Yi(b)>2&&As.push(["shapes to the graphics card",Yi(b),A.length]);for(const v of M)v.visible=!1;l+=A.length}}finally{for(const[R,A,N]of y)R.visible=A,R.frustumCulled=N;p.viewport.copy(d),p.scissor.copy(m),p.scissorTest=w}}t(f===ju?.8:.95)}As.push(["shapes: sent",Yi(o),l]),o=performance.now();const h=()=>{for(const f of s){const u=ti.properties.get(f).currentProgram;if(u&&u.isReady&&!u.isReady())return!1}return!0};for(;!h()&&performance.now()-o<8e3;)await as();As.push(["shaders: waited for",Yi(o)]),t(1)}catch(o){console.warn("warm-up: "+(o&&o.message||o)),ti.setRenderTarget(null)}}let ud=0,ec=0,Pu=0;const tc=[];function X0(n){if(Nc)return;const e=Math.min(1,ud?(n-ud)/1e3:1/60);ud=n;const t=mn&&Cr(ee);let i=e;if(t){tc.push(e),tc.length>9&&tc.shift();const o=tc.slice().sort((r,a)=>r-a)[tc.length>>1];i=Math.min(e,Qe(o*2,1/30,t.stage==="loading"?1/12:1))}ee+=i,XE(i,ee),Zh(i,ee),Aa(ee),xc&&!Pi()&&(ji(xc,7e3),xc=null);const s=mn&&Cr(ee);if(s&&(s.stage==="loading"||s.u<.12)?(ec=0,Pu=0):(ec++,Pu+=e),NE&&zA(n),ec>=45){const o=Pu/ec;ec=0,Pu=0,o>1/40&&!Is.chosen&&!kn.has("pr")&&Is.level!=="low"&&$h(Xg[Xg.indexOf(Is.level)+1],!1)}requestAnimationFrame(X0)}const Ps={t0:0,last:0,from:0,dts:[],done:!1};function zA(n){if(Ps.done)return;if(!Ps.t0){(Dc()||Dh)&&(Ps.t0=Ps.last=Ps.from=n);return}const e=(n-Ps.last)/1e3;if(Ps.last=n,n-Ps.t0<3e3){Ps.from=n;return}if(Ps.dts.push(e),n-Ps.from<1e4)return;Ps.done=!0;const t=Ps.dts.slice().sort((f,u)=>f-u),i=t.length,s=(n-Ps.from)/1e3,o=t[Math.min(i-1,Math.floor(i*.99))],r=ti.getContext(),a=r.getExtension("WEBGL_debug_renderer_info"),l=a?r.getParameter(a.UNMASKED_RENDERER_WEBGL):"unknown graphics",c=`PROBE ${Zi.slug} | ${l} | ${oi.w}x${oi.h} at pixel ratio ${br} | average ${(i/s).toFixed(1)} frames a second | slowest 1 in 100: ${(1/o).toFixed(1)} | ${i} frame${i===1?"":"s"} in ${s.toFixed(1)} s`;let h=document.getElementById("probe");h||(h=document.createElement("pre"),h.id="probe",h.style.cssText="position:fixed;left:16px;right:16px;bottom:16px;z-index:50;margin:0;padding:12px 14px;white-space:pre-wrap;font:500 13px/1.4 ui-monospace,Menlo,monospace;color:#eef5ff;background:rgba(8,14,24,.86);border:1px solid rgba(207,233,255,.35);border-radius:10px;user-select:all",document.body.appendChild(h)),h.textContent=c,console.log(c),window.demo.probeLine=c}function Oy(n={}){const e="tape"in n?n.tape:G0;let t=null;if(e){if(!Sr[e])throw new Error(`the tape "${e}" is not loaded yet (demo.loadTape first)`);ge=Ty({tape:Sr[e]}),Tr=e,t=Sr[e].meta}else ge=mo,Tr=null,ge.reset({funded:n.fresh!=null?!qx(n.fresh):!Yx});const i=Js(n.pay)?n.pay:t&&Js(t.pay)?t.pay:ml;let s=Js(n.recv)?n.recv:t&&Js(t.recv)?t.recv:Js(n.pay)?i==="eth"?"btc":"eth":hh;return s===i&&(s=i==="eth"?"btc":"eth"),Object.assign(S,{payCoin:i,recvCoin:s,...t&&t.text!=null&&i===t.pay?{amount:t.amount,text:t.text}:jx(i),all:null,editing:!1,keyHover:0,flipHover:!1,pressT:null,lastFlipT:null,lastChangeT:null,lastEditT:null,lastLand:null,chooser:null,standChange:{pay:null,recv:null},coinTurn:null,coinHover:{pay:0,recv:0},hoverK:{},kbPick:null,hoverTarget:null,cursor:null,panel:null,panelWas:null,arrive:null,limit:gp,limitPanel:null,tab:ah.includes(n.view)?n.view:Kx,tabChange:null,rowMark:null,detail:null,blockView:null}),zp(),vh="?",xh="?",yh="?",_t.face="main",_t.faceT=-si,_t.state="idle",F0="?",mn=null,M0="?",Cp(null),fs.reset(),N0="?",S.pointer.set(0,0),S.pointerSmooth.set(0,0),ee=Wx,dh=null,fh=-1,v0=-1,mh="",E0="?",_h="",Zn=null,Do="",Xu="",D0="?",U0="",Fn.calm=n.motion?n.motion==="calm":pc?pc==="calm":$x,Fn.k=Fn.calm?1:0,wr.base=0,wr.at=0,wr.rate=Fn.calm?Tp:1,(n.gfx?n.gfx!==Is.level:Is.level!==(uh||"high"))&&$h(Jr[n.gfx]?n.gfx:uh||"high",!1),Hr(),Us(),!0}window.demo={ready:!1,coinsReady:!1,missingCoins:[],coinsGivenUp:!1,coinsAskedAgain:[],typeface:!1,input:S,camera:On,renderer:ti,pipeline:oi,get loadLog(){return As},get chain(){return ge},get net(){return xl},get world(){return Ki},get front(){return hn},get loader(){return Ro},get view(){return Zn},get t(){return ee},mode:Qo,settings:Zi,coins:hs,TUNE:Ri,renderAt(n){return ee=n,Aa(n),n},seek(n){return ee=n,ge.settle(n),n},stepTo(n,e=!0){const t=n>ee?Math.max(1,Math.round((n-ee)*60)):0,i=t?(n-ee)/t:0;for(let s=0;s<t;s++)ee+=i,Zh(i,ee),ge.settle(ee);return ee=n,e&&Aa(n),n},pose(n=ee){const e=Cr(n);if(e&&e.stage==="loading")return n;ee=n;const t=ph(n,e);return Jx(n,t),xy(t),Zn=t,n},walkTo(n){for(;ee<n-1e-9;){const e=Math.min(n,ee+.03333333333333333);this.stepTo(e,!1),this.pose(e)}return n},point:Fp,tap:my,beside:py,pickAt:(n,e,t)=>$p({clientX:n,clientY:e,pointerType:t}),watch:gy,stopWatch:Tl,get watching(){return fs.on},pressSwap:dr,getTestCoins:Np,flip:zc,connect:vy,typeKey:_y,commitAmount:Qi,setPair:Op,openChooser:kc,pickCoin:Bp,closeChooser:Rr,hover:vA,reset:Oy,openPanel:Ip,closePanel:Lr,panelTap:fy,setThumbs:Dp,dismiss:er,setMax:qh,startEdit:O0,openRecord:Up,wallets:()=>Tc().map(n=>({id:n.id,name:n.name,icon:!!n.icon})),walletFace:Wh,useOwn:Ay,useGuest:Cy,switchNetwork:Yp,get own(){return{wallet:_t.w?_t.w.name:null,face:_t.face,state:_t.state,busy:_t.busy,kept:pl(yl)}},setGraphics:$h,setMotion:hy,get graphics(){return{...Is,pixelRatio:br,samples:oi.samples}},get motion(){return{calm:Fn.calm,chosen:Fn.chosen,k:Fn.k}},setTab:Kh,openDetail:Vp,closeDetail:Cl,openBlock:Hp,closeBlock:jh,openRowRecord:Ic,stepRow:B0,get tab(){return S.tab},act:AA,tape:RA,loadTape:Iy,tapeSteps:()=>Tr?Sr[Tr].steps.filter(n=>n.ok!==!1):[],get tapeName(){return Tr},marks:()=>ge.net?ky(ge):{},get limit(){return S.limit},setLimit(n){const e=Number(n);return!isFinite(e)||e<-.5||e>.5?!1:(S.limit=e,Us(),!0)},openLimit:Wp,closeLimit:to,chooseLimit:Vc,limits:Lo,intro:$E,skipIntro:Ap,introAt:(n=ee)=>Cr(n),setAmount(n){return ge.busy(ee)?!1:(S.text=String(n),Qi(),!0)},setFilmHook(n){x0=n},setFilmIntro(n){y0=n},setFilmCam(n){dh=n},toast:ji,info(){return{t:ee,pixelRatio:br,size:[oi.w,oi.h],hdr:oi.hdr,render:ti.info.render,memory:ti.info.memory,world:Ki?Ki.stats:null,glassLevels:oi.glassLevels}}};window.advanceTime=n=>{const e=Math.max(1,Math.round(n/16.666666666666668));for(let t=0;t<e;t++)ee+=1/60,Zh(1/60,ee),ge.settle(ee);return Aa(ee),ee};const nc=n=>Pn[n].symbol;window.render_game_to_text=()=>{const n=Ji(ee)?S.chooser:null,e=Zn,t={};for(const i of hs)t[nc(i)]=Number(ge.wallet[i].toPrecision(10));return JSON.stringify({t:Number(ee.toFixed(3)),block:ge.blockAt(ee),connected:ge.connected,account:{kind:ge.account.kind,name:ge.account.name||"",practice:ge.account.practice,address:ge.account.address,empty:!ge.funded},wrongNetwork:!!ge.wrong,ask:e&&e.ask?{step:e.ask.step,n:e.ask.n,of:e.ask.of,line:e.infoAlpha>.5&&/^Step /.test(e.infoText)?e.infoText:"",hold:Number((e.hold||0).toFixed(2))}:null,archGrey:e?Number((e.archGrey||0).toFixed(2)):0,infoLine:e&&e.infoAlpha>.5?e.infoText:"",taps:ge.taps.map(i=>({id:i.id,block:i.block,sealed:i.applied})),arrival:(()=>{const i=mn&&Cr(ee);return i?{stage:i.stage,percent:i.stage==="loading"?Number(b0.textContent.replace("%","")):100,flight:i.stage==="flight"?Number(i.u.toFixed(3)):0,answer:i.stage==="flight"?Number(i.b.toFixed(3)):0,skipped:!!(mn&&mn.skip),blocks:mn.sealT.filter(s=>s!=null&&s<=ee).length,of:Vh.blocks,still:!!i.still,camera:[On.position.x,On.position.y,On.position.z].map(s=>Number(s.toFixed(4))),lens:Number(On.fov.toFixed(3))}:null})(),watch:(()=>{const i=fs.view(ee);return{on:fs.on,stage:fs.stage,line:i?i.text:"",shown:i?Number(i.k.toFixed(2)):0,step:i?i.n:0,of:i?i.of:0,said:fs.said}})(),watchBtn:{shown:getComputedStyle(gr).display!=="none"&&getComputedStyle(gr).visibility!=="hidden",off:gr.disabled,title:gr.title},pointer:S.cursor?{x:Number(S.cursor.pos.x.toFixed(3)),y:Number(S.cursor.pos.y.toFixed(3)),target:S.cursor.target,leaving:S.cursor.tOut!=null}:null,chip:rs.textContent,pill:Qx.textContent,pillAmber:T0.classList.contains("is-practice"),pillShown:getComputedStyle(T0).display!=="none",strip:e?ox(e):"",note:qo.textContent,noteShown:getComputedStyle(qo).display!=="none",noteFull:xe?qo.textContent:gh||qo.textContent,pair:{pay:nc(S.payCoin),receive:nc(S.recvCoin)},pay:{coin:S.payCoin,amount:S.amount,editing:S.editing},receive:{coin:S.recvCoin},wallet:t,chooser:n?{side:n.side,ready:wp(ee,n),picked:n.picked,closing:n.tClose!=null&&ee>=n.tClose,title:e&&e.chooser?e.chooser.title:""}:null,about:Jg("about",ee)?{open:Ns()&&S.panel.name==="about",shown:Number(Sh("about",ee).toFixed(2)),network:ry.textContent,pool:ba.hidden?ay.textContent:ba.textContent,poolLink:ba.hidden?null:ba.href,graphics:Pp.filter(i=>i.getAttribute("aria-pressed")==="true").map(i=>i.textContent).join(""),motion:Lp.filter(i=>i.getAttribute("aria-pressed")==="true").map(i=>i.textContent).join("")}:null,graphics:{level:Is.level,chosen:Is.chosen,pixelRatio:br,samples:oi.samples},motion:{calm:Fn.calm,chosen:Fn.chosen},panel:Jg("wallet",ee)?{name:"wallet",open:Ns()&&S.panel.name==="wallet",shown:Number(Sh("wallet",ee).toFixed(2)),title:sy.textContent,address:oy.textContent,rows:Dn.map(i=>`${i.name} ${Rc[i.key].bal.textContent}`),tap:ea.textContent,tapOff:ea.disabled,tapNote:L0.textContent,foot:ly.textContent,face:_t.face,own:Mr.textContent,ownOff:Mr.disabled,pick:_t.face==="pick"?{lede:cy.textContent,wallets:[...Lc.querySelectorAll(".nm")].map(i=>i.textContent),pictures:Lc.querySelectorAll("img").length,note:I0.textContent,state:_t.state}:null,record:P0.hidden?"explorer":P0.textContent,pictures:Dn.filter(i=>Rc[i.key].ico.firstChild).length}:null,coinsLoaded:hn?hs.filter(i=>hn.hasCoin(i)):[],shown:e&&{pay:e.payText,receive:e.recvText,payName:e.payName,receiveName:e.recvName,rate:`1 ${e.paySym} = ${e.rateText} ${e.recvSym}`,impact:e.impactText,fee:e.feeText,key:e.keyText,receipt:e.receiptAlpha>.5?e.receiptText:"",phase:e.phase},swaps:ge.swaps.map(i=>({id:i.id,pay:i.amountIn+" "+nc(i.payCoin),receive:i.amountOut+" "+nc(i.recvCoin),block:i.block,sealed:i.applied,...i.net?{hash:i.hash,refused:i.failed?i.failed.why:null,least:i.minOut??null}:{}})),network:ge.net?{name:Zi.chain.network,answering:ge.up,newestBlock:ge.head,replay:ge.replay?Tr:null,claims:ge.taps.map(i=>({id:i.id,hash:i.hash,block:i.block,sealed:i.applied,refused:i.failed?i.failed.why:null}))}:null,record:e&&e.receiptAlpha>.5&&e.receiptLink?e.receiptLink:null,chipSays:e&&e.receiptAlpha>.5?{title:e.receiptTitle,line:e.receiptSub,link:!!e.receiptLink}:null,balanceLine:e&&e.payHint?{text:e.payHint.text,short:!!e.payHint.over}:null,all:yy(),notice:e&&e.fail&&e.fail.k>.5?{title:e.fail.title,sub:e.fail.sub,why:e.fail.why}:null,view:S.tab,viewChanging:gl(ee),activity:e&&e.activity?{shown:Number(e.activity.k.toFixed(2)),head:Uu(e.activity.practice),marked:e.activity.mark,lineToBlock:!!e.activity.lineTo,rows:e.activity.rows.map(i=>({time:i.time,swap:`${i.payText} for ${i.recvText}`,block:i.block,you:i.you,trader:i.trader,hash:i.hash,link:i.link}))}:null,detail:e&&e.detail?{shown:Number(e.detail.k.toFixed(2)),open:Al(),title:`${e.detail.row.payFull} for ${e.detail.row.recvFull}`,price:e.detail.row.rate,fee:e.detail.row.fee,block:e.detail.row.block,time:e.detail.row.when,wallet:e.detail.row.wallet,link:e.detail.row.link}:null,blockView:e&&e.blockView?{shown:Number(e.blockView.k.toFixed(2)),open:Yh(),lid:Number(e.blockView.lid.toFixed(2)),swap:e.blockView.row.line,block:e.blockView.row.block,time:e.blockView.row.clock,link:e.blockView.row.link,back:!La.hidden}:null,pool:e&&e.pool?{shown:Number(e.pool.k.toFixed(2)),fee:e.pool.fee,swaps:e.pool.swaps,coins:e.pool.coins,line:ol.hidden?"":ol.textContent.replace(/\s+/g," ").trim(),stores:e.pool.stores.map(i=>({coin:i.name,key:i.key,amount:i.amount,short:i.short,fill:Number(i.fill.toFixed(3))})),flow:Number(e.pool.flow.toFixed(2))}:null,settings:{limit:S.limit,says:e?e.limitText:"",panel:e&&e.limit&&Gc(ee)?{open:Rs(),shown:Number(e.limit.k.toFixed(2)),chosen:e.limit.options.filter(i=>i.on).map(i=>i.text).join(""),choices:e.limit.options.map(i=>i.text),least:e.limit.least}:null}})};g0=()=>{Nc||(Nc=!0,window.demo.error="The 3D graphics were taken away from the page (WebGL context lost)",console.error(window.demo.error),window.cdxNote&&window.cdxNote("lost",window.demo.error,{kept:ge!==mo&&(ge.account.kind==="own"||ge.account.held!==!1)}))};OA().catch(n=>{console.error(n),Nc=!0,window.demo.error=String(n&&n.message||n),document.body.classList.remove("is-loading","is-intro"),w0.hidden=!0;const e=window.demo.error,t=/webgl|context|shader|framebuffer/i.test(e)||ti.getContext().isContextLost();if(window.cdxNote)window.cdxNote(t?"no3d":"failed",e);else{const i=bt("loading");i.querySelector("span").textContent="This device could not start the 3D view.",i.hidden=!1}});const VA=Object.freeze(Object.defineProperty({__proto__:null},Symbol.toStringTag,{value:"Module"}));export{yx as i,VA as m};
