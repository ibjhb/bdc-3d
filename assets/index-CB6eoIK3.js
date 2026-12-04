(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yo="162",hi={ROTATE:0,DOLLY:1,PAN:2},ui={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Nh=0,ya=1,Uh=2,bl=1,Tl=2,yn=3,kn=0,Ve=1,Pe=2,Fn=0,Bi=1,Ma=2,Sa=3,wa=4,Oh=5,ti=100,Fh=101,zh=102,Ea=103,ba=104,Bh=200,kh=201,Gh=202,Wh=203,Ro=204,Po=205,Hh=206,Vh=207,Xh=208,Yh=209,qh=210,Kh=211,jh=212,Zh=213,$h=214,Jh=0,Qh=1,tu=2,lr=3,eu=4,nu=5,iu=6,su=7,Al=0,ru=1,ou=2,zn=0,au=1,cu=2,lu=3,Cl=4,hu=5,uu=6,du=7,Rl=300,Vi=301,Xi=302,Lo=303,Io=304,Sr=306,Yi=1e3,$e=1001,hr=1002,Oe=1003,Do=1004,Di=1005,ke=1006,or=1007,Nn=1008,Bn=1009,fu=1010,pu=1011,qo=1012,Pl=1013,Un=1014,Mn=1015,ps=1016,Ll=1017,Il=1018,ni=1020,mu=1021,Je=1023,gu=1024,_u=1025,ii=1026,qi=1027,xu=1028,Dl=1029,vu=1030,Nl=1031,Ul=1033,Or=33776,Fr=33777,zr=33778,Br=33779,Ta=35840,Aa=35841,Ca=35842,Ra=35843,Ol=36196,Pa=37492,La=37496,Ia=37808,Da=37809,Na=37810,Ua=37811,Oa=37812,Fa=37813,za=37814,Ba=37815,ka=37816,Ga=37817,Wa=37818,Ha=37819,Va=37820,Xa=37821,kr=36492,Ya=36494,qa=36495,yu=36283,Ka=36284,ja=36285,Za=36286,Mu=2300,Su=2301,wu=3200,Eu=3201,Fl=0,bu=1,Sn="",Ge="srgb",Hn="srgb-linear",Ko="display-p3",wr="display-p3-linear",ur="linear",ue="srgb",dr="rec709",fr="p3",di=7680,$a=519,Tu=512,Au=513,Cu=514,zl=515,Ru=516,Pu=517,Lu=518,Iu=519,No=35044,Ja="300 es",Uo=1035,wn=2e3,pr=2001;class ci{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Qa=1234567;const ki=Math.PI/180,ms=180/Math.PI;function un(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Ce(i,t,e){return Math.max(t,Math.min(e,i))}function jo(i,t){return(i%t+t)%t}function Du(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Nu(i,t,e){return i!==t?(e-i)/(t-i):0}function ls(i,t,e){return(1-e)*i+e*t}function Uu(i,t,e,n){return ls(i,t,1-Math.exp(-e*n))}function Ou(i,t=1){return t-Math.abs(jo(i,t*2)-t)}function Fu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function zu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Bu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ku(i,t){return i+Math.random()*(t-i)}function Gu(i){return i*(.5-Math.random())}function Wu(i){i!==void 0&&(Qa=i);let t=Qa+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hu(i){return i*ki}function Vu(i){return i*ms}function Oo(i){return(i&i-1)===0&&i!==0}function Xu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function mr(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yu(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),p=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function on(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function se(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const On={DEG2RAD:ki,RAD2DEG:ms,generateUUID:un,clamp:Ce,euclideanModulo:jo,mapLinear:Du,inverseLerp:Nu,lerp:ls,damp:Uu,pingpong:Ou,smoothstep:Fu,smootherstep:zu,randInt:Bu,randFloat:ku,randFloatSpread:Gu,seededRandom:Wu,degToRad:Hu,radToDeg:Vu,isPowerOfTwo:Oo,ceilPowerOfTwo:Xu,floorPowerOfTwo:mr,setQuaternionFromProperEuler:Yu,normalize:se,denormalize:on};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yt{constructor(t,e,n,s,r,a,o,c,l){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=s[0],f=s[3],m=s[6],S=s[1],_=s[4],v=s[7],T=s[2],E=s[5],b=s[8];return r[0]=a*x+o*S+c*T,r[3]=a*f+o*_+c*E,r[6]=a*m+o*v+c*b,r[1]=l*x+h*S+u*T,r[4]=l*f+h*_+u*E,r[7]=l*m+h*v+u*b,r[2]=d*x+p*S+g*T,r[5]=d*f+p*_+g*E,r[8]=d*m+p*v+g*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Gr.makeScale(t,e)),this}rotate(t){return this.premultiply(Gr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Gr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Gr=new Yt;function Bl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qu(){const i=gr("canvas");return i.style.display="block",i}const tc={};function kl(i){i in tc||(tc[i]=!0,console.warn(i))}const ec=new Yt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),nc=new Yt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ts={[Hn]:{transfer:ur,primaries:dr,toReference:i=>i,fromReference:i=>i},[Ge]:{transfer:ue,primaries:dr,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[wr]:{transfer:ur,primaries:fr,toReference:i=>i.applyMatrix3(nc),fromReference:i=>i.applyMatrix3(ec)},[Ko]:{transfer:ue,primaries:fr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(nc),fromReference:i=>i.applyMatrix3(ec).convertLinearToSRGB()}},Ku=new Set([Hn,wr]),ce={enabled:!0,_workingColorSpace:Hn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Ku.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=Ts[t].toReference,s=Ts[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Ts[i].primaries},getTransfer:function(i){return i===Sn?ur:Ts[i].transfer}};function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let fi;class Gl{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fi===void 0&&(fi=gr("canvas")),fi.width=t.width,fi.height=t.height;const n=fi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=fi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=gr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gi(e[n]/255)*255):e[n]=Gi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ju=0;class Zo{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=un(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Hr(s[a].image)):r.push(Hr(s[a]))}else r=Hr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Hr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zu=0;class Fe extends ci{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=$e,s=$e,r=ke,a=Nn,o=Je,c=Bn,l=Fe.DEFAULT_ANISOTROPY,h=Sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=un(),this.name="",this.source=new Zo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yi:t.x=t.x-Math.floor(t.x);break;case $e:t.x=t.x<0?0:1;break;case hr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yi:t.y=t.y-Math.floor(t.y);break;case $e:t.y=t.y<0?0:1;break;case hr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=Rl;Fe.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,s=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],x=c[2],f=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+f)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,v=(p+1)/2,T=(m+1)/2,E=(h+d)/4,b=(u+x)/4,L=(g+f)/4;return _>v&&_>T?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=b/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=L/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=b/r,s=L/r),this.set(n,s,r,e),this}let S=Math.sqrt((f-g)*(f-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(f-g)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((l+p+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $u extends ci{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);const r=new Fe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Zo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ri extends $u{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Wl extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=$e,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ju extends Fe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=$e,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==d||l!==p||h!==g){let f=1-o;const m=c*d+l*p+h*g+u*x,S=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const T=Math.sqrt(_),E=Math.atan2(T,m*S);f=Math.sin(f*E)/T,o=Math.sin(o*E)/T}const v=o*S;if(c=c*f+d*v,l=l*f+p*v,h=h*f+g*v,u=u*f+x*v,f===1-o){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*p-l*d,t[e+1]=c*g+h*d+l*u-o*p,t[e+2]=l*g+h*p+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ic.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ic.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vr.copy(this).projectOnVector(t),this.sub(Vr)}reflect(t){return this.sub(Vr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vr=new D,ic=new Gn;class Ms{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,nn):nn.fromBufferAttribute(r,a),nn.applyMatrix4(t.matrixWorld),this.expandByPoint(nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),As.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),As.copy(n.boundingBox)),As.applyMatrix4(t.matrixWorld),this.union(As)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,nn),nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ji),Cs.subVectors(this.max,Ji),pi.subVectors(t.a,Ji),mi.subVectors(t.b,Ji),gi.subVectors(t.c,Ji),bn.subVectors(mi,pi),Tn.subVectors(gi,mi),qn.subVectors(pi,gi);let e=[0,-bn.z,bn.y,0,-Tn.z,Tn.y,0,-qn.z,qn.y,bn.z,0,-bn.x,Tn.z,0,-Tn.x,qn.z,0,-qn.x,-bn.y,bn.x,0,-Tn.y,Tn.x,0,-qn.y,qn.x,0];return!Xr(e,pi,mi,gi,Cs)||(e=[1,0,0,0,1,0,0,0,1],!Xr(e,pi,mi,gi,Cs))?!1:(Rs.crossVectors(bn,Tn),e=[Rs.x,Rs.y,Rs.z],Xr(e,pi,mi,gi,Cs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const mn=[new D,new D,new D,new D,new D,new D,new D,new D],nn=new D,As=new Ms,pi=new D,mi=new D,gi=new D,bn=new D,Tn=new D,qn=new D,Ji=new D,Cs=new D,Rs=new D,Kn=new D;function Xr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Kn.fromArray(i,r);const o=s.x*Math.abs(Kn.x)+s.y*Math.abs(Kn.y)+s.z*Math.abs(Kn.z),c=t.dot(Kn),l=e.dot(Kn),h=n.dot(Kn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Qu=new Ms,Qi=new D,Yr=new D;class Er{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Qu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qi.subVectors(t,this.center);const e=Qi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Qi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qi.copy(t.center).add(Yr)),this.expandByPoint(Qi.copy(t.center).sub(Yr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const gn=new D,qr=new D,Ps=new D,An=new D,Kr=new D,Ls=new D,jr=new D;class br{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gn.copy(this.origin).addScaledVector(this.direction,e),gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){qr.copy(t).add(e).multiplyScalar(.5),Ps.copy(e).sub(t).normalize(),An.copy(this.origin).sub(qr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ps),o=An.dot(this.direction),c=-An.dot(Ps),l=An.lengthSq(),h=Math.abs(1-a*a);let u,d,p,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qr).addScaledVector(Ps,d),p}intersectSphere(t,e){gn.subVectors(t.center,this.origin);const n=gn.dot(this.direction),s=gn.dot(gn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gn)!==null}intersectTriangle(t,e,n,s,r){Kr.subVectors(e,t),Ls.subVectors(n,t),jr.crossVectors(Kr,Ls);let a=this.direction.dot(jr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;An.subVectors(this.origin,t);const c=o*this.direction.dot(Ls.crossVectors(An,Ls));if(c<0)return null;const l=o*this.direction.dot(Kr.cross(An));if(l<0||c+l>a)return null;const h=-o*An.dot(jr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ne{constructor(t,e,n,s,r,a,o,c,l,h,u,d,p,g,x,f){ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,p,g,x,f)}set(t,e,n,s,r,a,o,c,l,h,u,d,p,g,x,f){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=x,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ne().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/_i.setFromMatrixColumn(t,0).length(),r=1/_i.setFromMatrixColumn(t,1).length(),a=1/_i.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,p=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){const d=c*h,p=c*u,g=l*h,x=l*u;e[0]=d+x*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=x+d*o,e[10]=a*c}else if(t.order==="ZXY"){const d=c*h,p=c*u,g=l*h,x=l*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const d=a*h,p=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=g*l-p,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const d=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+g,e[10]=d-x*u}else if(t.order==="XZY"){const d=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(td,t,ed)}lookAt(t,e,n){const s=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),Cn.crossVectors(n,Ye),Cn.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),Cn.crossVectors(n,Ye)),Cn.normalize(),Is.crossVectors(Ye,Cn),s[0]=Cn.x,s[4]=Is.x,s[8]=Ye.x,s[1]=Cn.y,s[5]=Is.y,s[9]=Ye.y,s[2]=Cn.z,s[6]=Is.z,s[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],f=n[10],m=n[14],S=n[3],_=n[7],v=n[11],T=n[15],E=s[0],b=s[4],L=s[8],B=s[12],M=s[1],A=s[5],G=s[9],K=s[13],I=s[2],F=s[6],k=s[10],Y=s[14],V=s[3],J=s[7],Q=s[11],it=s[15];return r[0]=a*E+o*M+c*I+l*V,r[4]=a*b+o*A+c*F+l*J,r[8]=a*L+o*G+c*k+l*Q,r[12]=a*B+o*K+c*Y+l*it,r[1]=h*E+u*M+d*I+p*V,r[5]=h*b+u*A+d*F+p*J,r[9]=h*L+u*G+d*k+p*Q,r[13]=h*B+u*K+d*Y+p*it,r[2]=g*E+x*M+f*I+m*V,r[6]=g*b+x*A+f*F+m*J,r[10]=g*L+x*G+f*k+m*Q,r[14]=g*B+x*K+f*Y+m*it,r[3]=S*E+_*M+v*I+T*V,r[7]=S*b+_*A+v*F+T*J,r[11]=S*L+_*G+v*k+T*Q,r[15]=S*B+_*K+v*Y+T*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],x=t[7],f=t[11],m=t[15];return g*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*p-n*c*p)+x*(+e*c*p-e*l*d+r*a*d-s*a*p+s*l*h-r*c*h)+f*(+e*l*u-e*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+m*(-s*o*h-e*c*u+e*o*d+s*a*u-n*a*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],x=t[13],f=t[14],m=t[15],S=u*f*l-x*d*l+x*c*p-o*f*p-u*c*m+o*d*m,_=g*d*l-h*f*l-g*c*p+a*f*p+h*c*m-a*d*m,v=h*x*l-g*u*l+g*o*p-a*x*p-h*o*m+a*u*m,T=g*u*c-h*x*c-g*o*d+a*x*d+h*o*f-a*u*f,E=e*S+n*_+s*v+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/E;return t[0]=S*b,t[1]=(x*d*r-u*f*r-x*s*p+n*f*p+u*s*m-n*d*m)*b,t[2]=(o*f*r-x*c*r+x*s*l-n*f*l-o*s*m+n*c*m)*b,t[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*p-n*c*p)*b,t[4]=_*b,t[5]=(h*f*r-g*d*r+g*s*p-e*f*p-h*s*m+e*d*m)*b,t[6]=(g*c*r-a*f*r-g*s*l+e*f*l+a*s*m-e*c*m)*b,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*p+e*c*p)*b,t[8]=v*b,t[9]=(g*u*r-h*x*r-g*n*p+e*x*p+h*n*m-e*u*m)*b,t[10]=(a*x*r-g*o*r+g*n*l-e*x*l-a*n*m+e*o*m)*b,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*p-e*o*p)*b,t[12]=T*b,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*f+e*u*f)*b,t[14]=(g*o*s-a*x*s-g*n*c+e*x*c+a*n*f-e*o*f)*b,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*d+e*o*d)*b,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,g=r*u,x=a*h,f=a*u,m=o*u,S=c*l,_=c*h,v=c*u,T=n.x,E=n.y,b=n.z;return s[0]=(1-(x+m))*T,s[1]=(p+v)*T,s[2]=(g-_)*T,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(d+m))*E,s[6]=(f+S)*E,s[7]=0,s[8]=(g+_)*b,s[9]=(f-S)*b,s[10]=(1-(d+x))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=_i.set(s[0],s[1],s[2]).length();const a=_i.set(s[4],s[5],s[6]).length(),o=_i.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],sn.copy(this);const l=1/r,h=1/a,u=1/o;return sn.elements[0]*=l,sn.elements[1]*=l,sn.elements[2]*=l,sn.elements[4]*=h,sn.elements[5]*=h,sn.elements[6]*=h,sn.elements[8]*=u,sn.elements[9]*=u,sn.elements[10]*=u,e.setFromRotationMatrix(sn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=wn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,g;if(o===wn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===pr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=wn){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*l,p=(n+s)*h;let g,x;if(o===wn)g=(a+r)*u,x=-2*u;else if(o===pr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const _i=new D,sn=new ne,td=new D(0,0,0),ed=new D(1,1,1),Cn=new D,Is=new D,Ye=new D,sc=new ne,rc=new Gn;class an{constructor(t=0,e=0,n=0,s=an.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rc.setFromEuler(this),this.setFromQuaternion(rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}an.DEFAULT_ORDER="XYZ";class $o{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let nd=0;const oc=new D,xi=new Gn,_n=new ne,Ds=new D,ts=new D,id=new D,sd=new Gn,ac=new D(1,0,0),cc=new D(0,1,0),lc=new D(0,0,1),rd={type:"added"},od={type:"removed"},Zr={type:"childadded",child:null},$r={type:"childremoved",child:null};class Se extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new D,e=new an,n=new Gn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Yt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xi.setFromAxisAngle(t,e),this.quaternion.multiply(xi),this}rotateOnWorldAxis(t,e){return xi.setFromAxisAngle(t,e),this.quaternion.premultiply(xi),this}rotateX(t){return this.rotateOnAxis(ac,t)}rotateY(t){return this.rotateOnAxis(cc,t)}rotateZ(t){return this.rotateOnAxis(lc,t)}translateOnAxis(t,e){return oc.copy(t).applyQuaternion(this.quaternion),this.position.add(oc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ac,t)}translateY(t){return this.translateOnAxis(cc,t)}translateZ(t){return this.translateOnAxis(lc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ds.copy(t):Ds.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(ts,Ds,this.up):_n.lookAt(Ds,ts,this.up),this.quaternion.setFromRotationMatrix(_n),s&&(_n.extractRotation(s.matrixWorld),xi.setFromRotationMatrix(_n),this.quaternion.premultiply(xi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(rd),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(od),$r.child=t,this.dispatchEvent($r),$r.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_n.multiply(t.parent.matrixWorld)),t.applyMatrix4(_n),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,t,id),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,sd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++){const r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++){const o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Se.DEFAULT_UP=new D(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const rn=new D,xn=new D,Jr=new D,vn=new D,vi=new D,yi=new D,hc=new D,Qr=new D,to=new D,eo=new D;class Qe{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),rn.subVectors(t,e),s.cross(rn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){rn.subVectors(s,e),xn.subVectors(n,e),Jr.subVectors(t,e);const a=rn.dot(rn),o=rn.dot(xn),c=rn.dot(Jr),l=xn.dot(xn),h=xn.dot(Jr),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vn.x),c.addScaledVector(a,vn.y),c.addScaledVector(o,vn.z),c)}static isFrontFacing(t,e,n,s){return rn.subVectors(n,e),xn.subVectors(t,e),rn.cross(xn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rn.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),rn.cross(xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Qe.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Qe.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Qe.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Qe.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Qe.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;vi.subVectors(s,n),yi.subVectors(r,n),Qr.subVectors(t,n);const c=vi.dot(Qr),l=yi.dot(Qr);if(c<=0&&l<=0)return e.copy(n);to.subVectors(t,s);const h=vi.dot(to),u=yi.dot(to);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(vi,a);eo.subVectors(t,r);const p=vi.dot(eo),g=yi.dot(eo);if(g>=0&&p<=g)return e.copy(r);const x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(yi,o);const f=h*g-p*u;if(f<=0&&u-h>=0&&p-g>=0)return hc.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(hc,o);const m=1/(f+x+d);return a=x*m,o=d*m,e.copy(n).addScaledVector(vi,a).addScaledVector(yi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Hl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function no(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=jo(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=no(a,r,t+1/3),this.g=no(a,r,t),this.b=no(a,r,t-1/3)}return ce.toWorkingColorSpace(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){const n=Hl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=Wr(t.r),this.g=Wr(t.g),this.b=Wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return ce.fromWorkingColorSpace(Ue.copy(this),t),Math.round(Ce(Ue.r*255,0,255))*65536+Math.round(Ce(Ue.g*255,0,255))*256+Math.round(Ce(Ue.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(Ue.copy(this),e);const n=Ue.r,s=Ue.g,r=Ue.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=Ge){ce.fromWorkingColorSpace(Ue.copy(this),t);const e=Ue.r,n=Ue.g,s=Ue.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Rn),this.setHSL(Rn.h+t,Rn.s+e,Rn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Rn),t.getHSL(Ns);const n=ls(Rn.h,Ns.h,e),s=ls(Rn.s,Ns.s,e),r=ls(Rn.l,Ns.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ue=new jt;jt.NAMES=Hl;let ad=0;class li extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=un(),this.name="",this.type="Material",this.blending=Bi,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ro,this.blendDst=Po,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$a,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=di,this.stencilZFail=di,this.stencilZPass=di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ro&&(n.blendSrc=this.blendSrc),this.blendDst!==Po&&(n.blendDst=this.blendDst),this.blendEquation!==ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==lr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$a&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class si extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Me=new D,Us=new ht;class Re{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=No,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return kl("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Us.fromBufferAttribute(this,e),Us.applyMatrix3(t),this.setXY(e,Us.x,Us.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=on(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=on(e,this.array)),e}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=on(e,this.array)),e}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=on(e,this.array)),e}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=on(e,this.array)),e}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array),r=se(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==No&&(t.usage=this.usage),t}}class Vl extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Xl extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ae extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}}let cd=0;const Ze=new ne,io=new Se,Mi=new D,qe=new Ms,es=new Ms,Ae=new D;class we extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=un(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bl(t)?Xl:Vl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return io.lookAt(t),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mi).negate(),this.translate(Mi.x,Mi.y,Mi.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ae(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Er);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];es.setFromBufferAttribute(o),this.morphTargetsRelative?(Ae.addVectors(qe.min,es.min),qe.expandByPoint(Ae),Ae.addVectors(qe.max,es.max),qe.expandByPoint(Ae)):(qe.expandByPoint(es.min),qe.expandByPoint(es.max))}qe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ae.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ae));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ae.fromBufferAttribute(o,l),c&&(Mi.fromBufferAttribute(t,l),Ae.add(Mi)),s=Math.max(s,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<n.count;L++)o[L]=new D,c[L]=new D;const l=new D,h=new D,u=new D,d=new ht,p=new ht,g=new ht,x=new D,f=new D;function m(L,B,M){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,B),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,B),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),p.sub(d),g.sub(d);const A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(A),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(A),o[L].add(x),o[B].add(x),o[M].add(x),c[L].add(f),c[B].add(f),c[M].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,B=S.length;L<B;++L){const M=S[L],A=M.start,G=M.count;for(let K=A,I=A+G;K<I;K+=3)m(t.getX(K+0),t.getX(K+1),t.getX(K+2))}const _=new D,v=new D,T=new D,E=new D;function b(L){T.fromBufferAttribute(s,L),E.copy(T);const B=o[L];_.copy(B),_.sub(T.multiplyScalar(T.dot(B))).normalize(),v.crossVectors(E,B);const A=v.dot(c[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,A)}for(let L=0,B=S.length;L<B;++L){const M=S[L],A=M.start,G=M.count;for(let K=A,I=A+G;K<I;K+=3)b(t.getX(K+0)),b(t.getX(K+1)),b(t.getX(K+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),x=t.getX(d+1),f=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,f),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let p=0,g=0;for(let x=0,f=c.length;x<f;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let m=0;m<h;m++)d[g++]=l[p++]}return new Re(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const uc=new ne,jn=new br,Os=new Er,dc=new D,Si=new D,wi=new D,Ei=new D,so=new D,Fs=new D,zs=new ht,Bs=new ht,ks=new ht,fc=new D,pc=new D,mc=new D,Gs=new D,Ws=new D;class xt extends Se{constructor(t=new we,e=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Fs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(so.fromBufferAttribute(u,t),a?Fs.addScaledVector(so,h):Fs.addScaledVector(so.sub(e),h))}e.add(Fs)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(r),jn.copy(t.ray).recast(t.near),!(Os.containsPoint(jn.origin)===!1&&(jn.intersectSphere(Os,dc)===null||jn.origin.distanceToSquared(dc)>(t.far-t.near)**2))&&(uc.copy(r).invert(),jn.copy(t.ray).applyMatrix4(uc),!(n.boundingBox!==null&&jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,jn)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const f=d[g],m=a[f.materialIndex],S=Math.max(f.start,p.start),_=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let v=S,T=_;v<T;v+=3){const E=o.getX(v),b=o.getX(v+1),L=o.getX(v+2);s=Hs(this,m,t,n,l,h,u,E,b,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){const S=o.getX(f),_=o.getX(f+1),v=o.getX(f+2);s=Hs(this,a,t,n,l,h,u,S,_,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const f=d[g],m=a[f.materialIndex],S=Math.max(f.start,p.start),_=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));for(let v=S,T=_;v<T;v+=3){const E=v,b=v+1,L=v+2;s=Hs(this,m,t,n,l,h,u,E,b,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){const S=f,_=f+1,v=f+2;s=Hs(this,a,t,n,l,h,u,S,_,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}}function ld(i,t,e,n,s,r,a,o){let c;if(t.side===Ve?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===kn,o),c===null)return null;Ws.copy(o),Ws.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ws);return l<e.near||l>e.far?null:{distance:l,point:Ws.clone(),object:i}}function Hs(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Si),i.getVertexPosition(c,wi),i.getVertexPosition(l,Ei);const h=ld(i,t,e,n,Si,wi,Ei,Gs);if(h){s&&(zs.fromBufferAttribute(s,o),Bs.fromBufferAttribute(s,c),ks.fromBufferAttribute(s,l),h.uv=Qe.getInterpolation(Gs,Si,wi,Ei,zs,Bs,ks,new ht)),r&&(zs.fromBufferAttribute(r,o),Bs.fromBufferAttribute(r,c),ks.fromBufferAttribute(r,l),h.uv1=Qe.getInterpolation(Gs,Si,wi,Ei,zs,Bs,ks,new ht)),a&&(fc.fromBufferAttribute(a,o),pc.fromBufferAttribute(a,c),mc.fromBufferAttribute(a,l),h.normal=Qe.getInterpolation(Gs,Si,wi,Ei,fc,pc,mc,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new D,materialIndex:0};Qe.getNormal(Si,wi,Ei,u.normal),h.face=u}return h}class re extends we{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function g(x,f,m,S,_,v,T,E,b,L,B){const M=v/b,A=T/L,G=v/2,K=T/2,I=E/2,F=b+1,k=L+1;let Y=0,V=0;const J=new D;for(let Q=0;Q<k;Q++){const it=Q*A-K;for(let ft=0;ft<F;ft++){const wt=ft*M-G;J[x]=wt*S,J[f]=it*_,J[m]=I,l.push(J.x,J.y,J.z),J[x]=0,J[f]=0,J[m]=E>0?1:-1,h.push(J.x,J.y,J.z),u.push(ft/b),u.push(1-Q/L),Y+=1}}for(let Q=0;Q<L;Q++)for(let it=0;it<b;it++){const ft=d+it+F*Q,wt=d+it+F*(Q+1),H=d+(it+1)+F*(Q+1),et=d+(it+1)+F*Q;c.push(ft,wt,et),c.push(wt,H,et),V+=6}o.addGroup(p,V,B),p+=V,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new re(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ki(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Be(i){const t={};for(let e=0;e<i.length;e++){const n=Ki(i[e]);for(const s in n)t[s]=n[s]}return t}function hd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yl(i){return i.getRenderTarget()===null?i.outputColorSpace:ce.workingColorSpace}const ud={clone:Ki,merge:Be};var dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class En extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dd,this.fragmentShader=fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ki(t.uniforms),this.uniformsGroups=hd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ql extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Pn=new D,gc=new ht,_c=new ht;class We extends ql{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ms*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ki*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(ki*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pn.x,Pn.y).multiplyScalar(-t/Pn.z),Pn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pn.x,Pn.y).multiplyScalar(-t/Pn.z)}getViewSize(t,e){return this.getViewBounds(t,gc,_c),e.subVectors(_c,gc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ki*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const bi=-90,Ti=1;class pd extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new We(bi,Ti,t,e);s.layers=this.layers,this.add(s);const r=new We(bi,Ti,t,e);r.layers=this.layers,this.add(r);const a=new We(bi,Ti,t,e);a.layers=this.layers,this.add(a);const o=new We(bi,Ti,t,e);o.layers=this.layers,this.add(o);const c=new We(bi,Ti,t,e);c.layers=this.layers,this.add(c);const l=new We(bi,Ti,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Kl extends Fe{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Vi,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class md extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Kl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ke}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new re(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:Fn});r.uniforms.tEquirect.value=e;const a=new xt(s,r),o=e.minFilter;return e.minFilter===Nn&&(e.minFilter=ke),new pd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const ro=new D,gd=new D,_d=new Yt;class In{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ro.subVectors(n,e).cross(gd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ro),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||_d.getNormalMatrix(t),s=this.coplanarPoint(ro).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zn=new Er,Vs=new D;class Jo{constructor(t=new In,e=new In,n=new In,s=new In,r=new In,a=new In){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],x=s[10],f=s[11],m=s[12],S=s[13],_=s[14],v=s[15];if(n[0].setComponents(c-r,d-l,f-p,v-m).normalize(),n[1].setComponents(c+r,d+l,f+p,v+m).normalize(),n[2].setComponents(c+a,d+h,f+g,v+S).normalize(),n[3].setComponents(c-a,d-h,f-g,v-S).normalize(),n[4].setComponents(c-o,d-u,f-x,v-_).normalize(),e===wn)n[5].setComponents(c+o,d+u,f+x,v+_).normalize();else if(e===pr)n[5].setComponents(o,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(t){return Zn.center.set(0,0,0),Zn.radius=.7071067811865476,Zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Vs.x=s.normal.x>0?t.max.x:t.min.x,Vs.y=s.normal.y>0?t.max.y:t.min.y,Vs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function jl(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xd(i,t){const e=t.isWebGL2,n=new WeakMap;function s(l,h){const u=l.array,d=l.usage,p=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,d),l.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function r(l,h,u){const d=h.array,p=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,l),p.count===-1&&g.length===0&&i.bufferSubData(u,0,d),g.length!==0){for(let x=0,f=g.length;x<f;x++){const m=g[x];e?i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}p.count!==-1&&(e?i.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):i.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){const d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);const u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:a,remove:o,update:c}}class ji extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,p=[],g=[],x=[],f=[];for(let m=0;m<h;m++){const S=m*d-a;for(let _=0;_<l;_++){const v=_*u-r;g.push(v,-S,0),x.push(0,0,1),f.push(_/o),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<o;S++){const _=S+l*m,v=S+l*(m+1),T=S+1+l*(m+1),E=S+1+l*m;p.push(_,v,E),p.push(v,T,E)}this.setIndex(p),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ji(t.width,t.height,t.widthSegments,t.heightSegments)}}var vd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yd=`#ifdef USE_ALPHAHASH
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
#endif`,Md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ed=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bd=`#ifdef USE_AOMAP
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
#endif`,Td=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ad=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Cd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Rd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ld=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Id=`#ifdef USE_IRIDESCENCE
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
#endif`,Dd=`#ifdef USE_BUMPMAP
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Wd=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Hd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vd=`vec3 transformedNormal = objectNormal;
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
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zd=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,$d=`#ifdef USE_ENVMAP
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
#endif`,Jd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,tf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ef=`#ifdef USE_ENVMAP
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
#endif`,nf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,of=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,af=`#ifdef USE_GRADIENTMAP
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
}`,cf=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,df=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,ff=`#ifdef USE_ENVMAP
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
#endif`,pf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xf=`PhysicalMaterial material;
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
#endif`,vf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,yf=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Mf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ef=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Tf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Af=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pf=`#if defined( USE_POINTS_UV )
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
#endif`,Lf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,If=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Df=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nf=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Uf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Of=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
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
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Ff=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,zf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hf=`#ifdef USE_NORMALMAP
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
#endif`,Vf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Zf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$f=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ep=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,ip=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,sp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,op=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ap=`#ifdef USE_SKINNING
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
#endif`,cp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lp=`#ifdef USE_SKINNING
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
#endif`,hp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,up=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fp=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	float startCompression = 0.8 - 0.04;
	float desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min(color.r, min(color.g, color.b));
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max(color.r, max(color.g, color.b));
	if (peak < startCompression) return color;
	float d = 1. - startCompression;
	float newPeak = 1. - d * d / (peak + d - startCompression);
	color *= newPeak / peak;
	float g = 1. - 1. / (desaturation * (peak - newPeak) + 1.);
	return mix(color, vec3(1, 1, 1), g);
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,pp=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mp=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mp=`uniform sampler2D t2D;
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
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tp=`#include <common>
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
}`,Ap=`#if DEPTH_PACKING == 3200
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
	#endif
}`,Cp=`#define DISTANCE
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
}`,Rp=`#define DISTANCE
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
}`,Pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ip=`uniform float scale;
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
}`,Dp=`uniform vec3 diffuse;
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
}`,Np=`#include <common>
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
}`,Up=`uniform vec3 diffuse;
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
}`,Op=`#define LAMBERT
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
}`,Fp=`#define LAMBERT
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
}`,zp=`#define MATCAP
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
}`,Bp=`#define MATCAP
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
}`,kp=`#define NORMAL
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
}`,Gp=`#define NORMAL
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
}`,Wp=`#define PHONG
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
}`,Hp=`#define PHONG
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
}`,Vp=`#define STANDARD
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
}`,Xp=`#define STANDARD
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
}`,Yp=`#define TOON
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
}`,qp=`#define TOON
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
}`,Kp=`uniform float size;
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
}`,jp=`uniform vec3 diffuse;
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
}`,Zp=`#include <common>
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
}`,$p=`uniform vec3 color;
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
}`,Jp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Qp=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:vd,alphahash_pars_fragment:yd,alphamap_fragment:Md,alphamap_pars_fragment:Sd,alphatest_fragment:wd,alphatest_pars_fragment:Ed,aomap_fragment:bd,aomap_pars_fragment:Td,batching_pars_vertex:Ad,batching_vertex:Cd,begin_vertex:Rd,beginnormal_vertex:Pd,bsdfs:Ld,iridescence_fragment:Id,bumpmap_pars_fragment:Dd,clipping_planes_fragment:Nd,clipping_planes_pars_fragment:Ud,clipping_planes_pars_vertex:Od,clipping_planes_vertex:Fd,color_fragment:zd,color_pars_fragment:Bd,color_pars_vertex:kd,color_vertex:Gd,common:Wd,cube_uv_reflection_fragment:Hd,defaultnormal_vertex:Vd,displacementmap_pars_vertex:Xd,displacementmap_vertex:Yd,emissivemap_fragment:qd,emissivemap_pars_fragment:Kd,colorspace_fragment:jd,colorspace_pars_fragment:Zd,envmap_fragment:$d,envmap_common_pars_fragment:Jd,envmap_pars_fragment:Qd,envmap_pars_vertex:tf,envmap_physical_pars_fragment:ff,envmap_vertex:ef,fog_vertex:nf,fog_pars_vertex:sf,fog_fragment:rf,fog_pars_fragment:of,gradientmap_pars_fragment:af,lightmap_fragment:cf,lightmap_pars_fragment:lf,lights_lambert_fragment:hf,lights_lambert_pars_fragment:uf,lights_pars_begin:df,lights_toon_fragment:pf,lights_toon_pars_fragment:mf,lights_phong_fragment:gf,lights_phong_pars_fragment:_f,lights_physical_fragment:xf,lights_physical_pars_fragment:vf,lights_fragment_begin:yf,lights_fragment_maps:Mf,lights_fragment_end:Sf,logdepthbuf_fragment:wf,logdepthbuf_pars_fragment:Ef,logdepthbuf_pars_vertex:bf,logdepthbuf_vertex:Tf,map_fragment:Af,map_pars_fragment:Cf,map_particle_fragment:Rf,map_particle_pars_fragment:Pf,metalnessmap_fragment:Lf,metalnessmap_pars_fragment:If,morphinstance_vertex:Df,morphcolor_vertex:Nf,morphnormal_vertex:Uf,morphtarget_pars_vertex:Of,morphtarget_vertex:Ff,normal_fragment_begin:zf,normal_fragment_maps:Bf,normal_pars_fragment:kf,normal_pars_vertex:Gf,normal_vertex:Wf,normalmap_pars_fragment:Hf,clearcoat_normal_fragment_begin:Vf,clearcoat_normal_fragment_maps:Xf,clearcoat_pars_fragment:Yf,iridescence_pars_fragment:qf,opaque_fragment:Kf,packing:jf,premultiplied_alpha_fragment:Zf,project_vertex:$f,dithering_fragment:Jf,dithering_pars_fragment:Qf,roughnessmap_fragment:tp,roughnessmap_pars_fragment:ep,shadowmap_pars_fragment:np,shadowmap_pars_vertex:ip,shadowmap_vertex:sp,shadowmask_pars_fragment:rp,skinbase_vertex:op,skinning_pars_vertex:ap,skinning_vertex:cp,skinnormal_vertex:lp,specularmap_fragment:hp,specularmap_pars_fragment:up,tonemapping_fragment:dp,tonemapping_pars_fragment:fp,transmission_fragment:pp,transmission_pars_fragment:mp,uv_pars_fragment:gp,uv_pars_vertex:_p,uv_vertex:xp,worldpos_vertex:vp,background_vert:yp,background_frag:Mp,backgroundCube_vert:Sp,backgroundCube_frag:wp,cube_vert:Ep,cube_frag:bp,depth_vert:Tp,depth_frag:Ap,distanceRGBA_vert:Cp,distanceRGBA_frag:Rp,equirect_vert:Pp,equirect_frag:Lp,linedashed_vert:Ip,linedashed_frag:Dp,meshbasic_vert:Np,meshbasic_frag:Up,meshlambert_vert:Op,meshlambert_frag:Fp,meshmatcap_vert:zp,meshmatcap_frag:Bp,meshnormal_vert:kp,meshnormal_frag:Gp,meshphong_vert:Wp,meshphong_frag:Hp,meshphysical_vert:Vp,meshphysical_frag:Xp,meshtoon_vert:Yp,meshtoon_frag:qp,points_vert:Kp,points_frag:jp,shadow_vert:Zp,shadow_frag:$p,sprite_vert:Jp,sprite_frag:Qp},gt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},hn={basic:{uniforms:Be([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Be([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Be([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Be([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Be([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Be([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Be([gt.points,gt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Be([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Be([gt.common,gt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Be([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Be([gt.sprite,gt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Be([gt.common,gt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Be([gt.lights,gt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};hn.physical={uniforms:Be([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const Xs={r:0,b:0,g:0},$n=new an,tm=new ne;function em(i,t,e,n,s,r,a){const o=new jt(0);let c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(f,m){let S=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?e:t).get(_)),_===null?x(o,c):_&&_.isColor&&(x(_,1),S=!0);const v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Sr)?(h===void 0&&(h=new xt(new re(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:Ki(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),$n.copy(m.backgroundRotation),$n.x*=-1,$n.y*=-1,$n.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&($n.y*=-1,$n.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tm.makeRotationFromEuler($n)),h.material.toneMapped=ce.getTransfer(_.colorSpace)!==ue,(u!==_||d!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,p=i.toneMapping),h.layers.enableAll(),f.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new xt(new ji(2,2),new En({name:"BackgroundMaterial",uniforms:Ki(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=ce.getTransfer(_.colorSpace)!==ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,p=i.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))}function x(f,m){f.getRGB(Xs,Yl(i)),n.buffers.color.setClear(Xs.r,Xs.g,Xs.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(f,m=1){o.set(f),c=m,x(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(f){c=f,x(o,c)},render:g}}function nm(i,t,e,n){const s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=f(null);let l=c,h=!1;function u(I,F,k,Y,V){let J=!1;if(a){const Q=x(Y,k,F);l!==Q&&(l=Q,p(l.object)),J=m(I,Y,k,V),J&&S(I,Y,k,V)}else{const Q=F.wireframe===!0;(l.geometry!==Y.id||l.program!==k.id||l.wireframe!==Q)&&(l.geometry=Y.id,l.program=k.id,l.wireframe=Q,J=!0)}V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(J||h)&&(h=!1,L(I,F,k,Y),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(I){return n.isWebGL2?i.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return n.isWebGL2?i.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function x(I,F,k){const Y=k.wireframe===!0;let V=o[I.id];V===void 0&&(V={},o[I.id]=V);let J=V[F.id];J===void 0&&(J={},V[F.id]=J);let Q=J[Y];return Q===void 0&&(Q=f(d()),J[Y]=Q),Q}function f(I){const F=[],k=[],Y=[];for(let V=0;V<s;V++)F[V]=0,k[V]=0,Y[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:Y,object:I,attributes:{},index:null}}function m(I,F,k,Y){const V=l.attributes,J=F.attributes;let Q=0;const it=k.getAttributes();for(const ft in it)if(it[ft].location>=0){const H=V[ft];let et=J[ft];if(et===void 0&&(ft==="instanceMatrix"&&I.instanceMatrix&&(et=I.instanceMatrix),ft==="instanceColor"&&I.instanceColor&&(et=I.instanceColor)),H===void 0||H.attribute!==et||et&&H.data!==et.data)return!0;Q++}return l.attributesNum!==Q||l.index!==Y}function S(I,F,k,Y){const V={},J=F.attributes;let Q=0;const it=k.getAttributes();for(const ft in it)if(it[ft].location>=0){let H=J[ft];H===void 0&&(ft==="instanceMatrix"&&I.instanceMatrix&&(H=I.instanceMatrix),ft==="instanceColor"&&I.instanceColor&&(H=I.instanceColor));const et={};et.attribute=H,H&&H.data&&(et.data=H.data),V[ft]=et,Q++}l.attributes=V,l.attributesNum=Q,l.index=Y}function _(){const I=l.newAttributes;for(let F=0,k=I.length;F<k;F++)I[F]=0}function v(I){T(I,0)}function T(I,F){const k=l.newAttributes,Y=l.enabledAttributes,V=l.attributeDivisors;k[I]=1,Y[I]===0&&(i.enableVertexAttribArray(I),Y[I]=1),V[I]!==F&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,F),V[I]=F)}function E(){const I=l.newAttributes,F=l.enabledAttributes;for(let k=0,Y=F.length;k<Y;k++)F[k]!==I[k]&&(i.disableVertexAttribArray(k),F[k]=0)}function b(I,F,k,Y,V,J,Q){Q===!0?i.vertexAttribIPointer(I,F,k,V,J):i.vertexAttribPointer(I,F,k,Y,V,J)}function L(I,F,k,Y){if(n.isWebGL2===!1&&(I.isInstancedMesh||Y.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();const V=Y.attributes,J=k.getAttributes(),Q=F.defaultAttributeValues;for(const it in J){const ft=J[it];if(ft.location>=0){let wt=V[it];if(wt===void 0&&(it==="instanceMatrix"&&I.instanceMatrix&&(wt=I.instanceMatrix),it==="instanceColor"&&I.instanceColor&&(wt=I.instanceColor)),wt!==void 0){const H=wt.normalized,et=wt.itemSize,_t=e.get(wt);if(_t===void 0)continue;const Tt=_t.buffer,Mt=_t.type,lt=_t.bytesPerElement,Ot=n.isWebGL2===!0&&(Mt===i.INT||Mt===i.UNSIGNED_INT||wt.gpuType===Pl);if(wt.isInterleavedBufferAttribute){const st=wt.data,z=st.stride,Ft=wt.offset;if(st.isInstancedInterleavedBuffer){for(let mt=0;mt<ft.locationSize;mt++)T(ft.location+mt,st.meshPerAttribute);I.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let mt=0;mt<ft.locationSize;mt++)v(ft.location+mt);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let mt=0;mt<ft.locationSize;mt++)b(ft.location+mt,et/ft.locationSize,Mt,H,z*lt,(Ft+et/ft.locationSize*mt)*lt,Ot)}else{if(wt.isInstancedBufferAttribute){for(let st=0;st<ft.locationSize;st++)T(ft.location+st,wt.meshPerAttribute);I.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let st=0;st<ft.locationSize;st++)v(ft.location+st);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let st=0;st<ft.locationSize;st++)b(ft.location+st,et/ft.locationSize,Mt,H,et*lt,et/ft.locationSize*st*lt,Ot)}}else if(Q!==void 0){const H=Q[it];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(ft.location,H);break;case 3:i.vertexAttrib3fv(ft.location,H);break;case 4:i.vertexAttrib4fv(ft.location,H);break;default:i.vertexAttrib1fv(ft.location,H)}}}}E()}function B(){G();for(const I in o){const F=o[I];for(const k in F){const Y=F[k];for(const V in Y)g(Y[V].object),delete Y[V];delete F[k]}delete o[I]}}function M(I){if(o[I.id]===void 0)return;const F=o[I.id];for(const k in F){const Y=F[k];for(const V in Y)g(Y[V].object),delete Y[V];delete F[k]}delete o[I.id]}function A(I){for(const F in o){const k=o[F];if(k[I.id]===void 0)continue;const Y=k[I.id];for(const V in Y)g(Y[V].object),delete Y[V];delete k[I.id]}}function G(){K(),h=!0,l!==c&&(l=c,p(l.object))}function K(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:G,resetDefaultState:K,dispose:B,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:v,disableUnusedAttributes:E}}function im(i,t,e,n){const s=n.isWebGL2;let r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,d){if(d===0)return;let p,g;if(s)p=i,g="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,h,u,d),e.update(u,r,d)}function l(h,u,d){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x];e.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function sm(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext";let o=e.precision!==void 0?e.precision:"highp";const c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);const l=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),f=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,v=a||t.has("OES_texture_float"),T=_&&v,E=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:f,maxVaryings:m,maxFragmentUniforms:S,vertexTextures:_,floatFragmentTextures:v,floatVertexTextures:T,maxSamples:E}}function rm(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new In,o=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,x=u.clipIntersection,f=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!f)r?h(null):l();else{const S=r?0:n,_=S*4;let v=m.clippingState||null;c.value=v,v=h(g,d,_,p);for(let T=0;T!==_;++T)v[T]=e[T];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){const x=u!==null?u.length:0;let f=null;if(x!==0){if(f=c.value,g!==!0||f===null){const m=p+x*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(f===null||f.length<m)&&(f=new Float32Array(m));for(let _=0,v=p;_!==x;++_,v+=4)a.copy(u[_]).applyMatrix4(S,o),a.normal.toArray(f,v),f[v+3]=a.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}function om(i){let t=new WeakMap;function e(a,o){return o===Lo?a.mapping=Vi:o===Io&&(a.mapping=Xi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Lo||o===Io)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new md(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Zl extends ql{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ni=4,xc=[.125,.215,.35,.446,.526,.582],ei=20,oo=new Zl,vc=new jt;let ao=null,co=0,lo=0;const Qn=(1+Math.sqrt(5))/2,Ai=1/Qn,yc=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,Qn,Ai),new D(0,Qn,-Ai),new D(Ai,0,Qn),new D(-Ai,0,Qn),new D(Qn,Ai,0),new D(-Qn,Ai,0)];class Mc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ao=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ec(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ao,co,lo),t.scissorTest=!1,Ys(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vi||t.mapping===Xi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ao=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ke,minFilter:ke,generateMipmaps:!1,type:ps,format:Je,colorSpace:Hn,depthBuffer:!1},s=Sc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=am(r)),this._blurMaterial=cm(r,t,e)}return s}_compileMaterial(t){const e=new xt(this._lodPlanes[0],t);this._renderer.compile(e,oo)}_sceneToCubeUV(t,e,n,s){const o=new We(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(vc),h.toneMapping=zn,h.autoClear=!1;const p=new si({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),g=new xt(new re,p);let x=!1;const f=t.background;f?f.isColor&&(p.color.copy(f),t.background=null,x=!0):(p.color.copy(vc),x=!0);for(let m=0;m<6;m++){const S=m%3;S===0?(o.up.set(0,c[m],0),o.lookAt(l[m],0,0)):S===1?(o.up.set(0,0,c[m]),o.lookAt(0,l[m],0)):(o.up.set(0,c[m],0),o.lookAt(0,0,l[m]));const _=this._cubeSize;Ys(s,S*_,m>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Vi||t.mapping===Xi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ec()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new xt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Ys(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,oo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=yc[(s-1)%yc.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new xt(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ei-1),x=r/g,f=isFinite(r)?1+Math.floor(h*x):ei;f>ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${ei}`);const m=[];let S=0;for(let b=0;b<ei;++b){const L=b/x,B=Math.exp(-L*L/2);m.push(B),b===0?S+=B:b<f&&(S+=2*B)}for(let b=0;b<m.length;b++)m[b]=m[b]/S;d.envMap.value=t.texture,d.samples.value=f,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;const v=this._sizeLods[s],T=3*v*(s>_-Ni?s-_+Ni:0),E=4*(this._cubeSize-v);Ys(e,T,E,3*v,2*v),c.setRenderTarget(e),c.render(u,oo)}}function am(i){const t=[],e=[],n=[];let s=i;const r=i-Ni+1+xc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Ni?c=xc[a-i+Ni-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,f=2,m=1,S=new Float32Array(x*g*p),_=new Float32Array(f*g*p),v=new Float32Array(m*g*p);for(let E=0;E<p;E++){const b=E%3*2/3-1,L=E>2?0:-1,B=[b,L,0,b+2/3,L,0,b+2/3,L+1,0,b,L,0,b+2/3,L+1,0,b,L+1,0];S.set(B,x*g*E),_.set(d,f*g*E);const M=[E,E,E,E,E,E];v.set(M,m*g*E)}const T=new we;T.setAttribute("position",new Re(S,x)),T.setAttribute("uv",new Re(_,f)),T.setAttribute("faceIndex",new Re(v,m)),t.push(T),s>Ni&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Sc(i,t,e){const n=new ri(i,t,e);return n.texture.mapping=Sr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ys(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function cm(i,t,e){const n=new Float32Array(ei),s=new D(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function wc(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Ec(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Qo(){return`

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
	`}function lm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Lo||c===Io,h=c===Vi||c===Xi;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new Mc(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{const u=o.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Mc(i));const d=l?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function hm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function um(i,t,e,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const x=d.morphAttributes[g];for(let f=0,m=x.length;f<m;f++)t.remove(x[f])}d.removeEventListener("dispose",a),delete s[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const x=p[g];for(let f=0,m=x.length;f<m;f++)t.update(x[f],i.ARRAY_BUFFER)}}function l(u){const d=[],p=u.index,g=u.attributes.position;let x=0;if(p!==null){const S=p.array;x=p.version;for(let _=0,v=S.length;_<v;_+=3){const T=S[_+0],E=S[_+1],b=S[_+2];d.push(T,E,E,b,b,T)}}else if(g!==void 0){const S=g.array;x=g.version;for(let _=0,v=S.length/3-1;_<v;_+=3){const T=_+0,E=_+1,b=_+2;d.push(T,E,E,b,b,T)}}else return;const f=new(Bl(d)?Xl:Vl)(d,1);f.version=x;const m=r.get(u);m&&t.remove(m),r.set(u,f)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function dm(i,t,e,n){const s=n.isWebGL2;let r;function a(p){r=p}let o,c;function l(p){o=p.type,c=p.bytesPerElement}function h(p,g){i.drawElements(r,g,o,p*c),e.update(g,r,1)}function u(p,g,x){if(x===0)return;let f,m;if(s)f=i,m="drawElementsInstanced";else if(f=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",f===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[m](r,g,o,p*c,x),e.update(g,r,x)}function d(p,g,x){if(x===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<x;m++)this.render(p[m]/c,g[m]);else{f.multiDrawElementsWEBGL(r,g,0,o,p,0,x);let m=0;for(let S=0;S<x;S++)m+=g[S];e.update(m,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function fm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function pm(i,t){return i[0]-t[0]}function mm(i,t){return Math.abs(t[1])-Math.abs(i[1])}function gm(i,t,e){const n={},s=new Float32Array(8),r=new WeakMap,a=new fe,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,u){const d=l.morphTargetInfluences;if(t.isWebGL2===!0){const g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=g!==void 0?g.length:0;let f=r.get(h);if(f===void 0||f.count!==x){let K=function(){A.dispose(),r.delete(h),h.removeEventListener("dispose",K)};var p=K;f!==void 0&&f.texture.dispose();const m=h.morphAttributes.position!==void 0,S=h.morphAttributes.normal!==void 0,_=h.morphAttributes.color!==void 0,v=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],E=h.morphAttributes.color||[];let b=0;m===!0&&(b=1),S===!0&&(b=2),_===!0&&(b=3);let L=h.attributes.position.count*b,B=1;L>t.maxTextureSize&&(B=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const M=new Float32Array(L*B*4*x),A=new Wl(M,L,B,x);A.type=Mn,A.needsUpdate=!0;const G=b*4;for(let I=0;I<x;I++){const F=v[I],k=T[I],Y=E[I],V=L*B*4*I;for(let J=0;J<F.count;J++){const Q=J*G;m===!0&&(a.fromBufferAttribute(F,J),M[V+Q+0]=a.x,M[V+Q+1]=a.y,M[V+Q+2]=a.z,M[V+Q+3]=0),S===!0&&(a.fromBufferAttribute(k,J),M[V+Q+4]=a.x,M[V+Q+5]=a.y,M[V+Q+6]=a.z,M[V+Q+7]=0),_===!0&&(a.fromBufferAttribute(Y,J),M[V+Q+8]=a.x,M[V+Q+9]=a.y,M[V+Q+10]=a.z,M[V+Q+11]=Y.itemSize===4?a.w:1)}}f={count:x,texture:A,size:new ht(L,B)},r.set(h,f),h.addEventListener("dispose",K)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",l.morphTexture,e);else{let m=0;for(let _=0;_<d.length;_++)m+=d[_];const S=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",S),u.getUniforms().setValue(i,"morphTargetInfluences",d)}u.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}else{const g=d===void 0?0:d.length;let x=n[h.id];if(x===void 0||x.length!==g){x=[];for(let v=0;v<g;v++)x[v]=[v,0];n[h.id]=x}for(let v=0;v<g;v++){const T=x[v];T[0]=v,T[1]=d[v]}x.sort(mm);for(let v=0;v<8;v++)v<g&&x[v][1]?(o[v][0]=x[v][0],o[v][1]=x[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(pm);const f=h.morphAttributes.position,m=h.morphAttributes.normal;let S=0;for(let v=0;v<8;v++){const T=o[v],E=T[0],b=T[1];E!==Number.MAX_SAFE_INTEGER&&b?(f&&h.getAttribute("morphTarget"+v)!==f[E]&&h.setAttribute("morphTarget"+v,f[E]),m&&h.getAttribute("morphNormal"+v)!==m[E]&&h.setAttribute("morphNormal"+v,m[E]),s[v]=b,S+=b):(f&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),m&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}const _=h.morphTargetsRelative?1:1-S;u.getUniforms().setValue(i,"morphTargetBaseInfluence",_),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function _m(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}class $l extends Fe{constructor(t,e,n,s,r,a,o,c,l,h){if(h=h!==void 0?h:ii,h!==ii&&h!==qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ii&&(n=Un),n===void 0&&h===qi&&(n=ni),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Oe,this.minFilter=c!==void 0?c:Oe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Jl=new Fe,Ql=new $l(1,1);Ql.compareFunction=zl;const th=new Wl,eh=new Ju,nh=new Kl,bc=[],Tc=[],Ac=new Float32Array(16),Cc=new Float32Array(9),Rc=new Float32Array(4);function Zi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=bc[s];if(r===void 0&&(r=new Float32Array(s),bc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Tr(i,t){let e=Tc[t];e===void 0&&(e=new Int32Array(t),Tc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function xm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),be(e,t)}}function ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),be(e,t)}}function Mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),be(e,t)}}function Sm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(Ee(e,n))return;Rc.set(n),i.uniformMatrix2fv(this.addr,!1,Rc),be(e,n)}}function wm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(Ee(e,n))return;Cc.set(n),i.uniformMatrix3fv(this.addr,!1,Cc),be(e,n)}}function Em(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(Ee(e,n))return;Ac.set(n),i.uniformMatrix4fv(this.addr,!1,Ac),be(e,n)}}function bm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),be(e,t)}}function Am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),be(e,t)}}function Cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),be(e,t)}}function Rm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),be(e,t)}}function Lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),be(e,t)}}function Im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),be(e,t)}}function Dm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);const r=this.type===i.SAMPLER_2D_SHADOW?Ql:Jl;e.setTexture2D(t||r,s)}function Nm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||eh,s)}function Um(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||nh,s)}function Om(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||th,s)}function Fm(i){switch(i){case 5126:return xm;case 35664:return vm;case 35665:return ym;case 35666:return Mm;case 35674:return Sm;case 35675:return wm;case 35676:return Em;case 5124:case 35670:return bm;case 35667:case 35671:return Tm;case 35668:case 35672:return Am;case 35669:case 35673:return Cm;case 5125:return Rm;case 36294:return Pm;case 36295:return Lm;case 36296:return Im;case 35678:case 36198:case 36298:case 36306:case 35682:return Dm;case 35679:case 36299:case 36307:return Nm;case 35680:case 36300:case 36308:case 36293:return Um;case 36289:case 36303:case 36311:case 36292:return Om}}function zm(i,t){i.uniform1fv(this.addr,t)}function Bm(i,t){const e=Zi(t,this.size,2);i.uniform2fv(this.addr,e)}function km(i,t){const e=Zi(t,this.size,3);i.uniform3fv(this.addr,e)}function Gm(i,t){const e=Zi(t,this.size,4);i.uniform4fv(this.addr,e)}function Wm(i,t){const e=Zi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hm(i,t){const e=Zi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Vm(i,t){const e=Zi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xm(i,t){i.uniform1iv(this.addr,t)}function Ym(i,t){i.uniform2iv(this.addr,t)}function qm(i,t){i.uniform3iv(this.addr,t)}function Km(i,t){i.uniform4iv(this.addr,t)}function jm(i,t){i.uniform1uiv(this.addr,t)}function Zm(i,t){i.uniform2uiv(this.addr,t)}function $m(i,t){i.uniform3uiv(this.addr,t)}function Jm(i,t){i.uniform4uiv(this.addr,t)}function Qm(i,t,e){const n=this.cache,s=t.length,r=Tr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Jl,r[a])}function tg(i,t,e){const n=this.cache,s=t.length,r=Tr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||eh,r[a])}function eg(i,t,e){const n=this.cache,s=t.length,r=Tr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||nh,r[a])}function ng(i,t,e){const n=this.cache,s=t.length,r=Tr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||th,r[a])}function ig(i){switch(i){case 5126:return zm;case 35664:return Bm;case 35665:return km;case 35666:return Gm;case 35674:return Wm;case 35675:return Hm;case 35676:return Vm;case 5124:case 35670:return Xm;case 35667:case 35671:return Ym;case 35668:case 35672:return qm;case 35669:case 35673:return Km;case 5125:return jm;case 36294:return Zm;case 36295:return $m;case 36296:return Jm;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return ng}}class sg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Fm(e.type)}}class rg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ig(e.type)}}class og{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const ho=/(\w+)(\])?(\[|\.)?/g;function Pc(i,t){i.seq.push(t),i.map[t.id]=t}function ag(i,t,e){const n=i.name,s=n.length;for(ho.lastIndex=0;;){const r=ho.exec(n),a=ho.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Pc(e,l===void 0?new sg(o,i,t):new rg(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new og(o),Pc(e,u)),e=u}}}class ar{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);ag(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Lc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const cg=37297;let lg=0;function hg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function ug(i){const t=ce.getPrimaries(ce.workingColorSpace),e=ce.getPrimaries(i);let n;switch(t===e?n="":t===fr&&e===dr?n="LinearDisplayP3ToLinearSRGB":t===dr&&e===fr&&(n="LinearSRGBToLinearDisplayP3"),i){case Hn:case wr:return[n,"LinearTransferOETF"];case Ge:case Ko:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Ic(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+hg(i.getShaderSource(t),a)}else return s}function dg(i,t){const e=ug(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function fg(i,t){let e;switch(t){case au:e="Linear";break;case cu:e="Reinhard";break;case lu:e="OptimizedCineon";break;case Cl:e="ACESFilmic";break;case uu:e="AgX";break;case du:e="Neutral";break;case hu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function pg(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.alphaToCoverage||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ui).join(`
`)}function mg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ui).join(`
`)}function gg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _g(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ui(i){return i!==""}function Dc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fo(i){return i.replace(xg,yg)}const vg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function yg(i,t){let e=Xt[t];if(e===void 0){const n=vg.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fo(e)}const Mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uc(i){return i.replace(Mg,Sg)}function Sg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	`;return i.isWebGL2&&(t+=`precision ${i.precision} sampler3D;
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
		`),i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function wg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Tl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yn&&(t="SHADOWMAP_TYPE_VSM"),t}function Eg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vi:case Xi:t="ENVMAP_TYPE_CUBE";break;case Sr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function bg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Xi:t="ENVMAP_MODE_REFRACTION";break}return t}function Tg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Al:t="ENVMAP_BLENDING_MULTIPLY";break;case ru:t="ENVMAP_BLENDING_MIX";break;case ou:t="ENVMAP_BLENDING_ADD";break}return t}function Ag(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Cg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=wg(e),l=Eg(e),h=bg(e),u=Tg(e),d=Ag(e),p=e.isWebGL2?"":pg(e),g=mg(e),x=gg(r),f=s.createProgram();let m,S,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ui).join(`
`),m.length>0&&(m+=`
`),S=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ui).join(`
`),S.length>0&&(S+=`
`)):(m=[Oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ui).join(`
`),S=[p,Oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zn?"#define TONE_MAPPING":"",e.toneMapping!==zn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==zn?fg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,dg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ui).join(`
`)),a=Fo(a),a=Dc(a,e),a=Nc(a,e),o=Fo(o),o=Dc(o,e),o=Nc(o,e),a=Uc(a),o=Uc(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,S=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Ja?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ja?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const v=_+m+a,T=_+S+o,E=Lc(s,s.VERTEX_SHADER,v),b=Lc(s,s.FRAGMENT_SHADER,T);s.attachShader(f,E),s.attachShader(f,b),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function L(G){if(i.debug.checkShaderErrors){const K=s.getProgramInfoLog(f).trim(),I=s.getShaderInfoLog(E).trim(),F=s.getShaderInfoLog(b).trim();let k=!0,Y=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,E,b);else{const V=Ic(s,E,"vertex"),J=Ic(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+K+`
`+V+`
`+J)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(I===""||F==="")&&(Y=!1);Y&&(G.diagnostics={runnable:k,programLog:K,vertexShader:{log:I,prefix:m},fragmentShader:{log:F,prefix:S}})}s.deleteShader(E),s.deleteShader(b),B=new ar(s,f),M=_g(s,f)}let B;this.getUniforms=function(){return B===void 0&&L(this),B};let M;this.getAttributes=function(){return M===void 0&&L(this),M};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(f,cg)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lg++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=E,this.fragmentShader=b,this}let Rg=0;class Pg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Lg(t),e.set(t,n)),n}}class Lg{constructor(t){this.id=Rg++,this.code=t,this.usedTimes=0}}function Ig(i,t,e,n,s,r,a){const o=new $o,c=new Pg,l=new Set,h=[],u=s.isWebGL2,d=s.logarithmicDepthBuffer,p=s.vertexTextures;let g=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,A,G,K,I){const F=K.fog,k=I.geometry,Y=M.isMeshStandardMaterial?K.environment:null,V=(M.isMeshStandardMaterial?e:t).get(M.envMap||Y),J=V&&V.mapping===Sr?V.image.height:null,Q=x[M.type];M.precision!==null&&(g=s.getMaxPrecision(M.precision),g!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",g,"instead."));const it=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ft=it!==void 0?it.length:0;let wt=0;k.morphAttributes.position!==void 0&&(wt=1),k.morphAttributes.normal!==void 0&&(wt=2),k.morphAttributes.color!==void 0&&(wt=3);let H,et,_t,Tt;if(Q){const ie=hn[Q];H=ie.vertexShader,et=ie.fragmentShader}else H=M.vertexShader,et=M.fragmentShader,c.update(M),_t=c.getVertexShaderID(M),Tt=c.getFragmentShaderID(M);const Mt=i.getRenderTarget(),lt=I.isInstancedMesh===!0,Ot=I.isBatchedMesh===!0,st=!!M.map,z=!!M.matcap,Ft=!!V,mt=!!M.aoMap,Ct=!!M.lightMap,At=!!M.bumpMap,Nt=!!M.normalMap,Rt=!!M.displacementMap,zt=!!M.emissiveMap,$t=!!M.metalnessMap,P=!!M.roughnessMap,w=M.anisotropy>0,$=M.clearcoat>0,tt=M.iridescence>0,ot=M.sheen>0,rt=M.transmission>0,kt=w&&!!M.anisotropyMap,Dt=$&&!!M.clearcoatMap,pt=$&&!!M.clearcoatNormalMap,vt=$&&!!M.clearcoatRoughnessMap,Gt=tt&&!!M.iridescenceMap,ut=tt&&!!M.iridescenceThicknessMap,_e=ot&&!!M.sheenColorMap,qt=ot&&!!M.sheenRoughnessMap,It=!!M.specularMap,Et=!!M.specularColorMap,Pt=!!M.specularIntensityMap,N=rt&&!!M.transmissionMap,nt=rt&&!!M.thicknessMap,bt=!!M.gradientMap,O=!!M.alphaMap,ct=M.alphaTest>0,X=!!M.alphaHash,at=!!M.extensions;let yt=zn;M.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(yt=i.toneMapping);const Zt={isWebGL2:u,shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:H,fragmentShader:et,defines:M.defines,customVertexShaderID:_t,customFragmentShaderID:Tt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:g,batching:Ot,instancing:lt,instancingColor:lt&&I.instanceColor!==null,instancingMorph:lt&&I.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Mt===null?i.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Hn,alphaToCoverage:!!M.alphaToCoverage,map:st,matcap:z,envMap:Ft,envMapMode:Ft&&V.mapping,envMapCubeUVHeight:J,aoMap:mt,lightMap:Ct,bumpMap:At,normalMap:Nt,displacementMap:p&&Rt,emissiveMap:zt,normalMapObjectSpace:Nt&&M.normalMapType===bu,normalMapTangentSpace:Nt&&M.normalMapType===Fl,metalnessMap:$t,roughnessMap:P,anisotropy:w,anisotropyMap:kt,clearcoat:$,clearcoatMap:Dt,clearcoatNormalMap:pt,clearcoatRoughnessMap:vt,iridescence:tt,iridescenceMap:Gt,iridescenceThicknessMap:ut,sheen:ot,sheenColorMap:_e,sheenRoughnessMap:qt,specularMap:It,specularColorMap:Et,specularIntensityMap:Pt,transmission:rt,transmissionMap:N,thicknessMap:nt,gradientMap:bt,opaque:M.transparent===!1&&M.blending===Bi&&M.alphaToCoverage===!1,alphaMap:O,alphaTest:ct,alphaHash:X,combine:M.combine,mapUv:st&&f(M.map.channel),aoMapUv:mt&&f(M.aoMap.channel),lightMapUv:Ct&&f(M.lightMap.channel),bumpMapUv:At&&f(M.bumpMap.channel),normalMapUv:Nt&&f(M.normalMap.channel),displacementMapUv:Rt&&f(M.displacementMap.channel),emissiveMapUv:zt&&f(M.emissiveMap.channel),metalnessMapUv:$t&&f(M.metalnessMap.channel),roughnessMapUv:P&&f(M.roughnessMap.channel),anisotropyMapUv:kt&&f(M.anisotropyMap.channel),clearcoatMapUv:Dt&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:pt&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&f(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:qt&&f(M.sheenRoughnessMap.channel),specularMapUv:It&&f(M.specularMap.channel),specularColorMapUv:Et&&f(M.specularColorMap.channel),specularIntensityMapUv:Pt&&f(M.specularIntensityMap.channel),transmissionMapUv:N&&f(M.transmissionMap.channel),thicknessMapUv:nt&&f(M.thicknessMap.channel),alphaMapUv:O&&f(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Nt||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(st||O),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:I.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:wt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:st&&M.map.isVideoTexture===!0&&ce.getTransfer(M.map.colorSpace)===ue,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pe,flipSided:M.side===Ve,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:at&&M.extensions.derivatives===!0,extensionFragDepth:at&&M.extensions.fragDepth===!0,extensionDrawBuffers:at&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:at&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:at&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:at&&M.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function S(M){const A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(const G in M.defines)A.push(G),A.push(M.defines[G]);return M.isRawShaderMaterial===!1&&(_(A,M),v(A,M),A.push(i.outputColorSpace)),A.push(M.customProgramCacheKey),A.join()}function _(M,A){M.push(A.precision),M.push(A.outputColorSpace),M.push(A.envMapMode),M.push(A.envMapCubeUVHeight),M.push(A.mapUv),M.push(A.alphaMapUv),M.push(A.lightMapUv),M.push(A.aoMapUv),M.push(A.bumpMapUv),M.push(A.normalMapUv),M.push(A.displacementMapUv),M.push(A.emissiveMapUv),M.push(A.metalnessMapUv),M.push(A.roughnessMapUv),M.push(A.anisotropyMapUv),M.push(A.clearcoatMapUv),M.push(A.clearcoatNormalMapUv),M.push(A.clearcoatRoughnessMapUv),M.push(A.iridescenceMapUv),M.push(A.iridescenceThicknessMapUv),M.push(A.sheenColorMapUv),M.push(A.sheenRoughnessMapUv),M.push(A.specularMapUv),M.push(A.specularColorMapUv),M.push(A.specularIntensityMapUv),M.push(A.transmissionMapUv),M.push(A.thicknessMapUv),M.push(A.combine),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.morphAttributeCount),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.numLightProbes),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function v(M,A){o.disableAll(),A.isWebGL2&&o.enable(0),A.supportsVertexTextures&&o.enable(1),A.instancing&&o.enable(2),A.instancingColor&&o.enable(3),A.instancingMorph&&o.enable(4),A.matcap&&o.enable(5),A.envMap&&o.enable(6),A.normalMapObjectSpace&&o.enable(7),A.normalMapTangentSpace&&o.enable(8),A.clearcoat&&o.enable(9),A.iridescence&&o.enable(10),A.alphaTest&&o.enable(11),A.vertexColors&&o.enable(12),A.vertexAlphas&&o.enable(13),A.vertexUv1s&&o.enable(14),A.vertexUv2s&&o.enable(15),A.vertexUv3s&&o.enable(16),A.vertexTangents&&o.enable(17),A.anisotropy&&o.enable(18),A.alphaHash&&o.enable(19),A.batching&&o.enable(20),M.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.skinning&&o.enable(4),A.morphTargets&&o.enable(5),A.morphNormals&&o.enable(6),A.morphColors&&o.enable(7),A.premultipliedAlpha&&o.enable(8),A.shadowMapEnabled&&o.enable(9),A.useLegacyLights&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.alphaToCoverage&&o.enable(20),M.push(o.mask)}function T(M){const A=x[M.type];let G;if(A){const K=hn[A];G=ud.clone(K.uniforms)}else G=M.uniforms;return G}function E(M,A){let G;for(let K=0,I=h.length;K<I;K++){const F=h[K];if(F.cacheKey===A){G=F,++G.usedTimes;break}}return G===void 0&&(G=new Cg(i,A,M,r),h.push(G)),G}function b(M){if(--M.usedTimes===0){const A=h.indexOf(M);h[A]=h[h.length-1],h.pop(),M.destroy()}}function L(M){c.remove(M)}function B(){c.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:T,acquireProgram:E,releaseProgram:b,releaseShaderCache:L,programs:h,dispose:B}}function Dg(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function Ng(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Fc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,p,g,x,f){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:f},i[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=f),t++,m}function o(u,d,p,g,x,f){const m=a(u,d,p,g,x,f);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):e.push(m)}function c(u,d,p,g,x,f){const m=a(u,d,p,g,x,f);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,d){e.length>1&&e.sort(u||Ng),n.length>1&&n.sort(d||Fc),s.length>1&&s.sort(d||Fc)}function h(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Ug(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new zc,i.set(n,[a])):s>=r.length?(a=new zc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Og(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new jt};break;case"SpotLight":e={position:new D,direction:new D,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Fg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let zg=0;function Bg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kg(i,t){const e=new Og,n=Fg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new D);const r=new D,a=new ne,o=new ne;function c(h,u){let d=0,p=0,g=0;for(let G=0;G<9;G++)s.probe[G].set(0,0,0);let x=0,f=0,m=0,S=0,_=0,v=0,T=0,E=0,b=0,L=0,B=0;h.sort(Bg);const M=u===!0?Math.PI:1;for(let G=0,K=h.length;G<K;G++){const I=h[G],F=I.color,k=I.intensity,Y=I.distance,V=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=F.r*k*M,p+=F.g*k*M,g+=F.b*k*M;else if(I.isLightProbe){for(let J=0;J<9;J++)s.probe[J].addScaledVector(I.sh.coefficients[J],k);B++}else if(I.isDirectionalLight){const J=e.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity*M),I.castShadow){const Q=I.shadow,it=n.get(I);it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize=Q.mapSize,s.directionalShadow[x]=it,s.directionalShadowMap[x]=V,s.directionalShadowMatrix[x]=I.shadow.matrix,v++}s.directional[x]=J,x++}else if(I.isSpotLight){const J=e.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(F).multiplyScalar(k*M),J.distance=Y,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,s.spot[m]=J;const Q=I.shadow;if(I.map&&(s.spotLightMap[b]=I.map,b++,Q.updateMatrices(I),I.castShadow&&L++),s.spotLightMatrix[m]=Q.matrix,I.castShadow){const it=n.get(I);it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize=Q.mapSize,s.spotShadow[m]=it,s.spotShadowMap[m]=V,E++}m++}else if(I.isRectAreaLight){const J=e.get(I);J.color.copy(F).multiplyScalar(k),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),s.rectArea[S]=J,S++}else if(I.isPointLight){const J=e.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity*M),J.distance=I.distance,J.decay=I.decay,I.castShadow){const Q=I.shadow,it=n.get(I);it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize=Q.mapSize,it.shadowCameraNear=Q.camera.near,it.shadowCameraFar=Q.camera.far,s.pointShadow[f]=it,s.pointShadowMap[f]=V,s.pointShadowMatrix[f]=I.shadow.matrix,T++}s.point[f]=J,f++}else if(I.isHemisphereLight){const J=e.get(I);J.skyColor.copy(I.color).multiplyScalar(k*M),J.groundColor.copy(I.groundColor).multiplyScalar(k*M),s.hemi[_]=J,_++}}S>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=gt.LTC_FLOAT_1,s.rectAreaLTC2=gt.LTC_FLOAT_2):(s.rectAreaLTC1=gt.LTC_HALF_1,s.rectAreaLTC2=gt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=gt.LTC_FLOAT_1,s.rectAreaLTC2=gt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=gt.LTC_HALF_1,s.rectAreaLTC2=gt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=p,s.ambient[2]=g;const A=s.hash;(A.directionalLength!==x||A.pointLength!==f||A.spotLength!==m||A.rectAreaLength!==S||A.hemiLength!==_||A.numDirectionalShadows!==v||A.numPointShadows!==T||A.numSpotShadows!==E||A.numSpotMaps!==b||A.numLightProbes!==B)&&(s.directional.length=x,s.spot.length=m,s.rectArea.length=S,s.point.length=f,s.hemi.length=_,s.directionalShadow.length=v,s.directionalShadowMap.length=v,s.pointShadow.length=T,s.pointShadowMap.length=T,s.spotShadow.length=E,s.spotShadowMap.length=E,s.directionalShadowMatrix.length=v,s.pointShadowMatrix.length=T,s.spotLightMatrix.length=E+b-L,s.spotLightMap.length=b,s.numSpotLightShadowsWithMaps=L,s.numLightProbes=B,A.directionalLength=x,A.pointLength=f,A.spotLength=m,A.rectAreaLength=S,A.hemiLength=_,A.numDirectionalShadows=v,A.numPointShadows=T,A.numSpotShadows=E,A.numSpotMaps=b,A.numLightProbes=B,s.version=zg++)}function l(h,u){let d=0,p=0,g=0,x=0,f=0;const m=u.matrixWorldInverse;for(let S=0,_=h.length;S<_;S++){const v=h[S];if(v.isDirectionalLight){const T=s.directional[d];T.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),d++}else if(v.isSpotLight){const T=s.spot[g];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),g++}else if(v.isRectAreaLight){const T=s.rectArea[x];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),o.identity(),a.copy(v.matrixWorld),a.premultiply(m),o.extractRotation(a),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){const T=s.point[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){const T=s.hemi[f];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(m),f++}}}return{setup:c,setupView:l,state:s}}function Bc(i,t){const e=new kg(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Gg(i,t){let e=new WeakMap;function n(r,a=0){const o=e.get(r);let c;return o===void 0?(c=new Bc(i,t),e.set(r,[c])):a>=o.length?(c=new Bc(i,t),o.push(c)):c=o[a],c}function s(){e=new WeakMap}return{get:n,dispose:s}}class Wg extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Hg extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xg=`uniform sampler2D shadow_pass;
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
}`;function Yg(i,t,e){let n=new Jo;const s=new ht,r=new ht,a=new fe,o=new Wg({depthPacking:Eu}),c=new Hg,l={},h=e.maxTextureSize,u={[kn]:Ve,[Ve]:kn,[Pe]:Pe},d=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Vg,fragmentShader:Xg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new we;g.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new xt(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bl;let m=this.type;this.render=function(E,b,L){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;const B=i.getRenderTarget(),M=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Fn),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const K=m!==yn&&this.type===yn,I=m===yn&&this.type!==yn;for(let F=0,k=E.length;F<k;F++){const Y=E[F],V=Y.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const J=V.getFrameExtents();if(s.multiply(J),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,V.mapSize.y=r.y)),V.map===null||K===!0||I===!0){const it=this.type!==yn?{minFilter:Oe,magFilter:Oe}:{};V.map!==null&&V.map.dispose(),V.map=new ri(s.x,s.y,it),V.map.texture.name=Y.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const Q=V.getViewportCount();for(let it=0;it<Q;it++){const ft=V.getViewport(it);a.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),G.viewport(a),V.updateMatrices(Y,it),n=V.getFrustum(),v(b,L,V.camera,Y,this.type)}V.isPointLightShadow!==!0&&this.type===yn&&S(V,L),V.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(B,M,A)};function S(E,b){const L=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ri(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(b,null,L,d,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(b,null,L,p,x,null)}function _(E,b,L,B){let M=null;const A=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)M=A;else if(M=L.isPointLight===!0?c:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const G=M.uuid,K=b.uuid;let I=l[G];I===void 0&&(I={},l[G]=I);let F=I[K];F===void 0&&(F=M.clone(),I[K]=F,b.addEventListener("dispose",T)),M=F}if(M.visible=b.visible,M.wireframe=b.wireframe,B===yn?M.side=b.shadowSide!==null?b.shadowSide:b.side:M.side=b.shadowSide!==null?b.shadowSide:u[b.side],M.alphaMap=b.alphaMap,M.alphaTest=b.alphaTest,M.map=b.map,M.clipShadows=b.clipShadows,M.clippingPlanes=b.clippingPlanes,M.clipIntersection=b.clipIntersection,M.displacementMap=b.displacementMap,M.displacementScale=b.displacementScale,M.displacementBias=b.displacementBias,M.wireframeLinewidth=b.wireframeLinewidth,M.linewidth=b.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const G=i.properties.get(M);G.light=L}return M}function v(E,b,L,B,M){if(E.visible===!1)return;if(E.layers.test(b.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===yn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);const K=t.update(E),I=E.material;if(Array.isArray(I)){const F=K.groups;for(let k=0,Y=F.length;k<Y;k++){const V=F[k],J=I[V.materialIndex];if(J&&J.visible){const Q=_(E,J,B,M);E.onBeforeShadow(i,E,b,L,K,Q,V),i.renderBufferDirect(L,null,K,Q,E,V),E.onAfterShadow(i,E,b,L,K,Q,V)}}}else if(I.visible){const F=_(E,I,B,M);E.onBeforeShadow(i,E,b,L,K,F,null),i.renderBufferDirect(L,null,K,F,E,null),E.onAfterShadow(i,E,b,L,K,F,null)}}const G=E.children;for(let K=0,I=G.length;K<I;K++)v(G[K],b,L,B,M)}function T(E){E.target.removeEventListener("dispose",T);for(const L in l){const B=l[L],M=E.target.uuid;M in B&&(B[M].dispose(),delete B[M])}}}function qg(i,t,e){const n=e.isWebGL2;function s(){let O=!1;const ct=new fe;let X=null;const at=new fe(0,0,0,0);return{setMask:function(yt){X!==yt&&!O&&(i.colorMask(yt,yt,yt,yt),X=yt)},setLocked:function(yt){O=yt},setClear:function(yt,Zt,ie,le,xe){xe===!0&&(yt*=le,Zt*=le,ie*=le),ct.set(yt,Zt,ie,le),at.equals(ct)===!1&&(i.clearColor(yt,Zt,ie,le),at.copy(ct))},reset:function(){O=!1,X=null,at.set(-1,0,0,0)}}}function r(){let O=!1,ct=null,X=null,at=null;return{setTest:function(yt){yt?lt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(yt){ct!==yt&&!O&&(i.depthMask(yt),ct=yt)},setFunc:function(yt){if(X!==yt){switch(yt){case Jh:i.depthFunc(i.NEVER);break;case Qh:i.depthFunc(i.ALWAYS);break;case tu:i.depthFunc(i.LESS);break;case lr:i.depthFunc(i.LEQUAL);break;case eu:i.depthFunc(i.EQUAL);break;case nu:i.depthFunc(i.GEQUAL);break;case iu:i.depthFunc(i.GREATER);break;case su:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}X=yt}},setLocked:function(yt){O=yt},setClear:function(yt){at!==yt&&(i.clearDepth(yt),at=yt)},reset:function(){O=!1,ct=null,X=null,at=null}}}function a(){let O=!1,ct=null,X=null,at=null,yt=null,Zt=null,ie=null,le=null,xe=null;return{setTest:function(Qt){O||(Qt?lt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(Qt){ct!==Qt&&!O&&(i.stencilMask(Qt),ct=Qt)},setFunc:function(Qt,he,Ie){(X!==Qt||at!==he||yt!==Ie)&&(i.stencilFunc(Qt,he,Ie),X=Qt,at=he,yt=Ie)},setOp:function(Qt,he,Ie){(Zt!==Qt||ie!==he||le!==Ie)&&(i.stencilOp(Qt,he,Ie),Zt=Qt,ie=he,le=Ie)},setLocked:function(Qt){O=Qt},setClear:function(Qt){xe!==Qt&&(i.clearStencil(Qt),xe=Qt)},reset:function(){O=!1,ct=null,X=null,at=null,yt=null,Zt=null,ie=null,le=null,xe=null}}}const o=new s,c=new r,l=new a,h=new WeakMap,u=new WeakMap;let d={},p={},g=new WeakMap,x=[],f=null,m=!1,S=null,_=null,v=null,T=null,E=null,b=null,L=null,B=new jt(0,0,0),M=0,A=!1,G=null,K=null,I=null,F=null,k=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,J=0;const Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(Q)[1]),V=J>=1):Q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),V=J>=2);let it=null,ft={};const wt=i.getParameter(i.SCISSOR_BOX),H=i.getParameter(i.VIEWPORT),et=new fe().fromArray(wt),_t=new fe().fromArray(H);function Tt(O,ct,X,at){const yt=new Uint8Array(4),Zt=i.createTexture();i.bindTexture(O,Zt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<X;ie++)n&&(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)?i.texImage3D(ct,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(ct+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return Zt}const Mt={};Mt[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Mt[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),lt(i.DEPTH_TEST),c.setFunc(lr),Rt(!1),zt(ya),lt(i.CULL_FACE),At(Fn);function lt(O){d[O]!==!0&&(i.enable(O),d[O]=!0)}function Ot(O){d[O]!==!1&&(i.disable(O),d[O]=!1)}function st(O,ct){return p[O]!==ct?(i.bindFramebuffer(O,ct),p[O]=ct,n&&(O===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=ct),O===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=ct)),!0):!1}function z(O,ct){let X=x,at=!1;if(O){X=g.get(ct),X===void 0&&(X=[],g.set(ct,X));const yt=O.textures;if(X.length!==yt.length||X[0]!==i.COLOR_ATTACHMENT0){for(let Zt=0,ie=yt.length;Zt<ie;Zt++)X[Zt]=i.COLOR_ATTACHMENT0+Zt;X.length=yt.length,at=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,at=!0);if(at)if(e.isWebGL2)i.drawBuffers(X);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(X);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function Ft(O){return f!==O?(i.useProgram(O),f=O,!0):!1}const mt={[ti]:i.FUNC_ADD,[Fh]:i.FUNC_SUBTRACT,[zh]:i.FUNC_REVERSE_SUBTRACT};if(n)mt[Ea]=i.MIN,mt[ba]=i.MAX;else{const O=t.get("EXT_blend_minmax");O!==null&&(mt[Ea]=O.MIN_EXT,mt[ba]=O.MAX_EXT)}const Ct={[Bh]:i.ZERO,[kh]:i.ONE,[Gh]:i.SRC_COLOR,[Ro]:i.SRC_ALPHA,[qh]:i.SRC_ALPHA_SATURATE,[Xh]:i.DST_COLOR,[Hh]:i.DST_ALPHA,[Wh]:i.ONE_MINUS_SRC_COLOR,[Po]:i.ONE_MINUS_SRC_ALPHA,[Yh]:i.ONE_MINUS_DST_COLOR,[Vh]:i.ONE_MINUS_DST_ALPHA,[Kh]:i.CONSTANT_COLOR,[jh]:i.ONE_MINUS_CONSTANT_COLOR,[Zh]:i.CONSTANT_ALPHA,[$h]:i.ONE_MINUS_CONSTANT_ALPHA};function At(O,ct,X,at,yt,Zt,ie,le,xe,Qt){if(O===Fn){m===!0&&(Ot(i.BLEND),m=!1);return}if(m===!1&&(lt(i.BLEND),m=!0),O!==Oh){if(O!==S||Qt!==A){if((_!==ti||E!==ti)&&(i.blendEquation(i.FUNC_ADD),_=ti,E=ti),Qt)switch(O){case Bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ma:i.blendFunc(i.ONE,i.ONE);break;case Sa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wa:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ma:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Sa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wa:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}v=null,T=null,b=null,L=null,B.set(0,0,0),M=0,S=O,A=Qt}return}yt=yt||ct,Zt=Zt||X,ie=ie||at,(ct!==_||yt!==E)&&(i.blendEquationSeparate(mt[ct],mt[yt]),_=ct,E=yt),(X!==v||at!==T||Zt!==b||ie!==L)&&(i.blendFuncSeparate(Ct[X],Ct[at],Ct[Zt],Ct[ie]),v=X,T=at,b=Zt,L=ie),(le.equals(B)===!1||xe!==M)&&(i.blendColor(le.r,le.g,le.b,xe),B.copy(le),M=xe),S=O,A=!1}function Nt(O,ct){O.side===Pe?Ot(i.CULL_FACE):lt(i.CULL_FACE);let X=O.side===Ve;ct&&(X=!X),Rt(X),O.blending===Bi&&O.transparent===!1?At(Fn):At(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),c.setFunc(O.depthFunc),c.setTest(O.depthTest),c.setMask(O.depthWrite),o.setMask(O.colorWrite);const at=O.stencilWrite;l.setTest(at),at&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),P(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(O){G!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),G=O)}function zt(O){O!==Nh?(lt(i.CULL_FACE),O!==K&&(O===ya?i.cullFace(i.BACK):O===Uh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),K=O}function $t(O){O!==I&&(V&&i.lineWidth(O),I=O)}function P(O,ct,X){O?(lt(i.POLYGON_OFFSET_FILL),(F!==ct||k!==X)&&(i.polygonOffset(ct,X),F=ct,k=X)):Ot(i.POLYGON_OFFSET_FILL)}function w(O){O?lt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function $(O){O===void 0&&(O=i.TEXTURE0+Y-1),it!==O&&(i.activeTexture(O),it=O)}function tt(O,ct,X){X===void 0&&(it===null?X=i.TEXTURE0+Y-1:X=it);let at=ft[X];at===void 0&&(at={type:void 0,texture:void 0},ft[X]=at),(at.type!==O||at.texture!==ct)&&(it!==X&&(i.activeTexture(X),it=X),i.bindTexture(O,ct||Mt[O]),at.type=O,at.texture=ct)}function ot(){const O=ft[it];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function kt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Dt(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pt(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Gt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _e(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function qt(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function It(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Et(O){et.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),et.copy(O))}function Pt(O){_t.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),_t.copy(O))}function N(O,ct){let X=u.get(ct);X===void 0&&(X=new WeakMap,u.set(ct,X));let at=X.get(O);at===void 0&&(at=i.getUniformBlockIndex(ct,O.name),X.set(O,at))}function nt(O,ct){const at=u.get(ct).get(O);h.get(ct)!==at&&(i.uniformBlockBinding(ct,at,O.__bindingPointIndex),h.set(ct,at))}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},it=null,ft={},p={},g=new WeakMap,x=[],f=null,m=!1,S=null,_=null,v=null,T=null,E=null,b=null,L=null,B=new jt(0,0,0),M=0,A=!1,G=null,K=null,I=null,F=null,k=null,et.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:lt,disable:Ot,bindFramebuffer:st,drawBuffers:z,useProgram:Ft,setBlending:At,setMaterial:Nt,setFlipSided:Rt,setCullFace:zt,setLineWidth:$t,setPolygonOffset:P,setScissorTest:w,activeTexture:$,bindTexture:tt,unbindTexture:ot,compressedTexImage2D:rt,compressedTexImage3D:kt,texImage2D:qt,texImage3D:It,updateUBOMapping:N,uniformBlockBinding:nt,texStorage2D:ut,texStorage3D:_e,texSubImage2D:Dt,texSubImage3D:pt,compressedTexSubImage2D:vt,compressedTexSubImage3D:Gt,scissor:Et,viewport:Pt,reset:bt}}function Kg(i,t,e,n,s,r,a){const o=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ht,u=new WeakMap;let d;const p=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,w){return g?new OffscreenCanvas(P,w):gr("canvas")}function f(P,w,$,tt){let ot=1;const rt=$t(P);if((rt.width>tt||rt.height>tt)&&(ot=tt/Math.max(rt.width,rt.height)),ot<1||w===!0)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const kt=w?mr:Math.floor,Dt=kt(ot*rt.width),pt=kt(ot*rt.height);d===void 0&&(d=x(Dt,pt));const vt=$?x(Dt,pt):d;return vt.width=Dt,vt.height=pt,vt.getContext("2d").drawImage(P,0,0,Dt,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Dt+"x"+pt+")."),vt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),P;return P}function m(P){const w=$t(P);return Oo(w.width)&&Oo(w.height)}function S(P){return o?!1:P.wrapS!==$e||P.wrapT!==$e||P.minFilter!==Oe&&P.minFilter!==ke}function _(P,w){return P.generateMipmaps&&w&&P.minFilter!==Oe&&P.minFilter!==ke}function v(P){i.generateMipmap(P)}function T(P,w,$,tt,ot=!1){if(o===!1)return w;if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let rt=w;if(w===i.RED&&($===i.FLOAT&&(rt=i.R32F),$===i.HALF_FLOAT&&(rt=i.R16F),$===i.UNSIGNED_BYTE&&(rt=i.R8)),w===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.R8UI),$===i.UNSIGNED_SHORT&&(rt=i.R16UI),$===i.UNSIGNED_INT&&(rt=i.R32UI),$===i.BYTE&&(rt=i.R8I),$===i.SHORT&&(rt=i.R16I),$===i.INT&&(rt=i.R32I)),w===i.RG&&($===i.FLOAT&&(rt=i.RG32F),$===i.HALF_FLOAT&&(rt=i.RG16F),$===i.UNSIGNED_BYTE&&(rt=i.RG8)),w===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(rt=i.RG8UI),$===i.UNSIGNED_SHORT&&(rt=i.RG16UI),$===i.UNSIGNED_INT&&(rt=i.RG32UI),$===i.BYTE&&(rt=i.RG8I),$===i.SHORT&&(rt=i.RG16I),$===i.INT&&(rt=i.RG32I)),w===i.RGBA){const kt=ot?ur:ce.getTransfer(tt);$===i.FLOAT&&(rt=i.RGBA32F),$===i.HALF_FLOAT&&(rt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(rt=kt===ue?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function E(P,w,$){return _(P,$)===!0||P.isFramebufferTexture&&P.minFilter!==Oe&&P.minFilter!==ke?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function b(P){return P===Oe||P===Do||P===Di?i.NEAREST:i.LINEAR}function L(P){const w=P.target;w.removeEventListener("dispose",L),M(w),w.isVideoTexture&&u.delete(w)}function B(P){const w=P.target;w.removeEventListener("dispose",B),G(w)}function M(P){const w=n.get(P);if(w.__webglInit===void 0)return;const $=P.source,tt=p.get($);if(tt){const ot=tt[w.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&A(P),Object.keys(tt).length===0&&p.delete($)}n.remove(P)}function A(P){const w=n.get(P);i.deleteTexture(w.__webglTexture);const $=P.source,tt=p.get($);delete tt[w.__cacheKey],a.memory.textures--}function G(P){const w=n.get(P);if(P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(w.__webglFramebuffer[tt]))for(let ot=0;ot<w.__webglFramebuffer[tt].length;ot++)i.deleteFramebuffer(w.__webglFramebuffer[tt][ot]);else i.deleteFramebuffer(w.__webglFramebuffer[tt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[tt])}else{if(Array.isArray(w.__webglFramebuffer))for(let tt=0;tt<w.__webglFramebuffer.length;tt++)i.deleteFramebuffer(w.__webglFramebuffer[tt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let tt=0;tt<w.__webglColorRenderbuffer.length;tt++)w.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[tt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const $=P.textures;for(let tt=0,ot=$.length;tt<ot;tt++){const rt=n.get($[tt]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),a.memory.textures--),n.remove($[tt])}n.remove(P)}let K=0;function I(){K=0}function F(){const P=K;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),K+=1,P}function k(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function Y(P,w){const $=n.get(P);if(P.isVideoTexture&&Rt(P),P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){const tt=P.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{_t($,P,w);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+w)}function V(P,w){const $=n.get(P);if(P.version>0&&$.__version!==P.version){_t($,P,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+w)}function J(P,w){const $=n.get(P);if(P.version>0&&$.__version!==P.version){_t($,P,w);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+w)}function Q(P,w){const $=n.get(P);if(P.version>0&&$.__version!==P.version){Tt($,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+w)}const it={[Yi]:i.REPEAT,[$e]:i.CLAMP_TO_EDGE,[hr]:i.MIRRORED_REPEAT},ft={[Oe]:i.NEAREST,[Do]:i.NEAREST_MIPMAP_NEAREST,[Di]:i.NEAREST_MIPMAP_LINEAR,[ke]:i.LINEAR,[or]:i.LINEAR_MIPMAP_NEAREST,[Nn]:i.LINEAR_MIPMAP_LINEAR},wt={[Tu]:i.NEVER,[Iu]:i.ALWAYS,[Au]:i.LESS,[zl]:i.LEQUAL,[Cu]:i.EQUAL,[Lu]:i.GEQUAL,[Ru]:i.GREATER,[Pu]:i.NOTEQUAL};function H(P,w,$){if(w.type===Mn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===ke||w.magFilter===or||w.magFilter===Di||w.magFilter===Nn||w.minFilter===ke||w.minFilter===or||w.minFilter===Di||w.minFilter===Nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),$?(i.texParameteri(P,i.TEXTURE_WRAP_S,it[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,it[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,it[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ft[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ft[w.minFilter])):(i.texParameteri(P,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(P,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(w.wrapS!==$e||w.wrapT!==$e)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(P,i.TEXTURE_MAG_FILTER,b(w.magFilter)),i.texParameteri(P,i.TEXTURE_MIN_FILTER,b(w.minFilter)),w.minFilter!==Oe&&w.minFilter!==ke&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,wt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Oe||w.minFilter!==Di&&w.minFilter!==Nn||w.type===Mn&&t.has("OES_texture_float_linear")===!1||o===!1&&w.type===ps&&t.has("OES_texture_half_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function et(P,w){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",L));const tt=w.source;let ot=p.get(tt);ot===void 0&&(ot={},p.set(tt,ot));const rt=k(w);if(rt!==P.__cacheKey){ot[rt]===void 0&&(ot[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ot[rt].usedTimes++;const kt=ot[P.__cacheKey];kt!==void 0&&(ot[P.__cacheKey].usedTimes--,kt.usedTimes===0&&A(w)),P.__cacheKey=rt,P.__webglTexture=ot[rt].texture}return $}function _t(P,w,$){let tt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(tt=i.TEXTURE_3D);const ot=et(P,w),rt=w.source;e.bindTexture(tt,P.__webglTexture,i.TEXTURE0+$);const kt=n.get(rt);if(rt.version!==kt.__version||ot===!0){e.activeTexture(i.TEXTURE0+$);const Dt=ce.getPrimaries(ce.workingColorSpace),pt=w.colorSpace===Sn?null:ce.getPrimaries(w.colorSpace),vt=w.colorSpace===Sn||Dt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const Gt=S(w)&&m(w.image)===!1;let ut=f(w.image,Gt,!1,s.maxTextureSize);ut=zt(w,ut);const _e=m(ut)||o,qt=r.convert(w.format,w.colorSpace);let It=r.convert(w.type),Et=T(w.internalFormat,qt,It,w.colorSpace,w.isVideoTexture);H(tt,w,_e);let Pt;const N=w.mipmaps,nt=o&&w.isVideoTexture!==!0&&Et!==Ol,bt=kt.__version===void 0||ot===!0,O=rt.dataReady,ct=E(w,ut,_e);if(w.isDepthTexture)Et=i.DEPTH_COMPONENT,o?w.type===Mn?Et=i.DEPTH_COMPONENT32F:w.type===Un?Et=i.DEPTH_COMPONENT24:w.type===ni?Et=i.DEPTH24_STENCIL8:Et=i.DEPTH_COMPONENT16:w.type===Mn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===ii&&Et===i.DEPTH_COMPONENT&&w.type!==qo&&w.type!==Un&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Un,It=r.convert(w.type)),w.format===qi&&Et===i.DEPTH_COMPONENT&&(Et=i.DEPTH_STENCIL,w.type!==ni&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=ni,It=r.convert(w.type))),bt&&(nt?e.texStorage2D(i.TEXTURE_2D,1,Et,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,Et,ut.width,ut.height,0,qt,It,null));else if(w.isDataTexture)if(N.length>0&&_e){nt&&bt&&e.texStorage2D(i.TEXTURE_2D,ct,Et,N[0].width,N[0].height);for(let X=0,at=N.length;X<at;X++)Pt=N[X],nt?O&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Pt.width,Pt.height,qt,It,Pt.data):e.texImage2D(i.TEXTURE_2D,X,Et,Pt.width,Pt.height,0,qt,It,Pt.data);w.generateMipmaps=!1}else nt?(bt&&e.texStorage2D(i.TEXTURE_2D,ct,Et,ut.width,ut.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut.width,ut.height,qt,It,ut.data)):e.texImage2D(i.TEXTURE_2D,0,Et,ut.width,ut.height,0,qt,It,ut.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){nt&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Et,N[0].width,N[0].height,ut.depth);for(let X=0,at=N.length;X<at;X++)Pt=N[X],w.format!==Je?qt!==null?nt?O&&e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Pt.width,Pt.height,ut.depth,qt,Pt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Et,Pt.width,Pt.height,ut.depth,0,Pt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Pt.width,Pt.height,ut.depth,qt,It,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,Et,Pt.width,Pt.height,ut.depth,0,qt,It,Pt.data)}else{nt&&bt&&e.texStorage2D(i.TEXTURE_2D,ct,Et,N[0].width,N[0].height);for(let X=0,at=N.length;X<at;X++)Pt=N[X],w.format!==Je?qt!==null?nt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,Pt.width,Pt.height,qt,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,X,Et,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?O&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Pt.width,Pt.height,qt,It,Pt.data):e.texImage2D(i.TEXTURE_2D,X,Et,Pt.width,Pt.height,0,qt,It,Pt.data)}else if(w.isDataArrayTexture)nt?(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Et,ut.width,ut.height,ut.depth),O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,qt,It,ut.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,ut.width,ut.height,ut.depth,0,qt,It,ut.data);else if(w.isData3DTexture)nt?(bt&&e.texStorage3D(i.TEXTURE_3D,ct,Et,ut.width,ut.height,ut.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,qt,It,ut.data)):e.texImage3D(i.TEXTURE_3D,0,Et,ut.width,ut.height,ut.depth,0,qt,It,ut.data);else if(w.isFramebufferTexture){if(bt)if(nt)e.texStorage2D(i.TEXTURE_2D,ct,Et,ut.width,ut.height);else{let X=ut.width,at=ut.height;for(let yt=0;yt<ct;yt++)e.texImage2D(i.TEXTURE_2D,yt,Et,X,at,0,qt,It,null),X>>=1,at>>=1}}else if(N.length>0&&_e){if(nt&&bt){const X=$t(N[0]);e.texStorage2D(i.TEXTURE_2D,ct,Et,X.width,X.height)}for(let X=0,at=N.length;X<at;X++)Pt=N[X],nt?O&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,qt,It,Pt):e.texImage2D(i.TEXTURE_2D,X,Et,qt,It,Pt);w.generateMipmaps=!1}else if(nt){if(bt){const X=$t(ut);e.texStorage2D(i.TEXTURE_2D,ct,Et,X.width,X.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,qt,It,ut)}else e.texImage2D(i.TEXTURE_2D,0,Et,qt,It,ut);_(w,_e)&&v(tt),kt.__version=rt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Tt(P,w,$){if(w.image.length!==6)return;const tt=et(P,w),ot=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+$);const rt=n.get(ot);if(ot.version!==rt.__version||tt===!0){e.activeTexture(i.TEXTURE0+$);const kt=ce.getPrimaries(ce.workingColorSpace),Dt=w.colorSpace===Sn?null:ce.getPrimaries(w.colorSpace),pt=w.colorSpace===Sn||kt===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const vt=w.isCompressedTexture||w.image[0].isCompressedTexture,Gt=w.image[0]&&w.image[0].isDataTexture,ut=[];for(let X=0;X<6;X++)!vt&&!Gt?ut[X]=f(w.image[X],!1,!0,s.maxCubemapSize):ut[X]=Gt?w.image[X].image:w.image[X],ut[X]=zt(w,ut[X]);const _e=ut[0],qt=m(_e)||o,It=r.convert(w.format,w.colorSpace),Et=r.convert(w.type),Pt=T(w.internalFormat,It,Et,w.colorSpace),N=o&&w.isVideoTexture!==!0,nt=rt.__version===void 0||tt===!0,bt=ot.dataReady;let O=E(w,_e,qt);H(i.TEXTURE_CUBE_MAP,w,qt);let ct;if(vt){N&&nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,O,Pt,_e.width,_e.height);for(let X=0;X<6;X++){ct=ut[X].mipmaps;for(let at=0;at<ct.length;at++){const yt=ct[at];w.format!==Je?It!==null?N?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,at,0,0,yt.width,yt.height,It,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,at,Pt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,at,0,0,yt.width,yt.height,It,Et,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,at,Pt,yt.width,yt.height,0,It,Et,yt.data)}}}else{if(ct=w.mipmaps,N&&nt){ct.length>0&&O++;const X=$t(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,O,Pt,X.width,X.height)}for(let X=0;X<6;X++)if(Gt){N?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,ut[X].width,ut[X].height,It,Et,ut[X].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Pt,ut[X].width,ut[X].height,0,It,Et,ut[X].data);for(let at=0;at<ct.length;at++){const Zt=ct[at].image[X].image;N?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,at+1,0,0,Zt.width,Zt.height,It,Et,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,at+1,Pt,Zt.width,Zt.height,0,It,Et,Zt.data)}}else{N?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,It,Et,ut[X]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Pt,It,Et,ut[X]);for(let at=0;at<ct.length;at++){const yt=ct[at];N?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,at+1,0,0,It,Et,yt.image[X]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,at+1,Pt,It,Et,yt.image[X])}}}_(w,qt)&&v(i.TEXTURE_CUBE_MAP),rt.__version=ot.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Mt(P,w,$,tt,ot,rt){const kt=r.convert($.format,$.colorSpace),Dt=r.convert($.type),pt=T($.internalFormat,kt,Dt,$.colorSpace);if(!n.get(w).__hasExternalTextures){const Gt=Math.max(1,w.width>>rt),ut=Math.max(1,w.height>>rt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,rt,pt,Gt,ut,w.depth,0,kt,Dt,null):e.texImage2D(ot,rt,pt,Gt,ut,0,kt,Dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Nt(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,ot,n.get($).__webglTexture,0,At(w)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,ot,n.get($).__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(P,w,$){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer&&!w.stencilBuffer){let tt=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if($||Nt(w)){const ot=w.depthTexture;ot&&ot.isDepthTexture&&(ot.type===Mn?tt=i.DEPTH_COMPONENT32F:ot.type===Un&&(tt=i.DEPTH_COMPONENT24));const rt=At(w);Nt(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,tt,w.width,w.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,tt,w.width,w.height)}else i.renderbufferStorage(i.RENDERBUFFER,tt,w.width,w.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,P)}else if(w.depthBuffer&&w.stencilBuffer){const tt=At(w);$&&Nt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,i.DEPTH24_STENCIL8,w.width,w.height):Nt(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt,i.DEPTH24_STENCIL8,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,P)}else{const tt=w.textures;for(let ot=0;ot<tt.length;ot++){const rt=tt[ot],kt=r.convert(rt.format,rt.colorSpace),Dt=r.convert(rt.type),pt=T(rt.internalFormat,kt,Dt,rt.colorSpace),vt=At(w);$&&Nt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,pt,w.width,w.height):Nt(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,pt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,pt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Y(w.depthTexture,0);const tt=n.get(w.depthTexture).__webglTexture,ot=At(w);if(w.depthTexture.format===ii)Nt(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(w.depthTexture.format===qi)Nt(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function st(P){const w=n.get(P),$=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");Ot(w.__webglFramebuffer,P)}else if($){w.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[tt]),w.__webglDepthbuffer[tt]=i.createRenderbuffer(),lt(w.__webglDepthbuffer[tt],P,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=i.createRenderbuffer(),lt(w.__webglDepthbuffer,P,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function z(P,w,$){const tt=n.get(P);w!==void 0&&Mt(tt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&st(P)}function Ft(P){const w=P.texture,$=n.get(P),tt=n.get(w);P.addEventListener("dispose",B);const ot=P.textures,rt=P.isWebGLCubeRenderTarget===!0,kt=ot.length>1,Dt=m(P)||o;if(kt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=w.version,a.memory.textures++),rt){$.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(o&&w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer[pt]=[];for(let vt=0;vt<w.mipmaps.length;vt++)$.__webglFramebuffer[pt][vt]=i.createFramebuffer()}else $.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(o&&w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer=[];for(let pt=0;pt<w.mipmaps.length;pt++)$.__webglFramebuffer[pt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(kt)if(s.drawBuffers)for(let pt=0,vt=ot.length;pt<vt;pt++){const Gt=n.get(ot[pt]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=i.createTexture(),a.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&P.samples>0&&Nt(P)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let pt=0;pt<ot.length;pt++){const vt=ot[pt];$.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[pt]);const Gt=r.convert(vt.format,vt.colorSpace),ut=r.convert(vt.type),_e=T(vt.internalFormat,Gt,ut,vt.colorSpace,P.isXRRenderTarget===!0),qt=At(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,_e,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,$.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),lt($.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),H(i.TEXTURE_CUBE_MAP,w,Dt);for(let pt=0;pt<6;pt++)if(o&&w.mipmaps&&w.mipmaps.length>0)for(let vt=0;vt<w.mipmaps.length;vt++)Mt($.__webglFramebuffer[pt][vt],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,vt);else Mt($.__webglFramebuffer[pt],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);_(w,Dt)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let pt=0,vt=ot.length;pt<vt;pt++){const Gt=ot[pt],ut=n.get(Gt);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture),H(i.TEXTURE_2D,Gt,Dt),Mt($.__webglFramebuffer,P,Gt,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),_(Gt,Dt)&&v(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(o?pt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(pt,tt.__webglTexture),H(pt,w,Dt),o&&w.mipmaps&&w.mipmaps.length>0)for(let vt=0;vt<w.mipmaps.length;vt++)Mt($.__webglFramebuffer[vt],P,w,i.COLOR_ATTACHMENT0,pt,vt);else Mt($.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,pt,0);_(w,Dt)&&v(pt),e.unbindTexture()}P.depthBuffer&&st(P)}function mt(P){const w=m(P)||o,$=P.textures;for(let tt=0,ot=$.length;tt<ot;tt++){const rt=$[tt];if(_(rt,w)){const kt=P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Dt=n.get(rt).__webglTexture;e.bindTexture(kt,Dt),v(kt),e.unbindTexture()}}}function Ct(P){if(o&&P.samples>0&&Nt(P)===!1){const w=P.textures,$=P.width,tt=P.height;let ot=i.COLOR_BUFFER_BIT;const rt=[],kt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(P),pt=w.length>1;if(pt)for(let vt=0;vt<w.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let vt=0;vt<w.length;vt++){rt.push(i.COLOR_ATTACHMENT0+vt),P.depthBuffer&&rt.push(kt);const Gt=Dt.__ignoreDepthValues!==void 0?Dt.__ignoreDepthValues:!1;if(Gt===!1&&(P.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),pt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[vt]),Gt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[kt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[kt])),pt){const ut=n.get(w[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,$,tt,0,0,$,tt,ot,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let vt=0;vt<w.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[vt]);const Gt=n.get(w[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}}function At(P){return Math.min(s.maxSamples,P.samples)}function Nt(P){const w=n.get(P);return o&&P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Rt(P){const w=a.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function zt(P,w){const $=P.colorSpace,tt=P.format,ot=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===Uo||$!==Hn&&$!==Sn&&(ce.getTransfer($)===ue?o===!1?t.has("EXT_sRGB")===!0&&tt===Je?(P.format=Uo,P.minFilter=ke,P.generateMipmaps=!1):w=Gl.sRGBToLinear(w):(tt!==Je||ot!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),w}function $t(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.setTexture2D=Y,this.setTexture2DArray=V,this.setTexture3D=J,this.setTextureCube=Q,this.rebindTextures=z,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Nt}function jg(i,t,e){const n=e.isWebGL2;function s(r,a=Sn){let o;const c=ce.getTransfer(a);if(r===Bn)return i.UNSIGNED_BYTE;if(r===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Il)return i.UNSIGNED_SHORT_5_5_5_1;if(r===fu)return i.BYTE;if(r===pu)return i.SHORT;if(r===qo)return i.UNSIGNED_SHORT;if(r===Pl)return i.INT;if(r===Un)return i.UNSIGNED_INT;if(r===Mn)return i.FLOAT;if(r===ps)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===mu)return i.ALPHA;if(r===Je)return i.RGBA;if(r===gu)return i.LUMINANCE;if(r===_u)return i.LUMINANCE_ALPHA;if(r===ii)return i.DEPTH_COMPONENT;if(r===qi)return i.DEPTH_STENCIL;if(r===Uo)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===xu)return i.RED;if(r===Dl)return i.RED_INTEGER;if(r===vu)return i.RG;if(r===Nl)return i.RG_INTEGER;if(r===Ul)return i.RGBA_INTEGER;if(r===Or||r===Fr||r===zr||r===Br)if(c===ue)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Or)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Fr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===zr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Br)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Or)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Fr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===zr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Br)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ta||r===Aa||r===Ca||r===Ra)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Ta)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Aa)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ca)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ra)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ol)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Pa||r===La)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Pa)return c===ue?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===La)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ia||r===Da||r===Na||r===Ua||r===Oa||r===Fa||r===za||r===Ba||r===ka||r===Ga||r===Wa||r===Ha||r===Va||r===Xa)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Ia)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Da)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Na)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ua)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Oa)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Fa)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===za)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ba)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ka)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ga)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Wa)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ha)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Va)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Xa)return c===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===kr||r===Ya||r===qa)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===kr)return c===ue?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ya)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===qa)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===yu||r===Ka||r===ja||r===Za)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===kr)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Ka)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ja)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Za)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ni?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}class Zg extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class oe extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $g={type:"move"};class uo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const x of t.hand.values()){const f=e.getJointPose(x,n),m=this._getHandJoint(l,x);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($g)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Jg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class t0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Fe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}render(t,e){if(this.texture!==null){if(this.mesh===null){const n=e.cameras[0].viewport,s=new En({extensions:{fragDepth:!0},vertexShader:Jg,fragmentShader:Qg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new xt(new ji(20,20),s)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}}class e0 extends ci{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null;const x=new t0,f=e.getContextAttributes();let m=null,S=null;const _=[],v=[],T=new ht;let E=null;const b=new We;b.layers.enable(1),b.viewport=new fe;const L=new We;L.layers.enable(2),L.viewport=new fe;const B=[b,L],M=new Zg;M.layers.enable(1),M.layers.enable(2);let A=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let et=_[H];return et===void 0&&(et=new uo,_[H]=et),et.getTargetRaySpace()},this.getControllerGrip=function(H){let et=_[H];return et===void 0&&(et=new uo,_[H]=et),et.getGripSpace()},this.getHand=function(H){let et=_[H];return et===void 0&&(et=new uo,_[H]=et),et.getHandSpace()};function K(H){const et=v.indexOf(H.inputSource);if(et===-1)return;const _t=_[et];_t!==void 0&&(_t.update(H.inputSource,H.frame,l||a),_t.dispatchEvent({type:H.type,data:H.inputSource}))}function I(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",F);for(let H=0;H<_.length;H++){const et=v[H];et!==null&&(v[H]=null,_[H].disconnect(et))}A=null,G=null,x.reset(),t.setRenderTarget(m),p=null,d=null,u=null,s=null,S=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",I),s.addEventListener("inputsourceschange",F),f.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const et={antialias:s.renderState.layers===void 0?f.antialias:!0,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ri(p.framebufferWidth,p.framebufferHeight,{format:Je,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil})}else{let et=null,_t=null,Tt=null;f.depth&&(Tt=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=f.stencil?qi:ii,_t=f.stencil?ni:Un);const Mt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Mt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new ri(d.textureWidth,d.textureHeight,{format:Je,type:Bn,depthTexture:new $l(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0});const lt=t.properties.get(S);lt.__ignoreDepthValues=d.ignoreDepthValues}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function F(H){for(let et=0;et<H.removed.length;et++){const _t=H.removed[et],Tt=v.indexOf(_t);Tt>=0&&(v[Tt]=null,_[Tt].disconnect(_t))}for(let et=0;et<H.added.length;et++){const _t=H.added[et];let Tt=v.indexOf(_t);if(Tt===-1){for(let lt=0;lt<_.length;lt++)if(lt>=v.length){v.push(_t),Tt=lt;break}else if(v[lt]===null){v[lt]=_t,Tt=lt;break}if(Tt===-1)break}const Mt=_[Tt];Mt&&Mt.connect(_t)}}const k=new D,Y=new D;function V(H,et,_t){k.setFromMatrixPosition(et.matrixWorld),Y.setFromMatrixPosition(_t.matrixWorld);const Tt=k.distanceTo(Y),Mt=et.projectionMatrix.elements,lt=_t.projectionMatrix.elements,Ot=Mt[14]/(Mt[10]-1),st=Mt[14]/(Mt[10]+1),z=(Mt[9]+1)/Mt[5],Ft=(Mt[9]-1)/Mt[5],mt=(Mt[8]-1)/Mt[0],Ct=(lt[8]+1)/lt[0],At=Ot*mt,Nt=Ot*Ct,Rt=Tt/(-mt+Ct),zt=Rt*-mt;et.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(zt),H.translateZ(Rt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert();const $t=Ot+Rt,P=st+Rt,w=At-zt,$=Nt+(Tt-zt),tt=z*st/P*$t,ot=Ft*st/P*$t;H.projectionMatrix.makePerspective(w,$,tt,ot,$t,P),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}function J(H,et){et===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(et.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;x.texture!==null&&(H.near=x.depthNear,H.far=x.depthFar),M.near=L.near=b.near=H.near,M.far=L.far=b.far=H.far,(A!==M.near||G!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),A=M.near,G=M.far,b.near=A,b.far=G,L.near=A,L.far=G,b.updateProjectionMatrix(),L.updateProjectionMatrix(),H.updateProjectionMatrix());const et=H.parent,_t=M.cameras;J(M,et);for(let Tt=0;Tt<_t.length;Tt++)J(_t[Tt],et);_t.length===2?V(M,b,L):M.projectionMatrix.copy(b.projectionMatrix),Q(H,M,et)};function Q(H,et,_t){_t===null?H.matrix.copy(et.matrixWorld):(H.matrix.copy(_t.matrixWorld),H.matrix.invert(),H.matrix.multiply(et.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(et.projectionMatrix),H.projectionMatrixInverse.copy(et.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=ms*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(H){c=H,d!==null&&(d.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return x.texture!==null};let it=null;function ft(H,et){if(h=et.getViewerPose(l||a),g=et,h!==null){const _t=h.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let Tt=!1;_t.length!==M.cameras.length&&(M.cameras.length=0,Tt=!0);for(let lt=0;lt<_t.length;lt++){const Ot=_t[lt];let st=null;if(p!==null)st=p.getViewport(Ot);else{const Ft=u.getViewSubImage(d,Ot);st=Ft.viewport,lt===0&&(t.setRenderTargetTextures(S,Ft.colorTexture,d.ignoreDepthValues?void 0:Ft.depthStencilTexture),t.setRenderTarget(S))}let z=B[lt];z===void 0&&(z=new We,z.layers.enable(lt),z.viewport=new fe,B[lt]=z),z.matrix.fromArray(Ot.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(Ot.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(st.x,st.y,st.width,st.height),lt===0&&(M.matrix.copy(z.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Tt===!0&&M.cameras.push(z)}const Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")){const lt=u.getDepthInformation(_t[0]);lt&&lt.isValid&&lt.texture&&x.init(t,lt,s.renderState)}}for(let _t=0;_t<_.length;_t++){const Tt=v[_t],Mt=_[_t];Tt!==null&&Mt!==void 0&&Mt.update(Tt,et,l||a)}x.render(t,M),it&&it(H,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const wt=new jl;wt.setAnimationLoop(ft),this.setAnimationLoop=function(H){it=H},this.dispose=function(){}}}const Jn=new an,n0=new ne;function i0(i,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Yl(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,S,_,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(f,m):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,v)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),x(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?c(f,m,S,_):m.isSpriteMaterial?l(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Ve&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Ve&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const S=t.get(m),_=S.envMap,v=S.envMapRotation;if(_&&(f.envMap.value=_,Jn.copy(v),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),f.envMapRotation.value.setFromMatrix4(n0.makeRotationFromEuler(Jn)),f.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap){f.lightMap.value=m.lightMap;const T=i._useLegacyLights===!0?Math.PI:1;f.lightMapIntensity.value=m.lightMapIntensity*T,e(m.lightMap,f.lightMapTransform)}m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function c(f,m,S,_){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*S,f.scale.value=_*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function l(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),t.get(m).envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,S){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ve&&f.clearcoatNormalScale.value.negate())),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=S.texture,f.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function x(f,m){const S=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(S.matrixWorld),f.nearDistance.value=S.shadow.camera.near,f.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s0(i,t,e,n){let s={},r={},a=[];const o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(S,_){const v=_.program;n.uniformBlockBinding(S,v)}function l(S,_){let v=s[S.id];v===void 0&&(g(S),v=h(S),s[S.id]=v,S.addEventListener("dispose",f));const T=_.program;n.updateUBOMapping(S,T);const E=t.render.frame;r[S.id]!==E&&(d(S),r[S.id]=E)}function h(S){const _=u();S.__bindingPointIndex=_;const v=i.createBuffer(),T=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const _=s[S.id],v=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,b=v.length;E<b;E++){const L=Array.isArray(v[E])?v[E]:[v[E]];for(let B=0,M=L.length;B<M;B++){const A=L[B];if(p(A,E,B,T)===!0){const G=A.__offset,K=Array.isArray(A.value)?A.value:[A.value];let I=0;for(let F=0;F<K.length;F++){const k=K[F],Y=x(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,G+I,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,I),I+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,_,v,T){const E=S.value,b=_+"_"+v;if(T[b]===void 0)return typeof E=="number"||typeof E=="boolean"?T[b]=E:T[b]=E.clone(),!0;{const L=T[b];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return T[b]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function g(S){const _=S.uniforms;let v=0;const T=16;for(let b=0,L=_.length;b<L;b++){const B=Array.isArray(_[b])?_[b]:[_[b]];for(let M=0,A=B.length;M<A;M++){const G=B[M],K=Array.isArray(G.value)?G.value:[G.value];for(let I=0,F=K.length;I<F;I++){const k=K[I],Y=x(k),V=v%T;V!==0&&T-V<Y.boundary&&(v+=T-V),G.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=v,v+=Y.storage}}}const E=v%T;return E>0&&(v+=T-E),S.__size=v,S.__cache={},this}function x(S){const _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=48,_.storage=48):S.isMatrix4?(_.boundary=64,_.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),_}function f(S){const _=S.target;_.removeEventListener("dispose",f);const v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:m}}class ta{constructor(t={}){const{canvas:e=qu(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;const p=new Uint32Array(4),g=new Int32Array(4);let x=null,f=null;const m=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ge,this._useLegacyLights=!1,this.toneMapping=zn,this.toneMappingExposure=1;const _=this;let v=!1,T=0,E=0,b=null,L=-1,B=null;const M=new fe,A=new fe;let G=null;const K=new jt(0);let I=0,F=e.width,k=e.height,Y=1,V=null,J=null;const Q=new fe(0,0,F,k),it=new fe(0,0,F,k);let ft=!1;const wt=new Jo;let H=!1,et=!1,_t=null;const Tt=new ne,Mt=new ht,lt=new D,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function st(){return b===null?Y:1}let z=n;function Ft(C,W){for(let j=0;j<C.length;j++){const Z=C[j],q=e.getContext(Z,W);if(q!==null)return q}return null}try{const C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Yo}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",O,!1),e.addEventListener("webglcontextcreationerror",ct,!1),z===null){const W=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&W.shift(),z=Ft(W,C),z===null)throw Ft(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let mt,Ct,At,Nt,Rt,zt,$t,P,w,$,tt,ot,rt,kt,Dt,pt,vt,Gt,ut,_e,qt,It,Et,Pt;function N(){mt=new hm(z),Ct=new sm(z,mt,t),mt.init(Ct),It=new jg(z,mt,Ct),At=new qg(z,mt,Ct),Nt=new fm(z),Rt=new Dg,zt=new Kg(z,mt,At,Rt,Ct,It,Nt),$t=new om(_),P=new lm(_),w=new xd(z,Ct),Et=new nm(z,mt,w,Ct),$=new um(z,w,Nt,Et),tt=new _m(z,$,w,Nt),ut=new gm(z,Ct,zt),pt=new rm(Rt),ot=new Ig(_,$t,P,mt,Ct,Et,pt),rt=new i0(_,Rt),kt=new Ug,Dt=new Gg(mt,Ct),Gt=new em(_,$t,P,At,tt,d,c),vt=new Yg(_,tt,Ct),Pt=new s0(z,Nt,Ct,At),_e=new im(z,mt,Nt,Ct),qt=new dm(z,mt,Nt,Ct),Nt.programs=ot.programs,_.capabilities=Ct,_.extensions=mt,_.properties=Rt,_.renderLists=kt,_.shadowMap=vt,_.state=At,_.info=Nt}N();const nt=new e0(_,z);this.xr=nt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const C=mt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=mt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(C){C!==void 0&&(Y=C,this.setSize(F,k,!1))},this.getSize=function(C){return C.set(F,k)},this.setSize=function(C,W,j=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,k=W,e.width=Math.floor(C*Y),e.height=Math.floor(W*Y),j===!0&&(e.style.width=C+"px",e.style.height=W+"px"),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(F*Y,k*Y).floor()},this.setDrawingBufferSize=function(C,W,j){F=C,k=W,Y=j,e.width=Math.floor(C*j),e.height=Math.floor(W*j),this.setViewport(0,0,C,W)},this.getCurrentViewport=function(C){return C.copy(M)},this.getViewport=function(C){return C.copy(Q)},this.setViewport=function(C,W,j,Z){C.isVector4?Q.set(C.x,C.y,C.z,C.w):Q.set(C,W,j,Z),At.viewport(M.copy(Q).multiplyScalar(Y).round())},this.getScissor=function(C){return C.copy(it)},this.setScissor=function(C,W,j,Z){C.isVector4?it.set(C.x,C.y,C.z,C.w):it.set(C,W,j,Z),At.scissor(A.copy(it).multiplyScalar(Y).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(C){At.setScissorTest(ft=C)},this.setOpaqueSort=function(C){V=C},this.setTransparentSort=function(C){J=C},this.getClearColor=function(C){return C.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(C=!0,W=!0,j=!0){let Z=0;if(C){let q=!1;if(b!==null){const St=b.texture.format;q=St===Ul||St===Nl||St===Dl}if(q){const St=b.texture.type,Lt=St===Bn||St===Un||St===qo||St===ni||St===Ll||St===Il,Ut=Gt.getClearColor(),Bt=Gt.getClearAlpha(),Kt=Ut.r,Wt=Ut.g,Ht=Ut.b;Lt?(p[0]=Kt,p[1]=Wt,p[2]=Ht,p[3]=Bt,z.clearBufferuiv(z.COLOR,0,p)):(g[0]=Kt,g[1]=Wt,g[2]=Ht,g[3]=Bt,z.clearBufferiv(z.COLOR,0,g))}else Z|=z.COLOR_BUFFER_BIT}W&&(Z|=z.DEPTH_BUFFER_BIT),j&&(Z|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",O,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),kt.dispose(),Dt.dispose(),Rt.dispose(),$t.dispose(),P.dispose(),tt.dispose(),Et.dispose(),Pt.dispose(),ot.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",xe),nt.removeEventListener("sessionend",Qt),_t&&(_t.dispose(),_t=null),he.stop()};function bt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;const C=Nt.autoReset,W=vt.enabled,j=vt.autoUpdate,Z=vt.needsUpdate,q=vt.type;N(),Nt.autoReset=C,vt.enabled=W,vt.autoUpdate=j,vt.needsUpdate=Z,vt.type=q}function ct(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function X(C){const W=C.target;W.removeEventListener("dispose",X),at(W)}function at(C){yt(C),Rt.remove(C)}function yt(C){const W=Rt.get(C).programs;W!==void 0&&(W.forEach(function(j){ot.releaseProgram(j)}),C.isShaderMaterial&&ot.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,j,Z,q,St){W===null&&(W=Ot);const Lt=q.isMesh&&q.matrixWorld.determinant()<0,Ut=Ph(C,W,j,Z,q);At.setMaterial(Z,Lt);let Bt=j.index,Kt=1;if(Z.wireframe===!0){if(Bt=$.getWireframeAttribute(j),Bt===void 0)return;Kt=2}const Wt=j.drawRange,Ht=j.attributes.position;let ve=Wt.start*Kt,Xe=(Wt.start+Wt.count)*Kt;St!==null&&(ve=Math.max(ve,St.start*Kt),Xe=Math.min(Xe,(St.start+St.count)*Kt)),Bt!==null?(ve=Math.max(ve,0),Xe=Math.min(Xe,Bt.count)):Ht!=null&&(ve=Math.max(ve,0),Xe=Math.min(Xe,Ht.count));const Te=Xe-ve;if(Te<0||Te===1/0)return;Et.setup(q,Z,Ut,j,Bt);let pn,pe=_e;if(Bt!==null&&(pn=w.get(Bt),pe=qt,pe.setIndex(pn)),q.isMesh)Z.wireframe===!0?(At.setLineWidth(Z.wireframeLinewidth*st()),pe.setMode(z.LINES)):pe.setMode(z.TRIANGLES);else if(q.isLine){let Vt=Z.linewidth;Vt===void 0&&(Vt=1),At.setLineWidth(Vt*st()),q.isLineSegments?pe.setMode(z.LINES):q.isLineLoop?pe.setMode(z.LINE_LOOP):pe.setMode(z.LINE_STRIP)}else q.isPoints?pe.setMode(z.POINTS):q.isSprite&&pe.setMode(z.TRIANGLES);if(q.isBatchedMesh)pe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)pe.renderInstances(ve,Te,q.count);else if(j.isInstancedBufferGeometry){const Vt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ir=Math.min(j.instanceCount,Vt);pe.renderInstances(ve,Te,Ir)}else pe.render(ve,Te)};function Zt(C,W,j){C.transparent===!0&&C.side===Pe&&C.forceSinglePass===!1?(C.side=Ve,C.needsUpdate=!0,bs(C,W,j),C.side=kn,C.needsUpdate=!0,bs(C,W,j),C.side=Pe):bs(C,W,j)}this.compile=function(C,W,j=null){j===null&&(j=C),f=Dt.get(j),f.init(),S.push(f),j.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),C!==j&&C.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),f.setupLights(_._useLegacyLights);const Z=new Set;return C.traverse(function(q){const St=q.material;if(St)if(Array.isArray(St))for(let Lt=0;Lt<St.length;Lt++){const Ut=St[Lt];Zt(Ut,j,q),Z.add(Ut)}else Zt(St,j,q),Z.add(St)}),S.pop(),f=null,Z},this.compileAsync=function(C,W,j=null){const Z=this.compile(C,W,j);return new Promise(q=>{function St(){if(Z.forEach(function(Lt){Rt.get(Lt).currentProgram.isReady()&&Z.delete(Lt)}),Z.size===0){q(C);return}setTimeout(St,10)}mt.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let ie=null;function le(C){ie&&ie(C)}function xe(){he.stop()}function Qt(){he.start()}const he=new jl;he.setAnimationLoop(le),typeof self<"u"&&he.setContext(self),this.setAnimationLoop=function(C){ie=C,nt.setAnimationLoop(C),C===null?he.stop():he.start()},nt.addEventListener("sessionstart",xe),nt.addEventListener("sessionend",Qt),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(W),W=nt.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,W,b),f=Dt.get(C,S.length),f.init(),S.push(f),Tt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),wt.setFromProjectionMatrix(Tt),et=this.localClippingEnabled,H=pt.init(this.clippingPlanes,et),x=kt.get(C,m.length),x.init(),m.push(x),Ie(C,W,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(V,J),this.info.render.frame++,H===!0&&pt.beginShadows();const j=f.state.shadowsArray;if(vt.render(j,C,W),H===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1)&&Gt.render(x,C),f.setupLights(_._useLegacyLights),W.isArrayCamera){const Z=W.cameras;for(let q=0,St=Z.length;q<St;q++){const Lt=Z[q];Vn(x,C,Lt,Lt.viewport)}}else Vn(x,C,W);b!==null&&(zt.updateMultisampleRenderTarget(b),zt.updateRenderTargetMipmap(b)),C.isScene===!0&&C.onAfterRender(_,C,W),Et.resetDefaultState(),L=-1,B=null,S.pop(),S.length>0?f=S[S.length-1]:f=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function Ie(C,W,j,Z){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||wt.intersectsSprite(C)){Z&&lt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Tt);const Lt=tt.update(C),Ut=C.material;Ut.visible&&x.push(C,Lt,Ut,j,lt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||wt.intersectsObject(C))){const Lt=tt.update(C),Ut=C.material;if(Z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),lt.copy(C.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),lt.copy(Lt.boundingSphere.center)),lt.applyMatrix4(C.matrixWorld).applyMatrix4(Tt)),Array.isArray(Ut)){const Bt=Lt.groups;for(let Kt=0,Wt=Bt.length;Kt<Wt;Kt++){const Ht=Bt[Kt],ve=Ut[Ht.materialIndex];ve&&ve.visible&&x.push(C,Lt,ve,j,lt.z,Ht)}}else Ut.visible&&x.push(C,Lt,Ut,j,lt.z,null)}}const St=C.children;for(let Lt=0,Ut=St.length;Lt<Ut;Lt++)Ie(St[Lt],W,j,Z)}function Vn(C,W,j,Z){const q=C.opaque,St=C.transmissive,Lt=C.transparent;f.setupLightsView(j),H===!0&&pt.setGlobalState(_.clippingPlanes,j),St.length>0&&ws(q,St,W,j),Z&&At.viewport(M.copy(Z)),q.length>0&&Es(q,W,j),St.length>0&&Es(St,W,j),Lt.length>0&&Es(Lt,W,j),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function ws(C,W,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;const St=Ct.isWebGL2;_t===null&&(_t=new ri(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")?ps:Bn,minFilter:Nn,samples:St?4:0})),_.getDrawingBufferSize(Mt),St?_t.setSize(Mt.x,Mt.y):_t.setSize(mr(Mt.x),mr(Mt.y));const Lt=_.getRenderTarget();_.setRenderTarget(_t),_.getClearColor(K),I=_.getClearAlpha(),I<1&&_.setClearColor(16777215,.5),_.clear();const Ut=_.toneMapping;_.toneMapping=zn,Es(C,j,Z),zt.updateMultisampleRenderTarget(_t),zt.updateRenderTargetMipmap(_t);let Bt=!1;for(let Kt=0,Wt=W.length;Kt<Wt;Kt++){const Ht=W[Kt],ve=Ht.object,Xe=Ht.geometry,Te=Ht.material,pn=Ht.group;if(Te.side===Pe&&ve.layers.test(Z.layers)){const pe=Te.side;Te.side=Ve,Te.needsUpdate=!0,ma(ve,j,Z,Xe,Te,pn),Te.side=pe,Te.needsUpdate=!0,Bt=!0}}Bt===!0&&(zt.updateMultisampleRenderTarget(_t),zt.updateRenderTargetMipmap(_t)),_.setRenderTarget(Lt),_.setClearColor(K,I),_.toneMapping=Ut}function Es(C,W,j){const Z=W.isScene===!0?W.overrideMaterial:null;for(let q=0,St=C.length;q<St;q++){const Lt=C[q],Ut=Lt.object,Bt=Lt.geometry,Kt=Z===null?Lt.material:Z,Wt=Lt.group;Ut.layers.test(j.layers)&&ma(Ut,W,j,Bt,Kt,Wt)}}function ma(C,W,j,Z,q,St){C.onBeforeRender(_,W,j,Z,q,St),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(_,W,j,Z,C,St),q.transparent===!0&&q.side===Pe&&q.forceSinglePass===!1?(q.side=Ve,q.needsUpdate=!0,_.renderBufferDirect(j,W,Z,q,C,St),q.side=kn,q.needsUpdate=!0,_.renderBufferDirect(j,W,Z,q,C,St),q.side=Pe):_.renderBufferDirect(j,W,Z,q,C,St),C.onAfterRender(_,W,j,Z,q,St)}function bs(C,W,j){W.isScene!==!0&&(W=Ot);const Z=Rt.get(C),q=f.state.lights,St=f.state.shadowsArray,Lt=q.state.version,Ut=ot.getParameters(C,q.state,St,W,j),Bt=ot.getProgramCacheKey(Ut);let Kt=Z.programs;Z.environment=C.isMeshStandardMaterial?W.environment:null,Z.fog=W.fog,Z.envMap=(C.isMeshStandardMaterial?P:$t).get(C.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,Kt===void 0&&(C.addEventListener("dispose",X),Kt=new Map,Z.programs=Kt);let Wt=Kt.get(Bt);if(Wt!==void 0){if(Z.currentProgram===Wt&&Z.lightsStateVersion===Lt)return _a(C,Ut),Wt}else Ut.uniforms=ot.getUniforms(C),C.onBuild(j,Ut,_),C.onBeforeCompile(Ut,_),Wt=ot.acquireProgram(Ut,Bt),Kt.set(Bt,Wt),Z.uniforms=Ut.uniforms;const Ht=Z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ht.clippingPlanes=pt.uniform),_a(C,Ut),Z.needsLights=Ih(C),Z.lightsStateVersion=Lt,Z.needsLights&&(Ht.ambientLightColor.value=q.state.ambient,Ht.lightProbe.value=q.state.probe,Ht.directionalLights.value=q.state.directional,Ht.directionalLightShadows.value=q.state.directionalShadow,Ht.spotLights.value=q.state.spot,Ht.spotLightShadows.value=q.state.spotShadow,Ht.rectAreaLights.value=q.state.rectArea,Ht.ltc_1.value=q.state.rectAreaLTC1,Ht.ltc_2.value=q.state.rectAreaLTC2,Ht.pointLights.value=q.state.point,Ht.pointLightShadows.value=q.state.pointShadow,Ht.hemisphereLights.value=q.state.hemi,Ht.directionalShadowMap.value=q.state.directionalShadowMap,Ht.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ht.spotShadowMap.value=q.state.spotShadowMap,Ht.spotLightMatrix.value=q.state.spotLightMatrix,Ht.spotLightMap.value=q.state.spotLightMap,Ht.pointShadowMap.value=q.state.pointShadowMap,Ht.pointShadowMatrix.value=q.state.pointShadowMatrix),Z.currentProgram=Wt,Z.uniformsList=null,Wt}function ga(C){if(C.uniformsList===null){const W=C.currentProgram.getUniforms();C.uniformsList=ar.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function _a(C,W){const j=Rt.get(C);j.outputColorSpace=W.outputColorSpace,j.batching=W.batching,j.instancing=W.instancing,j.instancingColor=W.instancingColor,j.instancingMorph=W.instancingMorph,j.skinning=W.skinning,j.morphTargets=W.morphTargets,j.morphNormals=W.morphNormals,j.morphColors=W.morphColors,j.morphTargetsCount=W.morphTargetsCount,j.numClippingPlanes=W.numClippingPlanes,j.numIntersection=W.numClipIntersection,j.vertexAlphas=W.vertexAlphas,j.vertexTangents=W.vertexTangents,j.toneMapping=W.toneMapping}function Ph(C,W,j,Z,q){W.isScene!==!0&&(W=Ot),zt.resetTextureUnits();const St=W.fog,Lt=Z.isMeshStandardMaterial?W.environment:null,Ut=b===null?_.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Hn,Bt=(Z.isMeshStandardMaterial?P:$t).get(Z.envMap||Lt),Kt=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Wt=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ht=!!j.morphAttributes.position,ve=!!j.morphAttributes.normal,Xe=!!j.morphAttributes.color;let Te=zn;Z.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Te=_.toneMapping);const pn=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,pe=pn!==void 0?pn.length:0,Vt=Rt.get(Z),Ir=f.state.lights;if(H===!0&&(et===!0||C!==B)){const je=C===B&&Z.id===L;pt.setState(Z,C,je)}let de=!1;Z.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Ir.state.version||Vt.outputColorSpace!==Ut||q.isBatchedMesh&&Vt.batching===!1||!q.isBatchedMesh&&Vt.batching===!0||q.isInstancedMesh&&Vt.instancing===!1||!q.isInstancedMesh&&Vt.instancing===!0||q.isSkinnedMesh&&Vt.skinning===!1||!q.isSkinnedMesh&&Vt.skinning===!0||q.isInstancedMesh&&Vt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Vt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Vt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Vt.instancingMorph===!1&&q.morphTexture!==null||Vt.envMap!==Bt||Z.fog===!0&&Vt.fog!==St||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==pt.numPlanes||Vt.numIntersection!==pt.numIntersection)||Vt.vertexAlphas!==Kt||Vt.vertexTangents!==Wt||Vt.morphTargets!==Ht||Vt.morphNormals!==ve||Vt.morphColors!==Xe||Vt.toneMapping!==Te||Ct.isWebGL2===!0&&Vt.morphTargetsCount!==pe)&&(de=!0):(de=!0,Vt.__version=Z.version);let Xn=Vt.currentProgram;de===!0&&(Xn=bs(Z,W,q));let xa=!1,$i=!1,Dr=!1;const De=Xn.getUniforms(),Yn=Vt.uniforms;if(At.useProgram(Xn.program)&&(xa=!0,$i=!0,Dr=!0),Z.id!==L&&(L=Z.id,$i=!0),xa||B!==C){De.setValue(z,"projectionMatrix",C.projectionMatrix),De.setValue(z,"viewMatrix",C.matrixWorldInverse);const je=De.map.cameraPosition;je!==void 0&&je.setValue(z,lt.setFromMatrixPosition(C.matrixWorld)),Ct.logarithmicDepthBuffer&&De.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&De.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),B!==C&&(B=C,$i=!0,Dr=!0)}if(q.isSkinnedMesh){De.setOptional(z,q,"bindMatrix"),De.setOptional(z,q,"bindMatrixInverse");const je=q.skeleton;je&&(Ct.floatVertexTextures?(je.boneTexture===null&&je.computeBoneTexture(),De.setValue(z,"boneTexture",je.boneTexture,zt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(De.setOptional(z,q,"batchingTexture"),De.setValue(z,"batchingTexture",q._matricesTexture,zt));const Nr=j.morphAttributes;if((Nr.position!==void 0||Nr.normal!==void 0||Nr.color!==void 0&&Ct.isWebGL2===!0)&&ut.update(q,j,Xn),($i||Vt.receiveShadow!==q.receiveShadow)&&(Vt.receiveShadow=q.receiveShadow,De.setValue(z,"receiveShadow",q.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Yn.envMap.value=Bt,Yn.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),$i&&(De.setValue(z,"toneMappingExposure",_.toneMappingExposure),Vt.needsLights&&Lh(Yn,Dr),St&&Z.fog===!0&&rt.refreshFogUniforms(Yn,St),rt.refreshMaterialUniforms(Yn,Z,Y,k,_t),ar.upload(z,ga(Vt),Yn,zt)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ar.upload(z,ga(Vt),Yn,zt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&De.setValue(z,"center",q.center),De.setValue(z,"modelViewMatrix",q.modelViewMatrix),De.setValue(z,"normalMatrix",q.normalMatrix),De.setValue(z,"modelMatrix",q.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const je=Z.uniformsGroups;for(let Ur=0,Dh=je.length;Ur<Dh;Ur++)if(Ct.isWebGL2){const va=je[Ur];Pt.update(va,Xn),Pt.bind(va,Xn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Xn}function Lh(C,W){C.ambientLightColor.needsUpdate=W,C.lightProbe.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function Ih(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(C,W,j){Rt.get(C.texture).__webglTexture=W,Rt.get(C.depthTexture).__webglTexture=j;const Z=Rt.get(C);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=j===void 0,Z.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,W){const j=Rt.get(C);j.__webglFramebuffer=W,j.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(C,W=0,j=0){b=C,T=W,E=j;let Z=!0,q=null,St=!1,Lt=!1;if(C){const Bt=Rt.get(C);Bt.__useDefaultFramebuffer!==void 0?(At.bindFramebuffer(z.FRAMEBUFFER,null),Z=!1):Bt.__webglFramebuffer===void 0?zt.setupRenderTarget(C):Bt.__hasExternalTextures&&zt.rebindTextures(C,Rt.get(C.texture).__webglTexture,Rt.get(C.depthTexture).__webglTexture);const Kt=C.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Lt=!0);const Wt=Rt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Wt[W])?q=Wt[W][j]:q=Wt[W],St=!0):Ct.isWebGL2&&C.samples>0&&zt.useMultisampledRTT(C)===!1?q=Rt.get(C).__webglMultisampledFramebuffer:Array.isArray(Wt)?q=Wt[j]:q=Wt,M.copy(C.viewport),A.copy(C.scissor),G=C.scissorTest}else M.copy(Q).multiplyScalar(Y).floor(),A.copy(it).multiplyScalar(Y).floor(),G=ft;if(At.bindFramebuffer(z.FRAMEBUFFER,q)&&Ct.drawBuffers&&Z&&At.drawBuffers(C,q),At.viewport(M),At.scissor(A),At.setScissorTest(G),St){const Bt=Rt.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+W,Bt.__webglTexture,j)}else if(Lt){const Bt=Rt.get(C.texture),Kt=W||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Bt.__webglTexture,j||0,Kt)}L=-1},this.readRenderTargetPixels=function(C,W,j,Z,q,St,Lt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Rt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ut=Ut[Lt]),Ut){At.bindFramebuffer(z.FRAMEBUFFER,Ut);try{const Bt=C.texture,Kt=Bt.format,Wt=Bt.type;if(Kt!==Je&&It.convert(Kt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Ht=Wt===ps&&(mt.has("EXT_color_buffer_half_float")||Ct.isWebGL2&&mt.has("EXT_color_buffer_float"));if(Wt!==Bn&&It.convert(Wt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Wt===Mn&&(Ct.isWebGL2||mt.has("OES_texture_float")||mt.has("WEBGL_color_buffer_float")))&&!Ht){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-Z&&j>=0&&j<=C.height-q&&z.readPixels(W,j,Z,q,It.convert(Kt),It.convert(Wt),St)}finally{const Bt=b!==null?Rt.get(b).__webglFramebuffer:null;At.bindFramebuffer(z.FRAMEBUFFER,Bt)}}},this.copyFramebufferToTexture=function(C,W,j=0){const Z=Math.pow(2,-j),q=Math.floor(W.image.width*Z),St=Math.floor(W.image.height*Z);zt.setTexture2D(W,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,C.x,C.y,q,St),At.unbindTexture()},this.copyTextureToTexture=function(C,W,j,Z=0){const q=W.image.width,St=W.image.height,Lt=It.convert(j.format),Ut=It.convert(j.type);zt.setTexture2D(j,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,j.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,j.unpackAlignment),W.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Z,C.x,C.y,q,St,Lt,Ut,W.image.data):W.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Z,C.x,C.y,W.mipmaps[0].width,W.mipmaps[0].height,Lt,W.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,Z,C.x,C.y,Lt,Ut,W.image),Z===0&&j.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),At.unbindTexture()},this.copyTextureToTexture3D=function(C,W,j,Z,q=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const St=Math.round(C.max.x-C.min.x),Lt=Math.round(C.max.y-C.min.y),Ut=C.max.z-C.min.z+1,Bt=It.convert(Z.format),Kt=It.convert(Z.type);let Wt;if(Z.isData3DTexture)zt.setTexture3D(Z,0),Wt=z.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)zt.setTexture2DArray(Z,0),Wt=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Z.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Z.unpackAlignment);const Ht=z.getParameter(z.UNPACK_ROW_LENGTH),ve=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Xe=z.getParameter(z.UNPACK_SKIP_PIXELS),Te=z.getParameter(z.UNPACK_SKIP_ROWS),pn=z.getParameter(z.UNPACK_SKIP_IMAGES),pe=j.isCompressedTexture?j.mipmaps[q]:j.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,pe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,C.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,C.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,C.min.z),j.isDataTexture||j.isData3DTexture?z.texSubImage3D(Wt,q,W.x,W.y,W.z,St,Lt,Ut,Bt,Kt,pe.data):Z.isCompressedArrayTexture?z.compressedTexSubImage3D(Wt,q,W.x,W.y,W.z,St,Lt,Ut,Bt,pe.data):z.texSubImage3D(Wt,q,W.x,W.y,W.z,St,Lt,Ut,Bt,Kt,pe),z.pixelStorei(z.UNPACK_ROW_LENGTH,Ht),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ve),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Xe),z.pixelStorei(z.UNPACK_SKIP_ROWS,Te),z.pixelStorei(z.UNPACK_SKIP_IMAGES,pn),q===0&&Z.generateMipmaps&&z.generateMipmap(Wt),At.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?zt.setTextureCube(C,0):C.isData3DTexture?zt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?zt.setTexture2DArray(C,0):zt.setTexture2D(C,0),At.unbindTexture()},this.resetState=function(){T=0,E=0,b=null,At.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Ko?"display-p3":"srgb",e.unpackColorSpace=ce.workingColorSpace===wr?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class r0 extends ta{}r0.prototype.isWebGL1Renderer=!0;class ea{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new jt(t),this.near=e,this.far=n}clone(){return new ea(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class _r extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class o0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=No,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=un()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return kl("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=un()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=un()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ze=new D;class xr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=on(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=on(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=on(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=on(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=on(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array),r=se(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new xr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class na extends li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ci;const ns=new D,Ri=new D,Pi=new D,Li=new ht,is=new ht,ih=new ne,qs=new D,ss=new D,Ks=new D,kc=new ht,fo=new ht,Gc=new ht;class sh extends Se{constructor(t=new na){if(super(),this.isSprite=!0,this.type="Sprite",Ci===void 0){Ci=new we;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new o0(e,5);Ci.setIndex([0,1,2,0,2,3]),Ci.setAttribute("position",new xr(n,3,0,!1)),Ci.setAttribute("uv",new xr(n,2,3,!1))}this.geometry=Ci,this.material=t,this.center=new ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ri.setFromMatrixScale(this.matrixWorld),ih.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Pi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ri.multiplyScalar(-Pi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;js(qs.set(-.5,-.5,0),Pi,a,Ri,s,r),js(ss.set(.5,-.5,0),Pi,a,Ri,s,r),js(Ks.set(.5,.5,0),Pi,a,Ri,s,r),kc.set(0,0),fo.set(1,0),Gc.set(1,1);let o=t.ray.intersectTriangle(qs,ss,Ks,!1,ns);if(o===null&&(js(ss.set(-.5,.5,0),Pi,a,Ri,s,r),fo.set(0,1),o=t.ray.intersectTriangle(qs,Ks,ss,!1,ns),o===null))return;const c=t.ray.origin.distanceTo(ns);c<t.near||c>t.far||e.push({distance:c,point:ns.clone(),uv:Qe.getInterpolation(ns,qs,ss,Ks,kc,fo,Gc,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function js(i,t,e,n,s,r){Li.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(is.x=r*Li.x-s*Li.y,is.y=s*Li.x+r*Li.y):is.copy(Li),i.copy(t),i.x+=is.x,i.y+=is.y,i.applyMatrix4(ih)}class zo extends li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Wc=new D,Hc=new D,Vc=new ne,po=new br,Zs=new Er;class Bo extends Se{constructor(t=new we,e=new zo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Wc.fromBufferAttribute(e,s-1),Hc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Wc.distanceTo(Hc);t.setAttribute("lineDistance",new ae(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(s),Zs.radius+=r,t.ray.intersectsSphere(Zs)===!1)return;Vc.copy(s).invert(),po.copy(t.ray).applyMatrix4(Vc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new D,h=new D,u=new D,d=new D,p=this.isLineSegments?2:1,g=n.index,f=n.attributes.position;if(g!==null){const m=Math.max(0,a.start),S=Math.min(g.count,a.start+a.count);for(let _=m,v=S-1;_<v;_+=p){const T=g.getX(_),E=g.getX(_+1);if(l.fromBufferAttribute(f,T),h.fromBufferAttribute(f,E),po.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);const L=t.ray.origin.distanceTo(d);L<t.near||L>t.far||e.push({distance:L,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{const m=Math.max(0,a.start),S=Math.min(f.count,a.start+a.count);for(let _=m,v=S-1;_<v;_+=p){if(l.fromBufferAttribute(f,_),h.fromBufferAttribute(f,_+1),po.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);const E=t.ray.origin.distanceTo(d);E<t.near||E>t.far||e.push({distance:E,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}const Xc=new D,Yc=new D;class a0 extends Bo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Xc.fromBufferAttribute(e,s),Yc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xc.distanceTo(Yc);t.setAttribute("lineDistance",new ae(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class mo extends Fe{constructor(t,e,n,s,r,a,o,c,l,h,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}}class Ar extends Fe{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ht:new D);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new D,s=[],r=[],a=[],o=new D,c=new ne;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ce(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ce(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ia extends fn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ht){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class c0 extends ia{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function sa(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const $s=new D,go=new sa,_o=new sa,xo=new sa;class l0 extends fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:($s.subVectors(s[0],s[1]).add(s[0]),l=$s);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:($s.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$s),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),f<1e-4&&(f=x),go.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,f),_o.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,f),xo.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,f)}else this.curveType==="catmullrom"&&(go.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),_o.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),xo.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(go.calc(c),_o.calc(c),xo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function qc(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function h0(i,t){const e=1-i;return e*e*t}function u0(i,t){return 2*(1-i)*i*t}function d0(i,t){return i*i*t}function hs(i,t,e,n){return h0(i,t)+u0(i,e)+d0(i,n)}function f0(i,t){const e=1-i;return e*e*e*t}function p0(i,t){const e=1-i;return 3*e*e*i*t}function m0(i,t){return 3*(1-i)*i*i*t}function g0(i,t){return i*i*i*t}function us(i,t,e,n,s){return f0(i,t)+p0(i,e)+m0(i,n)+g0(i,s)}class rh extends fn{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(us(t,s.x,r.x,a.x,o.x),us(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class _0 extends fn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(us(t,s.x,r.x,a.x,o.x),us(t,s.y,r.y,a.y,o.y),us(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class oh extends fn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class x0 extends fn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ah extends fn{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(hs(t,s.x,r.x,a.x),hs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class v0 extends fn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(hs(t,s.x,r.x,a.x),hs(t,s.y,r.y,a.y),hs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ch extends fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(qc(o,c.x,l.x,h.x,u.x),qc(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ht().fromArray(s))}return this}}var Kc=Object.freeze({__proto__:null,ArcCurve:c0,CatmullRomCurve3:l0,CubicBezierCurve:rh,CubicBezierCurve3:_0,EllipseCurve:ia,LineCurve:oh,LineCurve3:x0,QuadraticBezierCurve:ah,QuadraticBezierCurve3:v0,SplineCurve:ch});class y0 extends fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Kc[s.type]().fromJSON(s))}return this}}class jc extends y0{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new oh(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new ah(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new rh(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ch(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){const l=new ia(t,e,n,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ee extends we{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const x=[],f=n/2;let m=0;S(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(d,3)),this.setAttribute("uv",new ae(p,2));function S(){const v=new D,T=new D;let E=0;const b=(e-t)/n;for(let L=0;L<=r;L++){const B=[],M=L/r,A=M*(e-t)+t;for(let G=0;G<=s;G++){const K=G/s,I=K*c+o,F=Math.sin(I),k=Math.cos(I);T.x=A*F,T.y=-M*n+f,T.z=A*k,u.push(T.x,T.y,T.z),v.set(F,b,k).normalize(),d.push(v.x,v.y,v.z),p.push(K,1-M),B.push(g++)}x.push(B)}for(let L=0;L<s;L++)for(let B=0;B<r;B++){const M=x[B][L],A=x[B+1][L],G=x[B+1][L+1],K=x[B][L+1];h.push(M,A,K),h.push(A,G,K),E+=6}l.addGroup(m,E,0),m+=E}function _(v){const T=g,E=new ht,b=new D;let L=0;const B=v===!0?t:e,M=v===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,f*M,0),d.push(0,M,0),p.push(.5,.5),g++;const A=g;for(let G=0;G<=s;G++){const I=G/s*c+o,F=Math.cos(I),k=Math.sin(I);b.x=B*k,b.y=f*M,b.z=B*F,u.push(b.x,b.y,b.z),d.push(0,M,0),E.x=F*.5+.5,E.y=k*.5*M+.5,p.push(E.x,E.y),g++}for(let G=0;G<s;G++){const K=T+G,I=A+G;v===!0?h.push(I,I+1,K):h.push(I+1,I,K),L+=3}l.addGroup(m,L,v===!0?1:2),m+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ee(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wi extends ee{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Wi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ra extends we{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const _=new D,v=new D,T=new D;for(let E=0;E<e.length;E+=3)p(e[E+0],_),p(e[E+1],v),p(e[E+2],T),c(_,v,T,S)}function c(S,_,v,T){const E=T+1,b=[];for(let L=0;L<=E;L++){b[L]=[];const B=S.clone().lerp(v,L/E),M=_.clone().lerp(v,L/E),A=E-L;for(let G=0;G<=A;G++)G===0&&L===E?b[L][G]=B:b[L][G]=B.clone().lerp(M,G/A)}for(let L=0;L<E;L++)for(let B=0;B<2*(E-L)-1;B++){const M=Math.floor(B/2);B%2===0?(d(b[L][M+1]),d(b[L+1][M]),d(b[L][M])):(d(b[L][M+1]),d(b[L+1][M+1]),d(b[L+1][M]))}}function l(S){const _=new D;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(S),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){const S=new D;for(let _=0;_<r.length;_+=3){S.x=r[_+0],S.y=r[_+1],S.z=r[_+2];const v=f(S)/2/Math.PI+.5,T=m(S)/Math.PI+.5;a.push(v,1-T)}g(),u()}function u(){for(let S=0;S<a.length;S+=6){const _=a[S+0],v=a[S+2],T=a[S+4],E=Math.max(_,v,T),b=Math.min(_,v,T);E>.9&&b<.1&&(_<.2&&(a[S+0]+=1),v<.2&&(a[S+2]+=1),T<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function p(S,_){const v=S*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function g(){const S=new D,_=new D,v=new D,T=new D,E=new ht,b=new ht,L=new ht;for(let B=0,M=0;B<r.length;B+=9,M+=6){S.set(r[B+0],r[B+1],r[B+2]),_.set(r[B+3],r[B+4],r[B+5]),v.set(r[B+6],r[B+7],r[B+8]),E.set(a[M+0],a[M+1]),b.set(a[M+2],a[M+3]),L.set(a[M+4],a[M+5]),T.copy(S).add(_).add(v).divideScalar(3);const A=f(T);x(E,M+0,S,A),x(b,M+2,_,A),x(L,M+4,v,A)}}function x(S,_,v,T){T<0&&S.x===1&&(a[_]=S.x-1),v.x===0&&v.z===0&&(a[_]=T/2/Math.PI+.5)}function f(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ra(t.vertices,t.indices,t.radius,t.details)}}class oa extends ra{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new oa(t.radius,t.detail)}}const Js=new D,Qs=new D,vo=new D,tr=new Qe;class M0 extends we{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(ki*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:x,b:f,c:m}=tr;if(x.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),m.fromBufferAttribute(o,l[2]),tr.getNormal(vo),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let S=0;S<3;S++){const _=(S+1)%3,v=u[S],T=u[_],E=tr[h[S]],b=tr[h[_]],L=`${v}_${T}`,B=`${T}_${v}`;B in d&&d[B]?(vo.dot(d[B].normal)<=r&&(p.push(E.x,E.y,E.z),p.push(b.x,b.y,b.z)),d[B]=null):L in d||(d[L]={index0:l[S],index1:l[_],normal:vo.clone()})}}for(const g in d)if(d[g]){const{index0:x,index1:f}=d[g];Js.fromBufferAttribute(o,x),Qs.fromBufferAttribute(o,f),p.push(Js.x,Js.y,Js.z),p.push(Qs.x,Qs.y,Qs.z)}this.setAttribute("position",new ae(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class lh extends jc{constructor(t){super(t),this.uuid=un(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new jc().fromJSON(s))}return this}}const S0={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=hh(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,p;if(n&&(r=A0(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return gs(r,a,e,o,c,p,0),a}};function hh(i,t,e,n,s){let r,a;if(s===z0(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Zc(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Zc(r,i[r],i[r+1],a);return a&&Cr(a,a.next)&&(xs(a),a=a.next),a}function oi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Cr(e,e.next)||me(e.prev,e,e.next)===0)){if(xs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function gs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&I0(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?E0(i,n,s,r):w0(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),xs(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=b0(oi(i),t,e),gs(i,t,e,n,s,r,2)):a===2&&T0(i,t,e,n,s,r):gs(oi(i),t,e,n,s,r,1);break}}}function w0(i){const t=i.prev,e=i,n=i.next;if(me(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=s>r?s>a?s:a:r>a?r:a,p=o>c?o>l?o:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Oi(s,o,r,c,a,l,g.x,g.y)&&me(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function E0(i,t,e,n){const s=i.prev,r=i,a=i.next;if(me(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,p=o<c?o<l?o:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,x=o>c?o>l?o:l:c>l?c:l,f=h>u?h>d?h:d:u>d?u:d,m=ko(p,g,t,e,n),S=ko(x,f,t,e,n);let _=i.prevZ,v=i.nextZ;for(;_&&_.z>=m&&v&&v.z<=S;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=f&&_!==s&&_!==a&&Oi(o,h,c,u,l,d,_.x,_.y)&&me(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=p&&v.x<=x&&v.y>=g&&v.y<=f&&v!==s&&v!==a&&Oi(o,h,c,u,l,d,v.x,v.y)&&me(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=m;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=f&&_!==s&&_!==a&&Oi(o,h,c,u,l,d,_.x,_.y)&&me(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=S;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=f&&v!==s&&v!==a&&Oi(o,h,c,u,l,d,v.x,v.y)&&me(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function b0(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Cr(s,r)&&uh(s,n,n.next,r)&&_s(s,r)&&_s(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),xs(n),xs(n.next),n=i=r),n=n.next}while(n!==i);return oi(n)}function T0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&U0(a,o)){let c=dh(a,o);a=oi(a,a.next),c=oi(c,c.next),gs(a,t,e,n,s,r,0),gs(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function A0(i,t,e,n){const s=[];let r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=hh(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(N0(l));for(s.sort(C0),r=0;r<s.length;r++)e=R0(s[r],e);return e}function C0(i,t){return i.x-t.x}function R0(i,t){const e=P0(i,t);if(!e)return t;const n=dh(e,i);return oi(n,n.next),oi(e,e.next)}function P0(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,c=s.x,l=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Oi(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),_s(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&L0(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function L0(i,t){return me(i.prev,i,t.prev)<0&&me(t.next,i,i.next)<0}function I0(i,t,e,n){let s=i;do s.z===0&&(s.z=ko(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,D0(s)}function D0(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function ko(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function N0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Oi(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function U0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!O0(i,t)&&(_s(i,t)&&_s(t,i)&&F0(i,t)&&(me(i.prev,i,t.prev)||me(i,t.prev,t))||Cr(i,t)&&me(i.prev,i,i.next)>0&&me(t.prev,t,t.next)>0)}function me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Cr(i,t){return i.x===t.x&&i.y===t.y}function uh(i,t,e,n){const s=nr(me(i,t,e)),r=nr(me(i,t,n)),a=nr(me(e,n,i)),o=nr(me(e,n,t));return!!(s!==r&&a!==o||s===0&&er(i,e,t)||r===0&&er(i,n,t)||a===0&&er(e,i,n)||o===0&&er(e,t,n))}function er(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function nr(i){return i>0?1:i<0?-1:0}function O0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&uh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function _s(i,t){return me(i.prev,i,i.next)<0?me(i,t,i.next)>=0&&me(i,i.prev,t)>=0:me(i,t,i.prev)<0||me(i,i.next,t)<0}function F0(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function dh(i,t){const e=new Go(i.i,i.x,i.y),n=new Go(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Zc(i,t,e,n){const s=new Go(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Go(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function z0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class ds{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return ds.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];$c(t),Jc(n,t);let a=t.length;e.forEach($c);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Jc(n,e[c]);const o=S0.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function $c(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Jc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Rr extends we{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let u=t;const d=(e-t)/s,p=new D,g=new ht;for(let x=0;x<=s;x++){for(let f=0;f<=n;f++){const m=r+f/n*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){const f=x*(n+1);for(let m=0;m<n;m++){const S=m+f,_=S,v=S+n+1,T=S+n+2,E=S+1;o.push(_,v,E),o.push(v,T,E)}}this.setIndex(o),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class vr extends we{constructor(t=new lh([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new ae(s,3)),this.setAttribute("normal",new ae(r,3)),this.setAttribute("uv",new ae(a,2));function l(h){const u=s.length/3,d=h.extractPoints(e);let p=d.shape;const g=d.holes;ds.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,m=g.length;f<m;f++){const S=g[f];ds.isClockWise(S)===!0&&(g[f]=S.reverse())}const x=ds.triangulateShape(p,g);for(let f=0,m=g.length;f<m;f++){const S=g[f];p=p.concat(S)}for(let f=0,m=p.length;f<m;f++){const S=p[f];s.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let f=0,m=x.length;f<m;f++){const S=x[f],_=S[0]+u,v=S[1]+u,T=S[2]+u;n.push(_,v,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return B0(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new vr(n,t.curveSegments)}}function B0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Pr extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new D,d=new D,p=[],g=[],x=[],f=[];for(let m=0;m<=n;m++){const S=[],_=m/n;let v=0;m===0&&a===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){const E=T/e;u.x=-t*Math.cos(s+E*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+E*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),f.push(E+v,1-_),S.push(l++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<e;S++){const _=h[m][S+1],v=h[m][S],T=h[m+1][S],E=h[m+1][S+1];(m!==0||a>0)&&p.push(_,v,E),(m!==n-1||c<Math.PI)&&p.push(v,T,E)}this.setIndex(p),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class aa extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new D,u=new D,d=new D;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const x=g/s*r,f=p/n*Math.PI*2;u.x=(t+e*Math.cos(f))*Math.cos(x),u.y=(t+e*Math.cos(f))*Math.sin(x),u.z=e*Math.sin(f),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const x=(s+1)*p+g-1,f=(s+1)*(p-1)+g-1,m=(s+1)*(p-1)+g,S=(s+1)*p+g;a.push(x,f,S),a.push(f,m,S)}this.setIndex(a),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new aa(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class dt extends li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ca extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class k0 extends ca{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const yo=new ne,Qc=new D,tl=new D;class fh{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jo,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Qc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qc),tl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tl),e.updateMatrixWorld(),yo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const el=new ne,rs=new D,Mo=new D;class G0 extends fh{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),rs.setFromMatrixPosition(t.matrixWorld),n.position.copy(rs),Mo.copy(n.position),Mo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Mo),n.updateMatrixWorld(),s.makeTranslation(-rs.x,-rs.y,-rs.z),el.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(el)}}class W0 extends ca{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new G0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class H0 extends fh{constructor(){super(new Zl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ph extends ca{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new H0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class V0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=nl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=nl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function nl(){return(typeof performance>"u"?Date:performance).now()}const la="\\[\\]\\.:\\/",X0=new RegExp("["+la+"]","g"),ha="[^"+la+"]",Y0="[^"+la.replace("\\.","")+"]",q0=/((?:WC+[\/:])*)/.source.replace("WC",ha),K0=/(WCOD+)?/.source.replace("WCOD",Y0),j0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ha),Z0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ha),$0=new RegExp("^"+q0+K0+j0+Z0+"$"),J0=["material","materials","bones","map"];class Q0{constructor(t,e,n){const s=n||te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class te{constructor(t,e,n){this.path=e,this.parsedPath=n||te.parseTrackName(e),this.node=te.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new te.Composite(t,e,n):new te(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(X0,"")}static parseTrackName(t){const e=$0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);J0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===e||o.uuid===e)return o;const c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let r=e.propertyIndex;if(t||(t=te.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const a=t[s];if(a===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}te.Composite=Q0;te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};te.prototype.GetterByBindingType=[te.prototype._getValue_direct,te.prototype._getValue_array,te.prototype._getValue_arrayElement,te.prototype._getValue_toArray];te.prototype.SetterByBindingTypeAndVersioning=[[te.prototype._setValue_direct,te.prototype._setValue_direct_setNeedsUpdate,te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[te.prototype._setValue_array,te.prototype._setValue_array_setNeedsUpdate,te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[te.prototype._setValue_arrayElement,te.prototype._setValue_arrayElement_setNeedsUpdate,te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[te.prototype._setValue_fromArray,te.prototype._setValue_fromArray_setNeedsUpdate,te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class ua{constructor(t){this.value=t}clone(){return new ua(this.value.clone===void 0?this.value:this.value.clone())}}const il=new ne;class t_{constructor(t,e,n=0,s=1/0){this.ray=new br(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new $o,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return il.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(il),this}intersectObject(t,e=!0,n=[]){return Wo(t,this,n,e),n.sort(sl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Wo(t[s],this,n,e);return n.sort(sl),n}}function sl(i,t){return i.distance-t.distance}function Wo(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){const s=i.children;for(let r=0,a=s.length;r<a;r++)Wo(s[r],t,e,!0)}}class rl{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ce(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yo);let os,So,Ii,ir;function wo(i,t=1/0,e=null){So||(So=new ji(2,2,1,1)),Ii||(Ii=new En({uniforms:{blitTexture:new ua(i)},vertexShader:`
			varying vec2 vUv;
			void main(){
				vUv = uv;
				gl_Position = vec4(position.xy * 1.0,0.,.999999);
			}`,fragmentShader:`
			uniform sampler2D blitTexture; 
			varying vec2 vUv;

			void main(){ 
				gl_FragColor = vec4(vUv.xy, 0, 1);
				
				#ifdef IS_SRGB
				gl_FragColor = LinearTosRGB( texture2D( blitTexture, vUv) );
				#else
				gl_FragColor = texture2D( blitTexture, vUv);
				#endif
			}`})),Ii.uniforms.blitTexture.value=i,Ii.defines.IS_SRGB=i.colorSpace==Ge,Ii.needsUpdate=!0,ir||(ir=new xt(So,Ii),ir.frustrumCulled=!1);const n=new We,s=new _r;s.add(ir),e===null&&(e=os=new ta({antialias:!1}));const r=Math.min(i.image.width,t),a=Math.min(i.image.height,t);e.setSize(r,a),e.clear(),e.render(s,n);const o=document.createElement("canvas"),c=o.getContext("2d");o.width=r,o.height=a,c.drawImage(e.domElement,0,0,r,a);const l=new Ar(o);return l.minFilter=i.minFilter,l.magFilter=i.magFilter,l.wrapS=i.wrapS,l.wrapT=i.wrapT,l.name=i.name,os&&(os.forceContextLoss(),os.dispose(),os=null),l}const ol={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]};class da{constructor(){this.pluginCallbacks=[],this.register(function(t){return new h_(t)}),this.register(function(t){return new u_(t)}),this.register(function(t){return new p_(t)}),this.register(function(t){return new m_(t)}),this.register(function(t){return new g_(t)}),this.register(function(t){return new __(t)}),this.register(function(t){return new d_(t)}),this.register(function(t){return new f_(t)}),this.register(function(t){return new x_(t)}),this.register(function(t){return new v_(t)}),this.register(function(t){return new y_(t)}),this.register(function(t){return new M_(t)}),this.register(function(t){return new S_(t)})}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){const r=new l_,a=[];for(let o=0,c=this.pluginCallbacks.length;o<c;o++)a.push(this.pluginCallbacks[o](r));r.setPlugins(a),r.write(t,e,s).catch(n)}parseAsync(t,e){const n=this;return new Promise(function(s,r){n.parse(t,s,r,e)})}}const Jt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Eo="KHR_mesh_quantization",Ke={};Ke[Oe]=Jt.NEAREST;Ke[Do]=Jt.NEAREST_MIPMAP_NEAREST;Ke[Di]=Jt.NEAREST_MIPMAP_LINEAR;Ke[ke]=Jt.LINEAR;Ke[or]=Jt.LINEAR_MIPMAP_NEAREST;Ke[Nn]=Jt.LINEAR_MIPMAP_LINEAR;Ke[$e]=Jt.CLAMP_TO_EDGE;Ke[Yi]=Jt.REPEAT;Ke[hr]=Jt.MIRRORED_REPEAT;const al={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},e_=new jt,cl=12,n_=1179937895,i_=2,ll=8,s_=1313821514,r_=5130562;function cs(i,t){return i.length===t.length&&i.every(function(e,n){return e===t[n]})}function o_(i){return new TextEncoder().encode(i).buffer}function a_(i){return cs(i.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function c_(i,t,e){const n={min:new Array(i.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(i.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=t;s<t+e;s++)for(let r=0;r<i.itemSize;r++){let a;i.itemSize>4?a=i.array[s*i.itemSize+r]:(r===0?a=i.getX(s):r===1?a=i.getY(s):r===2?a=i.getZ(s):r===3&&(a=i.getW(s)),i.normalized===!0&&(a=On.normalize(a,i.array))),n.min[r]=Math.min(n.min[r],a),n.max[r]=Math.max(n.max[r],a)}return n}function mh(i){return Math.ceil(i/4)*4}function bo(i,t=0){const e=mh(i.byteLength);if(e!==i.byteLength){const n=new Uint8Array(e);if(n.set(new Uint8Array(i)),t!==0)for(let s=i.byteLength;s<e;s++)n[s]=t;return n.buffer}return i}function hl(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function ul(i,t){if(i.toBlob!==void 0)return new Promise(n=>i.toBlob(n,t));let e;return t==="image/jpeg"?e=.92:t==="image/webp"&&(e=.8),i.convertToBlob({type:t,quality:e})}class l_{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map}}setPlugins(t){this.plugins=t}async write(t,e,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1},n),this.options.animations.length>0&&(this.options.trs=!0),this.processInput(t),await Promise.all(this.pending);const s=this,r=s.buffers,a=s.json;n=s.options;const o=s.extensionsUsed,c=s.extensionsRequired,l=new Blob(r,{type:"application/octet-stream"}),h=Object.keys(o),u=Object.keys(c);if(h.length>0&&(a.extensionsUsed=h),u.length>0&&(a.extensionsRequired=u),a.buffers&&a.buffers.length>0&&(a.buffers[0].byteLength=l.size),n.binary===!0){const d=new FileReader;d.readAsArrayBuffer(l),d.onloadend=function(){const p=bo(d.result),g=new DataView(new ArrayBuffer(ll));g.setUint32(0,p.byteLength,!0),g.setUint32(4,r_,!0);const x=bo(o_(JSON.stringify(a)),32),f=new DataView(new ArrayBuffer(ll));f.setUint32(0,x.byteLength,!0),f.setUint32(4,s_,!0);const m=new ArrayBuffer(cl),S=new DataView(m);S.setUint32(0,n_,!0),S.setUint32(4,i_,!0);const _=cl+f.byteLength+x.byteLength+g.byteLength+p.byteLength;S.setUint32(8,_,!0);const v=new Blob([m,f,x,g,p],{type:"application/octet-stream"}),T=new FileReader;T.readAsArrayBuffer(v),T.onloadend=function(){e(T.result)}}}else if(a.buffers&&a.buffers.length>0){const d=new FileReader;d.readAsDataURL(l),d.onloadend=function(){const p=d.result;a.buffers[0].uri=p,e(a)}}else e(a)}serializeUserData(t,e){if(Object.keys(t.userData).length===0)return;const n=this.options,s=this.extensionsUsed;try{const r=JSON.parse(JSON.stringify(t.userData));if(n.includeCustomExtensions&&r.gltfExtensions){e.extensions===void 0&&(e.extensions={});for(const a in r.gltfExtensions)e.extensions[a]=r.gltfExtensions[a],s[a]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(e.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+t.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(t,e=!1){if(this.uids.has(t)===!1){const s=new Map;s.set(!0,this.uid++),s.set(!1,this.uid++),this.uids.set(t,s)}return this.uids.get(t).get(e)}isNormalizedNormalAttribute(t){if(this.cache.attributesNormalized.has(t))return!1;const n=new D;for(let s=0,r=t.count;s<r;s++)if(Math.abs(n.fromBufferAttribute(t,s).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(t){const e=this.cache;if(e.attributesNormalized.has(t))return e.attributesNormalized.get(t);const n=t.clone(),s=new D;for(let r=0,a=n.count;r<a;r++)s.fromBufferAttribute(n,r),s.x===0&&s.y===0&&s.z===0?s.setX(1):s.normalize(),n.setXYZ(r,s.x,s.y,s.z);return e.attributesNormalized.set(t,n),n}applyTextureTransform(t,e){let n=!1;const s={};(e.offset.x!==0||e.offset.y!==0)&&(s.offset=e.offset.toArray(),n=!0),e.rotation!==0&&(s.rotation=e.rotation,n=!0),(e.repeat.x!==1||e.repeat.y!==1)&&(s.scale=e.repeat.toArray(),n=!0),n&&(t.extensions=t.extensions||{},t.extensions.KHR_texture_transform=s,this.extensionsUsed.KHR_texture_transform=!0)}buildMetalRoughTexture(t,e){if(t===e)return t;function n(p){return p.colorSpace===Ge?function(x){return x<.04045?x*.0773993808:Math.pow(x*.9478672986+.0521327014,2.4)}:function(x){return x}}console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),t instanceof mo&&(t=wo(t)),e instanceof mo&&(e=wo(e));const s=t?t.image:null,r=e?e.image:null,a=Math.max(s?s.width:0,r?r.width:0),o=Math.max(s?s.height:0,r?r.height:0),c=hl();c.width=a,c.height=o;const l=c.getContext("2d");l.fillStyle="#00ffff",l.fillRect(0,0,a,o);const h=l.getImageData(0,0,a,o);if(s){l.drawImage(s,0,0,a,o);const p=n(t),g=l.getImageData(0,0,a,o).data;for(let x=2;x<g.length;x+=4)h.data[x]=p(g[x]/256)*256}if(r){l.drawImage(r,0,0,a,o);const p=n(e),g=l.getImageData(0,0,a,o).data;for(let x=1;x<g.length;x+=4)h.data[x]=p(g[x]/256)*256}l.putImageData(h,0,0);const d=(t||e).clone();return d.source=new Zo(c),d.colorSpace=Sn,d.channel=(t||e).channel,t&&e&&t.channel!==e.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),d}processBuffer(t){const e=this.json,n=this.buffers;return e.buffers||(e.buffers=[{byteLength:0}]),n.push(t),0}processBufferView(t,e,n,s,r){const a=this.json;a.bufferViews||(a.bufferViews=[]);let o;switch(e){case Jt.BYTE:case Jt.UNSIGNED_BYTE:o=1;break;case Jt.SHORT:case Jt.UNSIGNED_SHORT:o=2;break;default:o=4}const c=mh(s*t.itemSize*o),l=new DataView(new ArrayBuffer(c));let h=0;for(let p=n;p<n+s;p++)for(let g=0;g<t.itemSize;g++){let x;t.itemSize>4?x=t.array[p*t.itemSize+g]:(g===0?x=t.getX(p):g===1?x=t.getY(p):g===2?x=t.getZ(p):g===3&&(x=t.getW(p)),t.normalized===!0&&(x=On.normalize(x,t.array))),e===Jt.FLOAT?l.setFloat32(h,x,!0):e===Jt.INT?l.setInt32(h,x,!0):e===Jt.UNSIGNED_INT?l.setUint32(h,x,!0):e===Jt.SHORT?l.setInt16(h,x,!0):e===Jt.UNSIGNED_SHORT?l.setUint16(h,x,!0):e===Jt.BYTE?l.setInt8(h,x):e===Jt.UNSIGNED_BYTE&&l.setUint8(h,x),h+=o}const u={buffer:this.processBuffer(l.buffer),byteOffset:this.byteOffset,byteLength:c};return r!==void 0&&(u.target=r),r===Jt.ARRAY_BUFFER&&(u.byteStride=t.itemSize*o),this.byteOffset+=c,a.bufferViews.push(u),{id:a.bufferViews.length-1,byteLength:0}}processBufferViewImage(t){const e=this,n=e.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(s){const r=new FileReader;r.readAsArrayBuffer(t),r.onloadend=function(){const a=bo(r.result),o={buffer:e.processBuffer(a),byteOffset:e.byteOffset,byteLength:a.byteLength};e.byteOffset+=a.byteLength,s(n.bufferViews.push(o)-1)}})}processAccessor(t,e,n,s){const r=this.json,a={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"};let o;if(t.array.constructor===Float32Array)o=Jt.FLOAT;else if(t.array.constructor===Int32Array)o=Jt.INT;else if(t.array.constructor===Uint32Array)o=Jt.UNSIGNED_INT;else if(t.array.constructor===Int16Array)o=Jt.SHORT;else if(t.array.constructor===Uint16Array)o=Jt.UNSIGNED_SHORT;else if(t.array.constructor===Int8Array)o=Jt.BYTE;else if(t.array.constructor===Uint8Array)o=Jt.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+t.array.constructor.name);if(n===void 0&&(n=0),(s===void 0||s===1/0)&&(s=t.count),s===0)return null;const c=c_(t,n,s);let l;e!==void 0&&(l=t===e.index?Jt.ELEMENT_ARRAY_BUFFER:Jt.ARRAY_BUFFER);const h=this.processBufferView(t,o,n,s,l),u={bufferView:h.id,byteOffset:h.byteOffset,componentType:o,count:s,max:c.max,min:c.min,type:a[t.itemSize]};return t.normalized===!0&&(u.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(u)-1}processImage(t,e,n,s="image/png"){if(t!==null){const r=this,a=r.cache,o=r.json,c=r.options,l=r.pending;a.images.has(t)||a.images.set(t,{});const h=a.images.get(t),u=s+":flipY/"+n.toString();if(h[u]!==void 0)return h[u];o.images||(o.images=[]);const d={mimeType:s},p=hl();p.width=Math.min(t.width,c.maxTextureSize),p.height=Math.min(t.height,c.maxTextureSize);const g=p.getContext("2d");if(n===!0&&(g.translate(0,p.height),g.scale(1,-1)),t.data!==void 0){e!==Je&&console.error("GLTFExporter: Only RGBAFormat is supported.",e),(t.width>c.maxTextureSize||t.height>c.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",t);const f=new Uint8ClampedArray(t.height*t.width*4);for(let m=0;m<f.length;m+=4)f[m+0]=t.data[m+0],f[m+1]=t.data[m+1],f[m+2]=t.data[m+2],f[m+3]=t.data[m+3];g.putImageData(new ImageData(f,t.width,t.height),0,0)}else if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)g.drawImage(t,0,0,p.width,p.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement or ImageBitmap.");c.binary===!0?l.push(ul(p,s).then(f=>r.processBufferViewImage(f)).then(f=>{d.bufferView=f})):p.toDataURL!==void 0?d.uri=p.toDataURL(s):l.push(ul(p,s).then(f=>new FileReader().readAsDataURL(f)).then(f=>{d.uri=f}));const x=o.images.push(d)-1;return h[u]=x,x}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(t){const e=this.json;e.samplers||(e.samplers=[]);const n={magFilter:Ke[t.magFilter],minFilter:Ke[t.minFilter],wrapS:Ke[t.wrapS],wrapT:Ke[t.wrapT]};return e.samplers.push(n)-1}processTexture(t){const n=this.options,s=this.cache,r=this.json;if(s.textures.has(t))return s.textures.get(t);r.textures||(r.textures=[]),t instanceof mo&&(t=wo(t,n.maxTextureSize));let a=t.userData.mimeType;a==="image/webp"&&(a="image/png");const o={sampler:this.processSampler(t),source:this.processImage(t.image,t.format,t.flipY,a)};t.name&&(o.name=t.name),this._invokeAll(function(l){l.writeTexture&&l.writeTexture(t,o)});const c=r.textures.push(o)-1;return s.textures.set(t,c),c}processMaterial(t){const e=this.cache,n=this.json;if(e.materials.has(t))return e.materials.get(t);if(t.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;n.materials||(n.materials=[]);const s={pbrMetallicRoughness:{}};t.isMeshStandardMaterial!==!0&&t.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");const r=t.color.toArray().concat([t.opacity]);if(cs(r,[1,1,1,1])||(s.pbrMetallicRoughness.baseColorFactor=r),t.isMeshStandardMaterial?(s.pbrMetallicRoughness.metallicFactor=t.metalness,s.pbrMetallicRoughness.roughnessFactor=t.roughness):(s.pbrMetallicRoughness.metallicFactor=.5,s.pbrMetallicRoughness.roughnessFactor=.5),t.metalnessMap||t.roughnessMap){const o=this.buildMetalRoughTexture(t.metalnessMap,t.roughnessMap),c={index:this.processTexture(o),channel:o.channel};this.applyTextureTransform(c,o),s.pbrMetallicRoughness.metallicRoughnessTexture=c}if(t.map){const o={index:this.processTexture(t.map),texCoord:t.map.channel};this.applyTextureTransform(o,t.map),s.pbrMetallicRoughness.baseColorTexture=o}if(t.emissive){const o=t.emissive;if(Math.max(o.r,o.g,o.b)>0&&(s.emissiveFactor=t.emissive.toArray()),t.emissiveMap){const l={index:this.processTexture(t.emissiveMap),texCoord:t.emissiveMap.channel};this.applyTextureTransform(l,t.emissiveMap),s.emissiveTexture=l}}if(t.normalMap){const o={index:this.processTexture(t.normalMap),texCoord:t.normalMap.channel};t.normalScale&&t.normalScale.x!==1&&(o.scale=t.normalScale.x),this.applyTextureTransform(o,t.normalMap),s.normalTexture=o}if(t.aoMap){const o={index:this.processTexture(t.aoMap),texCoord:t.aoMap.channel};t.aoMapIntensity!==1&&(o.strength=t.aoMapIntensity),this.applyTextureTransform(o,t.aoMap),s.occlusionTexture=o}t.transparent?s.alphaMode="BLEND":t.alphaTest>0&&(s.alphaMode="MASK",s.alphaCutoff=t.alphaTest),t.side===Pe&&(s.doubleSided=!0),t.name!==""&&(s.name=t.name),this.serializeUserData(t,s),this._invokeAll(function(o){o.writeMaterial&&o.writeMaterial(t,s)});const a=n.materials.push(s)-1;return e.materials.set(t,a),a}processMesh(t){const e=this.cache,n=this.json,s=[t.geometry.uuid];if(Array.isArray(t.material))for(let v=0,T=t.material.length;v<T;v++)s.push(t.material[v].uuid);else s.push(t.material.uuid);const r=s.join(":");if(e.meshes.has(r))return e.meshes.get(r);const a=t.geometry;let o;t.isLineSegments?o=Jt.LINES:t.isLineLoop?o=Jt.LINE_LOOP:t.isLine?o=Jt.LINE_STRIP:t.isPoints?o=Jt.POINTS:o=t.material.wireframe?Jt.LINES:Jt.TRIANGLES;const c={},l={},h=[],u=[],d={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},p=a.getAttribute("normal");p!==void 0&&!this.isNormalizedNormalAttribute(p)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),a.setAttribute("normal",this.createNormalizedNormalAttribute(p)));let g=null;for(let v in a.attributes){if(v.slice(0,5)==="morph")continue;const T=a.attributes[v];if(v=d[v]||v.toUpperCase(),/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(v)||(v="_"+v),e.attributes.has(this.getUID(T))){l[v]=e.attributes.get(this.getUID(T));continue}g=null;const b=T.array;v==="JOINTS_0"&&!(b instanceof Uint16Array)&&!(b instanceof Uint8Array)&&(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),g=new Re(new Uint16Array(b),T.itemSize,T.normalized));const L=this.processAccessor(g||T,a);L!==null&&(v.startsWith("_")||this.detectMeshQuantization(v,T),l[v]=L,e.attributes.set(this.getUID(T),L))}if(p!==void 0&&a.setAttribute("normal",p),Object.keys(l).length===0)return null;if(t.morphTargetInfluences!==void 0&&t.morphTargetInfluences.length>0){const v=[],T=[],E={};if(t.morphTargetDictionary!==void 0)for(const b in t.morphTargetDictionary)E[t.morphTargetDictionary[b]]=b;for(let b=0;b<t.morphTargetInfluences.length;++b){const L={};let B=!1;for(const M in a.morphAttributes){if(M!=="position"&&M!=="normal"){B||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),B=!0);continue}const A=a.morphAttributes[M][b],G=M.toUpperCase(),K=a.attributes[M];if(e.attributes.has(this.getUID(A,!0))){L[G]=e.attributes.get(this.getUID(A,!0));continue}const I=A.clone();if(!a.morphTargetsRelative)for(let F=0,k=A.count;F<k;F++)for(let Y=0;Y<A.itemSize;Y++)Y===0&&I.setX(F,A.getX(F)-K.getX(F)),Y===1&&I.setY(F,A.getY(F)-K.getY(F)),Y===2&&I.setZ(F,A.getZ(F)-K.getZ(F)),Y===3&&I.setW(F,A.getW(F)-K.getW(F));L[G]=this.processAccessor(I,a),e.attributes.set(this.getUID(K,!0),L[G])}u.push(L),v.push(t.morphTargetInfluences[b]),t.morphTargetDictionary!==void 0&&T.push(E[b])}c.weights=v,T.length>0&&(c.extras={},c.extras.targetNames=T)}const x=Array.isArray(t.material);if(x&&a.groups.length===0)return null;let f=!1;if(x&&a.index===null){const v=[];for(let T=0,E=a.attributes.position.count;T<E;T++)v[T]=T;a.setIndex(v),f=!0}const m=x?t.material:[t.material],S=x?a.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let v=0,T=S.length;v<T;v++){const E={mode:o,attributes:l};if(this.serializeUserData(a,E),u.length>0&&(E.targets=u),a.index!==null){let L=this.getUID(a.index);(S[v].start!==void 0||S[v].count!==void 0)&&(L+=":"+S[v].start+":"+S[v].count),e.attributes.has(L)?E.indices=e.attributes.get(L):(E.indices=this.processAccessor(a.index,a,S[v].start,S[v].count),e.attributes.set(L,E.indices)),E.indices===null&&delete E.indices}const b=this.processMaterial(m[S[v].materialIndex]);b!==null&&(E.material=b),h.push(E)}f===!0&&a.setIndex(null),c.primitives=h,n.meshes||(n.meshes=[]),this._invokeAll(function(v){v.writeMesh&&v.writeMesh(t,c)});const _=n.meshes.push(c)-1;return e.meshes.set(r,_),_}detectMeshQuantization(t,e){if(this.extensionsUsed[Eo])return;let n;switch(e.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}e.normalized&&(n+=" normalized");const s=t.split("_",1)[0];ol[s]&&ol[s].includes(n)&&(this.extensionsUsed[Eo]=!0,this.extensionsRequired[Eo]=!0)}processCamera(t){const e=this.json;e.cameras||(e.cameras=[]);const n=t.isOrthographicCamera,s={type:n?"orthographic":"perspective"};return n?s.orthographic={xmag:t.right*2,ymag:t.top*2,zfar:t.far<=0?.001:t.far,znear:t.near<0?0:t.near}:s.perspective={aspectRatio:t.aspect,yfov:On.degToRad(t.fov),zfar:t.far<=0?.001:t.far,znear:t.near<0?0:t.near},t.name!==""&&(s.name=t.type),e.cameras.push(s)-1}processAnimation(t,e){const n=this.json,s=this.nodeMap;n.animations||(n.animations=[]),t=da.Utils.mergeMorphTargetTracks(t.clone(),e);const r=t.tracks,a=[],o=[];for(let c=0;c<r.length;++c){const l=r[c],h=te.parseTrackName(l.name);let u=te.findNode(e,h.nodeName);const d=al[h.propertyName];if(h.objectName==="bones"&&(u.isSkinnedMesh===!0?u=u.skeleton.getBoneByName(h.objectIndex):u=void 0),!u||!d)return console.warn('THREE.GLTFExporter: Could not export animation track "%s".',l.name),null;const p=1;let g=l.values.length/l.times.length;d===al.morphTargetInfluences&&(g/=u.morphTargetInfluences.length);let x;l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(x="CUBICSPLINE",g/=3):l.getInterpolation()===Mu?x="STEP":x="LINEAR",o.push({input:this.processAccessor(new Re(l.times,p)),output:this.processAccessor(new Re(l.values,g)),interpolation:x}),a.push({sampler:o.length-1,target:{node:s.get(u),path:d}})}return n.animations.push({name:t.name||"clip_"+n.animations.length,samplers:o,channels:a}),n.animations.length-1}processSkin(t){const e=this.json,n=this.nodeMap,s=e.nodes[n.get(t)],r=t.skeleton;if(r===void 0)return null;const a=t.skeleton.bones[0];if(a===void 0)return null;const o=[],c=new Float32Array(r.bones.length*16),l=new ne;for(let u=0;u<r.bones.length;++u)o.push(n.get(r.bones[u])),l.copy(r.boneInverses[u]),l.multiply(t.bindMatrix).toArray(c,u*16);return e.skins===void 0&&(e.skins=[]),e.skins.push({inverseBindMatrices:this.processAccessor(new Re(c,16)),joints:o,skeleton:n.get(a)}),s.skin=e.skins.length-1}processNode(t){const e=this.json,n=this.options,s=this.nodeMap;e.nodes||(e.nodes=[]);const r={};if(n.trs){const o=t.quaternion.toArray(),c=t.position.toArray(),l=t.scale.toArray();cs(o,[0,0,0,1])||(r.rotation=o),cs(c,[0,0,0])||(r.translation=c),cs(l,[1,1,1])||(r.scale=l)}else t.matrixAutoUpdate&&t.updateMatrix(),a_(t.matrix)===!1&&(r.matrix=t.matrix.elements);if(t.name!==""&&(r.name=String(t.name)),this.serializeUserData(t,r),t.isMesh||t.isLine||t.isPoints){const o=this.processMesh(t);o!==null&&(r.mesh=o)}else t.isCamera&&(r.camera=this.processCamera(t));if(t.isSkinnedMesh&&this.skins.push(t),t.children.length>0){const o=[];for(let c=0,l=t.children.length;c<l;c++){const h=t.children[c];if(h.visible||n.onlyVisible===!1){const u=this.processNode(h);u!==null&&o.push(u)}}o.length>0&&(r.children=o)}this._invokeAll(function(o){o.writeNode&&o.writeNode(t,r)});const a=e.nodes.push(r)-1;return s.set(t,a),a}processScene(t){const e=this.json,n=this.options;e.scenes||(e.scenes=[],e.scene=0);const s={};t.name!==""&&(s.name=t.name),e.scenes.push(s);const r=[];for(let a=0,o=t.children.length;a<o;a++){const c=t.children[a];if(c.visible||n.onlyVisible===!1){const l=this.processNode(c);l!==null&&r.push(l)}}r.length>0&&(s.nodes=r),this.serializeUserData(t,s)}processObjects(t){const e=new _r;e.name="AuxScene";for(let n=0;n<t.length;n++)e.children.push(t[n]);this.processScene(e)}processInput(t){const e=this.options;t=t instanceof Array?t:[t],this._invokeAll(function(s){s.beforeParse&&s.beforeParse(t)});const n=[];for(let s=0;s<t.length;s++)t[s]instanceof _r?this.processScene(t[s]):n.push(t[s]);n.length>0&&this.processObjects(n);for(let s=0;s<this.skins.length;++s)this.processSkin(this.skins[s]);for(let s=0;s<e.animations.length;++s)this.processAnimation(e.animations[s],t[0]);this._invokeAll(function(s){s.afterParse&&s.afterParse(t)})}_invokeAll(t){for(let e=0,n=this.plugins.length;e<n;e++)t(this.plugins[e])}}class h_{constructor(t){this.writer=t,this.name="KHR_lights_punctual"}writeNode(t,e){if(!t.isLight)return;if(!t.isDirectionalLight&&!t.isPointLight&&!t.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",t);return}const n=this.writer,s=n.json,r=n.extensionsUsed,a={};t.name&&(a.name=t.name),a.color=t.color.toArray(),a.intensity=t.intensity,t.isDirectionalLight?a.type="directional":t.isPointLight?(a.type="point",t.distance>0&&(a.range=t.distance)):t.isSpotLight&&(a.type="spot",t.distance>0&&(a.range=t.distance),a.spot={},a.spot.innerConeAngle=(1-t.penumbra)*t.angle,a.spot.outerConeAngle=t.angle),t.decay!==void 0&&t.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),t.target&&(t.target.parent!==t||t.target.position.x!==0||t.target.position.y!==0||t.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(s.extensions=s.extensions||{},s.extensions[this.name]={lights:[]},r[this.name]=!0);const o=s.extensions[this.name].lights;o.push(a),e.extensions=e.extensions||{},e.extensions[this.name]={light:o.length-1}}}class u_{constructor(t){this.writer=t,this.name="KHR_materials_unlit"}writeMaterial(t,e){if(!t.isMeshBasicMaterial)return;const s=this.writer.extensionsUsed;e.extensions=e.extensions||{},e.extensions[this.name]={},s[this.name]=!0,e.pbrMetallicRoughness.metallicFactor=0,e.pbrMetallicRoughness.roughnessFactor=.9}}class d_{constructor(t){this.writer=t,this.name="KHR_materials_clearcoat"}writeMaterial(t,e){if(!t.isMeshPhysicalMaterial||t.clearcoat===0)return;const n=this.writer,s=n.extensionsUsed,r={};if(r.clearcoatFactor=t.clearcoat,t.clearcoatMap){const a={index:n.processTexture(t.clearcoatMap),texCoord:t.clearcoatMap.channel};n.applyTextureTransform(a,t.clearcoatMap),r.clearcoatTexture=a}if(r.clearcoatRoughnessFactor=t.clearcoatRoughness,t.clearcoatRoughnessMap){const a={index:n.processTexture(t.clearcoatRoughnessMap),texCoord:t.clearcoatRoughnessMap.channel};n.applyTextureTransform(a,t.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=a}if(t.clearcoatNormalMap){const a={index:n.processTexture(t.clearcoatNormalMap),texCoord:t.clearcoatNormalMap.channel};n.applyTextureTransform(a,t.clearcoatNormalMap),r.clearcoatNormalTexture=a}e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}}class f_{constructor(t){this.writer=t,this.name="KHR_materials_iridescence"}writeMaterial(t,e){if(!t.isMeshPhysicalMaterial||t.iridescence===0)return;const n=this.writer,s=n.extensionsUsed,r={};if(r.iridescenceFactor=t.iridescence,t.iridescenceMap){const a={index:n.processTexture(t.iridescenceMap),texCoord:t.iridescenceMap.channel};n.applyTextureTransform(a,t.iridescenceMap),r.iridescenceTexture=a}if(r.iridescenceIor=t.iridescenceIOR,r.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],r.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1],t.iridescenceThicknessMap){const a={index:n.processTexture(t.iridescenceThicknessMap),texCoord:t.iridescenceThicknessMap.channel};n.applyTextureTransform(a,t.iridescenceThicknessMap),r.iridescenceThicknessTexture=a}e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}}class p_{constructor(t){this.writer=t,this.name="KHR_materials_transmission"}writeMaterial(t,e){if(!t.isMeshPhysicalMaterial||t.transmission===0)return;const n=this.writer,s=n.extensionsUsed,r={};if(r.transmissionFactor=t.transmission,t.transmissionMap){const a={index:n.processTexture(t.transmissionMap),texCoord:t.transmissionMap.channel};n.applyTextureTransform(a,t.transmissionMap),r.transmissionTexture=a}e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}}class m_{constructor(t){this.writer=t,this.name="KHR_materials_volume"}writeMaterial(t,e){if(!t.isMeshPhysicalMaterial||t.transmission===0)return;const n=this.writer,s=n.extensionsUsed,r={};if(r.thicknessFactor=t.thickness,t.thicknessMap){const a={index:n.processTexture(t.thicknessMap),texCoord:t.thicknessMap.channel};n.applyTextureTransform(a,t.thicknessMap),r.thicknessTexture=a}r.attenuationDistance=t.attenuationDistance,r.attenuationColor=t.attenuationColor.toArray(),e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}}class g_{constructor(t){this.writer=t,this.name="KHR_materials_ior"}writeMaterial(t,e){if(!t.isMeshPhysicalMaterial||t.ior===1.5)return;const s=this.writer.extensionsUsed,r={};r.ior=t.ior,e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}}class __{constructor(t){this.writer=t,this.name="KHR_materials_specular"}writeMaterial(t,e){if(!t.isMeshPhysicalMaterial||t.specularIntensity===1&&t.specularColor.equals(e_)&&!t.specularIntensityMap&&!t.specularColorMap)return;const n=this.writer,s=n.extensionsUsed,r={};if(t.specularIntensityMap){const a={index:n.processTexture(t.specularIntensityMap),texCoord:t.specularIntensityMap.channel};n.applyTextureTransform(a,t.specularIntensityMap),r.specularTexture=a}if(t.specularColorMap){const a={index:n.processTexture(t.specularColorMap),texCoord:t.specularColorMap.channel};n.applyTextureTransform(a,t.specularColorMap),r.specularColorTexture=a}r.specularFactor=t.specularIntensity,r.specularColorFactor=t.specularColor.toArray(),e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}}class x_{constructor(t){this.writer=t,this.name="KHR_materials_sheen"}writeMaterial(t,e){if(!t.isMeshPhysicalMaterial||t.sheen==0)return;const n=this.writer,s=n.extensionsUsed,r={};if(t.sheenRoughnessMap){const a={index:n.processTexture(t.sheenRoughnessMap),texCoord:t.sheenRoughnessMap.channel};n.applyTextureTransform(a,t.sheenRoughnessMap),r.sheenRoughnessTexture=a}if(t.sheenColorMap){const a={index:n.processTexture(t.sheenColorMap),texCoord:t.sheenColorMap.channel};n.applyTextureTransform(a,t.sheenColorMap),r.sheenColorTexture=a}r.sheenRoughnessFactor=t.sheenRoughness,r.sheenColorFactor=t.sheenColor.toArray(),e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}}class v_{constructor(t){this.writer=t,this.name="KHR_materials_anisotropy"}writeMaterial(t,e){if(!t.isMeshPhysicalMaterial||t.anisotropy==0)return;const n=this.writer,s=n.extensionsUsed,r={};if(t.anisotropyMap){const a={index:n.processTexture(t.anisotropyMap)};n.applyTextureTransform(a,t.anisotropyMap),r.anisotropyTexture=a}r.anisotropyStrength=t.anisotropy,r.anisotropyRotation=t.anisotropyRotation,e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}}class y_{constructor(t){this.writer=t,this.name="KHR_materials_emissive_strength"}writeMaterial(t,e){if(!t.isMeshStandardMaterial||t.emissiveIntensity===1)return;const s=this.writer.extensionsUsed,r={};r.emissiveStrength=t.emissiveIntensity,e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}}class M_{constructor(t){this.writer=t,this.name="EXT_materials_bump"}writeMaterial(t,e){if(!t.isMeshStandardMaterial||t.bumpScale===1&&!t.bumpMap)return;const n=this.writer,s=n.extensionsUsed,r={};if(t.bumpMap){const a={index:n.processTexture(t.bumpMap),texCoord:t.bumpMap.channel};n.applyTextureTransform(a,t.bumpMap),r.bumpTexture=a}r.bumpFactor=t.bumpScale,e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}}class S_{constructor(t){this.writer=t,this.name="EXT_mesh_gpu_instancing"}writeNode(t,e){if(!t.isInstancedMesh)return;const n=this.writer,s=t,r=new Float32Array(s.count*3),a=new Float32Array(s.count*4),o=new Float32Array(s.count*3),c=new ne,l=new D,h=new Gn,u=new D;for(let p=0;p<s.count;p++)s.getMatrixAt(p,c),c.decompose(l,h,u),l.toArray(r,p*3),h.toArray(a,p*4),u.toArray(o,p*3);const d={TRANSLATION:n.processAccessor(new Re(r,3)),ROTATION:n.processAccessor(new Re(a,4)),SCALE:n.processAccessor(new Re(o,3))};s.instanceColor&&(d._COLOR_0=n.processAccessor(s.instanceColor)),e.extensions=e.extensions||{},e.extensions[this.name]={attributes:d},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}}da.Utils={insertKeyframe:function(i,t){const n=i.getValueSize(),s=new i.TimeBufferType(i.times.length+1),r=new i.ValueBufferType(i.values.length+n),a=i.createInterpolant(new i.ValueBufferType(n));let o;if(i.times.length===0){s[0]=t;for(let c=0;c<n;c++)r[c]=0;o=0}else if(t<i.times[0]){if(Math.abs(i.times[0]-t)<.001)return 0;s[0]=t,s.set(i.times,1),r.set(a.evaluate(t),0),r.set(i.values,n),o=0}else if(t>i.times[i.times.length-1]){if(Math.abs(i.times[i.times.length-1]-t)<.001)return i.times.length-1;s[s.length-1]=t,s.set(i.times,0),r.set(i.values,0),r.set(a.evaluate(t),i.values.length),o=s.length-1}else for(let c=0;c<i.times.length;c++){if(Math.abs(i.times[c]-t)<.001)return c;if(i.times[c]<t&&i.times[c+1]>t){s.set(i.times.slice(0,c+1),0),s[c+1]=t,s.set(i.times.slice(c+1),c+2),r.set(i.values.slice(0,(c+1)*n),0),r.set(a.evaluate(t),(c+1)*n),r.set(i.values.slice((c+1)*n),(c+2)*n),o=c+1;break}}return i.times=s,i.values=r,o},mergeMorphTargetTracks:function(i,t){const e=[],n={},s=i.tracks;for(let r=0;r<s.length;++r){let a=s[r];const o=te.parseTrackName(a.name),c=te.findNode(t,o.nodeName);if(o.propertyName!=="morphTargetInfluences"||o.propertyIndex===void 0){e.push(a);continue}if(a.createInterpolant!==a.InterpolantFactoryMethodDiscrete&&a.createInterpolant!==a.InterpolantFactoryMethodLinear){if(a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),a=a.clone(),a.setInterpolation(Su)}const l=c.morphTargetInfluences.length,h=c.morphTargetDictionary[o.propertyIndex];if(h===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+o.propertyIndex);let u;if(n[c.uuid]===void 0){u=a.clone();const p=new u.ValueBufferType(l*u.times.length);for(let g=0;g<u.times.length;g++)p[g*l+h]=u.values[g];u.name=(o.nodeName||"")+".morphTargetInfluences",u.values=p,n[c.uuid]=u,e.push(u);continue}const d=a.createInterpolant(new a.ValueBufferType(1));u=n[c.uuid];for(let p=0;p<u.times.length;p++)u.values[p*l+h]=d.evaluate(u.times[p]);for(let p=0;p<a.times.length;p++){const g=this.insertKeyframe(u,a.times[p]);u.values[g*l+h]=a.values[p]}}return i.tracks=e,i}};const vs=.0254,y=i=>i*vs,R={widthIn:286,depthIn:185.25,ceilingIn:121,extWallIn:6,xShowerWest:58,xShowerWallOut:62,xBathWest:73.25,xGuestEast:76.75,xClosetWestIn:129.5,xClosetWestOut:134,xKitchenEnd:116.1,xWest:286,zBathSouthOut:95.25,zBathSouthIn:99.75,zCurbSouth:142.75,zCurbNorth:146.25,zNorth:185.25,eastWindow:{zStart:18.75,zEnd:79.25,sillIn:52,headIn:86},westWindows:{zStart:16.875,zEnd:168.375,sillIn:30,headIn:88},entryDoor:{xStart:213.75,xEnd:245.75,heightIn:80},bathPocketDoor:{xStart:35,xEnd:63,heightIn:80},guestBifoldDoor:{xStart:85,xEnd:121,heightIn:80},ownerPocketDoor:{zStart:153,zEnd:179,heightIn:80},stackChase:{xMin:62,xMax:72,zMin:146.25,zMax:154.25},panel:{xStart:116.1,xEnd:130.5,yBottom:42,yTop:68},necClearance:{xMin:116.1,xMax:146.1,zMin:0,zMax:36,yMax:78}},Ho=[{id:"main",name:"Main Room",subtitle:"Living & Sleeping",boundsIn:{xMin:134,xMax:286,zMin:0,zMax:185.25},spawnIn:{x:228,z:154,yaw:.52}},{id:"kitchen",name:"Kitchen",subtitle:"L-Shaped • Quartz Counters",boundsIn:{xMin:0,xMax:134,zMin:0,zMax:95.25},spawnIn:{x:84,z:76,yaw:.72}},{id:"bath",name:"Bathroom",subtitle:`6'-1 1/4" Clear • Walk-In Shower`,boundsIn:{xMin:0,xMax:73.25,zMin:99.75,zMax:185.25},spawnIn:{x:42,z:108,yaw:3.08}},{id:"guest_closet",name:"Guest Closet",subtitle:`4'-4 3/4" × 3'-7" Storage`,boundsIn:{xMin:76.75,xMax:129.5,zMin:99.75,zMax:142.75},spawnIn:{x:103,z:108,yaw:Math.PI}},{id:"owners_closet",name:"Owner's Closet",subtitle:"Keyed Pocket Door • Stack Chase",boundsIn:{xMin:62,xMax:129.5,zMin:146.25,zMax:185.25},spawnIn:{x:114,z:166,yaw:1.57}},{id:"entry_outside",name:"Entry Walkway",subtitle:"Outside North Entry Door",boundsIn:{xMin:180,xMax:286,zMin:192,zMax:240},spawnIn:{x:230,z:224,yaw:0}}],w_=[{id:"MR-1",circuit:"main",x:166,z:42},{id:"MR-2",circuit:"main",x:242,z:42},{id:"MR-3",circuit:"main",x:166,z:93},{id:"MR-4",circuit:"main",x:242,z:93},{id:"MR-5",circuit:"main",x:166,z:144},{id:"MR-6",circuit:"main",x:242,z:144},{id:"KT-1",circuit:"kitchen",x:34,z:54},{id:"KT-2",circuit:"kitchen",x:64,z:34},{id:"KT-3",circuit:"kitchen",x:102,z:56},{id:"BA-1",circuit:"bath",x:38,z:121},{id:"BA-2",circuit:"bath",x:29,z:166,wet:!0},{id:"GC-1",circuit:"guest_closet",x:103,z:121},{id:"OC-1",circuit:"owners_closet",x:98,z:166}],E_=[{tag:1,title:"Entire Unit — Interior Repairs",posIn:{x:210,y:74,z:68},summary:`Flood damage interior repairs: 1,500 SF new drywall, sound batt & ceiling insulation (N3), 195 LF wood trim, 135 LF baseboard, prime & paint. Existing black ceiling plane ~10'-1" AFF.`},{tag:2,title:"Electrical & Panel (NEC 110.26)",posIn:{x:124,y:60,z:16},summary:`Existing recessed panel remains. 30" × 36" × 6'-6" clear working space maintained (N6). 13 proposed IC-rated LED cans (BA-2 wet-rated), GFCI/AFCI/TR devices, branch rewire.`},{tag:3,title:"Plumbing Supply & Drains",posIn:{x:20,y:44,z:50},summary:"Water supply piping replaced/rerouted as needed (N12). Kitchen sink waste, toilet flange & cast-iron stack remain; shower drain & lavatory waste relocated (N13)."},{tag:4,title:"Kitchen Remodel",posIn:{x:60,y:52,z:22},summary:`New cabinets, hardware & quartz countertops. Sink stays in existing location under East double window (52" sill). Kitchen run pulled back ~2" at panel edge (9'-8 3/32").`},{tag:5,title:"Expanded Bathroom",posIn:{x:54,y:56,z:121},summary:`Guest-closet east wall moved 1'-3 1/4" west (jogged at shower curb) for 6'-1 1/4" clear bath width. Rumson toilet on existing flange + 21"-deep vanity with 22" drawn clear (21" min.).`},{tag:6,title:`Walk-In Shower (4'-10" × 3'-3")`,posIn:{x:34,y:54,z:164},summary:'New waterproofed shower pan (N9), wall tile on 3 walls to 8 ft. Relocated drain 10" from west wall; pressure-balance/thermostatic valve & head moved to west wall (N8).'},{tag:7,title:"Porcelain Plank Tile Flooring",posIn:{x:235,y:12,z:120},summary:"New porcelain plank tile installed over existing floor finish throughout unit (except shower pan). Slab saw-cut & patched at relocated bath drains."},{tag:8,title:'32" Impact Entry Door',posIn:{x:230,y:56,z:180},summary:'New 32" in-swing impact-rated 6-panel steel prehung door, no glass (FL22513.6 DP +70/-70). Damaged door header & framing repaired.'},{tag:9,title:"Interior Closet & Bath Doors",posIn:{x:112,y:56,z:98},summary:"1 new interior door / bifold (Guest Closet), 2 door & casing installs, 2 hardware sets at existing closet openings + privacy/keyed pocket doors."},{tag:10,title:"Rough Carpentry & Post P1",posIn:{x:132,y:66,z:102},summary:`Damaged studs, plates & headers replaced in kind (incl. near panel). Existing wood post P1 (6'-11 21/32" from N, 10'-9 3/8" from E) shored before replacing under N-S beam (N11).`},{tag:11,title:"HVAC Mini-Split & Condenser Pad",posIn:{x:95,y:38,z:202},summary:"Existing ducted attic air handler reused if serviceable (N2) or replaced with a mini-split system. Old wall unit removed; outdoor mini-split condenser on ground-level pad along north wall."},{tag:12,title:"Bathroom Exhaust Fan (N1)",posIn:{x:38,y:108,z:122},summary:"New ceiling exhaust fan (50 cfm intermittent / 25 cfm continuous) ducted outdoors ≥3 ft from building openings."}];function dn(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function Wn(i,t=1,e=1,n=!0){const s=new Ar(i);return s.wrapS=Yi,s.wrapT=Yi,s.repeat.set(t,e),n&&(s.colorSpace=Ge),s.anisotropy=8,s}function b_(){const e=dn(1024,1024),n=e.getContext("2d"),s=dn(1024,1024),r=s.getContext("2d");n.fillStyle="#cfc7bc",n.fillRect(0,0,1024,1024),r.fillStyle="#505050",r.fillRect(0,0,1024,1024);const a=8,o=1024/a,c=3;let l=42;const h=()=>(l=(l*1664525+1013904223)%4294967296,l/4294967296);for(let d=0;d<a;d++){const p=d*o,g=d*317%1024,x=[{x:0,width:g},{x:g,width:1024-g}];for(const f of x){if(f.width<=4)continue;const m=216+(h()-.5)*18,S=Math.min(242,m+8),_=Math.min(234,m-2),v=Math.min(220,m-16);n.fillStyle=`rgb(${S|0}, ${_|0}, ${v|0})`,n.fillRect(f.x+c*.5,p+c*.5,f.width-c,o-c),r.fillStyle="#dcdcdc",r.fillRect(f.x+c*.5,p+c*.5,f.width-c,o-c);for(let T=0;T<26;T++){const E=p+c+h()*(o-c*2),b=.04+h()*.09,L=h()>.35;n.strokeStyle=L?`rgba(135, 112, 86, ${b})`:`rgba(255, 250, 242, ${b*1.2})`,n.lineWidth=1+h()*2.5,n.beginPath(),n.moveTo(f.x+c,E);const B=E+(h()-.5)*8;n.quadraticCurveTo(f.x+f.width*.5,B,f.x+f.width-c,E+(h()-.5)*4),n.stroke(),r.strokeStyle=L?`rgba(180,180,180,${b})`:`rgba(240,240,240,${b})`,r.lineWidth=1,r.beginPath(),r.moveTo(f.x+c,E),r.lineTo(f.x+f.width-c,E),r.stroke()}}}const u=Wn(e,3.6,2.4,!0);return u.name="plank",{map:u,bumpMap:Wn(s,3.6,2.4,!1)}}function T_(){const i=dn(512,512),t=i.getContext("2d");t.fillStyle="#f6f6f3",t.fillRect(0,0,512,512);let e=108;const n=()=>(e=(e*1664525+1013904223)%4294967296,e/4294967296);for(let r=0;r<45;r++){const a=n()*512,o=n()*512,c=20+n()*60,l=t.createRadialGradient(a,o,2,a,o,c);l.addColorStop(0,"rgba(210, 214, 218, 0.14)"),l.addColorStop(1,"rgba(246, 246, 243, 0)"),t.fillStyle=l,t.fillRect(a-c,o-c,c*2,c*2)}for(let r=0;r<14;r++){t.strokeStyle=`rgba(175, 180, 188, ${.18+n()*.18})`,t.lineWidth=.8+n()*1.6,t.beginPath();let a=n()*512,o=n()*512;t.moveTo(a,o);for(let c=0;c<6;c++)a+=(n()-.35)*90,o+=(n()-.35)*60,t.lineTo(a,o);t.stroke()}const s=Wn(i,2,2,!0);return s.name="quartz",s}function A_(){const i=dn(512,512),t=i.getContext("2d");t.fillStyle="#dde2e5",t.fillRect(0,0,512,512);const e=8,n=4,s=512/n,r=512/e,a=3;for(let c=0;c<e;c++){const l=c%2*(s*.5);for(let h=-1;h<=n;h++){const u=h*s+l,d=c*r,p=247+(c*7+h*13)%6;t.fillStyle=`rgb(${p}, ${p+1}, ${Math.min(255,p+2)})`,t.fillRect(u+a*.5,d+a*.5,s-a,r-a)}}const o=Wn(i,2.2,3.2,!0);return o.name="shower_wall",o}function C_(){const i=dn(512,512),t=i.getContext("2d");t.fillStyle="#c8cfd4",t.fillRect(0,0,512,512);const e=16,n=512/e;for(let r=0;r<e;r++)for(let a=0;a<e;a++){const o=228+(r*11+a*17)%18;t.fillStyle=`rgb(${o}, ${o+2}, ${Math.min(255,o+4)})`,t.fillRect(a*n+2,r*n+2,n-4,n-4)}const s=Wn(i,2.5,1.8,!0);return s.name="shower_floor",s}function R_(){const i=dn(512,512),t=i.getContext("2d");t.fillStyle="#e5dccb",t.fillRect(0,0,512,512);for(let n=0;n<512;n+=4)t.fillStyle=n%8===0?"rgba(182, 165, 140, 0.35)":"rgba(255, 250, 240, 0.25)",t.fillRect(0,n,512,2);for(let n=0;n<512;n+=6)t.fillStyle="rgba(160, 145, 122, 0.16)",t.fillRect(n,0,2,512);t.strokeStyle="#6c95a3",t.lineWidth=18,t.strokeRect(24,24,464,464),t.strokeStyle="#d4c8b3",t.lineWidth=6,t.strokeRect(42,42,428,428);const e=Wn(i,1,1,!0);return e.name="rug",e}function P_(){const i=dn(256,256),t=i.getContext("2d");t.fillStyle="#f4f4f1",t.fillRect(0,0,256,256);const e=t.getImageData(0,0,256,256);let n=7;for(let r=0;r<e.data.length;r+=4){n=(n*1664525+1013904223)%4294967296;const a=(n/4294967296-.5)*6;e.data[r]=Math.min(255,Math.max(0,245+a)),e.data[r+1]=Math.min(255,Math.max(0,245+a)),e.data[r+2]=Math.min(255,Math.max(0,242+a))}t.putImageData(e,0,0);const s=Wn(i,4,3,!0);return s.name="drywall",s}function dl(i=0){const t=dn(512,340),e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,190);i===0?(n.addColorStop(0,"#8cc4de"),n.addColorStop(1,"#e6f2f6")):(n.addColorStop(0,"#f3b78b"),n.addColorStop(.6,"#f9dfc2"),n.addColorStop(1,"#a9d3e2")),e.fillStyle=n,e.fillRect(0,0,512,195);const s=e.createLinearGradient(0,195,0,275);s.addColorStop(0,"#2c7e96"),s.addColorStop(.5,"#4daab5"),s.addColorStop(1,"#9fd4d4"),e.fillStyle=s,e.fillRect(0,195,512,82),e.fillStyle="rgba(255,255,255,0.85)",e.beginPath(),e.moveTo(0,274);for(let o=0;o<=512;o+=32)e.lineTo(o,271+Math.sin(o*.04+i)*4);e.lineTo(512,282),e.lineTo(0,282),e.closePath(),e.fill();const r=e.createLinearGradient(0,278,0,340);r.addColorStop(0,"#ede3cf"),r.addColorStop(1,"#dfd1b6"),e.fillStyle=r,e.fillRect(0,278,512,62);const a=Wn(t,1,1,!0);return a.name=i===0?"art0":"art1",a}function To(i,{bg:t="rgba(15, 23, 42, 0.88)",border:e="#38bdf8",color:n="#f8fafc",fontSize:s=36,paddingX:r=22,paddingY:a=12,scaleFactor:o=.0028}={}){const c=dn(512,128),l=c.getContext("2d");l.font=`600 ${s}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;const h=l.measureText(i),u=Math.min(1024,Math.ceil(h.width+r*2)),d=Math.ceil(s+a*2);c.width=u,c.height=d,l.font=`600 ${s}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`,l.fillStyle=t;const p=14;l.beginPath(),l.moveTo(p,0),l.lineTo(u-p,0),l.quadraticCurveTo(u,0,u,p),l.lineTo(u,d-p),l.quadraticCurveTo(u,d,u-p,d),l.lineTo(p,d),l.quadraticCurveTo(0,d,0,d-p),l.lineTo(0,p),l.quadraticCurveTo(0,0,p,0),l.closePath(),l.fill(),l.strokeStyle=e,l.lineWidth=4,l.stroke(),l.fillStyle=n,l.textAlign="center",l.textBaseline="middle",l.fillText(i,u/2,d/2+1);const g=new Ar(c);g.colorSpace=Ge;const x=new na({map:g,transparent:!0,depthTest:!1}),f=new sh(x);return f.scale.set(u*o,d*o,1),f.renderOrder=20,f}function L_(i){const t=dn(128,128),e=t.getContext("2d");e.beginPath(),e.arc(64,64,52,0,Math.PI*2),e.fillStyle="#0f172a",e.fill(),e.lineWidth=8,e.strokeStyle="#f59e0b",e.stroke(),e.fillStyle="#ffffff",e.font='700 56px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(String(i),64,67);const n=new Ar(t);n.colorSpace=Ge;const s=new na({map:n,transparent:!0,depthTest:!1}),r=new sh(s);return r.scale.set(.28,.28,1),r.renderOrder=25,r}function U(i,t,e,n,s,r,a,o,c={}){const l=y(e-t),h=y(s-n),u=y(a-r);if(l<=0||h<=0||u<=0)return null;const d=new re(l,h,u),p=new xt(d,o);return p.position.set(y((t+e)*.5),y((n+s)*.5),y((r+a)*.5)),p.castShadow=c.castShadow??!0,p.receiveShadow=c.receiveShadow??!0,c.name&&(p.name=c.name),i.add(p),c.colliders&&c.colliders.push({xMin:y(t),xMax:y(e),yMin:y(n),yMax:y(s),zMin:y(r),zMax:y(a),tag:c.colliderTag||"wall"}),p}function I_(i){const t=new oe;t.name="Architecture",i.add(t);const e=new oe;e.name="Ceiling",i.add(e);const n=new oe;n.name="ExteriorEnvironment",i.add(n);const s=[],r=[],a=b_(),o=P_(),c=C_(),l=A_(),h={floorPlank:new dt({map:a.map,bumpMap:a.bumpMap,bumpScale:.004,roughness:.42,metalness:.04}),showerFloor:new dt({map:c,roughness:.48,metalness:.05}),showerWallTile:new dt({map:l,roughness:.22,metalness:.06}),wallDrywall:new dt({map:o,color:16250868,roughness:.88,metalness:0}),exteriorStucco:new dt({color:15130579,roughness:.92,metalness:0}),ceilingBlack:new dt({color:1711136,roughness:.86,metalness:.05}),trimWhite:new dt({color:16777215,roughness:.42,metalness:.02}),doorWhite:new dt({color:16514042,roughness:.4,metalness:.03}),entryDoorSteel:new dt({color:16054008,roughness:.36,metalness:.12}),hardwareNickel:new dt({color:13620700,roughness:.28,metalness:.85}),windowFrame:new dt({color:15922422,roughness:.35,metalness:.2}),glass:new dt({color:14677247,transparent:!0,opacity:.24,roughness:.08,metalness:.12,depthWrite:!1}),concrete:new dt({color:13223099,roughness:.92,metalness:.02}),railing:new dt({color:14673128,roughness:.35,metalness:.6})},u=R.ceilingIn,d=R.extWallIn;U(t,0,R.xWest,-4,0,0,R.zCurbNorth,h.floorPlank,{name:"Floor_Plank_South",castShadow:!1}),U(t,R.xShowerWest,R.xWest,-4,0,R.zCurbNorth,R.zNorth,h.floorPlank,{name:"Floor_Plank_NorthWest",castShadow:!1}),U(t,0,R.xShowerWest,-4,.2,R.zCurbNorth,R.zNorth,h.showerFloor,{name:"Shower_Pan_Floor",castShadow:!1}),U(t,0,R.xShowerWest,0,5,R.zCurbSouth,R.zCurbNorth,h.showerWallTile,{name:"Shower_Curb"}),U(t,0,R.xShowerWest,5,5.75,R.zCurbSouth-.3,R.zCurbNorth+.3,h.trimWhite,{name:"Shower_Curb_Cap"});const p=.45;U(t,0,p,.2,96,R.zCurbNorth,R.zNorth,h.showerWallTile,{name:"Shower_Tile_East",castShadow:!1}),U(t,0,R.xShowerWest,.2,96,R.zNorth-p,R.zNorth,h.showerWallTile,{name:"Shower_Tile_North",castShadow:!1}),U(t,R.xShowerWest-p,R.xShowerWest,.2,96,R.zCurbNorth,R.zNorth,h.showerWallTile,{name:"Shower_Tile_West",castShadow:!1});const g={colliders:s};U(t,-d,R.xWest+d,0,u,-d,0,h.wallDrywall,{...g,name:"Wall_South"});const x=R.entryDoor;U(t,-d,x.xStart,0,u,R.zNorth,R.zNorth+d,h.wallDrywall,{...g,name:"Wall_North_EastSeg"}),U(t,x.xStart,x.xEnd,x.heightIn,u,R.zNorth,R.zNorth+d,h.wallDrywall,{name:"Wall_North_DoorHeader"}),U(t,x.xEnd,R.xWest+d,0,u,R.zNorth,R.zNorth+d,h.wallDrywall,{...g,name:"Wall_North_WestSeg"});const f=R.eastWindow;U(t,-d,0,0,u,0,f.zStart,h.wallDrywall,{...g,name:"Wall_East_SouthSeg"}),U(t,-d,0,0,f.sillIn,f.zStart,f.zEnd,h.wallDrywall,{...g,name:"Wall_East_WindowApron"}),U(t,-d,0,f.headIn,u,f.zStart,f.zEnd,h.wallDrywall,{name:"Wall_East_WindowHeader"}),U(t,-d,0,0,u,f.zEnd,R.zNorth,h.wallDrywall,{...g,name:"Wall_East_NorthSeg"});const m=R.westWindows;U(t,R.xWest,R.xWest+d,0,u,0,m.zStart,h.wallDrywall,{...g,name:"Wall_West_SouthSeg"}),U(t,R.xWest,R.xWest+d,0,m.sillIn,m.zStart,m.zEnd,h.wallDrywall,{...g,name:"Wall_West_WindowApron"}),U(t,R.xWest,R.xWest+d,m.headIn,u,m.zStart,m.zEnd,h.wallDrywall,{name:"Wall_West_WindowHeader"}),U(t,R.xWest,R.xWest+d,0,u,m.zEnd,R.zNorth,h.wallDrywall,{...g,name:"Wall_West_NorthSeg"});const S=.35;U(n,-d-S,R.xWest+d+S,-4,u+6,-d-S,-d,h.exteriorStucco,{name:"Ext_Stucco_South"}),U(n,-d-S,x.xStart,-4,u+6,R.zNorth+d,R.zNorth+d+S,h.exteriorStucco,{name:"Ext_Stucco_NorthE"}),U(n,x.xStart,x.xEnd,x.heightIn,u+6,R.zNorth+d,R.zNorth+d+S,h.exteriorStucco,{name:"Ext_Stucco_NorthHead"}),U(n,x.xEnd,R.xWest+d+S,-4,u+6,R.zNorth+d,R.zNorth+d+S,h.exteriorStucco,{name:"Ext_Stucco_NorthW"}),U(t,R.xShowerWest,R.xShowerWallOut,0,u,R.zCurbSouth,R.zNorth,h.wallDrywall,{...g,name:"Partition_ShowerWest"}),U(t,R.xShowerWallOut,R.xClosetWestIn,0,u,R.zCurbSouth,R.zCurbNorth,h.wallDrywall,{...g,name:"Partition_ClosetDivider"}),U(t,R.xBathWest,R.xGuestEast,0,u,R.zBathSouthIn,R.zCurbSouth,h.wallDrywall,{...g,name:"Partition_BathGuestCloset"});const _=R.bathPocketDoor,v=R.guestBifoldDoor;U(t,0,_.xStart,0,u,R.zBathSouthOut,R.zBathSouthIn,h.wallDrywall,{...g,name:"Partition_BathSouth_East"}),U(t,_.xStart,_.xEnd,_.heightIn,u,R.zBathSouthOut,R.zBathSouthIn,h.wallDrywall,{name:"Partition_BathSouth_DoorHead"}),U(t,_.xEnd,v.xStart,0,u,R.zBathSouthOut,R.zBathSouthIn,h.wallDrywall,{...g,name:"Partition_BathGuest_MidPier"}),U(t,v.xStart,v.xEnd,v.heightIn,u,R.zBathSouthOut,R.zBathSouthIn,h.wallDrywall,{name:"Partition_GuestSouth_DoorHead"}),U(t,v.xEnd,R.xClosetWestOut,0,u,R.zBathSouthOut,R.zBathSouthIn,h.wallDrywall,{...g,name:"Partition_GuestSouth_WestPier"});const T=R.ownerPocketDoor;U(t,R.xClosetWestIn,R.xClosetWestOut,0,u,R.zBathSouthIn,T.zStart,h.wallDrywall,{...g,name:"Partition_ClosetWest_South"}),U(t,R.xClosetWestIn,R.xClosetWestOut,T.heightIn,u,T.zStart,T.zEnd,h.wallDrywall,{name:"Partition_ClosetWest_DoorHead"}),U(t,R.xClosetWestIn,R.xClosetWestOut,0,u,T.zEnd,R.zNorth,h.wallDrywall,{...g,name:"Partition_ClosetWest_North"});const E=R.stackChase;U(t,E.xMin,E.xMax,0,u,E.zMin,E.zMax,h.wallDrywall,{...g,name:"Stack_Chase_N16"}),U(e,R.xClosetWestIn-.5,R.xClosetWestOut+.5,u-8.5,u,0,R.zNorth,h.ceilingBlack,{name:"Beam_Header_NS",castShadow:!1}),U(e,-d,R.xWest+d,u,u+5,-d,R.zNorth+d,h.ceilingBlack,{name:"Ceiling_Plane_Black",castShadow:!1,receiveShadow:!0}),fl(t,{axis:"east",x:-d*.5,zStart:f.zStart,zEnd:f.zEnd,sill:f.sillIn,head:f.headIn,panes:2,frameMat:h.windowFrame,glassMat:h.glass,trimMat:h.trimWhite}),fl(t,{axis:"west",x:R.xWest+d*.5,zStart:m.zStart,zEnd:m.zEnd,sill:m.sillIn,head:m.headIn,panes:4,frameMat:h.windowFrame,glassMat:h.glass,trimMat:h.trimWhite});const b=4.25,L=.55;U(t,R.xKitchenEnd,R.xWest,0,b,0,L,h.trimWhite,{castShadow:!1}),U(t,R.xWest-L,R.xWest,0,b,0,R.zNorth,h.trimWhite,{castShadow:!1}),U(t,R.xClosetWestOut,x.xStart,0,b,R.zNorth-L,R.zNorth,h.trimWhite,{castShadow:!1}),U(t,x.xEnd,R.xWest,0,b,R.zNorth-L,R.zNorth,h.trimWhite,{castShadow:!1}),U(t,R.xClosetWestOut,R.xClosetWestOut+L,0,b,R.zBathSouthOut,T.zStart,h.trimWhite,{castShadow:!1}),U(t,R.xGuestEast,R.xClosetWestIn,0,b,R.zCurbSouth-L,R.zCurbSouth,h.trimWhite,{castShadow:!1}),U(t,R.xGuestEast,R.xGuestEast+L,0,b,R.zBathSouthIn,R.zCurbSouth,h.trimWhite,{castShadow:!1}),U(t,R.xClosetWestIn-L,R.xClosetWestIn,0,b,R.zBathSouthIn,R.zCurbSouth,h.trimWhite,{castShadow:!1}),U(t,0,L,0,b,R.zBathSouthIn,R.zCurbSouth,h.trimWhite,{castShadow:!1}),U(t,R.xBathWest-L,R.xBathWest,0,b,R.zBathSouthIn,R.zCurbSouth,h.trimWhite,{castShadow:!1}),Ao(t,x.xStart,x.xEnd,x.heightIn,R.zNorth,R.zNorth+d,h.trimWhite);{const B=new oe;B.name="Door_Entry_Pivot",B.position.set(y(x.xEnd),0,y(R.zNorth+1)),t.add(B);const M=y(x.xEnd-x.xStart-.5),A=y(x.heightIn-.5),G=y(1.75),K=new oe;K.position.set(-M*.5,A*.5,0),B.add(K);const I=new xt(new re(M,A,G),h.entryDoorSteel);I.castShadow=!0,I.receiveShadow=!0,K.add(I);for(const Y of[-1,1]){const V=new re(M*.34,A*.22,y(.28)),J=[-M*.22,M*.22],Q=[A*.28,0,-A*.28];for(const wt of J)for(const H of Q){const et=new xt(V,h.trimWhite);et.position.set(wt,H,Y*(G*.5+y(.08))),K.add(et)}const it=new xt(new re(y(4.5),y(.8),y(1.8)),h.hardwareNickel);it.position.set(-M*.38,-A*.05,Y*(G*.5+y(1.1))),K.add(it);const ft=new xt(new ee(y(1.1),y(1.1),y(.7),16),h.hardwareNickel);ft.rotation.x=Math.PI*.5,ft.position.set(-M*.41,A*.02,Y*(G*.5+y(.4))),K.add(ft)}const F={xMin:y(x.xStart),xMax:y(x.xEnd),yMin:0,yMax:y(x.heightIn),zMin:y(R.zNorth-.5),zMax:y(R.zNorth+3.5),active:!0,tag:"door"};s.push(F);const k={id:"entry",name:'32" Impact Entry Door',isOpen:!1,progress:0,target:0,collider:F,hitMeshes:[I],update(Y){this.progress+=(this.target-this.progress)*Math.min(1,Y*7),B.rotation.y=this.progress*(Math.PI*.52),this.collider.active=this.progress<.45},toggle(){this.isOpen=!this.isOpen,this.target=this.isOpen?1:0}};I.userData.interactable={type:"door",door:k,label:()=>k.isOpen?"Close Entry Door":"Open Entry Door"},r.push(k)}Ao(t,_.xStart,_.xEnd,_.heightIn,R.zBathSouthOut,R.zBathSouthIn,h.trimWhite);{const B=y(_.xEnd-_.xStart),M=y(_.heightIn-.5),A=y(1.38),G=y((_.xStart+_.xEnd)*.5),K=y((R.zBathSouthOut+R.zBathSouthIn)*.5),I=new oe;I.name="Door_Bath_Pocket",I.position.set(G,M*.5,K),t.add(I);const F=new xt(new re(B,M,A),h.doorWhite);F.castShadow=!0,F.receiveShadow=!0,I.add(F);for(const V of[-1,1]){const J=new xt(new re(B*.7,M*.36,y(.2)),h.trimWhite);J.position.set(0,M*.22,V*(A*.5+y(.05))),I.add(J);const Q=new xt(new re(B*.7,M*.36,y(.2)),h.trimWhite);Q.position.set(0,-M*.22,V*(A*.5+y(.05))),I.add(Q);const it=new xt(new re(y(1.8),y(3.2),y(.35)),h.hardwareNickel);it.position.set(B*.42,-M*.04,V*(A*.5+y(.1))),I.add(it)}const k={xMin:y(_.xStart),xMax:y(_.xEnd),yMin:0,yMax:y(_.heightIn),zMin:y(R.zBathSouthOut),zMax:y(R.zBathSouthIn),active:!0,tag:"door"};s.push(k);const Y={id:"bath_pocket",name:"Bathroom Privacy Pocket Door",isOpen:!1,progress:0,target:0,collider:k,hitMeshes:[F],update(V){this.progress+=(this.target-this.progress)*Math.min(1,V*7),I.position.x=G-this.progress*(B-y(2.5)),this.collider.active=this.progress<.45},toggle(){this.isOpen=!this.isOpen,this.target=this.isOpen?1:0}};F.userData.interactable={type:"door",door:Y,label:()=>Y.isOpen?"Close Bath Pocket Door":"Slide Open Bath Pocket Door"},r.push(Y)}Ao(t,v.xStart,v.xEnd,v.heightIn,R.zBathSouthOut,R.zBathSouthIn,h.trimWhite);{const M=y(v.xEnd-v.xStart)*.5-y(.15),A=y(v.heightIn-.8),G=y(1.2),K=y((R.zBathSouthOut+R.zBathSouthIn)*.5),I=new oe;I.name="Door_Guest_Bifold_P1",I.position.set(y(v.xStart),0,K),t.add(I);const F=new xt(new re(M,A,G),h.doorWhite);F.position.set(M*.5,A*.5,0),F.castShadow=!0,F.receiveShadow=!0,I.add(F);const k=new oe;k.position.set(M,0,0),I.add(k);const Y=new xt(new re(M,A,G),h.doorWhite);Y.position.set(M*.5,A*.5,0),Y.castShadow=!0,Y.receiveShadow=!0,k.add(Y);const V=new xt(new Pr(y(.85),14,14),h.hardwareNickel);V.position.set(M*.65,A*.48,-G*.5-y(.8)),k.add(V);for(const ft of[F,Y])for(const wt of[-A*.24,A*.24]){const H=new xt(new re(M*.72,A*.34,G+y(.2)),h.trimWhite);H.position.set(0,wt,0),ft.add(H)}const J={xMin:y(v.xStart),xMax:y(v.xEnd),yMin:0,yMax:y(v.heightIn),zMin:y(R.zBathSouthOut),zMax:y(R.zBathSouthIn),active:!0,tag:"door"};s.push(J);const Q={id:"guest_bifold",name:"Guest Closet Bifold Door",isOpen:!1,progress:0,target:0,collider:J,hitMeshes:[F,Y],update(ft){this.progress+=(this.target-this.progress)*Math.min(1,ft*7);const wt=this.progress*(Math.PI*.44);I.rotation.y=wt,k.rotation.y=-wt*2,this.collider.active=this.progress<.45},toggle(){this.isOpen=!this.isOpen,this.target=this.isOpen?1:0}},it={type:"door",door:Q,label:()=>Q.isOpen?"Close Guest Closet Bifold":"Open Guest Closet Bifold"};F.userData.interactable=it,Y.userData.interactable=it,r.push(Q)}D_(t,T.zStart,T.zEnd,T.heightIn,R.xClosetWestIn,R.xClosetWestOut,h.trimWhite);{const B=y(T.zEnd-T.zStart),M=y(T.heightIn-.5),A=y(1.38),G=y((T.zStart+T.zEnd)*.5),K=y((R.xClosetWestIn+R.xClosetWestOut)*.5),I=new oe;I.name="Door_Owners_Pocket",I.position.set(K,M*.5,G),t.add(I);const F=new xt(new re(A,M,B),h.doorWhite);F.castShadow=!0,F.receiveShadow=!0,I.add(F);for(const V of[-1,1]){const J=new xt(new re(y(.35),y(3.2),y(1.8)),h.hardwareNickel);J.position.set(V*(A*.5+y(.1)),-M*.04,B*.4),I.add(J)}const k={xMin:y(R.xClosetWestIn),xMax:y(R.xClosetWestOut),yMin:0,yMax:y(T.heightIn),zMin:y(T.zStart),zMax:y(T.zEnd),active:!0,tag:"door"};s.push(k);const Y={id:"owner_pocket",name:"Owner's Closet Keyed Pocket Door",isOpen:!1,progress:0,target:0,collider:k,hitMeshes:[F],update(V){this.progress+=(this.target-this.progress)*Math.min(1,V*7),I.position.z=G-this.progress*(B-y(2.5)),this.collider.active=this.progress<.45},toggle(){this.isOpen=!this.isOpen,this.target=this.isOpen?1:0}};F.userData.interactable={type:"door",door:Y,label:()=>Y.isOpen?"Close Owner's Closet Door":"Slide Open Owner's Closet"},r.push(Y)}return U(n,-d-S,-d,-4,u+6,0,f.zStart,h.exteriorStucco),U(n,-d-S,-d,-4,f.sillIn,f.zStart,f.zEnd,h.exteriorStucco),U(n,-d-S,-d,f.headIn,u+6,f.zStart,f.zEnd,h.exteriorStucco),U(n,-d-S,-d,-4,u+6,f.zEnd,R.zNorth,h.exteriorStucco),U(n,R.xWest+d,R.xWest+d+S,-4,u+6,0,m.zStart,h.exteriorStucco),U(n,R.xWest+d,R.xWest+d+S,-4,m.sillIn,m.zStart,m.zEnd,h.exteriorStucco),U(n,R.xWest+d,R.xWest+d+S,m.headIn,u+6,m.zStart,m.zEnd,h.exteriorStucco),U(n,R.xWest+d,R.xWest+d+S,-4,u+6,m.zEnd,R.zNorth,h.exteriorStucco),U(n,76,114,-4,1.5,R.zNorth+d,R.zNorth+d+22,h.concrete,{name:"Condenser_Pad"}),s.push({xMin:y(-120),xMax:y(1060),yMin:0,yMax:y(80),zMin:y(285),zMax:y(290),tag:"wall"},{xMin:y(-120),xMax:y(1060),yMin:0,yMax:y(80),zMin:y(-400),zMax:y(-395),tag:"wall"},{xMin:y(-120),xMax:y(-115),yMin:0,yMax:y(80),zMin:y(-400),zMax:y(290),tag:"wall"},{xMin:y(1055),xMax:y(1060),yMin:0,yMax:y(80),zMin:y(-400),zMax:y(290),tag:"wall"}),N_(n,e,s,h),{archGroup:t,ceilingGroup:e,exteriorGroup:n,wallColliders:s,interactiveDoors:r,materials:h}}function fl(i,{axis:t,x:e,zStart:n,zEnd:s,sill:r,head:a,panes:o,frameMat:c,glassMat:l,trimMat:h}){U(i,e-4.2*.5,e+4.2*.5,r,r+2,n,s,c),U(i,e-4.2*.5,e+4.2*.5,a-2,a,n,s,c),U(i,e-4.2*.5,e+4.2*.5,r,a,n,n+2,c),U(i,e-4.2*.5,e+4.2*.5,r,a,s-2,s,c);const p=s-n;for(let m=1;m<o;m++){const S=n+p/o*m;U(i,e-4.2*.45,e+4.2*.45,r,a,S-1.1,S+1.1,c)}const g=r+(a-r)*.48;U(i,e-1,e+1,g-.7,g+.7,n+2,s-2,c,{castShadow:!1}),U(i,e-.25,e+.25,r+2,a-2,n+2,s-2,l,{castShadow:!1,receiveShadow:!1,name:`Window_Glass_${t}`});const x=t==="east"?0:R.xWest,f=t==="east"?1:-1;U(i,Math.min(x,x+f*1.8),Math.max(x,x+f*1.8),r-1,r+.4,n-2.5,s+2.5,h,{castShadow:!1})}function Ao(i,t,e,n,s,r,a){for(const l of[s-.65,r])U(i,t-2.6,t,0,n+2.6,l,l+.65,a,{castShadow:!1}),U(i,e,e+2.6,0,n+2.6,l,l+.65,a,{castShadow:!1}),U(i,t-2.6,e+2.6,n,n+2.6,l,l+.65,a,{castShadow:!1})}function D_(i,t,e,n,s,r,a){for(const l of[s-.65,r])U(i,l,l+.65,0,n+2.6,t-2.6,t,a,{castShadow:!1}),U(i,l,l+.65,0,n+2.6,e,e+2.6,a,{castShadow:!1}),U(i,l,l+.65,n,n+2.6,t-2.6,e+2.6,a,{castShadow:!1})}function N_(i,t,e,n){const r=R.extWallIn,a=R.ceilingIn,o={stuccoWhite:new dt({color:15657957,roughness:.88}),roofBrown:new dt({color:10188637,roughness:.92}),roofRidge:new dt({color:8281929,roughness:.92}),terracotta:new dt({color:10241597,roughness:.88}),poolDeckWhite:new dt({color:15526887,roughness:.82}),poolWater:new dt({color:4113887,roughness:.14,metalness:.14}),asphaltLot:new dt({color:4014664,roughness:.94}),asphaltRoad:new dt({color:8291208,roughness:.94}),gulfBlvdRoad:new dt({color:4935766,roughness:.92}),stripeYellow:new dt({color:15124590,roughness:.8}),stripeWhite:new dt({color:15856629,roughness:.8}),sidewalk:new dt({color:13617858,roughness:.9}),grass:new dt({color:6457935,roughness:.94}),foliageDark:new dt({color:3499056,roughness:.82}),foliageLight:new dt({color:5210945,roughness:.78}),trunk:new dt({color:8546899,roughness:.92}),umbrellaRed:new dt({color:12075068,roughness:.72,side:Pe}),umbrellaCoastal:new dt({color:6065315,roughness:.72,side:Pe}),loungerWhite:new dt({color:16053490,roughness:.55}),loungerPad:new dt({color:5015976,roughness:.75}),windowDark:new dt({color:3491670,roughness:.2,metalness:.4}),neighborOlive:new dt({color:6254169,roughness:.88}),neighborFlatRoof:new dt({color:12105906,roughness:.9}),neighborTeal:new dt({color:3966632,roughness:.85}),neighborSlateRoof:new dt({color:7240581,roughness:.88}),carRed:new dt({color:10890292,roughness:.32,metalness:.35}),carWhite:new dt({color:15462130,roughness:.35,metalness:.25}),carSilver:new dt({color:10134445,roughness:.35,metalness:.45}),carDark:new dt({color:2765114,roughness:.35,metalness:.35}),carYellow:new dt({color:14264376,roughness:.35,metalness:.3}),carTire:new dt({color:1974308,roughness:.9}),fenceWhite:new dt({color:15921902,roughness:.6})},c=new xt(new ji(240,240),o.grass);c.rotation.x=-Math.PI*.5,c.position.set(y(450),y(-4.5-.8),y(0)),c.receiveShadow=!0,i.add(c),U(i,-290,-46,-4.5-.4,-4.5+.1,-900,900,o.asphaltRoad,{name:"East_Street_Road",castShadow:!1}),U(i,-46,-34,-4.5,-4.5+1.4,-520,560,o.sidewalk,{castShadow:!1}),U(i,-34,348,-4.5,-.4,R.zNorth+r,290,o.terracotta,{name:"North_Terracotta_Walkway",castShadow:!1}),U(i,R.xWest+r,348,-4.5,-.4,-395,R.zNorth+r,o.terracotta,{name:"West_Terracotta_Apron",castShadow:!1}),U(i,200,260,-3.5,-.2,R.zNorth+r,R.zNorth+r+36,o.poolDeckWhite,{castShadow:!1}),U(i,348,630,-4.5,-.3,-360,265,o.poolDeckWhite,{name:"Pool_Deck_White",castShadow:!1}),U(i,348,628,0,36,260,264,o.fenceWhite,{castShadow:!1}),U(i,624,628,0,36,-180,264,o.fenceWhite,{castShadow:!1});const l=(v=0)=>{const T=new lh,E=v;return T.moveTo(y(392+E),y(-112+E)),T.quadraticCurveTo(y(498),y(-35+E*1.4),y(590-E),y(-76+E)),T.quadraticCurveTo(y(572-E),y(95),y(548-E),y(252-E)),T.lineTo(y(424+E),y(252-E)),T.lineTo(y(392+E),y(-112+E)),T},h=new vr(l(0),28),u=new xt(h,o.terracotta);u.rotation.x=-Math.PI*.5,u.position.y=y(.15),u.receiveShadow=!0,u.name="Pool_Coping_Curved",i.add(u);const d=new vr(l(9),28),p=new xt(d,o.poolWater);p.rotation.x=-Math.PI*.5,p.position.y=y(.45),p.name="Pool_Water_Curved",i.add(p),e.push({xMin:y(394),xMax:y(582),yMin:0,yMax:y(40),zMin:y(-250),zMax:y(96),tag:"wall"});const g=(v,T,E)=>{const b=new xt(new ee(y(1),y(1),y(88),10),o.loungerWhite);b.position.set(y(v),y(44),y(T)),b.castShadow=!0,i.add(b);const L=new xt(new Wi(y(44),y(16),8),E);L.position.set(y(v),y(86),y(T)),L.castShadow=!0,i.add(L)};g(486,152,o.umbrellaRed),g(404,212,o.umbrellaCoastal),g(568,206,o.umbrellaCoastal),g(444,-310,o.umbrellaCoastal);for(const[v,T]of[[420,140],[452,168],[516,178],[552,156]])U(i,v-11,v+11,8,12,T-28,T+28,o.loungerWhite),U(i,v-10,v+10,12,14,T-26,T+26,o.loungerPad,{castShadow:!1}),U(i,v-11,v+11,12,24,T+12,T+28,o.loungerWhite);U(i,630,1195,-4.5-.3,-.35,-265,265,o.asphaltLot,{name:"Central_Parking_Lot",castShadow:!1}),U(i,630,1185,-4.5,.2,265,290,o.terracotta,{castShadow:!1}),U(i,630,1185,-4.5,.2,-290,-265,o.terracotta,{castShadow:!1});for(let v=685;v<=1110;v+=92){const T=new xt(new re(y(5),y(.5),y(145)),o.stripeYellow);T.position.set(y(v),y(.05),y(188)),T.rotation.y=.28,i.add(T);const E=new xt(new re(y(5),y(.5),y(145)),o.stripeYellow);E.position.set(y(v),y(.05),y(-188)),E.rotation.y=-.28,i.add(E)}const x=(v,T,E,b)=>{const L=new oe;L.position.set(y(v),y(0),y(T)),L.rotation.y=E,U(L,-35,35,9,28,-82,82,b),U(L,-31,31,28,49,-40,32,b),U(L,-31.5,31.5,30,46,-34,26,o.windowDark,{castShadow:!1});for(const[B,M]of[[-33,-52],[33,-52],[-33,52],[33,52]]){const A=new xt(new ee(y(11),y(11),y(7),12),o.carTire);A.rotation.z=Math.PI*.5,A.position.set(y(B),y(11),y(M)),L.add(A)}i.add(L)};x(710,175,.28,o.carYellow),x(802,175,.28,o.carDark),x(894,175,.28,o.carWhite),x(986,175,.28,o.carSilver),x(712,-165,-.35,o.carRed),x(805,-172,-.35,o.carSilver),x(992,-175,-.32,o.carWhite),U(i,1195,1255,-4.5,1.2,-900,900,o.sidewalk,{castShadow:!1}),U(i,1255,1560,-4.5-.4,-4.5+.2,-900,900,o.gulfBlvdRoad,{name:"Gulf_Blvd_Road",castShadow:!1}),U(i,1272,1278,-4.5+.25,-4.5+.45,-900,900,o.stripeWhite,{castShadow:!1});for(let v=-800;v<=800;v+=140)U(i,1385,1392,-4.5+.25,-4.5+.45,v,v+55,o.stripeWhite,{castShadow:!1});U(i,-r,R.xWest+r,-4.5,a+5,-376,-r,o.stuccoWhite,{colliders:e,name:"Connected_Neighbor_Condos"}),U(i,-r-4,R.xWest+r+4,a+2,a+8,-382,0,o.terracotta,{name:"Triplex_Eave_Fascia_Neighbors",castShadow:!1}),U(t,-r-4,R.xWest+r+4,a+2,a+8,0,R.zNorth+r+4,o.terracotta,{name:"Triplex_Eave_Fascia_Unit21",castShadow:!1});for(const[v,T]of[[-168,-28],[-352,-212]])U(i,R.xWest+r-.5,R.xWest+r+1.2,30,88,v,T,o.windowDark,{castShadow:!1}),U(i,R.xWest+r-.8,R.xWest+r+1.8,28,32,v-3,T+3,n.trimWhite,{castShadow:!1}),U(i,R.xWest+r-.8,R.xWest+r+1.8,86,90,v-3,T+3,n.trimWhite,{castShadow:!1});sr(i,{xMin:-r-12,xMax:R.xWest+r+12,zMin:-388,zMax:0,eaveY:a+7,ridgeY:a+86,hipSouth:!0,hipNorth:!1,roofMat:o.roofBrown,ridgeMat:o.roofRidge}),sr(t,{xMin:-r-12,xMax:R.xWest+r+12,zMin:0,zMax:R.zNorth+r+12,eaveY:a+7,ridgeY:a+86,hipSouth:!1,hipNorth:!0,roofMat:o.roofBrown,ridgeMat:o.roofRidge});const f=(v,T,E,b,L,B,M)=>{U(i,v,T,-4.5,L,E,b,o.stuccoWhite,{name:M}),sr(i,{xMin:v-10,xMax:T+10,zMin:E-10,zMax:b+10,eaveY:L,ridgeY:L+B,hipSouth:!0,hipNorth:!0,roofMat:o.roofBrown,ridgeMat:o.roofRidge});const A=(E+b)*.5;U(i,v+30,T-30,38,78,E-1,E+1,o.windowDark,{castShadow:!1}),L>155&&U(i,v+30,T-30,118,152,E-1,E+1,o.windowDark,{castShadow:!1}),U(i,v-1,v+1,38,78,A-36,A+36,o.windowDark,{castShadow:!1})};f(0,260,305,490,175,76,"North_Cottage_14134"),f(295,585,305,495,180,78,"North_Cottage_Poolside"),f(625,925,305,500,180,78,"North_Cottage_14141"),f(965,1180,305,505,150,68,"North_Cottage_14151"),f(510,650,-490,-295,126,56,"South_Poolside_Cabana"),f(660,965,-485,-295,142,64,"South_Row_Condos"),f(1e3,1180,-490,-295,134,62,"South_GulfBlvd_Office"),U(i,25,390,-4.5,198,-760,-445,o.neighborOlive,{name:"Neighbor_SE_Building"}),U(i,18,398,196,206,-768,-438,o.neighborFlatRoof),U(i,500,880,-4.5,215,-780,-535,o.neighborTeal,{name:"Neighbor_SW_TealHouse"}),sr(i,{xMin:486,xMax:894,zMin:-794,zMax:-522,eaveY:215,ridgeY:295,hipSouth:!0,hipNorth:!0,roofMat:o.neighborSlateRoof,ridgeMat:o.neighborSlateRoof}),U(i,-520,-330,-4.5,126,-240,240,o.stuccoWhite,{name:"Across_Street_Building"}),U(i,-530,-320,126,170,-250,250,o.roofBrown);const m=(v,T,E=16)=>{const b=new oe;b.position.set(y(v),y(-4.5),y(T));const L=y(E*12),B=new xt(new ee(.11,.2,L,9),o.trunk);B.position.y=L*.5,B.castShadow=!0,b.add(B);for(let M=0;M<7;M++){const A=M/7*Math.PI*2,G=new xt(new Wi(.36,1.85,5),o.foliageLight);G.scale.set(1,1,.16),G.position.set(Math.cos(A)*.72,L-.1,Math.sin(A)*.72),G.rotation.z=-Math.PI*.36,G.rotation.y=-A,b.add(G)}i.add(b)},S=(v,T,E=20,b=34)=>{const L=new xt(new oa(y(E),1),o.foliageDark);L.scale.set(1.15,b/(E*1.6),1),L.position.set(y(v),y(-4.5+b*.45),y(T)),L.castShadow=!0,i.add(L)},_=new xt(new Wi(y(36),y(240),9),o.foliageDark);_.position.set(y(965),y(-4.5+120),y(-310)),_.castShadow=!0,i.add(_),m(332,-8,17),m(335,-185,19),m(362,232,16),m(605,228,16),m(615,-248,17),m(-36,-24,15),S(320,-18,22,36),S(322,-55,24,42),S(320,178,18,28),S(36,260,22,34),S(165,272,20,32),S(608,18,22,34)}function sr(i,{xMin:t,xMax:e,zMin:n,zMax:s,eaveY:r,ridgeY:a,hipSouth:o,hipNorth:c,roofMat:l,ridgeMat:h}){const u=y(t),d=y(e),p=(u+d)*.5,g=y(n),x=y(s),f=y(r),m=y(a),S=Math.min((d-u)*.45,(x-g)*.45),_=o?g+S:g,v=c?x-S:x,T=[u,f,g,u,f,x,p,m,v,u,f,g,p,m,v,p,m,_,d,f,x,d,f,g,p,m,_,d,f,x,p,m,_,p,m,v];c&&T.push(u,f,x,d,f,x,p,m,v),o&&T.push(d,f,g,u,f,g,p,m,_);const E=new we;E.setAttribute("position",new ae(T,3)),E.computeVertexNormals();const b=new xt(E,l);b.castShadow=!0,b.receiveShadow=!0,b.name="Triplex_Hip_Roof",i.add(b);const L=Math.max(.1,v-_),B=new xt(new re(y(8),y(5),L),h);B.position.set(p,m,(_+v)*.5),i.add(B)}function U_(i,t){const e=new oe;e.name="FixturesAndAppliances",i.add(e);const n=new oe;n.name="CeilingFixtures",t.add(n);const s=[],r=[],a={main:{on:!0,name:"Main Room Cans (MR-1..6)",emitters:[],lights:[]},kitchen:{on:!0,name:"Kitchen Cans (KT-1..3)",emitters:[],lights:[]},bath:{on:!0,name:"Bath Cans (BA-1, BA-2)",emitters:[],lights:[]},fan:{on:!1,name:"Bath Exhaust Fan (EF)",emitters:[],lights:[]},guest_closet:{on:!0,name:"Guest Closet (GC-1)",emitters:[],lights:[]},owners_closet:{on:!0,name:"Owner's Closet (OC-1)",emitters:[],lights:[]}},o=T_(),c={cabinetWhite:new dt({color:16448248,roughness:.42,metalness:.02}),cabinetInset:new dt({color:15790574,roughness:.5,metalness:.02}),quartz:new dt({map:o,roughness:.22,metalness:.05}),stainless:new dt({color:13357527,roughness:.28,metalness:.82}),chrome:new dt({color:14870508,roughness:.16,metalness:.92}),darkGlass:new dt({color:1448222,roughness:.14,metalness:.25}),ceramic:new dt({color:16777215,roughness:.16,metalness:.04}),panelGray:new dt({color:9081499,roughness:.48,metalness:.5}),switchPlate:new dt({color:16316662,roughness:.45,metalness:.05}),mirrorGlass:new dt({color:14412274,roughness:.05,metalness:.92}),showerGlass:new dt({color:15136767,transparent:!0,opacity:.28,roughness:.08,metalness:.12,depthWrite:!1}),woodFrame:new dt({color:13283469,roughness:.6}),condenserGray:new dt({color:7305087,roughness:.65,metalness:.4}),darkGrille:new dt({color:2435632,roughness:.7,metalness:.3}),canTrimBlack:new dt({color:2040358,roughness:.5,metalness:.2})},l={colliders:s,colliderTag:"fixture"};U(e,.2,23.5,4,34.5,.2,36,c.cabinetWhite,{...l,name:"Kitchen_Base_East_S"}),U(e,.2,23.5,4,34.5,62,95,c.cabinetWhite,{...l,name:"Kitchen_Base_East_N"}),U(e,.2,23.5,4,26.2,36,62,c.cabinetWhite,{...l,name:"Kitchen_Base_UnderSink"}),U(e,21,23.5,26.2,34.5,36,62,c.cabinetWhite,{castShadow:!1}),U(e,.2,4.2,26.2,34.5,36,62,c.cabinetWhite,{castShadow:!1}),U(e,.2,20.5,0,4,.2,95,c.cabinetInset,{castShadow:!1}),U(e,0,24.8,34.5,36,0,36,c.quartz,{name:"Counter_East_S"}),U(e,0,24.8,34.5,36,62,95.25,c.quartz,{name:"Counter_East_N"}),U(e,0,4.2,34.5,36,36,62,c.quartz),U(e,21,24.8,34.5,36,36,62,c.quartz),U(e,0,.8,36,40.5,0,95.25,c.quartz,{castShadow:!1});const h=.5;U(e,4.2,21,26.3,26.9,36,62,c.stainless,{name:"Kitchen_Sink_Bottom"}),U(e,4.2,4.2+h,26.9,34.5,36,62,c.stainless,{name:"Kitchen_Sink_WallE"}),U(e,21-h,21,26.9,34.5,36,62,c.stainless,{name:"Kitchen_Sink_WallW"}),U(e,4.2,21,26.9,34.5,36,36+h,c.stainless,{name:"Kitchen_Sink_WallS"}),U(e,4.2,21,26.9,34.5,62-h,62,c.stainless,{name:"Kitchen_Sink_WallN"});const u=new xt(new ee(y(2),y(2),y(.12),20),c.chrome);u.position.set(y(12.6),y(26.95),y(49)),e.add(u);const d=new xt(new ee(y(1.2),y(1.2),y(.14),18),c.darkGrille);d.position.set(y(12.6),y(26.96),y(49)),e.add(d);const p=new oe;p.position.set(y(2.5),y(36),y(49));const g=new xt(new ee(y(1),y(1.1),y(.8),16),c.chrome);g.position.y=y(.4),p.add(g);const x=new xt(new ee(y(.42),y(.48),y(11),14),c.chrome);x.position.y=y(5.8),p.add(x);const f=new xt(new aa(y(3.8),y(.4),10,20,Math.PI),c.chrome);f.position.set(y(3.8),y(11),0),p.add(f);const m=new xt(new ee(y(.22),y(.22),y(3.4),10),c.chrome);m.rotation.x=Math.PI*.35,m.position.set(y(.5),y(2.8),y(2.2)),p.add(m),e.add(p);for(let st=28;st<92;st+=18)U(e,23.5,24.2,5.5,33,st,Math.min(st+16.5,94),c.cabinetInset,{castShadow:!1}),U(e,24.2,25,27.5,31.5,st+2,st+2.6,c.chrome,{castShadow:!1});U(e,24,42,4,34.5,.2,23.5,c.cabinetWhite,{...l,name:"Kitchen_Base_South1"}),U(e,24,42,0,4,.2,20.5,c.cabinetInset,{castShadow:!1}),U(e,24,42,34.5,36,0,24.8,c.quartz,{name:"Counter_South1"}),U(e,24,42,36,40.5,0,.8,c.quartz,{castShadow:!1}),U(e,25,41,5.5,33,23.5,24.2,c.cabinetInset,{castShadow:!1}),U(e,42.2,71.8,0,35.8,.5,25.8,c.stainless,{...l,name:"Kitchen_Range"}),U(e,42.2,71.8,35.8,36.4,.5,25.8,c.darkGlass,{name:"Range_Cooktop"});for(const[st,z,Ft]of[[49.5,8.5,3.6],[64.5,8.5,3],[49.5,18.5,3],[64.5,18.5,4]]){const mt=new xt(new Rr(y(Ft-.35),y(Ft),24),c.stainless);mt.rotation.x=-Math.PI*.5,mt.position.set(y(st),y(36.5),y(z)),e.add(mt)}U(e,46.5,67.5,10,25,25.8,26.2,c.darkGlass,{castShadow:!1}),U(e,46,68,28.5,29.6,26.2,27.6,c.chrome,{castShadow:!1}),U(e,72,84,4,34.5,.2,23.5,c.cabinetWhite,{...l,name:"Kitchen_Base_South2"}),U(e,72,84,0,4,.2,20.5,c.cabinetInset,{castShadow:!1}),U(e,72,84,34.5,36,0,24.8,c.quartz,{name:"Counter_South2"}),U(e,72,84,36,40.5,0,.8,c.quartz,{castShadow:!1}),U(e,84.5,115.5,.5,69,1,29,c.stainless,{...l,name:"Kitchen_Refrigerator"}),U(e,99.7,100.3,24,68.8,29,29.3,c.darkGrille,{castShadow:!1}),U(e,84.6,115.4,23.5,24.2,29,29.3,c.darkGrille,{castShadow:!1}),U(e,97.4,98.2,34,56,29.2,30.8,c.chrome,{castShadow:!1}),U(e,101.8,102.6,34,56,29.2,30.8,c.chrome,{castShadow:!1}),U(e,91,109,19.5,20.3,29.2,30.8,c.chrome,{castShadow:!1}),U(e,.2,12.5,54,90,.2,18,c.cabinetWhite,{name:"Upper_East_S"}),U(e,.2,12.5,54,90,80,95,c.cabinetWhite,{name:"Upper_East_N"}),U(e,12.5,42,54,90,.2,12.5,c.cabinetWhite,{name:"Upper_South_1"}),U(e,72,84,54,90,.2,12.5,c.cabinetWhite,{name:"Upper_South_2"}),U(e,84,115.5,70.5,90,.2,24,c.cabinetWhite,{name:"Upper_OverFridge"}),U(e,42.2,71.8,54,71,.2,15,c.stainless,{name:"Kitchen_OTR_Microwave"}),U(e,45,62.5,56.5,68.5,15,15.3,c.darkGlass,{castShadow:!1}),U(e,42.2,71.8,71,90,.2,12.5,c.cabinetWhite,{name:"Upper_OverRange"});const S=121.25,_=new oe;_.name="Bath_Toilet_Rumson",_.position.set(0,0,y(S)),U(_,1,9.5,15,30.5,-8.5,8.5,c.ceramic),U(_,.7,9.9,30.5,31.6,-8.9,8.9,c.ceramic),U(_,8.5,10,27.5,28.3,8.5,10.5,c.chrome,{castShadow:!1});const v=new xt(new ee(y(5.5),y(6.5),y(14.5),20),c.ceramic);v.position.set(y(16),y(7.25),0),v.scale.set(1.4,1,.85),v.castShadow=!0,_.add(v);const T=new xt(new ee(y(8.2),y(6),y(6),24),c.ceramic);T.position.set(y(19),y(13.5),0),T.scale.set(1.37,1,.88),T.castShadow=!0,_.add(T);const E=new xt(new ee(y(7.8),y(7.8),y(1.1),24),c.ceramic);E.position.set(y(19.4),y(17),0),E.scale.set(1.36,1,.86),_.add(E),e.add(_),s.push({xMin:y(0),xMax:y(30.25),yMin:0,yMax:y(32),zMin:y(S-9.5),zMax:y(S+9.5),tag:"fixture"}),U(e,52.75,73.2,4,33,106.25,136.25,c.cabinetWhite,{...l,name:"Bath_Vanity_30in"}),U(e,55,73.2,0,4,106.5,136,c.cabinetInset,{castShadow:!1}),U(e,52.25,73.25,33,34.4,106,136.5,c.quartz,{name:"Bath_Vanity_Top"}),U(e,72.5,73.25,34.4,38.4,106,136.5,c.quartz,{castShadow:!1}),U(e,52.1,52.75,6,31,107.5,120.5,c.cabinetInset,{castShadow:!1}),U(e,52.1,52.75,6,31,122,135,c.cabinetInset,{castShadow:!1}),U(e,51.3,52.1,25,29,119,119.6,c.chrome,{castShadow:!1}),U(e,51.3,52.1,25,29,123,123.6,c.chrome,{castShadow:!1});const b=new xt(new ee(y(7.2),y(5.5),y(1),24),c.ceramic);b.scale.set(.78,1,1.15),b.position.set(y(62.2),y(34.3),y(121.25)),e.add(b);const L=new xt(new ee(y(.45),y(.55),y(5.2),14),c.chrome);L.position.set(y(69.5),y(37),y(121.25)),e.add(L),U(e,65.2,69.8,38.8,39.6,120.8,121.7,c.chrome,{castShadow:!1}),U(e,72.2,73.1,44,74,108.5,134,c.woodFrame,{name:"Bath_Mirror_Frame",castShadow:!1}),U(e,72,72.3,45.5,72.5,110,132.5,c.mirrorGlass,{name:"Bath_Mirror",castShadow:!1}),U(e,71.2,73.1,77,80.5,112,130.5,c.chrome,{name:"Bath_Vanity_Sconce",castShadow:!1});const B=new xt(new ee(y(3.2),y(3.2),y(.6),24),c.chrome);B.rotation.z=Math.PI*.5,B.position.set(y(57.4),y(46),y(165)),e.add(B);const M=new xt(new re(y(2.6),y(1),y(4.2)),c.chrome);M.position.set(y(56),y(46),y(166)),e.add(M),U(e,49,57.6,79.5,80.3,164.6,165.4,c.chrome,{castShadow:!1});const A=new xt(new ee(y(4.2),y(3.6),y(.8),24),c.chrome);A.position.set(y(49),y(78.8),y(165)),A.rotation.z=.25,e.add(A);const G=new xt(new ee(y(2.2),y(2.2),y(.15),20),c.chrome);G.position.set(y(48),y(.28),y(158)),e.add(G),U(e,20,38,44,58,184.2,184.9,c.quartz,{name:"Shower_Niche",castShadow:!1}),U(e,28,57.6,5.75,84,144.2,144.7,c.showerGlass,{...l,name:"Shower_Glass_Panel",castShadow:!1,receiveShadow:!1}),U(e,28,57.6,5.75,6.8,143.9,145,c.chrome,{castShadow:!1}),U(e,56.8,57.6,5.75,84,143.9,145,c.chrome,{castShadow:!1}),U(e,77,129.2,68,69.2,130,142.5,c.cabinetWhite,{name:"GuestCloset_Shelf"});const K=new xt(new ee(y(.6),y(.6),y(52),12),c.chrome);K.rotation.z=Math.PI*.5,K.position.set(y(103.1),y(64.5),y(134.5)),e.add(K);const I=R.panel;U(e,I.xStart,I.xEnd,I.yBottom,I.yTop,0,.75,c.panelGray,{name:"Electrical_Panel",castShadow:!1}),U(e,I.xStart+1.2,I.xEnd-1.2,I.yBottom+1.5,I.yTop-1.5,.75,1,c.stainless,{castShadow:!1});const F=R.ceilingIn;for(const st of w_){const z=new xt(new ee(y(3.2),y(3.2),y(.6),20),c.canTrimBlack);z.position.set(y(st.x),y(F-.15),y(st.z)),n.add(z);const Ft=new dt({color:16775403,emissive:new jt(16773590),emissiveIntensity:1.5,roughness:.2}),mt=new xt(new ee(y(2.3),y(2.3),y(.35),18),Ft);mt.position.set(y(st.x),y(F-.35),y(st.z)),n.add(mt),a[st.circuit].emitters.push(Ft)}const k=(st,z,Ft,mt,Ct,At)=>{const Nt=new W0(16774110,Ct,At,1.4);Nt.position.set(y(z),y(Ft),y(mt)),i.add(Nt),a[st].lights.push({light:Nt,baseIntensity:Ct})};k("main",204,F-14,58,1.6,8.5),k("main",204,F-14,134,1.6,8.5),k("kitchen",64,F-14,48,1.5,6.5),k("bath",36,F-14,136,1.5,5),k("guest_closet",103,F-14,121,.9,3.2),k("owners_closet",98,F-14,166,.9,3.2),U(n,33,43,F-.7,F,117,127,c.switchPlate,{name:"Bath_Exhaust_Fan",castShadow:!1});const Y=new oe;Y.position.set(y(38),y(F-.8),y(122));for(let st=0;st<4;st++){const z=new xt(new re(y(6.5),y(.15),y(1.4)),c.panelGray);z.rotation.y=st*Math.PI/4,Y.add(z)}n.add(Y);const V=new xt(new ee(y(2.6),y(2.8),y(1.4),20),c.switchPlate);V.position.set(y(195),y(F-.7),y(92)),n.add(V);const J=new xt(new Pr(y(.25),8,8),new si({color:2278750}));J.position.set(y(196.2),y(F-1.45),y(92)),n.add(J);const Q=({id:st,name:z,circuitKey:Ft,xIn:mt,yIn:Ct=48,zIn:At,facing:Nt})=>{const Rt=new oe;Rt.name=`Switch_${st}`,Rt.position.set(y(mt),y(Ct),y(At)),Nt==="S"?Rt.rotation.y=Math.PI:Nt==="N"?Rt.rotation.y=0:Nt==="E"?Rt.rotation.y=-Math.PI*.5:Nt==="W"&&(Rt.rotation.y=Math.PI*.5);const zt=new xt(new re(y(3.2),y(4.8),y(.35)),c.switchPlate);Rt.add(zt);const $t=new xt(new re(y(1.4),y(2.6),y(.55)),c.ceramic);$t.position.z=y(.25),Rt.add($t);const P=new si({color:3718648}),w=new xt(new re(y(.9),y(.22),y(.15)),P);w.position.set(0,-y(1.6),y(.28)),Rt.add(w);const $=new xt(new re(y(5.5),y(6.5),y(2)),new si({visible:!1}));Rt.add($),e.add(Rt);const tt={id:st,name:z,circuitKey:Ft,rocker:$t,indicatorMat:P,hitbox:$,syncVisual(){const ot=a[Ft].on;$t.rotation.x=ot?-.22:.22,P.color.setHex(ot?3718648:6583435)},toggle(){lt(Ft,!a[Ft].on)}};return $.userData.interactable={type:"switch",sw:tt,label:()=>`${a[Ft].on?"Turn OFF":"Turn ON"} ${z}`},r.push(tt),tt};Q({id:"S-ENT-MR",name:"Main Room Lights (S-ENT)",circuitKey:"main",xIn:205.5,zIn:185,facing:"S"}),Q({id:"S-ENT-KT",name:"Kitchen Lights (S-ENT)",circuitKey:"kitchen",xIn:201.5,zIn:185,facing:"S"}),Q({id:"S-BA-LT",name:"Bathroom Lights (S-BA)",circuitKey:"bath",xIn:73.1,zIn:102.5,facing:"E"}),Q({id:"S-BA-FN",name:"Bath Exhaust Fan (S-BA)",circuitKey:"fan",xIn:73.1,zIn:106,facing:"E"}),Q({id:"S-GC",name:"Guest Closet Light (S-GC)",circuitKey:"guest_closet",xIn:124.5,zIn:95.1,facing:"S"}),Q({id:"S-OC",name:"Owner's Closet Light (S-OC)",circuitKey:"owners_closet",xIn:134.1,zIn:148.5,facing:"W"});const it=(st,z,Ft,mt=0)=>{const Ct=new xt(new re(y(2.8),y(4.5),y(.3)),c.switchPlate);Ct.position.set(y(st),y(z),y(Ft)),Ct.rotation.y=mt,e.add(Ct)};it(264,18,185.1,Math.PI),it(164,18,185.1,Math.PI),it(285.8,18,42,-Math.PI*.5),it(285.8,18,140,-Math.PI*.5),it(206,18,.2,0),it(134.2,18,122,Math.PI*.5),it(.3,44,24,Math.PI*.5),it(34,44,.3,0),it(78,44,.3,0),it(73.1,44,138.5,-Math.PI*.5);const ft=79,wt=111,H=R.zNorth+R.extWallIn+3.5,et=H+12.5;U(e,ft+2.5,ft+6.5,1.5,4,H+1,et-1,c.darkGrille),U(e,wt-6.5,wt-2.5,1.5,4,H+1,et-1,c.darkGrille),U(e,ft,wt,4,30,H,et,c.cabinetWhite,{...l,name:"HVAC_MiniSplit_Condenser"}),U(e,ft-.3,wt+.3,29.8,30.8,H-.3,et+.3,c.cabinetInset,{castShadow:!1});const _t=ft+11.5,Tt=17.5,Mt=new xt(new ee(y(8.4),y(8.4),y(.8),24),c.darkGrille);Mt.rotation.x=Math.PI*.5,Mt.position.set(y(_t),y(Tt),y(et+.25)),e.add(Mt);for(let st=-6;st<=6;st+=2.4){const z=Math.sqrt(Math.max(1,67.24-st*st))*2;U(e,_t-z*.5,_t+z*.5,Tt+st-.2,Tt+st+.2,et+.55,et+.8,c.cabinetInset,{castShadow:!1})}U(e,wt,wt+2.4,6,14.5,H+3,et-2.5,c.cabinetInset,{castShadow:!1}),U(e,wt+1,wt+4.5,9,11.5,R.zNorth+R.extWallIn,H+6,c.darkGrille,{castShadow:!1}),U(e,wt+1.5,wt+5,9,86,R.zNorth+R.extWallIn,R.zNorth+R.extWallIn+2.2,c.cabinetWhite,{name:"HVAC_LineSet_Cover",castShadow:!1});function lt(st,z){const Ft=a[st];if(Ft){Ft.on=z;for(const mt of Ft.emitters)mt.emissiveIntensity=z?1.5:0,mt.color.setHex(z?16775403:5593182);for(const mt of Ft.lights)mt.light.intensity=z?mt.baseIntensity:0;for(const mt of r)mt.circuitKey===st&&mt.syncVisual()}}for(const st of Object.keys(a))lt(st,a[st].on);function Ot(st){a.fan.on&&(Y.rotation.y+=st*11)}return{fixturesGroup:e,ceilingFixturesGroup:n,fixtureColliders:s,interactiveSwitches:r,lightCircuits:a,setCircuitState:lt,update:Ot}}function O_(i){const t=new oe;t.name="CoastalFurniture",i.add(t);const e=[],n={colliders:e,colliderTag:"furniture"},s=R_(),r=dl(0),a=dl(1),o={oakLight:new dt({color:14271139,roughness:.62,metalness:.02}),whitewashWood:new dt({color:15854819,roughness:.58,metalness:.02}),linenWhite:new dt({color:16316403,roughness:.92}),coastalBlue:new dt({color:6066081,roughness:.88}),seafoam:new dt({color:10405061,roughness:.88}),sandFabric:new dt({color:14470069,roughness:.9}),rug:new dt({map:s,roughness:.95}),tvScreen:new dt({color:1119514,roughness:.16,metalness:.3}),tvFrame:new dt({color:1909030,roughness:.45,metalness:.3}),brass:new dt({color:13283442,roughness:.32,metalness:.78}),ceramicLamp:new dt({color:8235704,roughness:.28}),lampShade:new dt({color:16775920,roughness:.85,emissive:16770229,emissiveIntensity:.18}),pottery:new dt({color:15195858,roughness:.78}),foliage:new dt({color:4554066,roughness:.68,side:Pe}),curtainSheer:new dt({color:16777215,transparent:!0,opacity:.68,roughness:.95,side:Pe}),art0:new dt({map:r,roughness:.6}),art1:new dt({map:a,roughness:.6})};U(t,162,272,.05,.35,22,112,o.rug,{name:"Main_Coastal_Rug",castShadow:!1}),U(t,181,251,0,88,.2,2,o.whitewashWood,{...n,name:"Murphy_BackPanel"}),U(t,181,184.5,0,88,.2,17.5,o.whitewashWood,{...n,name:"Murphy_SideE"}),U(t,247.5,251,0,88,.2,17.5,o.whitewashWood,{...n,name:"Murphy_SideW"}),U(t,180.5,251.5,86.5,90.5,.2,18.2,o.whitewashWood,{name:"Murphy_CrownTop"}),U(t,184.5,247.5,0,9.5,.2,16.5,o.whitewashWood,{...n,name:"Murphy_BasePlinth"}),U(t,194,238,48,76,2,3,o.oakLight,{name:"Art_Frame_Bed",castShadow:!1}),U(t,195.5,236.5,49.5,74.5,3,3.2,o.art0,{castShadow:!1});const c=new oe;c.name="Murphy_Bed_Pivot",c.position.set(y(216),y(11),y(15)),t.add(c);const l=U(c,-31,31,-1.5,1.5,0,74,o.whitewashWood,{name:"Murphy_Platform"}),h=U(c,-29.5,-1.2,-2.1,-1.5,3,71,o.linenWhite,{name:"Murphy_FrontDoorE",castShadow:!1}),u=U(c,1.2,29.5,-2.1,-1.5,3,71,o.linenWhite,{name:"Murphy_FrontDoorW",castShadow:!1});U(c,-4.5,-3.5,-3.2,-2,32,44,o.brass,{castShadow:!1}),U(c,3.5,4.5,-3.2,-2,32,44,o.brass,{castShadow:!1});const d=new oe;d.position.set(0,y(-1.5),y(70.5)),c.add(d),U(d,-26,-24.5,-9.5,0,-.7,.7,o.brass,{castShadow:!1}),U(d,24.5,26,-9.5,0,-.7,.7,o.brass,{castShadow:!1}),U(d,-26,26,-9.5,-8.3,-.7,.7,o.brass,{castShadow:!1});const p=U(c,-29.8,29.8,1.5,11.2,.8,72.8,o.linenWhite,{name:"Bed_Mattress"}),g=U(c,-30.2,30.2,11.3,12.2,48,73.2,o.coastalBlue,{name:"Bed_Throw"});U(c,-27,-2,11.2,15.8,2,14,o.linenWhite),U(c,2,27,11.2,15.8,2,14,o.linenWhite),U(c,-21,-3,11.4,15,14,20,o.seafoam),U(c,3,21,11.4,15,14,20,o.seafoam),U(c,-9,9,11.4,14.5,19,24,o.sandFabric);const x={xMin:y(184.5),xMax:y(247.5),yMin:0,yMax:y(26),zMin:y(16.5),zMax:y(89.5),active:!0,tag:"furniture"};e.push(x);const f={id:"murphy_bed",name:"Queen Murphy Bed",isDown:!0,progress:1,target:1,collider:x,hitMeshes:[l,p,g,h,u],update(M){this.progress+=(this.target-this.progress)*Math.min(1,M*5.5),c.rotation.x=-(1-this.progress)*(Math.PI*.5),d.rotation.x=(1-this.progress)*(Math.PI*.5),this.collider.active=this.progress>.4},toggle(){this.isDown=!this.isDown,this.target=this.isDown?1:0}},m={type:"murphy",murphy:f,label:()=>f.isDown?"Fold Up Queen Murphy Bed":"Pull Down Queen Murphy Bed"};for(const M of f.hitMeshes)M.userData.interactable=m;for(const[M,A]of[[159,"Nightstand_East"],[254,"Nightstand_West"]]){U(t,M,M+19,4,23,1.5,18,o.oakLight,{...n,name:A}),U(t,M+1,M+3,0,4,2.5,4.5,o.oakLight),U(t,M+16,M+18,0,4,2.5,4.5,o.oakLight),U(t,M+1,M+3,0,4,15.5,17.5,o.oakLight),U(t,M+16,M+18,0,4,15.5,17.5,o.oakLight);const G=y(M+9.5),K=y(9.8),I=new xt(new ee(y(2.2),y(3.2),y(9.5),16),o.ceramicLamp);I.position.set(G,y(27.8),K),I.castShadow=!0,t.add(I);const F=new xt(new ee(y(4.2),y(5.6),y(8),20),o.lampShade);F.position.set(G,y(36),K),t.add(F)}U(t,134.6,148,5,25,100,144,o.oakLight,{...n,name:"Media_Console"});for(const[M,A]of[[136,102],[145,102],[136,141],[145,141]])U(t,M,M+1.8,0,5,A,A+1.8,o.oakLight);U(t,134.4,136.2,40,65,102,142,o.tvFrame,{name:"Smart_TV_Frame"}),U(t,136.2,136.5,41.2,63.8,103.2,140.8,o.tvScreen,{name:"Smart_TV_Screen",castShadow:!1});const S=new oe;S.name="Coastal_Accent_Chair",S.position.set(y(260),0,y(132)),S.rotation.y=-Math.PI*.68,U(S,-15,15,10,17,-14,14,o.sandFabric),U(S,-15,15,17,34,-14,-7,o.sandFabric),U(S,-16.5,-12.5,12,24,-13,13,o.sandFabric),U(S,12.5,16.5,12,24,-13,13,o.sandFabric),U(S,-7,7,17.5,27,-6.5,-2.5,o.coastalBlue);for(const[M,A]of[[-14,-12],[12,-12],[-14,10],[12,10]])U(S,M,M+2.2,0,10,A,A+2.2,o.oakLight);t.add(S),e.push({xMin:y(244),xMax:y(276),yMin:0,yMax:y(35),zMin:y(116),zMax:y(148),tag:"furniture"});const _=new oe;_.position.set(y(266),0,y(160));const v=new xt(new ee(y(10),y(10),y(1.4),24),o.oakLight);v.position.y=y(21),v.castShadow=!0,_.add(v);const T=new xt(new ee(y(2),y(5.5),y(20.5),16),o.whitewashWood);T.position.y=y(10.25),_.add(T),t.add(_),e.push({xMin:y(256),xMax:y(276),yMin:0,yMax:y(22),zMin:y(150),zMax:y(170),tag:"furniture"});const E=R.westWindows,b=new xt(new ee(y(.45),y(.45),y(E.zEnd-E.zStart+16),12),o.brass);b.rotation.x=Math.PI*.5,b.position.set(y(R.xWest-2.6),y(E.headIn+5.5),y((E.zStart+E.zEnd)*.5)),t.add(b),U(t,R.xWest-3.6,R.xWest-1.5,2,E.headIn+5,E.zStart-8,E.zStart+10,o.curtainSheer,{castShadow:!1}),U(t,R.xWest-3.6,R.xWest-1.5,2,E.headIn+5,E.zEnd-10,E.zEnd+8,o.curtainSheer,{castShadow:!1}),U(t,154,192,52,76,R.zNorth-1.4,R.zNorth-.3,o.oakLight,{name:"Art_Frame_Entry",castShadow:!1}),U(t,155.5,190.5,53.5,74.5,R.zNorth-1.6,R.zNorth-1.4,o.art1,{castShadow:!1});const L=new oe;L.name="Potted_Palm",L.position.set(y(272),0,y(174));const B=new xt(new ee(y(6.8),y(5.2),y(14),18),o.pottery);B.position.y=y(7),B.castShadow=!0,L.add(B);for(let M=0;M<8;M++){const A=M/8*Math.PI*2,G=new xt(new Wi(y(4.5),y(24),5),o.foliage);G.scale.set(1,1,.16),G.position.set(Math.cos(A)*y(6.5),y(24+M%3*4),Math.sin(A)*y(6.5)),G.rotation.z=-.55,G.rotation.y=-A,L.add(G)}return t.add(L),{furnitureGroup:t,furnitureColliders:e,murphyBed:f}}function F_(i){const t=new oe;t.name="MeasurementsAndScopeOverlay",t.visible=!1,i.add(t);const e=[],n=(c,l,h,u=3718648)=>{const d=new D(y(c[0]),y(c[1]),y(c[2])),p=new D(y(l[0]),y(l[1]),y(l[2])),g=new zo({color:u,depthTest:!1,transparent:!0,opacity:.92}),x=new we().setFromPoints([d,p]),f=new Bo(x,g);f.renderOrder=18,t.add(f);const m=new D().subVectors(p,d).normalize(),S=Math.abs(m.y)>.9?new D(1,0,0):new D(-m.z,0,m.x).normalize(),_=y(3.2);for(const E of[d,p]){const b=new we().setFromPoints([E.clone().addScaledVector(S,-_),E.clone().addScaledVector(S,_)]),L=new Bo(b,g);L.renderOrder=18,t.add(L)}const v=d.clone().add(p).multiplyScalar(.5);v.y+=y(4.5);const T=To(h,{border:`#${u.toString(16).padStart(6,"0")}`,fontSize:30,scaleFactor:.0024});T.position.copy(v),t.add(T)},s=(c,l,h,u,d,p,g,x)=>{const f=y(l-c),m=y(u-h),S=y(p-d),_=new re(f,m,S),v=new si({color:g,transparent:!0,opacity:.18,depthWrite:!1,side:Pe}),T=new xt(_,v);T.position.set(y((c+l)*.5),y((h+u)*.5),y((d+p)*.5)),T.renderOrder=15,t.add(T);const E=new M0(_),b=new a0(E,new zo({color:g,transparent:!0,opacity:.9}));if(b.position.copy(T.position),b.renderOrder=16,t.add(b),x){const L=To(x,{border:`#${g.toString(16).padStart(6,"0")}`,fontSize:28,scaleFactor:.0023});L.position.set(y((c+l)*.5),y(u+6),y((d+p)*.5)),t.add(L)}};n([0,128,-14],[R.xWest,128,-14],`23'-10" INSIDE (E–W, VIF)`,3718648),n([R.xWest+16,128,0],[R.xWest+16,128,R.zNorth],`15'-5 1/4" INSIDE (N–S, VIF)`,3718648),n([0,102,8],[R.xKitchenEnd,102,8],`9'-8 3/32" TO PANEL EDGE`,3462041),n([0,92,114],[R.xBathWest,92,114],`6'-1 1/4" BATH CLEAR`,2282478),n([R.xGuestEast,98,128],[R.xClosetWestIn,98,128],`4'-4 3/4" × 3'-7" GUEST CLOSET`,10980346),n([0,96,170],[R.xShowerWest,96,170],`4'-10" × 3'-3" SHOWER`,3718648),n([156,0,180],[156,R.ceilingIn,180],`~10'-1" CEILING (N3)`,16498468),n([R.entryDoor.xStart,92,R.zNorth+6],[R.entryDoor.xEnd,92,R.zNorth+6],'32" ENTRY',16020150);const r=R.necClearance;s(r.xMin,r.xMax,.5,r.yMax,r.zMin,r.zMax,16096779,'NEC 110.26 • 30"×36" CLEAR'),s(30.25,52.25,.5,34,108,134,440020,'22" CLEAR (21" MIN)'),s(129.5,134,.5,R.ceilingIn,95.5,99.75,15235577,"POST P1 (N11)"),s(129,134.5,R.ceilingIn-9,R.ceilingIn,0,R.zNorth,12616956,null);const a=new xt(new Rr(y(2.8),y(4.2),24),new si({color:16347926,side:Pe,depthTest:!1}));a.rotation.x=-Math.PI*.5,a.position.set(y(48),y(1),y(158)),a.renderOrder=22,t.add(a);const o=To('RELOCATED DRAIN (10" FROM W)',{border:"#f97316",fontSize:24,scaleFactor:.002});o.position.set(y(42),y(12),y(158)),t.add(o);for(const c of E_){const l=L_(c.tag);l.position.set(y(c.posIn.x),y(c.posIn.y),y(c.posIn.z)),l.userData.interactable={type:"scope",scopeItem:c,label:()=>`Inspect Tag #${c.tag}: ${c.title}`},t.add(l),e.push(l)}return{overlayGroup:t,scopePins:e}}const pl={type:"change"},Co={type:"start"},ml={type:"end"},rr=new br,gl=new In,z_=Math.cos(70*On.DEG2RAD);class _l extends ci{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:hi.ROTATE,MIDDLE:hi.DOLLY,RIGHT:hi.PAN},this.touches={ONE:ui.ROTATE,TWO:ui.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(N){N.addEventListener("keydown",Dt),this._domElementKeyEvents=N},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Dt),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(pl),n.update(),r=s.NONE},this.update=(function(){const N=new D,nt=new Gn().setFromUnitVectors(t.up,new D(0,1,0)),bt=nt.clone().invert(),O=new D,ct=new Gn,X=new D,at=2*Math.PI;return function(Zt=null){const ie=n.object.position;N.copy(ie).sub(n.target),N.applyQuaternion(nt),o.setFromVector3(N),n.autoRotate&&r===s.NONE&&G(M(Zt)),n.enableDamping?(o.theta+=c.theta*n.dampingFactor,o.phi+=c.phi*n.dampingFactor):(o.theta+=c.theta,o.phi+=c.phi);let le=n.minAzimuthAngle,xe=n.maxAzimuthAngle;isFinite(le)&&isFinite(xe)&&(le<-Math.PI?le+=at:le>Math.PI&&(le-=at),xe<-Math.PI?xe+=at:xe>Math.PI&&(xe-=at),le<=xe?o.theta=Math.max(le,Math.min(xe,o.theta)):o.theta=o.theta>(le+xe)/2?Math.max(le,o.theta):Math.min(xe,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor);let Qt=!1;if(n.zoomToCursor&&E||n.object.isOrthographicCamera)o.radius=Q(o.radius);else{const he=o.radius;o.radius=Q(o.radius*l),Qt=he!=o.radius}if(N.setFromSpherical(o),N.applyQuaternion(bt),ie.copy(n.target).add(N),n.object.lookAt(n.target),n.enableDamping===!0?(c.theta*=1-n.dampingFactor,c.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(c.set(0,0,0),h.set(0,0,0)),n.zoomToCursor&&E){let he=null;if(n.object.isPerspectiveCamera){const Ie=N.length();he=Q(Ie*l);const Vn=Ie-he;n.object.position.addScaledVector(v,Vn),n.object.updateMatrixWorld(),Qt=!!Vn}else if(n.object.isOrthographicCamera){const Ie=new D(T.x,T.y,0);Ie.unproject(n.object);const Vn=n.object.zoom;n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/l)),n.object.updateProjectionMatrix(),Qt=Vn!==n.object.zoom;const ws=new D(T.x,T.y,0);ws.unproject(n.object),n.object.position.sub(ws).add(Ie),n.object.updateMatrixWorld(),he=N.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;he!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(he).add(n.object.position):(rr.origin.copy(n.object.position),rr.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(rr.direction))<z_?t.lookAt(n.target):(gl.setFromNormalAndCoplanarPoint(n.object.up,n.target),rr.intersectPlane(gl,n.target))))}else if(n.object.isOrthographicCamera){const he=n.object.zoom;n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/l)),he!==n.object.zoom&&(n.object.updateProjectionMatrix(),Qt=!0)}return l=1,E=!1,Qt||O.distanceToSquared(n.object.position)>a||8*(1-ct.dot(n.object.quaternion))>a||X.distanceToSquared(n.target)>a?(n.dispatchEvent(pl),O.copy(n.object.position),ct.copy(n.object.quaternion),X.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",Gt),n.domElement.removeEventListener("pointerdown",zt),n.domElement.removeEventListener("pointercancel",P),n.domElement.removeEventListener("wheel",tt),n.domElement.removeEventListener("pointermove",$t),n.domElement.removeEventListener("pointerup",P),n.domElement.getRootNode().removeEventListener("keydown",rt,{capture:!0}),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",Dt),n._domElementKeyEvents=null)};const n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let r=s.NONE;const a=1e-6,o=new rl,c=new rl;let l=1;const h=new D,u=new ht,d=new ht,p=new ht,g=new ht,x=new ht,f=new ht,m=new ht,S=new ht,_=new ht,v=new D,T=new ht;let E=!1;const b=[],L={};let B=!1;function M(N){return N!==null?2*Math.PI/60*n.autoRotateSpeed*N:2*Math.PI/60/60*n.autoRotateSpeed}function A(N){const nt=Math.abs(N*.01);return Math.pow(.95,n.zoomSpeed*nt)}function G(N){c.theta-=N}function K(N){c.phi-=N}const I=(function(){const N=new D;return function(bt,O){N.setFromMatrixColumn(O,0),N.multiplyScalar(-bt),h.add(N)}})(),F=(function(){const N=new D;return function(bt,O){n.screenSpacePanning===!0?N.setFromMatrixColumn(O,1):(N.setFromMatrixColumn(O,0),N.crossVectors(n.object.up,N)),N.multiplyScalar(bt),h.add(N)}})(),k=(function(){const N=new D;return function(bt,O){const ct=n.domElement;if(n.object.isPerspectiveCamera){const X=n.object.position;N.copy(X).sub(n.target);let at=N.length();at*=Math.tan(n.object.fov/2*Math.PI/180),I(2*bt*at/ct.clientHeight,n.object.matrix),F(2*O*at/ct.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(I(bt*(n.object.right-n.object.left)/n.object.zoom/ct.clientWidth,n.object.matrix),F(O*(n.object.top-n.object.bottom)/n.object.zoom/ct.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function Y(N){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?l/=N:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function V(N){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?l*=N:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function J(N,nt){if(!n.zoomToCursor)return;E=!0;const bt=n.domElement.getBoundingClientRect(),O=N-bt.left,ct=nt-bt.top,X=bt.width,at=bt.height;T.x=O/X*2-1,T.y=-(ct/at)*2+1,v.set(T.x,T.y,1).unproject(n.object).sub(n.object.position).normalize()}function Q(N){return Math.max(n.minDistance,Math.min(n.maxDistance,N))}function it(N){u.set(N.clientX,N.clientY)}function ft(N){J(N.clientX,N.clientX),m.set(N.clientX,N.clientY)}function wt(N){g.set(N.clientX,N.clientY)}function H(N){d.set(N.clientX,N.clientY),p.subVectors(d,u).multiplyScalar(n.rotateSpeed);const nt=n.domElement;G(2*Math.PI*p.x/nt.clientHeight),K(2*Math.PI*p.y/nt.clientHeight),u.copy(d),n.update()}function et(N){S.set(N.clientX,N.clientY),_.subVectors(S,m),_.y>0?Y(A(_.y)):_.y<0&&V(A(_.y)),m.copy(S),n.update()}function _t(N){x.set(N.clientX,N.clientY),f.subVectors(x,g).multiplyScalar(n.panSpeed),k(f.x,f.y),g.copy(x),n.update()}function Tt(N){J(N.clientX,N.clientY),N.deltaY<0?V(A(N.deltaY)):N.deltaY>0&&Y(A(N.deltaY)),n.update()}function Mt(N){let nt=!1;switch(N.code){case n.keys.UP:N.ctrlKey||N.metaKey||N.shiftKey?K(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):k(0,n.keyPanSpeed),nt=!0;break;case n.keys.BOTTOM:N.ctrlKey||N.metaKey||N.shiftKey?K(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):k(0,-n.keyPanSpeed),nt=!0;break;case n.keys.LEFT:N.ctrlKey||N.metaKey||N.shiftKey?G(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):k(n.keyPanSpeed,0),nt=!0;break;case n.keys.RIGHT:N.ctrlKey||N.metaKey||N.shiftKey?G(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):k(-n.keyPanSpeed,0),nt=!0;break}nt&&(N.preventDefault(),n.update())}function lt(N){if(b.length===1)u.set(N.pageX,N.pageY);else{const nt=Et(N),bt=.5*(N.pageX+nt.x),O=.5*(N.pageY+nt.y);u.set(bt,O)}}function Ot(N){if(b.length===1)g.set(N.pageX,N.pageY);else{const nt=Et(N),bt=.5*(N.pageX+nt.x),O=.5*(N.pageY+nt.y);g.set(bt,O)}}function st(N){const nt=Et(N),bt=N.pageX-nt.x,O=N.pageY-nt.y,ct=Math.sqrt(bt*bt+O*O);m.set(0,ct)}function z(N){n.enableZoom&&st(N),n.enablePan&&Ot(N)}function Ft(N){n.enableZoom&&st(N),n.enableRotate&&lt(N)}function mt(N){if(b.length==1)d.set(N.pageX,N.pageY);else{const bt=Et(N),O=.5*(N.pageX+bt.x),ct=.5*(N.pageY+bt.y);d.set(O,ct)}p.subVectors(d,u).multiplyScalar(n.rotateSpeed);const nt=n.domElement;G(2*Math.PI*p.x/nt.clientHeight),K(2*Math.PI*p.y/nt.clientHeight),u.copy(d)}function Ct(N){if(b.length===1)x.set(N.pageX,N.pageY);else{const nt=Et(N),bt=.5*(N.pageX+nt.x),O=.5*(N.pageY+nt.y);x.set(bt,O)}f.subVectors(x,g).multiplyScalar(n.panSpeed),k(f.x,f.y),g.copy(x)}function At(N){const nt=Et(N),bt=N.pageX-nt.x,O=N.pageY-nt.y,ct=Math.sqrt(bt*bt+O*O);S.set(0,ct),_.set(0,Math.pow(S.y/m.y,n.zoomSpeed)),Y(_.y),m.copy(S);const X=(N.pageX+nt.x)*.5,at=(N.pageY+nt.y)*.5;J(X,at)}function Nt(N){n.enableZoom&&At(N),n.enablePan&&Ct(N)}function Rt(N){n.enableZoom&&At(N),n.enableRotate&&mt(N)}function zt(N){n.enabled!==!1&&(b.length===0&&(n.domElement.setPointerCapture(N.pointerId),n.domElement.addEventListener("pointermove",$t),n.domElement.addEventListener("pointerup",P)),!qt(N)&&(ut(N),N.pointerType==="touch"?pt(N):w(N)))}function $t(N){n.enabled!==!1&&(N.pointerType==="touch"?vt(N):$(N))}function P(N){switch(_e(N),b.length){case 0:n.domElement.releasePointerCapture(N.pointerId),n.domElement.removeEventListener("pointermove",$t),n.domElement.removeEventListener("pointerup",P),n.dispatchEvent(ml),r=s.NONE;break;case 1:const nt=b[0],bt=L[nt];pt({pointerId:nt,pageX:bt.x,pageY:bt.y});break}}function w(N){let nt;switch(N.button){case 0:nt=n.mouseButtons.LEFT;break;case 1:nt=n.mouseButtons.MIDDLE;break;case 2:nt=n.mouseButtons.RIGHT;break;default:nt=-1}switch(nt){case hi.DOLLY:if(n.enableZoom===!1)return;ft(N),r=s.DOLLY;break;case hi.ROTATE:if(N.ctrlKey||N.metaKey||N.shiftKey){if(n.enablePan===!1)return;wt(N),r=s.PAN}else{if(n.enableRotate===!1)return;it(N),r=s.ROTATE}break;case hi.PAN:if(N.ctrlKey||N.metaKey||N.shiftKey){if(n.enableRotate===!1)return;it(N),r=s.ROTATE}else{if(n.enablePan===!1)return;wt(N),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Co)}function $(N){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;H(N);break;case s.DOLLY:if(n.enableZoom===!1)return;et(N);break;case s.PAN:if(n.enablePan===!1)return;_t(N);break}}function tt(N){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(N.preventDefault(),n.dispatchEvent(Co),Tt(ot(N)),n.dispatchEvent(ml))}function ot(N){const nt=N.deltaMode,bt={clientX:N.clientX,clientY:N.clientY,deltaY:N.deltaY};switch(nt){case 1:bt.deltaY*=16;break;case 2:bt.deltaY*=100;break}return N.ctrlKey&&!B&&(bt.deltaY*=10),bt}function rt(N){N.key==="Control"&&(B=!0,n.domElement.getRootNode().addEventListener("keyup",kt,{passive:!0,capture:!0}))}function kt(N){N.key==="Control"&&(B=!1,n.domElement.getRootNode().removeEventListener("keyup",kt,{passive:!0,capture:!0}))}function Dt(N){n.enabled===!1||n.enablePan===!1||Mt(N)}function pt(N){switch(It(N),b.length){case 1:switch(n.touches.ONE){case ui.ROTATE:if(n.enableRotate===!1)return;lt(N),r=s.TOUCH_ROTATE;break;case ui.PAN:if(n.enablePan===!1)return;Ot(N),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case ui.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;z(N),r=s.TOUCH_DOLLY_PAN;break;case ui.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Ft(N),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Co)}function vt(N){switch(It(N),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;mt(N),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;Ct(N),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Nt(N),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Rt(N),n.update();break;default:r=s.NONE}}function Gt(N){n.enabled!==!1&&N.preventDefault()}function ut(N){b.push(N.pointerId)}function _e(N){delete L[N.pointerId];for(let nt=0;nt<b.length;nt++)if(b[nt]==N.pointerId){b.splice(nt,1);return}}function qt(N){for(let nt=0;nt<b.length;nt++)if(b[nt]==N.pointerId)return!0;return!1}function It(N){let nt=L[N.pointerId];nt===void 0&&(nt=new ht,L[N.pointerId]=nt),nt.set(N.pageX,N.pageY)}function Et(N){const nt=N.pointerId===b[0]?b[1]:b[0];return L[nt]}n.domElement.addEventListener("contextmenu",Gt),n.domElement.addEventListener("pointerdown",zt),n.domElement.addEventListener("pointercancel",P),n.domElement.addEventListener("wheel",tt,{passive:!1}),n.domElement.getRootNode().addEventListener("keydown",rt,{passive:!0,capture:!0}),this.update()}}class B_{constructor({camera:t,domElement:e,getActiveColliders:n,getInteractables:s,onInteract:r,onHoverChange:a,onPointerLockChange:o}){this.camera=t,this.domElement=e,this.getActiveColliders=n,this.getInteractables=s,this.onInteract=r,this.onHoverChange=a,this.onPointerLockChange=o,this.mode="walk",this.eyeStand=y(64),this.eyeCrouch=y(42),this.currentEye=this.eyeStand,this.isCrouching=!1,this.playerPos=new D(y(228),this.eyeStand,y(154)),this.playerRadius=y(10),this.yaw=.52,this.pitch=-.02,this.keys=new Set,this.touchMove={x:0,y:0},this.lookTouchId=null,this.lookTouchMoved=!1,this.lastTouch={x:0,y:0},this.isPointerLocked=!1,this.isDragging=!1,this.dragMoved=!1,this.lastMouse={x:0,y:0},this.raycaster=new t_,this.hoveredTarget=null,this.orbit=new _l(this.camera,this.domElement),this.orbit.enableDamping=!0,this.orbit.dampingFactor=.08,this.orbit.maxPolarAngle=Math.PI*.49,this.orbit.minDistance=1.5,this.orbit.maxDistance=48,this.orbit.target.set(y(R.widthIn*.5),y(24),y(R.depthIn*.5)),this.orbit.enabled=!1,this._bindCanvasEvents(),this._bindGlobalEvents(),this._syncWalkCamera()}setDomElement(t){this.domElement=t,this.orbit&&this.orbit.dispose(),this.orbit=new _l(this.camera,this.domElement),this.orbit.enableDamping=!0,this.orbit.dampingFactor=.08,this.orbit.maxPolarAngle=Math.PI*.49,this.orbit.minDistance=1.5,this.orbit.maxDistance=48,this.orbit.target.set(y(R.widthIn*.5),y(18),y(R.depthIn*.5)),this.orbit.enabled=this.mode!=="walk",this._bindCanvasEvents()}_isTextInput(t){if(!t)return!1;if(t.tagName==="TEXTAREA"||t.isContentEditable)return!0;if(t.tagName==="INPUT"){const e=(t.type||"").toLowerCase();return e==="text"||e==="search"||e==="email"||e==="password"||e==="url"||e==="number"}return!1}_bindGlobalEvents(){const t=n=>{if(this._isTextInput(n.target))return;const s=(n.key||"").toLowerCase();this.keys.add(n.code),s==="w"?this.keys.add("KeyW"):s==="a"?this.keys.add("KeyA"):s==="s"?this.keys.add("KeyS"):s==="d"&&this.keys.add("KeyD"),(n.code==="ArrowUp"||n.code==="ArrowDown"||n.code==="ArrowLeft"||n.code==="ArrowRight")&&n.preventDefault(),(n.code==="KeyC"||s==="c")&&this.mode==="walk"&&(this.isCrouching=!this.isCrouching),(n.code==="KeyE"||s==="e")&&this.hoveredTarget&&this.onInteract(this.hoveredTarget)},e=n=>{const s=(n.key||"").toLowerCase();this.keys.delete(n.code),s==="w"?this.keys.delete("KeyW"):s==="a"?this.keys.delete("KeyA"):s==="s"?this.keys.delete("KeyS"):s==="d"&&this.keys.delete("KeyD")};window.addEventListener("keydown",t,!0),window.addEventListener("keyup",e,!0),window.addEventListener("blur",()=>{this.keys.clear(),this.isDragging=!1}),document.addEventListener("pointerlockchange",()=>{this.isPointerLocked=document.pointerLockElement===this.domElement,this.onPointerLockChange&&this.onPointerLockChange(this.isPointerLocked)}),window.addEventListener("mousemove",n=>{if(this.mode!=="walk"){this._updateMouseHover(n);return}if(this.isPointerLocked)this.yaw-=n.movementX*.0022,this.pitch=On.clamp(this.pitch-n.movementY*.0022,-1.38,1.38);else if(this.isDragging){const s=n.clientX-this.lastMouse.x,r=n.clientY-this.lastMouse.y;Math.abs(s)+Math.abs(r)>3&&(this.dragMoved=!0),this.lastMouse={x:n.clientX,y:n.clientY};const a=.0038;this.yaw+=s*a,this.pitch=On.clamp(this.pitch+r*a,-1.38,1.38)}else this._updateMouseHover(n)}),window.addEventListener("mouseup",n=>{if(this.mode==="walk"&&!this.isPointerLocked&&this.isDragging&&(this.isDragging=!1,!this.dragMoved)){const s=this._raycastFromPointer(n);s?this.onInteract(s):this.requestPointerLock()}})}_bindCanvasEvents(){this.domElement.setAttribute("tabindex","0"),this.domElement.addEventListener("mousedown",e=>{if(document.activeElement&&document.activeElement!==this.domElement&&document.activeElement.blur&&document.activeElement.blur(),this.domElement.focus({preventScroll:!0}),this.mode==="walk"){if(this.isPointerLocked){e.button===0&&this.hoveredTarget&&this.onInteract(this.hoveredTarget);return}e.button===0&&(this.isDragging=!0,this.dragMoved=!1,this.lastMouse={x:e.clientX,y:e.clientY})}}),this.domElement.addEventListener("wheel",e=>{if(this.mode!=="walk")return;e.preventDefault();const n=new D(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),s=On.clamp(-e.deltaY*.0025,-.35,.35);this._moveWithCollision(n.x*s,n.z*s)},{passive:!1}),this.domElement.addEventListener("click",e=>{if(this.mode==="walk")return;const n=this._raycastFromPointer(e);n&&this.onInteract(n)}),this.domElement.addEventListener("touchstart",e=>{if(this.mode==="walk"&&this.lookTouchId===null&&e.changedTouches.length>0){const n=e.changedTouches[0];this.lookTouchId=n.identifier,this.lookTouchMoved=!1,this.lastTouch={x:n.clientX,y:n.clientY}}},{passive:!0}),this.domElement.addEventListener("touchmove",e=>{if(!(this.mode!=="walk"||this.lookTouchId===null)){for(const n of e.changedTouches)if(n.identifier===this.lookTouchId){const s=n.clientX-this.lastTouch.x,r=n.clientY-this.lastTouch.y;Math.abs(s)+Math.abs(r)>4&&(this.lookTouchMoved=!0),this.lastTouch={x:n.clientX,y:n.clientY};const a=.0052;this.yaw-=s*a,this.pitch=On.clamp(this.pitch-r*a,-1.38,1.38);break}}},{passive:!0});const t=e=>{if(this.lookTouchId!==null){for(const n of e.changedTouches)if(n.identifier===this.lookTouchId){if(this.mode==="walk"&&!this.lookTouchMoved){const s=this._raycastFromPointer(n);s&&this.onInteract(s)}this.lookTouchId=null;break}}};this.domElement.addEventListener("touchend",t,{passive:!0}),this.domElement.addEventListener("touchcancel",t,{passive:!0})}requestPointerLock(){if(this.mode==="walk"&&this.domElement.requestPointerLock)try{this.domElement.requestPointerLock()}catch{}}exitPointerLock(){document.pointerLockElement&&document.exitPointerLock()}setMode(t){if(this.mode===t)return;this.mode=t;const e=y(R.widthIn*.5),n=y(R.depthIn*.5);t==="walk"?(this.orbit.enabled=!1,this.camera.up.set(0,1,0),this._syncWalkCamera()):t==="dollhouse"?(this.exitPointerLock(),this.camera.up.set(0,1,0),this.orbit.enabled=!0,this.orbit.enableRotate=!0,this.orbit.target.set(e+.6,y(18),n),this.camera.position.set(e+5.2,10.8,n+7.2),this.orbit.update()):t==="plan"&&(this.exitPointerLock(),this.orbit.enabled=!0,this.orbit.enableRotate=!1,this.orbit.target.set(e,0,n),this.camera.position.set(e,11.2,n+.01),this.orbit.update())}teleportToIn(t,e,n=null){this.playerPos.set(y(t),this.currentEye,y(e)),n!==null&&(this.yaw=n),this.pitch=-.04,this.mode!=="walk"?this.setMode("walk"):this._syncWalkCamera()}_syncWalkCamera(){this.camera.position.copy(this.playerPos);const t=new an(this.pitch,this.yaw,0,"YXZ");this.camera.quaternion.setFromEuler(t)}_raycastFromNDC(t,e,n){const s=this.getInteractables();if(!s.length)return null;this.raycaster.setFromCamera(new ht(t,e),this.camera),this.raycaster.far=n;const r=this.raycaster.intersectObjects(s,!1);for(const a of r)if(a.object.visible&&a.object.userData.interactable){let o=a.object,c=!0;for(;o;){if(!o.visible){c=!1;break}o=o.parent}if(c)return a.object.userData.interactable}return null}_raycastFromPointer(t){const e=this.domElement.getBoundingClientRect(),n=(t.clientX-e.left)/e.width*2-1,s=-((t.clientY-e.top)/e.height)*2+1;return this._raycastFromNDC(n,s,this.mode==="walk"?3.8:30)}_updateMouseHover(t){const e=this._raycastFromPointer(t);e!==this.hoveredTarget&&(this.hoveredTarget=e,this.domElement.style.cursor=e?"pointer":this.mode==="walk"?"grab":"default",this.onHoverChange&&this.onHoverChange(e))}update(t){if(this.mode!=="walk"){const l=3.2*t,h=new D;this.camera.getWorldDirection(h),h.y=0,h.lengthSq()<1e-4&&h.set(0,0,-1),h.normalize();const u=new D(-h.z,0,h.x),d=new D;if((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&d.add(h),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&d.sub(h),this.keys.has("KeyD")&&d.add(u),this.keys.has("KeyA")&&d.sub(u),d.lengthSq()>0&&(d.normalize().multiplyScalar(l),this.camera.position.add(d),this.orbit.target.add(d)),this.mode==="dollhouse"&&(this.keys.has("ArrowLeft")||this.keys.has("ArrowRight"))){const p=(this.keys.has("ArrowLeft")?1:-1)*1.6*t,g=this.camera.position.clone().sub(this.orbit.target);g.applyAxisAngle(new D(0,1,0),p),this.camera.position.copy(this.orbit.target).add(g)}this.orbit.update();return}const n=this.playerPos.x>=0&&this.playerPos.x<=y(R.xShowerWest)&&this.playerPos.z>=y(R.zCurbNorth)&&this.playerPos.z<=y(R.zNorth)?y(.5):0,s=(this.isCrouching?this.eyeCrouch:this.eyeStand)+n;this.currentEye+=(s-this.currentEye)*Math.min(1,t*10);const r=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")?2.6:1.75;this.keys.has("ArrowLeft")&&(this.yaw+=r*t),this.keys.has("ArrowRight")&&(this.yaw-=r*t);const a=new D(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),o=new D(Math.cos(this.yaw),0,-Math.sin(this.yaw)),c=new D;if((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&c.add(a),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&c.sub(a),this.keys.has("KeyD")&&c.add(o),this.keys.has("KeyA")&&c.sub(o),(Math.abs(this.touchMove.x)>.05||Math.abs(this.touchMove.y)>.05)&&(c.addScaledVector(a,-this.touchMove.y),c.addScaledVector(o,this.touchMove.x)),c.lengthSq()>0){c.lengthSq()>1&&c.normalize();const l=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")?3.1:1.75,h=c.multiplyScalar(l*t);this._moveWithCollision(h.x,h.z)}if(this.playerPos.y=this.currentEye,this._syncWalkCamera(),this.isPointerLocked){const l=this._raycastFromNDC(0,0,3.4);l!==this.hoveredTarget&&(this.hoveredTarget=l,this.onHoverChange&&this.onHoverChange(l))}}_moveWithCollision(t,e){const n=this.getActiveColliders(),s=this.playerRadius;let r=this.playerPos.x+t;this._collidesAt(r,this.playerPos.z,s,n)||(this.playerPos.x=r);let a=this.playerPos.z+e;this._collidesAt(this.playerPos.x,a,s,n)||(this.playerPos.z=a)}_collidesAt(t,e,n,s){for(const r of s){if(r.active===!1||r.yMax<y(7)||r.yMin>y(74))continue;const a=Math.max(r.xMin,Math.min(t,r.xMax)),o=Math.max(r.zMin,Math.min(e,r.zMax)),c=t-a,l=e-o;if(c*c+l*l<n*n)return!0}return!1}}class k_{constructor(t,e){this.canvas=t,this.ctx=t.getContext("2d"),this.onTeleportIn=e,this.pad=14,this.scale=(t.width-this.pad*2)/(R.widthIn+20),this.ox=this.pad+10*this.scale,this.oz=this.pad+10*this.scale,this.canvas.addEventListener("click",n=>{const s=this.canvas.getBoundingClientRect(),r=(n.clientX-s.left)/s.width*this.canvas.width,a=(n.clientY-s.top)/s.height*this.canvas.height,o=(r-this.ox)/this.scale,c=(a-this.oz)/this.scale;o>4&&o<R.widthIn-4&&c>4&&c<R.depthIn+46&&this.onTeleportIn(o,c)})}px(t){return this.ox+t*this.scale}pz(t){return this.oz+t*this.scale}render(t,e,n){const s=this.ctx,r=this.canvas.width,a=this.canvas.height;s.clearRect(0,0,r,a),s.fillStyle="rgba(15, 23, 42, 0.88)",s.fillRect(0,0,r,a);const o=(x,f,m,S,_)=>{s.fillStyle=_,s.fillRect(this.px(x),this.pz(f),(m-x)*this.scale,(S-f)*this.scale)};o(0,0,R.widthIn,R.depthIn,"rgba(30, 41, 59, 0.95)"),o(0,0,R.xKitchenEnd,R.zBathSouthOut,"rgba(20, 83, 45, 0.22)"),o(0,R.zBathSouthIn,R.xBathWest,R.zCurbSouth,"rgba(14, 116, 144, 0.28)"),o(0,R.zCurbNorth,R.xShowerWest,R.zNorth,"rgba(2, 132, 199, 0.35)"),o(R.xGuestEast,R.zBathSouthIn,R.xClosetWestIn,R.zCurbSouth,"rgba(100, 116, 139, 0.25)"),o(R.xShowerWallOut,R.zCurbNorth,R.xClosetWestIn,R.zNorth,"rgba(100, 116, 139, 0.22)"),o(0,0,24,R.zBathSouthOut,"rgba(226, 232, 240, 0.2)"),o(0,0,R.xKitchenEnd,24,"rgba(226, 232, 240, 0.2)"),o(52.25,106.25,73.25,136.25,"rgba(226, 232, 240, 0.28)"),s.strokeStyle="#cbd5e1",s.lineWidth=2,s.strokeRect(this.px(0),this.pz(0),R.widthIn*this.scale,R.depthIn*this.scale);const c=(x,f,m,S,_="#cbd5e1",v=1.8)=>{s.strokeStyle=_,s.lineWidth=v,s.beginPath(),s.moveTo(this.px(x),this.pz(f)),s.lineTo(this.px(m),this.pz(S)),s.stroke()};c(0,97.5,R.xClosetWestOut,97.5),c(R.xBathWest+1.75,97.5,R.xBathWest+1.75,144.5),c(R.xShowerWest+2,144.5,R.xShowerWest+2,R.zNorth),c(0,144.5,R.xClosetWestIn,144.5,"#94a3b8",1.4),c(R.xClosetWestIn+2,97.5,R.xClosetWestIn+2,R.zNorth),c(0,R.eastWindow.zStart,0,R.eastWindow.zEnd,"#38bdf8",3.2),c(R.xWest,R.westWindows.zStart,R.xWest,R.westWindows.zEnd,"#38bdf8",3.2);const l=x=>{const f=n.find(m=>m.id===x);return f&&f.isOpen?"#4ade80":"#f59e0b"};c(R.entryDoor.xStart,R.zNorth,R.entryDoor.xEnd,R.zNorth,l("entry"),3.4),c(R.bathPocketDoor.xStart,97.5,R.bathPocketDoor.xEnd,97.5,l("bath_pocket"),3.2),c(R.guestBifoldDoor.xStart,97.5,R.guestBifoldDoor.xEnd,97.5,l("guest_bifold"),3.2),c(R.xClosetWestIn+2,R.ownerPocketDoor.zStart,R.xClosetWestIn+2,R.ownerPocketDoor.zEnd,l("owner_pocket"),3.2),s.fillStyle="rgba(226, 232, 240, 0.78)",s.font="600 8.5px -apple-system, BlinkMacSystemFont, sans-serif",s.textAlign="center",s.fillText("KITCHEN",this.px(62),this.pz(56)),s.fillText("MAIN ROOM",this.px(210),this.pz(94)),s.fillText("BATH",this.px(36),this.pz(124)),s.fillText("SHOWER",this.px(29),this.pz(168)),s.fillText("GUEST",this.px(103),this.pz(124)),s.fillText("OWNER",this.px(98),this.pz(168)),s.fillStyle="#94a3b8",s.font="700 8px -apple-system, sans-serif",s.fillText("S (RANGE)",r*.5,10),s.fillText("N (ENTRY)",r*.5,a-4);const h=this.px(t.x/vs),u=this.pz(t.z/vs),d=-Math.sin(e),p=-Math.cos(e),g=Math.atan2(p,d);s.fillStyle="rgba(56, 189, 248, 0.28)",s.beginPath(),s.moveTo(h,u),s.arc(h,u,24,g-.55,g+.55),s.closePath(),s.fill(),s.fillStyle="#38bdf8",s.beginPath(),s.arc(h,u,4.2,0,Math.PI*2),s.fill(),s.strokeStyle="#ffffff",s.lineWidth=1.5,s.stroke()}}class gh{constructor(t){this.domElement=t,this.ctx=t.getContext("2d",{alpha:!1}),this.isSoftware3D=!0,this._fbCanvas=document.createElement("canvas"),this._fbCtx=this._fbCanvas.getContext("2d",{alpha:!1}),this._imgData=null,this._colorBuf=null,this._zBuf=null,this._fbW=1,this._fbH=1,this.width=window.innerWidth,this.height=window.innerHeight,this.pixelRatio=1,this._viewMat=new ne,this._projMat=new ne,this._mvMat=new ne,this._vA=new D,this._vB=new D,this._vC=new D,this._wA=new D,this._wB=new D,this._wC=new D,this._e1=new D,this._e2=new D,this._n=new D,this._sunDir=new D(.66,.64,.39).normalize(),this._fillDir=new D(-.55,.52,-.45).normalize(),this._texCache=new WeakMap,this._skyRowCache=null}setPixelRatio(t){this.pixelRatio=Math.min(t||1,1.5)}setSize(t,e){this.width=Math.max(1,t),this.height=Math.max(1,e),this.domElement.width=Math.max(1,Math.floor(this.width*this.pixelRatio)),this.domElement.height=Math.max(1,Math.floor(this.height*this.pixelRatio)),this.domElement.style.width=`${this.width}px`,this.domElement.style.height=`${this.height}px`;const n=Math.max(this.width,this.height),s=Math.min(1,620/n);this._fbW=Math.max(120,Math.floor(this.width*s)),this._fbH=Math.max(120,Math.floor(this.height*s)),this._fbCanvas.width=this._fbW,this._fbCanvas.height=this._fbH,this._imgData=this._fbCtx.createImageData(this._fbW,this._fbH),this._colorBuf=new Uint32Array(this._imgData.data.buffer),this._zBuf=new Float32Array(this._fbW*this._fbH),this._buildSkyCache()}_buildSkyCache(){this._skyRowCache=new Uint32Array(this._fbH);for(let t=0;t<this._fbH;t++){const e=t/Math.max(1,this._fbH-1),n=Math.round(126+e*88),s=Math.round(188+e*48),r=Math.round(224+e*20);this._skyRowCache[t]=255<<24|r<<16|s<<8|n}}_getTextureData(t){if(!t)return null;if(this._texCache.has(t))return this._texCache.get(t);const e=this._buildCpuTexture(t.name||"",t.repeat?t.repeat.x:1,t.repeat?t.repeat.y:1);return this._texCache.set(t,e),e}_buildCpuTexture(t,e,n){const a=new Uint8ClampedArray(65536),o=(c,l,h,u,d)=>{const p=l*128+c<<2;a[p]=h,a[p+1]=u,a[p+2]=d,a[p+3]=255};if(t==="drywall"){for(let c=0;c<128;c++)for(let l=0;l<128;l++){const h=(l*37+c*17&7)-3;o(l,c,244+h,243+h,239+h)}return{w:128,h:128,data:a,repX:e,repY:n}}if(t==="plank"){for(let l=0;l<128;l++){const h=l/16|0,u=l%16,d=h*47%128;for(let p=0;p<128;p++)if(u===0||p===d)o(p,l,186,174,158);else{const g=(h*13+(p>=d?5:0))%14-7,x=Math.sin(l*1.9+p*.14+h)*6+Math.cos(p*.08+l*.7)*4,f=Math.min(245,Math.max(170,224+g+x|0)),m=Math.min(238,Math.max(162,211+g+x|0)),S=Math.min(225,Math.max(145,192+g+x|0));o(p,l,f,m,S)}}return{w:128,h:128,data:a,repX:e,repY:n}}if(t==="quartz"){for(let c=0;c<128;c++)for(let l=0;l<128;l++){const u=Math.abs(Math.sin(l*.09+c*.06+Math.sin(c*.05)*2.5))<.08?22:0;o(l,c,246-u,246-u,243-u)}return{w:128,h:128,data:a,repX:e,repY:n}}if(t==="shower_wall"){for(let h=0;h<128;h++){const u=h/16|0,d=h%16,p=(u&1)*16;for(let g=0;g<128;g++){const x=(g+p)%32;if(d===0||x===0)o(g,h,204,210,216);else{const f=245+(u*3+((g+p)/32|0))%6;o(g,h,f,f+2,Math.min(255,f+4))}}}return{w:128,h:128,data:a,repX:e,repY:n}}if(t==="shower_floor"){for(let l=0;l<128;l++)for(let h=0;h<128;h++)if(h%8===0||l%8===0)o(h,l,185,194,200);else{const u=226+((h/8|0)*7+(l/8|0)*11)%16;o(h,l,u,u+3,Math.min(255,u+5))}return{w:128,h:128,data:a,repX:e,repY:n}}if(t==="rug"){for(let c=0;c<128;c++)for(let l=0;l<128;l++){const h=Math.min(l,c,127-l,127-c);if(h>=5&&h<=10)o(l,c,108,149,163);else{const u=l+c&1?6:-6;o(l,c,224+u,214+u,196+u)}}return{w:128,h:128,data:a,repX:e,repY:n}}if(t==="art0"||t==="art1"){for(let c=0;c<128;c++){const l=c/128;for(let h=0;h<128;h++)if(l<.56){const u=l/.56;t==="art0"?o(h,c,140+u*90|0,196+u*46|0,224+u*22|0):o(h,c,242-u*20|0,184+u*38|0,142+u*68|0)}else if(l<.8){const u=(l-.56)/.24;o(h,c,44+u*110|0,128+u*84|0,152+u*62|0)}else l<.84?o(h,c,248,250,252):o(h,c,232,220,198)}return{w:128,h:128,data:a,repX:e,repY:n}}for(let c=0;c<128;c++)for(let l=0;l<128;l++)o(l,c,236,236,234);return{w:128,h:128,data:a,repX:e,repY:n}}_clipNear(t,e){const n=[],s=t.length;if(s<3)return n;const r=-e;let a=t[s-1],o=a.z<=r;for(let c=0;c<s;c++){const l=t[c],h=l.z<=r;if(h!==o){const u=(r-a.z)/(l.z-a.z);n.push({x:a.x+(l.x-a.x)*u,y:a.y+(l.y-a.y)*u,z:r,u:a.u+(l.u-a.u)*u,v:a.v+(l.v-a.v)*u})}h&&n.push(l),a=l,o=h}return n}render(t,e){const n=this._fbW,s=this._fbH,r=this._colorBuf,a=this._zBuf;a.fill(0);for(let _=0;_<s;_++)r.fill(this._skyRowCache[_],_*n,(_+1)*n);t.updateMatrixWorld(!1),e.updateMatrixWorld(!1),this._viewMat.copy(e.matrixWorldInverse),this._projMat.copy(e.projectionMatrix);const o=Math.max(e.near||.06,.06),c=this._projMat.elements,l=n*.5,h=s*.5;let u=0,d=0;t.traverse(_=>{_.isPointLight&&(d++,_.intensity>.05&&u++)});const p=d>0?.68+.32*(u/d):1,g=[],x=[],f=[],m=_=>{if(!_.visible)return;if(_.isMesh&&_.geometry&&_.material&&_.material.visible!==!1){const T=Array.isArray(_.material)?_.material[0]:_.material;T.transparent&&T.opacity<.96?g.push(_):this._rasterizeMesh(_,T,!1,o,l,h,c,p)}else(_.isLine||_.isLineSegments)&&_.geometry&&_.material?x.push(_):_.isSprite&&_.material&&_.material.map&&f.push(_);const v=_.children;for(let T=0;T<v.length;T++)m(v[T])};m(t);for(let _=1;_<s-1;_++){const v=_*n;for(let T=1;T<n-1;T++){const E=v+T,b=a[E];if(b<=0)continue;const L=Math.abs(b-a[E+1])+Math.abs(b-a[E-1]),B=Math.abs(b-a[E+n])+Math.abs(b-a[E-n]),M=(L+B)/b;if(M>.055){const A=M>.14?.78:.88,G=r[E],K=(G&255)*A|0,I=(G>>8&255)*A|0,F=(G>>16&255)*A|0;r[E]=255<<24|F<<16|I<<8|K}}}for(let _=0;_<g.length;_++){const v=g[_],T=Array.isArray(v.material)?v.material[0]:v.material;this._rasterizeMesh(v,T,!0,o,l,h,c,p)}this._fbCtx.putImageData(this._imgData,0,0);const S=this.ctx;if(S.imageSmoothingEnabled=!0,S.imageSmoothingQuality="high",S.drawImage(this._fbCanvas,0,0,this.domElement.width,this.domElement.height),x.length||f.length){const _=this.domElement.width*.5,v=this.domElement.height*.5;for(let T=0;T<x.length;T++)this._drawLine2D(S,x[T],o,_,v,c);for(let T=0;T<f.length;T++)this._drawSprite2D(S,f[T],o,_,v,c)}}_rasterizeMesh(t,e,n,s,r,a,o,c){const l=t.geometry,h=l.attributes.position;if(!h)return;const u=l.attributes.uv,d=t.matrixWorld;this._mvMat.multiplyMatrices(this._viewMat,d),l.boundingSphere||l.computeBoundingSphere();const p=l.boundingSphere;if(p){const F=this._mvMat.elements,k=p.center.x,Y=p.center.y,V=p.center.z,J=F[2]*k+F[6]*Y+F[10]*V+F[14],Q=Math.max(t.scale.x,t.scale.y,t.scale.z);if(J-p.radius*Q*1.4>-s)return}const g=e.color||new jt(16777215),x=e.map?this._getTextureData(e.map):null,f=e.side===Pe||n,m=!!(e.emissive&&e.emissive.r+e.emissive.g+e.emissive.b>.05&&e.emissiveIntensity>.3),S=!!(t.parent&&t.parent.name==="ExteriorEnvironment"),_=n?e.opacity:1,v=l.index,T=v?v.count/3:h.count/3,E=this._vA,b=this._vB,L=this._vC,B=this._wA,M=this._wB,A=this._wC,G=this._e1,K=this._e2,I=this._n;for(let F=0;F<T;F++){const k=v?v.getX(F*3):F*3,Y=v?v.getX(F*3+1):F*3+1,V=v?v.getX(F*3+2):F*3+2;if(E.fromBufferAttribute(h,k).applyMatrix4(this._mvMat),b.fromBufferAttribute(h,Y).applyMatrix4(this._mvMat),L.fromBufferAttribute(h,V).applyMatrix4(this._mvMat),E.z>-s&&b.z>-s&&L.z>-s||(G.subVectors(b,E),K.subVectors(L,E),I.crossVectors(G,K),!f&&I.dot(E)>=0))continue;B.fromBufferAttribute(h,k).applyMatrix4(d),M.fromBufferAttribute(h,Y).applyMatrix4(d),A.fromBufferAttribute(h,V).applyMatrix4(d),G.subVectors(M,B),K.subVectors(A,B),I.crossVectors(G,K).normalize();let J;if(m)J=1.25;else{const lt=Math.max(0,I.dot(this._sunDir)),Ot=Math.max(0,I.dot(this._fillDir)),z=.56+(.08*I.y+.07*I.x-.06*I.z)+lt*.24+Ot*.1,Ft=t.name.startsWith("Wall_")||t.name.startsWith("Partition_")?.84:.9;J=Math.min(Ft,Math.max(.32,z)*(S?1:c))}const Q=u?u.getX(k):0,it=u?u.getY(k):0,ft=u?u.getX(Y):0,wt=u?u.getY(Y):0,H=u?u.getX(V):0,et=u?u.getY(V):0,_t=[{x:E.x,y:E.y,z:E.z,u:Q,v:it},{x:b.x,y:b.y,z:b.z,u:ft,v:wt},{x:L.x,y:L.y,z:L.z,u:H,v:et}],Tt=E.z>-s||b.z>-s||L.z>-s?this._clipNear(_t,s):_t;if(Tt.length<3)continue;const Mt=new Array(Tt.length);for(let lt=0;lt<Tt.length;lt++){const Ot=Tt[lt],st=1/-Ot.z;Mt[lt]={sx:((o[0]*Ot.x+o[8]*Ot.z)*st+1)*r,sy:(1-(o[5]*Ot.y+o[9]*Ot.z)*st)*a,invZ:st,uoz:Ot.u*st,voz:Ot.v*st}}for(let lt=1;lt<Mt.length-1;lt++)this._drawTriZ(Mt[0],Mt[lt],Mt[lt+1],g,J,x,n,_)}}_drawTriZ(t,e,n,s,r,a,o,c){const l=this._fbW,h=this._fbH,u=(e.sx-t.sx)*(n.sy-t.sy)-(n.sx-t.sx)*(e.sy-t.sy);if(Math.abs(u)<.05)return;let d=t,p=e,g=n,x=1/u;u<0&&(p=n,g=e,x=-x);const f=Math.max(0,Math.floor(Math.min(d.sx,p.sx,g.sx))),m=Math.min(l-1,Math.ceil(Math.max(d.sx,p.sx,g.sx))),S=Math.max(0,Math.floor(Math.min(d.sy,p.sy,g.sy))),_=Math.min(h-1,Math.ceil(Math.max(d.sy,p.sy,g.sy)));if(f>m||S>_)return;const v=this._colorBuf,T=this._zBuf,E=p.sy-g.sy,b=g.sx-p.sx,L=g.sy-d.sy,B=d.sx-g.sx,M=d.sy-p.sy,A=p.sx-d.sx,G=f+.5,K=S+.5;let I=(g.sx-p.sx)*(K-p.sy)-(g.sy-p.sy)*(G-p.sx),F=(d.sx-g.sx)*(K-g.sy)-(d.sy-g.sy)*(G-g.sx),k=(p.sx-d.sx)*(K-d.sy)-(p.sy-d.sy)*(G-d.sx);const Y=s.r*r,V=s.g*r,J=s.b*r,Q=Math.min(255,Math.max(0,Y*255|0)),it=Math.min(255,Math.max(0,V*255|0)),ft=Math.min(255,Math.max(0,J*255|0)),wt=255<<24|ft<<16|it<<8|Q,H=1-c;for(let et=S;et<=_;et++){let _t=I,Tt=F,Mt=k,lt=et*l+f;for(let Ot=f;Ot<=m;Ot++,lt++){if(_t>=0&&Tt>=0&&Mt>=0){const st=_t*x,z=Tt*x,Ft=1-st-z,mt=st*d.invZ+z*p.invZ+Ft*g.invZ;if(mt>T[lt])if(o){const Ct=v[lt],At=Ct&255,Nt=Ct>>8&255,Rt=Ct>>16&255,zt=Q*c+At*H|0,$t=it*c+Nt*H|0,P=ft*c+Rt*H|0;v[lt]=255<<24|P<<16|$t<<8|zt}else if(T[lt]=mt,a){const Ct=1/mt,At=(st*d.uoz+z*p.uoz+Ft*g.uoz)*Ct*a.repX,Nt=(1-(st*d.voz+z*p.voz+Ft*g.voz)*Ct)*a.repY,Rt=(At%1+1)%1*a.w|0,$t=((Nt%1+1)%1*a.h|0)*a.w+Rt<<2,P=a.data,w=Math.min(255,P[$t]*Y|0),$=Math.min(255,P[$t+1]*V|0),tt=Math.min(255,P[$t+2]*J|0);v[lt]=255<<24|tt<<16|$<<8|w}else v[lt]=wt}_t+=E,Tt+=L,Mt+=M}I+=b,F+=B,k+=A}}_drawLine2D(t,e,n,s,r,a){const o=e.geometry.attributes.position;if(!o||o.count<2)return;this._mvMat.multiplyMatrices(this._viewMat,e.matrixWorld),t.strokeStyle=e.material.color?`#${e.material.color.getHexString()}`:"#38bdf8",t.lineWidth=1.8*this.pixelRatio;const c=e.isLineSegments?2:1;for(let l=0;l<o.count-1;l+=c){if(this._vA.fromBufferAttribute(o,l).applyMatrix4(this._mvMat),this._vB.fromBufferAttribute(o,l+1).applyMatrix4(this._mvMat),this._vA.z>-n&&this._vB.z>-n)continue;let h={x:this._vA.x,y:this._vA.y,z:this._vA.z},u={x:this._vB.x,y:this._vB.y,z:this._vB.z};if(h.z>-n){const f=(-n-u.z)/(h.z-u.z);h={x:u.x+(h.x-u.x)*f,y:u.y+(h.y-u.y)*f,z:-n}}else if(u.z>-n){const f=(-n-h.z)/(u.z-h.z);u={x:h.x+(u.x-h.x)*f,y:h.y+(u.y-h.y)*f,z:-n}}const d=(a[0]*h.x/-h.z+1)*s,p=(1-a[5]*h.y/-h.z)*r,g=(a[0]*u.x/-u.z+1)*s,x=(1-a[5]*u.y/-u.z)*r;t.beginPath(),t.moveTo(d,p),t.lineTo(g,x),t.stroke()}}_drawSprite2D(t,e,n,s,r,a){const o=e.material.map.image;if(!o||(this._vA.set(0,0,0).applyMatrix4(e.matrixWorld).applyMatrix4(this._viewMat),this._vA.z>-n))return;const c=1/-this._vA.z,l=(a[0]*this._vA.x*c+1)*s,h=(1-a[5]*this._vA.y*c)*r,u=Math.min(260*this.pixelRatio,e.scale.x*a[0]*c*s),d=Math.min(120*this.pixelRatio,e.scale.y*a[5]*c*r);u<4||d<4||t.drawImage(o,l-u*.5,h-d*.5,u,d)}}const ys=/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||window.innerWidth<=820;if(window.innerWidth<=820){const i=document.getElementById("control-drawer"),t=document.getElementById("btn-collapse");i&&!i.classList.contains("collapsed")&&(i.classList.add("collapsed"),t&&(t.textContent="+"))}const G_=i=>{let t=document.getElementById("webgl-error-banner");t||(t=document.createElement("div"),t.id="webgl-error-banner",t.style.cssText="position:fixed;top:76px;left:12px;right:12px;z-index:999;background:rgba(127,29,29,0.95);color:#fff;padding:12px 14px;border-radius:12px;border:1px solid #f87171;font:500 12.5px/1.45 -apple-system,sans-serif;white-space:pre-line;",document.body.appendChild(t)),t.textContent=i};window.addEventListener("error",i=>G_(`3D Render Error: ${i.message||"Unknown error"}`));const W_=new URLSearchParams(window.location.search).get("software")==="1",H_=document.getElementById("scene-canvas");function V_(){try{const i=document.createElement("canvas");i.width=4,i.height=4;const t=i.getContext("webgl2",{antialias:!1,failIfMajorPerformanceCaveat:!1});if(!t||t.isContextLost())return!1;t.clearColor(.2,.6,.8,1),t.clear(t.COLOR_BUFFER_BIT);const e=new Uint8Array(4);t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,e);const n=!t.isContextLost()&&e[3]>200&&e[2]>150,s=t.getExtension("WEBGL_lose_context");return s&&s.loseContext(),n}catch{return!1}}function X_(i){if(!W_&&V_())try{const e=new ta({canvas:i,antialias:!ys,powerPreference:ys?"default":"high-performance",failIfMajorPerformanceCaveat:!1});if(e.getContext()&&!e.getContext().isContextLost())return e.shadowMap.enabled=!0,e.shadowMap.type=Tl,e.toneMapping=Cl,e.toneMappingExposure=1.08,e}catch{}const t=i.cloneNode(!1);return i.replaceWith(t),new gh(t)}let He=X_(H_),Fi=He.domElement;He.setPixelRatio(Math.min(window.devicePixelRatio||1,ys?1.5:2));He.setSize(window.innerWidth,window.innerHeight);function _h(){if(He.isSoftware3D)return;const i=Fi.cloneNode(!1);Fi.replaceWith(i),He=new gh(i),Fi=He.domElement,He.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),He.setSize(window.innerWidth,window.innerHeight),typeof Le<"u"&&Le.setDomElement&&Le.setDomElement(Fi)}He.isSoftware3D||Fi.addEventListener("webglcontextlost",i=>{i.preventDefault(),_h()});const cn=new _r;cn.background=new jt(10211560);cn.fog=new ea(10211560,55,195);const yr=new We(62,window.innerWidth/window.innerHeight,.06,260),Y_=new k0(15661311,14207928,.85);cn.add(Y_);const ln=new ph(16774368,1.55);ln.position.set(16,12,4);ln.castShadow=!0;ln.shadow.mapSize.set(ys?1024:2048,ys?1024:2048);ln.shadow.camera.near=1;ln.shadow.camera.far=40;ln.shadow.camera.left=-10;ln.shadow.camera.right=10;ln.shadow.camera.top=10;ln.shadow.camera.bottom=-10;ln.shadow.bias=-5e-4;cn.add(ln);const xh=new ph(14282751,.45);xh.position.set(-10,8,-5);cn.add(xh);const ye=I_(cn),tn=U_(cn,ye.ceilingGroup),en=O_(cn),zi=F_(cn),ge={showFurniture:!0,showFixtures:!0,whiteboxMode:!1,showCeiling:!0,userCeilingPref:!0,showOverlay:!1},as=new Map,q_=new dt({color:16053751,roughness:.9,metalness:0}),K_=new dt({color:14870252,roughness:.92,metalness:0}),j_=new dt({color:14015717,roughness:.85,metalness:0}),Z_=new dt({color:13363446,transparent:!0,opacity:.22,roughness:.1,depthWrite:!1});function $_(i){ge.whiteboxMode=i;const t=[ye.archGroup,ye.ceilingGroup,tn.fixturesGroup,en.furnitureGroup];for(const e of t)e.traverse(n=>{if(n.isMesh)if(i){as.has(n)||as.set(n,n.material);const s=as.get(n);s&&s.transparent?n.material=Z_:n.name.startsWith("Floor_")||n.name.startsWith("Shower_Pan")?n.material=K_:e===tn.fixturesGroup||e===en.furnitureGroup?n.material=j_:n.material=q_}else as.has(n)&&(n.material=as.get(n))})}function J_(){const i=[...ye.wallColliders];return ge.showFixtures&&i.push(...tn.fixtureColliders),ge.showFurniture&&i.push(...en.furnitureColliders),i}function Q_(){const i=[];for(const t of ye.interactiveDoors)i.push(...t.hitMeshes);if(ge.showFurniture&&en.murphyBed&&i.push(...en.murphyBed.hitMeshes),ge.showFixtures)for(const t of tn.interactiveSwitches)i.push(t.hitbox);return ge.showOverlay&&i.push(...zi.scopePins),i}const Vo=document.getElementById("crosshair"),xl=document.getElementById("interact-prompt"),tx=document.getElementById("interact-text"),fa=document.getElementById("scope-card"),ex=document.getElementById("scope-card-badge"),nx=document.getElementById("scope-card-title"),ix=document.getElementById("scope-card-body");function sx(i){if(i){if(i.type==="door")i.door.toggle(),Ss(),cr(i);else if(i.type==="murphy")i.murphy.toggle(),pa(),cr(i);else if(i.type==="switch")i.sw.toggle(),Lr(),cr(i);else if(i.type==="scope"){const t=i.scopeItem;ex.textContent=`TAG #${t.tag}`,nx.textContent=t.title,ix.textContent=t.summary,fa.classList.remove("hidden")}}}function cr(i){i?(Vo.classList.add("interactive"),tx.textContent=typeof i.label=="function"?i.label():"Interact",xl.classList.remove("hidden")):(Vo.classList.remove("interactive"),xl.classList.add("hidden"))}const Le=new B_({camera:yr,domElement:Fi,getActiveColliders:J_,getInteractables:Q_,onInteract:sx,onHoverChange:cr,onPointerLockChange:()=>{}}),rx=new k_(document.getElementById("minimap-canvas"),(i,t)=>{Le.teleportToIn(i,t),Hi("walk")}),vh=document.querySelectorAll(".mode-btn"),vl=document.getElementById("toggle-furniture"),yl=document.getElementById("toggle-fixtures"),Ml=document.getElementById("toggle-whitebox"),Xo=document.getElementById("toggle-ceiling"),fs=document.getElementById("toggle-overlay"),Dn=document.getElementById("mobile-joystick"),Sl=document.getElementById("mobile-joystick-knob"),yh="ontouchstart"in window||navigator.maxTouchPoints>0;function Mh(){Dn&&Dn.classList.toggle("visible",yh&&Le.mode==="walk")}if(Dn&&yh){let i=null;const t=38,e=(s,r)=>{const a=Dn.getBoundingClientRect(),o=a.left+a.width*.5,c=a.top+a.height*.5;let l=s-o,h=r-c;const u=Math.hypot(l,h);u>t&&(l=l/u*t,h=h/u*t),Sl.style.transform=`translate(${l}px, ${h}px)`,Le.touchMove.x=l/t,Le.touchMove.y=h/t};Dn.addEventListener("touchstart",s=>{if(s.stopPropagation(),i===null&&s.changedTouches.length>0){const r=s.changedTouches[0];i=r.identifier,e(r.clientX,r.clientY)}},{passive:!0}),Dn.addEventListener("touchmove",s=>{s.stopPropagation();for(const r of s.changedTouches)if(r.identifier===i){e(r.clientX,r.clientY);break}},{passive:!0});const n=s=>{for(const r of s.changedTouches)if(r.identifier===i){i=null,Le.touchMove.x=0,Le.touchMove.y=0,Sl.style.transform="translate(0px, 0px)";break}};Dn.addEventListener("touchend",n,{passive:!0}),Dn.addEventListener("touchcancel",n,{passive:!0})}function Hi(i){Le.setMode(i),vh.forEach(t=>t.classList.toggle("active",t.dataset.mode===i)),Vo.classList.toggle("hidden",i!=="walk"),Mh(),i==="walk"?ge.showCeiling=ge.userCeilingPref:ge.showCeiling=!1,ye.ceilingGroup.visible=ge.showCeiling,Xo.checked=ge.showCeiling}vh.forEach(i=>{i.addEventListener("click",()=>Hi(i.dataset.mode))});vl.addEventListener("change",()=>{ge.showFurniture=vl.checked,en.furnitureGroup.visible=ge.showFurniture});yl.addEventListener("change",()=>{ge.showFixtures=yl.checked,tn.fixturesGroup.visible=ge.showFixtures,tn.ceilingFixturesGroup.visible=ge.showFixtures});Ml.addEventListener("change",()=>{$_(Ml.checked)});Xo.addEventListener("change",()=>{ge.showCeiling=Xo.checked,Le.mode==="walk"&&(ge.userCeilingPref=ge.showCeiling),ye.ceilingGroup.visible=ge.showCeiling});fs.addEventListener("change",()=>{ge.showOverlay=fs.checked,zi.overlayGroup.visible=ge.showOverlay,ge.showOverlay||fa.classList.add("hidden")});document.getElementById("scope-card-close").addEventListener("click",()=>{fa.classList.add("hidden")});const wl=document.getElementById("control-drawer"),Sh=document.getElementById("btn-collapse");function wh(){wl.classList.toggle("collapsed"),Sh.textContent=wl.classList.contains("collapsed")?"+":"−"}Sh.addEventListener("click",wh);Mh();const ox=document.getElementById("room-buttons");for(const i of Ho){const t=document.createElement("button");t.className="chip-btn",t.textContent=i.name,t.addEventListener("click",()=>{if(i.id==="bath"){const e=ye.interactiveDoors.find(n=>n.id==="bath_pocket");e&&!e.isOpen&&e.toggle()}else if(i.id==="guest_closet"){const e=ye.interactiveDoors.find(n=>n.id==="guest_bifold");e&&!e.isOpen&&e.toggle()}else if(i.id==="owners_closet"){const e=ye.interactiveDoors.find(n=>n.id==="owner_pocket");e&&!e.isOpen&&e.toggle()}else if(i.id==="entry_outside"){const e=ye.interactiveDoors.find(n=>n.id==="entry");e&&!e.isOpen&&e.toggle()}Ss(),Le.teleportToIn(i.spawnIn.x,i.spawnIn.z,i.spawnIn.yaw),Hi("walk")}),ox.appendChild(t)}const Eh=document.getElementById("door-buttons"),bh=new Map,ax={entry:"Entry Door",bath_pocket:"Bath Pocket",guest_bifold:"Guest Bifold",owner_pocket:"Owner's Pocket"};for(const i of ye.interactiveDoors){const t=document.createElement("button");t.className="chip-btn",t.innerHTML=`<span>${ax[i.id]||i.name}</span><span class="status-dot"></span>`,t.addEventListener("click",()=>{i.toggle(),Ss()}),Eh.appendChild(t),bh.set(i.id,t)}const Th=document.getElementById("btn-all-doors");function Ss(){let i=!0;for(const t of ye.interactiveDoors)bh.get(t.id).classList.toggle("is-on",t.isOpen),t.isOpen||(i=!1);Th.textContent=i?"Close All":"Open All"}Th.addEventListener("click",()=>{const i=ye.interactiveDoors.some(t=>!t.isOpen);for(const t of ye.interactiveDoors)t.isOpen!==i&&t.toggle();Ss()});Ss();const ai=document.createElement("button");ai.className="chip-btn";ai.style.gridColumn="1 / -1";ai.innerHTML='<span>Murphy Bed: Down (Fold Up)</span><span class="status-dot"></span>';function pa(){if(!en.murphyBed)return;const i=en.murphyBed.isDown;ai.querySelector("span").textContent=i?"Murphy Bed: Down (Fold Up)":"Murphy Bed: Up (Pull Down)",ai.classList.toggle("is-on",i)}ai.addEventListener("click",()=>{en.murphyBed&&(en.murphyBed.toggle(),pa())});Eh.appendChild(ai);pa();const cx=document.getElementById("light-buttons"),Ah=new Map,Mr={main:"Main Cans",kitchen:"Kitchen Cans",bath:"Bath Cans",fan:"Exhaust Fan",guest_closet:"Guest Closet",owners_closet:"Owner's Closet"};for(const[i,t]of Object.entries(Mr)){const e=document.createElement("button");e.className="chip-btn",e.innerHTML=`<span>${t}</span><span class="status-dot"></span>`,e.addEventListener("click",()=>{tn.setCircuitState(i,!tn.lightCircuits[i].on),Lr()}),cx.appendChild(e),Ah.set(i,e)}const Ch=document.getElementById("btn-all-lights");function Lr(){Object.keys(Mr).filter(t=>t!=="fan");let i=!1;for(const t of Object.keys(Mr)){const e=tn.lightCircuits[t].on;Ah.get(t).classList.toggle("is-on",e),t!=="fan"&&e&&(i=!0)}Ch.textContent=i?"All Off":"All On"}Ch.addEventListener("click",()=>{const i=Object.keys(Mr).filter(e=>e!=="fan"),t=i.some(e=>tn.lightCircuits[e].on);for(const e of i)tn.setCircuitState(e,!t);Lr()});Lr();const Ln=document.getElementById("btn-export-glb");Ln.addEventListener("click",()=>{Ln.textContent="Exporting .GLB...",Ln.disabled=!0;const i=new oe;i.name="Unit21_MadeiraBeach";const t=new da,e=ye.exteriorGroup.visible,n=zi.overlayGroup.visible;ye.exteriorGroup.visible=!1,zi.overlayGroup.visible=!1,t.parse(cn,s=>{ye.exteriorGroup.visible=e,zi.overlayGroup.visible=n;const r=new Blob([s],{type:"model/gltf-binary"}),a=URL.createObjectURL(r),o=document.createElement("a");o.href=a,o.download="Unit21_MadeiraBeach_3D.glb",o.click(),setTimeout(()=>URL.revokeObjectURL(a),1e3),Ln.textContent="Exported .GLB!",setTimeout(()=>{Ln.textContent="Export .GLB (Blender / Unity)",Ln.disabled=!1},1800)},s=>{console.error("GLB export failed:",s),ye.exteriorGroup.visible=e,zi.overlayGroup.visible=n,Ln.textContent="Export Failed — Retry",Ln.disabled=!1},{binary:!0,onlyVisible:!0})});document.addEventListener("click",i=>{i.target&&i.target.closest&&i.target.closest('button, input[type="checkbox"], label')&&document.activeElement&&document.activeElement.blur&&document.activeElement.blur()});window.addEventListener("keydown",i=>{i.target&&(i.target.tagName==="TEXTAREA"||i.target.tagName==="INPUT"&&i.target.type!=="checkbox")||(i.code==="Digit1"?Hi("walk"):i.code==="Digit2"?Hi("dollhouse"):i.code==="Digit3"?Hi("plan"):i.code==="KeyM"?(fs.checked=!fs.checked,fs.dispatchEvent(new Event("change"))):i.code==="KeyH"&&wh())});const lx=document.getElementById("current-room-name"),hx=document.getElementById("current-room-sub");let El="";function ux(){const i=Le.playerPos.x/vs,t=Le.playerPos.z/vs;let e=Ho[0];for(const n of Ho){const s=n.boundsIn;if(i>=s.xMin&&i<=s.xMax&&t>=s.zMin&&t<=s.zMax){e=n;break}}e.id!==El&&(El=e.id,lx.textContent=e.name,hx.textContent=e.subtitle)}window.addEventListener("resize",()=>{yr.aspect=window.innerWidth/window.innerHeight,yr.updateProjectionMatrix(),He.setSize(window.innerWidth,window.innerHeight)});const dx=new V0;function Rh(){requestAnimationFrame(Rh);const i=Math.min(dx.getDelta(),.05);for(const t of ye.interactiveDoors)t.update(i);en.murphyBed&&en.murphyBed.update(i),tn.update(i),Le.update(i),ux(),rx.render(Le.playerPos,Le.yaw,ye.interactiveDoors),!He.isSoftware3D&&He.getContext&&He.getContext().isContextLost()&&_h(),He.render(cn,yr)}Rh();
