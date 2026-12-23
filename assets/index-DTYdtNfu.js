(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ba="172",jh=0,vc=1,Kh=2,jl=1,Zh=2,Hn=3,jn=0,Ue=1,Me=2,Yn=0,Zi=1,Kn=2,_c=3,xc=4,Jh=5,wi=100,$h=101,Qh=102,tu=103,eu=104,nu=200,iu=201,su=202,ru=203,Yo=204,qo=205,ou=206,au=207,cu=208,lu=209,hu=210,uu=211,du=212,fu=213,pu=214,jo=0,Ko=1,Zo=2,es=3,Jo=4,$o=5,Qo=6,ta=7,Kl=0,mu=1,gu=2,oi=0,vu=1,_u=2,xu=3,Zl=4,yu=5,Mu=6,Su=7,yc="attached",wu="detached",Jl=300,ns=301,is=302,ea=303,na=304,Yr=306,Te=1e3,hn=1001,zr=1002,Ke=1003,$l=1004,Ps=1005,Le=1006,Ir=1007,bn=1008,Zn=1009,Ql=1010,th=1011,Bs=1012,ka=1013,bi=1014,Je=1015,nn=1016,za=1017,Ha=1018,ss=1020,eh=35902,nh=1021,ih=1022,un=1023,sh=1024,rh=1025,Ji=1026,rs=1027,Va=1028,Ga=1029,oh=1030,Wa=1031,Xa=1033,Dr=33776,Nr=33777,Ur=33778,Fr=33779,ia=35840,sa=35841,ra=35842,oa=35843,aa=36196,ca=37492,la=37496,ha=37808,ua=37809,da=37810,fa=37811,pa=37812,ma=37813,ga=37814,va=37815,_a=37816,xa=37817,ya=37818,Ma=37819,Sa=37820,wa=37821,Or=36492,Ea=36494,Ta=36495,ah=36283,ba=36284,Aa=36285,Ra=36286,ks=2300,zs=2301,to=2302,Mc=2400,Sc=2401,wc=2402,Eu=2500,Tu=0,ch=1,Ca=2,bu=3200,Au=3201,lh=0,Ru=1,si="",ge="srgb",Ge="srgb-linear",Hr="linear",le="srgb",Pi=7680,Ec=519,Cu=512,Pu=513,Lu=514,hh=515,Iu=516,Du=517,Nu=518,Uu=519,Pa=35044,Tc="300 es",Xn=2e3,Vr=2001;class fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bc=1234567;const Ds=Math.PI/180,os=180/Math.PI;function Mn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[r&255]+Oe[r>>8&255]+Oe[r>>16&255]+Oe[r>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Wt(r,t,e){return Math.max(t,Math.min(e,r))}function Ya(r,t){return(r%t+t)%t}function Fu(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Ou(r,t,e){return r!==t?(e-r)/(t-r):0}function Ns(r,t,e){return(1-e)*r+e*t}function Bu(r,t,e,n){return Ns(r,t,1-Math.exp(-e*n))}function ku(r,t=1){return t-Math.abs(Ya(r,t*2)-t)}function zu(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Hu(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Vu(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Gu(r,t){return r+Math.random()*(t-r)}function Wu(r){return r*(.5-Math.random())}function Xu(r){r!==void 0&&(bc=r);let t=bc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yu(r){return r*Ds}function qu(r){return r*os}function ju(r){return(r&r-1)===0&&r!==0}function Ku(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Zu(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ju(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),d=o((t-n)/2),f=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*h,c*u,c*d,a*l);break;case"YZY":r.set(c*d,a*h,c*u,a*l);break;case"ZXZ":r.set(c*u,c*d,a*h,a*l);break;case"XZX":r.set(a*h,c*g,c*f,a*l);break;case"YXY":r.set(c*f,a*h,c*g,a*l);break;case"ZYZ":r.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function xn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ae(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Ht={DEG2RAD:Ds,RAD2DEG:os,generateUUID:Mn,clamp:Wt,euclideanModulo:Ya,mapLinear:Fu,inverseLerp:Ou,lerp:Ns,damp:Bu,pingpong:ku,smoothstep:zu,smootherstep:Hu,randInt:Vu,randFloat:Gu,randFloatSpread:Wu,seededRandom:Xu,degToRad:Yu,radToDeg:qu,isPowerOfTwo:ju,ceilPowerOfTwo:Ku,floorPowerOfTwo:Zu,setQuaternionFromProperEuler:Ju,normalize:ae,denormalize:xn};class at{constructor(t=0,e=0){at.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gt{constructor(t,e,n,i,s,o,a,c,l){Gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l)}set(t,e,n,i,s,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=i[0],m=i[3],p=i[6],x=i[1],S=i[4],_=i[7],C=i[2],T=i[5],P=i[8];return s[0]=o*v+a*x+c*C,s[3]=o*m+a*S+c*T,s[6]=o*p+a*_+c*P,s[1]=l*v+h*x+u*C,s[4]=l*m+h*S+u*T,s[7]=l*p+h*_+u*P,s[2]=d*v+f*x+g*C,s[5]=d*m+f*S+g*T,s[8]=d*p+f*_+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*s,f=l*s-o*c,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*l-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=d*v,t[4]=(h*e-i*c)*v,t[5]=(i*s-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(eo.makeScale(t,e)),this}rotate(t){return this.premultiply(eo.makeRotation(-t)),this}translate(t,e){return this.premultiply(eo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const eo=new Gt;function uh(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Hs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function $u(){const r=Hs("canvas");return r.style.display="block",r}const Ac={};function Yi(r){r in Ac||(Ac[r]=!0,console.warn(r))}function Qu(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function td(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ed(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Rc=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cc=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nd(){const r={enabled:!0,workingColorSpace:Ge,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===le&&(i.r=qn(i.r),i.g=qn(i.g),i.b=qn(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===le&&(i.r=$i(i.r),i.g=$i(i.g),i.b=$i(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===si?Hr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ge]:{primaries:t,whitePoint:n,transfer:Hr,toXYZ:Rc,fromXYZ:Cc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ge},outputColorSpaceConfig:{drawingBufferColorSpace:ge}},[ge]:{primaries:t,whitePoint:n,transfer:le,toXYZ:Rc,fromXYZ:Cc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ge}}}),r}const $t=nd();function qn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function $i(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Li;class id{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Li===void 0&&(Li=Hs("canvas")),Li.width=t.width,Li.height=t.height;const n=Li.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Li}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Hs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=qn(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qn(e[n]/255)*255):e[n]=qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let sd=0;class dh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Mn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(no(i[o].image)):s.push(no(i[o]))}else s=no(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function no(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?id.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let rd=0;class be extends fs{constructor(t=be.DEFAULT_IMAGE,e=be.DEFAULT_MAPPING,n=hn,i=hn,s=Le,o=bn,a=un,c=Zn,l=be.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Mn(),this.name="",this.source=new dh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Te:t.x=t.x-Math.floor(t.x);break;case hn:t.x=t.x<0?0:1;break;case zr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Te:t.y=t.y-Math.floor(t.y);break;case hn:t.y=t.y<0?0:1;break;case zr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}be.DEFAULT_IMAGE=null;be.DEFAULT_MAPPING=Jl;be.DEFAULT_ANISOTROPY=1;class ie{constructor(t=0,e=0,n=0,i=1){ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,_=(f+1)/2,C=(p+1)/2,T=(h+d)/4,P=(u+v)/4,b=(g+m)/4;return S>_&&S>C?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=T/n,s=P/n):_>C?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=T/i,s=b/i):C<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(C),n=P/s,i=b/s),this.set(n,i,s,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class od extends fs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new be(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new dh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sn extends od{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class fh extends be{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ad extends be{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class li{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=s[o+0],f=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==d||l!==f||h!==g){let m=1-a;const p=c*d+l*f+h*g+u*v,x=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const C=Math.sqrt(S),T=Math.atan2(C,p*x);m=Math.sin(m*T)/C,a=Math.sin(a*T)/C}const _=a*x;if(c=c*m+d*_,l=l*m+f*_,h=h*m+g*_,u=u*m+v*_,m===1-a){const C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(s/2),d=c(n/2),f=c(i/2),g=c(s/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,n=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=i+c*u+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return io.copy(this).projectOnVector(t),this.sub(io)}reflect(t){return this.sub(io.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const io=new A,Pc=new li;class En{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,mn):mn.fromBufferAttribute(s,o),mn.applyMatrix4(t.matrixWorld),this.expandByPoint(mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qs.copy(n.boundingBox)),Qs.applyMatrix4(t.matrixWorld),this.union(Qs)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mn),mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),tr.subVectors(this.max,xs),Ii.subVectors(t.a,xs),Di.subVectors(t.b,xs),Ni.subVectors(t.c,xs),Jn.subVectors(Di,Ii),$n.subVectors(Ni,Di),fi.subVectors(Ii,Ni);let e=[0,-Jn.z,Jn.y,0,-$n.z,$n.y,0,-fi.z,fi.y,Jn.z,0,-Jn.x,$n.z,0,-$n.x,fi.z,0,-fi.x,-Jn.y,Jn.x,0,-$n.y,$n.x,0,-fi.y,fi.x,0];return!so(e,Ii,Di,Ni,tr)||(e=[1,0,0,0,1,0,0,0,1],!so(e,Ii,Di,Ni,tr))?!1:(er.crossVectors(Jn,$n),e=[er.x,er.y,er.z],so(e,Ii,Di,Ni,tr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Un=[new A,new A,new A,new A,new A,new A,new A,new A],mn=new A,Qs=new En,Ii=new A,Di=new A,Ni=new A,Jn=new A,$n=new A,fi=new A,xs=new A,tr=new A,er=new A,pi=new A;function so(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){pi.fromArray(r,s);const a=i.x*Math.abs(pi.x)+i.y*Math.abs(pi.y)+i.z*Math.abs(pi.z),c=t.dot(pi),l=e.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const cd=new En,ys=new A,ro=new A;class Pn{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):cd.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);const e=ys.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ys,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ro.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(ro)),this.expandByPoint(ys.copy(t.center).sub(ro))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Fn=new A,oo=new A,nr=new A,Qn=new A,ao=new A,ir=new A,co=new A;class Xs{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fn.copy(this.origin).addScaledVector(this.direction,e),Fn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){oo.copy(t).add(e).multiplyScalar(.5),nr.copy(e).sub(t).normalize(),Qn.copy(this.origin).sub(oo);const s=t.distanceTo(e)*.5,o=-this.direction.dot(nr),a=Qn.dot(this.direction),c=-Qn.dot(nr),l=Qn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=s*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(oo).addScaledVector(nr,d),f}intersectSphere(t,e){Fn.subVectors(t.center,this.origin);const n=Fn.dot(this.direction),i=Fn.dot(Fn)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Fn)!==null}intersectTriangle(t,e,n,i,s){ao.subVectors(e,t),ir.subVectors(n,t),co.crossVectors(ao,ir);let o=this.direction.dot(co),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qn.subVectors(this.origin,t);const c=a*this.direction.dot(ir.crossVectors(Qn,ir));if(c<0)return null;const l=a*this.direction.dot(ao.cross(Qn));if(l<0||c+l>o)return null;const h=-a*Qn.dot(co);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ut{constructor(t,e,n,i,s,o,a,c,l,h,u,d,f,g,v,m){Ut.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,c,l,h,u,d,f,g,v,m)}set(t,e,n,i,s,o,a,c,l,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ut().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ui.setFromMatrixColumn(t,0).length(),s=1/Ui.setFromMatrixColumn(t,1).length(),o=1/Ui.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,g=l*h,v=l*u;e[0]=d+v*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,g=l*h,v=l*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ld,t,hd)}lookAt(t,e,n){const i=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),ti.crossVectors(n,Qe),ti.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),ti.crossVectors(n,Qe)),ti.normalize(),sr.crossVectors(Qe,ti),i[0]=ti.x,i[4]=sr.x,i[8]=Qe.x,i[1]=ti.y,i[5]=sr.y,i[9]=Qe.y,i[2]=ti.z,i[6]=sr.z,i[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],S=n[7],_=n[11],C=n[15],T=i[0],P=i[4],b=i[8],M=i[12],y=i[1],R=i[5],D=i[9],N=i[13],L=i[2],k=i[6],O=i[10],G=i[14],W=i[3],tt=i[7],it=i[11],ht=i[15];return s[0]=o*T+a*y+c*L+l*W,s[4]=o*P+a*R+c*k+l*tt,s[8]=o*b+a*D+c*O+l*it,s[12]=o*M+a*N+c*G+l*ht,s[1]=h*T+u*y+d*L+f*W,s[5]=h*P+u*R+d*k+f*tt,s[9]=h*b+u*D+d*O+f*it,s[13]=h*M+u*N+d*G+f*ht,s[2]=g*T+v*y+m*L+p*W,s[6]=g*P+v*R+m*k+p*tt,s[10]=g*b+v*D+m*O+p*it,s[14]=g*M+v*N+m*G+p*ht,s[3]=x*T+S*y+_*L+C*W,s[7]=x*P+S*R+_*k+C*tt,s[11]=x*b+S*D+_*O+C*it,s[15]=x*M+S*N+_*G+C*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*c*u-i*l*u-s*a*d+n*l*d+i*a*f-n*c*f)+v*(+e*c*f-e*l*d+s*o*d-i*o*f+i*l*h-s*c*h)+m*(+e*l*u-e*a*f-s*o*u+n*o*f+s*a*h-n*l*h)+p*(-i*a*h-e*c*u+e*a*d+i*o*u-n*o*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=u*m*l-v*d*l+v*c*f-a*m*f-u*c*p+a*d*p,S=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,_=h*v*l-g*u*l+g*a*f-o*v*f-h*a*p+o*u*p,C=g*u*c-h*v*c-g*a*d+o*v*d+h*a*m-o*u*m,T=e*x+n*S+i*_+s*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/T;return t[0]=x*P,t[1]=(v*d*s-u*m*s-v*i*f+n*m*f+u*i*p-n*d*p)*P,t[2]=(a*m*s-v*c*s+v*i*l-n*m*l-a*i*p+n*c*p)*P,t[3]=(u*c*s-a*d*s-u*i*l+n*d*l+a*i*f-n*c*f)*P,t[4]=S*P,t[5]=(h*m*s-g*d*s+g*i*f-e*m*f-h*i*p+e*d*p)*P,t[6]=(g*c*s-o*m*s-g*i*l+e*m*l+o*i*p-e*c*p)*P,t[7]=(o*d*s-h*c*s+h*i*l-e*d*l-o*i*f+e*c*f)*P,t[8]=_*P,t[9]=(g*u*s-h*v*s-g*n*f+e*v*f+h*n*p-e*u*p)*P,t[10]=(o*v*s-g*a*s+g*n*l-e*v*l-o*n*p+e*a*p)*P,t[11]=(h*a*s-o*u*s-h*n*l+e*u*l+o*n*f-e*a*f)*P,t[12]=C*P,t[13]=(h*v*i-g*u*i+g*n*d-e*v*d-h*n*m+e*u*m)*P,t[14]=(g*a*i-o*v*i-g*n*c+e*v*c+o*n*m-e*a*m)*P,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*d+e*a*d)*P,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,u=a+a,d=s*l,f=s*h,g=s*u,v=o*h,m=o*u,p=a*u,x=c*l,S=c*h,_=c*u,C=n.x,T=n.y,P=n.z;return i[0]=(1-(v+p))*C,i[1]=(f+_)*C,i[2]=(g-S)*C,i[3]=0,i[4]=(f-_)*T,i[5]=(1-(d+p))*T,i[6]=(m+x)*T,i[7]=0,i[8]=(g+S)*P,i[9]=(m-x)*P,i[10]=(1-(d+v))*P,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Ui.set(i[0],i[1],i[2]).length();const o=Ui.set(i[4],i[5],i[6]).length(),a=Ui.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],gn.copy(this);const l=1/s,h=1/o,u=1/a;return gn.elements[0]*=l,gn.elements[1]*=l,gn.elements[2]*=l,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,e.setFromRotationMatrix(gn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Xn){const c=this.elements,l=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,g;if(a===Xn)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Vr)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Xn){const c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(o-s),d=(e+t)*l,f=(n+i)*h;let g,v;if(a===Xn)g=(o+s)*u,v=-2*u;else if(a===Vr)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ui=new A,gn=new Ut,ld=new A(0,0,0),hd=new A(1,1,1),ti=new A,sr=new A,Qe=new A,Lc=new Ut,Ic=new li;class Cn{constructor(t=0,e=0,n=0,i=Cn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ic.setFromEuler(this),this.setFromQuaternion(Ic,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cn.DEFAULT_ORDER="XYZ";class qa{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ud=0;const Dc=new A,Fi=new li,On=new Ut,rr=new A,Ms=new A,dd=new A,fd=new li,Nc=new A(1,0,0),Uc=new A(0,1,0),Fc=new A(0,0,1),Oc={type:"added"},pd={type:"removed"},Oi={type:"childadded",child:null},lo={type:"childremoved",child:null};class ee extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ee.DEFAULT_UP.clone();const t=new A,e=new Cn,n=new li,i=new A(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Gt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.premultiply(Fi),this}rotateX(t){return this.rotateOnAxis(Nc,t)}rotateY(t){return this.rotateOnAxis(Uc,t)}rotateZ(t){return this.rotateOnAxis(Fc,t)}translateOnAxis(t,e){return Dc.copy(t).applyQuaternion(this.quaternion),this.position.add(Dc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nc,t)}translateY(t){return this.translateOnAxis(Uc,t)}translateZ(t){return this.translateOnAxis(Fc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?rr.copy(t):rr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Ms,rr,this.up):On.lookAt(rr,Ms,this.up),this.quaternion.setFromRotationMatrix(On),i&&(On.extractRotation(i.matrixWorld),Fi.setFromRotationMatrix(On),this.quaternion.premultiply(Fi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Oc),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pd),lo.child=t,this.dispatchEvent(lo),lo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Oc),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,t,dd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ee.DEFAULT_UP=new A(0,1,0);ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vn=new A,Bn=new A,ho=new A,kn=new A,Bi=new A,ki=new A,Bc=new A,uo=new A,fo=new A,po=new A,mo=new ie,go=new ie,vo=new ie;class yn{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),vn.subVectors(t,e),i.cross(vn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){vn.subVectors(i,e),Bn.subVectors(n,e),ho.subVectors(t,e);const o=vn.dot(vn),a=vn.dot(Bn),c=vn.dot(ho),l=Bn.dot(Bn),h=Bn.dot(ho),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(t,e,n,i,s,o,a,c){return this.getBarycoord(t,e,n,i,kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,kn.x),c.addScaledVector(o,kn.y),c.addScaledVector(a,kn.z),c)}static getInterpolatedAttribute(t,e,n,i,s,o){return mo.setScalar(0),go.setScalar(0),vo.setScalar(0),mo.fromBufferAttribute(t,e),go.fromBufferAttribute(t,n),vo.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(mo,s.x),o.addScaledVector(go,s.y),o.addScaledVector(vo,s.z),o}static isFrontFacing(t,e,n,i){return vn.subVectors(n,e),Bn.subVectors(t,e),vn.cross(Bn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),vn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return yn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return yn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return yn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;Bi.subVectors(i,n),ki.subVectors(s,n),uo.subVectors(t,n);const c=Bi.dot(uo),l=ki.dot(uo);if(c<=0&&l<=0)return e.copy(n);fo.subVectors(t,i);const h=Bi.dot(fo),u=ki.dot(fo);if(h>=0&&u<=h)return e.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Bi,o);po.subVectors(t,s);const f=Bi.dot(po),g=ki.dot(po);if(g>=0&&f<=g)return e.copy(s);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ki,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Bc.subVectors(s,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Bc,a);const p=1/(m+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(Bi,o).addScaledVector(ki,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},or={h:0,s:0,l:0};function _o(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=$t.workingColorSpace){if(t=Ya(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=_o(o,s,t+1/3),this.g=_o(o,s,t),this.b=_o(o,s,t-1/3)}return $t.toWorkingColorSpace(this,i),this}setStyle(t,e=ge){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ge){const n=ph[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ge){return $t.fromWorkingColorSpace(Be.copy(this),t),Math.round(Wt(Be.r*255,0,255))*65536+Math.round(Wt(Be.g*255,0,255))*256+Math.round(Wt(Be.b*255,0,255))}getHexString(t=ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.fromWorkingColorSpace(Be.copy(this),e);const n=Be.r,i=Be.g,s=Be.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=ge){$t.fromWorkingColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,i=Be.b;return t!==ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(or);const n=Ns(ei.h,or.h,e),i=Ns(ei.s,or.s,e),s=Ns(ei.l,or.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new yt;yt.NAMES=ph;let md=0;class An extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Mn(),this.name="",this.type="Material",this.blending=Zi,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yo,this.blendDst=qo,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ec,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yo&&(n.blendSrc=this.blendSrc),this.blendDst!==qo&&(n.blendDst=this.blendDst),this.blendEquation!==wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ec&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Rt extends An{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Gn=gd();function gd(){const r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}const s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function vd(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=Wt(r,-65504,65504),Gn.floatView[0]=r;const t=Gn.uint32View[0],e=t>>23&511;return Gn.baseTable[e]+((t&8388607)>>Gn.shiftTable[e])}function _d(r){const t=r>>10;return Gn.uint32View[0]=Gn.mantissaTable[Gn.offsetTable[t]+(r&1023)]+Gn.exponentTable[t],Gn.floatView[0]}const ar={toHalfFloat:vd,fromHalfFloat:_d},we=new A,cr=new at;class ve{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pa,this.updateRanges=[],this.gpuType=Je,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix3(t),this.setXY(e,cr.x,cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pa&&(t.usage=this.usage),t}}class mh extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class gh extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class qt extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}let xd=0;const cn=new Ut,xo=new ee,zi=new A,tn=new En,Ss=new En,Ce=new A;class de extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uh(t)?gh:mh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Gt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,n){return cn.makeTranslation(t,e,n),this.applyMatrix4(cn),this}scale(t,e,n){return cn.makeScale(t,e,n),this.applyMatrix4(cn),this}lookAt(t){return xo.lookAt(t),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Ss.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(tn.min,Ss.min),tn.expandByPoint(Ce),Ce.addVectors(tn.max,Ss.max),tn.expandByPoint(Ce)):(tn.expandByPoint(Ss.min),tn.expandByPoint(Ss.max))}tn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ce.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ce));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ce.fromBufferAttribute(a,l),c&&(zi.fromBufferAttribute(t,l),Ce.add(zi)),i=Math.max(i,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let b=0;b<n.count;b++)a[b]=new A,c[b]=new A;const l=new A,h=new A,u=new A,d=new at,f=new at,g=new at,v=new A,m=new A;function p(b,M,y){l.fromBufferAttribute(n,b),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),d.fromBufferAttribute(s,b),f.fromBufferAttribute(s,M),g.fromBufferAttribute(s,y),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),a[b].add(v),a[M].add(v),a[y].add(v),c[b].add(m),c[M].add(m),c[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let b=0,M=x.length;b<M;++b){const y=x[b],R=y.start,D=y.count;for(let N=R,L=R+D;N<L;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const S=new A,_=new A,C=new A,T=new A;function P(b){C.fromBufferAttribute(i,b),T.copy(C);const M=a[b];S.copy(M),S.sub(C.multiplyScalar(C.dot(M))).normalize(),_.crossVectors(T,M);const R=_.dot(c[b])<0?-1:1;o.setXYZW(b,S.x,S.y,S.z,R)}for(let b=0,M=x.length;b<M;++b){const y=x[b],R=y.start,D=y.count;for(let N=R,L=R+D;N<L;N+=3)P(t.getX(N+0)),P(t.getX(N+1)),P(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new A,s=new A,o=new A,a=new A,c=new A,l=new A,h=new A,u=new A;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new ve(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new de,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const kc=new Ut,mi=new Xs,lr=new Pn,zc=new A,hr=new A,ur=new A,dr=new A,yo=new A,fr=new A,Hc=new A,pr=new A;class B extends ee{constructor(t=new de,e=new Rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){fr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],u=s[c];h!==0&&(yo.fromBufferAttribute(u,t),o?fr.addScaledVector(yo,h):fr.addScaledVector(yo.sub(e),h))}e.add(fr)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(s),mi.copy(t.ray).recast(t.near),!(lr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(lr,zc)===null||mi.origin.distanceToSquared(zc)>(t.far-t.near)**2))&&(kc.copy(s).invert(),mi.copy(t.ray).applyMatrix4(kc),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,C=S;_<C;_+=3){const T=a.getX(_),P=a.getX(_+1),b=a.getX(_+2);i=mr(this,p,t,n,l,h,u,T,P,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=a.getX(m),S=a.getX(m+1),_=a.getX(m+2);i=mr(this,o,t,n,l,h,u,x,S,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),S=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,C=S;_<C;_+=3){const T=_,P=_+1,b=_+2;i=mr(this,p,t,n,l,h,u,T,P,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=m,S=m+1,_=m+2;i=mr(this,o,t,n,l,h,u,x,S,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function yd(r,t,e,n,i,s,o,a){let c;if(t.side===Ue?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,t.side===jn,a),c===null)return null;pr.copy(a),pr.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(pr);return l<e.near||l>e.far?null:{distance:l,point:pr.clone(),object:r}}function mr(r,t,e,n,i,s,o,a,c,l){r.getVertexPosition(a,hr),r.getVertexPosition(c,ur),r.getVertexPosition(l,dr);const h=yd(r,t,e,n,hr,ur,dr,Hc);if(h){const u=new A;yn.getBarycoord(Hc,hr,ur,dr,u),i&&(h.uv=yn.getInterpolatedAttribute(i,a,c,l,u,new at)),s&&(h.uv1=yn.getInterpolatedAttribute(s,a,c,l,u,new at)),o&&(h.normal=yn.getInterpolatedAttribute(o,a,c,l,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new A,materialIndex:0};yn.getNormal(hr,ur,dr,d.normal),h.face=d,h.barycoord=u}return h}class lt extends de{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function g(v,m,p,x,S,_,C,T,P,b,M){const y=_/P,R=C/b,D=_/2,N=C/2,L=T/2,k=P+1,O=b+1;let G=0,W=0;const tt=new A;for(let it=0;it<O;it++){const ht=it*R-N;for(let bt=0;bt<k;bt++){const Bt=bt*y-D;tt[v]=Bt*x,tt[m]=ht*S,tt[p]=L,l.push(tt.x,tt.y,tt.z),tt[v]=0,tt[m]=0,tt[p]=T>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(bt/P),u.push(1-it/b),G+=1}}for(let it=0;it<b;it++)for(let ht=0;ht<P;ht++){const bt=d+ht+k*it,Bt=d+ht+k*(it+1),Z=d+(ht+1)+k*(it+1),st=d+(ht+1)+k*it;c.push(bt,Bt,st),c.push(Bt,Z,st),W+=6}a.addGroup(f,W,M),f+=W,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function as(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ye(r){const t={};for(let e=0;e<r.length;e++){const n=as(r[e]);for(const i in n)t[i]=n[i]}return t}function Md(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function vh(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const Gr={clone:as,merge:Ye};var Sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ie extends An{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sd,this.fragmentShader=wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=Md(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class _h extends ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ni=new A,Vc=new at,Gc=new at;class je extends _h{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=os*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return os*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ni.x,ni.y).multiplyScalar(-t/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-t/ni.z)}getViewSize(t,e){return this.getViewBounds(t,Vc,Gc),e.subVectors(Gc,Vc)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ds*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Hi=-90,Vi=1;class Ed extends ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new je(Hi,Vi,t,e);i.layers=this.layers,this.add(i);const s=new je(Hi,Vi,t,e);s.layers=this.layers,this.add(s);const o=new je(Hi,Vi,t,e);o.layers=this.layers,this.add(o);const a=new je(Hi,Vi,t,e);a.layers=this.layers,this.add(a);const c=new je(Hi,Vi,t,e);c.layers=this.layers,this.add(c);const l=new je(Hi,Vi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class xh extends be{constructor(t,e,n,i,s,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ns,super(t,e,n,i,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Td extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new xh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Le}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new lt(5,5,5),s=new Ie({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ue,blending:Yn});s.uniforms.tEquirect.value=e;const o=new B(i,s),a=e.minFilter;return e.minFilter===bn&&(e.minFilter=Le),new Ed(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}class Ai{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new yt(t),this.density=e}clone(){return new Ai(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class bd extends ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ad{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pa,this.updateRanges=[],this.version=0,this.uuid=Mn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xe=new A;class ja{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=xn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=xn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=xn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=xn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ja(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Wc=new A,Xc=new ie,Yc=new ie,Rd=new A,qc=new Ut,gr=new A,Mo=new Pn,jc=new Ut,So=new Xs;class Cd extends B{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yc,this.bindMatrix=new Ut,this.bindMatrixInverse=new Ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new En),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,gr),this.boundingBox.expandByPoint(gr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,gr),this.boundingSphere.expandByPoint(gr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(i),t.ray.intersectsSphere(Mo)!==!1&&(jc.copy(i).invert(),So.copy(t.ray).applyMatrix4(jc),!(this.boundingBox!==null&&So.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,So)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new ie,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===yc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===wu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Xc.fromBufferAttribute(i.attributes.skinIndex,t),Yc.fromBufferAttribute(i.attributes.skinWeight,t),Wc.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=Yc.getComponent(s);if(o!==0){const a=Xc.getComponent(s);qc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Rd.copy(Wc).applyMatrix4(qc),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class yh extends ee{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ka extends be{constructor(t=null,e=1,n=1,i,s,o,a,c,l=Ke,h=Ke,u,d){super(null,o,a,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Kc=new Ut,Pd=new Ut;class Za{constructor(t=[],e=[]){this.uuid=Mn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ut)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Ut;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:Pd;Kc.multiplyMatrices(a,e[s]),Kc.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Za(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Ka(e,t,t,un,Je);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new yh),this.bones.push(o),this.boneInverses.push(new Ut().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class La extends ve{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Gi=new Ut,Zc=new Ut,vr=[],Jc=new En,Ld=new Ut,ws=new B,Es=new Pn;class Ls extends B{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new La(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ld)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new En),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gi),Jc.copy(t.boundingBox).applyMatrix4(Gi),this.boundingBox.union(Jc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gi),Es.copy(t.boundingSphere).applyMatrix4(Gi),this.boundingSphere.union(Es)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(n),t.ray.intersectsSphere(Es)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Gi),Zc.multiplyMatrices(n,Gi),ws.matrixWorld=Zc,ws.raycast(t,vr);for(let o=0,a=vr.length;o<a;o++){const c=vr[o];c.instanceId=s,c.object=this,e.push(c)}vr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new La(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ka(new Float32Array(i*this.count),i,this.count,Va,Je));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const wo=new A,Id=new A,Dd=new Gt;class Mi{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=wo.subVectors(n,e).cross(Id.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(wo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Dd.getNormalMatrix(t),i=this.coplanarPoint(wo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gi=new Pn,_r=new A;class Ja{constructor(t=new Mi,e=new Mi,n=new Mi,i=new Mi,s=new Mi,o=new Mi){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],v=i[10],m=i[11],p=i[12],x=i[13],S=i[14],_=i[15];if(n[0].setComponents(c-s,d-l,m-f,_-p).normalize(),n[1].setComponents(c+s,d+l,m+f,_+p).normalize(),n[2].setComponents(c+o,d+h,m+g,_+x).normalize(),n[3].setComponents(c-o,d-h,m-g,_-x).normalize(),n[4].setComponents(c-a,d-u,m-v,_-S).normalize(),e===Xn)n[5].setComponents(c+a,d+u,m+v,_+S).normalize();else if(e===Vr)n[5].setComponents(a,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(_r.x=i.normal.x>0?t.max.x:t.min.x,_r.y=i.normal.y>0?t.max.y:t.min.y,_r.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(_r)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Mh extends An{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Wr=new A,Xr=new A,$c=new Ut,Ts=new Xs,xr=new Pn,Eo=new A,Qc=new A;class $a extends ee{constructor(t=new de,e=new Mh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Wr.fromBufferAttribute(e,i-1),Xr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Wr.distanceTo(Xr);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(i),xr.radius+=s,t.ray.intersectsSphere(xr)===!1)return;$c.copy(i).invert(),Ts.copy(t.ray).applyMatrix4($c);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){const p=h.getX(v),x=h.getX(v+1),S=yr(this,t,Ts,c,p,x);S&&e.push(S)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=yr(this,t,Ts,c,v,m);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){const p=yr(this,t,Ts,c,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=yr(this,t,Ts,c,g-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function yr(r,t,e,n,i,s){const o=r.geometry.attributes.position;if(Wr.fromBufferAttribute(o,i),Xr.fromBufferAttribute(o,s),e.distanceSqToSegment(Wr,Xr,Eo,Qc)>n)return;Eo.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Eo);if(!(c<t.near||c>t.far))return{distance:c,point:Qc.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const tl=new A,el=new A;class Nd extends $a{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)tl.fromBufferAttribute(e,i),el.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+tl.distanceTo(el);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ud extends $a{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class ps extends An{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const nl=new Ut,Ia=new Xs,Mr=new Pn,Sr=new A;class Ys extends ee{constructor(t=new de,e=new ps){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(i),Mr.radius+=s,t.ray.intersectsSphere(Mr)===!1)return;nl.copy(i).invert(),Ia.copy(t.ray).applyMatrix4(nl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,v=f;g<v;g++){const m=l.getX(g);Sr.fromBufferAttribute(u,m),il(Sr,m,c,i,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,v=f;g<v;g++)Sr.fromBufferAttribute(u,g),il(Sr,g,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function il(r,t,e,n,i,s,o){const a=Ia.distanceSqToPoint(r);if(a<e){const c=new A;Ia.closestPointToPoint(r,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Pt extends ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}class ci extends be{constructor(t,e,n,i,s,o,a,c,l){super(t,e,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sh extends be{constructor(t,e,n,i,s,o,a,c,l,h=Ji){if(h!==Ji&&h!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ji&&(n=bi),n===void 0&&h===rs&&(n=ss),super(null,i,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ke,this.minFilter=c!==void 0?c:Ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ln{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),c=e||(o.isVector2?new at:new A);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new A,i=[],s=[],o=[],a=new A,c=new Ut;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new A)}s[0]=new A,o[0]=new A;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Wt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(Wt(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Qa extends Ln{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new at){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Fd extends Qa{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function tc(){let r=0,t=0,e=0,n=0;function i(s,o,a,c){r=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){i(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let d=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const wr=new A,To=new tc,bo=new tc,Ao=new tc;class Od extends Ln{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new A){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%s]:(wr.subVectors(i[0],i[1]).add(i[0]),l=wr);const u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(wr.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=wr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),To.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,m),bo.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,m),Ao.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(To.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),bo.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ao.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(To.calc(c),bo.calc(c),Ao.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new A().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function sl(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,c=r*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*r+e}function Bd(r,t){const e=1-r;return e*e*t}function kd(r,t){return 2*(1-r)*r*t}function zd(r,t){return r*r*t}function Us(r,t,e,n){return Bd(r,t)+kd(r,e)+zd(r,n)}function Hd(r,t){const e=1-r;return e*e*e*t}function Vd(r,t){const e=1-r;return 3*e*e*r*t}function Gd(r,t){return 3*(1-r)*r*r*t}function Wd(r,t){return r*r*r*t}function Fs(r,t,e,n,i){return Hd(r,t)+Vd(r,e)+Gd(r,n)+Wd(r,i)}class wh extends Ln{constructor(t=new at,e=new at,n=new at,i=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new at){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Fs(t,i.x,s.x,o.x,a.x),Fs(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xd extends Ln{constructor(t=new A,e=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new A){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Fs(t,i.x,s.x,o.x,a.x),Fs(t,i.y,s.y,o.y,a.y),Fs(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Eh extends Ln{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yd extends Ln{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Th extends Ln{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Us(t,i.x,s.x,o.x),Us(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qd extends Ln{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Us(t,i.x,s.x,o.x),Us(t,i.y,s.y,o.y),Us(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bh extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(sl(a,c.x,l.x,h.x,u.x),sl(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new at().fromArray(i))}return this}}var rl=Object.freeze({__proto__:null,ArcCurve:Fd,CatmullRomCurve3:Od,CubicBezierCurve:wh,CubicBezierCurve3:Xd,EllipseCurve:Qa,LineCurve:Eh,LineCurve3:Yd,QuadraticBezierCurve:Th,QuadraticBezierCurve3:qd,SplineCurve:bh});class jd extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new rl[i.type]().fromJSON(i))}return this}}class Kd extends jd{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Eh(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Th(this.currentPoint.clone(),new at(t,e),new at(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){const a=new wh(this.currentPoint.clone(),new at(t,e),new at(n,i),new at(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new bh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,s,o,a,c),this}absellipse(t,e,n,i,s,o,a,c){const l=new Qa(t,e,n,i,s,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ec extends de{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Wt(i,0,Math.PI*2);const s=[],o=[],a=[],c=[],l=[],h=1/e,u=new A,d=new at,f=new A,g=new A,v=new A;let m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let x=0;x<=e;x++){const S=n+x*h*i,_=Math.sin(S),C=Math.cos(S);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*_,u.y=t[T].y,u.z=t[T].x*C,o.push(u.x,u.y,u.z),d.x=x/e,d.y=T/(t.length-1),a.push(d.x,d.y);const P=c[3*T+0]*_,b=c[3*T+1],M=c[3*T+0]*C;l.push(P,b,M)}}for(let x=0;x<e;x++)for(let S=0;S<t.length-1;S++){const _=S+x*t.length,C=_,T=_+t.length,P=_+t.length+1,b=_+1;s.push(C,T,b),s.push(P,b,T)}this.setIndex(s),this.setAttribute("position",new qt(o,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ec(t.points,t.segments,t.phiStart,t.phiLength)}}class Vs extends ec{constructor(t=1,e=1,n=4,i=8){const s=new Kd;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new Vs(t.radius,t.length,t.capSegments,t.radialSegments)}}class ue extends de{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;x(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(f,2));function x(){const _=new A,C=new A;let T=0;const P=(e-t)/n;for(let b=0;b<=s;b++){const M=[],y=b/s,R=y*(e-t)+t;for(let D=0;D<=i;D++){const N=D/i,L=N*c+a,k=Math.sin(L),O=Math.cos(L);C.x=R*k,C.y=-y*n+m,C.z=R*O,u.push(C.x,C.y,C.z),_.set(k,P,O).normalize(),d.push(_.x,_.y,_.z),f.push(N,1-y),M.push(g++)}v.push(M)}for(let b=0;b<i;b++)for(let M=0;M<s;M++){const y=v[M][b],R=v[M+1][b],D=v[M+1][b+1],N=v[M][b+1];(t>0||M!==0)&&(h.push(y,R,N),T+=3),(e>0||M!==s-1)&&(h.push(R,D,N),T+=3)}l.addGroup(p,T,0),p+=T}function S(_){const C=g,T=new at,P=new A;let b=0;const M=_===!0?t:e,y=_===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;const R=g;for(let D=0;D<=i;D++){const L=D/i*c+a,k=Math.cos(L),O=Math.sin(L);P.x=M*O,P.y=m*y,P.z=M*k,u.push(P.x,P.y,P.z),d.push(0,y,0),T.x=k*.5+.5,T.y=O*.5*y+.5,f.push(T.x,T.y),g++}for(let D=0;D<i;D++){const N=C+D,L=R+D;_===!0?h.push(L,L+1,N):h.push(L+1,L,N),b+=3}l.addGroup(p,b,_===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ue(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wn extends ue{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new wn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class nc extends de{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),l(n),h(),this.setAttribute("position",new qt(s,3)),this.setAttribute("normal",new qt(s.slice(),3)),this.setAttribute("uv",new qt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const S=new A,_=new A,C=new A;for(let T=0;T<e.length;T+=3)f(e[T+0],S),f(e[T+1],_),f(e[T+2],C),c(S,_,C,x)}function c(x,S,_,C){const T=C+1,P=[];for(let b=0;b<=T;b++){P[b]=[];const M=x.clone().lerp(_,b/T),y=S.clone().lerp(_,b/T),R=T-b;for(let D=0;D<=R;D++)D===0&&b===T?P[b][D]=M:P[b][D]=M.clone().lerp(y,D/R)}for(let b=0;b<T;b++)for(let M=0;M<2*(T-b)-1;M++){const y=Math.floor(M/2);M%2===0?(d(P[b][y+1]),d(P[b+1][y]),d(P[b][y])):(d(P[b][y+1]),d(P[b+1][y+1]),d(P[b+1][y]))}}function l(x){const S=new A;for(let _=0;_<s.length;_+=3)S.x=s[_+0],S.y=s[_+1],S.z=s[_+2],S.normalize().multiplyScalar(x),s[_+0]=S.x,s[_+1]=S.y,s[_+2]=S.z}function h(){const x=new A;for(let S=0;S<s.length;S+=3){x.x=s[S+0],x.y=s[S+1],x.z=s[S+2];const _=m(x)/2/Math.PI+.5,C=p(x)/Math.PI+.5;o.push(_,1-C)}g(),u()}function u(){for(let x=0;x<o.length;x+=6){const S=o[x+0],_=o[x+2],C=o[x+4],T=Math.max(S,_,C),P=Math.min(S,_,C);T>.9&&P<.1&&(S<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),C<.2&&(o[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function f(x,S){const _=x*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function g(){const x=new A,S=new A,_=new A,C=new A,T=new at,P=new at,b=new at;for(let M=0,y=0;M<s.length;M+=9,y+=6){x.set(s[M+0],s[M+1],s[M+2]),S.set(s[M+3],s[M+4],s[M+5]),_.set(s[M+6],s[M+7],s[M+8]),T.set(o[y+0],o[y+1]),P.set(o[y+2],o[y+3]),b.set(o[y+4],o[y+5]),C.copy(x).add(S).add(_).divideScalar(3);const R=m(C);v(T,y+0,x,R),v(P,y+2,S,R),v(b,y+4,_,R)}}function v(x,S,_,C){C<0&&x.x===1&&(o[S]=x.x-1),_.x===0&&_.z===0&&(o[S]=C/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nc(t.vertices,t.indices,t.radius,t.details)}}class Pe extends nc{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Pe(t.radius,t.detail)}}class He extends de{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const x=p*d-o;for(let S=0;S<l;S++){const _=S*u-s;g.push(_,-x,0),v.push(0,0,1),m.push(S/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){const S=x+l*p,_=x+l*(p+1),C=x+1+l*(p+1),T=x+1+l*p;f.push(S,_,T),f.push(_,C,T)}this.setIndex(f),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ti extends de{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let u=t;const d=(e-t)/i,f=new A,g=new at;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const p=s+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<i;v++){const m=v*(n+1);for(let p=0;p<n;p++){const x=p+m,S=x,_=x+n+1,C=x+n+2,T=x+1;a.push(S,_,T),a.push(_,C,T)}}this.setIndex(a),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ti(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ee extends de{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new A,d=new A,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const x=[],S=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let C=0;C<=e;C++){const T=C/e;u.x=-t*Math.cos(i+T*s)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(i+T*s)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(T+_,1-S),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const S=h[p][x+1],_=h[p][x],C=h[p+1][x],T=h[p+1][x+1];(p!==0||o>0)&&f.push(S,_,T),(p!==n-1||c<Math.PI)&&f.push(_,C,T)}this.setIndex(f),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class sn extends de{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new A,u=new A,d=new A;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*s,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,x=(i+1)*f+g;o.push(v,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class rt extends An{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lh,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class In extends rt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Zd extends An{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Jd extends An{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Er(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function $d(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Qd(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function ol(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=e[s]*t;for(let c=0;c!==t;++c)i[o++]=r[a+c]}return i}function Ah(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push.apply(e,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}class qs{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){const a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class tf extends qs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mc,endingEnd:Mc}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,o=t+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sc:s=t,a=2*e-n;break;case wc:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Sc:o=t,c=2*n-e;break;case wc:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}const l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,S=(-1-f)*m+(1.5+f)*v+.5*g,_=f*m-f*v;for(let C=0;C!==a;++C)s[C]=p*o[h+C]+x*o[l+C]+S*o[c+C]+_*o[u+C];return s}}class ef extends qs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*u+o[c+d]*h;return s}}class nf extends qs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Dn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Er(e,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Er(t.times,Array),values:Er(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new nf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ef(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ks:e=this.InterpolantFactoryMethodDiscrete;break;case zs:e=this.InterpolantFactoryMethodLinear;break;case to:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ks;case this.InterpolantFactoryMethodLinear:return zs;case this.InterpolantFactoryMethodSmooth:return to}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&$d(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===to,s=t.length-1;let o=1;for(let a=1;a<s;++a){let c=!1;const l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{const u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const v=e[u+g];if(v!==e[d+g]||v!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=zs;class ms extends Dn{constructor(t,e,n){super(t,e,n)}}ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=ks;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;class Rh extends Dn{}Rh.prototype.ValueTypeName="color";class cs extends Dn{}cs.prototype.ValueTypeName="number";class sf extends qs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e);let l=t*a;for(let h=l+a;l!==h;l+=4)li.slerpFlat(s,0,o,l-a,o,l,c);return s}}class ls extends Dn{InterpolantFactoryMethodLinear(t){return new sf(this.times,this.values,this.getValueSize(),t)}}ls.prototype.ValueTypeName="quaternion";ls.prototype.InterpolantFactoryMethodSmooth=void 0;class gs extends Dn{constructor(t,e,n){super(t,e,n)}}gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=ks;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;class hs extends Dn{}hs.prototype.ValueTypeName="vector";class rf{constructor(t="",e=-1,n=[],i=Eu){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Mn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(af(n[o]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,o=n.length;s!==o;++s)e.push(Dn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);const h=Qd(c);c=ol(c,1,h),l=ol(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new cs(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],h=l.name.match(s);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,v){if(f.length!==0){const m=[],p=[];Ah(f,m,p,g),m.length!==0&&v.push(new u(d,m,p))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let u=0;u<l.length;u++){const d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let v=0;v<d[g].morphTargets.length;v++)f[d[g].morphTargets[v]]=-1;for(const v in f){const m=[],p=[];for(let x=0;x!==d[g].morphTargets.length;++x){const S=d[g];m.push(S.time),p.push(S.morphTarget===v?1:0)}i.push(new cs(".morphTargetInfluence["+v+"]",m,p))}c=f.length*o}else{const f=".bones["+e[u].name+"]";n(hs,f+".position",d,"pos",i),n(ls,f+".quaternion",d,"rot",i),n(hs,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function of(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return cs;case"vector":case"vector2":case"vector3":case"vector4":return hs;case"color":return Rh;case"quaternion":return ls;case"bool":case"boolean":return ms;case"string":return gs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function af(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=of(r.type);if(r.times===void 0){const e=[],n=[];Ah(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const ri={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class cf{constructor(t,e,n){const i=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const lf=new cf;class Ri{constructor(t){this.manager=t!==void 0?t:lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ri.DEFAULT_MATERIAL_NAME="__DEFAULT";const zn={};class hf extends Error{constructor(t,e){super(t),this.response=e}}class ic extends Ri{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=ri.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(zn[t]!==void 0){zn[t].push({onLoad:e,onProgress:n,onError:i});return}zn[t]=[],zn[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=zn[t],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let v=0;const m=new ReadableStream({start(p){x();function x(){u.read().then(({done:S,value:_})=>{if(S)p.close();else{v+=_.byteLength;const C=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let T=0,P=h.length;T<P;T++){const b=h[T];b.onProgress&&b.onProgress(C)}p.enqueue(_),x()}},S=>{p.error(S)})}}});return new Response(m)}else throw new hf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{ri.add(t,l);const h=zn[t];delete zn[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=zn[t];if(h===void 0)throw this.manager.itemError(t),l;delete zn[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class uf extends Ri{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=ri.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=Hs("img");function c(){h(),ri.add(t,this),e&&e(this),s.manager.itemEnd(t)}function l(u){h(),i&&i(u),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class df extends Ri{constructor(t){super(t)}load(t,e,n,i){const s=this,o=new Ka,a=new ic(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(t,function(c){let l;try{l=s.parse(c)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:hn,o.wrapT=l.wrapT!==void 0?l.wrapT:hn,o.magFilter=l.magFilter!==void 0?l.magFilter:Le,o.minFilter=l.minFilter!==void 0?l.minFilter:Le,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=bn),l.mipmapCount===1&&(o.minFilter=Le),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,e&&e(o,l)},n,i),o}}class Ch extends Ri{constructor(t){super(t)}load(t,e,n,i){const s=new be,o=new uf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class js extends ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class sc extends js{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ro=new Ut,al=new A,cl=new A;class rc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ja,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;al.setFromMatrixPosition(t.matrixWorld),e.position.copy(al),cl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cl),e.updateMatrixWorld(),Ro.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ro),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ro)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class ff extends rc{constructor(){super(new je(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=os*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Gs extends js{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ee.DEFAULT_UP),this.updateMatrix(),this.target=new ee,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new ff}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const ll=new Ut,bs=new A,Co=new A;class pf extends rc{constructor(){super(new je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),bs.setFromMatrixPosition(t.matrixWorld),n.position.copy(bs),Co.copy(n.position),Co.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Co),n.updateMatrixWorld(),i.makeTranslation(-bs.x,-bs.y,-bs.z),ll.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ll)}}class Ve extends js{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new pf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class qr extends _h{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class mf extends rc{constructor(){super(new qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Rn extends js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ee.DEFAULT_UP),this.updateMatrix(),this.target=new ee,this.shadow=new mf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ph extends js{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Os{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class gf extends Ri{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=ri.get(t);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),s.manager.itemEnd(t)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return ri.add(t,l),e&&e(l),s.manager.itemEnd(t),l}).catch(function(l){i&&i(l),ri.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});ri.add(t,c),s.manager.itemStart(t)}}class vf extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class _f{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=hl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=hl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function hl(){return performance.now()}const oc="\\[\\]\\.:\\/",xf=new RegExp("["+oc+"]","g"),ac="[^"+oc+"]",yf="[^"+oc.replace("\\.","")+"]",Mf=/((?:WC+[\/:])*)/.source.replace("WC",ac),Sf=/(WCOD+)?/.source.replace("WCOD",yf),wf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ac),Ef=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ac),Tf=new RegExp("^"+Mf+Sf+wf+Ef+"$"),bf=["material","materials","bones","map"];class Af{constructor(t,e,n){const i=n||ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ce{constructor(t,e,n){this.path=e,this.parsedPath=n||ce.parseTrackName(e),this.node=ce.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ce.Composite(t,e,n):new ce(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xf,"")}static parseTrackName(t){const e=Tf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);bf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=ce.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const o=t[i];if(o===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ce.Composite=Af;ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ce.prototype.GetterByBindingType=[ce.prototype._getValue_direct,ce.prototype._getValue_array,ce.prototype._getValue_arrayElement,ce.prototype._getValue_toArray];ce.prototype.SetterByBindingTypeAndVersioning=[[ce.prototype._setValue_direct,ce.prototype._setValue_direct_setNeedsUpdate,ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_array,ce.prototype._setValue_array_setNeedsUpdate,ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_arrayElement,ce.prototype._setValue_arrayElement_setNeedsUpdate,ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_fromArray,ce.prototype._setValue_fromArray_setNeedsUpdate,ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const ul=new Ut;class Rf{constructor(t,e,n=0,i=1/0){this.ray=new Xs(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new qa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ul.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ul),this}intersectObject(t,e=!0,n=[]){return Da(t,this,n,e),n.sort(dl),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Da(t[i],this,n,e);return n.sort(dl),n}}function dl(r,t){return r.distance-t.distance}function Da(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let o=0,a=s.length;o<a;o++)Da(s[o],t,e,!0)}}function fl(r,t,e,n){const i=Cf(n);switch(e){case nh:return r*t;case sh:return r*t;case rh:return r*t*2;case Va:return r*t/i.components*i.byteLength;case Ga:return r*t/i.components*i.byteLength;case oh:return r*t*2/i.components*i.byteLength;case Wa:return r*t*2/i.components*i.byteLength;case ih:return r*t*3/i.components*i.byteLength;case un:return r*t*4/i.components*i.byteLength;case Xa:return r*t*4/i.components*i.byteLength;case Dr:case Nr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ur:case Fr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case sa:case oa:return Math.max(r,16)*Math.max(t,8)/4;case ia:case ra:return Math.max(r,8)*Math.max(t,8)/2;case aa:case ca:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case la:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ha:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ua:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case da:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case fa:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case pa:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ma:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case ga:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case va:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case _a:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case xa:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case ya:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Ma:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Sa:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case wa:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Or:case Ea:case Ta:return Math.ceil(r/4)*Math.ceil(t/4)*16;case ah:case ba:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Aa:case Ra:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cf(r){switch(r){case Zn:case Ql:return{byteLength:1,components:1};case Bs:case th:case nn:return{byteLength:2,components:1};case za:case Ha:return{byteLength:2,components:4};case bi:case ka:case Je:return{byteLength:4,components:1};case eh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ba}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ba);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Lh(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Pf(r){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(r.bindBuffer(l,a),u.length===0)r.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];r.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(r.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}var Lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,If=`#ifdef USE_ALPHAHASH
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
#endif`,Df=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Of=`#ifdef USE_AOMAP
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
#endif`,Bf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kf=`#ifdef USE_BATCHING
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
#endif`,zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wf=`#ifdef USE_IRIDESCENCE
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
#endif`,Xf=`#ifdef USE_BUMPMAP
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tp=`#define PI 3.141592653589793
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
} // validated`,ep=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,np=`vec3 transformedNormal = objectNormal;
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
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_p=`#ifdef USE_GRADIENTMAP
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
}`,xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sp=`uniform bool receiveShadow;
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
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rp=`PhysicalMaterial material;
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
#endif`,Cp=`struct PhysicalMaterial {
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
}`,Pp=`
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Np=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Up=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zp=`#if defined( USE_POINTS_UV )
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
#endif`,Hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`#ifdef USE_MORPHTARGETS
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
#endif`,qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qp=`#ifdef USE_NORMALMAP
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
#endif`,tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mm=`float getShadowMask() {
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
}`,gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,_m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lm=`uniform sampler2D t2D;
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`#include <common>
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
}`,Om=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Bm=`#define DISTANCE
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
}`,km=`#define DISTANCE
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`uniform float scale;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,Xm=`uniform vec3 diffuse;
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
}`,Ym=`#define LAMBERT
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
}`,qm=`#define LAMBERT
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
}`,jm=`#define MATCAP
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
}`,Km=`#define MATCAP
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
}`,Zm=`#define NORMAL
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
}`,Jm=`#define NORMAL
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
}`,$m=`#define PHONG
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
}`,Qm=`#define PHONG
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
}`,tg=`#define STANDARD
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
}`,eg=`#define STANDARD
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
}`,ng=`#define TOON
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
}`,ig=`#define TOON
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
}`,sg=`uniform float size;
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
}`,rg=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,ag=`uniform vec3 color;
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
}`,cg=`uniform float rotation;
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
}`,lg=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Lf,alphahash_pars_fragment:If,alphamap_fragment:Df,alphamap_pars_fragment:Nf,alphatest_fragment:Uf,alphatest_pars_fragment:Ff,aomap_fragment:Of,aomap_pars_fragment:Bf,batching_pars_vertex:kf,batching_vertex:zf,begin_vertex:Hf,beginnormal_vertex:Vf,bsdfs:Gf,iridescence_fragment:Wf,bumpmap_pars_fragment:Xf,clipping_planes_fragment:Yf,clipping_planes_pars_fragment:qf,clipping_planes_pars_vertex:jf,clipping_planes_vertex:Kf,color_fragment:Zf,color_pars_fragment:Jf,color_pars_vertex:$f,color_vertex:Qf,common:tp,cube_uv_reflection_fragment:ep,defaultnormal_vertex:np,displacementmap_pars_vertex:ip,displacementmap_vertex:sp,emissivemap_fragment:rp,emissivemap_pars_fragment:op,colorspace_fragment:ap,colorspace_pars_fragment:cp,envmap_fragment:lp,envmap_common_pars_fragment:hp,envmap_pars_fragment:up,envmap_pars_vertex:dp,envmap_physical_pars_fragment:wp,envmap_vertex:fp,fog_vertex:pp,fog_pars_vertex:mp,fog_fragment:gp,fog_pars_fragment:vp,gradientmap_pars_fragment:_p,lightmap_pars_fragment:xp,lights_lambert_fragment:yp,lights_lambert_pars_fragment:Mp,lights_pars_begin:Sp,lights_toon_fragment:Ep,lights_toon_pars_fragment:Tp,lights_phong_fragment:bp,lights_phong_pars_fragment:Ap,lights_physical_fragment:Rp,lights_physical_pars_fragment:Cp,lights_fragment_begin:Pp,lights_fragment_maps:Lp,lights_fragment_end:Ip,logdepthbuf_fragment:Dp,logdepthbuf_pars_fragment:Np,logdepthbuf_pars_vertex:Up,logdepthbuf_vertex:Fp,map_fragment:Op,map_pars_fragment:Bp,map_particle_fragment:kp,map_particle_pars_fragment:zp,metalnessmap_fragment:Hp,metalnessmap_pars_fragment:Vp,morphinstance_vertex:Gp,morphcolor_vertex:Wp,morphnormal_vertex:Xp,morphtarget_pars_vertex:Yp,morphtarget_vertex:qp,normal_fragment_begin:jp,normal_fragment_maps:Kp,normal_pars_fragment:Zp,normal_pars_vertex:Jp,normal_vertex:$p,normalmap_pars_fragment:Qp,clearcoat_normal_fragment_begin:tm,clearcoat_normal_fragment_maps:em,clearcoat_pars_fragment:nm,iridescence_pars_fragment:im,opaque_fragment:sm,packing:rm,premultiplied_alpha_fragment:om,project_vertex:am,dithering_fragment:cm,dithering_pars_fragment:lm,roughnessmap_fragment:hm,roughnessmap_pars_fragment:um,shadowmap_pars_fragment:dm,shadowmap_pars_vertex:fm,shadowmap_vertex:pm,shadowmask_pars_fragment:mm,skinbase_vertex:gm,skinning_pars_vertex:vm,skinning_vertex:_m,skinnormal_vertex:xm,specularmap_fragment:ym,specularmap_pars_fragment:Mm,tonemapping_fragment:Sm,tonemapping_pars_fragment:wm,transmission_fragment:Em,transmission_pars_fragment:Tm,uv_pars_fragment:bm,uv_pars_vertex:Am,uv_vertex:Rm,worldpos_vertex:Cm,background_vert:Pm,background_frag:Lm,backgroundCube_vert:Im,backgroundCube_frag:Dm,cube_vert:Nm,cube_frag:Um,depth_vert:Fm,depth_frag:Om,distanceRGBA_vert:Bm,distanceRGBA_frag:km,equirect_vert:zm,equirect_frag:Hm,linedashed_vert:Vm,linedashed_frag:Gm,meshbasic_vert:Wm,meshbasic_frag:Xm,meshlambert_vert:Ym,meshlambert_frag:qm,meshmatcap_vert:jm,meshmatcap_frag:Km,meshnormal_vert:Zm,meshnormal_frag:Jm,meshphong_vert:$m,meshphong_frag:Qm,meshphysical_vert:tg,meshphysical_frag:eg,meshtoon_vert:ng,meshtoon_frag:ig,points_vert:sg,points_frag:rg,shadow_vert:og,shadow_frag:ag,sprite_vert:cg,sprite_frag:lg},dt={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Tn={basic:{uniforms:Ye([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Ye([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new yt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Ye([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Ye([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Ye([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new yt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Ye([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Ye([dt.points,dt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Ye([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Ye([dt.common,dt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Ye([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Ye([dt.sprite,dt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Ye([dt.common,dt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Ye([dt.lights,dt.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Tn.physical={uniforms:Ye([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const Tr={r:0,b:0,g:0},vi=new Cn,hg=new Ut;function ug(r,t,e,n,i,s,o){const a=new yt(0);let c=s===!0?0:1,l,h,u=null,d=0,f=null;function g(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?e:t).get(_)),_}function v(S){let _=!1;const C=g(S);C===null?p(a,c):C&&C.isColor&&(p(C,1),_=!0);const T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(S,_){const C=g(_);C&&(C.isCubeTexture||C.mapping===Yr)?(h===void 0&&(h=new B(new lt(1,1,1),new Ie({name:"BackgroundCubeMaterial",uniforms:as(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,P,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),vi.copy(_.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hg.makeRotationFromEuler(vi)),h.material.toneMapped=$t.getTransfer(C.colorSpace)!==le,(u!==C||d!==C.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,f=r.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new B(new He(2,2),new Ie({name:"BackgroundMaterial",uniforms:as(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=$t.getTransfer(C.colorSpace)!==le,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=C,d=C.version,f=r.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,_){S.getRGB(Tr,vh(r)),n.buffers.color.setClear(Tr.r,Tr.g,Tr.b,_,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(S,_=1){a.set(S),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:v,addToRenderList:m,dispose:x}}function dg(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,o=!1;function a(y,R,D,N,L){let k=!1;const O=u(N,D,R);s!==O&&(s=O,l(s.object)),k=f(y,N,D,L),k&&g(y,N,D,L),L!==null&&t.update(L,r.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,_(y,R,D,N),L!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function c(){return r.createVertexArray()}function l(y){return r.bindVertexArray(y)}function h(y){return r.deleteVertexArray(y)}function u(y,R,D){const N=D.wireframe===!0;let L=n[y.id];L===void 0&&(L={},n[y.id]=L);let k=L[R.id];k===void 0&&(k={},L[R.id]=k);let O=k[N];return O===void 0&&(O=d(c()),k[N]=O),O}function d(y){const R=[],D=[],N=[];for(let L=0;L<e;L++)R[L]=0,D[L]=0,N[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:N,object:y,attributes:{},index:null}}function f(y,R,D,N){const L=s.attributes,k=R.attributes;let O=0;const G=D.getAttributes();for(const W in G)if(G[W].location>=0){const it=L[W];let ht=k[W];if(ht===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor)),it===void 0||it.attribute!==ht||ht&&it.data!==ht.data)return!0;O++}return s.attributesNum!==O||s.index!==N}function g(y,R,D,N){const L={},k=R.attributes;let O=0;const G=D.getAttributes();for(const W in G)if(G[W].location>=0){let it=k[W];it===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(it=y.instanceColor));const ht={};ht.attribute=it,it&&it.data&&(ht.data=it.data),L[W]=ht,O++}s.attributes=L,s.attributesNum=O,s.index=N}function v(){const y=s.newAttributes;for(let R=0,D=y.length;R<D;R++)y[R]=0}function m(y){p(y,0)}function p(y,R){const D=s.newAttributes,N=s.enabledAttributes,L=s.attributeDivisors;D[y]=1,N[y]===0&&(r.enableVertexAttribArray(y),N[y]=1),L[y]!==R&&(r.vertexAttribDivisor(y,R),L[y]=R)}function x(){const y=s.newAttributes,R=s.enabledAttributes;for(let D=0,N=R.length;D<N;D++)R[D]!==y[D]&&(r.disableVertexAttribArray(D),R[D]=0)}function S(y,R,D,N,L,k,O){O===!0?r.vertexAttribIPointer(y,R,D,L,k):r.vertexAttribPointer(y,R,D,N,L,k)}function _(y,R,D,N){v();const L=N.attributes,k=D.getAttributes(),O=R.defaultAttributeValues;for(const G in k){const W=k[G];if(W.location>=0){let tt=L[G];if(tt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(tt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(tt=y.instanceColor)),tt!==void 0){const it=tt.normalized,ht=tt.itemSize,bt=t.get(tt);if(bt===void 0)continue;const Bt=bt.buffer,Z=bt.type,st=bt.bytesPerElement,xt=Z===r.INT||Z===r.UNSIGNED_INT||tt.gpuType===ka;if(tt.isInterleavedBufferAttribute){const ct=tt.data,U=ct.stride,j=tt.offset;if(ct.isInstancedInterleavedBuffer){for(let ut=0;ut<W.locationSize;ut++)p(W.location+ut,ct.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let ut=0;ut<W.locationSize;ut++)m(W.location+ut);r.bindBuffer(r.ARRAY_BUFFER,Bt);for(let ut=0;ut<W.locationSize;ut++)S(W.location+ut,ht/W.locationSize,Z,it,U*st,(j+ht/W.locationSize*ut)*st,xt)}else{if(tt.isInstancedBufferAttribute){for(let ct=0;ct<W.locationSize;ct++)p(W.location+ct,tt.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ct=0;ct<W.locationSize;ct++)m(W.location+ct);r.bindBuffer(r.ARRAY_BUFFER,Bt);for(let ct=0;ct<W.locationSize;ct++)S(W.location+ct,ht/W.locationSize,Z,it,ht*st,ht/W.locationSize*ct*st,xt)}}else if(O!==void 0){const it=O[G];if(it!==void 0)switch(it.length){case 2:r.vertexAttrib2fv(W.location,it);break;case 3:r.vertexAttrib3fv(W.location,it);break;case 4:r.vertexAttrib4fv(W.location,it);break;default:r.vertexAttrib1fv(W.location,it)}}}}x()}function C(){b();for(const y in n){const R=n[y];for(const D in R){const N=R[D];for(const L in N)h(N[L].object),delete N[L];delete R[D]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const R=n[y.id];for(const D in R){const N=R[D];for(const L in N)h(N[L].object),delete N[L];delete R[D]}delete n[y.id]}function P(y){for(const R in n){const D=n[R];if(D[y.id]===void 0)continue;const N=D[y.id];for(const L in N)h(N[L].object),delete N[L];delete D[y.id]}}function b(){M(),o=!0,s!==i&&(s=i,l(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:b,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function fg(r,t,e){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(r.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function pg(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(P){return!(P!==un&&n.convert(P)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const b=P===nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Zn&&n.convert(P)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Je&&!b)}function c(P){if(P==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:C,maxSamples:T}}function mg(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new Mi,a=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):l();else{const x=s?0:n,S=x*4;let _=p.clippingState||null;c.value=_,_=h(g,d,S,f);for(let C=0;C!==S;++C)_[C]=e[C];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,_=f;S!==v;++S,_+=4)o.copy(u[S]).applyMatrix4(x,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function gg(r){let t=new WeakMap;function e(o,a){return a===ea?o.mapping=ns:a===na&&(o.mapping=is),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ea||a===na)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Td(c.height);return l.fromEquirectangularTexture(r,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const qi=4,pl=[.125,.215,.35,.446,.526,.582],Ei=20,Po=new qr,ml=new yt;let Lo=null,Io=0,Do=0,No=!1;const Si=(1+Math.sqrt(5))/2,Wi=1/Si,gl=[new A(-Si,Wi,0),new A(Si,Wi,0),new A(-Wi,0,Si),new A(Wi,0,Si),new A(0,Si,-Wi),new A(0,Si,Wi),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class Na{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Lo=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Do=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_l(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Lo,Io,Do),this._renderer.xr.enabled=No,t.scissorTest=!1,br(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ns||t.mapping===is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lo=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),Do=this._renderer.getActiveMipmapLevel(),No=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Le,minFilter:Le,generateMipmaps:!1,type:nn,format:un,colorSpace:Ge,depthBuffer:!1},i=vl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vl(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vg(s)),this._blurMaterial=_g(s,t,e)}return i}_compileMaterial(t){const e=new B(this._lodPlanes[0],t);this._renderer.compile(e,Po)}_sceneToCubeUV(t,e,n,i){const a=new je(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ml),h.toneMapping=oi,h.autoClear=!1;const f=new Rt({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),g=new B(new lt,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(ml),v=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):x===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const S=this._cubeSize;br(i,x*S,p>2?S:0,S,S),h.setRenderTarget(i),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ns||t.mapping===is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=xl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_l());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new B(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;br(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Po)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=gl[(i-s-1)%gl.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new B(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ei-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):Ei;m>Ei&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ei}`);const p=[];let x=0;for(let P=0;P<Ei;++P){const b=P/v,M=Math.exp(-b*b/2);p.push(M),P===0?x+=M:P<m&&(x+=2*M)}for(let P=0;P<p.length;P++)p[P]=p[P]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;const _=this._sizeLods[i],C=3*_*(i>S-qi?i-S+qi:0),T=4*(this._cubeSize-_);br(e,C,T,3*_,2*_),c.setRenderTarget(e),c.render(u,Po)}}function vg(r){const t=[],e=[],n=[];let i=r;const s=r-qi+1+pl.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>r-qi?c=pl[o-r+qi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*f),S=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let T=0;T<f;T++){const P=T%3*2/3-1,b=T>2?0:-1,M=[P,b,0,P+2/3,b,0,P+2/3,b+1,0,P,b,0,P+2/3,b+1,0,P,b+1,0];x.set(M,v*g*T),S.set(d,m*g*T);const y=[T,T,T,T,T,T];_.set(y,p*g*T)}const C=new de;C.setAttribute("position",new ve(x,v)),C.setAttribute("uv",new ve(S,m)),C.setAttribute("faceIndex",new ve(_,p)),t.push(C),i>qi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function vl(r,t,e){const n=new Sn(r,t,e);return n.texture.mapping=Yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function br(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function _g(r,t,e){const n=new Float32Array(Ei),i=new A(0,1,0);return new Ie({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:cc(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function _l(){return new Ie({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cc(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function xl(){return new Ie({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function cc(){return`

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
	`}function xg(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ea||c===na,h=c===ns||c===is;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Na(r)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Na(r)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function yg(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Yi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Mg(r,t,e,n){const i={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],r.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let S=0,_=x.length;S<_;S+=3){const C=x[S+0],T=x[S+1],P=x[S+2];d.push(C,T,T,P,P,C)}}else if(g!==void 0){const x=g.array;v=g.version;for(let S=0,_=x.length/3-1;S<_;S+=3){const C=S+0,T=S+1,P=S+2;d.push(C,T,T,P,P,C)}}else return;const m=new(uh(d)?gh:mh)(d,1);m.version=v;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Sg(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*v[x];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function wg(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Eg(r,t,e){const n=new WeakMap,i=new ie;function s(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let y=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let C=a.attributes.position.count*_,T=1;C>t.maxTextureSize&&(T=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const P=new Float32Array(C*T*4*u),b=new fh(P,C,T,u);b.type=Je,b.needsUpdate=!0;const M=_*4;for(let R=0;R<u;R++){const D=p[R],N=x[R],L=S[R],k=C*T*4*R;for(let O=0;O<D.count;O++){const G=O*M;g===!0&&(i.fromBufferAttribute(D,O),P[k+G+0]=i.x,P[k+G+1]=i.y,P[k+G+2]=i.z,P[k+G+3]=0),v===!0&&(i.fromBufferAttribute(N,O),P[k+G+4]=i.x,P[k+G+5]=i.y,P[k+G+6]=i.z,P[k+G+7]=0),m===!0&&(i.fromBufferAttribute(L,O),P[k+G+8]=i.x,P[k+G+9]=i.y,P[k+G+10]=i.z,P[k+G+11]=L.itemSize===4?i.w:1)}}d={count:u,texture:b,size:new at(C,T)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(r,"morphTargetBaseInfluence",v),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Tg(r,t,e,n){let i=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}const Ih=new be,yl=new Sh(1,1),Dh=new fh,Nh=new ad,Uh=new xh,Ml=[],Sl=[],wl=new Float32Array(16),El=new Float32Array(9),Tl=new Float32Array(4);function vs(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Ml[i];if(s===void 0&&(s=new Float32Array(i),Ml[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ae(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Re(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function jr(r,t){let e=Sl[t];e===void 0&&(e=new Int32Array(t),Sl[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function bg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Ag(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;r.uniform2fv(this.addr,t),Re(e,t)}}function Rg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;r.uniform3fv(this.addr,t),Re(e,t)}}function Cg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;r.uniform4fv(this.addr,t),Re(e,t)}}function Pg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Tl.set(n),r.uniformMatrix2fv(this.addr,!1,Tl),Re(e,n)}}function Lg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;El.set(n),r.uniformMatrix3fv(this.addr,!1,El),Re(e,n)}}function Ig(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;wl.set(n),r.uniformMatrix4fv(this.addr,!1,wl),Re(e,n)}}function Dg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Ng(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;r.uniform2iv(this.addr,t),Re(e,t)}}function Ug(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;r.uniform3iv(this.addr,t),Re(e,t)}}function Fg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;r.uniform4iv(this.addr,t),Re(e,t)}}function Og(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Bg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;r.uniform2uiv(this.addr,t),Re(e,t)}}function kg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;r.uniform3uiv(this.addr,t),Re(e,t)}}function zg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;r.uniform4uiv(this.addr,t),Re(e,t)}}function Hg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(yl.compareFunction=hh,s=yl):s=Ih,e.setTexture2D(t||s,i)}function Vg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Nh,i)}function Gg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Uh,i)}function Wg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Dh,i)}function Xg(r){switch(r){case 5126:return bg;case 35664:return Ag;case 35665:return Rg;case 35666:return Cg;case 35674:return Pg;case 35675:return Lg;case 35676:return Ig;case 5124:case 35670:return Dg;case 35667:case 35671:return Ng;case 35668:case 35672:return Ug;case 35669:case 35673:return Fg;case 5125:return Og;case 36294:return Bg;case 36295:return kg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return Wg}}function Yg(r,t){r.uniform1fv(this.addr,t)}function qg(r,t){const e=vs(t,this.size,2);r.uniform2fv(this.addr,e)}function jg(r,t){const e=vs(t,this.size,3);r.uniform3fv(this.addr,e)}function Kg(r,t){const e=vs(t,this.size,4);r.uniform4fv(this.addr,e)}function Zg(r,t){const e=vs(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Jg(r,t){const e=vs(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function $g(r,t){const e=vs(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Qg(r,t){r.uniform1iv(this.addr,t)}function t0(r,t){r.uniform2iv(this.addr,t)}function e0(r,t){r.uniform3iv(this.addr,t)}function n0(r,t){r.uniform4iv(this.addr,t)}function i0(r,t){r.uniform1uiv(this.addr,t)}function s0(r,t){r.uniform2uiv(this.addr,t)}function r0(r,t){r.uniform3uiv(this.addr,t)}function o0(r,t){r.uniform4uiv(this.addr,t)}function a0(r,t,e){const n=this.cache,i=t.length,s=jr(e,i);Ae(n,s)||(r.uniform1iv(this.addr,s),Re(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Ih,s[o])}function c0(r,t,e){const n=this.cache,i=t.length,s=jr(e,i);Ae(n,s)||(r.uniform1iv(this.addr,s),Re(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Nh,s[o])}function l0(r,t,e){const n=this.cache,i=t.length,s=jr(e,i);Ae(n,s)||(r.uniform1iv(this.addr,s),Re(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Uh,s[o])}function h0(r,t,e){const n=this.cache,i=t.length,s=jr(e,i);Ae(n,s)||(r.uniform1iv(this.addr,s),Re(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Dh,s[o])}function u0(r){switch(r){case 5126:return Yg;case 35664:return qg;case 35665:return jg;case 35666:return Kg;case 35674:return Zg;case 35675:return Jg;case 35676:return $g;case 5124:case 35670:return Qg;case 35667:case 35671:return t0;case 35668:case 35672:return e0;case 35669:case 35673:return n0;case 5125:return i0;case 36294:return s0;case 36295:return r0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return a0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return l0;case 36289:case 36303:case 36311:case 36292:return h0}}class d0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xg(e.type)}}class f0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=u0(e.type)}}class p0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const Uo=/(\w+)(\])?(\[|\.)?/g;function bl(r,t){r.seq.push(t),r.map[t.id]=t}function m0(r,t,e){const n=r.name,i=n.length;for(Uo.lastIndex=0;;){const s=Uo.exec(n),o=Uo.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){bl(e,l===void 0?new d0(a,r,t):new f0(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new p0(a),bl(e,u)),e=u}}}class Br{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);m0(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Al(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const g0=37297;let v0=0;function _0(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Rl=new Gt;function x0(r){$t._getMatrix(Rl,$t.workingColorSpace,r);const t=`mat3( ${Rl.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(r)){case Hr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Cl(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+_0(r.getShaderSource(t),o)}else return i}function y0(r,t){const e=x0(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function M0(r,t){let e;switch(t){case vu:e="Linear";break;case _u:e="Reinhard";break;case xu:e="Cineon";break;case Zl:e="ACESFilmic";break;case Mu:e="AgX";break;case Su:e="Neutral";break;case yu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ar=new A;function S0(){$t.getLuminanceCoefficients(Ar);const r=Ar.x.toFixed(4),t=Ar.y.toFixed(4),e=Ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function E0(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function T0(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Is(r){return r!==""}function Pl(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ll(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const b0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ua(r){return r.replace(b0,R0)}const A0=new Map;function R0(r,t){let e=Yt[t];if(e===void 0){const n=A0.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ua(e)}const C0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Il(r){return r.replace(C0,P0)}function P0(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Dl(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function L0(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===jl?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Zh?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function I0(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ns:case is:t="ENVMAP_TYPE_CUBE";break;case Yr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function D0(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case is:t="ENVMAP_MODE_REFRACTION";break}return t}function N0(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Kl:t="ENVMAP_BLENDING_MULTIPLY";break;case mu:t="ENVMAP_BLENDING_MIX";break;case gu:t="ENVMAP_BLENDING_ADD";break}return t}function U0(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function F0(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=L0(e),l=I0(e),h=D0(e),u=N0(e),d=U0(e),f=w0(e),g=E0(s),v=i.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Is).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Is).join(`
`),p.length>0&&(p+=`
`)):(m=[Dl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),p=[Dl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==oi?M0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,y0("linearToOutputTexel",e.outputColorSpace),S0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Is).join(`
`)),o=Ua(o),o=Pl(o,e),o=Ll(o,e),a=Ua(a),a=Pl(a,e),a=Ll(a,e),o=Il(o),a=Il(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=x+m+o,_=x+p+a,C=Al(i,i.VERTEX_SHADER,S),T=Al(i,i.FRAGMENT_SHADER,_);i.attachShader(v,C),i.attachShader(v,T),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function P(R){if(r.debug.checkShaderErrors){const D=i.getProgramInfoLog(v).trim(),N=i.getShaderInfoLog(C).trim(),L=i.getShaderInfoLog(T).trim();let k=!0,O=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(k=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,C,T);else{const G=Cl(i,C,"vertex"),W=Cl(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+G+`
`+W)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(N===""||L==="")&&(O=!1);O&&(R.diagnostics={runnable:k,programLog:D,vertexShader:{log:N,prefix:m},fragmentShader:{log:L,prefix:p}})}i.deleteShader(C),i.deleteShader(T),b=new Br(i,v),M=T0(i,v)}let b;this.getUniforms=function(){return b===void 0&&P(this),b};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,g0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=v0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=T,this}let O0=0;class B0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new k0(t),e.set(t,n)),n}}class k0{constructor(t){this.id=O0++,this.code=t,this.usedTimes=0}}function z0(r,t,e,n,i,s,o){const a=new qa,c=new B0,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,y,R,D,N){const L=D.fog,k=N.geometry,O=M.isMeshStandardMaterial?D.environment:null,G=(M.isMeshStandardMaterial?e:t).get(M.envMap||O),W=G&&G.mapping===Yr?G.image.height:null,tt=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const it=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ht=it!==void 0?it.length:0;let bt=0;k.morphAttributes.position!==void 0&&(bt=1),k.morphAttributes.normal!==void 0&&(bt=2),k.morphAttributes.color!==void 0&&(bt=3);let Bt,Z,st,xt;if(tt){const oe=Tn[tt];Bt=oe.vertexShader,Z=oe.fragmentShader}else Bt=M.vertexShader,Z=M.fragmentShader,c.update(M),st=c.getVertexShaderID(M),xt=c.getFragmentShaderID(M);const ct=r.getRenderTarget(),U=r.state.buffers.depth.getReversed(),j=N.isInstancedMesh===!0,ut=N.isBatchedMesh===!0,ft=!!M.map,zt=!!M.matcap,pe=!!G,F=!!M.aoMap,rn=!!M.lightMap,Kt=!!M.bumpMap,Zt=!!M.normalMap,Lt=!!M.displacementMap,fe=!!M.emissiveMap,Ct=!!M.metalnessMap,I=!!M.roughnessMap,w=M.anisotropy>0,X=M.clearcoat>0,$=M.dispersion>0,et=M.iridescence>0,J=M.sheen>0,At=M.transmission>0,gt=w&&!!M.anisotropyMap,St=X&&!!M.clearcoatMap,Qt=X&&!!M.clearcoatNormalMap,ot=X&&!!M.clearcoatRoughnessMap,wt=et&&!!M.iridescenceMap,Nt=et&&!!M.iridescenceThicknessMap,Ft=J&&!!M.sheenColorMap,Et=J&&!!M.sheenRoughnessMap,Jt=!!M.specularMap,Xt=!!M.specularColorMap,he=!!M.specularIntensityMap,z=At&&!!M.transmissionMap,pt=At&&!!M.thicknessMap,K=!!M.gradientMap,Q=!!M.alphaMap,_t=M.alphaTest>0,vt=!!M.alphaHash,Vt=!!M.extensions;let _e=oi;M.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(_e=r.toneMapping);const Fe={shaderID:tt,shaderType:M.type,shaderName:M.name,vertexShader:Bt,fragmentShader:Z,defines:M.defines,customVertexShaderID:st,customFragmentShaderID:xt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:ut,batchingColor:ut&&N._colorsTexture!==null,instancing:j,instancingColor:j&&N.instanceColor!==null,instancingMorph:j&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ct===null?r.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Ge,alphaToCoverage:!!M.alphaToCoverage,map:ft,matcap:zt,envMap:pe,envMapMode:pe&&G.mapping,envMapCubeUVHeight:W,aoMap:F,lightMap:rn,bumpMap:Kt,normalMap:Zt,displacementMap:d&&Lt,emissiveMap:fe,normalMapObjectSpace:Zt&&M.normalMapType===Ru,normalMapTangentSpace:Zt&&M.normalMapType===lh,metalnessMap:Ct,roughnessMap:I,anisotropy:w,anisotropyMap:gt,clearcoat:X,clearcoatMap:St,clearcoatNormalMap:Qt,clearcoatRoughnessMap:ot,dispersion:$,iridescence:et,iridescenceMap:wt,iridescenceThicknessMap:Nt,sheen:J,sheenColorMap:Ft,sheenRoughnessMap:Et,specularMap:Jt,specularColorMap:Xt,specularIntensityMap:he,transmission:At,transmissionMap:z,thicknessMap:pt,gradientMap:K,opaque:M.transparent===!1&&M.blending===Zi&&M.alphaToCoverage===!1,alphaMap:Q,alphaTest:_t,alphaHash:vt,combine:M.combine,mapUv:ft&&v(M.map.channel),aoMapUv:F&&v(M.aoMap.channel),lightMapUv:rn&&v(M.lightMap.channel),bumpMapUv:Kt&&v(M.bumpMap.channel),normalMapUv:Zt&&v(M.normalMap.channel),displacementMapUv:Lt&&v(M.displacementMap.channel),emissiveMapUv:fe&&v(M.emissiveMap.channel),metalnessMapUv:Ct&&v(M.metalnessMap.channel),roughnessMapUv:I&&v(M.roughnessMap.channel),anisotropyMapUv:gt&&v(M.anisotropyMap.channel),clearcoatMapUv:St&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Et&&v(M.sheenRoughnessMap.channel),specularMapUv:Jt&&v(M.specularMap.channel),specularColorMapUv:Xt&&v(M.specularColorMap.channel),specularIntensityMapUv:he&&v(M.specularIntensityMap.channel),transmissionMapUv:z&&v(M.transmissionMap.channel),thicknessMapUv:pt&&v(M.thicknessMap.channel),alphaMapUv:Q&&v(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Zt||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(ft||Q),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:U,skinning:N.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:bt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:_e,decodeVideoTexture:ft&&M.map.isVideoTexture===!0&&$t.getTransfer(M.map.colorSpace)===le,decodeVideoTextureEmissive:fe&&M.emissiveMap.isVideoTexture===!0&&$t.getTransfer(M.emissiveMap.colorSpace)===le,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Me,flipSided:M.side===Ue,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Vt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&M.extensions.multiDraw===!0||ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function p(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)y.push(R),y.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(x(y,M),S(y,M),y.push(r.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function x(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function S(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){const y=g[M.type];let R;if(y){const D=Tn[y];R=Gr.clone(D.uniforms)}else R=M.uniforms;return R}function C(M,y){let R;for(let D=0,N=h.length;D<N;D++){const L=h[D];if(L.cacheKey===y){R=L,++R.usedTimes;break}}return R===void 0&&(R=new F0(r,y,M,s),h.push(R)),R}function T(M){if(--M.usedTimes===0){const y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function P(M){c.remove(M)}function b(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:C,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:b}}function H0(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function V0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Nl(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Ul(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,v,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||V0),n.length>1&&n.sort(d||Nl),i.length>1&&i.sort(d||Nl)}function h(){for(let u=t,d=r.length;u<d;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function G0(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new Ul,r.set(n,[o])):i>=s.length?(o=new Ul,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function W0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new yt};break;case"SpotLight":e={position:new A,direction:new A,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new A,halfWidth:new A,halfHeight:new A};break}return r[t.id]=e,e}}}function X0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let Y0=0;function q0(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function j0(r){const t=new W0,e=X0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);const i=new A,s=new Ut,o=new Ut;function a(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,x=0,S=0,_=0,C=0,T=0,P=0;l.sort(q0);for(let M=0,y=l.length;M<y;M++){const R=l[M],D=R.color,N=R.intensity,L=R.distance,k=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=D.r*N,u+=D.g*N,d+=D.b*N;else if(R.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(R.sh.coefficients[O],N);P++}else if(R.isDirectionalLight){const O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const G=R.shadow,W=e.get(R);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=R.shadow.matrix,x++}n.directional[f]=O,f++}else if(R.isSpotLight){const O=t.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(D).multiplyScalar(N),O.distance=L,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,n.spot[v]=O;const G=R.shadow;if(R.map&&(n.spotLightMap[C]=R.map,C++,G.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[v]=G.matrix,R.castShadow){const W=e.get(R);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=k,_++}v++}else if(R.isRectAreaLight){const O=t.get(R);O.color.copy(D).multiplyScalar(N),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=O,m++}else if(R.isPointLight){const O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){const G=R.shadow,W=e.get(R);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,W.shadowCameraNear=G.camera.near,W.shadowCameraFar=G.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=R.shadow.matrix,S++}n.point[g]=O,g++}else if(R.isHemisphereLight){const O=t.get(R);O.skyColor.copy(R.color).multiplyScalar(N),O.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[p]=O,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const b=n.hash;(b.directionalLength!==f||b.pointLength!==g||b.spotLength!==v||b.rectAreaLength!==m||b.hemiLength!==p||b.numDirectionalShadows!==x||b.numPointShadows!==S||b.numSpotShadows!==_||b.numSpotMaps!==C||b.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=_+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,b.directionalLength=f,b.pointLength=g,b.spotLength=v,b.rectAreaLength=m,b.hemiLength=p,b.numDirectionalShadows=x,b.numPointShadows=S,b.numSpotShadows=_,b.numSpotMaps=C,b.numLightProbes=P,n.version=Y0++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const S=l[p];if(S.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(S.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(S.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(S.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Fl(r){const t=new j0(r),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function K0(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new Fl(r),t.set(i,[a])):s>=o.length?(a=new Fl(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Z0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J0=`uniform sampler2D shadow_pass;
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
}`;function $0(r,t,e){let n=new Ja;const i=new at,s=new at,o=new ie,a=new Zd({depthPacking:Au}),c=new Jd,l={},h=e.maxTextureSize,u={[jn]:Ue,[Ue]:jn,[Me]:Me},d=new Ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Z0,fragmentShader:J0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new de;g.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new B(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jl;let p=this.type;this.render=function(T,P,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const M=r.getRenderTarget(),y=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),D=r.state;D.setBlending(Yn),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const N=p!==Hn&&this.type===Hn,L=p===Hn&&this.type!==Hn;for(let k=0,O=T.length;k<O;k++){const G=T[k],W=G.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const tt=W.getFrameExtents();if(i.multiply(tt),s.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/tt.x),i.x=s.x*tt.x,W.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/tt.y),i.y=s.y*tt.y,W.mapSize.y=s.y)),W.map===null||N===!0||L===!0){const ht=this.type!==Hn?{minFilter:Ke,magFilter:Ke}:{};W.map!==null&&W.map.dispose(),W.map=new Sn(i.x,i.y,ht),W.map.texture.name=G.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();const it=W.getViewportCount();for(let ht=0;ht<it;ht++){const bt=W.getViewport(ht);o.set(s.x*bt.x,s.y*bt.y,s.x*bt.z,s.y*bt.w),D.viewport(o),W.updateMatrices(G,ht),n=W.getFrustum(),_(P,b,W.camera,G,this.type)}W.isPointLightShadow!==!0&&this.type===Hn&&x(W,b),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(M,y,R)};function x(T,P){const b=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Sn(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(P,null,b,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(P,null,b,f,v,null)}function S(T,P,b,M){let y=null;const R=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)y=R;else if(y=b.isPointLight===!0?c:a,r.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const D=y.uuid,N=P.uuid;let L=l[D];L===void 0&&(L={},l[D]=L);let k=L[N];k===void 0&&(k=y.clone(),L[N]=k,P.addEventListener("dispose",C)),y=k}if(y.visible=P.visible,y.wireframe=P.wireframe,M===Hn?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:u[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,b.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const D=r.properties.get(y);D.light=b}return y}function _(T,P,b,M,y){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Hn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);const N=t.update(T),L=T.material;if(Array.isArray(L)){const k=N.groups;for(let O=0,G=k.length;O<G;O++){const W=k[O],tt=L[W.materialIndex];if(tt&&tt.visible){const it=S(T,tt,M,y);T.onBeforeShadow(r,T,P,b,N,it,W),r.renderBufferDirect(b,null,N,it,T,W),T.onAfterShadow(r,T,P,b,N,it,W)}}}else if(L.visible){const k=S(T,L,M,y);T.onBeforeShadow(r,T,P,b,N,k,null),r.renderBufferDirect(b,null,N,k,T,null),T.onAfterShadow(r,T,P,b,N,k,null)}}const D=T.children;for(let N=0,L=D.length;N<L;N++)_(D[N],P,b,M,y)}function C(T){T.target.removeEventListener("dispose",C);for(const b in l){const M=l[b],y=T.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const Q0={[jo]:Ko,[Zo]:Qo,[Jo]:ta,[es]:$o,[Ko]:jo,[Qo]:Zo,[ta]:Jo,[$o]:es};function tv(r,t){function e(){let z=!1;const pt=new ie;let K=null;const Q=new ie(0,0,0,0);return{setMask:function(_t){K!==_t&&!z&&(r.colorMask(_t,_t,_t,_t),K=_t)},setLocked:function(_t){z=_t},setClear:function(_t,vt,Vt,_e,Fe){Fe===!0&&(_t*=_e,vt*=_e,Vt*=_e),pt.set(_t,vt,Vt,_e),Q.equals(pt)===!1&&(r.clearColor(_t,vt,Vt,_e),Q.copy(pt))},reset:function(){z=!1,K=null,Q.set(-1,0,0,0)}}}function n(){let z=!1,pt=!1,K=null,Q=null,_t=null;return{setReversed:function(vt){if(pt!==vt){const Vt=t.get("EXT_clip_control");pt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);const _e=_t;_t=null,this.setClear(_e)}pt=vt},getReversed:function(){return pt},setTest:function(vt){vt?ct(r.DEPTH_TEST):U(r.DEPTH_TEST)},setMask:function(vt){K!==vt&&!z&&(r.depthMask(vt),K=vt)},setFunc:function(vt){if(pt&&(vt=Q0[vt]),Q!==vt){switch(vt){case jo:r.depthFunc(r.NEVER);break;case Ko:r.depthFunc(r.ALWAYS);break;case Zo:r.depthFunc(r.LESS);break;case es:r.depthFunc(r.LEQUAL);break;case Jo:r.depthFunc(r.EQUAL);break;case $o:r.depthFunc(r.GEQUAL);break;case Qo:r.depthFunc(r.GREATER);break;case ta:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Q=vt}},setLocked:function(vt){z=vt},setClear:function(vt){_t!==vt&&(pt&&(vt=1-vt),r.clearDepth(vt),_t=vt)},reset:function(){z=!1,K=null,Q=null,_t=null,pt=!1}}}function i(){let z=!1,pt=null,K=null,Q=null,_t=null,vt=null,Vt=null,_e=null,Fe=null;return{setTest:function(oe){z||(oe?ct(r.STENCIL_TEST):U(r.STENCIL_TEST))},setMask:function(oe){pt!==oe&&!z&&(r.stencilMask(oe),pt=oe)},setFunc:function(oe,fn,Nn){(K!==oe||Q!==fn||_t!==Nn)&&(r.stencilFunc(oe,fn,Nn),K=oe,Q=fn,_t=Nn)},setOp:function(oe,fn,Nn){(vt!==oe||Vt!==fn||_e!==Nn)&&(r.stencilOp(oe,fn,Nn),vt=oe,Vt=fn,_e=Nn)},setLocked:function(oe){z=oe},setClear:function(oe){Fe!==oe&&(r.clearStencil(oe),Fe=oe)},reset:function(){z=!1,pt=null,K=null,Q=null,_t=null,vt=null,Vt=null,_e=null,Fe=null}}}const s=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,S=null,_=null,C=null,T=null,P=new yt(0,0,0),b=0,M=!1,y=null,R=null,D=null,N=null,L=null;const k=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,G=0;const W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=G>=1):W.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=G>=2);let tt=null,it={};const ht=r.getParameter(r.SCISSOR_BOX),bt=r.getParameter(r.VIEWPORT),Bt=new ie().fromArray(ht),Z=new ie().fromArray(bt);function st(z,pt,K,Q){const _t=new Uint8Array(4),vt=r.createTexture();r.bindTexture(z,vt),r.texParameteri(z,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(z,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Vt=0;Vt<K;Vt++)z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY?r.texImage3D(pt,0,r.RGBA,1,1,Q,0,r.RGBA,r.UNSIGNED_BYTE,_t):r.texImage2D(pt+Vt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,_t);return vt}const xt={};xt[r.TEXTURE_2D]=st(r.TEXTURE_2D,r.TEXTURE_2D,1),xt[r.TEXTURE_CUBE_MAP]=st(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[r.TEXTURE_2D_ARRAY]=st(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),xt[r.TEXTURE_3D]=st(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(r.DEPTH_TEST),o.setFunc(es),Kt(!1),Zt(vc),ct(r.CULL_FACE),F(Yn);function ct(z){h[z]!==!0&&(r.enable(z),h[z]=!0)}function U(z){h[z]!==!1&&(r.disable(z),h[z]=!1)}function j(z,pt){return u[z]!==pt?(r.bindFramebuffer(z,pt),u[z]=pt,z===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=pt),z===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=pt),!0):!1}function ut(z,pt){let K=f,Q=!1;if(z){K=d.get(pt),K===void 0&&(K=[],d.set(pt,K));const _t=z.textures;if(K.length!==_t.length||K[0]!==r.COLOR_ATTACHMENT0){for(let vt=0,Vt=_t.length;vt<Vt;vt++)K[vt]=r.COLOR_ATTACHMENT0+vt;K.length=_t.length,Q=!0}}else K[0]!==r.BACK&&(K[0]=r.BACK,Q=!0);Q&&r.drawBuffers(K)}function ft(z){return g!==z?(r.useProgram(z),g=z,!0):!1}const zt={[wi]:r.FUNC_ADD,[$h]:r.FUNC_SUBTRACT,[Qh]:r.FUNC_REVERSE_SUBTRACT};zt[tu]=r.MIN,zt[eu]=r.MAX;const pe={[nu]:r.ZERO,[iu]:r.ONE,[su]:r.SRC_COLOR,[Yo]:r.SRC_ALPHA,[hu]:r.SRC_ALPHA_SATURATE,[cu]:r.DST_COLOR,[ou]:r.DST_ALPHA,[ru]:r.ONE_MINUS_SRC_COLOR,[qo]:r.ONE_MINUS_SRC_ALPHA,[lu]:r.ONE_MINUS_DST_COLOR,[au]:r.ONE_MINUS_DST_ALPHA,[uu]:r.CONSTANT_COLOR,[du]:r.ONE_MINUS_CONSTANT_COLOR,[fu]:r.CONSTANT_ALPHA,[pu]:r.ONE_MINUS_CONSTANT_ALPHA};function F(z,pt,K,Q,_t,vt,Vt,_e,Fe,oe){if(z===Yn){v===!0&&(U(r.BLEND),v=!1);return}if(v===!1&&(ct(r.BLEND),v=!0),z!==Jh){if(z!==m||oe!==M){if((p!==wi||_!==wi)&&(r.blendEquation(r.FUNC_ADD),p=wi,_=wi),oe)switch(z){case Zi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Kn:r.blendFunc(r.ONE,r.ONE);break;case _c:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case xc:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Zi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Kn:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case _c:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case xc:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}x=null,S=null,C=null,T=null,P.set(0,0,0),b=0,m=z,M=oe}return}_t=_t||pt,vt=vt||K,Vt=Vt||Q,(pt!==p||_t!==_)&&(r.blendEquationSeparate(zt[pt],zt[_t]),p=pt,_=_t),(K!==x||Q!==S||vt!==C||Vt!==T)&&(r.blendFuncSeparate(pe[K],pe[Q],pe[vt],pe[Vt]),x=K,S=Q,C=vt,T=Vt),(_e.equals(P)===!1||Fe!==b)&&(r.blendColor(_e.r,_e.g,_e.b,Fe),P.copy(_e),b=Fe),m=z,M=!1}function rn(z,pt){z.side===Me?U(r.CULL_FACE):ct(r.CULL_FACE);let K=z.side===Ue;pt&&(K=!K),Kt(K),z.blending===Zi&&z.transparent===!1?F(Yn):F(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const Q=z.stencilWrite;a.setTest(Q),Q&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),fe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ct(r.SAMPLE_ALPHA_TO_COVERAGE):U(r.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(z){y!==z&&(z?r.frontFace(r.CW):r.frontFace(r.CCW),y=z)}function Zt(z){z!==jh?(ct(r.CULL_FACE),z!==R&&(z===vc?r.cullFace(r.BACK):z===Kh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):U(r.CULL_FACE),R=z}function Lt(z){z!==D&&(O&&r.lineWidth(z),D=z)}function fe(z,pt,K){z?(ct(r.POLYGON_OFFSET_FILL),(N!==pt||L!==K)&&(r.polygonOffset(pt,K),N=pt,L=K)):U(r.POLYGON_OFFSET_FILL)}function Ct(z){z?ct(r.SCISSOR_TEST):U(r.SCISSOR_TEST)}function I(z){z===void 0&&(z=r.TEXTURE0+k-1),tt!==z&&(r.activeTexture(z),tt=z)}function w(z,pt,K){K===void 0&&(tt===null?K=r.TEXTURE0+k-1:K=tt);let Q=it[K];Q===void 0&&(Q={type:void 0,texture:void 0},it[K]=Q),(Q.type!==z||Q.texture!==pt)&&(tt!==K&&(r.activeTexture(K),tt=K),r.bindTexture(z,pt||xt[z]),Q.type=z,Q.texture=pt)}function X(){const z=it[tt];z!==void 0&&z.type!==void 0&&(r.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function $(){try{r.compressedTexImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function et(){try{r.compressedTexImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{r.texSubImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{r.texSubImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function gt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function St(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Qt(){try{r.texStorage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{r.texStorage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function wt(){try{r.texImage2D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Nt(){try{r.texImage3D.apply(r,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ft(z){Bt.equals(z)===!1&&(r.scissor(z.x,z.y,z.z,z.w),Bt.copy(z))}function Et(z){Z.equals(z)===!1&&(r.viewport(z.x,z.y,z.z,z.w),Z.copy(z))}function Jt(z,pt){let K=l.get(pt);K===void 0&&(K=new WeakMap,l.set(pt,K));let Q=K.get(z);Q===void 0&&(Q=r.getUniformBlockIndex(pt,z.name),K.set(z,Q))}function Xt(z,pt){const Q=l.get(pt).get(z);c.get(pt)!==Q&&(r.uniformBlockBinding(pt,Q,z.__bindingPointIndex),c.set(pt,Q))}function he(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},tt=null,it={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,S=null,_=null,C=null,T=null,P=new yt(0,0,0),b=0,M=!1,y=null,R=null,D=null,N=null,L=null,Bt.set(0,0,r.canvas.width,r.canvas.height),Z.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ct,disable:U,bindFramebuffer:j,drawBuffers:ut,useProgram:ft,setBlending:F,setMaterial:rn,setFlipSided:Kt,setCullFace:Zt,setLineWidth:Lt,setPolygonOffset:fe,setScissorTest:Ct,activeTexture:I,bindTexture:w,unbindTexture:X,compressedTexImage2D:$,compressedTexImage3D:et,texImage2D:wt,texImage3D:Nt,updateUBOMapping:Jt,uniformBlockBinding:Xt,texStorage2D:Qt,texStorage3D:ot,texSubImage2D:J,texSubImage3D:At,compressedTexSubImage2D:gt,compressedTexSubImage3D:St,scissor:Ft,viewport:Et,reset:he}}function ev(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return f?new OffscreenCanvas(I,w):Hs("canvas")}function v(I,w,X){let $=1;const et=Ct(I);if((et.width>X||et.height>X)&&($=X/Math.max(et.width,et.height)),$<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const J=Math.floor($*et.width),At=Math.floor($*et.height);u===void 0&&(u=g(J,At));const gt=w?g(J,At):u;return gt.width=J,gt.height=At,gt.getContext("2d").drawImage(I,0,0,J,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+J+"x"+At+")."),gt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){r.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(I,w,X,$,et=!1){if(I!==null){if(r[I]!==void 0)return r[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J=w;if(w===r.RED&&(X===r.FLOAT&&(J=r.R32F),X===r.HALF_FLOAT&&(J=r.R16F),X===r.UNSIGNED_BYTE&&(J=r.R8)),w===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&(J=r.R8UI),X===r.UNSIGNED_SHORT&&(J=r.R16UI),X===r.UNSIGNED_INT&&(J=r.R32UI),X===r.BYTE&&(J=r.R8I),X===r.SHORT&&(J=r.R16I),X===r.INT&&(J=r.R32I)),w===r.RG&&(X===r.FLOAT&&(J=r.RG32F),X===r.HALF_FLOAT&&(J=r.RG16F),X===r.UNSIGNED_BYTE&&(J=r.RG8)),w===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&(J=r.RG8UI),X===r.UNSIGNED_SHORT&&(J=r.RG16UI),X===r.UNSIGNED_INT&&(J=r.RG32UI),X===r.BYTE&&(J=r.RG8I),X===r.SHORT&&(J=r.RG16I),X===r.INT&&(J=r.RG32I)),w===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&(J=r.RGB8UI),X===r.UNSIGNED_SHORT&&(J=r.RGB16UI),X===r.UNSIGNED_INT&&(J=r.RGB32UI),X===r.BYTE&&(J=r.RGB8I),X===r.SHORT&&(J=r.RGB16I),X===r.INT&&(J=r.RGB32I)),w===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),X===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),X===r.UNSIGNED_INT&&(J=r.RGBA32UI),X===r.BYTE&&(J=r.RGBA8I),X===r.SHORT&&(J=r.RGBA16I),X===r.INT&&(J=r.RGBA32I)),w===r.RGB&&X===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),w===r.RGBA){const At=et?Hr:$t.getTransfer($);X===r.FLOAT&&(J=r.RGBA32F),X===r.HALF_FLOAT&&(J=r.RGBA16F),X===r.UNSIGNED_BYTE&&(J=At===le?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(I,w){let X;return I?w===null||w===bi||w===ss?X=r.DEPTH24_STENCIL8:w===Je?X=r.DEPTH32F_STENCIL8:w===Bs&&(X=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===bi||w===ss?X=r.DEPTH_COMPONENT24:w===Je?X=r.DEPTH_COMPONENT32F:w===Bs&&(X=r.DEPTH_COMPONENT16),X}function C(I,w){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ke&&I.minFilter!==Le?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function T(I){const w=I.target;w.removeEventListener("dispose",T),b(w),w.isVideoTexture&&h.delete(w)}function P(I){const w=I.target;w.removeEventListener("dispose",P),y(w)}function b(I){const w=n.get(I);if(w.__webglInit===void 0)return;const X=I.source,$=d.get(X);if($){const et=$[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&M(I),Object.keys($).length===0&&d.delete(X)}n.remove(I)}function M(I){const w=n.get(I);r.deleteTexture(w.__webglTexture);const X=I.source,$=d.get(X);delete $[w.__cacheKey],o.memory.textures--}function y(I){const w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let et=0;et<w.__webglFramebuffer[$].length;et++)r.deleteFramebuffer(w.__webglFramebuffer[$][et]);else r.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)r.deleteFramebuffer(w.__webglFramebuffer[$]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const X=I.textures;for(let $=0,et=X.length;$<et;$++){const J=n.get(X[$]);J.__webglTexture&&(r.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(X[$])}n.remove(I)}let R=0;function D(){R=0}function N(){const I=R;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),R+=1,I}function L(I){const w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function k(I,w){const X=n.get(I);if(I.isVideoTexture&&Lt(I),I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){const $=I.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(X,I,w);return}}e.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+w)}function O(I,w){const X=n.get(I);if(I.version>0&&X.__version!==I.version){Z(X,I,w);return}e.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+w)}function G(I,w){const X=n.get(I);if(I.version>0&&X.__version!==I.version){Z(X,I,w);return}e.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+w)}function W(I,w){const X=n.get(I);if(I.version>0&&X.__version!==I.version){st(X,I,w);return}e.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+w)}const tt={[Te]:r.REPEAT,[hn]:r.CLAMP_TO_EDGE,[zr]:r.MIRRORED_REPEAT},it={[Ke]:r.NEAREST,[$l]:r.NEAREST_MIPMAP_NEAREST,[Ps]:r.NEAREST_MIPMAP_LINEAR,[Le]:r.LINEAR,[Ir]:r.LINEAR_MIPMAP_NEAREST,[bn]:r.LINEAR_MIPMAP_LINEAR},ht={[Cu]:r.NEVER,[Uu]:r.ALWAYS,[Pu]:r.LESS,[hh]:r.LEQUAL,[Lu]:r.EQUAL,[Nu]:r.GEQUAL,[Iu]:r.GREATER,[Du]:r.NOTEQUAL};function bt(I,w){if(w.type===Je&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Le||w.magFilter===Ir||w.magFilter===Ps||w.magFilter===bn||w.minFilter===Le||w.minFilter===Ir||w.minFilter===Ps||w.minFilter===bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,tt[w.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,tt[w.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,tt[w.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,it[w.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,it[w.minFilter]),w.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,ht[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ke||w.minFilter!==Ps&&w.minFilter!==bn||w.type===Je&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");r.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Bt(I,w){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",T));const $=w.source;let et=d.get($);et===void 0&&(et={},d.set($,et));const J=L(w);if(J!==I.__cacheKey){et[J]===void 0&&(et[J]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,X=!0),et[J].usedTimes++;const At=et[I.__cacheKey];At!==void 0&&(et[I.__cacheKey].usedTimes--,At.usedTimes===0&&M(w)),I.__cacheKey=J,I.__webglTexture=et[J].texture}return X}function Z(I,w,X){let $=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=r.TEXTURE_3D);const et=Bt(I,w),J=w.source;e.bindTexture($,I.__webglTexture,r.TEXTURE0+X);const At=n.get(J);if(J.version!==At.__version||et===!0){e.activeTexture(r.TEXTURE0+X);const gt=$t.getPrimaries($t.workingColorSpace),St=w.colorSpace===si?null:$t.getPrimaries(w.colorSpace),Qt=w.colorSpace===si||gt===St?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let ot=v(w.image,!1,i.maxTextureSize);ot=fe(w,ot);const wt=s.convert(w.format,w.colorSpace),Nt=s.convert(w.type);let Ft=S(w.internalFormat,wt,Nt,w.colorSpace,w.isVideoTexture);bt($,w);let Et;const Jt=w.mipmaps,Xt=w.isVideoTexture!==!0,he=At.__version===void 0||et===!0,z=J.dataReady,pt=C(w,ot);if(w.isDepthTexture)Ft=_(w.format===rs,w.type),he&&(Xt?e.texStorage2D(r.TEXTURE_2D,1,Ft,ot.width,ot.height):e.texImage2D(r.TEXTURE_2D,0,Ft,ot.width,ot.height,0,wt,Nt,null));else if(w.isDataTexture)if(Jt.length>0){Xt&&he&&e.texStorage2D(r.TEXTURE_2D,pt,Ft,Jt[0].width,Jt[0].height);for(let K=0,Q=Jt.length;K<Q;K++)Et=Jt[K],Xt?z&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,Et.width,Et.height,wt,Nt,Et.data):e.texImage2D(r.TEXTURE_2D,K,Ft,Et.width,Et.height,0,wt,Nt,Et.data);w.generateMipmaps=!1}else Xt?(he&&e.texStorage2D(r.TEXTURE_2D,pt,Ft,ot.width,ot.height),z&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ot.width,ot.height,wt,Nt,ot.data)):e.texImage2D(r.TEXTURE_2D,0,Ft,ot.width,ot.height,0,wt,Nt,ot.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Xt&&he&&e.texStorage3D(r.TEXTURE_2D_ARRAY,pt,Ft,Jt[0].width,Jt[0].height,ot.depth);for(let K=0,Q=Jt.length;K<Q;K++)if(Et=Jt[K],w.format!==un)if(wt!==null)if(Xt){if(z)if(w.layerUpdates.size>0){const _t=fl(Et.width,Et.height,w.format,w.type);for(const vt of w.layerUpdates){const Vt=Et.data.subarray(vt*_t/Et.data.BYTES_PER_ELEMENT,(vt+1)*_t/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,vt,Et.width,Et.height,1,wt,Vt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,0,Et.width,Et.height,ot.depth,wt,Et.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,K,Ft,Et.width,Et.height,ot.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?z&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,0,Et.width,Et.height,ot.depth,wt,Nt,Et.data):e.texImage3D(r.TEXTURE_2D_ARRAY,K,Ft,Et.width,Et.height,ot.depth,0,wt,Nt,Et.data)}else{Xt&&he&&e.texStorage2D(r.TEXTURE_2D,pt,Ft,Jt[0].width,Jt[0].height);for(let K=0,Q=Jt.length;K<Q;K++)Et=Jt[K],w.format!==un?wt!==null?Xt?z&&e.compressedTexSubImage2D(r.TEXTURE_2D,K,0,0,Et.width,Et.height,wt,Et.data):e.compressedTexImage2D(r.TEXTURE_2D,K,Ft,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?z&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,Et.width,Et.height,wt,Nt,Et.data):e.texImage2D(r.TEXTURE_2D,K,Ft,Et.width,Et.height,0,wt,Nt,Et.data)}else if(w.isDataArrayTexture)if(Xt){if(he&&e.texStorage3D(r.TEXTURE_2D_ARRAY,pt,Ft,ot.width,ot.height,ot.depth),z)if(w.layerUpdates.size>0){const K=fl(ot.width,ot.height,w.format,w.type);for(const Q of w.layerUpdates){const _t=ot.data.subarray(Q*K/ot.data.BYTES_PER_ELEMENT,(Q+1)*K/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Q,ot.width,ot.height,1,wt,Nt,_t)}w.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,wt,Nt,ot.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ft,ot.width,ot.height,ot.depth,0,wt,Nt,ot.data);else if(w.isData3DTexture)Xt?(he&&e.texStorage3D(r.TEXTURE_3D,pt,Ft,ot.width,ot.height,ot.depth),z&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,wt,Nt,ot.data)):e.texImage3D(r.TEXTURE_3D,0,Ft,ot.width,ot.height,ot.depth,0,wt,Nt,ot.data);else if(w.isFramebufferTexture){if(he)if(Xt)e.texStorage2D(r.TEXTURE_2D,pt,Ft,ot.width,ot.height);else{let K=ot.width,Q=ot.height;for(let _t=0;_t<pt;_t++)e.texImage2D(r.TEXTURE_2D,_t,Ft,K,Q,0,wt,Nt,null),K>>=1,Q>>=1}}else if(Jt.length>0){if(Xt&&he){const K=Ct(Jt[0]);e.texStorage2D(r.TEXTURE_2D,pt,Ft,K.width,K.height)}for(let K=0,Q=Jt.length;K<Q;K++)Et=Jt[K],Xt?z&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,wt,Nt,Et):e.texImage2D(r.TEXTURE_2D,K,Ft,wt,Nt,Et);w.generateMipmaps=!1}else if(Xt){if(he){const K=Ct(ot);e.texStorage2D(r.TEXTURE_2D,pt,Ft,K.width,K.height)}z&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,wt,Nt,ot)}else e.texImage2D(r.TEXTURE_2D,0,Ft,wt,Nt,ot);m(w)&&p($),At.__version=J.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function st(I,w,X){if(w.image.length!==6)return;const $=Bt(I,w),et=w.source;e.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+X);const J=n.get(et);if(et.version!==J.__version||$===!0){e.activeTexture(r.TEXTURE0+X);const At=$t.getPrimaries($t.workingColorSpace),gt=w.colorSpace===si?null:$t.getPrimaries(w.colorSpace),St=w.colorSpace===si||At===gt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const Qt=w.isCompressedTexture||w.image[0].isCompressedTexture,ot=w.image[0]&&w.image[0].isDataTexture,wt=[];for(let Q=0;Q<6;Q++)!Qt&&!ot?wt[Q]=v(w.image[Q],!0,i.maxCubemapSize):wt[Q]=ot?w.image[Q].image:w.image[Q],wt[Q]=fe(w,wt[Q]);const Nt=wt[0],Ft=s.convert(w.format,w.colorSpace),Et=s.convert(w.type),Jt=S(w.internalFormat,Ft,Et,w.colorSpace),Xt=w.isVideoTexture!==!0,he=J.__version===void 0||$===!0,z=et.dataReady;let pt=C(w,Nt);bt(r.TEXTURE_CUBE_MAP,w);let K;if(Qt){Xt&&he&&e.texStorage2D(r.TEXTURE_CUBE_MAP,pt,Jt,Nt.width,Nt.height);for(let Q=0;Q<6;Q++){K=wt[Q].mipmaps;for(let _t=0;_t<K.length;_t++){const vt=K[_t];w.format!==un?Ft!==null?Xt?z&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,0,0,vt.width,vt.height,Ft,vt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,Jt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,0,0,vt.width,vt.height,Ft,Et,vt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,Jt,vt.width,vt.height,0,Ft,Et,vt.data)}}}else{if(K=w.mipmaps,Xt&&he){K.length>0&&pt++;const Q=Ct(wt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,pt,Jt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ot){Xt?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,wt[Q].width,wt[Q].height,Ft,Et,wt[Q].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Jt,wt[Q].width,wt[Q].height,0,Ft,Et,wt[Q].data);for(let _t=0;_t<K.length;_t++){const Vt=K[_t].image[Q].image;Xt?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,0,0,Vt.width,Vt.height,Ft,Et,Vt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,Jt,Vt.width,Vt.height,0,Ft,Et,Vt.data)}}else{Xt?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ft,Et,wt[Q]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Jt,Ft,Et,wt[Q]);for(let _t=0;_t<K.length;_t++){const vt=K[_t];Xt?z&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,0,0,Ft,Et,vt.image[Q]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,Jt,Ft,Et,vt.image[Q])}}}m(w)&&p(r.TEXTURE_CUBE_MAP),J.__version=et.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function xt(I,w,X,$,et,J){const At=s.convert(X.format,X.colorSpace),gt=s.convert(X.type),St=S(X.internalFormat,At,gt,X.colorSpace),Qt=n.get(w),ot=n.get(X);if(ot.__renderTarget=w,!Qt.__hasExternalTextures){const wt=Math.max(1,w.width>>J),Nt=Math.max(1,w.height>>J);et===r.TEXTURE_3D||et===r.TEXTURE_2D_ARRAY?e.texImage3D(et,J,St,wt,Nt,w.depth,0,At,gt,null):e.texImage2D(et,J,St,wt,Nt,0,At,gt,null)}e.bindFramebuffer(r.FRAMEBUFFER,I),Zt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,et,ot.__webglTexture,0,Kt(w)):(et===r.TEXTURE_2D||et>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,et,ot.__webglTexture,J),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ct(I,w,X){if(r.bindRenderbuffer(r.RENDERBUFFER,I),w.depthBuffer){const $=w.depthTexture,et=$&&$.isDepthTexture?$.type:null,J=_(w.stencilBuffer,et),At=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,gt=Kt(w);Zt(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,gt,J,w.width,w.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,gt,J,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,J,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,At,r.RENDERBUFFER,I)}else{const $=w.textures;for(let et=0;et<$.length;et++){const J=$[et],At=s.convert(J.format,J.colorSpace),gt=s.convert(J.type),St=S(J.internalFormat,At,gt,J.colorSpace),Qt=Kt(w);X&&Zt(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Qt,St,w.width,w.height):Zt(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Qt,St,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,St,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function U(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),k(w.depthTexture,0);const et=$.__webglTexture,J=Kt(w);if(w.depthTexture.format===Ji)Zt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,et,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,et,0);else if(w.depthTexture.format===rs)Zt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,et,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function j(I){const w=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){const $=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){const et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",et)};$.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=$}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");U(w.__webglFramebuffer,I)}else if(X){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=r.createRenderbuffer(),ct(w.__webglDepthbuffer[$],I,!1);else{const et=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,J),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,J)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),ct(w.__webglDepthbuffer,I,!1);else{const $=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,et=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,et),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,et)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function ut(I,w,X){const $=n.get(I);w!==void 0&&xt($.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&j(I)}function ft(I){const w=I.texture,X=n.get(I),$=n.get(w);I.addEventListener("dispose",P);const et=I.textures,J=I.isWebGLCubeRenderTarget===!0,At=et.length>1;if(At||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=w.version,o.memory.textures++),J){X.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[gt]=[];for(let St=0;St<w.mipmaps.length;St++)X.__webglFramebuffer[gt][St]=r.createFramebuffer()}else X.__webglFramebuffer[gt]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let gt=0;gt<w.mipmaps.length;gt++)X.__webglFramebuffer[gt]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(At)for(let gt=0,St=et.length;gt<St;gt++){const Qt=n.get(et[gt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=r.createTexture(),o.memory.textures++)}if(I.samples>0&&Zt(I)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let gt=0;gt<et.length;gt++){const St=et[gt];X.__webglColorRenderbuffer[gt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[gt]);const Qt=s.convert(St.format,St.colorSpace),ot=s.convert(St.type),wt=S(St.internalFormat,Qt,ot,St.colorSpace,I.isXRRenderTarget===!0),Nt=Kt(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,Nt,wt,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.RENDERBUFFER,X.__webglColorRenderbuffer[gt])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),ct(X.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(J){e.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),bt(r.TEXTURE_CUBE_MAP,w);for(let gt=0;gt<6;gt++)if(w.mipmaps&&w.mipmaps.length>0)for(let St=0;St<w.mipmaps.length;St++)xt(X.__webglFramebuffer[gt][St],I,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,St);else xt(X.__webglFramebuffer[gt],I,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(w)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let gt=0,St=et.length;gt<St;gt++){const Qt=et[gt],ot=n.get(Qt);e.bindTexture(r.TEXTURE_2D,ot.__webglTexture),bt(r.TEXTURE_2D,Qt),xt(X.__webglFramebuffer,I,Qt,r.COLOR_ATTACHMENT0+gt,r.TEXTURE_2D,0),m(Qt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let gt=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(gt=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(gt,$.__webglTexture),bt(gt,w),w.mipmaps&&w.mipmaps.length>0)for(let St=0;St<w.mipmaps.length;St++)xt(X.__webglFramebuffer[St],I,w,r.COLOR_ATTACHMENT0,gt,St);else xt(X.__webglFramebuffer,I,w,r.COLOR_ATTACHMENT0,gt,0);m(w)&&p(gt),e.unbindTexture()}I.depthBuffer&&j(I)}function zt(I){const w=I.textures;for(let X=0,$=w.length;X<$;X++){const et=w[X];if(m(et)){const J=x(I),At=n.get(et).__webglTexture;e.bindTexture(J,At),p(J),e.unbindTexture()}}}const pe=[],F=[];function rn(I){if(I.samples>0){if(Zt(I)===!1){const w=I.textures,X=I.width,$=I.height;let et=r.COLOR_BUFFER_BIT;const J=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,At=n.get(I),gt=w.length>1;if(gt)for(let St=0;St<w.length;St++)e.bindFramebuffer(r.FRAMEBUFFER,At.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,At.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let St=0;St<w.length;St++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=r.STENCIL_BUFFER_BIT)),gt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,At.__webglColorRenderbuffer[St]);const Qt=n.get(w[St]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Qt,0)}r.blitFramebuffer(0,0,X,$,0,0,X,$,et,r.NEAREST),c===!0&&(pe.length=0,F.length=0,pe.push(r.COLOR_ATTACHMENT0+St),I.depthBuffer&&I.resolveDepthBuffer===!1&&(pe.push(J),F.push(J),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,F)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,pe))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),gt)for(let St=0;St<w.length;St++){e.bindFramebuffer(r.FRAMEBUFFER,At.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.RENDERBUFFER,At.__webglColorRenderbuffer[St]);const Qt=n.get(w[St]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,At.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.TEXTURE_2D,Qt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const w=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function Kt(I){return Math.min(i.maxSamples,I.samples)}function Zt(I){const w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Lt(I){const w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function fe(I,w){const X=I.colorSpace,$=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==Ge&&X!==si&&($t.getTransfer(X)===le?($!==un||et!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),w}function Ct(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=k,this.setTexture2DArray=O,this.setTexture3D=G,this.setTextureCube=W,this.rebindTextures=ut,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Zt}function nv(r,t){function e(n,i=si){let s;const o=$t.getTransfer(i);if(n===Zn)return r.UNSIGNED_BYTE;if(n===za)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ha)return r.UNSIGNED_SHORT_5_5_5_1;if(n===eh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Ql)return r.BYTE;if(n===th)return r.SHORT;if(n===Bs)return r.UNSIGNED_SHORT;if(n===ka)return r.INT;if(n===bi)return r.UNSIGNED_INT;if(n===Je)return r.FLOAT;if(n===nn)return r.HALF_FLOAT;if(n===nh)return r.ALPHA;if(n===ih)return r.RGB;if(n===un)return r.RGBA;if(n===sh)return r.LUMINANCE;if(n===rh)return r.LUMINANCE_ALPHA;if(n===Ji)return r.DEPTH_COMPONENT;if(n===rs)return r.DEPTH_STENCIL;if(n===Va)return r.RED;if(n===Ga)return r.RED_INTEGER;if(n===oh)return r.RG;if(n===Wa)return r.RG_INTEGER;if(n===Xa)return r.RGBA_INTEGER;if(n===Dr||n===Nr||n===Ur||n===Fr)if(o===le)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Dr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Dr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ia||n===sa||n===ra||n===oa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ia)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ra)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===aa||n===ca||n===la)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===aa||n===ca)return o===le?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===la)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===va||n===_a||n===xa||n===ya||n===Ma||n===Sa||n===wa)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ha)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ua)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===da)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fa)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pa)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ma)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ga)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===va)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_a)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xa)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ya)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ma)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sa)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wa)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Or||n===Ea||n===Ta)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Or)return o===le?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ea)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ta)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ah||n===ba||n===Aa||n===Ra)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Or)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ba)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Aa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ra)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const iv={type:"move"};class Fo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(iv)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rv=`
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

}`;class ov{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new be,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ie({vertexShader:sv,fragmentShader:rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new B(new He(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class av extends fs{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const v=new ov,m=e.getContextAttributes();let p=null,x=null;const S=[],_=[],C=new at;let T=null;const P=new je;P.viewport=new ie;const b=new je;b.viewport=new ie;const M=[P,b],y=new vf;let R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let st=S[Z];return st===void 0&&(st=new Fo,S[Z]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Z){let st=S[Z];return st===void 0&&(st=new Fo,S[Z]=st),st.getGripSpace()},this.getHand=function(Z){let st=S[Z];return st===void 0&&(st=new Fo,S[Z]=st),st.getHandSpace()};function N(Z){const st=_.indexOf(Z.inputSource);if(st===-1)return;const xt=S[st];xt!==void 0&&(xt.update(Z.inputSource,Z.frame,l||o),xt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function L(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",k);for(let Z=0;Z<S.length;Z++){const st=_[Z];st!==null&&(_[Z]=null,S[Z].disconnect(st))}R=null,D=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,x=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",L),i.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let xt=null,ct=null,U=null;m.depth&&(U=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=m.stencil?rs:Ji,ct=m.stencil?ss:bi);const j={colorFormat:e.RGBA8,depthFormat:U,scaleFactor:s};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(j),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Sn(d.textureWidth,d.textureHeight,{format:un,type:Zn,depthTexture:new Sh(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const xt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,xt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Sn(f.framebufferWidth,f.framebufferHeight,{format:un,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Bt.setContext(i),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function k(Z){for(let st=0;st<Z.removed.length;st++){const xt=Z.removed[st],ct=_.indexOf(xt);ct>=0&&(_[ct]=null,S[ct].disconnect(xt))}for(let st=0;st<Z.added.length;st++){const xt=Z.added[st];let ct=_.indexOf(xt);if(ct===-1){for(let j=0;j<S.length;j++)if(j>=_.length){_.push(xt),ct=j;break}else if(_[j]===null){_[j]=xt,ct=j;break}if(ct===-1)break}const U=S[ct];U&&U.connect(xt)}}const O=new A,G=new A;function W(Z,st,xt){O.setFromMatrixPosition(st.matrixWorld),G.setFromMatrixPosition(xt.matrixWorld);const ct=O.distanceTo(G),U=st.projectionMatrix.elements,j=xt.projectionMatrix.elements,ut=U[14]/(U[10]-1),ft=U[14]/(U[10]+1),zt=(U[9]+1)/U[5],pe=(U[9]-1)/U[5],F=(U[8]-1)/U[0],rn=(j[8]+1)/j[0],Kt=ut*F,Zt=ut*rn,Lt=ct/(-F+rn),fe=Lt*-F;if(st.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(fe),Z.translateZ(Lt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),U[10]===-1)Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Ct=ut+Lt,I=ft+Lt,w=Kt-fe,X=Zt+(ct-fe),$=zt*ft/I*Ct,et=pe*ft/I*Ct;Z.projectionMatrix.makePerspective(w,X,$,et,Ct,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function tt(Z,st){st===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(st.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let st=Z.near,xt=Z.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(xt=v.depthFar)),y.near=b.near=P.near=st,y.far=b.far=P.far=xt,(R!==y.near||D!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,D=y.far),P.layers.mask=Z.layers.mask|2,b.layers.mask=Z.layers.mask|4,y.layers.mask=P.layers.mask|b.layers.mask;const ct=Z.parent,U=y.cameras;tt(y,ct);for(let j=0;j<U.length;j++)tt(U[j],ct);U.length===2?W(y,P,b):y.projectionMatrix.copy(P.projectionMatrix),it(Z,y,ct)};function it(Z,st,xt){xt===null?Z.matrix.copy(st.matrixWorld):(Z.matrix.copy(xt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(st.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=os*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let ht=null;function bt(Z,st){if(h=st.getViewerPose(l||o),g=st,h!==null){const xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let ct=!1;xt.length!==y.cameras.length&&(y.cameras.length=0,ct=!0);for(let j=0;j<xt.length;j++){const ut=xt[j];let ft=null;if(f!==null)ft=f.getViewport(ut);else{const pe=u.getViewSubImage(d,ut);ft=pe.viewport,j===0&&(t.setRenderTargetTextures(x,pe.colorTexture,d.ignoreDepthValues?void 0:pe.depthStencilTexture),t.setRenderTarget(x))}let zt=M[j];zt===void 0&&(zt=new je,zt.layers.enable(j),zt.viewport=new ie,M[j]=zt),zt.matrix.fromArray(ut.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(ut.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(ft.x,ft.y,ft.width,ft.height),j===0&&(y.matrix.copy(zt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ct===!0&&y.cameras.push(zt)}const U=i.enabledFeatures;if(U&&U.includes("depth-sensing")){const j=u.getDepthInformation(xt[0]);j&&j.isValid&&j.texture&&v.init(t,j,i.renderState)}}for(let xt=0;xt<S.length;xt++){const ct=_[xt],U=S[xt];ct!==null&&U!==void 0&&U.update(ct,st,l||o)}ht&&ht(Z,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const Bt=new Lh;Bt.setAnimationLoop(bt),this.setAnimationLoop=function(Z){ht=Z},this.dispose=function(){}}}const _i=new Cn,cv=new Ut;function lv(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,vh(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,S,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ue&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ue&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),S=x.envMap,_=x.envMapRotation;S&&(m.envMap.value=S,_i.copy(_),_i.x*=-1,_i.y*=-1,_i.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),m.envMapRotation.value.setFromMatrix4(cv.makeRotationFromEuler(_i)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ue&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function hv(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,S){const _=S.program;n.uniformBlockBinding(x,_)}function l(x,S){let _=i[x.id];_===void 0&&(g(x),_=h(x),i[x.id]=_,x.addEventListener("dispose",m));const C=S.program;n.updateUBOMapping(x,C);const T=t.render.frame;s[x.id]!==T&&(d(x),s[x.id]=T)}function h(x){const S=u();x.__bindingPointIndex=S;const _=r.createBuffer(),C=x.__size,T=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,C,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,_),_}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const S=i[x.id],_=x.uniforms,C=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let T=0,P=_.length;T<P;T++){const b=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,y=b.length;M<y;M++){const R=b[M];if(f(R,T,M,C)===!0){const D=R.__offset,N=Array.isArray(R.value)?R.value:[R.value];let L=0;for(let k=0;k<N.length;k++){const O=N[k],G=v(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,r.bufferSubData(r.UNIFORM_BUFFER,D+L,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,L),L+=G.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,D,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(x,S,_,C){const T=x.value,P=S+"_"+_;if(C[P]===void 0)return typeof T=="number"||typeof T=="boolean"?C[P]=T:C[P]=T.clone(),!0;{const b=C[P];if(typeof T=="number"||typeof T=="boolean"){if(b!==T)return C[P]=T,!0}else if(b.equals(T)===!1)return b.copy(T),!0}return!1}function g(x){const S=x.uniforms;let _=0;const C=16;for(let P=0,b=S.length;P<b;P++){const M=Array.isArray(S[P])?S[P]:[S[P]];for(let y=0,R=M.length;y<R;y++){const D=M[y],N=Array.isArray(D.value)?D.value:[D.value];for(let L=0,k=N.length;L<k;L++){const O=N[L],G=v(O),W=_%C,tt=W%G.boundary,it=W+tt;_+=tt,it!==0&&C-it<G.storage&&(_+=C-it),D.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=G.storage}}}const T=_%C;return T>0&&(_+=C-T),x.__size=_,x.__cache={},this}function v(x){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),S}function m(x){const S=x.target;S.removeEventListener("dispose",m);const _=o.indexOf(S.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function p(){for(const x in i)r.deleteBuffer(i[x]);o=[],i={},s={}}return{bind:c,update:l,dispose:p}}class uv{constructor(t={}){const{canvas:e=$u(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const x=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ge,this.toneMapping=oi,this.toneMappingExposure=1;const _=this;let C=!1,T=0,P=0,b=null,M=-1,y=null;const R=new ie,D=new ie;let N=null;const L=new yt(0);let k=0,O=e.width,G=e.height,W=1,tt=null,it=null;const ht=new ie(0,0,O,G),bt=new ie(0,0,O,G);let Bt=!1;const Z=new Ja;let st=!1,xt=!1;this.transmissionResolutionScale=1;const ct=new Ut,U=new Ut,j=new A,ut=new ie,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let zt=!1;function pe(){return b===null?W:1}let F=n;function rn(E,H){return e.getContext(E,H)}try{const E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ba}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",vt,!1),F===null){const H="webgl2";if(F=rn(H,E),F===null)throw rn(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Kt,Zt,Lt,fe,Ct,I,w,X,$,et,J,At,gt,St,Qt,ot,wt,Nt,Ft,Et,Jt,Xt,he,z;function pt(){Kt=new yg(F),Kt.init(),Xt=new nv(F,Kt),Zt=new pg(F,Kt,t,Xt),Lt=new tv(F,Kt),Zt.reverseDepthBuffer&&d&&Lt.buffers.depth.setReversed(!0),fe=new wg(F),Ct=new H0,I=new ev(F,Kt,Lt,Ct,Zt,Xt,fe),w=new gg(_),X=new xg(_),$=new Pf(F),he=new dg(F,$),et=new Mg(F,$,fe,he),J=new Tg(F,et,$,fe),Ft=new Eg(F,Zt,I),ot=new mg(Ct),At=new z0(_,w,X,Kt,Zt,he,ot),gt=new lv(_,Ct),St=new G0,Qt=new K0(Kt),Nt=new ug(_,w,X,Lt,J,f,c),wt=new $0(_,J,Zt),z=new hv(F,fe,Zt,Lt),Et=new fg(F,Kt,fe),Jt=new Sg(F,Kt,fe),fe.programs=At.programs,_.capabilities=Zt,_.extensions=Kt,_.properties=Ct,_.renderLists=St,_.shadowMap=wt,_.state=Lt,_.info=fe}pt();const K=new av(_,F);this.xr=K,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const E=Kt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Kt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(O,G,!1))},this.getSize=function(E){return E.set(O,G)},this.setSize=function(E,H,Y=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=E,G=H,e.width=Math.floor(E*W),e.height=Math.floor(H*W),Y===!0&&(e.style.width=E+"px",e.style.height=H+"px"),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(O*W,G*W).floor()},this.setDrawingBufferSize=function(E,H,Y){O=E,G=H,W=Y,e.width=Math.floor(E*Y),e.height=Math.floor(H*Y),this.setViewport(0,0,E,H)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(ht)},this.setViewport=function(E,H,Y,q){E.isVector4?ht.set(E.x,E.y,E.z,E.w):ht.set(E,H,Y,q),Lt.viewport(R.copy(ht).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(bt)},this.setScissor=function(E,H,Y,q){E.isVector4?bt.set(E.x,E.y,E.z,E.w):bt.set(E,H,Y,q),Lt.scissor(D.copy(bt).multiplyScalar(W).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(E){Lt.setScissorTest(Bt=E)},this.setOpaqueSort=function(E){tt=E},this.setTransparentSort=function(E){it=E},this.getClearColor=function(E){return E.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(E=!0,H=!0,Y=!0){let q=0;if(E){let V=!1;if(b!==null){const nt=b.texture.format;V=nt===Xa||nt===Wa||nt===Ga}if(V){const nt=b.texture.type,mt=nt===Zn||nt===bi||nt===Bs||nt===ss||nt===za||nt===Ha,Mt=Nt.getClearColor(),Tt=Nt.getClearAlpha(),Ot=Mt.r,kt=Mt.g,It=Mt.b;mt?(g[0]=Ot,g[1]=kt,g[2]=It,g[3]=Tt,F.clearBufferuiv(F.COLOR,0,g)):(v[0]=Ot,v[1]=kt,v[2]=It,v[3]=Tt,F.clearBufferiv(F.COLOR,0,v))}else q|=F.COLOR_BUFFER_BIT}H&&(q|=F.DEPTH_BUFFER_BIT),Y&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Nt.dispose(),St.dispose(),Qt.dispose(),Ct.dispose(),w.dispose(),X.dispose(),J.dispose(),he.dispose(),z.dispose(),At.dispose(),K.dispose(),K.removeEventListener("sessionstart",hc),K.removeEventListener("sessionend",uc),ui.stop()};function Q(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const E=fe.autoReset,H=wt.enabled,Y=wt.autoUpdate,q=wt.needsUpdate,V=wt.type;pt(),fe.autoReset=E,wt.enabled=H,wt.autoUpdate=Y,wt.needsUpdate=q,wt.type=V}function vt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Vt(E){const H=E.target;H.removeEventListener("dispose",Vt),_e(H)}function _e(E){Fe(E),Ct.remove(E)}function Fe(E){const H=Ct.get(E).programs;H!==void 0&&(H.forEach(function(Y){At.releaseProgram(Y)}),E.isShaderMaterial&&At.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,Y,q,V,nt){H===null&&(H=ft);const mt=V.isMesh&&V.matrixWorld.determinant()<0,Mt=Vh(E,H,Y,q,V);Lt.setMaterial(q,mt);let Tt=Y.index,Ot=1;if(q.wireframe===!0){if(Tt=et.getWireframeAttribute(Y),Tt===void 0)return;Ot=2}const kt=Y.drawRange,It=Y.attributes.position;let te=kt.start*Ot,se=(kt.start+kt.count)*Ot;nt!==null&&(te=Math.max(te,nt.start*Ot),se=Math.min(se,(nt.start+nt.count)*Ot)),Tt!==null?(te=Math.max(te,0),se=Math.min(se,Tt.count)):It!=null&&(te=Math.max(te,0),se=Math.min(se,It.count));const Se=se-te;if(Se<0||Se===1/0)return;he.setup(V,q,Mt,Y,Tt);let xe,ne=Et;if(Tt!==null&&(xe=$.get(Tt),ne=Jt,ne.setIndex(xe)),V.isMesh)q.wireframe===!0?(Lt.setLineWidth(q.wireframeLinewidth*pe()),ne.setMode(F.LINES)):ne.setMode(F.TRIANGLES);else if(V.isLine){let Dt=q.linewidth;Dt===void 0&&(Dt=1),Lt.setLineWidth(Dt*pe()),V.isLineSegments?ne.setMode(F.LINES):V.isLineLoop?ne.setMode(F.LINE_LOOP):ne.setMode(F.LINE_STRIP)}else V.isPoints?ne.setMode(F.POINTS):V.isSprite&&ne.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ne.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))ne.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Dt=V._multiDrawStarts,De=V._multiDrawCounts,re=V._multiDrawCount,pn=Tt?$.get(Tt).bytesPerElement:1,Ci=Ct.get(q).currentProgram.getUniforms();for(let $e=0;$e<re;$e++)Ci.setValue(F,"_gl_DrawID",$e),ne.render(Dt[$e]/pn,De[$e])}else if(V.isInstancedMesh)ne.renderInstances(te,Se,V.count);else if(Y.isInstancedBufferGeometry){const Dt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,De=Math.min(Y.instanceCount,Dt);ne.renderInstances(te,Se,De)}else ne.render(te,Se)};function oe(E,H,Y){E.transparent===!0&&E.side===Me&&E.forceSinglePass===!1?(E.side=Ue,E.needsUpdate=!0,$s(E,H,Y),E.side=jn,E.needsUpdate=!0,$s(E,H,Y),E.side=Me):$s(E,H,Y)}this.compile=function(E,H,Y=null){Y===null&&(Y=E),p=Qt.get(Y),p.init(H),S.push(p),Y.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),E!==Y&&E.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const q=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const nt=V.material;if(nt)if(Array.isArray(nt))for(let mt=0;mt<nt.length;mt++){const Mt=nt[mt];oe(Mt,Y,V),q.add(Mt)}else oe(nt,Y,V),q.add(nt)}),S.pop(),p=null,q},this.compileAsync=function(E,H,Y=null){const q=this.compile(E,H,Y);return new Promise(V=>{function nt(){if(q.forEach(function(mt){Ct.get(mt).currentProgram.isReady()&&q.delete(mt)}),q.size===0){V(E);return}setTimeout(nt,10)}Kt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let fn=null;function Nn(E){fn&&fn(E)}function hc(){ui.stop()}function uc(){ui.start()}const ui=new Lh;ui.setAnimationLoop(Nn),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(E){fn=E,K.setAnimationLoop(E),E===null?ui.stop():ui.start()},K.addEventListener("sessionstart",hc),K.addEventListener("sessionend",uc),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(H),H=K.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,H,b),p=Qt.get(E,S.length),p.init(H),S.push(p),U.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Z.setFromProjectionMatrix(U),xt=this.localClippingEnabled,st=ot.init(this.clippingPlanes,xt),m=St.get(E,x.length),m.init(),x.push(m),K.enabled===!0&&K.isPresenting===!0){const nt=_.xr.getDepthSensingMesh();nt!==null&&$r(nt,H,-1/0,_.sortObjects)}$r(E,H,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(tt,it),zt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,zt&&Nt.addToRenderList(m,E),this.info.render.frame++,st===!0&&ot.beginShadows();const Y=p.state.shadowsArray;wt.render(Y,E,H),st===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,V=m.transmissive;if(p.setupLights(),H.isArrayCamera){const nt=H.cameras;if(V.length>0)for(let mt=0,Mt=nt.length;mt<Mt;mt++){const Tt=nt[mt];fc(q,V,E,Tt)}zt&&Nt.render(E);for(let mt=0,Mt=nt.length;mt<Mt;mt++){const Tt=nt[mt];dc(m,E,Tt,Tt.viewport)}}else V.length>0&&fc(q,V,E,H),zt&&Nt.render(E),dc(m,E,H);b!==null&&P===0&&(I.updateMultisampleRenderTarget(b),I.updateRenderTargetMipmap(b)),E.isScene===!0&&E.onAfterRender(_,E,H),he.resetDefaultState(),M=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],st===!0&&ot.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function $r(E,H,Y,q){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Z.intersectsSprite(E)){q&&ut.setFromMatrixPosition(E.matrixWorld).applyMatrix4(U);const mt=J.update(E),Mt=E.material;Mt.visible&&m.push(E,mt,Mt,Y,ut.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Z.intersectsObject(E))){const mt=J.update(E),Mt=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ut.copy(E.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),ut.copy(mt.boundingSphere.center)),ut.applyMatrix4(E.matrixWorld).applyMatrix4(U)),Array.isArray(Mt)){const Tt=mt.groups;for(let Ot=0,kt=Tt.length;Ot<kt;Ot++){const It=Tt[Ot],te=Mt[It.materialIndex];te&&te.visible&&m.push(E,mt,te,Y,ut.z,It)}}else Mt.visible&&m.push(E,mt,Mt,Y,ut.z,null)}}const nt=E.children;for(let mt=0,Mt=nt.length;mt<Mt;mt++)$r(nt[mt],H,Y,q)}function dc(E,H,Y,q){const V=E.opaque,nt=E.transmissive,mt=E.transparent;p.setupLightsView(Y),st===!0&&ot.setGlobalState(_.clippingPlanes,Y),q&&Lt.viewport(R.copy(q)),V.length>0&&Js(V,H,Y),nt.length>0&&Js(nt,H,Y),mt.length>0&&Js(mt,H,Y),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function fc(E,H,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Sn(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?nn:Zn,minFilter:bn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const nt=p.state.transmissionRenderTarget[q.id],mt=q.viewport||R;nt.setSize(mt.z*_.transmissionResolutionScale,mt.w*_.transmissionResolutionScale);const Mt=_.getRenderTarget();_.setRenderTarget(nt),_.getClearColor(L),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),zt&&Nt.render(Y);const Tt=_.toneMapping;_.toneMapping=oi;const Ot=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),st===!0&&ot.setGlobalState(_.clippingPlanes,q),Js(E,Y,q),I.updateMultisampleRenderTarget(nt),I.updateRenderTargetMipmap(nt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let It=0,te=H.length;It<te;It++){const se=H[It],Se=se.object,xe=se.geometry,ne=se.material,Dt=se.group;if(ne.side===Me&&Se.layers.test(q.layers)){const De=ne.side;ne.side=Ue,ne.needsUpdate=!0,pc(Se,Y,q,xe,ne,Dt),ne.side=De,ne.needsUpdate=!0,kt=!0}}kt===!0&&(I.updateMultisampleRenderTarget(nt),I.updateRenderTargetMipmap(nt))}_.setRenderTarget(Mt),_.setClearColor(L,k),Ot!==void 0&&(q.viewport=Ot),_.toneMapping=Tt}function Js(E,H,Y){const q=H.isScene===!0?H.overrideMaterial:null;for(let V=0,nt=E.length;V<nt;V++){const mt=E[V],Mt=mt.object,Tt=mt.geometry,Ot=q===null?mt.material:q,kt=mt.group;Mt.layers.test(Y.layers)&&pc(Mt,H,Y,Tt,Ot,kt)}}function pc(E,H,Y,q,V,nt){E.onBeforeRender(_,H,Y,q,V,nt),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(_,H,Y,q,E,nt),V.transparent===!0&&V.side===Me&&V.forceSinglePass===!1?(V.side=Ue,V.needsUpdate=!0,_.renderBufferDirect(Y,H,q,V,E,nt),V.side=jn,V.needsUpdate=!0,_.renderBufferDirect(Y,H,q,V,E,nt),V.side=Me):_.renderBufferDirect(Y,H,q,V,E,nt),E.onAfterRender(_,H,Y,q,V,nt)}function $s(E,H,Y){H.isScene!==!0&&(H=ft);const q=Ct.get(E),V=p.state.lights,nt=p.state.shadowsArray,mt=V.state.version,Mt=At.getParameters(E,V.state,nt,H,Y),Tt=At.getProgramCacheKey(Mt);let Ot=q.programs;q.environment=E.isMeshStandardMaterial?H.environment:null,q.fog=H.fog,q.envMap=(E.isMeshStandardMaterial?X:w).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,Ot===void 0&&(E.addEventListener("dispose",Vt),Ot=new Map,q.programs=Ot);let kt=Ot.get(Tt);if(kt!==void 0){if(q.currentProgram===kt&&q.lightsStateVersion===mt)return gc(E,Mt),kt}else Mt.uniforms=At.getUniforms(E),E.onBeforeCompile(Mt,_),kt=At.acquireProgram(Mt,Tt),Ot.set(Tt,kt),q.uniforms=Mt.uniforms;const It=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(It.clippingPlanes=ot.uniform),gc(E,Mt),q.needsLights=Wh(E),q.lightsStateVersion=mt,q.needsLights&&(It.ambientLightColor.value=V.state.ambient,It.lightProbe.value=V.state.probe,It.directionalLights.value=V.state.directional,It.directionalLightShadows.value=V.state.directionalShadow,It.spotLights.value=V.state.spot,It.spotLightShadows.value=V.state.spotShadow,It.rectAreaLights.value=V.state.rectArea,It.ltc_1.value=V.state.rectAreaLTC1,It.ltc_2.value=V.state.rectAreaLTC2,It.pointLights.value=V.state.point,It.pointLightShadows.value=V.state.pointShadow,It.hemisphereLights.value=V.state.hemi,It.directionalShadowMap.value=V.state.directionalShadowMap,It.directionalShadowMatrix.value=V.state.directionalShadowMatrix,It.spotShadowMap.value=V.state.spotShadowMap,It.spotLightMatrix.value=V.state.spotLightMatrix,It.spotLightMap.value=V.state.spotLightMap,It.pointShadowMap.value=V.state.pointShadowMap,It.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=kt,q.uniformsList=null,kt}function mc(E){if(E.uniformsList===null){const H=E.currentProgram.getUniforms();E.uniformsList=Br.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function gc(E,H){const Y=Ct.get(E);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function Vh(E,H,Y,q,V){H.isScene!==!0&&(H=ft),I.resetTextureUnits();const nt=H.fog,mt=q.isMeshStandardMaterial?H.environment:null,Mt=b===null?_.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Ge,Tt=(q.isMeshStandardMaterial?X:w).get(q.envMap||mt),Ot=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,kt=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),It=!!Y.morphAttributes.position,te=!!Y.morphAttributes.normal,se=!!Y.morphAttributes.color;let Se=oi;q.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Se=_.toneMapping);const xe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ne=xe!==void 0?xe.length:0,Dt=Ct.get(q),De=p.state.lights;if(st===!0&&(xt===!0||E!==y)){const We=E===y&&q.id===M;ot.setState(q,E,We)}let re=!1;q.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==De.state.version||Dt.outputColorSpace!==Mt||V.isBatchedMesh&&Dt.batching===!1||!V.isBatchedMesh&&Dt.batching===!0||V.isBatchedMesh&&Dt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Dt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Dt.instancing===!1||!V.isInstancedMesh&&Dt.instancing===!0||V.isSkinnedMesh&&Dt.skinning===!1||!V.isSkinnedMesh&&Dt.skinning===!0||V.isInstancedMesh&&Dt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Dt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Dt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Dt.instancingMorph===!1&&V.morphTexture!==null||Dt.envMap!==Tt||q.fog===!0&&Dt.fog!==nt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==ot.numPlanes||Dt.numIntersection!==ot.numIntersection)||Dt.vertexAlphas!==Ot||Dt.vertexTangents!==kt||Dt.morphTargets!==It||Dt.morphNormals!==te||Dt.morphColors!==se||Dt.toneMapping!==Se||Dt.morphTargetsCount!==ne)&&(re=!0):(re=!0,Dt.__version=q.version);let pn=Dt.currentProgram;re===!0&&(pn=$s(q,H,V));let Ci=!1,$e=!1,_s=!1;const me=pn.getUniforms(),on=Dt.uniforms;if(Lt.useProgram(pn.program)&&(Ci=!0,$e=!0,_s=!0),q.id!==M&&(M=q.id,$e=!0),Ci||y!==E){Lt.buffers.depth.getReversed()?(ct.copy(E.projectionMatrix),td(ct),ed(ct),me.setValue(F,"projectionMatrix",ct)):me.setValue(F,"projectionMatrix",E.projectionMatrix),me.setValue(F,"viewMatrix",E.matrixWorldInverse);const Ze=me.map.cameraPosition;Ze!==void 0&&Ze.setValue(F,j.setFromMatrixPosition(E.matrixWorld)),Zt.logarithmicDepthBuffer&&me.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&me.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,$e=!0,_s=!0)}if(V.isSkinnedMesh){me.setOptional(F,V,"bindMatrix"),me.setOptional(F,V,"bindMatrixInverse");const We=V.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),me.setValue(F,"boneTexture",We.boneTexture,I))}V.isBatchedMesh&&(me.setOptional(F,V,"batchingTexture"),me.setValue(F,"batchingTexture",V._matricesTexture,I),me.setOptional(F,V,"batchingIdTexture"),me.setValue(F,"batchingIdTexture",V._indirectTexture,I),me.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&me.setValue(F,"batchingColorTexture",V._colorsTexture,I));const an=Y.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&Ft.update(V,Y,pn),($e||Dt.receiveShadow!==V.receiveShadow)&&(Dt.receiveShadow=V.receiveShadow,me.setValue(F,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(on.envMap.value=Tt,on.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&H.environment!==null&&(on.envMapIntensity.value=H.environmentIntensity),$e&&(me.setValue(F,"toneMappingExposure",_.toneMappingExposure),Dt.needsLights&&Gh(on,_s),nt&&q.fog===!0&&gt.refreshFogUniforms(on,nt),gt.refreshMaterialUniforms(on,q,W,G,p.state.transmissionRenderTarget[E.id]),Br.upload(F,mc(Dt),on,I)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Br.upload(F,mc(Dt),on,I),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&me.setValue(F,"center",V.center),me.setValue(F,"modelViewMatrix",V.modelViewMatrix),me.setValue(F,"normalMatrix",V.normalMatrix),me.setValue(F,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const We=q.uniformsGroups;for(let Ze=0,Qr=We.length;Ze<Qr;Ze++){const di=We[Ze];z.update(di,pn),z.bind(di,pn)}}return pn}function Gh(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function Wh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(E,H,Y){Ct.get(E.texture).__webglTexture=H,Ct.get(E.depthTexture).__webglTexture=Y;const q=Ct.get(E);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=Y===void 0,q.__autoAllocateDepthBuffer||Kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,H){const Y=Ct.get(E);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0};const Xh=F.createFramebuffer();this.setRenderTarget=function(E,H=0,Y=0){b=E,T=H,P=Y;let q=!0,V=null,nt=!1,mt=!1;if(E){const Tt=Ct.get(E);if(Tt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(F.FRAMEBUFFER,null),q=!1;else if(Tt.__webglFramebuffer===void 0)I.setupRenderTarget(E);else if(Tt.__hasExternalTextures)I.rebindTextures(E,Ct.get(E.texture).__webglTexture,Ct.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const It=E.depthTexture;if(Tt.__boundDepthTexture!==It){if(It!==null&&Ct.has(It)&&(E.width!==It.image.width||E.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(E)}}const Ot=E.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(mt=!0);const kt=Ct.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(kt[H])?V=kt[H][Y]:V=kt[H],nt=!0):E.samples>0&&I.useMultisampledRTT(E)===!1?V=Ct.get(E).__webglMultisampledFramebuffer:Array.isArray(kt)?V=kt[Y]:V=kt,R.copy(E.viewport),D.copy(E.scissor),N=E.scissorTest}else R.copy(ht).multiplyScalar(W).floor(),D.copy(bt).multiplyScalar(W).floor(),N=Bt;if(Y!==0&&(V=Xh),Lt.bindFramebuffer(F.FRAMEBUFFER,V)&&q&&Lt.drawBuffers(E,V),Lt.viewport(R),Lt.scissor(D),Lt.setScissorTest(N),nt){const Tt=Ct.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+H,Tt.__webglTexture,Y)}else if(mt){const Tt=Ct.get(E.texture),Ot=H;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tt.__webglTexture,Y,Ot)}else if(E!==null&&Y!==0){const Tt=Ct.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Tt.__webglTexture,Y)}M=-1},this.readRenderTargetPixels=function(E,H,Y,q,V,nt,mt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&mt!==void 0&&(Mt=Mt[mt]),Mt){Lt.bindFramebuffer(F.FRAMEBUFFER,Mt);try{const Tt=E.texture,Ot=Tt.format,kt=Tt.type;if(!Zt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Zt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-q&&Y>=0&&Y<=E.height-V&&F.readPixels(H,Y,q,V,Xt.convert(Ot),Xt.convert(kt),nt)}finally{const Tt=b!==null?Ct.get(b).__webglFramebuffer:null;Lt.bindFramebuffer(F.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(E,H,Y,q,V,nt,mt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&mt!==void 0&&(Mt=Mt[mt]),Mt){const Tt=E.texture,Ot=Tt.format,kt=Tt.type;if(!Zt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Zt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=E.width-q&&Y>=0&&Y<=E.height-V){Lt.bindFramebuffer(F.FRAMEBUFFER,Mt);const It=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,It),F.bufferData(F.PIXEL_PACK_BUFFER,nt.byteLength,F.STREAM_READ),F.readPixels(H,Y,q,V,Xt.convert(Ot),Xt.convert(kt),0);const te=b!==null?Ct.get(b).__webglFramebuffer:null;Lt.bindFramebuffer(F.FRAMEBUFFER,te);const se=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Qu(F,se,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,It),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,nt),F.deleteBuffer(It),F.deleteSync(se),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,H=null,Y=0){E.isTexture!==!0&&(Yi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1]);const q=Math.pow(2,-Y),V=Math.floor(E.image.width*q),nt=Math.floor(E.image.height*q),mt=H!==null?H.x:0,Mt=H!==null?H.y:0;I.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,mt,Mt,V,nt),Lt.unbindTexture()};const Yh=F.createFramebuffer(),qh=F.createFramebuffer();this.copyTextureToTexture=function(E,H,Y=null,q=null,V=0,nt=null){E.isTexture!==!0&&(Yi("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1],H=arguments[2],nt=arguments[3]||0,Y=null),nt===null&&(V!==0?(Yi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=V,V=0):nt=0);let mt,Mt,Tt,Ot,kt,It,te,se,Se;const xe=E.isCompressedTexture?E.mipmaps[nt]:E.image;if(Y!==null)mt=Y.max.x-Y.min.x,Mt=Y.max.y-Y.min.y,Tt=Y.isBox3?Y.max.z-Y.min.z:1,Ot=Y.min.x,kt=Y.min.y,It=Y.isBox3?Y.min.z:0;else{const an=Math.pow(2,-V);mt=Math.floor(xe.width*an),Mt=Math.floor(xe.height*an),E.isDataArrayTexture?Tt=xe.depth:E.isData3DTexture?Tt=Math.floor(xe.depth*an):Tt=1,Ot=0,kt=0,It=0}q!==null?(te=q.x,se=q.y,Se=q.z):(te=0,se=0,Se=0);const ne=Xt.convert(H.format),Dt=Xt.convert(H.type);let De;H.isData3DTexture?(I.setTexture3D(H,0),De=F.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(I.setTexture2DArray(H,0),De=F.TEXTURE_2D_ARRAY):(I.setTexture2D(H,0),De=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,H.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,H.unpackAlignment);const re=F.getParameter(F.UNPACK_ROW_LENGTH),pn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ci=F.getParameter(F.UNPACK_SKIP_PIXELS),$e=F.getParameter(F.UNPACK_SKIP_ROWS),_s=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,xe.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xe.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ot),F.pixelStorei(F.UNPACK_SKIP_ROWS,kt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,It);const me=E.isDataArrayTexture||E.isData3DTexture,on=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){const an=Ct.get(E),We=Ct.get(H),Ze=Ct.get(an.__renderTarget),Qr=Ct.get(We.__renderTarget);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,Ze.__webglFramebuffer),Lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Qr.__webglFramebuffer);for(let di=0;di<Tt;di++)me&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ct.get(E).__webglTexture,V,It+di),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ct.get(H).__webglTexture,nt,Se+di)),F.blitFramebuffer(Ot,kt,mt,Mt,te,se,mt,Mt,F.DEPTH_BUFFER_BIT,F.NEAREST);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||Ct.has(E)){const an=Ct.get(E),We=Ct.get(H);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,Yh),Lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,qh);for(let Ze=0;Ze<Tt;Ze++)me?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,an.__webglTexture,V,It+Ze):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,an.__webglTexture,V),on?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,We.__webglTexture,nt,Se+Ze):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,We.__webglTexture,nt),V!==0?F.blitFramebuffer(Ot,kt,mt,Mt,te,se,mt,Mt,F.COLOR_BUFFER_BIT,F.NEAREST):on?F.copyTexSubImage3D(De,nt,te,se,Se+Ze,Ot,kt,mt,Mt):F.copyTexSubImage2D(De,nt,te,se,Ot,kt,mt,Mt);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else on?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(De,nt,te,se,Se,mt,Mt,Tt,ne,Dt,xe.data):H.isCompressedArrayTexture?F.compressedTexSubImage3D(De,nt,te,se,Se,mt,Mt,Tt,ne,xe.data):F.texSubImage3D(De,nt,te,se,Se,mt,Mt,Tt,ne,Dt,xe):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,nt,te,se,mt,Mt,ne,Dt,xe.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,nt,te,se,xe.width,xe.height,ne,xe.data):F.texSubImage2D(F.TEXTURE_2D,nt,te,se,mt,Mt,ne,Dt,xe);F.pixelStorei(F.UNPACK_ROW_LENGTH,re),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ci),F.pixelStorei(F.UNPACK_SKIP_ROWS,$e),F.pixelStorei(F.UNPACK_SKIP_IMAGES,_s),nt===0&&H.generateMipmaps&&F.generateMipmap(De),Lt.unbindTexture()},this.copyTextureToTexture3D=function(E,H,Y=null,q=null,V=0){return E.isTexture!==!0&&(Yi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,q=arguments[1]||null,E=arguments[2],H=arguments[3],V=arguments[4]||0),Yi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,H,Y,q,V)},this.initRenderTarget=function(E){Ct.get(E).__webglFramebuffer===void 0&&I.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?I.setTextureCube(E,0):E.isData3DTexture?I.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?I.setTexture2DArray(E,0):I.setTexture2D(E,0),Lt.unbindTexture()},this.resetState=function(){T=0,P=0,b=null,Lt.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}const Fh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ks{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const dv=new qr(-1,1,1,-1,0,1);class fv extends de{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}}const pv=new fv;class Oh{constructor(t){this._mesh=new B(pv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,dv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class mv extends Ks{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ie?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Gr.clone(t.uniforms),this.material=new Ie({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Oh(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ol extends Ks{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class gv extends Ks{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class vv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new at);this._width=n.width,this._height=n.height,e=new Sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:nn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new mv(Fh),this.copyPass.material.blending=Yn,this.clock=new _f}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ol!==void 0&&(o instanceof Ol?n=!0:o instanceof gv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new at);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class _v extends Ks{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new yt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const xv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new yt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class us extends Ks{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new at(t.x,t.y):new at(256,256),this.clearColor=new yt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Sn(s,o,{type:nn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Sn(s,o,{type:nn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Sn(s,o,{type:nn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=xv;this.highPassUniforms=Gr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ie({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new at(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Fh;this.copyUniforms=Gr.clone(h.uniforms),this.blendMaterial=new Ie({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Kn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new yt,this.oldClearAlpha=1,this.basic=new Rt,this.fsQuad=new Oh(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new at(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=us.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=us.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ie({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new at(.5,.5)},direction:{value:new at(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ie({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}us.BlurDirectionX=new at(1,0);us.BlurDirectionY=new at(0,1);class yv extends df{constructor(t){super(t),this.type=nn}parse(t){const o=function(b,M){switch(b){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(M||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(M||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(M||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(M||""))}},u=function(b,M,y){M=M||1024;let D=b.pos,N=-1,L=0,k="",O=String.fromCharCode.apply(null,new Uint16Array(b.subarray(D,D+128)));for(;0>(N=O.indexOf(`
`))&&L<M&&D<b.byteLength;)k+=O,L+=O.length,D+=128,O+=String.fromCharCode.apply(null,new Uint16Array(b.subarray(D,D+128)));return-1<N?(b.pos+=L+N+1,k+O.slice(0,N)):!1},d=function(b){const M=/^#\?(\S+)/,y=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*FORMAT=(\S+)\s*$/,N=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,L={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let k,O;for((b.pos>=b.byteLength||!(k=u(b)))&&o(1,"no header found"),(O=k.match(M))||o(3,"bad initial token"),L.valid|=1,L.programtype=O[1],L.string+=k+`
`;k=u(b),k!==!1;){if(L.string+=k+`
`,k.charAt(0)==="#"){L.comments+=k+`
`;continue}if((O=k.match(y))&&(L.gamma=parseFloat(O[1])),(O=k.match(R))&&(L.exposure=parseFloat(O[1])),(O=k.match(D))&&(L.valid|=2,L.format=O[1]),(O=k.match(N))&&(L.valid|=4,L.height=parseInt(O[1],10),L.width=parseInt(O[2],10)),L.valid&2&&L.valid&4)break}return L.valid&2||o(3,"missing format specifier"),L.valid&4||o(3,"missing image size specifier"),L},f=function(b,M,y){const R=M;if(R<8||R>32767||b[0]!==2||b[1]!==2||b[2]&128)return new Uint8Array(b);R!==(b[2]<<8|b[3])&&o(3,"wrong scanline width");const D=new Uint8Array(4*M*y);D.length||o(4,"unable to allocate buffer space");let N=0,L=0;const k=4*R,O=new Uint8Array(4),G=new Uint8Array(k);let W=y;for(;W>0&&L<b.byteLength;){L+4>b.byteLength&&o(1),O[0]=b[L++],O[1]=b[L++],O[2]=b[L++],O[3]=b[L++],(O[0]!=2||O[1]!=2||(O[2]<<8|O[3])!=R)&&o(3,"bad rgbe scanline format");let tt=0,it;for(;tt<k&&L<b.byteLength;){it=b[L++];const bt=it>128;if(bt&&(it-=128),(it===0||tt+it>k)&&o(3,"bad scanline data"),bt){const Bt=b[L++];for(let Z=0;Z<it;Z++)G[tt++]=Bt}else G.set(b.subarray(L,L+it),tt),tt+=it,L+=it}const ht=R;for(let bt=0;bt<ht;bt++){let Bt=0;D[N]=G[bt+Bt],Bt+=R,D[N+1]=G[bt+Bt],Bt+=R,D[N+2]=G[bt+Bt],Bt+=R,D[N+3]=G[bt+Bt],N+=4}W--}return D},g=function(b,M,y,R){const D=b[M+3],N=Math.pow(2,D-128)/255;y[R+0]=b[M+0]*N,y[R+1]=b[M+1]*N,y[R+2]=b[M+2]*N,y[R+3]=1},v=function(b,M,y,R){const D=b[M+3],N=Math.pow(2,D-128)/255;y[R+0]=ar.toHalfFloat(Math.min(b[M+0]*N,65504)),y[R+1]=ar.toHalfFloat(Math.min(b[M+1]*N,65504)),y[R+2]=ar.toHalfFloat(Math.min(b[M+2]*N,65504)),y[R+3]=ar.toHalfFloat(1)},m=new Uint8Array(t);m.pos=0;const p=d(m),x=p.width,S=p.height,_=f(m.subarray(m.pos),x,S);let C,T,P;switch(this.type){case Je:P=_.length/4;const b=new Float32Array(P*4);for(let y=0;y<P;y++)g(_,y*4,b,y*4);C=b,T=Je;break;case nn:P=_.length/4;const M=new Uint16Array(P*4);for(let y=0;y<P;y++)v(_,y*4,M,y*4);C=M,T=nn;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:x,height:S,data:C,header:p.string,gamma:p.gamma,exposure:p.exposure,type:T}}setDataType(t){return this.type=t,this}load(t,e,n,i){function s(o,a){switch(o.type){case Je:case nn:o.colorSpace=Ge,o.minFilter=Le,o.magFilter=Le,o.generateMipmaps=!1,o.flipY=!0;break}e&&e(o,a)}return super.load(t,s,n,i)}}function Mv(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,c=new de;let l=0;for(let h=0;h<r.length;++h){const u=r[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const u=[];for(let d=0;d<r.length;++d){const f=r[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=r[d].attributes.position.count}c.setIndex(u)}for(const h in s){const u=Bl(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);const g=Bl(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Bl(r){let t,e,n,i=-1,s=0;for(let l=0;l<r.length;++l){const h=r[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const o=new t(s),a=new ve(o,e,n);let c=0;for(let l=0;l<r.length;++l){const h=r[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const v=h.getComponent(d,g);a.setComponent(d+u,g,v)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function kl(r,t){if(t===Tu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Ca||t===ch){let e=r.getIndex();if(e===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===Ca)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}class Sv extends Ri{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Av(e)}),this.register(function(e){return new Rv(e)}),this.register(function(e){return new Ov(e)}),this.register(function(e){return new Bv(e)}),this.register(function(e){return new kv(e)}),this.register(function(e){return new Pv(e)}),this.register(function(e){return new Lv(e)}),this.register(function(e){return new Iv(e)}),this.register(function(e){return new Dv(e)}),this.register(function(e){return new bv(e)}),this.register(function(e){return new Nv(e)}),this.register(function(e){return new Cv(e)}),this.register(function(e){return new Fv(e)}),this.register(function(e){return new Uv(e)}),this.register(function(e){return new Ev(e)}),this.register(function(e){return new zv(e)}),this.register(function(e){return new Hv(e)})}load(t,e,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Os.extractUrlBase(t);o=Os.resolveURL(l,this.path)}else o=Os.extractUrlBase(t);this.manager.itemStart(t);const a=function(l){i?i(l):console.error(l),s.manager.itemError(t),s.manager.itemEnd(t)},c=new ic(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{s.parse(l,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const o={},a={},c=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Bh){try{o[jt.KHR_BINARY_GLTF]=new Vv(t)}catch(u){i&&i(u);return}s=JSON.parse(o[jt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new e_(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case jt.KHR_MATERIALS_UNLIT:o[u]=new Tv;break;case jt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Gv(s,this.dracoLoader);break;case jt.KHR_TEXTURE_TRANSFORM:o[u]=new Wv;break;case jt.KHR_MESH_QUANTIZATION:o[u]=new Xv;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function wv(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const jt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Ev{constructor(t){this.parser=t,this.name=jt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let l;const h=new yt(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Ge);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Rn(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ve(h),l.distance=u;break;case"spot":l=new Gs(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Vn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}}class Tv{constructor(){this.name=jt.KHR_MATERIALS_UNLIT}getMaterialType(){return Rt}extendParams(t,e,n){const i=[];t.color=new yt(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Ge),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,ge))}return Promise.all(i)}}class bv{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class Av{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new at(a,a)}return Promise.all(s)}}class Rv{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class Cv{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class Pv{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new yt(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Ge)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,ge)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class Lv{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class Iv{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new yt().setRGB(a[0],a[1],a[2],Ge),Promise.all(s)}}class Dv{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class Nv{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new yt().setRGB(a[0],a[1],a[2],Ge),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,ge)),Promise.all(s)}}class Uv{constructor(t){this.parser=t,this.name=jt.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}}class Fv{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class Ov{constructor(t){this.parser=t,this.name=jt.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}}class Bv{constructor(t){this.parser=t,this.name=jt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class kv{constructor(t){this.parser=t,this.name=jt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class zv{constructor(t){this.name=jt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class Hv{constructor(t){this.name=jt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==ln.TRIANGLES&&l.mode!==ln.TRIANGLE_STRIP&&l.mode!==ln.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(const g of u){const v=new Ut,m=new A,p=new li,x=new A(1,1,1),S=new Ls(g.geometry,g.material,d);for(let _=0;_<d;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&x.fromBufferAttribute(c.SCALE,_),S.setMatrixAt(_,v.compose(m,p,x));for(const _ in c)if(_==="_COLOR_0"){const C=c[_];S.instanceColor=new La(C.array,C.itemSize,C.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);ee.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Bh="glTF",As=12,zl={JSON:1313821514,BIN:5130562};class Vv{constructor(t){this.name=jt.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,As),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Bh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-As,s=new DataView(t,As);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const c=s.getUint32(o,!0);if(o+=4,c===zl.JSON){const l=new Uint8Array(t,As+o,a);this.content=n.decode(l)}else if(c===zl.BIN){const l=As+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Gv{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=jt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=Fa[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=Fa[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[t.attributes[h]],f=Qi[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const v=f.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}u(f)},a,l,Ge,d)})})}}class Wv{constructor(){this.name=jt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class Xv{constructor(){this.name=jt.KHR_MESH_QUANTIZATION}}class kh extends qs{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,g=t*l,v=g-l,m=-2*f+3*d,p=f-d,x=1-m,S=p-d+u;for(let _=0;_!==a;_++){const C=o[v+_+a],T=o[v+_+c]*h,P=o[g+_+a],b=o[g+_]*h;s[_]=x*C+S*T+m*P+p*b}return s}}const Yv=new li;class qv extends kh{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return Yv.fromArray(s).normalize().toArray(s),s}}const ln={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Qi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Hl={9728:Ke,9729:Le,9984:$l,9985:Ir,9986:Ps,9987:bn},Vl={33071:hn,33648:zr,10497:Te},Oo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Fa={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ii={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},jv={CUBICSPLINE:void 0,LINEAR:zs,STEP:ks},Bo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Kv(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:jn})),r.DefaultMaterial}function xi(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Vn(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Zv(r,t,e){let n=!1,i=!1,s=!1;for(let l=0,h=t.length;l<h;l++){const u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],c=[];for(let l=0,h=t.length;l<h;l++){const u=t[l];if(n){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(d)}if(s){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],d=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function Jv(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $v(r){let t;const e=r.extensions&&r.extensions[jt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+ko(e.attributes):t=r.indices+":"+ko(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+ko(r.targets[n]);return t}function ko(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function Oa(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Qv(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const t_=new Ut;class e_{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new wv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Ch(this.options.manager):this.textureLoader=new gf(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ic(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return xi(s,a,i),Vn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const o=e[i].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())s(h,a.children[l])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[jt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(Os.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=Oo[i.type],a=Qi[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new ve(l,o,c))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],c=Oo[i.type],l=Qi[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let v,m;if(f&&f!==u){const p=Math.floor(d/f),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let S=e.cache.get(x);S||(v=new l(a,p*f,i.count*f/h),S=new Ad(v,f/h),e.cache.add(x,S)),m=new ja(S,c,d%f/h,g)}else a===null?v=new l(i.count*c):v=new l(a,d,i.count*c),m=new ve(v,c,g);if(i.sparse!==void 0){const p=Oo.SCALAR,x=Qi[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,C=new x(o[1],S,i.sparse.count*p),T=new l(o[2],_,i.sparse.count*c);a!==null&&(m=new ve(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let P=0,b=C.length;P<b;P++){const M=C[P];if(m.setX(M,T[P*c]),c>=2&&m.setY(M,T[P*c+1]),c>=3&&m.setZ(M,T[P*c+2]),c>=4&&m.setW(M,T[P*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){const i=this,s=this.json,o=s.textures[t],a=s.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(s.samplers||{})[o.sampler]||{};return h.magFilter=Hl[d.magFilter]||Le,h.minFilter=Hl[d.minFilter]||bn,h.wrapS=Vl[d.wrapS]||Te,h.wrapT=Vl[d.wrapT]||Te,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ke&&h.minFilter!==Le,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=i.images[t],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;e.isImageBitmapLoader===!0&&(g=function(v){const m=new be(v);m.needsUpdate=!0,d(m)}),e.load(Os.resolveURL(u,s.path),g,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Vn(u,o),u.userData.mimeType=o.mimeType||Qv(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[jt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[jt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=s.associations.get(o);o=s.extensions[jt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new ps,An.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Mh,An.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return rt}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let o;const a={},c=s.extensions||{},l=[];if(c[jt.KHR_MATERIALS_UNLIT]){const u=i[jt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,s,e))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new yt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Ge),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",u.baseColorTexture,ge)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=Me);const h=s.alphaMode||Bo.OPAQUE;if(h===Bo.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Bo.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Rt&&(l.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new at(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Rt&&(l.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Rt){const u=s.emissiveFactor;a.emissive=new yt().setRGB(u[0],u[1],u[2],Ge)}return s.emissiveTexture!==void 0&&o!==Rt&&l.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,ge)),Promise.all(l).then(function(){const u=new o(a);return s.name&&(u.name=s.name),Vn(u,s),e.associations.set(u,{materials:t}),s.extensions&&xi(i,u,s),u})}createUniqueName(t){const e=ce.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[jt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return Gl(c,a,e)})}const o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a],h=$v(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[jt.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=Gl(new de,l,e),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?Kv(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const v=h[f],m=o[f];let p;const x=l[f];if(m.mode===ln.TRIANGLES||m.mode===ln.TRIANGLE_STRIP||m.mode===ln.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Cd(v,x):new B(v,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===ln.TRIANGLE_STRIP?p.geometry=kl(p.geometry,ch):m.mode===ln.TRIANGLE_FAN&&(p.geometry=kl(p.geometry,Ca));else if(m.mode===ln.LINES)p=new Nd(v,x);else if(m.mode===ln.LINE_STRIP)p=new $a(v,x);else if(m.mode===ln.LINE_LOOP)p=new Ud(v,x);else if(m.mode===ln.POINTS)p=new Ys(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Jv(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),Vn(p,s),m.extensions&&xi(i,p,m),e.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return s.extensions&&xi(i,u[0],s),u[0];const d=new Pt;s.extensions&&xi(i,d,s),e.associations.set(d,{meshes:t});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new je(Ht.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new qr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Vn(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const d=new Ut;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Za(a,c)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],v=f.target,m=v.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(g),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],v=u[3],m=u[4],p=[];for(let x=0,S=d.length;x<S;x++){const _=d[x],C=f[x],T=g[x],P=v[x],b=m[x];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const M=n._createAnimationTracks(_,C,T,P,b);if(M)for(let y=0;y<M.length;y++)p.push(M[y])}return new rf(s,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,t_)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new yh:l.length>1?h=new Pt:l.length===1?h=l[0]:h=new ee,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Vn(h,s),s.extensions&&xi(n,h,s),s.matrix!==void 0){const u=new Ut;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new Pt;n.name&&(s.name=i.createUniqueName(n.name)),Vn(s,n),n.extensions&&xi(e,s,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);const l=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof An||d instanceof be)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(s),s})}_createAnimationTracks(t,e,n,i,s){const o=[],a=t.name?t.name:t.uuid,c=[];ii[s.path]===ii.weights?t.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(ii[s.path]){case ii.weights:l=cs;break;case ii.rotation:l=ls;break;case ii.position:case ii.scale:l=hs;break;default:switch(n.itemSize){case 1:l=cs;break;case 2:case 3:default:l=hs;break}break}const h=i.interpolation!==void 0?jv[i.interpolation]:zs,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){const g=new l(c[d]+"."+ii[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=Oa(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof ls?qv:kh;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function n_(r,t,e){const n=t.attributes,i=new En;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new A(c[0],c[1],c[2]),new A(l[0],l[1],l[2])),a.normalized){const h=Oa(Qi[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const a=new A,c=new A;for(let l=0,h=s.length;l<h;l++){const u=s[l];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const v=Oa(Qi[d.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new Pn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Gl(r,t,e){const n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(c){r.setAttribute(a,c)})}for(const o in n){const a=Fa[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){const o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return $t.workingColorSpace!==Ge&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$t.workingColorSpace}" not supported.`),Vn(r,t),n_(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?Zv(r,t.targets,e):r})}const ji=new Map,i_=new Sv;function zo(r,t){const e=document.getElementById("loading-fill"),n=document.getElementById("loading-text");e&&(e.style.width=Math.round(r)+"%"),n&&t&&(n.textContent=t)}async function s_(){let r=[];try{const e=await fetch("./models/manifest.json",{cache:"no-cache"});e.ok&&(r=(await e.json()).models??[])}catch{r=[]}zo(8,"LOADING HDRI + PBR");let t=0;await Promise.all(r.map(async e=>{const n=e.replace(/\.glb$/,"");try{const s=(await i_.loadAsync("./models/"+e)).scene;s.traverse(o=>{const a=o;if(a.isMesh){a.castShadow=!1,a.receiveShadow=!1;const c=Array.isArray(a.material)?a.material:[a.material];for(const l of c){const h=l;h.isMeshStandardMaterial&&(h.envMapIntensity=1.25)}}}),s.userData.sharedModel=!0,ji.set(n,s)}catch{}t++,zo(10+t/Math.max(1,r.length)*85,"LOADING SCULPTED ASSETS "+t+"/"+r.length)})),a_(),zo(100,"READY")}function hi(r){const t=ji.get(r);return t?t.clone(!0):null}function qe(r,t){let e=null;return r.traverse(n=>{!e&&n.name===t&&(e=n)}),e}function r_(){const r=document.getElementById("loading-screen");r&&(r.classList.add("fade"),setTimeout(()=>r.classList.add("hidden"),450))}function o_(r){const t=r.index?r.toNonIndexed():r.clone();t.getAttribute("normal")||t.computeVertexNormals();const e=t.getAttribute("position").count;t.getAttribute("uv")||t.setAttribute("uv",new ve(new Float32Array(e*2),2));for(const n of Object.keys(t.attributes))n!=="position"&&n!=="normal"&&n!=="uv"&&t.deleteAttribute(n);return t.clearGroups(),t}function Xi(r,t,e){const n=[],i=a=>{for(const c of a.children){if(t.has(c))continue;const l=c;l.isMesh&&!e(l)&&!Array.isArray(l.material)&&n.push(l),i(c)}};i(r);const s=new Map;for(const a of n){const c=a.material;s.has(c)||s.set(c,[]),s.get(c).push(a)}r.updateWorldMatrix(!0,!0);const o=new Ut().copy(r.matrixWorld).invert();for(const[a,c]of s){if(c.length<2)continue;const l=c.map(d=>{const f=o_(d.geometry);return f.applyMatrix4(new Ut().multiplyMatrices(o,d.matrixWorld)),f}),h=Mv(l,!1);for(const d of l)d.dispose();if(!h)continue;const u=new B(h,a);u.name=(r.name||"part")+"_"+(a.name||"mat")+"_merged",u.userData.sharedModel=!0,r.add(u);for(const d of c)d.parent?.remove(d)}}function Wl(r,t){const e=new Set;return r.traverse(n=>{n!==r&&t.includes(n.name)&&e.add(n)}),e}let Xl=!1;function a_(){if(Xl)return;Xl=!0;const r=()=>!1,t=["env/cyber-tower","env/holo-arch","env/ice-lab-bunker","env/ice-pillar-relay","env/canyon-spire","cryo-drone","ice-vault"];for(const s of t){const o=ji.get(s);o&&Xi(o,new Set,r)}const e=ji.get("getaway-coupe");e&&Xi(e,new Set,s=>/nitroflame/i.test(s.name));const n=ji.get("vesper-mech");if(n){const o=Wl(n,["Head","LeftArm","RightArm","LeftLeg","RightLeg","ThrusterL","ThrusterR"]);Xi(n,o,r);for(const a of o)Xi(a,new Set,r)}const i=ji.get("warden-boss");if(i){const o=Wl(i,["LeftShoulder","RightShoulder","ChestCore","CoreShield","LeftArm","RightArm","Head"]);for(const a of i.children)o.has(a)||Xi(a,new Set,r);for(const a of o)Xi(a,new Set,r)}}function c_(r,t){r.traverse(e=>{e.userData.sharedModel=!0})}function Ne(r,t,e=1337){let n=Math.imul(r,374761393)+Math.imul(t,668265263)+Math.imul(e,1442695041);return n=(n^n>>>13)*1274126177,((n^n>>>16)>>>0)/4294967295}function l_(r,t,e,n,i){const s=Math.floor(r),o=Math.floor(t),a=r-s,c=t-o,l=a*a*(3-2*a),h=c*c*(3-2*c),u=(s%e+e)%e,d=(u+1)%e,f=(o%n+n)%n,g=(f+1)%n,v=Ne(u,f,i),m=Ne(d,f,i),p=Ne(u,g,i),x=Ne(d,g,i);return v+(m-v)*l+(p-v+(v-m-p+x)*l)*h}function dn(r,t,e,n,i){let s=0,o=.5,a=e,c=0;for(let l=0;l<n;l++)s+=o*l_(r*a,t*a,a,a,i+l*97),c+=o,o*=.5,a*=2;return s/c}function Kr(r,t,e,n){const i=document.createElement("canvas");i.width=t,i.height=e;const s=i.getContext("2d"),o=s.createImageData(t,e),a=o.data;for(let c=0;c<e;c++){const l=(c-1+e)%e,h=(c+1)%e;for(let u=0;u<t;u++){const d=(u-1+t)%t,f=(u+1)%t,g=(r[c*t+f]-r[c*t+d])*n,v=(r[h*t+u]-r[l*t+u])*n,m=1,p=1/Math.hypot(-g,-v,m),x=(c*t+u)*4;a[x]=Math.round((-g*p*.5+.5)*255),a[x+1]=Math.round((-v*p*.5+.5)*255),a[x+2]=Math.round((m*p*.5+.5)*255),a[x+3]=255}}return s.putImageData(o,0,0),i}let Rr=null;function h_(){if(Rr)return Rr;const r=1024,t=512,e=document.createElement("canvas");e.width=r,e.height=t;const n=e.getContext("2d"),i=n.createImageData(r,t),s=document.createElement("canvas");s.width=r,s.height=t;const o=s.getContext("2d"),a=o.createImageData(r,t),c=[];for(let u=0;u<120;u++){const d=u<12?.045+Ne(u,1,71)*.075:u<48?.016+Ne(u,2,71)*.028:.005+Ne(u,3,71)*.012;c.push({u:Ne(u,4,71),v:.12+Ne(u,5,71)*.76,r:d,depth:.25+Ne(u,6,71)*.45,rim:.14+Ne(u,7,71)*.22})}for(let u=0;u<t;u++){const d=u/t,f=Math.max(.25,Math.sin(d*Math.PI));for(let g=0;g<r;g++){const v=g/r,m=dn(v,d,4,5,401),p=dn(v,d,16,4,809),x=Math.max(0,Math.min(1,(m-.44)*3.1));let S=.42+x*.42+(p-.5)*.14,_=.5+x*.22+(p-.5)*.16;for(let P=0;P<c.length;P++){const b=c[P];let M=Math.abs(v-b.u);M>.5&&(M=1-M),M*=f*2;const y=d-b.v,R=Math.hypot(M,y)/b.r;if(R<1.45)if(R<.85){const D=1-R/.85*(R/.85);_-=D*b.depth*.45,S-=D*.14}else{const D=Math.max(0,1-Math.abs(R-1.02)/.35);_+=D*b.rim*.42,S+=D*.15}}S=Math.max(.16,Math.min(.96,S)),_=Math.max(0,Math.min(1,_));const C=(u*r+g)*4;i.data[C]=Math.round(S*228),i.data[C+1]=Math.round(S*236),i.data[C+2]=Math.round(S*252),i.data[C+3]=255;const T=Math.round(_*255);a.data[C]=T,a.data[C+1]=T,a.data[C+2]=T,a.data[C+3]=255}}n.putImageData(i,0,0),o.putImageData(a,0,0);const l=new ci(e);l.colorSpace=ge,l.wrapS=Te,l.wrapT=hn,l.anisotropy=8;const h=new ci(s);return h.wrapS=Te,h.wrapT=hn,Rr={map:l,bumpMap:h},Rr}let Cr=null;function u_(){if(Cr)return Cr;const r=512,t=512,e=document.createElement("canvas");e.width=r,e.height=t;const n=e.getContext("2d"),i=n.createImageData(r,t),s=document.createElement("canvas");s.width=r,s.height=t;const o=s.getContext("2d"),a=o.createImageData(r,t),c=new Float32Array(r*t);for(let u=0;u<t;u++){const d=u/t;for(let f=0;f<r;f++){const g=f/r,v=Ne(f,u,313)*.16,m=dn(g,d,6,4,511),p=dn(g,d,4,3,919),x=Math.exp(-Math.pow((g-.25)*10,2)),S=Math.exp(-Math.pow((g-.5)*10,2)),_=Math.exp(-Math.pow((g-.75)*10,2)),C=Math.max(x,S,_),T=Math.abs(dn(g,d,10,3,1201)-.5),P=T<.014?1-T/.014:0;let b=.13+m*.08+v*.08-C*.03-P*.08,M=b*230,y=b*236,R=b*250;const D=Math.abs(g-.055)<.012||Math.abs(g-.945)<.012,L=d%.5<.24&&(Math.abs(g-.333)<.008||Math.abs(g-.667)<.008),k=d%.25<.06&&Math.abs(g-.5)<.004;let O=.62+(m-.5)*.18-C*.14;if(p>.61){const tt=Math.min(1,(p-.61)*5);O=O*(1-tt)+.14*tt,M*=1-tt*.22,y*=1-tt*.2,R*=1-tt*.14}D?(M=250,y=188,R=82,O=.32):L?(M=115,y=238,R=255,O=.28):k&&(M=180,y=210,R=230,O=.38);const G=(u*r+f)*4;i.data[G]=Math.max(0,Math.min(255,Math.round(M))),i.data[G+1]=Math.max(0,Math.min(255,Math.round(y))),i.data[G+2]=Math.max(0,Math.min(255,Math.round(R))),i.data[G+3]=255;const W=Math.max(25,Math.min(245,Math.round(O*255)));a.data[G]=W,a.data[G+1]=W,a.data[G+2]=W,a.data[G+3]=255,c[u*r+f]=m*.5+v*.4-P*.55}}n.putImageData(i,0,0),o.putImageData(a,0,0);const l=Kr(c,r,t,3.5),h=(u,d)=>{const f=new ci(u);return f.wrapS=Te,f.wrapT=Te,d&&(f.colorSpace=ge),f.anisotropy=8,f};return Cr={map:h(e,!0),normalMap:h(l,!1),roughnessMap:h(s,!1)},Cr}let Pr=null;function zh(){if(Pr)return Pr;const r=512,t=512,e=document.createElement("canvas");e.width=r,e.height=t;const n=e.getContext("2d"),i=n.createImageData(r,t),s=document.createElement("canvas");s.width=r,s.height=t;const o=s.getContext("2d"),a=o.createImageData(r,t),c=new Float32Array(r*t);for(let u=0;u<t;u++){const d=u/t;for(let f=0;f<r;f++){const g=f/r,v=dn(g,d,4,4,211),m=dn(g,d,16,3,617),p=Math.abs(dn(g,d,6,3,733)-.5),x=Math.abs(dn(g+.3,d+.17,10,3,829)-.5),S=Math.max(p<.022?1-p/.022:0,x<.015?(1-x/.015)*.7:0),_=Math.max(0,Math.min(1,(v-.48)*3.4));let C=(.48+m*.18)*(1-_)+(.84+m*.1)*_,T=(.72+m*.16)*(1-_)+(.91+m*.07)*_,P=(.9+m*.08)*(1-_)+.98*_;C-=S*.28,T-=S*.1,P+=S*.05;const b=(.18+m*.14)*(1-_)+(.76+m*.12)*_+S*.2,M=(u*r+f)*4;i.data[M]=Math.max(0,Math.min(255,Math.round(C*255))),i.data[M+1]=Math.max(0,Math.min(255,Math.round(T*255))),i.data[M+2]=Math.max(0,Math.min(255,Math.round(P*255))),i.data[M+3]=255;const y=Math.max(20,Math.min(245,Math.round(b*255)));a.data[M]=y,a.data[M+1]=y,a.data[M+2]=y,a.data[M+3]=255,c[u*r+f]=_*.45+m*.25-S*.65}}n.putImageData(i,0,0),o.putImageData(a,0,0);const l=Kr(c,r,t,4.5),h=(u,d)=>{const f=new ci(u);return f.wrapS=Te,f.wrapT=Te,d&&(f.colorSpace=ge),f.anisotropy=8,f};return Pr={map:h(e,!0),normalMap:h(l,!1),roughnessMap:h(s,!1)},Pr}let Lr=null;function d_(){if(Lr)return Lr;const r=512,t=512,e=document.createElement("canvas");e.width=r,e.height=t;const n=e.getContext("2d"),i=n.createImageData(r,t),s=document.createElement("canvas");s.width=r,s.height=t;const o=s.getContext("2d"),a=o.createImageData(r,t),c=new Float32Array(r*t);for(let u=0;u<t;u++){const d=u/t;for(let f=0;f<r;f++){const g=f/r,v=Math.sin((d*18+dn(g,d,4,3,101)*3.5)*Math.PI)*.5+.5,m=dn(g,d,8,4,307),p=Ne(f,u,991)*.1,x=v*.35+m*.55+p,S=.24+x*.26,_=.2+x*.22,C=.19+x*.21,T=(u*r+f)*4;i.data[T]=Math.round(S*255),i.data[T+1]=Math.round(_*255),i.data[T+2]=Math.round(C*255),i.data[T+3]=255;const P=Math.round((.72+(1-x)*.22)*255);a.data[T]=P,a.data[T+1]=P,a.data[T+2]=P,a.data[T+3]=255,c[u*r+f]=x}}n.putImageData(i,0,0),o.putImageData(a,0,0);const l=Kr(c,r,t,5),h=(u,d)=>{const f=new ci(u);return f.wrapS=Te,f.wrapT=Te,d&&(f.colorSpace=ge),f.anisotropy=4,f};return Lr={map:h(e,!0),normalMap:h(l,!1),roughnessMap:h(s,!1)},Lr}let Ho=null;function Hh(){if(Ho)return Ho;const r=256,t=256,e=new Float32Array(r*t);for(let s=0;s<t;s++){const o=s/t;for(let a=0;a<r;a++){const c=a/r,l=Math.sin((c*6+o*2)*Math.PI*2)*.22,h=Math.sin((c*3-o*5)*Math.PI*2)*.18,u=dn(c,o,8,4,444)*.6;e[s*r+a]=l+h+u}}const n=Kr(e,r,t,4.2),i=new ci(n);return i.wrapS=Te,i.wrapT=Te,Ho=i,i}let Vo=null;function Zr(){if(Vo)return Vo;const r=document.createElement("canvas");r.width=64,r.height=64;const t=r.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.32,"rgba(230,248,255,0.85)"),e.addColorStop(.68,"rgba(140,210,255,0.28)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const n=new ci(r);return n.colorSpace=ge,Vo=n,n}let Go=null;function f_(){if(Go)return Go;const r=document.createElement("canvas");r.width=256,r.height=512;const t=r.getContext("2d");t.fillStyle="#060916",t.fillRect(0,0,256,512);const e=16,n=44,i=256/e,s=512/n,o=["#4cf3ff","#ff4fd8","#ffd479","#8fd2ff","#b87dff","#ffffff"];for(let c=0;c<n;c++){const l=Ne(c,9,55)>.22;for(let h=0;h<e;h++){if(!l||Ne(h,c,77)<.42)continue;const u=o[Math.floor(Ne(h,c,113)*o.length)];t.fillStyle=u,t.globalAlpha=.55+Ne(h,c,149)*.45,t.fillRect(h*i+2,c*s+2,i-4,s-5)}}t.globalAlpha=1;const a=new ci(r);return a.colorSpace=ge,a.wrapS=Te,a.wrapT=Te,Go=a,a}function Rs(r,t,e=!1,n=4){const i=r.load(t);return i.wrapS=Te,i.wrapT=Te,i.repeat.set(n,n),e&&(i.colorSpace=ge),i}function Yl(r,t,e,n=4){return{map:Rs(r,t+"/diffuse.jpg",!0,n),normalMap:Rs(r,t+"/normal.jpg",!1,n),roughnessMap:Rs(r,t+"/roughness.jpg",!1,n),aoMap:Rs(r,t+"/ao.jpg",!1,n),metalnessMap:e?Rs(r,t+"/metallic.jpg",!1,n):void 0}}async function p_(r){const t=new Ch,e=Yl(t,"./textures/dark_metal",!0,3),n=Yl(t,"./textures/stone_floor",!1,8);let i=null,s=null;try{const o=new Na(r);o.compileEquirectangularShader();const a=new yv,[c,l]=await Promise.all([a.loadAsync("./env/moonlit_night_1k.hdr").catch(()=>a.loadAsync("./env/fallback.hdr")).catch(()=>null),a.loadAsync("./env/sunset_1k.hdr").catch(()=>null)]);c&&(i=o.fromEquirectangular(c).texture,c.dispose()),l&&(s=o.fromEquirectangular(l).texture,l.dispose()),o.dispose()}catch{i=null,s=null}return{envMap:i,sunsetEnvMap:s,darkMetal:e,stoneFloor:n}}function ds(r,t=new A(0,95,-340),e){const n=new Pt,i=e?.aurora??!1,s=e?.moonRadius??42,o=new Ee(680,40,24),a=new Ie({side:Ue,depthWrite:!1,uniforms:{topColor:{value:new yt(198162)},midColor:{value:new yt(726838)},horizonColor:{value:new yt(1782880)},auroraStrength:{value:i?1:.22}},vertexShader:["varying vec3 vWorldPos;","void main() {","  vec4 wp = modelMatrix * vec4(position, 1.0);","  vWorldPos = wp.xyz;","  gl_Position = projectionMatrix * viewMatrix * wp;","}"].join(`
`),fragmentShader:["uniform vec3 topColor;","uniform vec3 midColor;","uniform vec3 horizonColor;","uniform float auroraStrength;","varying vec3 vWorldPos;","void main() {","  vec3 d = normalize(vWorldPos);","  float h = d.y;","  vec3 col = mix(horizonColor, midColor, smoothstep(-0.04, 0.26, h));","  col = mix(col, topColor, smoothstep(0.20, 0.82, h));","  // Layered high-altitude moonlit cloud deck","  vec2 cUv = d.xz / max(0.11, h + 0.18);","  float c1 = sin(cUv.x * 1.9 + sin(cUv.y * 1.4)) * cos(cUv.y * 2.1 - sin(cUv.x * 1.2));","  float c2 = sin(cUv.x * 4.3 - cUv.y * 3.1) * 0.5 + cos(cUv.x * 6.7 + cUv.y * 5.2) * 0.5;","  float clouds = smoothstep(0.08, 0.78, 0.45 + c1 * 0.34 + c2 * 0.22);","  float cloudMask = smoothstep(0.02, 0.22, h) * (1.0 - smoothstep(0.45, 0.88, h));","  vec3 cloudLit = mix(vec3(0.08, 0.14, 0.28), vec3(0.32, 0.48, 0.72), smoothstep(0.25, 0.85, clouds));","  col = mix(col, cloudLit, clouds * cloudMask * 0.48);","  // Multi-curtain aurora borealis","  float wave1 = sin(d.x * 5.5 + d.z * 3.2) * 0.065;","  float wave2 = cos(d.x * 9.0 - d.z * 6.0) * 0.032;","  float band1 = exp(-pow((h - 0.26 - wave1) * 7.0, 2.0));","  float band2 = exp(-pow((h - 0.36 - wave2) * 8.5, 2.0));","  float curtain = 0.55 + 0.45 * sin(d.x * 22.0 - d.z * 15.0);","  vec3 auroraCol = mix(vec3(0.06, 0.86, 0.68), vec3(0.52, 0.24, 0.96), curtain);","  col += auroraCol * (band1 * 0.32 + band2 * 0.22) * auroraStrength * smoothstep(0.03, 0.18, h);","  float mist = exp(-abs(h - 0.01) * 14.0);","  col += horizonColor * mist * 0.22;","  gl_FragColor = vec4(col, 1.0);","}"].join(`
`)});n.add(new B(o,a));const c=1400,l=new Float32Array(c*3),h=new Float32Array(c*3),u=new yt;for(let x=0;x<c;x++){const S=Math.random()*Math.PI*2,_=Math.acos(.08+Math.random()*.92),C=520+Math.random()*60;l[x*3]=C*Math.sin(_)*Math.cos(S),l[x*3+1]=C*Math.cos(_),l[x*3+2]=C*Math.sin(_)*Math.sin(S);const T=Math.random();T<.6?u.setHex(14348543):T<.85?u.setHex(16771522):u.setHex(12100351);const P=.55+Math.random()*.45;h[x*3]=u.r*P,h[x*3+1]=u.g*P,h[x*3+2]=u.b*P}const d=new de;d.setAttribute("position",new ve(l,3)),d.setAttribute("color",new ve(h,3));const f=new ps({map:Zr(),vertexColors:!0,size:3.2,transparent:!0,opacity:.92,depthWrite:!1,blending:Kn,fog:!1});n.add(new Ys(d,f));const g=h_(),v=new B(new Ee(s,48,36),new rt({map:g.map,bumpMap:g.bumpMap,bumpScale:1.45,emissiveMap:g.map,emissive:new yt(10141160),emissiveIntensity:.58,roughness:.92,metalness:.02,fog:!1}));v.position.copy(t),v.rotation.y=-.6,n.add(v);const m=new Ie({transparent:!0,depthWrite:!1,blending:Kn,side:Ue,uniforms:{glowColor:{value:new yt(7320319)}},vertexShader:["varying vec3 vNormal;","varying vec3 vViewDir;","void main() {","  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);","  vNormal = normalize(normalMatrix * normal);","  vViewDir = normalize(-mvPos.xyz);","  gl_Position = projectionMatrix * mvPos;","}"].join(`
`),fragmentShader:["uniform vec3 glowColor;","varying vec3 vNormal;","varying vec3 vViewDir;","void main() {","  float intensity = pow(max(0.0, 0.58 - dot(vNormal, vViewDir)), 2.8);","  gl_FragColor = vec4(glowColor, intensity * 0.62);","}"].join(`
`)}),p=new B(new Ee(s*1.24,32,24),m);return p.position.copy(t),n.add(p),r.add(n),n}function ts(r,t,e,n=.22){const i=new wn(r,t,20,1,!0);i.translate(0,-t*.5,0);const s=new Ie({transparent:!0,depthWrite:!1,side:Me,blending:Kn,uniforms:{uColor:{value:new yt(e)},uOpacity:{value:n}},vertexShader:["varying vec2 vUv;","varying vec3 vNormal;","varying vec3 vViewDir;","void main() {","  vUv = uv;","  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);","  vNormal = normalize(normalMatrix * normal);","  vViewDir = normalize(-mvPos.xyz);","  gl_Position = projectionMatrix * mvPos;","}"].join(`
`),fragmentShader:["uniform vec3 uColor;","uniform float uOpacity;","varying vec2 vUv;","varying vec3 vNormal;","varying vec3 vViewDir;","void main() {","  float edge = pow(abs(dot(normalize(vNormal), normalize(vViewDir))), 1.35);","  float vertical = smoothstep(0.0, 0.28, vUv.y) * smoothstep(1.0, 0.15, vUv.y);","  float alpha = edge * vertical * uOpacity;","  gl_FragColor = vec4(uColor, alpha);","}"].join(`
`)});return new B(i,s)}function m_(r){const t=new Pt,e=new rt({color:1449006,map:r.darkMetal.map,normalMap:r.darkMetal.normalMap,roughnessMap:r.darkMetal.roughnessMap,metalness:.88,roughness:.24}),n=new rt({color:6957272,metalness:.9,roughness:.2}),i=new rt({color:726568,metalness:.95,roughness:.08,transparent:!0,opacity:.82}),s=new rt({color:3729663,emissive:3729663,emissiveIntensity:2.6}),o=new rt({color:16722005,emissive:16719437,emissiveIntensity:3}),a=new B(new lt(2.15,.52,4.7),e);a.position.set(0,.56,0),a.castShadow=!0,t.add(a);const c=new B(new lt(1.98,.34,1.35),e);c.position.set(0,.52,-2.15),c.rotation.x=.14,t.add(c);for(const y of[-1,1]){const R=new B(new lt(.14,.24,3.6),n);R.position.set(y*1.12,.42,.05),t.add(R);const D=new B(new lt(.05,.06,3.4),s);D.position.set(y*1.18,.46,.05),t.add(D)}const l=new B(new lt(1.72,.52,2.05),i);l.position.set(0,1.02,.12),t.add(l);const h=new B(new lt(1.56,.12,1.45),e);h.position.set(0,1.29,.28),t.add(h);const u=new B(new lt(1.5,.18,.42),e);u.position.set(0,.92,-.78),t.add(u);const d=new B(new lt(1.25,.05,.05),s);d.position.set(0,.99,-.62),t.add(d);const f=new B(new lt(2.24,.08,.44),n);f.position.set(0,1.16,2.18),f.rotation.x=.12,t.add(f);for(const y of[-.82,.82]){const R=new B(new lt(.08,.38,.28),e);R.position.set(y,.96,2.14),t.add(R)}const g=new B(new lt(1.92,.12,.08),o);g.position.set(0,.72,2.36),t.add(g);for(const y of[-.72,.72]){const R=new B(new lt(.46,.1,.08),s);R.position.set(y,.62,-2.78),t.add(R)}const v=[],m=new ue(.42,.42,.34,20);m.rotateZ(Math.PI/2);const p=new rt({color:724244,roughness:.75,metalness:.2}),x=new sn(.28,.035,8,20);x.rotateY(Math.PI/2);const S=[[-1.1,.42,-1.45],[1.1,.42,-1.45],[-1.1,.42,1.48],[1.1,.42,1.48]];for(const[y,R,D]of S){const N=new B(m,p);N.position.set(y,R,D);const L=new B(x,s);L.position.x=y<0?-.17:.17,N.add(L),t.add(N),v.push(N)}const _=[],C=new wn(.18,1.6,12);C.rotateX(Math.PI/2);const T=new Rt({color:3729663,transparent:!0,opacity:.88});for(const y of[-.52,.52]){const R=new B(C,T);R.position.set(y,.46,3.05),R.scale.set(.7,.7,.3),t.add(R),_.push(R)}const P=new ee;P.position.set(0,1.12,-.05),t.add(P);const b=[],M=new Gs(11071743,22,48,Math.PI/5,.5,1.4);return M.position.set(0,.8,-2.5),M.target.position.set(0,.2,-26),t.add(M),t.add(M.target),b.push(M),{root:t,wheels:v,nitroFlames:_,cockpitAnchor:P,headlights:b}}function g_(r){const t=new Pt,e=new rt({color:1581621,map:r.darkMetal.map,roughness:.45,metalness:.55}),n=new rt({color:3087708,roughness:.4,metalness:.4}),i=new rt({color:3729663,emissive:3729663,emissiveIntensity:2.5}),s=new B(new lt(.56,.68,.34),n);s.position.y=1.18,s.castShadow=!0,t.add(s);const o=new B(new lt(.14,.44,.36),i);o.position.set(0,1.2,0),t.add(o);const a=new B(new Ee(.2,16,14),e);a.position.y=1.72,t.add(a);const c=new B(new lt(.32,.1,.16),i);c.position.set(0,1.74,-.14),t.add(c);const l=p=>{const x=new Pt;x.position.set(p,.84,0);const S=new B(new Vs(.11,.62,6,10),e);return S.position.y=-.38,x.add(S),t.add(x),x},h=l(-.16),u=l(.16),d=(p,x)=>{const S=new Pt;S.position.set(p,1.44,0);const _=new B(new Vs(.085,.48,6,10),n);if(_.position.y=-.26,S.add(_),x){const C=new B(new lt(.1,.14,.42),e);C.position.set(0,-.45,-.26);const T=new B(new lt(.06,.06,.32),i);T.position.set(0,-.42,-.36),S.add(C,T)}return t.add(S),S},f=d(-.38,!1),g=d(.38,!0),v=new ee;v.position.set(.38,1.05,-.65),t.add(v);const m=new B(new Pe(.12,1),new rt({color:6221567,emissive:3729663,emissiveIntensity:3.4,roughness:.1}));return m.position.set(-.62,1.85,.15),t.add(m),{root:t,leftLeg:h,rightLeg:u,leftArm:f,rightArm:g,pezOrb:m,muzzlePoint:v}}function v_(r){const t=new Pt,e=new Pt;e.position.y=1.45,t.add(e);const n=new rt({color:10179327,emissive:3805308,emissiveIntensity:.55,normalMap:r.darkMetal.normalMap,roughnessMap:r.darkMetal.roughnessMap,metalness:.78,roughness:.24}),i=new rt({color:1446950,metalness:.88,roughness:.3}),s=new rt({color:5829887,emissive:2545919,emissiveIntensity:3.4}),o=new B(new lt(.96,.82,.56),n);o.position.set(0,.36,0),e.add(o);for(const M of[-1,1]){const y=new B(new lt(.42,.34,.2),n);y.position.set(M*.25,.48,-.26),y.rotation.y=M*-.22,e.add(y)}const a=new B(new ue(.16,.16,.12,16),s);a.rotation.x=Math.PI/2,a.position.set(0,.44,-.32),e.add(a);const c=new B(new ue(.32,.28,.38,12),i);c.position.set(0,-.16,0),e.add(c);const l=new B(new lt(.76,.3,.46),n);l.position.set(0,-.44,0),e.add(l);const h=new B(new Pe(.28,2),n);h.scale.set(.92,1.12,1.05),h.position.set(0,1.02,-.02),e.add(h);const u=new B(new lt(.38,.09,.2),s);u.position.set(0,1.04,-.22),e.add(u);const d=[],f=new wn(.16,1.5,12),g=new Rt({color:3992831,transparent:!0,opacity:.9});for(const M of[-.32,.32]){const y=new B(new ue(.14,.18,.72,12),i);y.position.set(M,.38,.38),y.rotation.x=.18,e.add(y);const R=new B(new sn(.15,.03,8,16),s);R.rotation.x=Math.PI/2,R.position.set(0,-.36,0),y.add(R);const D=new B(f,g);D.rotation.x=Math.PI,D.position.set(0,-1.05,0),y.add(D),d.push(D)}const v=M=>{const y=new Pt;y.position.set(M*.66,.64,0);const R=new B(new lt(.42,.32,.5),n);R.rotation.z=M*-.25,y.add(R);const D=new B(new Vs(.13,.36,6,10),i);D.position.y=-.32,y.add(D);const N=new B(new lt(.24,.52,.28),n);N.position.y=-.78,y.add(N);const L=new B(new Ee(.1,10,10),s);return L.position.set(0,-1.08,0),y.add(L),e.add(y),y},m=v(-1),p=v(1),x=new ee;x.position.set(0,-1.15,-.25),p.add(x);const S=M=>{const y=new Pt;y.position.set(M*.28,-.56,0);const R=new B(new lt(.32,.58,.36),n);R.position.y=-.3,y.add(R);const D=new B(new lt(.28,.64,.34),n);D.position.y=-.88,y.add(D);const N=new B(new ue(.14,.17,.12,12),s);N.position.y=-1.24,y.add(N);const L=new B(f,g);return L.rotation.x=Math.PI,L.position.y=-1.96,y.add(L),d.push(L),e.add(y),y},_=S(-1),C=S(1),T=new Ve(3729663,14,18);T.position.set(0,-.5,1.2),e.add(T);const P=new Ve(12745727,10,12);return P.position.set(0,1.2,2.2),e.add(P),{root:t,bodyPivot:e,leftArm:m,rightArm:p,leftLeg:_,rightLeg:C,thrusterCones:d,thrusterLight:T,cannonMuzzle:x,setFlightPose:(M,y,R)=>{const D=Math.max(0,Math.min(1,M));e.rotation.x=-D*1.24,m.rotation.x=D*.45,m.rotation.z=.18+D*.18,p.rotation.x=D*.45,p.rotation.z=-.18-D*.18,_.rotation.x=D*.12+Math.sin(R*5)*.03*(1-D),C.rotation.x=D*.18-Math.sin(R*5)*.03*(1-D);const N=.88+Math.sin(R*42)*.14,L=(.55+D*.95+(y?1.15:0))*N,k=y?1.25:.9;for(const O of d)O.scale.set(k,L,k);T.intensity=y?26:10+D*8}}}function __(r){const t=new Pt,e=new rt({color:3880242,map:r.darkMetal.map,normalMap:r.darkMetal.normalMap,roughnessMap:r.darkMetal.roughnessMap,metalness:.72,roughness:.58}),n=new rt({color:8173784,roughness:.25,metalness:.35}),i=new rt({color:16747563,emissive:16736784,emissiveIntensity:2.6}),s=new rt({color:16757575,emissive:16733440,emissiveIntensity:4}),o=new B(new lt(10.5,11.5,7.2),e);o.position.set(0,14,0),t.add(o);const a=new B(new ue(3.8,5.4,9.5,12),e);a.position.set(0,4.5,0),t.add(a);const c=new B(new Ee(2.3,20,16),s);c.position.set(0,14.2,3.3),t.add(c);const l=new B(new lt(5.6,5.2,1.4),n);l.position.set(0,14.2,4.2),t.add(l);const h=S=>{const _=new Pt;_.position.set(S*7.6,19.2,.2);const C=new B(new lt(4.8,4.6,5.6),e);_.add(C);const T=new B(new lt(5.2,1.2,6),n);T.position.y=2.4,_.add(T);const P=new B(new Pe(1.75,1),i);return P.position.set(S*1.1,.4,2.4),_.add(P),t.add(_),_},u=h(-1),d=h(1),f=new Pt;f.position.set(0,21.8,.8);const g=new B(new lt(4.4,3.8,4.4),e);f.add(g);const v=new B(new lt(3.2,.85,.6),s);v.position.set(0,.2,2.25),f.add(v),t.add(f);const m=S=>{const _=new Pt;_.position.set(S*8.2,14.8,0);const C=new B(new lt(3.2,9,3.4),e);C.position.y=-4.2,_.add(C);const T=new B(new lt(3.8,4.2,4.2),n);return T.position.set(0,-10.2,1.2),_.add(T),t.add(_),_},p=m(-1),x=m(1);return{root:t,leftShoulder:u,rightShoulder:d,chestCore:c,coreShield:l,leftArm:p,rightArm:x,head:f}}function Wn(r,t,e){if(r){if(r.isGroup)return r;const i=new Pt;i.name=e+"_Pivot";const s=r.parent??t;return i.position.copy(r.position),i.quaternion.copy(r.quaternion),s.add(i),r.position.set(0,0,0),r.quaternion.identity(),i.add(r),i}const n=new Pt;return n.name=e,t.add(n),n}function Zs(r,t){const e=new Pt;e.add(r),r.updateMatrixWorld(!0);const n=new En().setFromObject(r),i=new A,s=new A;n.getSize(i),n.getCenter(s),t.alignLongestToZ&&i.x>i.z*1.15&&(r.rotation.y+=Math.PI/2,r.updateMatrixWorld(!0),n.setFromObject(r),n.getSize(i),n.getCenter(s)),t.rotY&&(r.rotation.y+=t.rotY,r.updateMatrixWorld(!0),n.setFromObject(r),n.getSize(i),n.getCenter(s));let o=1;t.targetHeight&&i.y>.001?o=t.targetHeight/i.y:t.targetLength&&Math.max(i.x,i.z)>.001&&(o=t.targetLength/Math.max(i.x,i.z)),r.scale.multiplyScalar(o),r.updateMatrixWorld(!0),n.setFromObject(r),n.getCenter(s),r.position.x-=s.x,r.position.z-=s.z,r.position.y-=n.min.y-(t.groundY??0);const a=t.envIntensity??1.4;return r.traverse(c=>{const l=c;if(!l.isMesh)return;const h=Array.isArray(l.material)?l.material:[l.material];for(const u of h){const d=u;d&&d.isMeshStandardMaterial&&(d.envMapIntensity=a,d.needsUpdate=!0)}}),e}function lc(r){const t=hi("getaway-coupe");if(!t)return m_(r);const e=new Pt;e.name="GetawayCarRig";const n=Zs(t,{targetLength:4.9,groundY:.14,alignLongestToZ:!0,envIntensity:1.5});e.add(n);const i=[],s=[];for(const h of["NitroFlameL","NitroFlameR"]){const u=qe(t,h);u&&u.isMesh&&s.push(u)}if(s.length===0){const h=new wn(.2,1.35,10);h.rotateX(Math.PI/2);const u=new Rt({color:3732735,transparent:!0,opacity:.88});for(const d of[-.54,.54]){const f=new B(h,u);f.position.set(d,.52,2.55),e.add(f),s.push(f)}}const o=new ee;o.position.set(0,1.15,-.05),e.add(o);const a=[],c=new Gs(11071743,22,48,Math.PI/5,.5,1.4);c.position.set(0,.8,-2.5),c.target.position.set(0,.2,-26),e.add(c),e.add(c.target),a.push(c);const l=new Ve(3729663,7,7,1.5);return l.position.set(0,.12,0),e.add(l),{root:e,wheels:i,nitroFlames:s,cockpitAnchor:o,headlights:a}}function x_(){const r=hi("corp-interceptor");if(!r)return null;const t=Zs(r,{targetLength:4.75,groundY:.08,alignLongestToZ:!0,envIntensity:1.4}),e=new B(new lt(1.75,.12,.1),new Rt({color:16722760}));return e.position.set(0,.68,2.38),t.add(e),t}function Jr(r){const t=hi("vesper-mech");if(!t)return v_(r);const e=new Pt,n=new Pt;n.name="BodyPivot",n.position.y=1.6,e.add(n);const i=Zs(t,{targetHeight:3.15,groundY:-1.6,envIntensity:1.55});n.add(i);const s=Wn(qe(t,"LeftArm"),n,"LeftArm"),o=Wn(qe(t,"RightArm"),n,"RightArm"),a=Wn(qe(t,"LeftLeg"),n,"LeftLeg"),c=Wn(qe(t,"RightLeg"),n,"RightLeg"),l=[];if(t.traverse(v=>{/(jetplasma|plasmacore|thrustercone|flame)/i.test(v.name)&&v.isMesh&&l.push(v)}),l.length===0){const v=new wn(.16,1.55,12),m=new Rt({color:3992831,transparent:!0,opacity:.9});for(const[p,x,S]of[[-.32,.05,.42],[.32,.05,.42],[-.24,-1.55,.08],[.24,-1.55,.08]]){const _=new B(v,m);_.rotation.x=Math.PI,_.position.set(p,x,S),n.add(_),l.push(_)}}const h=new Ve(3729663,16,20);h.position.set(0,.2,1.2),e.add(h);const u=qe(t,"CannonMuzzle")??new ee;u.parent||(u.position.set(.58,.15,-.75),n.add(u));const d=s.rotation.z,f=o.rotation.z;return{root:e,bodyPivot:n,leftArm:s,rightArm:o,leftLeg:a,rightLeg:c,thrusterCones:l,thrusterLight:h,cannonMuzzle:u,setFlightPose:(v,m,p)=>{const x=Math.max(0,Math.min(1,v));n.rotation.x=-x*1.18,s.rotation.x=x*.45,s.rotation.z=d+x*.18,o.rotation.x=x*.45,o.rotation.z=f-x*.18,a.rotation.x=x*.12+Math.sin(p*5)*.03*(1-x),c.rotation.x=x*.18-Math.sin(p*5)*.03*(1-x);const S=.88+Math.sin(p*42)*.14,_=(.55+x*.95+(m?1.15:0))*S,C=m?1.28:.92;for(const T of l)T.scale.set(C,_,C);h.intensity=m?28:12+x*8}}}function y_(r){const t=hi("warden-boss");if(!t)return __(r);const e=new Pt,n=Zs(t,{targetHeight:28,groundY:0,envIntensity:1.45});e.add(n);const i=m=>{const p=new Pt;p.position.set(m*7.2,20,2.2);const x=new B(new Pe(2.1,1),new rt({color:16747563,emissive:16734736,emissiveIntensity:3})),S=new B(new sn(2.55,.25,10,20),new Rt({color:3729663}));return p.add(x,S),e.add(p),p},s=qe(t,"LeftShoulder"),o=qe(t,"RightShoulder"),a=s?Wn(s,t,"LeftShoulder"):i(-1),c=o?Wn(o,t,"RightShoulder"):i(1),l=Wn(qe(t,"LeftArm"),e,"LeftArm"),h=Wn(qe(t,"RightArm"),e,"RightArm"),u=Wn(qe(t,"Head"),e,"Head"),d=qe(t,"ChestCore");let f;d?f=d:(f=new B(new Ee(2.5,20,16),new rt({color:16757575,emissive:16733440,emissiveIntensity:4.2})),f.position.set(0,15.8,3.8),e.add(f));const g=qe(t,"CoreShield");let v;return g?v=g:(v=new B(new sn(3.4,.55,10,24),new rt({color:5434623,emissive:2545919,emissiveIntensity:2.6,metalness:.6})),v.position.set(0,15.8,5.1),e.add(v)),{root:e,leftShoulder:a,rightShoulder:c,chestCore:f,coreShield:v,leftArm:l,rightArm:h,head:u}}function Ws(){return hi("cryo-drone")}function M_(){return hi("ice-vault")}function S_(){const r=hi("pulse-rifle-fp");return r?Zs(r,{targetLength:.96,groundY:-.1,alignLongestToZ:!0,envIntensity:1.5}):null}function ai(r){const t=hi(r);return t&&c_(t),t}class w_{ctx=null;muted=!1;unlocked=!1;engineOsc=null;engineGain=null;windNode=null;windGain=null;noiseBuffer=null;unlock(){if(this.unlocked){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.unlocked=!0,this.createNoiseBuffer()}catch{}}createNoiseBuffer(){if(!this.ctx)return;const t=this.ctx.sampleRate*2,e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),n=e.getChannelData(0);for(let i=0;i<t;i++)n[i]=Math.random()*2-1;this.noiseBuffer=e}isMuted(){return this.muted}toggleMute(){return this.muted=!this.muted,this.muted&&this.stopLoops(),this.muted}stopLoops(){if(this.engineOsc){try{this.engineOsc.stop()}catch{}this.engineOsc.disconnect(),this.engineOsc=null}if(this.engineGain&&(this.engineGain.disconnect(),this.engineGain=null),this.windNode){try{this.windNode.stop()}catch{}this.windNode.disconnect(),this.windNode=null}this.windGain&&(this.windGain.disconnect(),this.windGain=null)}updateEngine(t,e,n,i){if(this.muted||!this.ctx||!t){this.engineGain&&this.ctx&&this.engineGain.gain.setTargetAtTime(0,this.ctx.currentTime,.08);return}const s=this.ctx.currentTime;if(!this.engineOsc||!this.engineGain){this.engineOsc=this.ctx.createOscillator(),this.engineOsc.type=i==="car"?"sawtooth":"triangle";const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.value=i==="car"?280:620,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=.001,this.engineOsc.connect(l),l.connect(this.engineGain),this.engineGain.connect(this.ctx.destination),this.engineOsc.start()}const a=(i==="car"?55:95)+e*(i==="car"?130:210)+(n?75:0),c=i==="car"?n?.09:.055:n?.1:.05;this.engineOsc.frequency.setTargetAtTime(a,s,.08),this.engineGain.gain.setTargetAtTime(c,s,.08)}setArcticWind(t){if(this.muted||!this.ctx||!this.noiseBuffer||!t){this.windGain&&this.ctx&&this.windGain.gain.setTargetAtTime(0,this.ctx.currentTime,.15);return}if(!this.windNode||!this.windGain){this.windNode=this.ctx.createBufferSource(),this.windNode.buffer=this.noiseBuffer,this.windNode.loop=!0;const e=this.ctx.createBiquadFilter();e.type="bandpass",e.frequency.value=420,e.Q.value=1.8,this.windGain=this.ctx.createGain(),this.windGain.gain.value=.025,this.windNode.connect(e),e.connect(this.windGain),this.windGain.connect(this.ctx.destination),this.windNode.start()}}playTone(t,e,n,i="sine",s=.12){if(this.muted||!this.ctx)return;const o=this.ctx.currentTime,a=this.ctx.createOscillator(),c=this.ctx.createGain();a.type=i,a.frequency.setValueAtTime(t,o),a.frequency.exponentialRampToValueAtTime(Math.max(20,e),o+n),c.gain.setValueAtTime(s,o),c.gain.exponentialRampToValueAtTime(1e-4,o+n),a.connect(c),c.connect(this.ctx.destination),a.start(o),a.stop(o+n+.02)}playNoise(t,e=800,n=.14){if(this.muted||!this.ctx||!this.noiseBuffer)return;const i=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(e,i),o.frequency.exponentialRampToValueAtTime(120,i+t);const a=this.ctx.createGain();a.gain.setValueAtTime(n,i),a.gain.exponentialRampToValueAtTime(1e-4,i+t),s.connect(o),o.connect(a),a.connect(this.ctx.destination),s.start(i),s.stop(i+t+.02)}playPlasmaShot(){this.playTone(980,210,.12,"sawtooth",.08),this.playTone(1450,420,.08,"sine",.05)}playBoost(){this.playTone(160,520,.35,"sawtooth",.09),this.playNoise(.35,1600,.1)}playSonicBoom(){this.playTone(180,38,.45,"sine",.18),this.playNoise(.42,1200,.18)}playVisorSync(){this.playTone(440,880,.25,"sine",.1),setTimeout(()=>this.playTone(660,1320,.35,"triangle",.1),160)}playHit(){this.playNoise(.16,600,.14),this.playTone(140,45,.15,"square",.09)}playExplosion(){this.playNoise(.65,500,.22),this.playTone(110,28,.55,"sawtooth",.16)}playRelayDown(){this.playTone(880,220,.4,"triangle",.12),this.playNoise(.2,1400,.08)}playPezPing(){this.playTone(1200,1680,.12,"sine",.07)}}class E_{constructor(t){this.onAnyGesture=t,this.detectTouch(),this.bindKeyboard(),this.bindMouse(),this.bindTouchUI(),this.bindFpsLook(),window.addEventListener("resize",()=>this.detectTouch())}moveX=0;moveY=0;boost=!1;gas=!1;brake=!1;drift=!1;fire=!1;dash=!1;ascend=!1;descend=!1;interact=!1;overcharge=!1;pezPulse=!1;camTogglePending=!1;autoPilotTogglePending=!1;empPending=!1;altFirePending=!1;interactPending=!1;dashPending=!1;overchargePending=!1;pezPending=!1;aimX=0;aimY=0;mouseMoved=!1;keys=new Set;touchActive=!1;touchMoveX=0;touchMoveY=0;touchSteerLeft=!1;touchSteerRight=!1;touchBoost=!1;touchGas=!1;touchBrake=!1;touchDrift=!1;touchFire=!1;prevGpCam=!1;touchAscend=!1;touchDescend=!1;fireMouse=!1;fpsMode=!1;lookDX=0;lookDY=0;mouseDragLook=!1;lastMouseX=0;lastMouseY=0;touchLookId=null;touchLookX=0;touchLookY=0;pointerLocked=!1;container=document.getElementById("touch-controls");layer1=document.getElementById("touch-act1");layer2=document.getElementById("touch-act2");layer3=document.getElementById("touch-act3");detectTouch(){this.touchActive="ontouchstart"in window||navigator.maxTouchPoints>0||window.innerWidth<=860}isTouchDevice(){return this.touchActive}setLevelMode(t){if(this.layer1.classList.add("hidden"),this.layer2.classList.add("hidden"),this.layer3.classList.add("hidden"),!t||!this.touchActive){this.container.classList.add("hidden");return}this.container.classList.remove("hidden"),t===1&&this.layer1.classList.remove("hidden"),t===2&&this.layer2.classList.remove("hidden"),t===3&&this.layer3.classList.remove("hidden")}update(){let t=0,e=0;(this.keys.has("KeyA")||!this.fpsMode&&this.keys.has("ArrowLeft")||this.touchSteerLeft)&&(t-=1),(this.keys.has("KeyD")||!this.fpsMode&&this.keys.has("ArrowRight")||this.touchSteerRight)&&(t+=1),(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(e+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(e-=1);let n=0,i=!1,s=!1,o=!1,a=!1;const l=(navigator.getGamepads?navigator.getGamepads():[])[0];if(l){const h=l.axes[0]||0;Math.abs(h)>.14&&(n=h),(l.buttons[7]?.value??0)>.15&&(i=!0),(l.buttons[6]?.value??0)>.15&&(s=!0),(l.buttons[0]?.pressed||l.buttons[5]?.pressed)&&(o=!0),(l.buttons[1]?.pressed||l.buttons[2]?.pressed||l.buttons[4]?.pressed)&&(a=!0);const u=!!l.buttons[3]?.pressed;u&&!this.prevGpCam&&(this.camTogglePending=!0),this.prevGpCam=u}this.moveX=Math.max(-1,Math.min(1,t+this.touchMoveX+n)),this.moveY=Math.max(-1,Math.min(1,e+this.touchMoveY+(this.touchGas||i?1:0)-(this.touchBrake||s?1:0))),this.gas=this.keys.has("KeyW")||this.keys.has("ArrowUp")||this.touchGas||i,this.brake=this.keys.has("KeyS")||this.keys.has("ArrowDown")||this.touchBrake||s,this.drift=this.keys.has("Space")||this.touchDrift||a,this.boost=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.touchBoost||o,this.ascend=this.keys.has("Space")||this.keys.has("KeyE")||this.touchAscend,this.descend=this.keys.has("KeyC")||this.keys.has("KeyQ")||this.keys.has("KeyX")||this.keys.has("ControlLeft")||this.keys.has("ControlRight")||this.touchDescend,this.fire=this.keys.has("KeyF")||this.fireMouse||this.touchFire,this.interact=this.keys.has("KeyE"),this.overcharge=this.keys.has("KeyE"),this.dash=this.keys.has("Space"),this.pezPulse=this.keys.has("KeyP")}consumeMouseMoved(){return this.mouseMoved?(this.mouseMoved=!1,!0):!1}consumeCamToggle(){return this.camTogglePending?(this.camTogglePending=!1,!0):!1}consumeInteract(){return this.interactPending?(this.interactPending=!1,!0):!1}consumeDash(){return this.dashPending?(this.dashPending=!1,!0):!1}consumeOvercharge(){return this.overchargePending?(this.overchargePending=!1,!0):!1}consumePezPulse(){return this.pezPending?(this.pezPending=!1,!0):!1}triggerInteract(){this.interactPending=!0}triggerCamToggle(){this.camTogglePending=!0}triggerAutoPilotToggle(){this.autoPilotTogglePending=!0}consumeAutoPilotToggle(){return this.autoPilotTogglePending?(this.autoPilotTogglePending=!1,!0):!1}consumeEmp(){return this.empPending?(this.empPending=!1,!0):!1}consumeAltFire(){return this.altFirePending?(this.altFirePending=!1,!0):!1}setFpsMode(t){this.fpsMode=t;const e=document.getElementById("fps-lock-hint");t?this.touchActive||this.updateLockHint():(document.pointerLockElement&&document.exitPointerLock?.(),e?.classList.add("hidden"),this.lookDX=0,this.lookDY=0)}isFpsMode(){return this.fpsMode}updateLockHint(){const t=document.getElementById("fps-lock-hint");if(!t)return;const e=this.fpsMode&&!this.touchActive&&!this.pointerLocked;t.classList.toggle("hidden",!e)}consumeLook(){const t={dx:this.lookDX,dy:this.lookDY};return this.lookDX=0,this.lookDY=0,t}keyTurn(){if(!this.fpsMode)return 0;let t=0;return this.keys.has("ArrowLeft")&&(t-=1),this.keys.has("ArrowRight")&&(t+=1),t}keyPitch(){if(!this.fpsMode)return 0;let t=0;return this.keys.has("ArrowUp")&&(t+=1),this.keys.has("ArrowDown")&&(t-=1),t}bindFpsLook(){const t=document.getElementById("game-canvas");t.addEventListener("mousedown",n=>{if(!(!this.fpsMode||this.touchActive||n.button!==0)){if(!this.pointerLocked&&t.requestPointerLock)try{const i=t.requestPointerLock();i&&typeof i.catch=="function"&&i.catch(()=>{})}catch{}this.mouseDragLook=!0,this.lastMouseX=n.clientX,this.lastMouseY=n.clientY}}),window.addEventListener("mouseup",()=>{this.mouseDragLook=!1}),document.addEventListener("pointerlockchange",()=>{this.pointerLocked=document.pointerLockElement===t,this.updateLockHint()}),window.addEventListener("mousemove",n=>{this.fpsMode&&(this.pointerLocked?(this.lookDX+=n.movementX,this.lookDY+=n.movementY):this.mouseDragLook&&(this.lookDX+=n.clientX-this.lastMouseX,this.lookDY+=n.clientY-this.lastMouseY,this.lastMouseX=n.clientX,this.lastMouseY=n.clientY))}),t.addEventListener("pointerdown",n=>{!this.fpsMode||n.pointerType==="mouse"||this.touchLookId===null&&(this.touchLookId=n.pointerId,this.touchLookX=n.clientX,this.touchLookY=n.clientY)}),t.addEventListener("pointermove",n=>{this.touchLookId===n.pointerId&&(this.lookDX+=(n.clientX-this.touchLookX)*1.6,this.lookDY+=(n.clientY-this.touchLookY)*1.6,this.touchLookX=n.clientX,this.touchLookY=n.clientY)});const e=n=>{this.touchLookId===n.pointerId&&(this.touchLookId=null)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e)}bindKeyboard(){window.addEventListener("keydown",t=>{this.onAnyGesture(),["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t.code)&&t.preventDefault(),this.keys.has(t.code)||(t.code==="KeyC"&&(this.camTogglePending=!0),t.code==="KeyE"&&(this.interactPending=!0,this.overchargePending=!0,this.empPending=!0),t.code==="Space"&&(this.dashPending=!0),t.code==="KeyP"&&(this.pezPending=!0,this.autoPilotTogglePending=!0),t.code==="KeyQ"&&(this.altFirePending=!0)),this.keys.add(t.code)}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.fireMouse=!1,this.touchBoost=!1,this.touchGas=!1,this.touchBrake=!1,this.touchDrift=!1,this.touchFire=!1,this.touchSteerLeft=!1,this.touchSteerRight=!1,this.touchAscend=!1,this.touchDescend=!1,this.touchMoveX=0,this.touchMoveY=0})}bindMouse(){const t=document.getElementById("game-canvas");window.addEventListener("mousemove",e=>{this.aimX=e.clientX/window.innerWidth*2-1,this.aimY=-(e.clientY/window.innerHeight*2-1),this.mouseMoved=!0}),t.addEventListener("contextmenu",e=>e.preventDefault()),t.addEventListener("mousedown",e=>{this.onAnyGesture(),e.button===0&&(this.fireMouse=!0),e.button===2&&(this.altFirePending=!0)}),window.addEventListener("mouseup",e=>{e.button===0&&(this.fireMouse=!1)})}bindHoldButton(t,e,n){const i=document.getElementById(t);if(!i)return;const s=a=>{a.preventDefault(),this.onAnyGesture(),i.classList.add("pressed"),e(!0),n&&n()},o=a=>{a.preventDefault(),i.classList.remove("pressed"),e(!1)};i.addEventListener("pointerdown",s),i.addEventListener("pointerup",o),i.addEventListener("pointercancel",o),i.addEventListener("pointerleave",o)}bindJoystick(t,e){const n=document.getElementById(t),i=document.getElementById(e);if(!n||!i)return;let s=null;const o=38,a=(l,h)=>{const u=n.getBoundingClientRect(),d=u.left+u.width/2,f=u.top+u.height/2;let g=l-d,v=h-f;const m=Math.hypot(g,v);m>o&&(g=g/m*o,v=v/m*o),i.style.transform="translate(calc(-50% + "+g+"px), calc(-50% + "+v+"px))",this.touchMoveX=g/o,this.touchMoveY=-v/o};n.addEventListener("pointerdown",l=>{l.preventDefault(),this.onAnyGesture(),s=l.pointerId,n.setPointerCapture(l.pointerId),a(l.clientX,l.clientY)}),n.addEventListener("pointermove",l=>{s===l.pointerId&&(l.preventDefault(),a(l.clientX,l.clientY))});const c=l=>{s===l.pointerId&&(s=null,i.style.transform="translate(-50%, -50%)",this.touchMoveX=0,this.touchMoveY=0)};n.addEventListener("pointerup",c),n.addEventListener("pointercancel",c)}bindTouchUI(){this.bindHoldButton("t-left",t=>this.touchSteerLeft=t),this.bindHoldButton("t-right",t=>this.touchSteerRight=t),this.bindHoldButton("t-gas1",t=>this.touchGas=t),this.bindHoldButton("t-brake1",t=>this.touchBrake=t),this.bindHoldButton("t-drift1",t=>this.touchDrift=t),this.bindHoldButton("t-boost1",t=>this.touchBoost=t),this.bindHoldButton("t-cam1",()=>{},()=>this.camTogglePending=!0),this.bindHoldButton("t-auto1",()=>{},()=>this.autoPilotTogglePending=!0),this.bindHoldButton("t-fire1",t=>this.touchFire=t),this.bindHoldButton("t-emp1",()=>{},()=>this.empPending=!0),this.bindJoystick("joy-act2","joy-knob-2"),this.bindHoldButton("t-fire2",t=>this.touchFire=t),this.bindHoldButton("t-rail2",()=>{},()=>this.altFirePending=!0),this.bindHoldButton("t-dash2",()=>{},()=>this.dashPending=!0),this.bindHoldButton("t-pez2",()=>{},()=>this.pezPending=!0),this.bindHoldButton("t-use2",()=>{},()=>this.interactPending=!0),this.bindJoystick("joy-act3","joy-knob-3"),this.bindHoldButton("t-boost3",t=>this.touchBoost=t),this.bindHoldButton("t-fire3",t=>this.touchFire=t),this.bindHoldButton("t-up3",t=>this.touchAscend=t),this.bindHoldButton("t-down3",t=>this.touchDescend=t),this.bindHoldButton("t-over3",()=>{},()=>this.overchargePending=!0)}}class T_{titleScreen=document.getElementById("title-screen");victoryScreen=document.getElementById("victory-screen");hudEl=document.getElementById("hud");speedLines=document.getElementById("speed-lines");visorOverlay=document.getElementById("visor-overlay");actBadge=document.getElementById("hud-act-badge");objectiveEl=document.getElementById("hud-objective");healthLabel=document.getElementById("hud-health-label");healthFill=document.getElementById("hud-health-fill");escapeStrip=document.getElementById("hud-escape-strip");biomeLabel=document.getElementById("hud-biome-label");escapePct=document.getElementById("hud-escape-pct");escapeFill=document.getElementById("hud-escape-fill");bossWrap=document.getElementById("hud-boss-wrap");bossName=document.getElementById("hud-boss-name");bossFill=document.getElementById("hud-boss-fill");bossStatus=document.getElementById("hud-boss-status");driveLeft=document.getElementById("hud-drive-left");driveSpeed=document.getElementById("hud-drive-speed");driveGear=document.getElementById("hud-drive-gear");driveRpm=document.getElementById("hud-drive-rpm");driveNitro=document.getElementById("hud-drive-nitro");driveDrift=document.getElementById("hud-drive-drift");driveHint=document.getElementById("drive-controls-hint");flightLeft=document.getElementById("hud-flight-left");flightRight=document.getElementById("hud-flight-right");flightHintEl=document.getElementById("flight-controls-hint");flightReticleEl=document.getElementById("flight-reticle");speedVal=document.getElementById("hud-speed-val");boostFill=document.getElementById("hud-boost-fill");altVal=document.getElementById("hud-alt-val");overchargeLabel=document.getElementById("hud-overcharge-label");overchargeFill=document.getElementById("hud-overcharge-fill");reticle=document.getElementById("hud-reticle");calloutEl=document.getElementById("hud-callout");promptEl=document.getElementById("hud-prompt");radioEl=document.getElementById("hud-radio");radioSpeaker=document.getElementById("hud-radio-speaker");radioText=document.getElementById("hud-radio-text");camBtn=document.getElementById("btn-cam-toggle");autoPilotBtn=document.getElementById("btn-autopilot");muteBtn=document.getElementById("btn-mute");calloutTimer=0;radioTimer=0;promptCallback=null;constructor(){this.promptEl.addEventListener("click",()=>{this.promptCallback&&this.promptCallback()})}showTitle(){this.titleScreen.classList.remove("hidden"),this.victoryScreen.classList.add("hidden"),this.hudEl.classList.add("hidden"),this.setVisor(!1),this.setSpeedLines(0)}showVictory(t){if(this.titleScreen.classList.add("hidden"),this.hudEl.classList.add("hidden"),this.victoryScreen.classList.remove("hidden"),this.setVisor(!1),this.setSpeedLines(0),t){const e=document.getElementById("victory-summary");e&&(e.textContent=t)}}showGameplay(t){this.titleScreen.classList.add("hidden"),this.victoryScreen.classList.add("hidden"),this.hudEl.classList.remove("hidden"),this.escapeStrip.classList.toggle("hidden",t!==1),this.camBtn.classList.toggle("hidden",t!==1),this.autoPilotBtn.classList.toggle("hidden",t!==1);const e="ontouchstart"in window||navigator.maxTouchPoints>0||window.innerWidth<=860;this.driveLeft.classList.toggle("hidden",t!==1),this.driveHint.classList.toggle("hidden",t!==1||e),this.flightLeft.classList.toggle("hidden",t!==3),this.flightRight.classList.toggle("hidden",t!==3),this.flightHintEl.classList.toggle("hidden",t!==3),this.flightReticleEl.classList.toggle("hidden",t!==3),this.reticle.classList.toggle("hidden",t===1),this.bossWrap.classList.remove("visible"),this.hidePrompt(),this.setVisor(t===3),this.setSpeedLines(0),t===1?(this.actBadge.textContent="ACT I // COLONY HIGHWAY ESCAPE",this.healthLabel.textContent="CHASSIS"):t===2?(this.actBadge.textContent="ACT II // ARCTIC ICE LAB",this.healthLabel.textContent="PRO VITAL"):(this.actBadge.textContent="ACT III // VESPER-09 SUIT UP",this.healthLabel.textContent="SHELL")}hideAllGameplay(){this.hudEl.classList.add("hidden"),this.setSpeedLines(0)}setObjective(t){this.objectiveEl.textContent=t}setHealth(t){this.healthFill.style.width=Math.max(0,Math.min(100,t))+"%"}setEscapeProgress(t,e){const n=Math.max(0,Math.min(100,t));this.escapeFill.style.width=n.toFixed(1)+"%",this.escapePct.textContent=Math.round(n)+"%",this.biomeLabel.textContent=e}setDriveTelemetry(t,e,n,i,s=""){this.driveSpeed.textContent=String(Math.round(Math.abs(t))),this.driveGear.textContent=e,this.driveRpm.style.width=Math.max(0,Math.min(100,n))+"%",this.driveNitro.style.width=Math.max(0,Math.min(100,i))+"%",this.driveDrift.textContent=s}setFlightTelemetry(t,e,n,i){this.speedVal.textContent=String(Math.round(t)),this.altVal.textContent=String(Math.max(0,Math.round(e))),this.boostFill.style.width=Math.max(0,Math.min(100,n))+"%",this.overchargeFill.style.width=Math.max(0,Math.min(100,i))+"%",this.overchargeLabel.textContent=i>=99?"OVERCHARGE [E] READY":"CHARGING BEAM"}setBoss(t,e=100,n="[ SHOULDER ARMOUR INTACT ]",i){this.bossWrap.classList.toggle("visible",t),i&&(this.bossName.textContent=i),this.bossFill.style.width=Math.max(0,Math.min(100,e))+"%",this.bossStatus.textContent=n}setVisor(t){this.visorOverlay.classList.toggle("active",t)}setSpeedLines(t){this.speedLines.style.opacity=String(Math.max(0,Math.min(1,t)))}setCamLabel(t){this.camBtn.textContent=t==="hood"?"COCKPIT":"CHASE"}setAutoPilotState(t){this.autoPilotBtn.textContent=t?"AUTO: ON":"AUTO: OFF",this.autoPilotBtn.classList.toggle("active-toggle",t);const e=document.getElementById("t-auto1");e&&(e.textContent=t?"AUTO✓":"AUTO",e.classList.toggle("active-toggle",t))}setFlightReticle(t,e,n){const i=(t+1)*.5*100,s=(1-e)*.5*100;this.flightReticleEl.style.left=i.toFixed(2)+"%",this.flightReticleEl.style.top=s.toFixed(2)+"%",this.flightReticleEl.classList.toggle("locked",n)}setMuteLabel(t){this.muteBtn.textContent=t?"MUTE":"SFX"}showCallout(t,e=2.2){this.calloutEl.textContent=t,this.calloutEl.classList.remove("hidden"),this.calloutTimer=e}showRadio(t,e,n=4.2){this.radioSpeaker.textContent=t,this.radioText.textContent=e,this.radioEl.classList.remove("hidden"),this.radioTimer=n}showPrompt(t,e){this.promptEl.textContent=t,this.promptEl.classList.remove("hidden"),this.promptCallback=e??null}hidePrompt(){this.promptEl.classList.add("hidden"),this.promptCallback=null}update(t){this.calloutTimer>0&&(this.calloutTimer-=t,this.calloutTimer<=0&&this.calloutEl.classList.add("hidden")),this.radioTimer>0&&(this.radioTimer-=t,this.radioTimer<=0&&this.radioEl.classList.add("hidden"))}}const b_=[{time:0,speaker:"SMITTY",text:"We shook the tournament rivals! Dropping you at the arctic perimeter—that untethered laptop is yours."},{time:2,speaker:"PEZ",text:"Quantum-particle scan complete. Rumored petabyte purple shell detected inside Ice Lab Sector 4."},{time:3.9,speaker:"CHEK",text:"CMON MAN! Corp failsafes are already multiplying. Charrholemue, prep the electrical bypasses!"}],A_=[{time:0,speaker:"PRO",text:"Vault breached. Stepping into the purple shell—Pez, sync the untethered core!"},{time:1.7,speaker:"PEZ",text:"MOON HEIST // SUIT SYNC 100% — BLUE PLASMA THRUSTERS ONLINE. VISOR LOCKED."},{time:3.4,speaker:"CHARRHOLEMUÉ",text:"Ooh! Roof charges popped—fly out of there, Pro! Watch out for the corp Warden!"}];class R_{constructor(t,e,n,i){this.scene=t,this.camera=e,this.assets=n,this.audio=i,this.manifestPromise=fetch("./cutscenes/manifest.json").then(s=>s.ok?s.json():{cutscene1:null,cutscene2:null}).catch(()=>({cutscene1:null,cutscene2:null})),this.skipBtn.textContent="SKIP [SPACE] ▸",this.skipBtn.addEventListener("click",()=>this.finish()),this.videoEl.addEventListener("ended",()=>this.finish()),this.videoEl.addEventListener("error",()=>{this.active&&this.mode==="video"&&this.startRealtime(this.id)}),window.addEventListener("keydown",s=>{this.active&&(s.code==="Space"||s.code==="Enter"||s.code==="Escape")&&(s.preventDefault(),this.finish())})}overlay=document.getElementById("cutscene-overlay");videoEl=document.getElementById("cutscene-video");tagEl=document.getElementById("cutscene-tag");speakerEl=document.getElementById("cutscene-speaker");textEl=document.getElementById("cutscene-text");skipBtn=document.getElementById("btn-skip-cutscene");active=!1;mode="none";id=1;timer=0;duration=5.4;onDone=null;root=null;scanBeam=null;mechRig=null;shards=[];manifestPromise;isActive(){return this.active}async play(t,e){this.cleanupScene(),this.id=t,this.onDone=e,this.active=!0,this.timer=0,this.overlay.classList.remove("hidden"),this.tagEl.textContent=t===1?"CINEMATIC 01 // 2051 EMP PORTAL JUMP":t===2?"CINEMATIC 02 // VESPER-09 SUIT IGNITION":"CINEMATIC 03 // THE WARDEN EMERGES";const n=await this.manifestPromise,i=t===1?n.cutscene1:t===2?n.cutscene2:n.cutscene3??null;if(i){this.mode="video",this.videoEl.muted=!0,this.videoEl.playsInline=!0,this.videoEl.classList.remove("hidden"),this.videoEl.src=i,this.videoEl.currentTime=0,this.speakerEl.textContent=t===1?"PEZ":t===2?"PRO":"CHEK",this.textEl.textContent=t===1?"EMP portal breached—2051 megacity behind us, Arctic Ice Lab dead ahead!":t===2?"Vesper-09 suit sync 100%—blue plasma thrusters online!":"CMON MAN! The Corp Warden just surfaced from the glacial canyon!",t===2?this.audio.playVisorSync():this.audio.playSonicBoom(),this.videoEl.play().catch(()=>{this.startRealtime(t)});return}this.startRealtime(t)}startRealtime(t){this.mode="realtime",this.videoEl.classList.add("hidden"),this.duration=t===1?5.6:4.8,this.root=new Pt,this.scene.add(this.root),this.scene.fog=new Ai(t===1?726570:789282,.012);const e=new Ph(7317759,.8),n=new Rn(13363455,2.2);n.position.set(16,28,18),this.root.add(e,n),ds(this.scene,new A(0,70,-240)).parent?.remove;const i=ds(this.scene,new A(0,72,-240));this.scene.remove(i),this.root.add(i),t===1?(this.buildCutscene1Scene(),this.audio.playPezPing()):(this.buildCutscene2Scene(),this.audio.playVisorSync())}buildCutscene1Scene(){if(!this.root)return;const t=new B(new He(160,160),new rt({color:13624567,map:this.assets.stoneFloor.map,normalMap:this.assets.stoneFloor.normalMap,roughness:.72,metalness:.08}));t.rotation.x=-Math.PI/2,this.root.add(t);const e=lc(this.assets);e.root.position.set(-4.5,0,8),e.root.rotation.y=-.45,this.root.add(e.root);const n=new rt({color:1714240,map:this.assets.darkMetal.map,metalness:.75,roughness:.35}),i=new B(new lt(28,16,18),n);i.position.set(0,8,-22),this.root.add(i);const s=new B(new lt(8,6,.8),new rt({color:5107967,emissive:2545919,emissiveIntensity:2.2,transparent:!0,opacity:.78}));s.position.set(0,3,-12.8),this.root.add(s),this.scanBeam=new B(new wn(8,28,20,1,!0),new Rt({color:3729663,transparent:!0,opacity:.18,side:Me,depthWrite:!1})),this.scanBeam.rotation.x=Math.PI/2,this.scanBeam.position.set(-3,4.5,-2),this.root.add(this.scanBeam)}buildCutscene2Scene(){if(!this.root)return;const t=new B(new ue(14,14,.6,28),new rt({color:1450552,map:this.assets.darkMetal.map,metalness:.85,roughness:.25}));t.position.y=-.3,this.root.add(t);const e=new B(new sn(4.2,.14,10,32),new rt({color:3729663,emissive:3729663,emissiveIntensity:3}));e.rotation.x=Math.PI/2,e.position.y=.08,this.root.add(e),this.mechRig=Jr(this.assets),this.mechRig.root.position.set(0,.1,0),this.root.add(this.mechRig.root);const n=new Ve(11035903,22,24);n.position.set(0,7,3),this.root.add(n),this.shards=[];const i=new rt({color:10283263,emissive:2537727,emissiveIntensity:.8,roughness:.2});for(let s=0;s<24;s++){const o=new B(new Pe(.45+Math.random()*.5,0),i);o.position.set((Math.random()-.5)*8,9,(Math.random()-.5)*8),o.visible=!1,this.root.add(o),this.shards.push({mesh:o,vel:new A((Math.random()-.5)*14,6+Math.random()*10,(Math.random()-.5)*14)})}}update(t){if(!this.active||this.mode!=="realtime")return;this.timer+=t;const e=Math.min(1,this.timer/this.duration),n=this.id===1?b_:A_;let i=n[0];for(const s of n)this.timer>=s.time&&(i=s);if(this.speakerEl.textContent=i.speaker,this.textEl.textContent=i.text,this.id===1)this.camera.position.set(-10+e*14,3.2+Math.sin(e*Math.PI)*4.5,15-e*10),this.camera.lookAt(0,5.5+e*2,-20),this.scanBeam&&(this.scanBeam.rotation.z=Math.sin(this.timer*3.5)*.35,this.scanBeam.position.x=Math.sin(this.timer*2.2)*4);else if(this.timer<3.2){const s=this.timer/3.2,o=-.8+s*1.1,a=6.2-s*4.2;this.camera.position.set(Math.sin(o)*a,1.9+s*.65,Math.cos(o)*a),this.camera.lookAt(0,2.35,0),this.mechRig&&this.mechRig.setFlightPose(0,this.timer>1.8,this.timer)}else{const s=(this.timer-3.2)/(this.duration-3.2);this.mechRig&&(this.mechRig.root.position.y=.1+s*s*14,this.mechRig.setFlightPose(.25,!0,this.timer)),this.camera.position.set(2.5,3+s*4,7.5+s*3),this.camera.lookAt(0,2.5+s*10,0);for(const o of this.shards)o.mesh.visible=!0,o.mesh.position.addScaledVector(o.vel,t),o.mesh.rotation.x+=t*4,o.mesh.rotation.y+=t*3}this.timer>=this.duration&&this.finish()}finish(){if(!this.active)return;this.active=!1,this.mode="none",this.videoEl.pause(),this.videoEl.removeAttribute("src"),this.videoEl.classList.add("hidden"),this.overlay.classList.add("hidden"),this.cleanupScene();const t=this.onDone;this.onDone=null,t&&t()}cleanupScene(){this.root&&(this.scene.remove(this.root),this.root=null),this.scanBeam=null,this.mechRig=null,this.shards=[]}}const C_={photoreal_2051:"Live-action 4K IMAX sci-fi film footage, photorealistic wet asphalt reflections, carbon-fiber vehicles, cinematic natural lighting, realistic atmospheric haze",blade_runner_rain:"Blade Runner 2049 cinematography, pouring rain, rain-slicked neon cyberpunk streets, volumetric fog, anamorphic lens flares, hyper-realistic dark moody lighting",ue5_cinema:"Unreal Engine 5.5 Lumen ray-traced photorealistic cinematics, sharp metallic PBR materials, global illumination, realistic snow and clouds, 60fps AAA game capture"},ql="moon_heist_decart_api_key";class P_{constructor(t){this.sourceCanvas=t,this.overlayVideo=document.getElementById("decart-overlay-video");const e=localStorage.getItem(ql)||"",n=document.getElementById("decart-api-key");n&&e&&(n.value=e),this.bindUI()}overlayVideo;pc=null;active=!1;preset="photoreal_2051";setStatus(t,e=!1){const n=document.getElementById("decart-status");n&&(n.textContent=t,n.classList.toggle("live",e))}bindUI(){const t=document.getElementById("decart-modal"),e=document.querySelectorAll(".btn-open-decart"),n=document.getElementById("btn-decart-close"),i=document.getElementById("btn-decart-connect"),s=document.getElementById("btn-decart-disconnect"),o=document.getElementById("decart-preset"),a=document.getElementById("decart-api-key");e.forEach(c=>c.addEventListener("click",()=>{t?.classList.remove("hidden"),t?.classList.add("active")})),n?.addEventListener("click",()=>{t?.classList.add("hidden"),t?.classList.remove("active")}),o?.addEventListener("change",()=>{this.preset=o.value||"photoreal_2051"}),i?.addEventListener("click",()=>{const c=(a?.value||"").trim();if(!c){this.setStatus("No Decart API key entered. Paste a key from platform.decart.ai to enable live WebRTC restyle (~$0.01–$0.02/sec).");return}localStorage.setItem(ql,c),this.connect(c)}),s?.addEventListener("click",()=>this.disconnect())}async connect(t){this.disconnect(),this.setStatus("Connecting live WebGL canvas stream to Decart Lucy Realtime WebRTC...");try{const e=this.sourceCanvas.captureStream(24),n=new RTCPeerConnection({iceServers:[{urls:"stun:stun.l.google.com:19302"}]});this.pc=n;for(const c of e.getVideoTracks())n.addTrack(c,e);n.ontrack=c=>{c.streams[0]&&(this.overlayVideo.srcObject=c.streams[0],this.overlayVideo.classList.remove("hidden"),this.overlayVideo.play().catch(()=>{}),this.active=!0,this.setStatus("LIVE: Decart Lucy Realtime Overlay active ("+this.preset+")",!0))};const i=await n.createOffer({offerToReceiveVideo:!0});await n.setLocalDescription(i);const s=C_[this.preset],o=await fetch("https://api.decart.ai/v1/realtime/webrtc/offer",{method:"POST",headers:{"Content-Type":"application/json","X-API-KEY":t},body:JSON.stringify({model:"lucy-restyle-2",sdp:i.sdp,prompt:s})});if(!o.ok){const c=await o.text().catch(()=>o.statusText);throw new Error("HTTP "+o.status+": "+c.slice(0,120))}const a=await o.json();if(!a.sdp)throw new Error("Missing SDP answer from Decart endpoint.");await n.setRemoteDescription({type:"answer",sdp:a.sdp}),this.setStatus("Handshake complete — awaiting live neural video frames...",!0)}catch(e){this.disconnect(),this.setStatus("Decart WebRTC standby ("+(e instanceof Error?e.message:"connection unavailable")+"). Game continues at 60 FPS on local Three.js PBR renderer.")}}disconnect(){this.pc&&(this.pc.close(),this.pc=null),this.active=!1,this.overlayVideo&&(this.overlayVideo.srcObject=null,this.overlayVideo.classList.add("hidden")),this.setStatus("Overlay OFF — playing natively at 60 FPS on local Higgsfield PBR renderer.")}isActive(){return this.active}}const ke=4500,en=10.6,yi=620,Cs=820,kr=1620,Ki=1690,_n=2940,ze=3070;function Wo(r){return Math.sin(r*.0038)*64+Math.sin(r*.0085+.7)*26+Math.cos(r*.0019)*34-34}function Xo(r){let t=Math.sin(r*.0046)*5.6+Math.sin(r*.0102+1.1)*2.2;if(r>=kr&&r<=Ki){const e=(r-kr)/(Ki-kr);t+=Math.pow(e,1.45)*6.8}return t}function ye(r,t){const n=Wo(r),i=Xo(r),s=-r,o=Wo(r+1),a=Xo(r+1),c=-(r+1),l=Wo(r-1),h=Xo(r-1),u=new A(n,i,s),d=new A(o-n,a-i,c-s).normalize(),f=new A(0,1,0),g=new A().crossVectors(d,f).normalize(),v=new A().crossVectors(g,d).normalize(),m=(o-2*n+l)/1,p=(o-l)/2,x=m/Math.pow(1+p*p,1.5),S=(a-h)/2;return{pos:u,tangent:d,right:g,up:v,curvature:x,slope:S}}function L_(r,t){const e=1-Math.abs(Math.sin(r*.022+Math.cos(t*.018)*1.4)),n=1-Math.abs(Math.sin(r*.055-t*.041+1.7)),i=.5+.5*Math.sin(r*.13+t*.09);return Math.pow(e,1.6)*.55+Math.pow(n,1.8)*.32+i*.13}class I_{constructor(t){this.ctx=t}id=1;root=new Pt;skyGroup;sunsetClouds;car;hoodDash;steerYoke;rainGlassMesh;roofTurret;turretMuzzleLight;empRing;brakeLightMat;underglowLight;sunLight;hemiLight;rimLight;oceanMat;waterNormalTex;rainPoints;rainMat;palmFrondInstanced;palmBaseMatrices=[];flyingTraffic=[];dogfightTracers=[];gunships=[];traffic=[];drones=[];roadblocks=[];barrels=[];bolts=[];sparks=[];convoyGroup;convoyS=1980;convoyGens=[];convoyAlive=!0;sparkGeo=new lt(.16,.16,.58);boltGeo=new lt(.18,.18,1.65);boltMat=new Rt({color:4912383});s=0;lat=0;heading=0;speed=0;slipV=0;jumpY=0;jumpVy=0;wasAirborne=!1;autoPilot=!1;turretFireCd=0;turretShotsFired=0;empCd=0;empWaveTime=-1;empTriggered=0;kills=0;drifting=!1;driftCharge=0;driftBurstTimer=0;driftBurstPower=0;nitro=80;chassisHp=100;invulnTimer=0;shakeTimer=0;shakeIntensity=0;hitstopTimer=0;turretRecoil=0;cockpitSpeedBar;cockpitRadarRing;shockwaves=[];camMode="chase";camPos=new A;camLook=new A;camInitialized=!1;inNeon=!1;completed=!1;radioFlags=new Set;hudThrottle=0;init(){const{scene:t,assets:e,hud:n,controls:i}=this.ctx;t.add(this.root),e.sunsetEnvMap?t.environment=e.sunsetEnvMap:e.envMap&&(t.environment=e.envMap),t.fog=new Ai(3284802,.0021),this.ctx.setBloomStrength(.46),this.skyGroup=ds(t,new A(-55,118,-420),{aurora:!1,moonRadius:48}),t.remove(this.skyGroup),this.buildSunsetCloudLayer(),this.root.add(this.skyGroup),this.hemiLight=new sc(16758144,2503762,1.18),this.root.add(this.hemiLight),this.sunLight=new Rn(16755048,2.5),this.sunLight.position.set(-140,62,-160),this.root.add(this.sunLight),this.rimLight=new Rn(7330047,.9),this.rimLight.position.set(80,48,90),this.root.add(this.rimLight),this.buildRoadAndBarriers(),this.buildCoastalCliffs(),this.buildOcean(),this.buildPalmTrees(),this.buildCoastalShortcutRamp(),this.buildViaductRamp(),this.buildConvoyAndBarrels(),this.buildPatrolGunships(),this.buildEmpTunnel(),this.buildNeonMegacity(),this.buildExtractionPad(),this.buildTrafficAndRoadblocks(),this.buildPursuitDrones(),this.buildRain(),this.buildPlayerCar();const s=ye(0);this.car.root.position.copy(s.pos).addScaledVector(s.up,.55),this.camInitialized=!1,i.setFpsMode(!1),i.setLevelMode(1),n.showGameplay(1),n.setHealth(100),n.setAutoPilotState(!1),n.setCamLabel("chase"),n.setEscapeProgress(0,"SECTOR 1 // SUNSET COLONY COAST"),n.setDriveTelemetry(0,"N",0,this.nitro,"EMP READY [E]"),n.setObjective("DRIVE [W] OR TOGGLE AUTO-DRIVE [P] · BLAST CORP PURSUIT [LMB/F]"),n.showCallout("[ ACT I // 3-SECTOR COLONY HIGHWAY BLITZ ]",2.8),n.showRadio("SMITTY","Engines hot, Pro! Drive manually [W] or hit [P] for Auto-Drive while you man the roof plasma turret [LMB/F] and Pez EMP [E]!",5.8),this.ctx.camera.fov=66,this.ctx.camera.updateProjectionMatrix(),this.exposeDebug()}buildSunsetCloudLayer(){const t=new Ee(560,36,20,0,Math.PI*2,0,Math.PI*.52),e=new Ie({transparent:!0,depthWrite:!1,side:Ue,uniforms:{uOpacity:{value:.72},uWarm:{value:new yt(16748120)},uMagenta:{value:new yt(11944584)},uDark:{value:new yt(2038072)}},vertexShader:["varying vec3 vPos;","void main() {","  vPos = normalize(position);","  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);","}"].join(`
`),fragmentShader:["uniform float uOpacity;","uniform vec3 uWarm;","uniform vec3 uMagenta;","uniform vec3 uDark;","varying vec3 vPos;","void main() {","  float h = vPos.y;","  vec2 uv = vPos.xz / (h + 0.22);","  float c1 = sin(uv.x * 2.1 + cos(uv.y * 1.7)) * cos(uv.y * 2.4 - sin(uv.x * 1.3));","  float c2 = sin(uv.x * 5.2 - uv.y * 3.8) * 0.5 + cos(uv.x * 7.8 + uv.y * 4.5) * 0.5;","  float puff = smoothstep(0.05, 0.82, 0.48 + c1 * 0.36 + c2 * 0.22);","  float band = smoothstep(0.02, 0.16, h) * (1.0 - smoothstep(0.38, 0.72, h));","  vec3 col = mix(uDark, uMagenta, smoothstep(0.2, 0.65, puff));","  col = mix(col, uWarm, smoothstep(0.55, 0.95, puff) * (1.0 - h * 1.4));","  gl_FragColor = vec4(col, puff * band * uOpacity);","}"].join(`
`)});this.sunsetClouds=new B(t,e),this.skyGroup.add(this.sunsetClouds)}exposeDebug(){window.__moonHeistDebug={act:1,getState:()=>({s:Number(this.s.toFixed(2)),lat:Number(this.lat.toFixed(2)),heading:Number(this.heading.toFixed(3)),speedKmh:Math.round(this.speed*3.6),speedMs:Number(this.speed.toFixed(2)),camMode:this.camMode,autoPilot:this.autoPilot,turretShotsFired:this.turretShotsFired,empTriggered:this.empTriggered,kills:this.kills,drifting:this.drifting,inNeon:this.inNeon,sector:this.s<1500?1:this.s<3e3?2:3}),teleport:(t,e=58)=>{this.s=Math.max(0,Math.min(ke-20,t)),this.speed=e,this.lat=0,this.heading=0,this.camInitialized=!1},setCamMode:t=>{this.camMode=t,this.hoodDash.visible=t==="hood",this.roofTurret.visible=t!=="hood",this.ctx.hud.setCamLabel(t)},setAutoPilot:t=>{this.autoPilot=t,this.ctx.hud.setAutoPilotState(t)}}}buildRoadAndBarriers(){const t=u_();t.map.repeat.set(1,1),t.normalMap.repeat.set(1,1),t.roughnessMap.repeat.set(1,1);const e=760,n=[],i=[],s=[],o=[],a=[],c=[],l=[],h=[],u=[],d=[];for(let R=0;R<=e;R++){const D=R/e*ke,N=ye(D),L=D/16,k=N.pos.clone().addScaledVector(N.right,-en),O=N.pos.clone().addScaledVector(N.right,en);n.push(k.x,k.y,k.z),n.push(O.x,O.y,O.z),i.push(N.up.x,N.up.y,N.up.z,N.up.x,N.up.y,N.up.z),s.push(0,L,1,L);const G=k.clone().addScaledVector(N.right,-.35),W=G.clone().addScaledVector(N.up,1.15);a.push(G.x,G.y,G.z,W.x,W.y,W.z);const tt=O.clone().addScaledVector(N.right,.35),it=tt.clone().addScaledVector(N.up,1.15);c.push(tt.x,tt.y,tt.z,it.x,it.y,it.z);const ht=W.clone().addScaledVector(N.right,.08).addScaledVector(N.up,-.18),bt=ht.clone().addScaledVector(N.up,.16);h.push(ht.x,ht.y,ht.z,bt.x,bt.y,bt.z);const Bt=it.clone().addScaledVector(N.right,-.08).addScaledVector(N.up,-.18),Z=Bt.clone().addScaledVector(N.up,.16);if(u.push(Bt.x,Bt.y,Bt.z,Z.x,Z.y,Z.z),R<e){const st=R*2,xt=st+1,ct=st+2,U=st+3;o.push(st,xt,ct,xt,U,ct),l.push(st,ct,xt,xt,ct,U),d.push(st,ct,xt,xt,ct,U)}}const f=new de;f.setAttribute("position",new qt(n,3)),f.setAttribute("normal",new qt(i,3)),f.setAttribute("uv",new qt(s,2)),f.setIndex(o);const g=new rt({map:t.map,normalMap:t.normalMap,normalScale:new at(1.2,1.2),roughnessMap:t.roughnessMap,roughness:.72,metalness:.16,envMapIntensity:.42});this.root.add(new B(f,g));const v=(R,D,N)=>{const L=new de;return L.setAttribute("position",new qt(R,3)),L.setIndex(D),L.computeVertexNormals(),new B(L,N)},m=new rt({color:3884120,roughness:.76,metalness:.25,side:Me}),p=new rt({color:3729663,emissive:2413823,emissiveIntensity:1.4,roughness:.2,side:Me});this.root.add(v(a,l,m)),this.root.add(v(c,l,m)),this.root.add(v(h,d,p)),this.root.add(v(u,d,p));const x=new ue(.14,.2,8.2,8),S=new rt({color:2896968,metalness:.75,roughness:.35}),_=new lt(2.6,.22,.55),C=new rt({color:16765580,emissive:16755276,emissiveIntensity:2,roughness:.2}),T=Math.floor(ke/48),P=new Ls(x,S,T*2),b=new Ls(_,C,T*2),M=new ee;let y=0;for(let R=0;R<T;R++){const D=30+R*48;if(D>_n-12&&D<ze+12)continue;const N=ye(D),L=Math.atan2(-N.tangent.x,-N.tangent.z);for(const k of[-1,1]){const O=N.pos.clone().addScaledVector(N.right,k*(en+1.3));M.position.set(O.x,O.y+4.1,O.z),M.rotation.set(0,L,0),M.updateMatrix(),P.setMatrixAt(y,M.matrix);const G=O.clone().addScaledVector(N.right,-k*1.15);if(M.position.set(G.x,G.y+8.15,G.z),M.updateMatrix(),b.setMatrixAt(y,M.matrix),y++,R%3===0){const W=D>ze?k<0?3729663:16735446:16759412,tt=ts(4.2,8.2,W,D>ze?.16:.11);tt.position.set(G.x,G.y+8.1,G.z),this.root.add(tt)}}}P.count=y,b.count=y,P.instanceMatrix.needsUpdate=!0,b.instanceMatrix.needsUpdate=!0,this.root.add(P,b)}buildCoastalCliffs(){const t=d_();t.map.repeat.set(18,34),t.normalMap.repeat.set(18,34),t.roughnessMap.repeat.set(18,34);const e=new rt({map:t.map,normalMap:t.normalMap,normalScale:new at(1.4,1.4),roughnessMap:t.roughnessMap,roughness:.92,metalness:.04,vertexColors:!0}),n=16,i=200,s=[],o=[],a=[],c=[],l=new yt;for(let m=0;m<=i;m++){const p=-80+m/i*(_n+160),x=ye(p);for(let S=0;S<=n;S++){const _=S/n,C=en+1.5+Math.pow(_,1.45)*235,T=x.pos.clone().addScaledVector(x.right,C),P=L_(T.x,T.z),b=_<.06?-.35+_*4:Math.pow(_,1.15)*(24+P*105)+Math.sin(p*.015)*8*_;T.y=x.pos.y+b-.8,s.push(T.x,T.y,T.z),a.push(_*4,m/8),b<5?l.setHex(9074008):b<22?l.setHex(4938818):b<58?l.setHex(5917774):l.setHex(7232360),o.push(l.r,l.g,l.b)}}for(let m=0;m<i;m++)for(let p=0;p<n;p++){const x=m*(n+1)+p,S=x+1,_=x+(n+1),C=_+1;c.push(x,_,S,S,_,C)}const h=new de;h.setAttribute("position",new qt(s,3)),h.setAttribute("color",new qt(o,3)),h.setAttribute("uv",new qt(a,2)),h.setIndex(c),h.computeVertexNormals(),this.root.add(new B(h,e));const u=6,d=[],f=[],g=[];for(let m=0;m<=i;m++){const p=-80+m/i*(_n+120),x=ye(p);for(let S=0;S<=u;S++){const _=S/u,C=-(en+1+_*44),T=x.pos.clone().addScaledVector(x.right,C);T.y=Ht.lerp(x.pos.y-.6,-15,Math.pow(_,.85)),d.push(T.x,T.y,T.z),l.setHex(_<.35?7299669:10848617),f.push(l.r,l.g,l.b)}}for(let m=0;m<i;m++)for(let p=0;p<u;p++){const x=m*(u+1)+p,S=x+1,_=x+(u+1),C=_+1;g.push(x,S,_,S,C,_)}const v=new de;v.setAttribute("position",new qt(d,3)),v.setAttribute("color",new qt(f,3)),v.setIndex(g),v.computeVertexNormals(),this.root.add(new B(v,new rt({vertexColors:!0,roughness:.94,metalness:.02})))}buildOcean(){this.waterNormalTex=Hh(),this.waterNormalTex.repeat.set(36,90),this.oceanMat=new rt({color:865876,normalMap:this.waterNormalTex,normalScale:new at(.85,.85),roughness:.56,metalness:.14,envMapIntensity:.42});const t=new He(1600,_n+900,1,1);t.rotateX(-Math.PI/2);const e=new B(t,this.oceanMat);e.position.set(-540,-11.5,-1470),this.root.add(e)}buildPalmTrees(){const t=new ue(.16,.34,9.5,7,6),e=t.attributes.position;for(let d=0;d<e.count;d++){const f=e.getY(d)+4.75,g=f/9.5,v=Math.pow(g,1.8)*2.1,m=1+Math.sin(f*5.2)*.05;e.setXYZ(d,e.getX(d)*m+v,f,e.getZ(d)*m)}t.computeVertexNormals();const n=new rt({color:6047283,roughness:.94,metalness:.02}),i=new He(1.25,4.8,2,8);i.rotateX(-Math.PI/2),i.translate(0,0,2.4);const s=i.attributes.position;for(let d=0;d<s.count;d++){const f=s.getZ(d),g=Ht.clamp(f/4.8,0,1),v=Math.sin(Math.pow(g,.72)*Math.PI),m=Math.sin(g*Math.PI*.82)*1.25-Math.pow(g,2.15)*1.85;s.setXYZ(d,s.getX(d)*(.18+v*1.05),m,f)}i.computeVertexNormals();const o=new rt({color:3043904,emissive:795668,emissiveIntensity:.22,roughness:.76,metalness:.04,side:Me}),a=[];for(let d=24;d<_n-40;d+=28){const f=ye(d);for(const g of[-1,1]){if(g<0&&Math.floor(d/28)%3===0)continue;const v=en+3.8+d*7%5,m=f.pos.clone().addScaledVector(f.right,g*v);m.y-=.5,a.push({pos:m,rotY:(g>0?Math.PI:0)+d*1.37%1.4-.7,scale:.85+d*13%10*.045})}}const c=new Ls(t,n,a.length),l=9;this.palmFrondInstanced=new Ls(i,o,a.length*l);const h=new ee;let u=0;a.forEach((d,f)=>{h.position.copy(d.pos),h.rotation.set(0,d.rotY,0),h.scale.setScalar(d.scale),h.updateMatrix(),c.setMatrixAt(f,h.matrix);const g=new A(2.1*d.scale,9.3*d.scale,0).applyAxisAngle(new A(0,1,0),d.rotY).add(d.pos);for(let v=0;v<l;v++){const m=v/l*Math.PI*2+d.rotY;h.position.copy(g),h.rotation.set(-.08+v%3*.12,m,0),h.scale.setScalar(d.scale),h.updateMatrix(),this.palmFrondInstanced.setMatrixAt(u,h.matrix),this.palmBaseMatrices.push(h.matrix.clone()),u++}}),c.instanceMatrix.needsUpdate=!0,this.palmFrondInstanced.instanceMatrix.needsUpdate=!0,this.root.add(c,this.palmFrondInstanced)}buildCoastalShortcutRamp(){const t=new rt({color:1713726,metalness:.78,roughness:.32}),e=new Rt({color:3729663});for(let n=yi;n<=Cs;n+=16){const i=ye(n),s=(n-yi)/(Cs-yi),o=Math.sin(s*Math.PI)*3.8,a=Math.atan2(-i.tangent.x,-i.tangent.z),c=i.pos.clone().addScaledVector(i.right,6.2).addScaledVector(i.up,o+.18),l=new B(new lt(6.2,.32,16.4),t);if(l.position.copy(c),l.rotation.y=a,this.root.add(l),Math.floor(n/16)%2===0){const h=new B(new lt(4.2,.08,3.2),e);h.position.copy(c).addScaledVector(i.up,.2),h.rotation.y=a,this.root.add(h)}}}buildViaductRamp(){const t=new Rt({color:3729663,side:Me});for(let i=kr+8;i<Ki;i+=12){const s=ye(i),o=new B(new He(8.8,1.1),t);o.position.copy(s.pos).addScaledVector(s.up,.16),o.lookAt(o.position.clone().add(s.tangent)),o.rotateX(-Math.PI/2),this.root.add(o)}const e=ye(Ki),n=new B(new sn(en+1,.38,10,24,Math.PI),new rt({color:16758861,emissive:16746520,emissiveIntensity:2,metalness:.7}));n.position.copy(e.pos),n.rotation.y=Math.atan2(-e.tangent.x,-e.tangent.z),this.root.add(n)}buildConvoyAndBarrels(){this.convoyGroup=new Pt;const t=new rt({color:1712176,map:this.ctx.assets.darkMetal.map,normalMap:this.ctx.assets.darkMetal.normalMap,roughness:.36,metalness:.85}),e=new rt({color:16726876,emissive:16720452,emissiveIntensity:2.4}),n=new B(new lt(5.6,3.6,17.5),t);n.position.set(0,2.3,0);const i=new B(new lt(5.2,3.1,5.4),t);i.position.set(0,2,-11.6);const s=new B(new lt(4.6,.55,.3),e);s.position.set(0,2.6,-14.3);const o=new B(new lt(5,.35,.25),e);o.position.set(0,1.8,8.85),this.convoyGroup.add(n,i,s,o);const a=new Pe(1.15,1);for(const u of[-4.2,4.2]){const d=new rt({color:3729663,emissive:3729663,emissiveIntensity:2.8,roughness:.2}),f=new B(a,d);f.position.set(0,4.85,u),this.convoyGroup.add(f),this.convoyGens.push({mesh:f,hp:50,alive:!0})}this.root.add(this.convoyGroup);const c=new ue(.62,.62,1.65,10),l=new rt({color:16739880,emissive:16729104,emissiveIntensity:1.6,roughness:.35,metalness:.6}),h=[-5.8,0,5.8];for(let u=1780;u<4100;u+=210){if(u>_n-50&&u<ze+60)continue;const d=h[Math.floor(u/210)%3],f=ye(u),g=new B(c,l);g.position.copy(f.pos).addScaledVector(f.right,d).addScaledVector(f.up,.85),this.root.add(g),this.barrels.push({mesh:g,s:u,lat:d,alive:!0})}}buildPatrolGunships(){const t=new rt({color:1383212,metalness:.88,roughness:.28}),e=new Rt({color:16722760});[1480,1920,2380,2760,3380,3860].forEach((i,s)=>{const o=new Pt,a=new B(new lt(5.2,1.6,8.8),t),c=new B(new lt(4.6,.35,2.2),t);c.position.set(-4.2,.2,.6);const l=c.clone();l.position.x=4.2;const h=new B(new Ee(.45,8,8),e);h.position.set(0,-.9,-2.5);const u=ts(7.5,28,16722760,.2);u.position.set(0,-.9,-2.5),o.add(a,c,l,h,u),this.root.add(o),this.gunships.push({mesh:o,baseS:i,side:(s%2===0?-1:1)*14,alt:24+s%3*4,phase:s*1.3})})}buildEmpTunnel(){for(let e=0;e<12;e++){const n=_n+e/11*(ze-_n),i=ye(n),s=new B(new sn(en+1.8,.9,10,24,Math.PI),new rt({color:1450558,emissive:e%2===0?3729663:10178047,emissiveIntensity:1.6,metalness:.85,roughness:.25}));s.position.copy(i.pos),s.rotation.y=Math.atan2(-i.tangent.x,-i.tangent.z),this.root.add(s)}}buildNeonMegacity(){const t=f_(),e=new rt({color:725028,emissiveMap:t,emissive:new yt(16777215),emissiveIntensity:1.35,metalness:.72,roughness:.26}),n=new rt({color:395542,emissive:1707576,emissiveIntensity:.35,roughness:.85}),i=[3729663,16732120,10185727,16758861];for(let l=ze+18;l<ke+140;l+=34){const h=ye(l),u=Math.atan2(-h.tangent.x,-h.tangent.z);for(const d of[-1,1]){const f=en+14+l*7%9,g=h.pos.clone().addScaledVector(h.right,d*f);if((Math.floor(l/34)+(d>0?1:0))%2===0){const _=ai("env/cyber-tower");if(_){const C=2.6+l*11%10*.14;_.scale.setScalar(C),_.position.set(g.x,g.y-4,g.z),_.rotation.y=u+(d>0?-Math.PI/2:Math.PI/2),this.root.add(_)}}else{const _=52+l*19%62,C=13+l*5%8,T=new B(new lt(C,_,C),e);T.position.set(g.x,g.y+_*.5-8,g.z),T.rotation.y=u,this.root.add(T)}const v=en+54+l*13%34,m=h.pos.clone().addScaledVector(h.right,d*v),p=95+l*29%115,x=22+l*7%14,S=new B(new lt(x,p,x),Math.floor(l/34)%2===0?e:n);S.position.set(m.x,m.y+p*.5-16,m.z),S.rotation.y=u,this.root.add(S)}if(Math.floor(l/34)%5===0){const d=ai("env/holo-arch");d&&(d.scale.set(2.35,2.2,2.1),d.position.copy(h.pos),d.rotation.y=u,this.root.add(d))}if(Math.floor(l/34)%3===0){const d=Math.floor(l/34)%2===0?-1:1,f=h.pos.clone().addScaledVector(h.right,d*(en+8.5)),g=i[Math.floor(l)%i.length],v=new B(new He(8.8,4.4),new Rt({color:g,transparent:!0,opacity:.72,side:Me}));v.position.set(f.x,f.y+13,f.z),v.rotation.y=u+d*-.45,this.root.add(v)}}const s=new lt(.45,.32,10.5),o=new Rt({color:4912383}),a=new Rt({color:16730836});for(let l=0;l<48;l++){const h=new B(s,l%2===0?o:a);this.root.add(h),this.flyingTraffic.push({mesh:h,baseS:ze+40+Math.random()*(ke-ze-80),side:(l%2===0?-1:1)*(18+Math.random()*44),alt:14+Math.random()*52,speed:48+Math.random()*70,dir:l%2===0?1:-1})}const c=new lt(.32,.32,14);for(let l=0;l<24;l++){const h=l%2===0,u=h?3732735:16730680,d=new B(c,new Rt({color:u}));this.root.add(d),this.dogfightTracers.push({mesh:d,baseS:ze+60+Math.random()*(ke-ze-120),side:(Math.random()-.5)*78,alt:32+Math.random()*44,speed:140+Math.random()*90,dir:h?1:-1,color:u})}}buildExtractionPad(){const t=ye(ke-35),e=new Pt;e.position.copy(t.pos),e.rotation.y=Math.atan2(-t.tangent.x,-t.tangent.z);const n=new B(new Ti(6.5,9.2,32),new Rt({color:3729663,side:Me,transparent:!0,opacity:.85}));n.rotation.x=-Math.PI/2,n.position.y=.2;const i=ts(8.5,42,3729663,.28);i.position.y=42,e.add(n,i),this.root.add(e)}buildTrafficAndRoadblocks(){const t=new lt(2.2,.95,4.6),e=new lt(1.75,.55,2.3),n=new lt(1.9,.16,.12),i=new rt({color:1976386,metalness:.85,roughness:.25}),s=new rt({color:3805774,metalness:.9,roughness:.18}),o=new rt({color:16726876,emissive:16720452,emissiveIntensity:2.2}),a=new rt({color:16755240,emissive:16746513,emissiveIntensity:2.6}),c=[-6.2,0,6.2];for(let d=0;d<8;d++){const f=110+d*48,g=d%2===1,v=new Pt,m=x_();if(m)v.add(m);else{const p=new B(t,g?s:i);p.position.y=.55;const x=new B(e,g?s:i);x.position.set(0,1.2,-.2);const S=new B(n,g?a:o);S.position.set(0,.7,2.32),v.add(p,x,S)}this.root.add(v),this.traffic.push({mesh:v,s:f,lat:c[d%3],speed:g?36+d%3*5:22+d%4*4,nearMissed:!1,isRival:g,hp:g?35:999,alive:!0,weavePhase:d*1.4})}const l=[520,1280,2480,3360,3780,4160],h=new rt({color:16726876,emissive:16720452,emissiveIntensity:2.2,roughness:.25}),u=new Rt({color:16726876,transparent:!0,opacity:.36,side:Me});l.forEach((d,f)=>{const g=ye(d),v=[-1,0,1][f%3],m=new Pt;m.position.copy(g.pos),m.rotation.y=Math.atan2(-g.tangent.x,-g.tangent.z);const p=new B(new He(en*1.85,2.6),u.clone());p.position.y=1.45,m.add(p);for(const x of[-1,0,1]){if(x===v)continue;const S=new B(new lt(5.8,1.35,1.1),h);S.position.set(x*6.4,.72,0),m.add(S)}this.root.add(m),this.roadblocks.push({mesh:m,laserGate:p,s:d,openLane:v,passed:!1,hacked:!1})})}buildPursuitDrones(){[{sOffset:24,latOffset:-5.8,alt:3.4,sectorMin:180,sectorMax:1450},{sOffset:30,latOffset:5.8,alt:4,sectorMin:420,sectorMax:1480},{sOffset:26,latOffset:-6,alt:3.8,sectorMin:1750,sectorMax:2880},{sOffset:32,latOffset:5.6,alt:4.4,sectorMin:1900,sectorMax:2900},{sOffset:25,latOffset:-5.6,alt:3.6,sectorMin:3150,sectorMax:4380},{sOffset:31,latOffset:6,alt:4.2,sectorMin:3300,sectorMax:4400}].forEach((e,n)=>{const i=new Pt,s=Ws();if(s)s.scale.setScalar(1.35),i.add(s);else{const a=new B(new Pe(1.15,1),new rt({color:2239556,metalness:.85,roughness:.25})),c=new B(new Ee(.45,10,10),new Rt({color:16726876}));c.position.z=.85,i.add(a,c)}const o=new B(new ue(.08,.14,24,6),new Rt({color:16755251,transparent:!0,opacity:.72}));o.rotation.x=Math.PI/2,o.position.z=12,o.visible=!1,i.add(o),i.visible=!1,this.root.add(i),this.drones.push({mesh:i,sOffset:e.sOffset,latOffset:e.latOffset,alt:e.alt,hp:30,alive:!0,sectorMin:e.sectorMin,sectorMax:e.sectorMax,beamMesh:o,beamTimer:1.8+n*.6,beamPhase:n*1.1,stunTimer:0})})}buildRain(){const e=new Float32Array(2460);for(let i=0;i<820;i++)e[i*3]=(Math.random()-.5)*48,e[i*3+1]=Math.random()*24,e[i*3+2]=(Math.random()-.5)*65;const n=new de;n.setAttribute("position",new ve(e,3)),this.rainMat=new ps({color:11196671,map:Zr(),size:.34,transparent:!0,opacity:0,depthWrite:!1}),this.rainPoints=new Ys(n,this.rainMat),this.root.add(this.rainPoints)}buildPlayerCar(){this.car=lc(this.ctx.assets),this.root.add(this.car.root),this.brakeLightMat=new rt({color:16720452,emissive:16716083,emissiveIntensity:.6,roughness:.2});const t=new B(new lt(1.85,.14,.08),this.brakeLightMat);t.position.set(0,.86,2.38),this.car.root.add(t),this.underglowLight=new Ve(3729663,12,12,1.5),this.underglowLight.position.set(0,.25,.2),this.car.root.add(this.underglowLight);const e=new Gs(14677759,26,72,Math.PI*.25,.55,1.2);e.position.set(-.75,.8,-2.1);const n=new ee;n.position.set(-1.1,0,-26),this.car.root.add(e,n),e.target=n;const i=new Gs(14677759,26,72,Math.PI*.25,.55,1.2);i.position.set(.75,.8,-2.1);const s=new ee;s.position.set(1.1,0,-26),this.car.root.add(i,s),i.target=s,this.roofTurret=new Pt;const o=new rt({color:1581624,metalness:.88,roughness:.24}),a=new Rt({color:3729663}),c=new B(new ue(.32,.4,.22,10),o),l=new B(new ue(.055,.065,1.15,8),o);l.rotation.x=Math.PI/2,l.position.set(-.14,.08,-.58);const h=l.clone();h.position.x=.14;const u=new B(new lt(.36,.06,.14),a);u.position.set(0,.08,-1.16),this.roofTurret.add(c,l,h,u),this.roofTurret.position.set(0,1.38,-.18),this.car.root.add(this.roofTurret),this.turretMuzzleLight=new Ve(3729663,0,14,1.6),this.turretMuzzleLight.position.set(0,1.5,-1.5),this.car.root.add(this.turretMuzzleLight),this.empRing=new B(new Ti(.8,1.45,36),new Rt({color:3729663,side:Me,transparent:!0,opacity:.88})),this.empRing.rotation.x=-Math.PI/2,this.empRing.position.y=.65,this.empRing.visible=!1,this.car.root.add(this.empRing),this.hoodDash=new Pt;const d=new rt({color:725018,map:this.ctx.assets.darkMetal.map,roughness:.42,metalness:.78}),f=new Rt({color:3729663,transparent:!0,opacity:.85}),g=new Rt({color:16758861,transparent:!0,opacity:.85}),v=new B(new lt(1.92,.14,.62),d);v.position.set(0,.86,-.82);const m=new B(new lt(1.76,.012,.025),f);m.position.set(0,.935,-1.08);const p=new lt(.055,.78,.07),x=new B(p,d);x.position.set(-.92,1.32,-.82),x.rotation.set(.36,0,-.18);const S=new B(p,d);S.position.set(.92,1.32,-.82),S.rotation.set(.36,0,.18);const _=new B(new He(.56,.065),new Rt({color:464936,transparent:!0,opacity:.78}));_.position.set(0,.965,-.92),_.rotation.x=-.25,this.cockpitSpeedBar=new B(new He(.46,.018),f),this.cockpitSpeedBar.position.set(0,.968,-.915),this.cockpitSpeedBar.rotation.x=-.25,this.cockpitRadarRing=new B(new Ti(.024,.036,20),g),this.cockpitRadarRing.position.set(-.42,.965,-.91),this.cockpitRadarRing.rotation.set(-.25,.2,0),this.steerYoke=new Pt,this.steerYoke.position.set(0,.92,-.62);const C=new B(new lt(.44,.038,.04),d),T=new B(new lt(.045,.13,.045),d);T.position.set(-.2,.045,0);const P=T.clone();P.position.x=.2;const b=new B(new lt(.2,.014,.044),f);b.position.set(0,.014,0),this.steerYoke.add(C,T,P,b),this.rainGlassMesh=new B(new He(1.78,.62),new Rt({color:8050943,transparent:!0,opacity:0,depthWrite:!1})),this.rainGlassMesh.position.set(0,1.32,-.78),this.rainGlassMesh.rotation.x=.36,this.hoodDash.add(v,m,x,S,_,this.cockpitSpeedBar,this.cockpitRadarRing,this.steerYoke,this.rainGlassMesh),this.hoodDash.position.set(0,.32,-.76),this.hoodDash.visible=!1,this.car.root.add(this.hoodDash)}spawnSpark(t,e,n){if(this.sparks.length>90)return;const i=new Rt({color:n,transparent:!0,opacity:.95}),s=new B(this.sparkGeo,i);s.position.copy(t),this.root.add(s),this.sparks.push({mesh:s,vel:e,life:.36,maxLife:.36})}spawnExplosion(t,e=16746547,n=18){for(let s=0;s<n;s++){const o=new A((Math.random()-.5)*28,4+Math.random()*18,(Math.random()-.5)*28);this.spawnSpark(t,o,s%3===0?3729663:e)}const i=new B(new Ti(.5,1.15,24),new Rt({color:e,side:Me,transparent:!0,opacity:.9}));i.position.copy(t),i.rotation.x=-Math.PI/2,this.root.add(i),this.shockwaves.push({mesh:i,life:.42}),this.hitstopTimer=Math.max(this.hitstopTimer,.035),this.shakeTimer=Math.max(this.shakeTimer,.24),this.shakeIntensity=Math.max(this.shakeIntensity,.45),this.ctx.audio.playExplosion()}fireRoofTurret(t,e){this.turretFireCd=.14,this.turretShotsFired++,this.turretMuzzleLight.intensity=18,this.turretRecoil=.28,this.ctx.audio.playPlasmaShot();const n=t.clone().addScaledVector(e.up,1.45).addScaledVector(e.tangent,1.8);let i=e.tangent.clone(),s=null,o=115;for(const c of this.drones){if(!c.alive||!c.mesh.visible)continue;const l=c.mesh.position.distanceTo(n);l<o&&(o=l,s=c.mesh.position.clone())}if(this.convoyAlive)for(const c of this.convoyGens){if(!c.alive)continue;const l=new A;c.mesh.getWorldPosition(l);const h=l.distanceTo(n);h<o&&(o=h,s=l)}for(const c of this.barrels){if(!c.alive)continue;const l=c.mesh.position.distanceTo(n);l<o&&c.s>this.s+6&&(o=l,s=c.mesh.position.clone())}for(const c of this.traffic){if(!c.isRival||!c.alive||c.s<this.s+5)continue;const l=c.mesh.position.distanceTo(n);l<o&&(o=l,s=c.mesh.position.clone().add(new A(0,.8,0)))}s&&(i=s.sub(n).normalize());const a=new B(this.boltGeo,this.boltMat);a.position.copy(n),a.lookAt(n.clone().add(i)),this.root.add(a),this.bolts.push({mesh:a,vel:i.multiplyScalar(185+this.speed),life:.9})}triggerPezEmp(t){if(this.empCd>0)return;this.empCd=7,this.empWaveTime=.01,this.empTriggered++,this.empRing.visible=!0,this.empRing.scale.setScalar(1),this.ctx.audio.playPezPing(),this.ctx.audio.playSonicBoom(),this.shakeTimer=.25,this.shakeIntensity=.55;let e=0;for(const n of this.drones)!n.alive||!n.mesh.visible||n.mesh.position.distanceTo(t)<68&&(n.hp-=35,n.stunTimer=3,e++,n.hp<=0&&(n.alive=!1,n.mesh.visible=!1,this.kills++,this.nitro=Math.min(100,this.nitro+22),this.spawnExplosion(n.mesh.position,3729663,16)));for(const n of this.roadblocks)!n.hacked&&Math.abs(n.s-this.s)<95&&(n.hacked=!0,n.passed=!0,n.mesh.visible=!1,this.nitro=Math.min(100,this.nitro+25),e++,this.spawnExplosion(n.mesh.position,3729663,14));if(this.convoyAlive&&Math.abs(this.convoyS-this.s)<75){for(const n of this.convoyGens)if(n.alive&&(n.hp-=30,e++,n.hp<=0)){n.alive=!1,n.mesh.visible=!1;const i=new A;n.mesh.getWorldPosition(i),this.spawnExplosion(i,16755251,20)}this.convoyGens.every(n=>!n.alive)&&(this.convoyAlive=!1,this.kills+=3,this.nitro=100,this.ctx.hud.showCallout("[ CORP CONVOY DISABLED! +FULL NITRO ]",2.4))}this.ctx.hud.showCallout(e>0?"[ PEZ EMP SHOCKWAVE // "+e+" TARGETS HACKED ]":"[ PEZ EMP SHOCKWAVE DEPLOYED ]",1.8)}update(t,e){if(this.completed)return;if(this.hitstopTimer>0){this.hitstopTimer-=t;return}const{controls:n,hud:i,audio:s,camera:o,scene:a,assets:c}=this.ctx;n.consumeCamToggle()&&(this.camMode=this.camMode==="chase"?"hood":"chase",this.hoodDash.visible=this.camMode==="hood",this.roofTurret.visible=this.camMode!=="hood",i.setCamLabel(this.camMode),i.showCallout(this.camMode==="hood"?"[ 3D COCKPIT CAM ]":"[ CHASE CAM ]",1.3)),n.consumeAutoPilotToggle()&&(this.autoPilot=!this.autoPilot,i.setAutoPilotState(this.autoPilot),i.showCallout(this.autoPilot?"[ AUTO-DRIVE ON // SMITTY AT THE WHEEL ]":"[ MANUAL DRIVING ENGAGED ]",1.8),this.autoPilot&&i.showRadio("SMITTY","Got the wheel, Pro! Focus on the roof plasma turret [LMB/F] and Pez EMP [E]!",3.6));let l=n.gas,h=n.brake,u=n.moveX,d=n.boost;if(this.autoPilot){let U=0;this.s>yi-40&&this.s<Cs+10&&(U=6.2);for(const ut of this.roadblocks)if(!ut.passed&&!ut.hacked&&ut.s>this.s&&ut.s-this.s<140){U=ut.openLane*6.2;break}for(const ut of this.traffic)ut.alive!==!1&&ut.s>this.s+2&&ut.s-this.s<58&&Math.abs(ut.lat-U)<3.4&&(U=ut.lat>0?-5.8:5.8);const j=U-this.lat;u=Ht.clamp(j*.24-this.heading*1.4,-.92,.92),l=this.speed<68,h=!1,n.moveX!==0&&(u=n.moveX)}const f=d&&this.nitro>1&&this.speed>4;this.driftBurstTimer>0&&(this.driftBurstTimer=Math.max(0,this.driftBurstTimer-t)),this.invulnTimer>0&&(this.invulnTimer=Math.max(0,this.invulnTimer-t)),this.shakeTimer>0&&(this.shakeTimer=Math.max(0,this.shakeTimer-t)),this.turretFireCd>0&&(this.turretFireCd=Math.max(0,this.turretFireCd-t)),this.empCd>0&&(this.empCd=Math.max(0,this.empCd-t)),this.turretMuzzleLight.intensity>.1&&(this.turretMuzzleLight.intensity=Math.max(0,this.turretMuzzleLight.intensity-t*140));const g=88,v=120,m=this.driftBurstTimer>0?this.driftBurstPower*16:0,p=(f?v:g)+m;if(l){const U=(f?64:40)+(this.driftBurstTimer>0?28:0);this.speed+=U*t}else if(h)this.speed>1.5?this.speed=Math.max(0,this.speed-68*t):this.speed=Math.max(-16,this.speed-18*t);else if(Math.abs(this.speed)<.35)this.speed=0;else{const U=(8.5+Math.abs(this.speed)*.14)*t;this.speed=this.speed>0?Math.max(0,this.speed-U):Math.min(0,this.speed+U)}if(this.speed>p&&(this.speed=Ht.lerp(this.speed,p,Math.min(1,t*3.5))),f?this.nitro=Math.max(0,this.nitro-26*t):this.nitro=Math.min(100,this.nitro+(l?4.8:1.8)*t),!this.autoPilot&&n.drift&&this.speed>18&&Math.abs(u)>.12&&this.jumpY<=.05)this.drifting=!0,this.driftCharge=Math.min(3,this.driftCharge+t*1.15);else{if(this.drifting&&this.driftCharge>=.75){const U=this.driftCharge>=2.6?3:this.driftCharge>=1.65?2:1;this.driftBurstPower=U*.65,this.driftBurstTimer=.65+U*.3,this.nitro=Math.min(100,this.nitro+U*10),s.playBoost(),i.showCallout(U===3?"[ TIER 3 SUPER-DRIFT! ]":"[ DRIFT BOOST T"+U+" ]",1.2)}this.drifting=!1,this.driftCharge=Math.max(0,this.driftCharge-t*3.5)}const S=ye(this.s),_=Math.min(1,Math.abs(this.speed)/26),C=this.drifting?2.55:1.95,T=this.speed>=0?1:-1;this.heading+=u*C*_*T*t,this.heading-=S.curvature*this.speed*.38*t;const P=this.drifting?1.5:3.6;this.heading=Ht.lerp(this.heading,0,Math.min(1,t*P)),this.heading=Ht.clamp(this.heading,-.68,.68);const b=this.speed*Math.cos(this.heading)*t,M=this.speed*Math.sin(this.heading)*t;this.drifting?this.slipV=Ht.lerp(this.slipV,u*6.5,Math.min(1,t*6)):this.slipV=Ht.lerp(this.slipV,0,Math.min(1,t*9)),this.s=Math.max(0,Math.min(ke-5,this.s+b)),this.lat+=M+this.slipV*t;const y=en-1.65;(this.lat<-y||this.lat>y)&&(this.lat=Ht.clamp(this.lat,-y,y),this.heading*=.35,Math.abs(this.speed)>15&&(this.speed*=.94,this.shakeTimer=Math.max(this.shakeTimer,.12),this.shakeIntensity=.25));let R=0;if(this.s>=yi&&this.s<=Cs&&this.lat>3){const U=(this.s-yi)/(Cs-yi);R=Math.sin(U*Math.PI)*3.8+.3,this.speed=Math.min(v,this.speed+24*t),this.nitro=Math.min(100,this.nitro+12*t)}this.s>=Ki-3&&this.s<=Ki+6&&this.jumpY<=.1&&this.speed>32&&(this.jumpVy=12.5+this.speed*.085,s.playBoost(),i.showCallout("[ VIADUCT AIRTIME! ]",1.5)),(this.jumpY>0||this.jumpVy>0)&&(this.jumpY+=this.jumpVy*t,this.jumpVy-=26*t,this.jumpY<=0&&(this.jumpY=0,this.wasAirborne&&(this.shakeTimer=.25,this.shakeIntensity=.45,s.playHit()),this.jumpVy=0),this.wasAirborne=this.jumpY>.35);const D=ye(this.s),N=.52+Math.sin(e*5.4)*.07,L=D.pos.clone().addScaledVector(D.right,this.lat).addScaledVector(D.up,N+this.jumpY+R);this.car.root.position.copy(L);const k=Math.atan2(-D.tangent.x,-D.tangent.z),O=this.drifting?-u*.24:0,G=-u*.22*_+(this.drifting?-u*.14:0),W=(l?.035:h?-.045:0)+Math.atan(D.slope)+Ht.clamp(this.jumpVy*.015,-.22,.25);if(this.car.root.rotation.order="YXZ",this.car.root.rotation.set(W,k-this.heading+O,G),this.steerYoke.rotation.z=Ht.lerp(this.steerYoke.rotation.z,-u*.58,Math.min(1,t*10)),this.turretRecoil=Ht.lerp(this.turretRecoil,0,Math.min(1,t*14)),this.roofTurret.position.z=-.18+this.turretRecoil,this.cockpitSpeedBar&&(this.cockpitSpeedBar.scale.x=Math.max(.08,Math.min(1,Math.abs(this.speed)/95))),this.cockpitRadarRing){const U=.75+Math.sin(e*6)*.35;this.cockpitRadarRing.scale.setScalar(U)}for(let U=this.shockwaves.length-1;U>=0;U--){const j=this.shockwaves[U];j.life-=t,j.mesh.scale.addScalar(t*34),j.mesh.material.opacity=Math.max(0,j.life/.42),j.life<=0&&(this.root.remove(j.mesh),j.mesh.geometry.dispose(),j.mesh.material.dispose(),this.shockwaves.splice(U,1))}if(n.fire&&this.turretFireCd<=0&&this.fireRoofTurret(L,D),n.consumeEmp()&&this.triggerPezEmp(L),this.empWaveTime>=0){this.empWaveTime+=t;const U=1+this.empWaveTime*48;this.empRing.scale.setScalar(U),this.empRing.material.opacity=Math.max(0,.9-this.empWaveTime*1.4),this.empWaveTime>.68&&(this.empWaveTime=-1,this.empRing.visible=!1)}this.brakeLightMat.emissiveIntensity=h?3.8:.7;const tt=f||this.driftBurstTimer>0?1.85:l?1.05:.28;for(const U of this.car.nitroFlames)U.scale.set(1,.8+Math.random()*.35,tt);if(this.underglowLight.color.setHex(this.driftCharge>=2.6?16755251:f?10185727:3729663),this.drifting&&Math.random()<.75){const U=this.driftCharge>=2.6?16758861:3729663,j=L.clone().addScaledVector(D.tangent,-2.1).addScaledVector(D.up,-.3),ut=D.tangent.clone().multiplyScalar(-12).addScaledVector(D.right,-u*6+(Math.random()-.5)*4).add(new A(0,3+Math.random()*4,0));this.spawnSpark(j,ut,U)}s.updateEngine(!0,Math.min(1,Math.abs(this.speed)/g),f,"car");const it=Ht.smoothstep(this.s,1250,2900),ht=Ht.smoothstep(this.s,_n,ze);ht>.5&&!this.inNeon?(this.inNeon=!0,c.envMap&&(a.environment=c.envMap),i.showCallout("[ EMP PORTAL // 2051 NEON MEGACITY ]",2.2),i.showRadio("PEZ","Grid jump complete! Watch out—Corp aerial dogfights overhead and laser gates ahead!",4.8)):ht<=.5&&this.inNeon&&(this.inNeon=!1,c.sunsetEnvMap&&(a.environment=c.sunsetEnvMap));const bt=new yt(3547204).lerp(new yt(1774902),it).lerp(new yt(395804),ht);a.fog.color.copy(bt),a.fog.density=Ht.lerp(.002,.0031,ht),this.sunLight.intensity=Ht.lerp(2.5,.55,Math.max(it*.55,ht)),this.sunLight.color.setHex(16755048).lerp(new yt(7059711),ht),this.hemiLight.intensity=Ht.lerp(1.18,.8,ht),this.rainMat.opacity=ht*.72,this.rainGlassMesh.material.opacity=ht*.08;const Bt=this.sunsetClouds.material;if(Bt.uniforms.uOpacity.value=(1-ht)*.72,ht>.05){const U=this.rainPoints.geometry.attributes.position.array;for(let j=0;j<U.length;j+=3)U[j+1]-=t*36,U[j+1]<0&&(U[j+1]=24);this.rainPoints.geometry.attributes.position.needsUpdate=!0,this.rainPoints.position.set(L.x,L.y-2,L.z)}if(this.waterNormalTex.offset.x+=t*.04,this.waterNormalTex.offset.y+=t*.07,this.s<_n+100&&this.palmBaseMatrices.length>0){const U=Math.sin(e*2.1)*.055,j=new Ut,ut=new Ut().makeRotationX(U);for(let ft=0;ft<this.palmBaseMatrices.length;ft++)j.copy(this.palmBaseMatrices[ft]).multiply(ut),this.palmFrondInstanced.setMatrixAt(ft,j);this.palmFrondInstanced.instanceMatrix.needsUpdate=!0}for(const U of this.flyingTraffic){U.baseS+=U.dir*U.speed*t,U.baseS>ke&&(U.baseS=ze+40),U.baseS<ze+40&&(U.baseS=ke);const j=ye(U.baseS);U.mesh.position.copy(j.pos).addScaledVector(j.right,U.side).addScaledVector(j.up,U.alt),U.mesh.rotation.y=Math.atan2(-j.tangent.x,-j.tangent.z)}for(const U of this.dogfightTracers){U.baseS+=U.dir*U.speed*t,U.baseS>ke&&(U.baseS=ze+60),U.baseS<ze+60&&(U.baseS=ke);const j=ye(U.baseS);U.mesh.position.copy(j.pos).addScaledVector(j.right,U.side).addScaledVector(j.up,U.alt),U.mesh.rotation.y=Math.atan2(-j.tangent.x,-j.tangent.z)+U.dir*.14,this.inNeon&&Math.random()<.004&&Math.abs(U.baseS-this.s)<220&&this.spawnSpark(U.mesh.position,new A(0,6,0),16755251)}for(const U of this.gunships){const j=ye(U.baseS),ut=Math.sin(e*1.4+U.phase)*10;U.mesh.position.copy(j.pos).addScaledVector(j.right,U.side+ut).addScaledVector(j.up,U.alt+Math.sin(e*2+U.phase)*1.5),U.mesh.rotation.y=Math.atan2(-j.tangent.x,-j.tangent.z)}if(this.convoyAlive){this.s>1750&&this.convoyS<2820&&(this.convoyS+=Math.min(54,Math.max(28,this.speed*.86))*t);const U=ye(this.convoyS);this.convoyGroup.position.copy(U.pos).addScaledVector(U.right,-1.8),this.convoyGroup.rotation.y=Math.atan2(-U.tangent.x,-U.tangent.z);for(const j of this.convoyGens)j.alive&&(j.mesh.rotation.y+=t*3.2)}for(const U of this.drones){if(!U.alive)continue;const j=this.s>=U.sectorMin&&this.s<=U.sectorMax;if(U.mesh.visible=j,!j)continue;U.stunTimer>0&&(U.stunTimer-=t);const ut=Math.min(ke-30,this.s+U.sOffset),ft=ye(ut),zt=Math.sin(e*2.2+U.beamPhase)*2.4;U.mesh.position.copy(ft.pos).addScaledVector(ft.right,U.latOffset+zt).addScaledVector(ft.up,U.alt+Math.cos(e*3+U.beamPhase)*.65),U.mesh.lookAt(L),U.stunTimer<=0?(U.beamTimer-=t,U.beamTimer<1.2&&U.beamTimer>0?(U.beamMesh.visible=!0,U.beamMesh.material.color.setHex(U.beamTimer<.35?16720452:16755251)):U.beamTimer<=0?(U.beamMesh.visible=!1,U.beamTimer=3.2,Math.abs(this.lat-U.latOffset)<3.4&&this.invulnTimer<=0&&!this.autoPilot&&(this.chassisHp=Math.max(15,this.chassisHp-8),this.invulnTimer=.7,this.shakeTimer=.18,this.shakeIntensity=.4,s.playHit(),i.setHealth(this.chassisHp))):U.beamMesh.visible=!1):U.beamMesh.visible=!1}for(let U=this.bolts.length-1;U>=0;U--){const j=this.bolts[U];j.life-=t,j.mesh.position.addScaledVector(j.vel,t);let ut=!1;for(const ft of this.drones)if(!(!ft.alive||!ft.mesh.visible)&&j.mesh.position.distanceTo(ft.mesh.position)<3.2){ft.hp-=16,ut=!0,this.spawnSpark(j.mesh.position,new A(0,6,0),3729663),ft.hp<=0&&(ft.alive=!1,ft.mesh.visible=!1,this.kills++,this.nitro=Math.min(100,this.nitro+20),this.spawnExplosion(ft.mesh.position,16742195,18),i.showCallout("[ CORP DRONE DOWN +NITRO ]",1.2));break}if(!ut&&this.convoyAlive)for(const ft of this.convoyGens){if(!ft.alive)continue;const zt=new A;if(ft.mesh.getWorldPosition(zt),j.mesh.position.distanceTo(zt)<3.4){ft.hp-=14,ut=!0,this.spawnSpark(zt,new A(0,8,0),3729663),ft.hp<=0&&(ft.alive=!1,ft.mesh.visible=!1,this.spawnExplosion(zt,16755251,22),i.showCallout("[ CONVOY SHIELD GENERATOR DESTROYED! ]",1.6),this.convoyGens.every(pe=>!pe.alive)&&(this.convoyAlive=!1,this.kills+=3,this.nitro=100,i.showCallout("[ CORP CONVOY DISABLED! +FULL NITRO ]",2.2)));break}}if(!ut){for(const ft of this.barrels)if(ft.alive&&j.mesh.position.distanceTo(ft.mesh.position)<2.8){ft.alive=!1,ft.mesh.visible=!1,ut=!0,this.nitro=Math.min(100,this.nitro+12),this.spawnExplosion(ft.mesh.position,16733457,20),i.showCallout("[ PLASMA BARREL DETONATED! ]",1.1);break}}if(!ut){for(const ft of this.traffic)if(!(!ft.isRival||!ft.alive)&&j.mesh.position.distanceTo(ft.mesh.position)<3){ft.hp=(ft.hp??35)-15,ut=!0,this.spawnSpark(j.mesh.position,new A(0,5,0),16755251),ft.hp<=0&&(ft.alive=!1,ft.mesh.visible=!1,this.kills++,this.nitro=Math.min(100,this.nitro+18),this.spawnExplosion(ft.mesh.position,16737843,16),i.showCallout("[ RIVAL INTERCEPTOR WRECKED! ]",1.2));break}}(ut||j.life<=0)&&(this.root.remove(j.mesh),this.bolts.splice(U,1))}for(const U of this.traffic){if(U.alive===!1)continue;U.s+=U.speed*t,(U.s<this.s-45||U.s>this.s+380)&&(U.s=Math.min(ke-60,this.s+95+Math.random()*195),U.nearMissed=!1),U.isRival&&U.weavePhase!==void 0&&(U.lat=Math.sin(e*.9+U.weavePhase)*6.2);const j=ye(U.s);U.mesh.position.copy(j.pos).addScaledVector(j.right,U.lat),U.mesh.rotation.y=Math.atan2(-j.tangent.x,-j.tangent.z);const ut=Math.abs(U.s-this.s),ft=Math.abs(U.lat-this.lat);ut<3.8&&ft<2.25&&this.jumpY+R<1.8&&this.invulnTimer<=0?(this.speed*=.55,this.chassisHp=Math.max(10,this.chassisHp-12),this.invulnTimer=.9,this.shakeTimer=.3,this.shakeIntensity=.65,s.playHit(),i.setHealth(this.chassisHp),i.showCallout("[ COLLISION! ]",1)):!U.nearMissed&&ut<5&&ft>=2.25&&ft<4.4&&this.speed>34&&(U.nearMissed=!0,this.nitro=Math.min(100,this.nitro+12),i.showCallout("[ NEAR MISS +NITRO ]",.95))}for(const U of this.roadblocks)!U.passed&&!U.hacked&&Math.abs(U.s-this.s)<2.5&&this.jumpY+R<1.8&&((this.lat<-3.1?-1:this.lat>3.1?1:0)!==U.openLane&&this.invulnTimer<=0?(this.speed*=.48,this.chassisHp=Math.max(10,this.chassisHp-14),this.invulnTimer=1,this.shakeTimer=.32,this.shakeIntensity=.8,s.playHit(),i.setHealth(this.chassisHp),i.showCallout("[ LASER GATE HIT! PRESS [E] TO EMP-HACK ]",1.4)):(this.nitro=Math.min(100,this.nitro+15),i.showCallout("[ CLEAN THREAD +NITRO ]",1)),U.passed=!0);for(let U=this.sparks.length-1;U>=0;U--){const j=this.sparks[U];j.life-=t,j.mesh.position.addScaledVector(j.vel,t),j.vel.y-=18*t,j.mesh.material.opacity=Math.max(0,j.life/j.maxLife),j.life<=0&&(this.root.remove(j.mesh),j.mesh.material.dispose(),this.sparks.splice(U,1))}const Z=this.shakeTimer>0?(Math.random()-.5)*this.shakeIntensity:0,st=this.shakeTimer>0?(Math.random()-.5)*this.shakeIntensity:0;if(this.camMode==="chase"){const U=8.4+(f||this.driftBurstTimer>0?1.8:0)+this.speed/g*1.1,j=this.drifting?-u*2.1:-u*.65,ut=L.clone().addScaledVector(D.tangent,-U).addScaledVector(D.right,j).addScaledVector(D.up,3.25),ft=L.clone().addScaledVector(D.tangent,18).addScaledVector(D.up,1.3);this.camInitialized?(this.camPos.lerp(ut,Math.min(1,t*8.5)),this.camLook.lerp(ft,Math.min(1,t*11))):(this.camPos.copy(ut),this.camLook.copy(ft),this.camInitialized=!0),o.position.copy(this.camPos),o.position.x+=Z,o.position.y+=st,o.lookAt(this.camLook)}else{const U=new A(0,0,-1).applyEuler(this.car.root.rotation),j=new A(0,1,0).applyEuler(this.car.root.rotation),ut=L.clone().addScaledVector(j,1.66).addScaledVector(U,.88);o.position.copy(ut),o.position.x+=Z*.3,o.position.y+=st*.3,o.lookAt(ut.clone().addScaledVector(U,48).addScaledVector(j,-1.35))}const xt=(this.camMode==="hood"?74:66)+Math.abs(this.speed)/g*10+(f||this.driftBurstTimer>0?8:0);o.fov=Ht.lerp(o.fov,xt,Math.min(1,t*6)),o.updateProjectionMatrix(),this.skyGroup.position.set(L.x,L.y*.18,L.z);const ct=this.speed*3.6;if(i.setSpeedLines(Math.max(0,(ct-210)/180)),this.hudThrottle+=t,this.hudThrottle>=.05){this.hudThrottle=0;const U=this.s/ke*100,j=this.s<1500?"SECTOR 1 // SUNSET COLONY COAST":this.s<_n?"SECTOR 2 // DUSK VIADUCT & CONVOY":this.s<ze?"EMP PORTAL TUNNEL":"SECTOR 3 // 2051 NEON MEGACITY BLITZ";i.setEscapeProgress(U,j);const ut=this.speed<-.5?"R":this.speed<1.2?"N":String(Math.min(6,Math.max(1,Math.ceil(ct/340*6)))),ft=Math.min(100,Math.abs(ct)/360*100),zt=this.driftCharge>=2.6?"DRIFT T3!":this.autoPilot?"AUTO-PILOT":this.empCd<=0?"EMP READY [E]":"EMP "+Math.ceil(this.empCd)+"S";i.setDriveTelemetry(ct,ut,ft,this.nitro,zt)}this.s>560&&!this.radioFlags.has("shortcut")&&(this.radioFlags.add("shortcut"),i.showRadio("CHARRHOLEMUE","Elevated coastal shortcut on the right lane! Hit those cyan boost pads!",4.4)),this.s>1540&&!this.radioFlags.has("convoy")&&(this.radioFlags.add("convoy"),i.showRadio("CHEK","Corp Heavy Convoy ahead past the viaduct jump! Blast its roof shield generators or hit [E] EMP!",4.8)),this.s>2800&&!this.radioFlags.has("emp")&&(this.radioFlags.add("emp"),i.showRadio("SMITTY","EMP tunnel dead ahead! Ready for the 2051 neon megacity drop!",4.2)),this.s>3950&&!this.radioFlags.has("extract")&&(this.radioFlags.add("extract"),i.showRadio("PRO","Arctic extraction beacon in sight—full throttle to the Ice Lab!",4)),this.s>=ke-12&&(this.completed=!0,i.showCallout("[ EXTRACTION COMPLETE // ENTERING ARCTIC ICE LAB ]",2),setTimeout(()=>this.ctx.onLevelComplete(2),900))}dispose(){this.ctx.scene.remove(this.root),this.sparkGeo.dispose(),this.boltGeo.dispose()}}class D_{constructor(t){this.ctx=t}id=2;root=new Pt;player;vaultMech;vaultGlass;snowPoints;relays=[];drones=[];bolts=[];particles=[];playerPos=new A(0,0,20);playerYaw=0;health=100;fireCd=0;dashCd=0;dashTimer=0;dashDir=new A;pezCd=0;vaultOpen=!1;completed=!1;relaysDown=0;stage=1;gateGroup;gateNode;gateOpen=!1;gateNodeHp=45;turrets=[];pickups=[];railBeams=[];shockRings=[];railCd=0;railShotsFired=0;dropship;dropshipSpawned=!1;dropshipDropDone=!1;enforcer;enforcerRing;enforcerBeam;enforcerActive=!1;enforcerAlive=!0;enforcerHp=220;enforcerMaxHp=220;enforcerFireCd=2;yaw=0;pitch=0;viewmodel=null;rifle=null;rifleBase=new A(.24,-.24,-.52);recoilSlide=null;muzzleFlash;muzzleLight;muzzleLocal=new A(.24,-.2,-1.2);pezEmitter;pezFlash=0;pezPortrait=!1;flashTimer=0;recoil=0;bobPhase=0;shotPulse=0;hitMarkerTimer=0;damageFlash=0;raycaster=new Rf;reticleEl=document.getElementById("hud-reticle");hitMarkerEl=document.getElementById("hud-hitmarker");boltGeo=new Ee(.18,8,8);playerBoltMat=new Rt({color:3729663});enemyBoltMat=new Rt({color:16729173});sparkGeo=new Pe(.18,0);init(){const{scene:t,assets:e,hud:n,audio:i}=this.ctx;t.add(this.root),e.envMap&&(t.environment=e.envMap),t.fog=new Ai(463654,.0115),this.ctx.setBloomStrength(.54);const s=new sc(9425663,1451586,1.05),o=new Rn(14216959,2.2);o.position.set(18,42,16);const a=new Rn(5429503,.9);a.position.set(-22,18,-32),this.root.add(s,o,a);const c=ds(t,new A(0,82,-260),{aurora:!0,moonRadius:44});t.remove(c),this.root.add(c);const l=zh();l.map.repeat.set(14,14),l.normalMap.repeat.set(14,14),l.roughnessMap.repeat.set(14,14);const h=new He(180,180,64,64);h.rotateX(-Math.PI/2);const u=h.attributes.position;for(let L=0;L<u.count;L++){const k=u.getX(L),O=u.getZ(L),G=Math.max(0,Math.abs(k)-15.5,O<-36?-36-O:0,O>26?O-26:0),W=G>0?Math.min(9.5,G*.24)*(.65+.35*Math.sin(k*.16)*Math.cos(O*.14)):Math.sin(k*.35)*Math.cos(O*.32)*.04;u.setY(L,W)}h.computeVertexNormals();const d=new rt({color:13954303,map:l.map,normalMap:l.normalMap,normalScale:new at(1.25,1.25),roughnessMap:l.roughnessMap,roughness:.58,metalness:.18}),f=new B(h,d);this.root.add(f);const g=new rt({color:2506595,roughness:.78,metalness:.12,flatShading:!0}),v=new rt({color:12246015,roughness:.65,metalness:.08,flatShading:!0});for(let L=0;L<24;L++){const k=L/24*Math.PI*2,O=74+L%3*14,G=24+L*19%28,W=16+L*7%10,tt=Math.cos(k)*O,it=Math.sin(k)*O-10,ht=new B(new wn(W,G,7),L%2===0?g:v);ht.position.set(tt,G*.42,it),ht.rotation.y=L*.8,this.root.add(ht)}const m=lc(e);m.root.position.set(-5.8,0,24.5),m.root.rotation.y=-.35,this.root.add(m.root);const p=new rt({color:1780034,map:e.darkMetal.map,normalMap:e.darkMetal.normalMap,metalness:.82,roughness:.3}),x=new rt({color:5107967,emissive:2545919,emissiveIntensity:2}),S=new rt({color:2767961,metalness:.65,roughness:.42});for(const L of[-1,1]){for(let O=12;O>=-26;O-=9.5){const G=new B(new lt(2.6,8.8,2.4),p);G.position.set(L*16.4,4.2,O),G.rotation.z=L*.12,this.root.add(G);const W=new B(new lt(.32,6.2,.38),x);W.position.set(L*14.9,4,O),this.root.add(W);const tt=new B(new lt(1.4,3.2,7.6),p);tt.position.set(L*16.8,1.6,O-4.75),this.root.add(tt)}const k=new Ve(5431551,18,26,1.5);k.position.set(L*13.5,8.4,-6),this.root.add(k)}const _=[[-6.2,.7,9.5],[6.8,.7,7.2],[-5.5,.7,-5.5],[5.8,.7,-8.5]];for(const[L,k,O]of _){const G=new B(new lt(2.4,1.4,1.3),S);G.position.set(L,k,O),G.rotation.y=L>0?-.18:.18;const W=new B(new lt(2.44,.12,1.34),x);W.position.set(L,k+.45,O),W.rotation.y=G.rotation.y,this.root.add(G,W)}const C=ai("env/ice-lab-bunker");if(C){C.scale.setScalar(1.62),C.position.set(0,0,-47),this.root.add(C);for(const L of[-1,1]){const k=ai("env/ice-lab-bunker");if(!k)break;k.scale.setScalar(1.18),k.rotation.y=L<0?Math.PI/2:-Math.PI/2,k.position.set(L*33,0,-10),this.root.add(k)}}const T=new B(new ue(5.6,6.4,.55,24),p);T.position.set(0,.27,-28),this.root.add(T);const P=new B(new sn(5.2,.16,10,32),new rt({color:11893759,emissive:10180095,emissiveIntensity:3}));P.rotation.x=Math.PI/2,P.position.set(0,.56,-28),this.root.add(P),this.vaultMech=Jr(e),this.vaultMech.root.position.set(0,.55,-28),this.vaultMech.setFlightPose(0,!1,0),this.root.add(this.vaultMech.root);const b=new Ve(12088575,34,26,1.3);b.position.set(0,6.5,-24.5),this.root.add(b),this.vaultGlass=new B(new lt(14,8,.45),new rt({color:5434623,emissive:1886463,emissiveIntensity:1.35,transparent:!0,opacity:.36,roughness:.12,metalness:.65})),this.vaultGlass.position.set(0,4,-20.5),this.root.add(this.vaultGlass);const M=[[-10.5,0,5],[10.5,0,-2],[0,0,-13]];for(const[L,k,O]of M)this.createRelay(new A(L,k,O));[[-8,2.4,-2],[8,2.4,4],[-5,2.6,-11],[6,2.6,-14]].forEach(([L,k,O],G)=>{this.createDrone(new A(L,k,O),G*1.5)});const R=750,D=new Float32Array(R*3);for(let L=0;L<R;L++)D[L*3]=(Math.random()-.5)*68,D[L*3+1]=Math.random()*24,D[L*3+2]=(Math.random()-.5)*76-8;const N=new de;N.setAttribute("position",new ve(D,3)),this.snowPoints=new Ys(N,new ps({map:Zr(),color:14480639,size:.48,transparent:!0,opacity:.78,depthWrite:!1,blending:Kn})),this.root.add(this.snowPoints),this.player=g_(e),this.player.root.position.copy(this.playerPos),this.player.root.visible=!1,this.root.add(this.player.root),this.applyGlbProps(),this.buildViewmodel(),this.buildV4RaidStages(),i.setArcticWind(!0),n.showGameplay(2),n.setHealth(100),n.setObjective("DISABLE FAILSAFE RELAYS (0/3) · REACH PURPLE SHELL"),n.showCallout("[ BREAK INTO THE ICE LAB ]",2),n.showRadio("CHARRHOLEMUÉ","Ooh, icy! Blast those 3 failsafe relays or tap PEZ to scramble them—then grab the purple suit!",4.8),this.ctx.camera.fov=74,this.ctx.camera.rotation.order="YXZ",this.ctx.camera.updateProjectionMatrix(),this.ctx.controls.setFpsMode(!0),this.reticleEl.classList.add("fps"),n.setObjective("DISABLE FAILSAFE RELAYS (0/3) · REACH PURPLE SHELL"),this.updateFpsCamera(0,0,!1)}applyGlbProps(){for(const e of this.drones){const n=Ws();if(!n)break;e.mesh.traverse(i=>{i.isMesh&&(i.visible=!1)}),n.scale.setScalar(1),e.mesh.add(n)}const t=M_();t&&(t.position.set(0,0,-28),this.root.add(t))}buildViewmodel(){const t=this.ctx.camera;t.parent!==this.ctx.scene&&this.ctx.scene.add(t);const e=new Pt;e.name="FPSViewmodel",t.add(e),this.viewmodel=e;const n=S_();if(n){n.scale.setScalar(.62),n.position.set(0,0,0),e.add(n),this.rifle=n,this.recoilSlide=qe(n,"RecoilSlide"),e.updateMatrixWorld(!0);const c=qe(n,"Muzzle");if(c){const l=new A;c.getWorldPosition(l),e.worldToLocal(l),this.muzzleLocal.copy(l)}else{const l=new En().setFromObject(n),h=l.getCenter(new A);e.worldToLocal(h);const u=e.worldToLocal(l.min.clone());this.muzzleLocal.set(h.x,h.y,u.z)}}else{const c=new Pt,l=new B(new lt(.08,.1,.5),new rt({color:1711140,metalness:.9,roughness:.3})),h=new B(new lt(.02,.02,.4),new Rt({color:3729663}));h.position.set(.045,0,0),c.add(l,h),e.add(c),this.rifle=c,this.muzzleLocal.set(0,0,-.3)}this.layoutViewmodel();const i=new Ve(12576511,1.6,3,1.2);i.position.set(.3,.35,.2),e.add(i),this.muzzleFlash=new B(new Pe(.07,0),new Rt({color:10483967,transparent:!0,opacity:.95})),this.muzzleFlash.position.copy(this.muzzleLocal),this.muzzleFlash.visible=!1,e.add(this.muzzleFlash),this.muzzleLight=new Ve(3729663,0,7,1.5),this.muzzleLight.position.copy(this.muzzleLocal).add(new A(0,0,-.05)),e.add(this.muzzleLight);const s=new Pt,o=new B(new lt(.09,.07,.16),new rt({color:2234940,metalness:.7,roughness:.35})),a=new B(new Ee(.035,14,10),new rt({color:6221567,emissive:3729663,emissiveIntensity:3.2}));a.position.set(0,.035,-.07),s.add(o,a),s.position.set(-.26,-.27,-.48),s.rotation.set(.25,.35,-.2),t.add(s),this.pezEmitter=s}layoutViewmodel(){this.ctx.camera.aspect<.8?(this.rifleBase.set(.035,-.27,-.74),this.viewmodel?.scale.setScalar(.56),this.pezPortrait=!0):(this.rifleBase.set(.24,-.24,-.52),this.viewmodel?.scale.setScalar(1)),this.viewmodel&&this.viewmodel.position.lengthSq()===0&&this.viewmodel.position.copy(this.rifleBase)}updateFpsCamera(t,e,n){const{camera:i,controls:s}=this.ctx,o=s.consumeLook();this.yaw-=o.dx*.0024,this.pitch-=o.dy*.0022,this.yaw-=s.keyTurn()*t*2.2,this.pitch+=s.keyPitch()*t*1.6,this.pitch=Ht.clamp(this.pitch,-1.2,1.2);const a=n?1:0;n&&(this.bobPhase+=t*11);const c=Math.sin(this.bobPhase*2)*.025*a,l=Math.cos(this.bobPhase)*.018*a;if(i.position.set(this.playerPos.x,1.72+c*.6,this.playerPos.z),i.rotation.set(this.pitch,this.yaw,0),this.viewmodel){const h=this.viewmodel;this.recoil=Math.max(0,this.recoil-t*6);const u=Math.sin(e*1.6)*.004;this.layoutViewmodel(),h.position.set(this.rifleBase.x+l-o.dx*4e-4,this.rifleBase.y+c+u,this.rifleBase.z+this.recoil*.09),h.rotation.set(this.recoil*.22,.02+o.dx*6e-4,-l*.8),this.recoilSlide&&(this.recoilSlide.position.y=0)}if(this.pezEmitter){this.pezFlash=Math.max(0,this.pezFlash-t*2.2);const h=this.ctx.camera.aspect<.8;this.pezEmitter.position.set(h?-.105:-.26,(h?-.1:-.27)+c-this.pezFlash*.05,(h?-.42:-.48)-this.pezFlash*.06),this.pezEmitter.scale.setScalar((1+this.pezFlash*.25)*(this.pezPortrait&&this.ctx.camera.aspect<.8?.55:1))}this.flashTimer>0?(this.flashTimer-=t,this.muzzleFlash.visible=this.flashTimer>0,this.muzzleFlash.rotation.z+=t*30,this.muzzleLight.intensity=Math.max(0,this.flashTimer/.06)*9):(this.muzzleFlash.visible=!1,this.muzzleLight.intensity=0),this.shotPulse>0&&(this.shotPulse-=t,this.shotPulse<=0&&this.reticleEl.classList.remove("shot")),this.hitMarkerTimer>0&&(this.hitMarkerTimer-=t,this.hitMarkerTimer<=0&&this.hitMarkerEl.classList.add("hidden"))}showHitMarker(t){this.hitMarkerEl.classList.remove("hidden"),this.hitMarkerEl.classList.toggle("kill",t),this.hitMarkerTimer=.16}aimFromCrosshair(){const t=this.ctx.camera;t.updateMatrixWorld(!0),this.raycaster.setFromCamera(new at(0,0),t),this.raycaster.far=90;const e=[];for(const s of this.drones)s.alive&&e.push(s.mesh);for(const s of this.relays)s.destroyed||e.push(s.group);for(const s of this.turrets)s.alive&&e.push(s.group);!this.gateOpen&&this.gateNode&&e.push(this.gateNode),this.enforcerActive&&this.enforcerAlive&&this.enforcer&&e.push(this.enforcer),!this.vaultOpen&&this.vaultGlass.visible&&e.push(this.vaultGlass);const n=this.raycaster.intersectObjects(e,!0),i=new A;if(t.getWorldDirection(i),n.length>0){const s=n[0];let o=s.object,a=null,c=null,l=null,h=!1,u=!1,d=!1;for(;o;){for(const f of this.drones)f.alive&&f.mesh===o&&(a=f);for(const f of this.relays)!f.destroyed&&f.group===o&&(c=f);for(const f of this.turrets)f.alive&&f.group===o&&(l=f);o===this.gateNode&&(h=!0),o===this.enforcer&&(u=!0),o===this.vaultGlass&&(d=!0),o=o.parent}return{point:s.point.clone(),drone:a,relay:c,turret:l,gateHit:h,enforcerHit:u,glass:d}}return{point:t.position.clone().addScaledVector(i,60),drone:null,relay:null,turret:null,gateHit:!1,enforcerHit:!1,glass:!1}}createRelay(t){const e=new Pt;e.position.copy(t);const n=new B(new ue(1,1.3,1,8),new rt({color:1977156,metalness:.82,roughness:.3}));n.position.y=.5,e.add(n);const i=new B(new Pe(.95,1),new rt({color:16734764,emissive:16726808,emissiveIntensity:3}));i.position.y=2.2,e.add(i);const s=new Ve(16733474,8,12);s.position.y=2.4,e.add(s);const o=ai("env/ice-pillar-relay");if(o){n.visible=!1,i.visible=!1,o.scale.setScalar(.8),o.rotation.y=Math.atan2(-t.x,20-t.z),e.add(o),e.userData.relayGlb=o;const a=new B(new lt(2.6,7,2.6),new Rt({visible:!1}));a.position.y=3.5,e.add(a)}this.root.add(e),this.relays.push({group:e,core:i,pos:t,hp:50,maxHp:50,destroyed:!1})}createDrone(t,e){const n=new Pt;n.position.copy(t);const i=new B(new Pe(.75,1),new rt({color:2108224,metalness:.88,roughness:.25})),s=new B(new Ee(.28,10,10),new Rt({color:16724821}));s.position.z=.65,n.add(i,s),this.root.add(n),this.drones.push({mesh:n,origin:t.clone(),hp:35,alive:!0,fireCd:1.4+Math.random(),phase:e})}spawnBurst(t,e,n=14){const i=new Rt({color:e});for(let s=0;s<n;s++){const o=new B(this.sparkGeo,i);o.position.copy(t),this.root.add(o),this.particles.push({mesh:o,vel:new A((Math.random()-.5)*11,2+Math.random()*8,(Math.random()-.5)*11),life:.45+Math.random()*.35})}}findBestTarget(){let t=null,e=26;for(const n of this.drones){if(!n.alive)continue;const i=n.mesh.position.distanceTo(this.playerPos);i<e&&(e=i,t=n.mesh.position.clone())}for(const n of this.relays){if(n.destroyed)continue;const i=n.pos.clone().add(new A(0,2,0)),s=i.distanceTo(this.playerPos);s<e&&(e=s,t=i)}return t}shootPlayerBolt(){const t=this.aimFromCrosshair(),e=new A;this.viewmodel?(this.viewmodel.updateMatrixWorld(!0),e.copy(this.muzzleLocal),this.viewmodel.localToWorld(e)):this.ctx.camera.getWorldPosition(e);const n=t.point.clone().sub(e),i=n.length();n.normalize();const s=new B(this.boltGeo,this.playerBoltMat);if(s.scale.set(.7,.7,3.2),s.position.copy(e),s.lookAt(t.point),this.root.add(s),this.bolts.push({mesh:s,vel:n.multiplyScalar(95),friendly:!0,life:Math.max(.05,i/95)}),this.ctx.audio.playPlasmaShot(),this.recoil=1,this.flashTimer=.06,this.muzzleFlash.visible=!0,this.muzzleFlash.scale.setScalar(.8+Math.random()*.6),this.shotPulse=.08,this.reticleEl.classList.add("shot"),this.pitch=Math.min(1.2,this.pitch+.008),t.drone){const o=t.drone.alive;this.damageDrone(t.drone,18),this.showHitMarker(o&&!t.drone.alive),s.userData.registered=!0}else if(t.relay){const o=t.relay.destroyed;this.damageRelay(t.relay,18),this.showHitMarker(t.relay.destroyed&&!o),s.userData.registered=!0}else if(t.turret){const o=t.turret.alive;this.damageTurret(t.turret,18),this.showHitMarker(!t.turret.alive&&o),s.userData.registered=!0}else t.gateHit?(this.damageGateNode(20),this.showHitMarker(this.gateOpen),s.userData.registered=!0):t.enforcerHit?(this.damageEnforcer(16),this.showHitMarker(!this.enforcerAlive),s.userData.registered=!0):t.glass&&(this.spawnBurst(t.point,5434623,6),this.showHitMarker(!1),s.userData.registered=!0)}triggerPezHack(){if(!(this.pezCd>0)){this.pezCd=4.5,this.ctx.audio.playPezPing(),this.ctx.hud.showCallout("[ PEZ QUANTUM PULSE ]",1.5),this.spawnBurst(this.playerPos.clone().add(new A(0,1.8,0)),3729663,20);for(const t of this.relays)!t.destroyed&&t.pos.distanceTo(this.playerPos)<18&&this.damageRelay(t,34);for(const t of this.drones)t.alive&&t.mesh.position.distanceTo(this.playerPos)<18&&this.damageDrone(t,25)}}damageRelay(t,e){if(!t.destroyed&&(t.hp-=e,this.spawnBurst(t.pos.clone().add(new A(0,2.2,0)),16746547,8),t.hp<=0)){t.destroyed=!0,t.core.visible=!1;const n=t.group.userData.relayGlb;n&&n.traverse(i=>{const s=i;if(!s.isMesh)return;const a=(Array.isArray(s.material)?s.material:[s.material]).map(c=>{const l=c.clone();return l.isMeshStandardMaterial&&l.emissive&&l.emissive.getHex()!==0&&(l.emissiveIntensity=.05),l});s.material=Array.isArray(s.material)?a:a[0]}),this.relaysDown++,this.ctx.audio.playRelayDown(),this.spawnBurst(t.pos.clone().add(new A(0,2.2,0)),3729663,22),this.relaysDown<3?(this.ctx.hud.setObjective("DISABLE FAILSAFE RELAYS ("+this.relaysDown+"/3) · REACH PURPLE SHELL"),this.ctx.hud.showCallout("[ RELAY "+this.relaysDown+"/3 CRACKED ]",1.6),this.relaysDown===1?(this.spawnDropshipWave(),this.ctx.hud.showRadio("PEZ","Corp Drop-Ship incoming overhead! Two more relays to drop the Cryo Vault shield!",4.2)):this.relaysDown===2&&this.ctx.hud.showRadio("CHEK","CMON MAN! One relay left—watch out for the Vault security!",3.8)):this.startStage3Enforcer()}}damageDrone(t,e){t.alive&&(t.hp-=e,this.spawnBurst(t.mesh.position,16733491,8),t.hp<=0&&(t.alive=!1,t.mesh.visible=!1,this.ctx.audio.playExplosion(),this.spawnBurst(t.mesh.position,16750899,18),Math.random()<.55&&this.spawnHealthPickup(t.mesh.position)))}openCryoVault(){this.vaultOpen=!0,this.vaultGlass.visible=!1,this.ctx.audio.playExplosion(),this.spawnBurst(new A(0,4,-20.5),5434623,32),this.ctx.hud.showCallout("[ CRYO VAULT BREACHED ]",2.4),this.ctx.hud.setObjective("ENTER CRYO VAULT · CLAIM THE PURPLE SHELL"),this.ctx.hud.showRadio("PRO","Cryo-glass is down! Heading straight for the purple mech shell!",4)}update(t,e){const{controls:n,camera:i,hud:s}=this.ctx;if(this.completed)return;this.fireCd>0&&(this.fireCd-=t),this.railCd>0&&(this.railCd-=t),this.dashCd>0&&(this.dashCd-=t),this.pezCd>0&&(this.pezCd-=t);const o=new A(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),a=new A(Math.cos(this.yaw),0,-Math.sin(this.yaw)),c=new A().addScaledVector(a,n.moveX).addScaledVector(o,n.moveY),l=c.lengthSq()>.02;l&&c.normalize(),n.consumeDash()&&this.dashCd<=0&&(this.dashCd=1.1,this.dashTimer=.22,this.dashDir.copy(l?c:o),this.ctx.audio.playBoost(),this.spawnBurst(this.playerPos.clone().add(new A(0,1,0)),3729663,8)),n.consumePezPulse()&&(this.pezFlash=1,this.triggerPezHack());const h=this.dashTimer>0?24:9.5;this.dashTimer>0?(this.dashTimer-=t,this.playerPos.addScaledVector(this.dashDir,h*t)):l&&this.playerPos.addScaledVector(c,h*t),this.playerPos.x=Ht.clamp(this.playerPos.x,-12.5,12.5);const u=this.gateOpen?this.vaultOpen?-27.5:-19:10.5;this.playerPos.z=Ht.clamp(this.playerPos.z,u,26),n.fire&&this.fireCd<=0&&(this.fireCd=.19,this.shootPlayerBolt()),n.consumeAltFire()&&this.railCd<=0&&this.fireChargedRailShot(),!this.gateOpen&&n.consumeInteract()&&this.playerPos.z<16.5&&this.damageGateNode(999),this.updateV4RaidSystems(t,e),this.player.root.position.copy(this.playerPos),this.player.root.rotation.y=this.playerYaw;const d=l?Math.sin(e*12)*.65:0;this.player.leftLeg.rotation.x=d,this.player.rightLeg.rotation.x=-d,this.player.leftArm.rotation.x=-d*.6,this.player.rightArm.rotation.x=n.fire?-1.1:d*.4,this.player.pezOrb.position.set(-.65+Math.cos(e*3)*.15,1.88+Math.sin(e*4)*.14,.15+Math.sin(e*3)*.15),this.player.pezOrb.rotation.y+=t*3,this.vaultMech.root.rotation.y=Math.sin(e*.6)*.4;for(const v of this.relays)!v.destroyed&&!v.group.userData.relayGlb&&(v.core.rotation.y+=t*2.2,v.core.position.y=2.2+Math.sin(e*4)*.15);for(const v of this.drones)if(v.alive&&(v.mesh.position.x=v.origin.x+Math.sin(e*1.4+v.phase)*3.5,v.mesh.position.y=v.origin.y+Math.sin(e*2.6+v.phase)*.4,v.mesh.lookAt(this.playerPos.x,1.4,this.playerPos.z),v.fireCd-=t,v.fireCd<=0&&v.mesh.position.distanceTo(this.playerPos)<24)){v.fireCd=2.1+Math.random()*.8;const m=this.playerPos.clone().add(new A(0,1.1,0)).sub(v.mesh.position).normalize(),p=new B(this.boltGeo,this.enemyBoltMat);p.position.copy(v.mesh.position),this.root.add(p),this.bolts.push({mesh:p,vel:m.multiplyScalar(18),friendly:!1,life:2})}for(let v=this.bolts.length-1;v>=0;v--){const m=this.bolts[v];m.life-=t,m.mesh.position.addScaledVector(m.vel,t);let p=m.life<=0;if(!(m.friendly&&m.mesh.userData.registered))if(m.friendly){for(const x of this.relays)if(!x.destroyed&&m.mesh.position.distanceTo(x.pos.clone().add(new A(0,2,0)))<1.8){this.damageRelay(x,18),p=!0;break}if(!p){for(const x of this.drones)if(x.alive&&m.mesh.position.distanceTo(x.mesh.position)<1.35){this.damageDrone(x,18),p=!0;break}}}else m.mesh.position.distanceTo(this.playerPos.clone().add(new A(0,1.1,0)))<1.1&&this.dashTimer<=0&&(this.health=Math.max(20,this.health-9),s.setHealth(this.health),this.ctx.audio.playHit(),p=!0);p&&(this.root.remove(m.mesh),this.bolts.splice(v,1))}for(let v=this.particles.length-1;v>=0;v--){const m=this.particles[v];m.life-=t,m.vel.y-=18*t,m.mesh.position.addScaledVector(m.vel,t),m.mesh.scale.setScalar(Math.max(.01,m.life*1.4)),m.life<=0&&(this.root.remove(m.mesh),this.particles.splice(v,1))}const f=this.snowPoints.geometry.getAttribute("position");for(let v=0;v<f.count;v++){let m=f.getY(v)-t*3.2;m<0&&(m=22),f.setY(v,m)}f.needsUpdate=!0;const g=this.playerPos.distanceTo(new A(0,0,-28));this.vaultOpen&&g<6.5?(s.showPrompt("[E] / TAP TO SUIT UP — VESPER-09",()=>this.completeLevel()),(n.consumeInteract()||g<2.6)&&this.completeLevel()):(s.hidePrompt(),n.consumeInteract()),this.updateFpsCamera(t,e,l||this.dashTimer>0)}completeLevel(){this.completed||(this.completed=!0,this.ctx.hud.hidePrompt(),this.ctx.audio.stopLoops(),this.ctx.onLevelComplete(3))}buildV4RaidStages(){for(const g of[-1,1])for(const v of[14,-4,-18]){const m=ts(5.5,11.5,9234687,.14);m.position.set(g*12.6,11.2,v),m.rotation.z=g*.24,this.root.add(m)}this.gateGroup=new Pt,this.gateGroup.position.set(0,0,9);const t=new rt({color:1713726,metalness:.85,roughness:.28});for(const g of[-12.2,12.2]){const v=new B(new lt(.9,4.8,.9),t);v.position.set(g,2.4,0),this.gateGroup.add(v)}const e=new Rt({color:16730216}),n=new Rt({color:16720452,transparent:!0,opacity:.32,blending:Kn,depthWrite:!1});for(const g of[.95,1.85,2.75,3.65]){const v=new B(new ue(.055,.055,24.2,8),e);v.rotation.z=Math.PI/2,v.position.y=g;const m=new B(new ue(.18,.18,24.2,8),n);m.rotation.z=Math.PI/2,m.position.y=g,this.gateGroup.add(v,m)}this.gateNode=new B(new Pe(.75,1),new rt({color:16755251,emissive:16737809,emissiveIntensity:3.2})),this.gateNode.position.set(0,3.1,.4),this.gateGroup.add(this.gateNode),this.root.add(this.gateGroup);const i=new rt({color:1977156,metalness:.85,roughness:.28}),s=new Rt({color:16724821});for(const g of[-6.8,6.8]){const v=new Pt;v.position.set(g,0,11.5);const m=new B(new ue(.9,1.15,1.2,8),i);m.position.y=.6;const p=new B(new lt(1.1,.75,1.35),i);p.position.y=1.55;const x=new B(new Ee(.26,8,8),s);x.position.set(0,1.55,.7),v.add(m,p,x),this.root.add(v),this.turrets.push({group:v,hp:45,alive:!0,fireCd:1.8})}this.dropship=new Pt;const o=new rt({color:1317932,metalness:.88,roughness:.25}),a=new B(new lt(7.2,2.4,12),o),c=new B(new lt(5.5,.55,3.6),o);c.position.set(-5.8,.2,.8);const l=c.clone();l.position.x=5.8;const h=ts(6,22,16726876,.22);h.position.set(-3.2,-1.2,-2.5);const u=ts(6,22,3729663,.22);u.position.set(3.2,-1.2,-2.5),this.dropship.add(a,c,l,h,u),this.dropship.position.set(0,32,-48),this.dropship.visible=!1,this.root.add(this.dropship),this.enforcer=new Pt;const d=Ws();if(d)d.scale.setScalar(2.6),this.enforcer.add(d);else{const g=new B(new Pe(2.1,1),new rt({color:1582398,metalness:.9,roughness:.22}));this.enforcer.add(g)}this.enforcerRing=new B(new sn(2.6,.24,10,24),new rt({color:3729663,emissive:3729663,emissiveIntensity:2.8}));const f=new B(new Ee(.95,14,14),new rt({color:16733474,emissive:16724736,emissiveIntensity:3.4}));f.position.z=1.1,this.enforcerBeam=new B(new ue(.18,.28,28,8),new Rt({color:5108991,transparent:!0,opacity:.8})),this.enforcerBeam.rotation.x=Math.PI/2,this.enforcerBeam.position.z=14,this.enforcerBeam.visible=!1,this.enforcer.add(this.enforcerRing,f,this.enforcerBeam),this.enforcer.position.set(0,3.6,-15.5),this.enforcer.visible=!1,this.root.add(this.enforcer),window.__moonHeistDebug={act:2,getState:()=>({stage:this.stage,gateOpen:this.gateOpen,relaysDown:this.relaysDown,railShotsFired:this.railShotsFired,enforcerActive:this.enforcerActive,enforcerAlive:this.enforcerAlive,health:this.health})}}fireChargedRailShot(){this.railCd=1.15,this.railShotsFired++,this.recoil=Math.min(1,this.recoil+1),this.flashTimer=.08,this.muzzleFlash.visible=!0,this.muzzleLight.intensity=22,this.ctx.audio.playSonicBoom();const t=this.aimFromCrosshair(),e=this.muzzleLocal.clone();this.ctx.camera.localToWorld(e);const n=e.distanceTo(t.point),i=new ue(.08,.14,n,8);i.rotateX(Math.PI/2);const s=new Rt({color:5437183,transparent:!0,opacity:.95}),o=new B(i,s);if(o.position.copy(e).lerp(t.point,.5),o.lookAt(t.point),this.root.add(o),this.railBeams.push({mesh:o,life:.34}),this.spawnBurst(t.point,5437183,16),t.drone){const a=t.drone.alive;this.damageDrone(t.drone,60),this.showHitMarker(!t.drone.alive&&a)}else if(t.relay){const a=t.relay.destroyed;this.damageRelay(t.relay,42),this.showHitMarker(t.relay.destroyed&&!a)}else if(t.turret){const a=t.turret.alive;this.damageTurret(t.turret,55),this.showHitMarker(!t.turret.alive&&a)}else t.gateHit?(this.damageGateNode(50),this.showHitMarker(this.gateOpen)):t.enforcerHit&&(this.damageEnforcer(48),this.showHitMarker(!this.enforcerAlive))}damageGateNode(t){this.gateOpen||(this.gateNodeHp-=t,this.spawnBurst(this.gateNode.getWorldPosition(new A),16755251,12),this.gateNodeHp<=0&&(this.gateOpen=!0,this.stage=2,this.gateGroup.visible=!1,this.spawnShockRing(new A(0,1.5,9),16737826),this.spawnBurst(new A(0,2.2,9),16746547,28),this.ctx.audio.playExplosion(),this.ctx.hud.showCallout("[ PERIMETER BREACHED // STAGE 2: RELAY COURTYARD ]",2.2),this.ctx.hud.setObjective("STAGE 2 // DISABLE 3 FAILSAFE RELAYS (0/3) · RMB/Q CHARGED RAIL"),this.ctx.hud.showRadio("PRO","Security gate is down! Moving into the courtyard to knock out the 3 failsafe relays!",4)))}damageTurret(t,e){t.alive&&(t.hp-=e,this.spawnBurst(t.group.position.clone().add(new A(0,1.5,0)),16742195,8),t.hp<=0&&(t.alive=!1,t.group.visible=!1,this.ctx.audio.playExplosion(),this.spawnHealthPickup(t.group.position.clone().add(new A(0,.8,0)))))}spawnDropshipWave(){this.dropshipSpawned||(this.dropshipSpawned=!0,this.dropship.visible=!0,this.ctx.hud.showCallout("[ CORP DROP-SHIP REINFORCEMENTS INBOUND! ]",2.2))}startStage3Enforcer(){this.stage=3,this.enforcerActive=!0,this.enforcer.visible=!0,this.ctx.audio.playSonicBoom(),this.ctx.hud.setBoss(!0,100,"[ CRYO VAULT GUARDIAN // HIT CORE WITH RAIL [RMB/Q] ]","HEAVY CRYO ENFORCER // ICE LAB MINI-BOSS"),this.ctx.hud.showCallout("[ STAGE 3 // HEAVY CRYO ENFORCER ENGAGED! ]",2.5),this.ctx.hud.setObjective("STAGE 3 // DEFEAT HEAVY CRYO ENFORCER TO UNLOCK VAULT"),this.ctx.hud.showRadio("SMITTY","Big cryo-mech blocking the vault door! Hit it with your Charged Rail Shot [RMB / Q]!",4.5)}damageEnforcer(t){if(!this.enforcerActive||!this.enforcerAlive)return;this.enforcerHp=Math.max(0,this.enforcerHp-t),this.spawnBurst(this.enforcer.position,3729663,10);const e=this.enforcerHp/this.enforcerMaxHp*100;this.ctx.hud.setBoss(!0,e,"[ CRYO ENFORCER INTEGRITY "+Math.round(e)+"% ]"),this.enforcerHp<=0&&(this.enforcerAlive=!1,this.enforcer.visible=!1,this.ctx.hud.setBoss(!1),this.ctx.audio.playExplosion(),this.spawnShockRing(this.enforcer.position,3729663),this.spawnShockRing(this.enforcer.position.clone().add(new A(0,1,0)),16742178),this.spawnBurst(this.enforcer.position,16755251,36),this.openCryoVault())}spawnShockRing(t,e){const n=new B(new Ti(.4,.95,24),new Rt({color:e,side:Me,transparent:!0,opacity:.9}));n.position.copy(t),n.rotation.x=-Math.PI/2,this.root.add(n),this.shockRings.push({mesh:n,life:.45})}spawnHealthPickup(t){const e=new B(new lt(.7,.7,.7),new rt({color:3735466,emissive:1629576,emissiveIntensity:2.2}));e.position.set(t.x,.75,t.z),this.root.add(e),this.pickups.push({mesh:e,alive:!0})}updateV4RaidSystems(t,e){!this.gateOpen&&this.gateNode&&(this.gateNode.rotation.y+=t*3);for(const n of this.turrets)if(n.alive&&(n.group.lookAt(this.playerPos.x,0,this.playerPos.z),n.fireCd-=t,n.fireCd<=0&&n.group.position.distanceTo(this.playerPos)<22)){n.fireCd=2.2;const i=n.group.position.clone().add(new A(0,1.55,0)),s=this.playerPos.clone().add(new A(0,1.1,0)).sub(i).normalize(),o=new B(this.boltGeo,this.enemyBoltMat);o.position.copy(i),this.root.add(o),this.bolts.push({mesh:o,vel:s.multiplyScalar(19),friendly:!1,life:2})}if(this.dropshipSpawned){const n=new A(Math.sin(e*.5)*6,15.5,-8.5);this.dropship.position.lerp(n,Math.min(1,t*1.4)),!this.dropshipDropDone&&this.dropship.position.distanceTo(n)<5&&(this.dropshipDropDone=!0,this.createDrone(new A(-6,3.2,-9),1),this.createDrone(new A(0,3.6,-11),2.1),this.createDrone(new A(6,3.2,-9),3.2))}if(this.enforcerActive&&this.enforcerAlive){if(this.enforcer.position.x=Math.sin(e*1.1)*6.5,this.enforcer.position.y=3.4+Math.cos(e*2.2)*.55,this.enforcerRing.rotation.z+=t*3.5,this.enforcerRing.rotation.x+=t*1.8,this.enforcer.lookAt(this.playerPos.x,1.4,this.playerPos.z),this.enforcerFireCd-=t,this.enforcerFireCd<.7&&this.enforcerFireCd>0)this.enforcerBeam.visible=!0;else if(this.enforcerFireCd<=0){this.enforcerBeam.visible=!1,this.enforcerFireCd=2.6;const n=this.enforcer.position.clone(),i=this.playerPos.clone().add(new A(0,1.1,0)).sub(n).normalize(),s=new B(this.boltGeo,this.enemyBoltMat);s.position.copy(n),this.root.add(s),this.bolts.push({mesh:s,vel:i.multiplyScalar(22),friendly:!1,life:2.2})}}for(const n of this.pickups)n.alive&&(n.mesh.rotation.y+=t*2.4,n.mesh.position.y=.75+Math.sin(e*4)*.15,n.mesh.position.distanceTo(this.playerPos)<2.2&&(n.alive=!1,n.mesh.visible=!1,this.health=Math.min(100,this.health+25),this.ctx.hud.setHealth(this.health),this.spawnShockRing(this.playerPos.clone().add(new A(0,.8,0)),3735466),this.ctx.audio.playPezPing(),this.ctx.hud.showCallout("[ +25 SHIELD / INTEGRITY ]",1.2)));for(let n=this.shockRings.length-1;n>=0;n--){const i=this.shockRings[n];i.life-=t,i.mesh.scale.addScalar(t*24),i.mesh.material.opacity=Math.max(0,i.life/.45),i.life<=0&&(this.root.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose(),this.shockRings.splice(n,1))}for(let n=this.railBeams.length-1;n>=0;n--){const i=this.railBeams[n];i.life-=t,i.mesh.material.opacity=Math.max(0,i.life/.34),i.life<=0&&(this.root.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose(),this.railBeams.splice(n,1))}}dispose(){this.ctx.audio.stopLoops(),this.ctx.controls.setFpsMode(!1),this.reticleEl.classList.remove("fps","shot"),this.hitMarkerEl.classList.add("hidden"),this.viewmodel&&(this.ctx.camera.remove(this.viewmodel),this.viewmodel=null),this.pezEmitter&&this.ctx.camera.remove(this.pezEmitter),this.ctx.scene.remove(this.ctx.camera),this.ctx.scene.remove(this.root),this.bolts=[],this.particles=[],this.relays=[],this.drones=[]}}class N_{constructor(t){this.ctx=t}id=3;root=new Pt;mech;boss;sonicRing;overchargeBeam;contrailParticles=[];projectiles=[];debris=[];mechPos=new A(0,14,52);mechVel=new A;flightBlend=.65;speedKmh=210;boostEnergy=100;overcharge=100;beamTimer=0;health=100;fireCd=0;wasBoosting=!1;sonicTimer=0;shakeTimer=0;hitstopTimer=0;leftShoulderHp=100;rightShoulderHp=100;coreHp=180;part=1;gauntletDist=0;gauntletTotal=1800;boostRings=[];interceptors=[];laserPylons=[];hunterDrones=[];interceptorsDown=0;bossPhase=1;coreShieldHp=110;thermalBeam;thermalBeamTimer=2.8;barrelRollTimer=0;targetNormX=0;targetNormY=-.15;ringBurstTimer=0;lockedTarget=null;bossFireCd=1.6;coreExposed=!1;bossDefeated=!1;victoryDelay=0;boltGeo=new Ee(.32,8,8);playerBoltMat=new Rt({color:4781311});bossOrbMat=new Rt({color:16738842});init(){const{scene:t,assets:e,hud:n,audio:i}=this.ctx;t.add(this.root),e.envMap&&(t.environment=e.envMap),t.fog=new Ai(726576,.0042),this.ctx.setBloomStrength(.35);const s=new sc(10013439,1451076,1.15),o=new Rn(13361919,1.42);o.position.set(24,62,24);const a=new Rn(10316031,1.1);a.position.set(-28,22,-40),this.root.add(s,o,a);const c=ds(t,new A(0,96,-340),{aurora:!0,moonRadius:50});t.remove(c),this.root.add(c);const l=zh();l.map.repeat.set(16,48),l.normalMap.repeat.set(16,48),l.roughnessMap.repeat.set(16,48);const h=new He(180,480,48,84);h.rotateX(-Math.PI/2);const u=h.attributes.position,d=new Float32Array(u.count*3),f=new yt;for(let D=0;D<u.count;D++){const N=u.getX(D),L=u.getZ(D),k=Math.max(0,Math.abs(N)-16),O=k>0?Math.pow(k*.16,1.38)*(.6+.4*Math.abs(Math.sin(N*.14+L*.05))):-.45+Math.sin(N*.4+L*.08)*.18;u.setY(D,O),k<=1.5?f.setRGB(.08,.16,.28):O<10?f.setRGB(.46,.58,.72):f.setRGB(.22,.28,.42),d[D*3]=f.r,d[D*3+1]=f.g,d[D*3+2]=f.b}h.setAttribute("color",new ve(d,3)),h.computeVertexNormals();const g=new B(h,new rt({vertexColors:!0,map:l.map,normalMap:l.normalMap,normalScale:new at(1.4,1.4),roughnessMap:l.roughnessMap,roughness:.52,metalness:.24}));g.position.set(0,-1.2,-50),this.root.add(g);const v=Hh();v.repeat.set(6,42);const m=new B(new He(34,460),new rt({color:1461378,normalMap:v,normalScale:new at(.75,.75),roughness:.42,metalness:.35,envMapIntensity:.42,emissive:730696,emissiveIntensity:.45}));m.rotation.x=-Math.PI/2,m.position.set(0,-.35,-50),this.root.add(m);const p=600,x=new Float32Array(p*3);for(let D=0;D<p;D++)x[D*3]=(Math.random()-.5)*110,x[D*3+1]=2+Math.random()*44,x[D*3+2]=60-Math.random()*280;const S=new de;S.setAttribute("position",new ve(x,3));const _=new Ys(S,new ps({map:Zr(),color:12379903,size:1.8,transparent:!0,opacity:.34,depthWrite:!1,blending:Kn}));this.root.add(_);const C=new rt({color:2240584,map:e.stoneFloor.map,normalMap:e.stoneFloor.normalMap,roughness:.85,metalness:.12}),T=new rt({color:10405094,roughness:.76,metalness:.08}),P=ai("env/canyon-spire");for(const D of[-1,1]){let N=0;for(let L=110;L>=-220;L-=26,N++){const k=44+Math.abs(L*17)%36,O=18+Math.abs(L*11)%14;if(P){const tt=ai("env/canyon-spire"),it=.98+(N*7+(D>0?3:0))%5*.11;if(tt.scale.set(it*1.18,it*(k/46),it*1.18),tt.position.set(D*(42+Math.abs(L)%10),-2,L),tt.rotation.y=L*.37+D,this.root.add(tt),N%2===0){const ht=ai("env/canyon-spire"),bt=it*1.48;ht.scale.set(bt,bt*1.28,bt),ht.position.set(D*(72+Math.abs(L)%14),-4,L-12),ht.rotation.y=-L*.21,this.root.add(ht)}continue}const G=new B(new wn(O,k,6),C);G.position.set(D*(34+Math.abs(L)%10),k*.45,L),G.rotation.y=L*.3,this.root.add(G);const W=new B(new wn(O*.42,k*.34,6),T);W.position.set(G.position.x,k*.74,L),W.rotation.y=G.rotation.y,this.root.add(W)}}this.mech=Jr(e),this.mech.root.position.copy(this.mechPos),this.root.add(this.mech.root),this.mech.root.traverse(D=>{const N=D;if(!N.isMesh)return;const k=(Array.isArray(N.material)?N.material:[N.material]).map(O=>{const G=O.clone();return G.isMeshStandardMaterial&&(G.envMapIntensity=2.1,/ultraviolet|violet/i.test(G.name)&&(G.metalness=Math.min(1,Math.max(G.metalness,.85)),G.roughness=Math.min(G.roughness,.32))),G});N.material=Array.isArray(N.material)?k:k[0]});const b=new Rn(13215487,2.6);b.position.set(-6,14,30),b.target=this.mech.root,this.root.add(b);const M=new Ve(11898111,30,16,1.4);M.position.set(0,2.6,4.2),this.mech.root.add(M);const y=new Ve(7334143,10,10,1.6);y.position.set(2.4,1.2,3.2),this.mech.root.add(y),this.sonicRing=new B(new sn(1.4,.12,10,32),new Rt({color:6485759,transparent:!0,opacity:0})),this.root.add(this.sonicRing);const R=new ue(.45,.75,110,12);R.rotateX(Math.PI/2),R.translate(0,0,-55),this.overchargeBeam=new B(R,new Rt({color:5437183,transparent:!0,opacity:.85})),this.overchargeBeam.visible=!1,this.root.add(this.overchargeBeam),this.boss=y_(e),this.boss.root.position.set(0,0,-140),this.root.add(this.boss.root),this.thermalBeam=new B(new ue(.45,.75,110,10),new Rt({color:16733464,transparent:!0,opacity:.8})),this.thermalBeam.rotation.x=Math.PI/2,this.thermalBeam.position.set(0,15,-32),this.thermalBeam.visible=!1,this.root.add(this.thermalBeam),this.buildCanyonGauntlet(),i.playVisorSync(),n.showGameplay(3),n.setHealth(100),n.setObjective("PART 1 // SUPERSONIC CANYON GAUNTLET (0 / 1800M) · HIT BOOST RINGS & BLAST INTERCEPTORS"),n.setBoss(!1),n.showCallout("[ ACT III // SUPERSONIC CANYON GAUNTLET ]",2.6),n.showRadio("PEZ","Blue plasma thrusters nominal! Hold BOOST for 400 KM/H flight—break the Warden's shoulder armour first!",4.8),this.sonicTimer=.55,this.sonicRing.position.copy(this.mechPos),this.ctx.camera.fov=64,this.ctx.camera.updateProjectionMatrix()}getActiveBossTarget(){const t=new A;if(this.leftShoulderHp>0&&this.rightShoulderHp>0){const e=this.mechPos.x<=0;return(e?this.boss.leftShoulder:this.boss.rightShoulder).getWorldPosition(t),{pos:t,part:e?"left":"right"}}return this.leftShoulderHp>0?(this.boss.leftShoulder.getWorldPosition(t),{pos:t,part:"left"}):this.rightShoulderHp>0?(this.boss.rightShoulder.getWorldPosition(t),{pos:t,part:"right"}):this.coreShieldHp>0?(this.boss.coreShield.getWorldPosition(t),{pos:t,part:"shield"}):(this.boss.chestCore.getWorldPosition(t),{pos:t,part:"core"})}firePulseShot(){const t=new A;this.mech.cannonMuzzle.getWorldPosition(t);let e;if(this.part===1){const s=this.interceptors.filter(o=>o.alive&&o.mesh.position.z<this.mechPos.z);s.length>0?(s.sort((o,a)=>o.mesh.position.distanceTo(t)-a.mesh.position.distanceTo(t)),e=s[0].mesh.position.clone()):e=t.clone().add(new A(0,0,-90))}else{const s=this.hunterDrones.filter(o=>o.alive);s.length>0&&this.bossPhase===2?e=s[0].mesh.position.clone():e=this.getActiveBossTarget().pos}const n=e.sub(t).normalize(),i=new B(this.boltGeo,this.playerBoltMat);i.position.copy(t),this.root.add(i),this.projectiles.push({mesh:i,vel:n.multiplyScalar(135),friendly:!0,damage:15,life:1.8}),this.ctx.audio.playPlasmaShot()}triggerOverchargeBeam(){if(!(this.overcharge<99||this.bossDefeated))if(this.overcharge=0,this.beamTimer=.65,this.shakeTimer=.4,this.ctx.audio.playSonicBoom(),this.ctx.hud.showCallout("[ OVERCHARGE BEAM ]",1.3),this.part===1)for(const t of this.interceptors)t.alive&&t.mesh.position.distanceTo(this.mechPos)<120&&(t.hp=0,t.alive=!1,t.mesh.visible=!1,this.interceptorsDown++,this.spawnDebris(t.mesh.position,5436671,14,22));else{const t=this.getActiveBossTarget();this.applyBossDamage(t.part,58,t.pos)}}spawnDebris(t,e,n,i=18){const s=new Pe(.65,0),o=new Rt({color:e});for(let a=0;a<n;a++){const c=new B(s,o);c.position.copy(t),this.root.add(c),this.debris.push({mesh:c,vel:new A((Math.random()-.5)*i,(Math.random()-.2)*i,(Math.random()-.5)*i),life:.7+Math.random()*.5})}}applyBossDamage(t,e,n){if(this.bossDefeated)return;this.spawnDebris(n,t==="core"?16742178:5436671,8,12),t==="left"&&this.leftShoulderHp>0?(this.leftShoulderHp=Math.max(0,this.leftShoulderHp-e),this.leftShoulderHp<=0&&(this.boss.leftShoulder.visible=!1,this.hitstopTimer=.08,this.shakeTimer=.45,this.ctx.audio.playExplosion(),this.spawnDebris(n,16746547,24,24),this.ctx.hud.showCallout("[ LEFT ARMOUR BROKEN ]",2))):t==="right"&&this.rightShoulderHp>0?(this.rightShoulderHp=Math.max(0,this.rightShoulderHp-e),this.rightShoulderHp<=0&&(this.boss.rightShoulder.visible=!1,this.hitstopTimer=.08,this.shakeTimer=.45,this.ctx.audio.playExplosion(),this.spawnDebris(n,16746547,24,24),this.ctx.hud.showCallout("[ RIGHT ARMOUR BROKEN ]",2))):t==="shield"&&this.bossPhase===2?(this.coreShieldHp=Math.max(0,this.coreShieldHp-e),this.coreShieldHp<=0&&(this.bossPhase=3,this.coreExposed=!0,this.boss.coreShield.visible=!1,this.hitstopTimer=.08,this.shakeTimer=.55,this.ctx.audio.playExplosion(),this.spawnDebris(n,5436671,28,28),this.ctx.hud.showCallout("[ PHASE 3 // CORE EXPOSED — UNLEASH OVERCHARGE [E]! ]",2.8),this.ctx.hud.setObjective("PHASE 3 // DESTROY THE WARDEN'S EXPOSED CHEST CORE"),this.ctx.hud.showRadio("CHEK","CMON MAN! Shield shattered—hit that molten orange core with Overcharge [E]!",4.4))):t==="core"&&this.coreExposed&&(this.coreHp=Math.max(0,this.coreHp-e),this.coreHp<=0&&this.defeatBoss()),this.bossPhase===1&&this.leftShoulderHp<=0&&this.rightShoulderHp<=0&&(this.bossPhase=2,this.spawnWardenHunters(),this.ctx.hud.showCallout("[ PHASE 2 // SHATTER CORE SHIELD + HUNTER DRONES ]",2.6),this.ctx.hud.setObjective("PHASE 2 // SHATTER THE SPINNING CORE SHIELD"),this.ctx.hud.showRadio("PEZ","Both shoulders are down! Shatter its spinning Core Shield and watch the deployed hunter-drones!",4.4));const s=(this.leftShoulderHp+this.rightShoulderHp+this.coreShieldHp+this.coreHp)/490*100,o=this.bossDefeated?"[ CORE DESTROYED ]":this.bossPhase===3?"[ PHASE 3 // CORE EXPOSED ]":this.bossPhase===2?"[ PHASE 2 // SHATTER CORE SHIELD ]":"[ PHASE 1 // BREAK SHOULDER ARMOUR ]";this.ctx.hud.setBoss(!0,s,o)}defeatBoss(){this.bossDefeated=!0,this.victoryDelay=2.4,this.shakeTimer=.9,this.boss.root.visible=!1,this.ctx.audio.playExplosion(),this.spawnDebris(new A(0,15,-32),16746530,42,34),this.spawnDebris(new A(0,15,-32),5436671,24,28),this.ctx.hud.showCallout("[ CORE DESTROYED ]",2.6),this.ctx.hud.showRadio("PEZ","Warden neutralized! Launch corridor to Mars and the Moon is wide open!",4.5)}update(t,e){const{controls:n,camera:i,audio:s,hud:o}=this.ctx;if(this.hitstopTimer>0){this.hitstopTimer-=t;return}if(this.bossDefeated){this.victoryDelay-=t,this.updateDebris(t),this.victoryDelay<=0&&(s.stopLoops(),this.ctx.onLevelComplete("victory"));return}const a=n.boost&&this.boostEnergy>4;a?(this.boostEnergy=Math.max(0,this.boostEnergy-t*24),this.wasBoosting||(this.sonicTimer=.45,this.sonicRing.position.copy(this.mechPos),s.playSonicBoom())):this.boostEnergy=Math.min(100,this.boostEnergy+t*18),this.wasBoosting=a,this.overcharge=Math.min(100,this.overcharge+t*16);const c=n.consumeMouseMoved(),l=n.moveX,h=(n.ascend?1:0)-(n.descend?1:0),u=h!==0?h:n.moveY;c&&(this.targetNormX=Ht.clamp(n.aimX,-1,1),this.targetNormY=Ht.clamp(n.aimY,-1,1)),Math.abs(l)>.05&&(this.targetNormX=Ht.clamp(this.targetNormX+l*1.65*t,-1,1)),Math.abs(u)>.05&&(this.targetNormY=Ht.clamp(this.targetNormY+u*1.75*t,-1,1));const d=this.targetNormX*22,f=Ht.lerp(2.5,34,(this.targetNormY+1)*.5),g=a?7.8:6.2;this.mechVel.x=Ht.lerp(this.mechVel.x,(d-this.mechPos.x)*g,Math.min(1,t*10)),this.mechVel.y=Ht.lerp(this.mechVel.y,(f-this.mechPos.y)*g,Math.min(1,t*10));const v=this.part===2?-n.moveY*(a?30:18):(32-this.mechPos.z)*2.5;if(this.mechVel.z=Ht.lerp(this.mechVel.z,v,Math.min(1,t*6)),this.mechPos.addScaledVector(this.mechVel,t),this.mechPos.x=Ht.clamp(this.mechPos.x,-24,24),this.mechPos.y=Ht.clamp(this.mechPos.y,2.5,36),this.mechPos.z=Ht.clamp(this.mechPos.z,-6,62),this.lockedTarget=null,this.part===1){let b=18;for(const M of this.interceptors){if(!M.alive)continue;const y=Math.hypot(M.mesh.position.x-this.mechPos.x,M.mesh.position.y-this.mechPos.y);y<b&&M.mesh.position.z<this.mechPos.z&&(b=y,this.lockedTarget=M.mesh.position)}}else{const b=this.getActiveBossTarget();b.pos.distanceTo(this.mechPos)<110&&(this.lockedTarget=b.pos)}o.setFlightReticle(this.targetNormX,this.targetNormY,!!this.lockedTarget);const m=Math.hypot(this.mechVel.x,this.mechVel.z),p=a?1:Ht.clamp(.25+m/24,.15,.92);this.flightBlend=Ht.lerp(this.flightBlend,p,t*5.5),this.mech.setFlightPose(this.flightBlend,a,e),this.mech.root.position.copy(this.mechPos),this.barrelRollTimer>0?(this.barrelRollTimer=Math.max(0,this.barrelRollTimer-t),this.mech.root.rotation.z=this.barrelRollTimer/.55*Math.PI*2):this.mech.root.rotation.z=Ht.lerp(this.mech.root.rotation.z,-this.mechVel.x*.024,t*8),this.mech.root.rotation.x=Ht.lerp(this.mech.root.rotation.x,this.mechVel.y*.018,t*8);const x=a?408+Math.sin(e*9)*8:165+m*4.2;if(this.speedKmh=Ht.lerp(this.speedKmh,x,t*5),o.setFlightTelemetry(this.speedKmh,this.mechPos.y,this.boostEnergy,this.overcharge),o.setSpeedLines(a?.9:Math.max(0,(this.speedKmh-260)/180)),Math.random()<(a?.95:.45)){const b=new B(new Ee(a?.22:.14,6,6),this.playerBoltMat);b.position.copy(this.mechPos).add(new A((Math.random()-.5)*.8,.4,1.4)),this.root.add(b),this.contrailParticles.push({mesh:b,vel:new A(0,0,14),life:.35})}for(let b=this.contrailParticles.length-1;b>=0;b--){const M=this.contrailParticles[b];M.life-=t,M.mesh.position.addScaledVector(M.vel,t),M.mesh.scale.setScalar(Math.max(.01,M.life*2.5)),M.life<=0&&(this.root.remove(M.mesh),this.contrailParticles.splice(b,1))}if(this.sonicTimer>0){this.sonicTimer-=t;const b=1-this.sonicTimer/.45;this.sonicRing.scale.setScalar(1+b*6.5),this.sonicRing.material.opacity=(1-b)*.75}else this.sonicRing.material.opacity=0;if(this.fireCd>0&&(this.fireCd-=t),n.fire&&this.fireCd<=0&&(this.fireCd=.14,this.firePulseShot()),n.consumeOvercharge()&&this.triggerOverchargeBeam(),this.beamTimer>0?(this.beamTimer-=t,this.overchargeBeam.visible=!0,this.overchargeBeam.position.copy(this.mechPos).add(new A(0,1.2,-1.2)),this.overchargeBeam.lookAt(this.getActiveBossTarget().pos)):this.overchargeBeam.visible=!1,this.boss.root.position.y=Math.sin(e*1.4)*.6,this.boss.leftArm.rotation.x=Math.sin(e*1.6)*.25,this.boss.rightArm.rotation.x=-Math.sin(e*1.6)*.25,this.boss.head.lookAt(this.mechPos),this.part===2&&(this.bossFireCd-=t),this.part===2&&this.bossFireCd<=0){this.bossFireCd=this.coreExposed?1.45:2.1;for(const b of[-2.8,0,2.8]){const M=new A(b,16,-26),y=this.mechPos.clone().add(new A(b*.8,.8,0)).sub(M).normalize(),R=new B(new Ee(.85,10,10),this.bossOrbMat);R.position.copy(M),this.root.add(R),this.projectiles.push({mesh:R,vel:y.multiplyScalar(38),friendly:!1,damage:10,life:3.5})}}const S=this.getActiveBossTarget();for(let b=this.projectiles.length-1;b>=0;b--){const M=this.projectiles[b];M.life-=t,M.mesh.position.addScaledVector(M.vel,t);let y=M.life<=0;M.friendly?M.mesh.position.distanceTo(S.pos)<4.5&&(this.applyBossDamage(S.part,M.damage,M.mesh.position),y=!0):M.mesh.position.distanceTo(this.mechPos)<2.2&&(this.health=Math.max(20,this.health-M.damage),o.setHealth(this.health),this.shakeTimer=.25,s.playHit(),y=!0),y&&(this.root.remove(M.mesh),this.projectiles.splice(b,1))}this.updateDebris(t),this.ringBurstTimer>0&&(this.ringBurstTimer=Math.max(0,this.ringBurstTimer-t));const _=a||this.ringBurstTimer>0?84:68+Math.max(0,(this.speedKmh-180)*.045);i.fov=Ht.lerp(i.fov,_,t*6.5),i.updateProjectionMatrix(),this.shakeTimer>0&&(this.shakeTimer-=t);const C=this.shakeTimer>0?(Math.random()-.5)*.65:0,T=this.shakeTimer>0?(Math.random()-.5)*.65:0,P=new A(this.mechPos.x*.82+C,this.mechPos.y+(a?2.1:2.6)+T,this.mechPos.z+(a?11.2:9));i.position.lerp(P,Math.min(1,t*7.5)),i.lookAt(this.mechPos.x*.55+this.targetNormX*6,Ht.clamp(this.mechPos.y*.85+this.targetNormY*5,3,36),this.mechPos.z-42),i.rotation.z=Ht.lerp(i.rotation.z,-this.mechVel.x*.005,t*6),s.updateEngine(!0,(this.speedKmh-150)/260,a,"jet")}updateDebris(t){for(let e=this.debris.length-1;e>=0;e--){const n=this.debris[e];n.life-=t,n.vel.y-=14*t,n.mesh.position.addScaledVector(n.vel,t),n.mesh.rotation.x+=t*4,n.mesh.rotation.y+=t*3,n.mesh.scale.setScalar(Math.max(.01,n.life)),n.life<=0&&(this.root.remove(n.mesh),this.debris.splice(e,1))}}buildCanyonGauntlet(){const t=new Rt({color:3732735,transparent:!0,opacity:.85});for(let n=0;n<8;n++){const i=Math.sin(n*1.4)*14,s=10+n%3*5,o=-15-n*28,a=new B(new sn(4.4,.28,10,28),t);a.position.set(i,s,o),this.root.add(a),this.boostRings.push({mesh:a,x:i,y:s,z:o,passed:!1})}const e=new Rt({color:16726876,transparent:!0,opacity:.72});for(let n=0;n<6;n++){const i=new Pt,s=7+n%3*8,o=-30-n*36,a=new B(new ue(.22,.22,46,8),e);a.rotation.z=Math.PI/2,i.add(a),i.position.set(0,s,o),this.root.add(i),this.laserPylons.push({mesh:i,z:o,y:s})}for(let n=0;n<6;n++){const i=new Pt,s=Ws();s?(s.scale.setScalar(1.8),i.add(s)):i.add(new B(new Pe(1.4,1),new rt({color:1977154,metalness:.85})));const o=(n%3-1)*11,a=11+n%2*6,c=-20-n*24;i.position.set(o,a,c),this.root.add(i),this.interceptors.push({mesh:i,hp:30,alive:!0,phase:n*1.1,baseX:o,baseY:a,z:c,fireCd:1.8+n*.4})}window.__moonHeistDebug={act:3,getState:()=>({part:this.part,gauntletDist:Math.round(this.gauntletDist),bossPhase:this.bossPhase,interceptorsDown:this.interceptorsDown,alt:Number(this.mechPos.y.toFixed(2)),speedKmh:Math.round(this.speedKmh),coreExposed:this.coreExposed}),skipToBoss:()=>{this.gauntletDist=this.gauntletTotal,this.enterPart2Boss()}}}enterPart2Boss(){if(this.part!==2){this.part=2;for(const t of this.boostRings)t.mesh.visible=!1;for(const t of this.laserPylons)t.mesh.visible=!1;for(const t of this.interceptors)t.mesh.visible=!1;this.ctx.hud.setBoss(!0,100,"[ PHASE 1 // BREAK SHOULDER ARMOUR ]","THE WARDEN // CORP INTERCEPTOR"),this.ctx.hud.setObjective("PHASE 1 // DESTROY WARDEN SHOULDER ARMOUR · DODGE THERMAL BEAM"),this.ctx.hud.showCallout("[ PART 2 // THE WARDEN ENGAGED! ]",2.6),this.ctx.hud.showRadio("PEZ","We've caught up to The Warden! Break both armored shoulders first—watch its sweeping thermal beam!",4.8)}}spawnWardenHunters(){for(let t=0;t<3;t++){const e=new Pt,n=Ws();n?(n.scale.setScalar(1.65),e.add(n)):e.add(new B(new Pe(1.2,1),new rt({color:16729173,emissive:16720435,emissiveIntensity:1.5})));const i=(t-1)*10,s=14+t%2*5;e.position.set(i,s,-18),this.root.add(e),this.hunterDrones.push({mesh:e,hp:30,alive:!0,phase:t*1.6,baseX:i,baseY:s,z:-18,fireCd:1.6+t*.5})}}updateGauntletAndPhases(t,e){if(this.part===1){const n=Math.max(95,this.speedKmh*.42);this.gauntletDist+=n*t,this.ctx.hud.setObjective("PART 1 // CANYON GAUNTLET ("+Math.min(this.gauntletTotal,Math.round(this.gauntletDist))+" / "+this.gauntletTotal+"M) · FLY THROUGH RINGS & BLAST DRONES");for(const i of this.boostRings)i.z+=n*t,i.z>65&&(i.z=-155,i.passed=!1),i.mesh.position.set(i.x,i.y,i.z),i.mesh.rotation.z+=t*1.8,!i.passed&&Math.abs(i.z-this.mechPos.z)<4.5&&Math.hypot(i.x-this.mechPos.x,i.y-this.mechPos.y)<5.5&&(i.passed=!0,this.boostEnergy=100,this.overcharge=Math.min(100,this.overcharge+25),this.speedKmh=Math.min(440,this.speedKmh+85),this.sonicTimer=.45,this.barrelRollTimer=.55,this.sonicRing.position.copy(this.mechPos),this.ctx.audio.playSonicBoom(),this.ctx.hud.showCallout("[ BOOST RING SURGE! 400+ KM/H ]",1.1));for(const i of this.laserPylons)i.z+=n*t,i.z>65&&(i.z=-165),i.mesh.position.set(0,i.y,i.z);for(const i of this.interceptors)i.alive&&(i.z+=n*.65*t,i.z>58&&(i.z=-140),i.mesh.position.set(i.baseX+Math.sin(e*2.1+i.phase)*5.5,i.baseY+Math.cos(e*2.6+i.phase)*2.5,i.z),i.mesh.lookAt(this.mechPos));this.gauntletDist>=this.gauntletTotal&&this.enterPart2Boss()}else{if(this.boss.root.position.z=Ht.lerp(this.boss.root.position.z,-32,Math.min(1,t*2.2)),this.bossPhase===2){this.boss.coreShield.rotation.z+=t*3.8;for(const n of this.hunterDrones)n.alive&&(n.mesh.position.set(n.baseX+Math.sin(e*2.3+n.phase)*6,n.baseY+Math.cos(e*2.8+n.phase)*2.5,-12+Math.sin(e*1.4+n.phase)*8),n.mesh.lookAt(this.mechPos))}this.thermalBeamTimer-=t,this.thermalBeamTimer<1.1&&this.thermalBeamTimer>0?(this.thermalBeam.visible=!0,this.thermalBeam.position.set(Math.sin(e*2.8)*14,14,18)):this.thermalBeamTimer<=0&&(this.thermalBeam.visible=!1,this.thermalBeamTimer=3.8)}}dispose(){this.ctx.audio.stopLoops(),this.ctx.scene.remove(this.root),this.projectiles=[],this.debris=[],this.contrailParticles=[]}}async function U_(){const r=document.getElementById("game-canvas"),t="ontouchstart"in window||navigator.maxTouchPoints>0||window.innerWidth<=860,e=new uv({canvas:r,antialias:!t,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,t?1.5:2)),e.setSize(window.innerWidth,window.innerHeight),e.toneMapping=Zl,e.toneMappingExposure=1.15;const n=new bd;n.background=new yt(330004);const i=new je(64,window.innerWidth/window.innerHeight,.1,900);i.position.set(0,3.2,8.5);const s=new vv(e);s.addPass(new _v(n,i));const o=new us(new at(window.innerWidth,window.innerHeight),.58,.42,.93);s.addPass(o);const a=new w_,c=new T_,l=new E_(()=>a.unlock()),h=await p_(e);await s_(),h.envMap&&(n.environment=h.envMap);const u=new R_(n,i,h,a);new P_(r);let d=null,f=null;function g(){p=!1,m.classList.add("hidden"),m.classList.remove("active");const N=document.getElementById("title-screen");if(N&&(N.style.display=""),S(),l.setLevelMode(null),c.showTitle(),!d){d=new Pt;const L=ds(n,new A(0,58,-220));n.remove(L),d.add(L);const k=new Ph(8173823,.85),O=new Rn(14216959,2.2);O.position.set(10,18,12);const G=new Ve(11035903,18,20);G.position.set(-4,4,-3),d.add(k,O,G),f=Jr(h),f.root.position.set(0,-.4,0),d.add(f.root)}n.fog=new Ai(396058,.008),n.add(d)}function v(){d&&n.remove(d)}const m=document.getElementById("pause-menu");let p=!1,x=null;function S(){x&&(x.dispose(),x=null)}const _={scene:n,camera:i,renderer:e,assets:h,audio:a,controls:l,hud:c,setBloomStrength:N=>{o.strength=N},onLevelComplete:N=>{S(),l.setLevelMode(null),N===2?(c.hideAllGameplay(),u.play(1,()=>C(2))):N===3?(c.hideAllGameplay(),u.play(2,()=>C(3))):c.showVictory("THE WARDEN IS DOWN. PRO, PEZ, AND THE PURPLE SHELL ARE CLEAR FOR LUNAR ORBIT.")}};function C(N){p=!1,m.classList.add("hidden"),m.classList.remove("active");const L=document.getElementById("title-screen");L&&(L.classList.add("hidden"),L.classList.remove("active"),L.style.display="none");const k=document.getElementById("loading-screen");k&&(k.classList.add("done"),k.style.display="none"),a.unlock(),v(),S(),N===1?x=new I_(_):N===2?x=new D_(_):x=new N_(_),l.setLevelMode(N),x.init()}document.getElementById("btn-play-campaign")?.addEventListener("click",()=>C(1)),document.getElementById("btn-replay-all")?.addEventListener("click",()=>C(1)),document.querySelectorAll(".btn-level").forEach(N=>{N.addEventListener("click",()=>{const L=Number(N.dataset.level);(L===1||L===2||L===3)&&C(L)})}),document.getElementById("btn-autopilot")?.addEventListener("click",()=>l.triggerAutoPilotToggle()),document.getElementById("btn-cam-toggle")?.addEventListener("click",()=>l.triggerCamToggle()),document.getElementById("btn-mute")?.addEventListener("click",()=>{a.unlock(),c.setMuteLabel(a.toggleMute())});const T=N=>{if(!x){g();return}p=N!==void 0?N:!p,m.classList.toggle("hidden",!p),m.classList.toggle("active",p),p&&document.pointerLockElement&&document.exitPointerLock?.()};document.getElementById("btn-menu")?.addEventListener("click",()=>{u.isActive()&&u.finish(),T()}),document.getElementById("btn-pause-resume")?.addEventListener("click",()=>T(!1)),document.getElementById("btn-pause-title")?.addEventListener("click",()=>{T(!1),g()}),window.addEventListener("resize",()=>{const N=window.innerWidth,L=window.innerHeight;i.aspect=N/L,i.updateProjectionMatrix(),e.setSize(N,L),s.setSize(N,L),x&&l.setLevelMode(x.id)});const P=new URLSearchParams(window.location.search),b=Number(P.get("level"));b===1||b===2||b===3?C(b):g();let M=performance.now(),y=0;function R(N){requestAnimationFrame(R);const L=Math.min(.05,Math.max(.001,(N-M)/1e3));M=N,y+=L,l.update(),c.update(L),p||(u.isActive()?u.update(L):x?x.update(L,y):d&&f&&(f.root.rotation.y=y*.45,f.setFlightPose(.12+Math.sin(y*1.4)*.08,!1,y),i.position.set(Math.sin(y*.25)*1.6,2.2,6.2),i.lookAt(0,1.35,0))),s.render()}r_();const D=document.getElementById("loading-screen");D&&(D.classList.add("done"),D.style.display="none"),requestAnimationFrame(R)}U_();
