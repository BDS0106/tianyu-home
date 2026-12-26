/*The MIT License

Copyright © 2010-2023 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
console.warn('Scripts "build/three.js" and "build/three.min.js" are deprecated with r150+, and will be removed with r160. Please use ES Modules or alternatives: https://threejs.org/docs/index.html#manual/en/introduction/Installation'),
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t="undefined"!=typeof globalThis?globalThis:t||self).THREE={})}(this,(function(t){"use strict";const e="160",n=1,i=2,r=3,s=0,a=1,o=100,l=204,c=205,h=0,u=1,d=2,p=0,m=1,f=2,g=3,_=4,v=5,x=6,y="attached",M="detached",S=300,b=301,T=302,E=303,w=304,A=306,R=1e3,C=1001,L=1002,P=1003,I=1004,U=1005,D=1006,N=1007,O=1008,F=1009,B=1012,z=1013,G=1014,H=1015,V=1016,k=1017,W=1018,X=1020,j=1023,q=1026,Y=1027,Z=1029,J=1031,K=1033,$=33776,Q=33777,tt=33778,et=33779,nt=35840,it=35841,rt=35842,st=35843,at=36196,ot=37492,lt=37496,ct=37808,ht=37809,ut=37810,dt=37811,pt=37812,mt=37813,ft=37814,gt=37815,_t=37816,vt=37817,xt=37818,yt=37819,Mt=37820,St=37821,bt=36492,Tt=36494,Et=36495,wt=36284,At=36285,Rt=36286,Ct=2300,Lt=2301,Pt=2302,It=2400,Ut=2401,Dt=2402,Nt=2500,Ot=2501,Ft=3e3,Bt=3001,zt="",Gt="srgb",Ht="srgb-linear",Vt="display-p3",kt="display-p3-linear",Wt="linear",Xt="srgb",jt="rec709",qt="p3",Yt=7680,Zt=35044,Jt="300 es",Kt=1035,$t=2e3,Qt=2001;class te{addEventListener(t,e){void 0===this._listeners&&(this._listeners={});const n=this._listeners;void 0===n[t]&&(n[t]=[]),-1===n[t].indexOf(e)&&n[t].push(e)}hasEventListener(t,e){if(void 0===this._listeners)return!1;const n=this._listeners;return void 0!==n[t]&&-1!==n[t].indexOf(e)}removeEventListener(t,e){if(void 0===this._listeners)return;const n=this._listeners[t];if(void 0!==n){const t=n.indexOf(e);-1!==t&&n.splice(t,1)}}dispatchEvent(t){if(void 0===this._listeners)return;const e=this._listeners[t.type];if(void 0!==e){t.target=this;const n=e.slice(0);for(let e=0,i=n.length;e<i;e++)n[e].call(this,t);t.target=null}}}const ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ne=1234567;const ie=Math.PI/180,re=180/Math.PI;function se(){const t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(ee[255&t]+ee[t>>8&255]+ee[t>>16&255]+ee[t>>24&255]+"-"+ee[255&e]+ee[e>>8&255]+"-"+ee[e>>16&15|64]+ee[e>>24&255]+"-"+ee[63&n|128]+ee[n>>8&255]+"-"+ee[n>>16&255]+ee[n>>24&255]+ee[255&i]+ee[i>>8&255]+ee[i>>16&255]+ee[i>>24&255]).toLowerCase()}function ae(t,e,n){return Math.max(e,Math.min(n,t))}function oe(t,e){return(t%e+e)%e}function le(t,e,n){return(1-n)*t+n*e}function ce(t){return 0==(t&t-1)&&0!==t}function he(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function ue(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function de(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(4294967295*t);case Uint16Array:return Math.round(65535*t);case Uint8Array:return Math.round(255*t);case Int32Array:return Math.round(2147483647*t);case Int16Array:return Math.round(32767*t);case Int8Array:return Math.round(127*t);default:throw new Error("Invalid component type.")}}const pe={DEG2RAD:ie,RAD2DEG:re,generateUUID:se,clamp:ae,euclideanModulo:oe,mapLinear:function(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)},inverseLerp:function(t,e,n){return t!==e?(n-t)/(e-t):0},lerp:le,damp:function(t,e,n,i){return le(t,e,1-Math.exp(-n*i))},pingpong:function(t,e=1){return e-Math.abs(oe(t,2*e)-e)},smoothstep:function(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e))*t*(3-2*t)},smootherstep:function(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e))*t*t*(t*(6*t-15)+10)},randInt:function(t,e){return t+Math.floor(Math.random()*(e-t+1))},randFloat:function(t,e){return t+Math.random()*(e-t)},randFloatSpread:function(t){return t*(.5-Math.random())},seededRandom:function(t){void 0!==t&&(ne=t);let e=ne+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(t){return t*ie},radToDeg:function(t){return t*re},isPowerOfTwo:ce,ceilPowerOfTwo:function(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))},floorPowerOfTwo:he,setQuaternionFromProperEuler:function(t,e,n,i,r){const s=Math.cos,a=Math.sin,o=s(n/2),l=a(n/2),c=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),d=a((e-i)/2),p=s((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":t.set(o*h,l*u,l*d,o*c);break;case"YZY":t.set(l*d,o*h,l*u,o*c);break;case"ZXZ":t.set(l*u,l*d,o*h,o*c);break;case"XZX":t.set(o*h,l*m,l*p,o*c);break;case"YXY":t.set(l*p,o*h,l*m,o*c);break;case"ZYZ":t.set(l*m,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:de,denormalize:ue};class me{constructor(t=0,e=0){me.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(0===e)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,s=this.y-t.y;return this.x=r*n-s*i+t.x,this.y=r*i+s*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fe{constructor(t,e,n,i,r,s,a,o,l){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],void 0!==t&&this.set(t,e,n,i,r,s,a,o,l)}set(t,e,n,i,r,s,a,o,l){const c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=r,c[5]=o,c[6]=n,c[7]=s,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,s=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],p=n[8],m=i[0],f=i[3],g=i[6],_=i[1],v=i[4],x=i[7],y=i[2],M=i[5],S=i[8];return r[0]=s*m+a*_+o*y,r[3]=s*f+a*v+o*M,r[6]=s*g+a*x+o*S,r[1]=l*m+c*_+h*y,r[4]=l*f+c*v+h*M,r[7]=l*g+c*x+h*S,r[2]=u*m+d*_+p*y,r[5]=u*f+d*v+p*M,r[8]=u*g+d*x+p*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8];return e*s*c-e*a*l-n*r*c+n*a*o+i*r*l-i*s*o}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=c*s-a*l,u=a*o-c*r,d=l*r-s*o,p=e*h+n*u+i*d;if(0===p)return this.set(0,0,0,0,0,0,0,0,0);const m=1/p;return t[0]=h*m,t[1]=(i*l-c*n)*m,t[2]=(a*n-i*s)*m,t[3]=u*m,t[4]=(c*e-i*o)*m,t[5]=(i*r-a*e)*m,t[6]=d*m,t[7]=(n*o-l*e)*m,t[8]=(s*e-n*r)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,s,a){const o=Math.cos(r),l=Math.sin(r);return this.set(n*o,n*l,-n*(o*s+l*a)+s+t,-i*l,i*o,-i*(-l*s+o*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ge.makeScale(t,e)),this}rotate(t){return this.premultiply(ge.makeRotation(-t)),this}translate(t,e){return this.premultiply(ge.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let t=0;t<9;t++)if(e[t]!==n[t])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return(new this.constructor).fromArray(this.elements)}}const ge=new fe;function _e(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}const ve={Int8Array:Int8Array,Uint8Array:Uint8Array,Uint8ClampedArray:Uint8ClampedArray,Int16Array:Int16Array,Uint16Array:Uint16Array,Int32Array:Int32Array,Uint32Array:Uint32Array,Float32Array:Float32Array,Float64Array:Float64Array};function xe(t,e){return new ve[t](e)}function ye(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Me(){const t=ye("canvas");return t.style.display="block",t}const Se={};function be(t){t in Se||(Se[t]=!0,console.warn(t))}const Te=(new fe).set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ee=(new fe).set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),we={[Ht]:{transfer:Wt,primaries:jt,toReference:t=>t,fromReference:t=>t},[Gt]:{transfer:Xt,primaries:jt,toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[kt]:{transfer:Wt,primaries:qt,toReference:t=>t.applyMatrix3(Ee),fromReference:t=>t.applyMatrix3(Te)},[Vt]:{transfer:Xt,primaries:qt,toReference:t=>t.convertSRGBToLinear().applyMatrix3(Ee),fromReference:t=>t.applyMatrix3(Te).convertLinearToSRGB()}},Ae=new Set([Ht,kt]),Re={enabled:!0,_workingColorSpace:Ht,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!Ae.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(!1===this.enabled||e===n||!e||!n)return t;const i=we[e].toReference;return(0,we[n].fromReference)(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return we[t].primaries},getTransfer:function(t){return t===zt?Wt:we[t].transfer}};function Ce(t){return t<.04045?.0773993808*t:Math.pow(.9478672986*t+.0521327014,2.4)}function Le(t){return t<.0031308?12.92*t:1.055*Math.pow(t,.41666)-.055}let Pe;class Ie{static getDataURL(t){if(/^data:/i.test(t.src))return t.src;if("undefined"==typeof HTMLCanvasElement)return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{void 0===Pe&&(Pe=ye("canvas")),Pe.width=t.width,Pe.height=t.height;const n=Pe.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Pe}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if("undefined"!=typeof HTMLImageElement&&t instanceof HTMLImageElement||"undefined"!=typeof HTMLCanvasElement&&t instanceof HTMLCanvasElement||"undefined"!=typeof ImageBitmap&&t instanceof ImageBitmap){const e=ye("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let t=0;t<r.length;t++)r[t]=255*Ce(r[t]/255);return n.putImageData(i,0,0),e}if(t.data){const e=t.data.slice(0);for(let t=0;t<e.length;t++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[t]=Math.floor(255*Ce(e[t]/255)):e[t]=Ce(e[t]);return{data:e,width:t.width,height:t.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ue=0;class De{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ue++}),this.uuid=se(),this.data=t,this.version=0}set needsUpdate(t){!0===t&&this.version++}toJSON(t){const e=void 0===t||"string"==typeof t;if(!e&&void 0!==t.images[this.uuid])return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(null!==i){let t;if(Array.isArray(i)){t=[];for(let e=0,n=i.length;e<n;e++)i[e].isDataTexture?t.push(Ne(i[e].image)):t.push(Ne(i[e]))}else t=Ne(i);n.url=t}return e||(t.images[this.uuid]=n),n}}function Ne(t){return"undefined"!=typeof HTMLImageElement&&t instanceof HTMLImageElement||"undefined"!=typeof HTMLCanvasElement&&t instanceof HTMLCanvasElement||"undefined"!=typeof ImageBitmap&&t instanceof ImageBitmap?Ie.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Oe=0;class Fe extends te{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=1001,i=1001,r=1006,s=1008,a=1023,o=1009,l=Fe.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Oe++}),this.uuid=se(),this.name="",this.source=new De(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,"string"==typeof c?this.colorSpace=c:(be("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=c===Bt?Gt:zt),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return(new this.constructor).copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=void 0===t||"string"==typeof t;if(!e&&void 0!==t.textures[this.uuid])return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==S)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case R:t.x=t.x-Math.floor(t.x);break;case C:t.x=t.x<0?0:1;break;case L:1===Math.abs(Math.floor(t.x)%2)?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case R:t.y=t.y-Math.floor(t.y);break;case C:t.y=t.y<0?0:1;break;case L:1===Math.abs(Math.floor(t.y)%2)?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){!0===t&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return be("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Gt?Bt:Ft}set encoding(t){be("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Bt?Gt:zt}}Fe.DEFAULT_IMAGE=null,Fe.DEFAULT_MAPPING=S,Fe.DEFAULT_ANISOTROPY=1;class Be{constructor(t=0,e=0,n=0,i=1){Be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=void 0!==t.w?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i+s[12]*r,this.y=s[1]*e+s[5]*n+s[9]*i+s[13]*r,this.z=s[2]*e+s[6]*n+s[10]*i+s[14]*r,this.w=s[3]*e+s[7]*n+s[11]*i+s[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const s=.01,a=.1,o=t.elements,l=o[0],c=o[4],h=o[8],u=o[1],d=o[5],p=o[9],m=o[2],f=o[6],g=o[10];if(Math.abs(c-u)<s&&Math.abs(h-m)<s&&Math.abs(p-f)<s){if(Math.abs(c+u)<a&&Math.abs(h+m)<a&&Math.abs(p+f)<a&&Math.abs(l+d+g-3)<a)return this.set(1,0,0,0),this;e=Math.PI;const t=(l+1)/2,o=(d+1)/2,_=(g+1)/2,v=(c+u)/4,x=(h+m)/4,y=(p+f)/4;return t>o&&t>_?t<s?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(t),i=v/n,r=x/n):o>_?o<s?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(o),n=v/i,r=y/i):_<s?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(_),n=x/r,i=y/r),this.set(n,i,r,e),this}let _=Math.sqrt((f-p)*(f-p)+(h-m)*(h-m)+(u-c)*(u-c));return Math.abs(_)<.001&&(_=1),this.x=(f-p)/_,this.y=(h-m)/_,this.z=(u-c)/_,this.w=Math.acos((l+d+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ze extends te{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);const i={width:t,height:e,depth:1};void 0!==n.encoding&&(be("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Bt?Gt:zt),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:D,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Fe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){this.width===t&&this.height===e&&this.depth===n||(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return(new this.constructor).copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new De(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,null!==t.depthTexture&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ge extends ze{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class He extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=P,this.minFilter=P,this.wrapR=C,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ve extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=P,this.minFilter=P,this.wrapR=C,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ke{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,s,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3];const u=r[s+0],d=r[s+1],p=r[s+2],m=r[s+3];if(0===a)return t[e+0]=o,t[e+1]=l,t[e+2]=c,void(t[e+3]=h);if(1===a)return t[e+0]=u,t[e+1]=d,t[e+2]=p,void(t[e+3]=m);if(h!==m||o!==u||l!==d||c!==p){let t=1-a;const e=o*u+l*d+c*p+h*m,n=e>=0?1:-1,i=1-e*e;if(i>Number.EPSILON){const r=Math.sqrt(i),s=Math.atan2(r,e*n);t=Math.sin(t*s)/r,a=Math.sin(a*s)/r}const r=a*n;if(o=o*t+u*r,l=l*t+d*r,c=c*t+p*r,h=h*t+m*r,t===1-a){const t=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=t,l*=t,c*=t,h*=t}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,s){const a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=r[s],u=r[s+1],d=r[s+2],p=r[s+3];return t[e]=a*p+c*h+o*d-l*u,t[e+1]=o*p+c*u+l*h-a*d,t[e+2]=l*p+c*d+a*u-o*h,t[e+3]=c*p-a*h-o*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,s=t._order,a=Math.cos,o=Math.sin,l=a(n/2),c=a(i/2),h=a(r/2),u=o(n/2),d=o(i/2),p=o(r/2);switch(s){case"XYZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"YXZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"ZXY":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"ZYX":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"YZX":this._x=u*c*h+l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h-u*d*p;break;case"XZY":this._x=u*c*h-l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return!0===e&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10],u=n+a+h;if(u>0){const t=.5/Math.sqrt(u+1);this._w=.25/t,this._x=(c-o)*t,this._y=(r-l)*t,this._z=(s-i)*t}else if(n>a&&n>h){const t=2*Math.sqrt(1+n-a-h);this._w=(c-o)/t,this._x=.25*t,this._y=(i+s)/t,this._z=(r+l)/t}else if(a>h){const t=2*Math.sqrt(1+a-n-h);this._w=(r-l)/t,this._x=(i+s)/t,this._y=.25*t,this._z=(o+c)/t}else{const t=2*Math.sqrt(1+h-n-a);this._w=(s-i)/t,this._x=(r+l)/t,this._y=(o+c)/t,this._z=.25*t}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(0===n)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return 0===t?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,s=t._w,a=e._x,o=e._y,l=e._z,c=e._w;return this._x=n*c+s*a+i*l-r*o,this._y=i*c+s*o+r*a-n*l,this._z=r*c+s*l+n*o-i*a,this._w=s*c-n*a-i*o-r*l,this._onChangeCallback(),this}slerp(t,e){if(0===e)return this;if(1===e)return this.copy(t);const n=this._x,i=this._y,r=this._z,s=this._w;let a=s*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=s,this._x=n,this._y=i,this._z=r,this;const o=1-a*a;if(o<=Number.EPSILON){const t=1-e;return this._w=t*s+e*this._w,this._x=t*n+e*this._x,this._y=t*i+e*this._y,this._z=t*r+e*this._z,this.normalize(),this}const l=Math.sqrt(o),c=Math.atan2(l,a),h=Math.sin((1-e)*c)/l,u=Math.sin(e*c)/l;return this._w=s*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class We{constructor(t=0,e=0,n=0){We.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return void 0===n&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(je.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(je.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,s=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*s,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*s,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*s,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,s=t.y,a=t.z,o=t.w,l=2*(s*i-a*n),c=2*(a*e-r*i),h=2*(r*n-s*e);return this.x=e+o*l+s*h-a*c,this.y=n+o*c+a*l-r*h,this.z=i+o*h+r*c-s*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,s=e.x,a=e.y,o=e.z;return this.x=i*o-r*a,this.y=r*s-n*o,this.z=n*a-i*s,this}projectOnVector(t){const e=t.lengthSq();if(0===e)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xe.copy(this).projectOnVector(t),this.sub(Xe)}reflect(t){return this.sub(Xe.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(0===e)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=2*(Math.random()-.5),e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xe=new We,je=new ke;class qe{constructor(t=new We(1/0,1/0,1/0),e=new We(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ze.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ze.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ze.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return(new this.constructor).copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(void 0!==n){const i=n.getAttribute("position");if(!0===e&&void 0!==i&&!0!==t.isInstancedMesh)for(let e=0,n=i.count;e<n;e++)!0===t.isMesh?t.getVertexPosition(e,Ze):Ze.fromBufferAttribute(i,e),Ze.applyMatrix4(t.matrixWorld),this.expandByPoint(Ze);else void 0!==t.boundingBox?(null===t.boundingBox&&t.computeBoundingBox(),Je.copy(t.boundingBox)):(null===n.boundingBox&&n.computeBoundingBox(),Je.copy(n.boundingBox)),Je.applyMatrix4(t.matrixWorld),this.union(Je)}const i=t.children;for(let t=0,n=i.length;t<n;t++)this.expandByObject(i[t],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ze),Ze.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rn),sn.subVectors(this.max,rn),Ke.subVectors(t.a,rn),$e.subVectors(t.b,rn),Qe.subVectors(t.c,rn),tn.subVectors($e,Ke),en.subVectors(Qe,$e),nn.subVectors(Ke,Qe);let e=[0,-tn.z,tn.y,0,-en.z,en.y,0,-nn.z,nn.y,tn.z,0,-tn.x,en.z,0,-en.x,nn.z,0,-nn.x,-tn.y,tn.x,0,-en.y,en.x,0,-nn.y,nn.x,0];return!!ln(e,Ke,$e,Qe,sn)&&(e=[1,0,0,0,1,0,0,0,1],!!ln(e,Ke,$e,Qe,sn)&&(an.crossVectors(tn,en),e=[an.x,an.y,an.z],ln(e,Ke,$e,Qe,sn)))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ze).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize(Ze).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(Ye[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ye[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ye[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ye[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ye[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ye[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ye[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ye[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ye)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ye=[new We,new We,new We,new We,new We,new We,new We,new We],Ze=new We,Je=new qe,Ke=new We,$e=new We,Qe=new We,tn=new We,en=new We,nn=new We,rn=new We,sn=new We,an=new We,on=new We;function ln(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){on.fromArray(t,s);const a=r.x*Math.abs(on.x)+r.y*Math.abs(on.y)+r.z*Math.abs(on.z),o=e.dot(on),l=n.dot(on),c=i.dot(on);if(Math.max(-Math.max(o,l,c),Math.min(o,l,c))>a)return!1}return!0}const cn=new qe,hn=new We,un=new We;class dn{constructor(t=new We,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;void 0!==e?n.copy(e):cn.setFromPoints(t).getCenter(n);let i=0;for(let e=0,r=t.length;e<r;e++)i=Math.max(i,n.distanceToSquared(t[e]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hn.subVectors(t,this.center);const e=hn.lengthSq();if(e>this.radius*this.radius){const t=Math.sqrt(e),n=.5*(t-this.radius);this.center.addScaledVector(hn,n/t),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(!0===this.center.equals(t.center)?this.radius=Math.max(this.radius,t.radius):(un.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hn.copy(t.center).add(un)),this.expandByPoint(hn.copy(t.center).sub(un))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return(new this.constructor).copy(this)}}const pn=new We,mn=new We,fn=new We,gn=new We,_n=new We,vn=new We,xn=new We;class yn{constructor(t=new We,e=new We(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pn.copy(this.origin).addScaledVector(this.direction,e),pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){mn.copy(t).add(e).multiplyScalar(.5),fn.copy(e).sub(t).normalize(),gn.copy(this.origin).sub(mn);const r=.5*t.distanceTo(e),s=-this.direction.dot(fn),a=gn.dot(this.direction),o=-gn.dot(fn),l=gn.lengthSq(),c=Math.abs(1-s*s);let h,u,d,p;if(c>0)if(h=s*o-a,u=s*a-o,p=r*c,h>=0)if(u>=-p)if(u<=p){const t=1/c;h*=t,u*=t,d=h*(h+s*u+2*a)+u*(s*h+u+2*o)+l}else u=r,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*o)+l;else u=-r,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*o)+l;else u<=-p?(h=Math.max(0,-(-s*r+a)),u=h>0?-r:Math.min(Math.max(-r,-o),r),d=-h*h+u*(u+2*o)+l):u<=p?(h=0,u=Math.min(Math.max(-r,-o),r),d=u*(u+2*o)+l):(h=Math.max(0,-(s*r+a)),u=h>0?r:Math.min(Math.max(-r,-o),r),d=-h*h+u*(u+2*o)+l);else u=s>0?-r:r,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*o)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(mn).addScaledVector(fn,u),d}intersectSphere(t,e){pn.subVectors(t.center,this.origin);const n=pn.dot(this.direction),i=pn.dot(pn)-n*n,r=t.radius*t.radius;if(i>r)return null;const s=Math.sqrt(r-i),a=n-s,o=n+s;return o<0?null:a<0?this.at(o,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(0===e)return 0===t.distanceToPoint(this.origin)?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return null===n?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);if(0===e)return!0;return t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,s,a,o;const l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),c>=0?(r=(t.min.y-u.y)*c,s=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,s=(t.min.y-u.y)*c),n>s||r>i?null:((r>n||isNaN(n))&&(n=r),(s<i||isNaN(i))&&(i=s),h>=0?(a=(t.min.z-u.z)*h,o=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,o=(t.min.z-u.z)*h),n>o||a>i?null:((a>n||n!=n)&&(n=a),(o<i||i!=i)&&(i=o),i<0?null:this.at(n>=0?n:i,e)))}intersectsBox(t){return null!==this.intersectBox(t,pn)}intersectTriangle(t,e,n,i,r){_n.subVectors(e,t),vn.subVectors(n,t),xn.crossVectors(_n,vn);let s,a=this.direction.dot(xn);if(a>0){if(i)return null;s=1}else{if(!(a<0))return null;s=-1,a=-a}gn.subVectors(this.origin,t);const o=s*this.direction.dot(vn.crossVectors(gn,vn));if(o<0)return null;const l=s*this.direction.dot(_n.cross(gn));if(l<0)return null;if(o+l>a)return null;const c=-s*gn.dot(xn);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return(new this.constructor).copy(this)}}class Mn{constructor(t,e,n,i,r,s,a,o,l,c,h,u,d,p,m,f){Mn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],void 0!==t&&this.set(t,e,n,i,r,s,a,o,l,c,h,u,d,p,m,f)}set(t,e,n,i,r,s,a,o,l,c,h,u,d,p,m,f){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=s,g[9]=a,g[13]=o,g[2]=l,g[6]=c,g[10]=h,g[14]=u,g[3]=d,g[7]=p,g[11]=m,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return(new Mn).fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Sn.setFromMatrixColumn(t,0).length(),r=1/Sn.setFromMatrixColumn(t,1).length(),s=1/Sn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*s,e[9]=n[9]*s,e[10]=n[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,s=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(r),h=Math.sin(r);if("XYZ"===t.order){const t=s*c,n=s*h,i=a*c,r=a*h;e[0]=o*c,e[4]=-o*h,e[8]=l,e[1]=n+i*l,e[5]=t-r*l,e[9]=-a*o,e[2]=r-t*l,e[6]=i+n*l,e[10]=s*o}else if("YXZ"===t.order){const t=o*c,n=o*h,i=l*c,r=l*h;e[0]=t+r*a,e[4]=i*a-n,e[8]=s*l,e[1]=s*h,e[5]=s*c,e[9]=-a,e[2]=n*a-i,e[6]=r+t*a,e[10]=s*o}else if("ZXY"===t.order){const t=o*c,n=o*h,i=l*c,r=l*h;e[0]=t-r*a,e[4]=-s*h,e[8]=i+n*a,e[1]=n+i*a,e[5]=s*c,e[9]=r-t*a,e[2]=-s*l,e[6]=a,e[10]=s*o}else if("ZYX"===t.order){const t=s*c,n=s*h,i=a*c,r=a*h;e[0]=o*c,e[4]=i*l-n,e[8]=t*l+r,e[1]=o*h,e[5]=r*l+t,e[9]=n*l-i,e[2]=-l,e[6]=a*o,e[10]=s*o}else if("YZX"===t.order){const t=s*o,n=s*l,i=a*o,r=a*l;e[0]=o*c,e[4]=r-t*h,e[8]=i*h+n,e[1]=h,e[5]=s*c,e[9]=-a*c,e[2]=-l*c,e[6]=n*h+i,e[10]=t-r*h}else if("XZY"===t.order){const t=s*o,n=s*l,i=a*o,r=a*l;e[0]=o*c,e[4]=-h,e[8]=l*c,e[1]=t*h+r,e[5]=s*c,e[9]=n*h-i,e[2]=i*h-n,e[6]=a*c,e[10]=r*h+t}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tn,t,En)}lookAt(t,e,n){const i=this.elements;return Rn.subVectors(t,e),0===Rn.lengthSq()&&(Rn.z=1),Rn.normalize(),wn.crossVectors(n,Rn),0===wn.lengthSq()&&(1===Math.abs(n.z)?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),wn.crossVectors(n,Rn)),wn.normalize(),An.crossVectors(Rn,wn),i[0]=wn.x,i[4]=An.x,i[8]=Rn.x,i[1]=wn.y,i[5]=An.y,i[9]=Rn.y,i[2]=wn.z,i[6]=An.z,i[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,s=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],p=n[2],m=n[6],f=n[10],g=n[14],_=n[3],v=n[7],x=n[11],y=n[15],M=i[0],S=i[4],b=i[8],T=i[12],E=i[1],w=i[5],A=i[9],R=i[13],C=i[2],L=i[6],P=i[10],I=i[14],U=i[3],D=i[7],N=i[11],O=i[15];return r[0]=s*M+a*E+o*C+l*U,r[4]=s*S+a*w+o*L+l*D,r[8]=s*b+a*A+o*P+l*N,r[12]=s*T+a*R+o*I+l*O,r[1]=c*M+h*E+u*C+d*U,r[5]=c*S+h*w+u*L+d*D,r[9]=c*b+h*A+u*P+d*N,r[13]=c*T+h*R+u*I+d*O,r[2]=p*M+m*E+f*C+g*U,r[6]=p*S+m*w+f*L+g*D,r[10]=p*b+m*A+f*P+g*N,r[14]=p*T+m*R+f*I+g*O,r[3]=_*M+v*E+x*C+y*U,r[7]=_*S+v*w+x*L+y*D,r[11]=_*b+v*A+x*P+y*N,r[15]=_*T+v*R+x*I+y*O,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],s=t[1],a=t[5],o=t[9],l=t[13],c=t[2],h=t[6],u=t[10],d=t[14];return t[3]*(+r*o*h-i*l*h-r*a*u+n*l*u+i*a*d-n*o*d)+t[7]*(+e*o*d-e*l*u+r*s*u-i*s*d+i*l*c-r*o*c)+t[11]*(+e*l*h-e*a*d-r*s*h+n*s*d+r*a*c-n*l*c)+t[15]*(-i*a*c-e*o*h+e*a*u+i*s*h-n*s*u+n*o*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=t[9],u=t[10],d=t[11],p=t[12],m=t[13],f=t[14],g=t[15],_=h*f*l-m*u*l+m*o*d-a*f*d-h*o*g+a*u*g,v=p*u*l-c*f*l-p*o*d+s*f*d+c*o*g-s*u*g,x=c*m*l-p*h*l+p*a*d-s*m*d-c*a*g+s*h*g,y=p*h*o-c*m*o-p*a*u+s*m*u+c*a*f-s*h*f,M=e*_+n*v+i*x+r*y;if(0===M)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/M;return t[0]=_*S,t[1]=(m*u*r-h*f*r-m*i*d+n*f*d+h*i*g-n*u*g)*S,t[2]=(a*f*r-m*o*r+m*i*l-n*f*l-a*i*g+n*o*g)*S,t[3]=(h*o*r-a*u*r-h*i*l+n*u*l+a*i*d-n*o*d)*S,t[4]=v*S,t[5]=(c*f*r-p*u*r+p*i*d-e*f*d-c*i*g+e*u*g)*S,t[6]=(p*o*r-s*f*r-p*i*l+e*f*l+s*i*g-e*o*g)*S,t[7]=(s*u*r-c*o*r+c*i*l-e*u*l-s*i*d+e*o*d)*S,t[8]=x*S,t[9]=(p*h*r-c*m*r-p*n*d+e*m*d+c*n*g-e*h*g)*S,t[10]=(s*m*r-p*a*r+p*n*l-e*m*l-s*n*g+e*a*g)*S,t[11]=(c*a*r-s*h*r-c*n*l+e*h*l+s*n*d-e*a*d)*S,t[12]=y*S,t[13]=(c*m*i-p*h*i+p*n*u-e*m*u-c*n*f+e*h*f)*S,t[14]=(p*a*i-s*m*i-p*n*o+e*m*o+s*n*f-e*a*f)*S,t[15]=(s*h*i-c*a*i+c*n*o-e*h*o-s*n*u+e*a*u)*S,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,s=t.x,a=t.y,o=t.z,l=r*s,c=r*a;return this.set(l*s+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*s,0,l*o-i*a,c*o+i*s,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,s){return this.set(1,n,r,0,t,1,s,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,s=e._y,a=e._z,o=e._w,l=r+r,c=s+s,h=a+a,u=r*l,d=r*c,p=r*h,m=s*c,f=s*h,g=a*h,_=o*l,v=o*c,x=o*h,y=n.x,M=n.y,S=n.z;return i[0]=(1-(m+g))*y,i[1]=(d+x)*y,i[2]=(p-v)*y,i[3]=0,i[4]=(d-x)*M,i[5]=(1-(u+g))*M,i[6]=(f+_)*M,i[7]=0,i[8]=(p+v)*S,i[9]=(f-_)*S,i[10]=(1-(u+m))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Sn.set(i[0],i[1],i[2]).length();const s=Sn.set(i[4],i[5],i[6]).length(),a=Sn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],bn.copy(this);const o=1/r,l=1/s,c=1/a;return bn.elements[0]*=o,bn.elements[1]*=o,bn.elements[2]*=o,bn.elements[4]*=l,bn.elements[5]*=l,bn.elements[6]*=l,bn.elements[8]*=c,bn.elements[9]*=c,bn.elements[10]*=c,e.setFromRotationMatrix(bn),n.x=r,n.y=s,n.z=a,this}makePerspective(t,e,n,i,r,s,a=2e3){const o=this.elements,l=2*r/(e-t),c=2*r/(n-i),h=(e+t)/(e-t),u=(n+i)/(n-i);let d,p;if(a===$t)d=-(s+r)/(s-r),p=-2*s*r/(s-r);else{if(a!==Qt)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);d=-s/(s-r),p=-s*r/(s-r)}return o[0]=l,o[4]=0,o[8]=h,o[12]=0,o[1]=0,o[5]=c,o[9]=u,o[13]=0,o[2]=0,o[6]=0,o[10]=d,o[14]=p,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,i,r,s,a=2e3){const o=this.elements,l=1/(e-t),c=1/(n-i),h=1/(s-r),u=(e+t)*l,d=(n+i)*c;let p,m;if(a===$t)p=(s+r)*h,m=-2*h;else{if(a!==Qt)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);p=r*h,m=-1*h}return o[0]=2*l,o[4]=0,o[8]=0,o[12]=-u,o[1]=0,o[5]=2*c,o[9]=0,o[13]=-d,o[2]=0,o[6]=0,o[10]=m,o[14]=-p,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let t=0;t<16;t++)if(e[t]!==n[t])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Sn=new We,bn=new Mn,Tn=new We(0,0,0),En=new We(1,1,1),wn=new We,An=new We,Rn=new We,Cn=new Mn,Ln=new ke;class Pn{constructor(t=0,e=0,n=0,i=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],s=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ae(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,!0===n&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cn.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cn,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ln.setFromEuler(this),this.setFromQuaternion(Ln,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],void 0!==t[3]&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class In{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return 0!=(this.mask&t.mask)}isEnabled(t){return 0!=(this.mask&(1<<t|0))}}let Un=0;const Dn=new We,Nn=new ke,On=new Mn,Fn=new We,Bn=new We,zn=new We,Gn=new ke,Hn=new We(1,0,0),Vn=new We(0,1,0),kn=new We(0,0,1),Wn={type:"added"},Xn={type:"removed"};class jn extends te{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Un++}),this.uuid=se(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jn.DEFAULT_UP.clone();const t=new We,e=new Pn,n=new ke,i=new We(1,1,1);e._onChange((function(){n.setFromEuler(e,!1)})),n._onChange((function(){e.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Mn},normalMatrix:{value:new fe}}),this.matrix=new Mn,this.matrixWorld=new Mn,this.matrixAutoUpdate=jn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new In,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nn.setFromAxisAngle(t,e),this.quaternion.multiply(Nn),this}rotateOnWorldAxis(t,e){return Nn.setFromAxisAngle(t,e),this.quaternion.premultiply(Nn),this}rotateX(t){return this.rotateOnAxis(Hn,t)}rotateY(t){return this.rotateOnAxis(Vn,t)}rotateZ(t){return this.rotateOnAxis(kn,t)}translateOnAxis(t,e){return Dn.copy(t).applyQuaternion(this.quaternion),this.position.add(Dn.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hn,t)}translateY(t){return this.translateOnAxis(Vn,t)}translateZ(t){return this.translateOnAxis(kn,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fn.copy(t):Fn.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Bn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Bn,Fn,this.up):On.lookAt(Fn,Bn,this.up),this.quaternion.setFromRotationMatrix(On),i&&(On.extractRotation(i.matrixWorld),Nn.setFromRotationMatrix(On),this.quaternion.premultiply(Nn.invert()))}add(t){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(null!==t.parent&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Wn)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}const e=this.children.indexOf(t);return-1!==e&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xn)),this}removeFromParent(){const t=this.parent;return null!==t&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),null!==t.parent&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const i=this.children[n].getObjectByProperty(t,e);if(void 0!==i)return i}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bn,t,zn),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bn,Gn,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(!1===this.visible)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;null!==e&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(null===this.parent?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++){const i=e[n];!0!==i.matrixWorldAutoUpdate&&!0!==t||i.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(!0===t&&null!==n&&!0===n.matrixWorldAutoUpdate&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),null===this.parent?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),!0===e){const t=this.children;for(let e=0,n=t.length;e<n;e++){const n=t[e];!0===n.matrixWorldAutoUpdate&&n.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=void 0===t||"string"==typeof t,n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};function r(e,n){return void 0===e[n.uuid]&&(e[n.uuid]=n.toJSON(t)),n.uuid}if(i.uuid=this.uuid,i.type=this.type,""!==this.name&&(i.name=this.name),!0===this.castShadow&&(i.castShadow=!0),!0===this.receiveShadow&&(i.receiveShadow=!0),!1===this.visible&&(i.visible=!1),!1===this.frustumCulled&&(i.frustumCulled=!1),0!==this.renderOrder&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),!1===this.matrixAutoUpdate&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),null!==this.instanceColor&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((t=>({boxInitialized:t.boxInitialized,boxMin:t.box.min.toArray(),boxMax:t.box.max.toArray(),sphereInitialized:t.sphereInitialized,sphereRadius:t.sphere.radius,sphereCenter:t.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),null!==this.boundingSphere&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),null!==this.boundingBox&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&!0!==this.environment.isRenderTargetTexture&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const e=this.geometry.parameters;if(void 0!==e&&void 0!==e.shapes){const n=e.shapes;if(Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const i=n[e];r(t.shapes,i)}else r(t.shapes,n)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),void 0!==this.skeleton&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),void 0!==this.material)if(Array.isArray(this.material)){const e=[];for(let n=0,i=this.material.length;n<i;n++)e.push(r(t.materials,this.material[n]));i.material=e}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let e=0;e<this.children.length;e++)i.children.push(this.children[e].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let e=0;e<this.animations.length;e++){const n=this.animations[e];i.animations.push(r(t.animations,n))}}if(e){const e=s(t.geometries),i=s(t.materials),r=s(t.textures),a=s(t.images),o=s(t.shapes),l=s(t.skeletons),c=s(t.animations),h=s(t.nodes);e.length>0&&(n.geometries=e),i.length>0&&(n.materials=i),r.length>0&&(n.textures=r),a.length>0&&(n.images=a),o.length>0&&(n.shapes=o),l.length>0&&(n.skeletons=l),c.length>0&&(n.animations=c),h.length>0&&(n.nodes=h)}return n.object=i,n;function s(t){const e=[];for(const n in t){const i=t[n];delete i.metadata,e.push(i)}return e}}clone(t){return(new this.constructor).copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),!0===e)for(let e=0;e<t.children.length;e++){const n=t.children[e];this.add(n.clone())}return this}}jn.DEFAULT_UP=new We(0,1,0),jn.DEFAULT_MATRIX_AUTO_UPDATE=!0,jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qn=new We,Yn=new We,Zn=new We,Jn=new We,Kn=new We,$n=new We,Qn=new We,ti=new We,ei=new We,ni=new We;let ii=!1;class ri{constructor(t=new We,e=new We,n=new We){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),qn.subVectors(t,e),i.cross(qn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){qn.subVectors(i,e),Yn.subVectors(n,e),Zn.subVectors(t,e);const s=qn.dot(qn),a=qn.dot(Yn),o=qn.dot(Zn),l=Yn.dot(Yn),c=Yn.dot(Zn),h=s*l-a*a;if(0===h)return r.set(0,0,0),null;const u=1/h,d=(l*o-a*c)*u,p=(s*c-a*o)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return null!==this.getBarycoord(t,e,n,i,Jn)&&(Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1)}static getUV(t,e,n,i,r,s,a,o){return!1===ii&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ii=!0),this.getInterpolation(t,e,n,i,r,s,a,o)}static getInterpolation(t,e,n,i,r,s,a,o){return null===this.getBarycoord(t,e,n,i,Jn)?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Jn.x),o.addScaledVector(s,Jn.y),o.addScaledVector(a,Jn.z),o)}static isFrontFacing(t,e,n,i){return qn.subVectors(n,e),Yn.subVectors(t,e),qn.cross(Yn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return(new this.constructor).copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),.5*qn.cross(Yn).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ri.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ri.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return!1===ii&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ii=!0),ri.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}getInterpolation(t,e,n,i,r){return ri.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return ri.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ri.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let s,a;Kn.subVectors(i,n),$n.subVectors(r,n),ti.subVectors(t,n);const o=Kn.dot(ti),l=$n.dot(ti);if(o<=0&&l<=0)return e.copy(n);ei.subVectors(t,i);const c=Kn.dot(ei),h=$n.dot(ei);if(c>=0&&h<=c)return e.copy(i);const u=o*h-c*l;if(u<=0&&o>=0&&c<=0)return s=o/(o-c),e.copy(n).addScaledVector(Kn,s);ni.subVectors(t,r);const d=Kn.dot(ni),p=$n.dot(ni);if(p>=0&&d<=p)return e.copy(r);const m=d*l-o*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector($n,a);const f=c*p-d*h;if(f<=0&&h-c>=0&&d-p>=0)return Qn.subVectors(r,i),a=(h-c)/(h-c+(d-p)),e.copy(i).addScaledVector(Qn,a);const g=1/(f+m+u);return s=m*g,a=u*g,e.copy(n).addScaledVector(Kn,s).addScaledVector($n,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const si={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},oi={h:0,s:0,l:0};function li(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+6*(e-t)*n:n<.5?e:n<2/3?t+6*(e-t)*(2/3-n):t}class ci{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(void 0===e&&void 0===n){const e=t;e&&e.isColor?this.copy(e):"number"==typeof e?this.setHex(e):"string"==typeof e&&this.setStyle(e)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Gt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,Re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Re.workingColorSpace){return this.r=t,this.g=e,this.b=n,Re.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Re.workingColorSpace){if(t=oe(t,1),e=ae(e,0,1),n=ae(n,0,1),0===e)this.r=this.g=this.b=n;else{const i=n<=.5?n*(1+e):n+e-n*e,r=2*n-i;this.r=li(r,i,t+1/3),this.g=li(r,i,t),this.b=li(r,i,t-1/3)}return Re.toWorkingColorSpace(this,i),this}setStyle(t,e=Gt){function n(e){void 0!==e&&parseFloat(e)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const s=i[1],a=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const n=i[1],r=n.length;if(3===r)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,e);if(6===r)return this.setHex(parseInt(n,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Gt){const n=si[t.toLowerCase()];return void 0!==n?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ce(t.r),this.g=Ce(t.g),this.b=Ce(t.b),this}copyLinearToSRGB(t){return this.r=Le(t.r),this.g=Le(t.g),this.b=Le(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Gt){return Re.fromWorkingColorSpace(hi.copy(this),t),65536*Math.round(ae(255*hi.r,0,255))+256*Math.round(ae(255*hi.g,0,255))+Math.round(ae(255*hi.b,0,255))}getHexString(t=Gt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.fromWorkingColorSpace(hi.copy(this),e);const n=hi.r,i=hi.g,r=hi.b,s=Math.max(n,i,r),a=Math.min(n,i,r);let o,l;const c=(a+s)/2;if(a===s)o=0,l=0;else{const t=s-a;switch(l=c<=.5?t/(s+a):t/(2-s-a),s){case n:o=(i-r)/t+(i<r?6:0);break;case i:o=(r-n)/t+2;break;case r:o=(n-i)/t+4}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=Re.workingColorSpace){return Re.fromWorkingColorSpace(hi.copy(this),e),t.r=hi.r,t.g=hi.g,t.b=hi.b,t}getStyle(t=Gt){Re.fromWorkingColorSpace(hi.copy(this),t);const e=hi.r,n=hi.g,i=hi.b;return t!==Gt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(oi);const n=le(ai.h,oi.h,e),i=le(ai.s,oi.s,e),r=le(ai.l,oi.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hi=new ci;ci.NAMES=si;let ui=0;class di extends te{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ui++}),this.uuid=se(),this.name="",this.type="Material",this.blending=1,this.side=s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=l,this.blendDst=c,this.blendEquation=o,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ci(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yt,this.stencilZFail=Yt,this.stencilZPass=Yt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(void 0!==t)for(const e in t){const n=t[e];if(void 0===n){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];void 0!==i?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n:console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){const e=void 0===t||"string"==typeof t;e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(t){const e=[];for(const n in t){const i=t[n];delete i.metadata,e.push(i)}return e}if(n.uuid=this.uuid,n.type=this.type,""!==this.name&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),void 0!==this.roughness&&(n.roughness=this.roughness),void 0!==this.metalness&&(n.metalness=this.metalness),void 0!==this.sheen&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),void 0!==this.sheenRoughness&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&1!==this.emissiveIntensity&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),void 0!==this.specularIntensity&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),void 0!==this.shininess&&(n.shininess=this.shininess),void 0!==this.clearcoat&&(n.clearcoat=this.clearcoat),void 0!==this.clearcoatRoughness&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),void 0!==this.iridescence&&(n.iridescence=this.iridescence),void 0!==this.iridescenceIOR&&(n.iridescenceIOR=this.iridescenceIOR),void 0!==this.iridescenceThicknessRange&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),void 0!==this.anisotropy&&(n.anisotropy=this.anisotropy),void 0!==this.anisotropyRotation&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,void 0!==this.combine&&(n.combine=this.combine)),void 0!==this.envMapIntensity&&(n.envMapIntensity=this.envMapIntensity),void 0!==this.reflectivity&&(n.reflectivity=this.reflectivity),void 0!==this.refractionRatio&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),void 0!==this.transmission&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),void 0!==this.thickness&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),void 0!==this.attenuationDistance&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),void 0!==this.attenuationColor&&(n.attenuationColor=this.attenuationColor.getHex()),void 0!==this.size&&(n.size=this.size),null!==this.shadowSide&&(n.shadowSide=this.shadowSide),void 0!==this.sizeAttenuation&&(n.sizeAttenuation=this.sizeAttenuation),1!==this.blending&&(n.blending=this.blending),this.side!==s&&(n.side=this.side),!0===this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),!0===this.transparent&&(n.transparent=!0),this.blendSrc!==l&&(n.blendSrc=this.blendSrc),this.blendDst!==c&&(n.blendDst=this.blendDst),this.blendEquation!==o&&(n.blendEquation=this.blendEquation),null!==this.blendSrcAlpha&&(n.blendSrcAlpha=this.blendSrcAlpha),null!==this.blendDstAlpha&&(n.blendDstAlpha=this.blendDstAlpha),null!==this.blendEquationAlpha&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),0!==this.blendAlpha&&(n.blendAlpha=this.blendAlpha),3!==this.depthFunc&&(n.depthFunc=this.depthFunc),!1===this.depthTest&&(n.depthTest=this.depthTest),!1===this.depthWrite&&(n.depthWrite=this.depthWrite),!1===this.colorWrite&&(n.colorWrite=this.colorWrite),255!==this.stencilWriteMask&&(n.stencilWriteMask=this.stencilWriteMask),519!==this.stencilFunc&&(n.stencilFunc=this.stencilFunc),0!==this.stencilRef&&(n.stencilRef=this.stencilRef),255!==this.stencilFuncMask&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yt&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yt&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yt&&(n.stencilZPass=this.stencilZPass),!0===this.stencilWrite&&(n.stencilWrite=this.stencilWrite),void 0!==this.rotation&&0!==this.rotation&&(n.rotation=this.rotation),!0===this.polygonOffset&&(n.polygonOffset=!0),0!==this.polygonOffsetFactor&&(n.polygonOffsetFactor=this.polygonOffsetFactor),0!==this.polygonOffsetUnits&&(n.polygonOffsetUnits=this.polygonOffsetUnits),void 0!==this.linewidth&&1!==this.linewidth&&(n.linewidth=this.linewidth),void 0!==this.dashSize&&(n.dashSize=this.dashSize),void 0!==this.gapSize&&(n.gapSize=this.gapSize),void 0!==this.scale&&(n.scale=this.scale),!0===this.dithering&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),!0===this.alphaHash&&(n.alphaHash=!0),!0===this.alphaToCoverage&&(n.alphaToCoverage=!0),!0===this.premultipliedAlpha&&(n.premultipliedAlpha=!0),!0===this.forceSinglePass&&(n.forceSinglePass=!0),!0===this.wireframe&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),"round"!==this.wireframeLinecap&&(n.wireframeLinecap=this.wireframeLinecap),"round"!==this.wireframeLinejoin&&(n.wireframeLinejoin=this.wireframeLinejoin),!0===this.flatShading&&(n.flatShading=!0),!1===this.visible&&(n.visible=!1),!1===this.toneMapped&&(n.toneMapped=!1),!1===this.fog&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),e){const e=i(t.textures),r=i(t.images);e.length>0&&(n.textures=e),r.length>0&&(n.images=r)}return n}clone(){return(new this.constructor).copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(null!==e){const t=e.length;n=new Array(t);for(let i=0;i!==t;++i)n[i]=e[i].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){!0===t&&this.version++}}class pi extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ci(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const mi=fi();function fi(){const t=new ArrayBuffer(4),e=new Float32Array(t),n=new Uint32Array(t),i=new Uint32Array(512),r=new Uint32Array(512);for(let t=0;t<256;++t){const e=t-127;e<-27?(i[t]=0,i[256|t]=32768,r[t]=24,r[256|t]=24):e<-14?(i[t]=1024>>-e-14,i[256|t]=1024>>-e-14|32768,r[t]=-e-1,r[256|t]=-e-1):e<=15?(i[t]=e+15<<10,i[256|t]=e+15<<10|32768,r[t]=13,r[256|t]=13):e<128?(i[t]=31744,i[256|t]=64512,r[t]=24,r[256|t]=24):(i[t]=31744,i[256|t]=64512,r[t]=13,r[256|t]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let t=1;t<1024;++t){let e=t<<13,n=0;for(;0==(8388608&e);)e<<=1,n-=8388608;e&=-8388609,n+=947912704,s[t]=e|n}for(let t=1024;t<2048;++t)s[t]=939524096+(t-1024<<13);for(let t=1;t<31;++t)a[t]=t<<23;a[31]=1199570944,a[32]=2147483648;for(let t=33;t<63;++t)a[t]=2147483648+(t-32<<23);a[63]=3347054592;for(let t=1;t<64;++t)32!==t&&(o[t]=1024);return{floatView:e,uint32View:n,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function gi(t){Math.abs(t)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),t=ae(t,-65504,65504),mi.floatView[0]=t;const e=mi.uint32View[0],n=e>>23&511;return mi.baseTable[n]+((8388607&e)>>mi.shiftTable[n])}function _i(t){const e=t>>10;return mi.uint32View[0]=mi.mantissaTable[mi.offsetTable[e]+(1023&t)]+mi.exponentTable[e],mi.floatView[0]}const vi={toHalfFloat:gi,fromHalfFloat:_i},xi=new We,yi=new me;class Mi{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=void 0!==t?t.length/e:0,this.normalized=n,this.usage=Zt,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=H,this.version=0}onUploadCallback(){}set needsUpdate(t){!0===t&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(2===this.itemSize)for(let e=0,n=this.count;e<n;e++)yi.fromBufferAttribute(this,e),yi.applyMatrix3(t),this.setXY(e,yi.x,yi.y);else if(3===this.itemSize)for(let e=0,n=this.count;e<n;e++)xi.fromBufferAttribute(this,e),xi.applyMatrix3(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xi.fromBufferAttribute(this,e),xi.applyMatrix4(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xi.fromBufferAttribute(this,e),xi.applyNormalMatrix(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xi.fromBufferAttribute(this,e),xi.transformDirection(t),this.setXYZ(e,xi.x,xi.y,xi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ue(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ue(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ue(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ue(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ue(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return""!==this.name&&(t.name=this.name),this.usage!==Zt&&(t.usage=this.usage),t}}class Si extends Mi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class bi extends Mi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ti extends Mi{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ei=0;const wi=new Mn,Ai=new jn,Ri=new We,Ci=new qe,Li=new qe,Pi=new We;class Ii extends te{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ei++}),this.uuid=se(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_e(t)?bi:Si)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return void 0!==this.attributes[t]}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;void 0!==e&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(void 0!==n){const e=(new fe).getNormalMatrix(t);n.applyNormalMatrix(e),n.needsUpdate=!0}const i=this.attributes.tangent;return void 0!==i&&(i.transformDirection(t),i.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}applyQuaternion(t){return wi.makeRotationFromQuaternion(t),this.applyMatrix4(wi),this}rotateX(t){return wi.makeRotationX(t),this.applyMatrix4(wi),this}rotateY(t){return wi.makeRotationY(t),this.applyMatrix4(wi),this}rotateZ(t){return wi.makeRotationZ(t),this.applyMatrix4(wi),this}translate(t,e,n){return wi.makeTranslation(t,e,n),this.applyMatrix4(wi),this}scale(t,e,n){return wi.makeScale(t,e,n),this.applyMatrix4(wi),this}lookAt(t){return Ai.lookAt(t),Ai.updateMatrix(),this.applyMatrix4(Ai.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const i=t[n];e.push(i.x,i.y,i.z||0)}return this.setAttribute("position",new Ti(e,3)),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new qe);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new We(-1/0,-1/0,-1/0),new We(1/0,1/0,1/0));if(void 0!==t){if(this.boundingBox.setFromBufferAttribute(t),e)for(let t=0,n=e.length;t<n;t++){const n=e[t];Ci.setFromBufferAttribute(n),this.morphTargetsRelative?(Pi.addVectors(this.boundingBox.min,Ci.min),this.boundingBox.expandByPoint(Pi),Pi.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(Pi)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new dn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new We,1/0);if(t){const n=this.boundingSphere.center;if(Ci.setFromBufferAttribute(t),e)for(let t=0,n=e.length;t<n;t++){const n=e[t];Li.setFromBufferAttribute(n),this.morphTargetsRelative?(Pi.addVectors(Ci.min,Li.min),Ci.expandByPoint(Pi),Pi.addVectors(Ci.max,Li.max),Ci.expandByPoint(Pi)):(Ci.expandByPoint(Li.min),Ci.expandByPoint(Li.max))}Ci.getCenter(n);let i=0;for(let e=0,r=t.count;e<r;e++)Pi.fromBufferAttribute(t,e),i=Math.max(i,n.distanceToSquared(Pi));if(e)for(let r=0,s=e.length;r<s;r++){const s=e[r],a=this.morphTargetsRelative;for(let e=0,r=s.count;e<r;e++)Pi.fromBufferAttribute(s,e),a&&(Ri.fromBufferAttribute(t,e),Pi.add(Ri)),i=Math.max(i,n.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(null===t||void 0===e.position||void 0===e.normal||void 0===e.uv)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");const n=t.array,i=e.position.array,r=e.normal.array,s=e.uv.array,a=i.length/3;!1===this.hasAttribute("tangent")&&this.setAttribute("tangent",new Mi(new Float32Array(4*a),4));const o=this.getAttribute("tangent").array,l=[],c=[];for(let t=0;t<a;t++)l[t]=new We,c[t]=new We;const h=new We,u=new We,d=new We,p=new me,m=new me,f=new me,g=new We,_=new We;function v(t,e,n){h.fromArray(i,3*t),u.fromArray(i,3*e),d.fromArray(i,3*n),p.fromArray(s,2*t),m.fromArray(s,2*e),f.fromArray(s,2*n),u.sub(h),d.sub(h),m.sub(p),f.sub(p);const r=1/(m.x*f.y-f.x*m.y);isFinite(r)&&(g.copy(u).multiplyScalar(f.y).addScaledVector(d,-m.y).multiplyScalar(r),_.copy(d).multiplyScalar(m.x).addScaledVector(u,-f.x).multiplyScalar(r),l[t].add(g),l[e].add(g),l[n].add(g),c[t].add(_),c[e].add(_),c[n].add(_))}let x=this.groups;0===x.length&&(x=[{start:0,count:n.length}]);for(let t=0,e=x.length;t<e;++t){const e=x[t],i=e.start;for(let t=i,r=i+e.count;t<r;t+=3)v(n[t+0],n[t+1],n[t+2])}const y=new We,M=new We,S=new We,b=new We;function T(t){S.fromArray(r,3*t),b.copy(S);const e=l[t];y.copy(e),y.sub(S.multiplyScalar(S.dot(e))).normalize(),M.crossVectors(b,e);const n=M.dot(c[t])<0?-1:1;o[4*t]=y.x,o[4*t+1]=y.y,o[4*t+2]=y.z,o[4*t+3]=n}for(let t=0,e=x.length;t<e;++t){const e=x[t],i=e.start;for(let t=i,r=i+e.count;t<r;t+=3)T(n[t+0]),T(n[t+1]),T(n[t+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(void 0!==e){let n=this.getAttribute("normal");if(void 0===n)n=new Mi(new Float32Array(3*e.count),3),this.setAttribute("normal",n);else for(let t=0,e=n.count;t<e;t++)n.setXYZ(t,0,0,0);const i=new We,r=new We,s=new We,a=new We,o=new We,l=new We,c=new We,h=new We;if(t)for(let u=0,d=t.count;u<d;u+=3){const d=t.getX(u+0),p=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),c.subVectors(s,r),h.subVectors(i,r),c.cross(h),a.fromBufferAttribute(n,d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),a.add(c),o.add(c),l.add(c),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let t=0,a=e.count;t<a;t+=3)i.fromBufferAttribute(e,t+0),r.fromBufferAttribute(e,t+1),s.fromBufferAttribute(e,t+2),c.subVectors(s,r),h.subVectors(i,r),c.cross(h),n.setXYZ(t+0,c.x,c.y,c.z),n.setXYZ(t+1,c.x,c.y,c.z),n.setXYZ(t+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pi.fromBufferAttribute(t,e),Pi.normalize(),t.setXYZ(e,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function t(t,e){const n=t.array,i=t.itemSize,r=t.normalized,s=new n.constructor(e.length*i);let a=0,o=0;for(let r=0,l=e.length;r<l;r++){a=t.isInterleavedBufferAttribute?e[r]*t.data.stride+t.offset:e[r]*i;for(let t=0;t<i;t++)s[o++]=n[a++]}return new Mi(s,i,r)}if(null===this.index)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ii,n=this.index.array,i=this.attributes;for(const r in i){const s=t(i[r],n);e.setAttribute(r,s)}const r=this.morphAttributes;for(const i in r){const s=[],a=r[i];for(let e=0,i=a.length;e<i;e++){const i=t(a[e],n);s.push(i)}e.morphAttributes[i]=s}e.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let t=0,n=s.length;t<n;t++){const n=s[t];e.addGroup(n.start,n.count,n.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,""!==this.name&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),void 0!==this.parameters){const e=this.parameters;for(const n in e)void 0!==e[n]&&(t[n]=e[n]);return t}t.data={attributes:{}};const e=this.index;null!==e&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const e in n){const i=n[e];t.data.attributes[e]=i.toJSON(t.data)}const i={};let r=!1;for(const e in this.morphAttributes){const n=this.morphAttributes[e],s=[];for(let e=0,i=n.length;e<i;e++){const i=n[e];s.push(i.toJSON(t.data))}s.length>0&&(i[e]=s,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return null!==a&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return(new this.constructor).copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;null!==n&&this.setIndex(n.clone(e));const i=t.attributes;for(const t in i){const n=i[t];this.setAttribute(t,n.clone(e))}const r=t.morphAttributes;for(const t in r){const n=[],i=r[t];for(let t=0,r=i.length;t<r;t++)n.push(i[t].clone(e));this.morphAttributes[t]=n}this.morphTargetsRelative=t.morphTargetsRelative;const s=t.groups;for(let t=0,e=s.length;t<e;t++){const e=s[t];this.addGroup(e.start,e.count,e.materialIndex)}const a=t.boundingBox;null!==a&&(this.boundingBox=a.clone());const o=t.boundingSphere;return null!==o&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ui=new Mn,Di=new yn,Ni=new dn,Oi=new We,Fi=new We,Bi=new We,zi=new We,Gi=new We,Hi=new We,Vi=new me,ki=new me,Wi=new me,Xi=new We,ji=new We,qi=new We,Yi=new We,Zi=new We;class Ji extends jn{constructor(t=new Ii,e=new pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),void 0!==t.morphTargetInfluences&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),void 0!==t.morphTargetDictionary&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){const n=t[e[0]];if(void 0!==n){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let t=0,e=n.length;t<e;t++){const e=n[t].name||String(t);this.morphTargetInfluences.push(0),this.morphTargetDictionary[e]=t}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Hi.set(0,0,0);for(let n=0,i=r.length;n<i;n++){const i=a[n],o=r[n];0!==i&&(Gi.fromBufferAttribute(o,t),s?Hi.addScaledVector(Gi,i):Hi.addScaledVector(Gi.sub(e),i))}e.add(Hi)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;if(void 0!==i){if(null===n.boundingSphere&&n.computeBoundingSphere(),Ni.copy(n.boundingSphere),Ni.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!1===Ni.containsPoint(Di.origin)){if(null===Di.intersectSphere(Ni,Oi))return;if(Di.origin.distanceToSquared(Oi)>(t.far-t.near)**2)return}Ui.copy(r).invert(),Di.copy(t.ray).applyMatrix4(Ui),null!==n.boundingBox&&!1===Di.intersectsBox(n.boundingBox)||this._computeIntersections(t,e,Di)}}_computeIntersections(t,e,n){let i;const r=this.geometry,s=this.material,a=r.index,o=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(null!==a)if(Array.isArray(s))for(let r=0,o=u.length;r<o;r++){const o=u[r],p=s[o.materialIndex];for(let r=Math.max(o.start,d.start),s=Math.min(a.count,Math.min(o.start+o.count,d.start+d.count));r<s;r+=3){i=Ki(this,p,t,n,l,c,h,a.getX(r),a.getX(r+1),a.getX(r+2)),i&&(i.faceIndex=Math.floor(r/3),i.face.materialIndex=o.materialIndex,e.push(i))}}else{for(let r=Math.max(0,d.start),o=Math.min(a.count,d.start+d.count);r<o;r+=3){i=Ki(this,s,t,n,l,c,h,a.getX(r),a.getX(r+1),a.getX(r+2)),i&&(i.faceIndex=Math.floor(r/3),e.push(i))}}else if(void 0!==o)if(Array.isArray(s))for(let r=0,a=u.length;r<a;r++){const a=u[r],p=s[a.materialIndex];for(let r=Math.max(a.start,d.start),s=Math.min(o.count,Math.min(a.start+a.count,d.start+d.count));r<s;r+=3){i=Ki(this,p,t,n,l,c,h,r,r+1,r+2),i&&(i.faceIndex=Math.floor(r/3),i.face.materialIndex=a.materialIndex,e.push(i))}}else{for(let r=Math.max(0,d.start),a=Math.min(o.count,d.start+d.count);r<a;r+=3){i=Ki(this,s,t,n,l,c,h,r,r+1,r+2),i&&(i.faceIndex=Math.floor(r/3),e.push(i))}}}}function Ki(t,e,n,i,r,o,l,c,h,u){t.getVertexPosition(c,Fi),t.getVertexPosition(h,Bi),t.getVertexPosition(u,zi);const d=function(t,e,n,i,r,o,l,c){let h;if(h=e.side===a?i.intersectTriangle(l,o,r,!0,c):i.intersectTriangle(r,o,l,e.side===s,c),null===h)return null;Zi.copy(c),Zi.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(Zi);return u<n.near||u>n.far?null:{distance:u,point:Zi.clone(),object:t}}(t,e,n,i,Fi,Bi,zi,Yi);if(d){r&&(Vi.fromBufferAttribute(r,c),ki.fromBufferAttribute(r,h),Wi.fromBufferAttribute(r,u),d.uv=ri.getInterpolation(Yi,Fi,Bi,zi,Vi,ki,Wi,new me)),o&&(Vi.fromBufferAttribute(o,c),ki.fromBufferAttribute(o,h),Wi.fromBufferAttribute(o,u),d.uv1=ri.getInterpolation(Yi,Fi,Bi,zi,Vi,ki,Wi,new me),d.uv2=d.uv1),l&&(Xi.fromBufferAttribute(l,c),ji.fromBufferAttribute(l,h),qi.fromBufferAttribute(l,u),d.normal=ri.getInterpolation(Yi,Fi,Bi,zi,Xi,ji,qi,new We),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const t={a:c,b:h,c:u,normal:new We,materialIndex:0};ri.getNormal(Fi,Bi,zi,t.normal),d.face=t}return d}class $i extends Ii{constructor(t=1,e=1,n=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:s};const a=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);const o=[],l=[],c=[],h=[];let u=0,d=0;function p(t,e,n,i,r,s,p,m,f,g,_){const v=s/f,x=p/g,y=s/2,M=p/2,S=m/2,b=f+1,T=g+1;let E=0,w=0;const A=new We;for(let s=0;s<T;s++){const a=s*x-M;for(let o=0;o<b;o++){const u=o*v-y;A[t]=u*i,A[e]=a*r,A[n]=S,l.push(A.x,A.y,A.z),A[t]=0,A[e]=0,A[n]=m>0?1:-1,c.push(A.x,A.y,A.z),h.push(o/f),h.push(1-s/g),E+=1}}for(let t=0;t<g;t++)for(let e=0;e<f;e++){const n=u+e+b*t,i=u+e+b*(t+1),r=u+(e+1)+b*(t+1),s=u+(e+1)+b*t;o.push(n,i,s),o.push(i,r,s),w+=6}a.addGroup(d,w,_),d+=w,u+=E}p("z","y","x",-1,-1,n,e,t,s,r,0),p("z","y","x",1,-1,n,e,-t,s,r,1),p("x","z","y",1,1,t,n,e,i,s,2),p("x","z","y",1,-1,t,n,-e,i,s,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(o),this.setAttribute("position",new Ti(l,3)),this.setAttribute("normal",new Ti(c,3)),this.setAttribute("uv",new Ti(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Qi(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function tr(t){const e={};for(let n=0;n<t.length;n++){const i=Qi(t[n]);for(const t in i)e[t]=i[t]}return e}function er(t){return null===t.getRenderTarget()?t.outputColorSpace:Re.workingColorSpace}const nr={clone:Qi,merge:tr};class ir extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader="void main() {\n\tgl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}",this.fragmentShader="void main() {\n\tgl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );\n}",this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,void 0!==t&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=function(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const i=this.uniforms[n].value;i&&i.isTexture?e.uniforms[n]={type:"t",value:i.toJSON(t).uuid}:i&&i.isColor?e.uniforms[n]={type:"c",value:i.getHex()}:i&&i.isVector2?e.uniforms[n]={type:"v2",value:i.toArray()}:i&&i.isVector3?e.uniforms[n]={type:"v3",value:i.toArray()}:i&&i.isVector4?e.uniforms[n]={type:"v4",value:i.toArray()}:i&&i.isMatrix3?e.uniforms[n]={type:"m3",value:i.toArray()}:i&&i.isMatrix4?e.uniforms[n]={type:"m4",value:i.toArray()}:e.uniforms[n]={value:i}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const t in this.extensions)!0===this.extensions[t]&&(n[t]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class rr extends jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mn,this.projectionMatrix=new Mn,this.projectionMatrixInverse=new Mn,this.coordinateSystem=$t}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return(new this.constructor).copy(this)}}class sr extends rr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=null===t.view?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=2*re*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(.5*ie*this.fov);return.5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*re*Math.atan(Math.tan(.5*ie*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,s){this.aspect=t/e,null===this.view&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){null!==this.view&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(.5*ie*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const s=this.view;if(null!==this.view&&this.view.enabled){const t=s.fullWidth,a=s.fullHeight;r+=s.offsetX*i/t,e-=s.offsetY*n/a,i*=s.width/t,n*=s.height/a}const a=this.filmOffset;0!==a&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,null!==this.view&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ar=-90;class or extends jn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new sr(ar,1,t,e);i.layers=this.layers,this.add(i);const r=new sr(ar,1,t,e);r.layers=this.layers,this.add(r);const s=new sr(ar,1,t,e);s.layers=this.layers,this.add(s);const a=new sr(ar,1,t,e);a.layers=this.layers,this.add(a);const o=new sr(ar,1,t,e);o.layers=this.layers,this.add(o);const l=new sr(ar,1,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,s,a,o]=e;for(const t of e)this.remove(t);if(t===$t)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else{if(t!==Qt)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1)}for(const t of e)this.add(t),t.updateMatrixWorld()}update(t,e){null===this.parent&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,s,a,o,l,c]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,s),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,o),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,i),t.render(e,c),t.setRenderTarget(h,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class lr extends Fe{constructor(t,e,n,i,r,s,a,o,l,c){super(t=void 0!==t?t:[],e=void 0!==e?e:b,n,i,r,s,a,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class cr extends Ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];void 0!==e.encoding&&(be("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Bt?Gt:zt),this.texture=new lr(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=void 0!==e.generateMipmaps&&e.generateMipmaps,this.texture.minFilter=void 0!==e.minFilter?e.minFilter:D}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:"\n\n\t\t\t\tvarying vec3 vWorldDirection;\n\n\t\t\t\tvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\n\t\t\t\t\treturn normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n\n\t\t\t\t}\n\n\t\t\t\tvoid main() {\n\n\t\t\t\t\tvWorldDirection = transformDirection( position, modelMatrix );\n\n\t\t\t\t\t#include <begin_vertex>\n\t\t\t\t\t#include <project_vertex>\n\n\t\t\t\t}\n\t\t\t",fragmentShader:"\n\n\t\t\t\tuniform sampler2D tEquirect;\n\n\t\t\t\tvarying vec3 vWorldDirection;\n\n\t\t\t\t#include <common>\n\n\t\t\t\tvoid main() {\n\n\t\t\t\t\tvec3 direction = normalize( vWorldDirection );\n\n\t\t\t\t\tvec2 sampleUV = equirectUv( direction );\n\n\t\t\t\t\tgl_FragColor = texture2D( tEquirect, sampleUV );\n\n\t\t\t\t}\n\t\t\t"},i=new $i(5,5,5),r=new ir({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:a,blending:0});r.uniforms.tEquirect.value=e;const s=new Ji(i,r),o=e.minFilter;e.minFilter===O&&(e.minFilter=D);return new or(1,10,this).update(t,s),e.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(r)}}const hr=new We,ur=new We,dr=new fe;class pr{constructor(t=new We(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=hr.subVectors(n,e).cross(ur.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(hr),i=this.normal.dot(n);if(0===i)return 0===this.distanceToPoint(t.start)?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||dr.getNormalMatrix(t),i=this.coplanarPoint(hr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return(new this.constructor).copy(this)}}const mr=new dn,fr=new We;class gr{constructor(t=new pr,e=new pr,n=new pr,i=new pr,r=new pr,s=new pr){this.planes=[t,e,n,i,r,s]}set(t,e,n,i,r,s){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(s),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3){const n=this.planes,i=t.elements,r=i[0],s=i[1],a=i[2],o=i[3],l=i[4],c=i[5],h=i[6],u=i[7],d=i[8],p=i[9],m=i[10],f=i[11],g=i[12],_=i[13],v=i[14],x=i[15];if(n[0].setComponents(o-r,u-l,f-d,x-g).normalize(),n[1].setComponents(o+r,u+l,f+d,x+g).normalize(),n[2].setComponents(o+s,u+c,f+p,x+_).normalize(),n[3].setComponents(o-s,u-c,f-p,x-_).normalize(),n[4].setComponents(o-a,u-h,f-m,x-v).normalize(),e===$t)n[5].setComponents(o+a,u+h,f+m,x+v).normalize();else{if(e!==Qt)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);n[5].setComponents(a,h,m,v).normalize()}return this}intersectsObject(t){if(void 0!==t.boundingSphere)null===t.boundingSphere&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;null===e.boundingSphere&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(t){return mr.center.set(0,0,0),mr.radius=.7071067811865476,mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let t=0;t<6;t++){if(e[t].distanceToPoint(n)<i)return!1}return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(fr.x=i.normal.x>0?t.max.x:t.min.x,fr.y=i.normal.y>0?t.max.y:t.min.y,fr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(fr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return(new this.constructor).copy(this)}}function _r(){let t=null,e=!1,n=null,i=null;function r(e,s){n(e,s),i=t.requestAnimationFrame(r)}return{start:function(){!0!==e&&null!==n&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(t){n=t},setContext:function(e){t=e}}}function vr(t,e){const n=e.isWebGL2,i=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),i.get(t)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);const n=i.get(e);n&&(t.deleteBuffer(n.buffer),i.delete(e))},update:function(e,r){if(e.isGLBufferAttribute){const t=i.get(e);return void((!t||t.version<e.version)&&i.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}e.isInterleavedBufferAttribute&&(e=e.data);const s=i.get(e);if(void 0===s)i.set(e,function(e,i){const r=e.array,s=e.usage,a=r.byteLength,o=t.createBuffer();let l;if(t.bindBuffer(i,o),t.bufferData(i,r,s),e.onUploadCallback(),r instanceof Float32Array)l=t.FLOAT;else if(r instanceof Uint16Array)if(e.isFloat16BufferAttribute){if(!n)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");l=t.HALF_FLOAT}else l=t.UNSIGNED_SHORT;else if(r instanceof Int16Array)l=t.SHORT;else if(r instanceof Uint32Array)l=t.UNSIGNED_INT;else if(r instanceof Int32Array)l=t.INT;else if(r instanceof Int8Array)l=t.BYTE;else if(r instanceof Uint8Array)l=t.UNSIGNED_BYTE;else{if(!(r instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+r);l=t.UNSIGNED_BYTE}return{buffer:o,type:l,bytesPerElement:r.BYTES_PER_ELEMENT,version:e.version,size:a}}(e,r));else if(s.version<e.version){if(s.size!==e.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");!function(e,i,r){const s=i.array,a=i._updateRange,o=i.updateRanges;if(t.bindBuffer(r,e),-1===a.count&&0===o.length&&t.bufferSubData(r,0,s),0!==o.length){for(let e=0,i=o.length;e<i;e++){const i=o[e];n?t.bufferSubData(r,i.start*s.BYTES_PER_ELEMENT,s,i.start,i.count):t.bufferSubData(r,i.start*s.BYTES_PER_ELEMENT,s.subarray(i.start,i.start+i.count))}i.clearUpdateRanges()}-1!==a.count&&(n?t.bufferSubData(r,a.offset*s.BYTES_PER_ELEMENT,s,a.offset,a.count):t.bufferSubData(r,a.offset*s.BYTES_PER_ELEMENT,s.subarray(a.offset,a.offset+a.count)),a.count=-1),i.onUploadCallback()}(s.buffer,e,r),s.version=e.version}}}}class xr extends Ii{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,s=e/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=t/a,u=e/o,d=[],p=[],m=[],f=[];for(let t=0;t<c;t++){const e=t*u-s;for(let n=0;n<l;n++){const i=n*h-r;p.push(i,-e,0),m.push(0,0,1),f.push(n/a),f.push(1-t/o)}}for(let t=0;t<o;t++)for(let e=0;e<a;e++){const n=e+l*t,i=e+l*(t+1),r=e+1+l*(t+1),s=e+1+l*t;d.push(n,i,s),d.push(i,r,s)}this.setIndex(d),this.setAttribute("position",new Ti(p,3)),this.setAttribute("normal",new Ti(m,3)),this.setAttribute("uv",new Ti(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xr(t.width,t.height,t.widthSegments,t.heightSegments)}}const yr={alphahash_fragment:"#ifdef USE_ALPHAHASH\n\tif ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;\n#endif",alphahash_pars_fragment:"#ifdef USE_ALPHAHASH\n\tconst float ALPHA_HASH_SCALE = 0.05;\n\tfloat hash2D( vec2 value ) {\n\t\treturn fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );\n\t}\n\tfloat hash3D( vec3 value ) {\n\t\treturn hash2D( vec2( hash2D( value.xy ), value.z ) );\n\t}\n\tfloat getAlphaHashThreshold( vec3 position ) {\n\t\tfloat maxDeriv = max(\n\t\t\tlength( dFdx( position.xyz ) ),\n\t\t\tlength( dFdy( position.xyz ) )\n\t\t);\n\t\tfloat pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );\n\t\tvec2 pixScales = vec2(\n\t\t\texp2( floor( log2( pixScale ) ) ),\n\t\t\texp2( ceil( log2( pixScale ) ) )\n\t\t);\n\t\tvec2 alpha = vec2(\n\t\t\thash3D( floor( pixScales.x * position.xyz ) ),\n\t\t\thash3D( floor( pixScales.y * position.xyz ) )\n\t\t);\n\t\tfloat lerpFactor = fract( log2( pixScale ) );\n\t\tfloat x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;\n\t\tfloat a = min( lerpFactor, 1.0 - lerpFactor );\n\t\tvec3 cases = vec3(\n\t\t\tx * x / ( 2.0 * a * ( 1.0 - a ) ),\n\t\t\t( x - 0.5 * a ) / ( 1.0 - a ),\n\t\t\t1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )\n\t\t);\n\t\tfloat threshold = ( x < ( 1.0 - a ) )\n\t\t\t? ( ( x < a ) ? cases.x : cases.y )\n\t\t\t: cases.z;\n\t\treturn clamp( threshold , 1.0e-6, 1.0 );\n\t}\n#endif",alphamap_fragment:"#ifdef USE_ALPHAMAP\n\tdiffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;\n#endif",alphamap_pars_fragment:"#ifdef USE_ALPHAMAP\n\tuniform sampler2D alphaMap;\n#endif",alphatest_fragment:"#ifdef USE_ALPHATEST\n\tif ( diffuseColor.a < alphaTest ) discard;\n#endif",alphatest_pars_fragment:"#ifdef USE_ALPHATEST\n\tuniform float alphaTest;\n#endif",aomap_fragment:"#ifdef USE_AOMAP\n\tfloat ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;\n\treflectedLight.indirectDiffuse *= ambientOcclusion;\n\t#if defined( USE_CLEARCOAT ) \n\t\tclearcoatSpecularIndirect *= ambientOcclusion;\n\t#endif\n\t#if defined( USE_SHEEN ) \n\t\tsheenSpecularIndirect *= ambientOcclusion;\n\t#endif\n\t#if defined( USE_ENVMAP ) && defined( STANDARD )\n\t\tfloat dotNV = saturate( dot( geometryNormal, geometryViewDir ) );\n\t\treflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );\n\t#endif\n#endif",aomap_pars_fragment:"#ifdef USE_AOMAP\n\tuniform sampler2D aoMap;\n\tuniform float aoMapIntensity;\n#endif",batching_pars_vertex:"#ifdef USE_BATCHING\n\tattribute float batchId;\n\tuniform highp sampler2D batchingTexture;\n\tmat4 getBatchingMatrix( const in float i ) {\n\t\tint size = textureSize( batchingTexture, 0 ).x;\n\t\tint j = int( i ) * 4;\n\t\tint x = j % size;\n\t\tint y = j / size;\n\t\tvec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );\n\t\tvec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );\n\t\tvec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );\n\t\tvec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );\n\t\treturn mat4( v1, v2, v3, v4 );\n\t}\n#endif",batching_vertex:"#ifdef USE_BATCHING\n\tmat4 batchingMatrix = getBatchingMatrix( batchId );\n#endif",begin_vertex:"vec3 transformed = vec3( position );\n#ifdef USE_ALPHAHASH\n\tvPosition = vec3( position );\n#endif",beginnormal_vertex:"vec3 objectNormal = vec3( normal );\n#ifdef USE_TANGENT\n\tvec3 objectTangent = vec3( tangent.xyz );\n#endif",bsdfs:"float G_BlinnPhong_Implicit( ) {\n\treturn 0.25;\n}\nfloat D_BlinnPhong( const in float shininess, const in float dotNH ) {\n\treturn RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );\n}\nvec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {\n\tvec3 halfDir = normalize( lightDir + viewDir );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat dotVH = saturate( dot( viewDir, halfDir ) );\n\tvec3 F = F_Schlick( specularColor, 1.0, dotVH );\n\tfloat G = G_BlinnPhong_Implicit( );\n\tfloat D = D_BlinnPhong( shininess, dotNH );\n\treturn F * ( G * D );\n} // validated",iridescence_fragment:"#ifdef USE_IRIDESCENCE\n\tconst mat3 XYZ_TO_REC709 = mat3(\n\t\t 3.2404542, -0.9692660,  0.0556434,\n\t\t-1.5371385,  1.8760108, -0.2040259,\n\t\t-0.4985314,  0.0415560,  1.0572252\n\t);\n\tvec3 Fresnel0ToIor( vec3 fresnel0 ) {\n\t\tvec3 sqrtF0 = sqrt( fresnel0 );\n\t\treturn ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );\n\t}\n\tvec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {\n\t\treturn pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );\n\t}\n\tfloat IorToFresnel0( float transmittedIor, float incidentIor ) {\n\t\treturn pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));\n\t}\n\tvec3 evalSensitivity( float OPD, vec3 shift ) {\n\t\tfloat phase = 2.0 * PI * OPD * 1.0e-9;\n\t\tvec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );\n\t\tvec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );\n\t\tvec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );\n\t\tvec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );\n\t\txyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );\n\t\txyz /= 1.0685e-7;\n\t\tvec3 rgb = XYZ_TO_REC709 * xyz;\n\t\treturn rgb;\n\t}\n\tvec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {\n\t\tvec3 I;\n\t\tfloat iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );\n\t\tfloat sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );\n\t\tfloat cosTheta2Sq = 1.0 - sinTheta2Sq;\n\t\tif ( cosTheta2Sq < 0.0 ) {\n\t\t\treturn vec3( 1.0 );\n\t\t}\n\t\tfloat cosTheta2 = sqrt( cosTheta2Sq );\n\t\tfloat R0 = IorToFresnel0( iridescenceIOR, outsideIOR );\n\t\tfloat R12 = F_Schlick( R0, 1.0, cosTheta1 );\n\t\tfloat T121 = 1.0 - R12;\n\t\tfloat phi12 = 0.0;\n\t\tif ( iridescenceIOR < outsideIOR ) phi12 = PI;\n\t\tfloat phi21 = PI - phi12;\n\t\tvec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );\t\tvec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );\n\t\tvec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );\n\t\tvec3 phi23 = vec3( 0.0 );\n\t\tif ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;\n\t\tif ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;\n\t\tif ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;\n\t\tfloat OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;\n\t\tvec3 phi = vec3( phi21 ) + phi23;\n\t\tvec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );\n\t\tvec3 r123 = sqrt( R123 );\n\t\tvec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );\n\t\tvec3 C0 = R12 + Rs;\n\t\tI = C0;\n\t\tvec3 Cm = Rs - T121;\n\t\tfor ( int m = 1; m <= 2; ++ m ) {\n\t\t\tCm *= r123;\n\t\t\tvec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );\n\t\t\tI += Cm * Sm;\n\t\t}\n\t\treturn max( I, vec3( 0.0 ) );\n\t}\n#endif",bumpmap_pars_fragment:"#ifdef USE_BUMPMAP\n\tuniform sampler2D bumpMap;\n\tuniform float bumpScale;\n\tvec2 dHdxy_fwd() {\n\t\tvec2 dSTdx = dFdx( vBumpMapUv );\n\t\tvec2 dSTdy = dFdy( vBumpMapUv );\n\t\tfloat Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;\n\t\tfloat dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;\n\t\tfloat dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;\n\t\treturn vec2( dBx, dBy );\n\t}\n\tvec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {\n\t\tvec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );\n\t\tvec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );\n\t\tvec3 vN = surf_norm;\n\t\tvec3 R1 = cross( vSigmaY, vN );\n\t\tvec3 R2 = cross( vN, vSigmaX );\n\t\tfloat fDet = dot( vSigmaX, R1 ) * faceDirection;\n\t\tvec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );\n\t\treturn normalize( abs( fDet ) * surf_norm - vGrad );\n\t}\n#endif",clipping_planes_fragment:"#if NUM_CLIPPING_PLANES > 0\n\tvec4 plane;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n\t\tplane = clippingPlanes[ i ];\n\t\tif ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;\n\t}\n\t#pragma unroll_loop_end\n\t#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n\t\tbool clipped = true;\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n\t\t\tplane = clippingPlanes[ i ];\n\t\t\tclipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t\tif ( clipped ) discard;\n\t#endif\n#endif",clipping_planes_pars_fragment:"#if NUM_CLIPPING_PLANES > 0\n\tvarying vec3 vClipPosition;\n\tuniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];\n#endif",clipping_planes_pars_vertex:"#if NUM_CLIPPING_PLANES > 0\n\tvarying vec3 vClipPosition;\n#endif",clipping_planes_vertex:"#if NUM_CLIPPING_PLANES > 0\n\tvClipPosition = - mvPosition.xyz;\n#endif",color_fragment:"#if defined( USE_COLOR_ALPHA )\n\tdiffuseColor *= vColor;\n#elif defined( USE_COLOR )\n\tdiffuseColor.rgb *= vColor;\n#endif",color_pars_fragment:"#if defined( USE_COLOR_ALPHA )\n\tvarying vec4 vColor;\n#elif defined( USE_COLOR )\n\tvarying vec3 vColor;\n#endif",color_pars_vertex:"#if defined( USE_COLOR_ALPHA )\n\tvarying vec4 vColor;\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )\n\tvarying vec3 vColor;\n#endif",color_vertex:"#if defined( USE_COLOR_ALPHA )\n\tvColor = vec4( 1.0 );\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )\n\tvColor = vec3( 1.0 );\n#endif\n#ifdef USE_COLOR\n\tvColor *= color;\n#endif\n#ifdef USE_INSTANCING_COLOR\n\tvColor.xyz *= instanceColor.xyz;\n#endif",common:"#define PI 3.141592653589793\n#define PI2 6.283185307179586\n#define PI_HALF 1.5707963267948966\n#define RECIPROCAL_PI 0.3183098861837907\n#define RECIPROCAL_PI2 0.15915494309189535\n#define EPSILON 1e-6\n#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\n#define whiteComplement( a ) ( 1.0 - saturate( a ) )\nfloat pow2( const in float x ) { return x*x; }\nvec3 pow2( const in vec3 x ) { return x*x; }\nfloat pow3( const in float x ) { return x*x*x; }\nfloat pow4( const in float x ) { float x2 = x*x; return x2*x2; }\nfloat max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }\nfloat average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }\nhighp float rand( const in vec2 uv ) {\n\tconst highp float a = 12.9898, b = 78.233, c = 43758.5453;\n\thighp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );\n\treturn fract( sin( sn ) * c );\n}\n#ifdef HIGH_PRECISION\n\tfloat precisionSafeLength( vec3 v ) { return length( v ); }\n#else\n\tfloat precisionSafeLength( vec3 v ) {\n\t\tfloat maxComponent = max3( abs( v ) );\n\t\treturn length( v / maxComponent ) * maxComponent;\n\t}\n#endif\nstruct IncidentLight {\n\tvec3 color;\n\tvec3 direction;\n\tbool visible;\n};\nstruct ReflectedLight {\n\tvec3 directDiffuse;\n\tvec3 directSpecular;\n\tvec3 indirectDiffuse;\n\tvec3 indirectSpecular;\n};\n#ifdef USE_ALPHAHASH\n\tvarying vec3 vPosition;\n#endif\nvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\treturn normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n}\nvec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {\n\treturn normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );\n}\nmat3 transposeMat3( const in mat3 m ) {\n\tmat3 tmp;\n\ttmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );\n\ttmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );\n\ttmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );\n\treturn tmp;\n}\nfloat luminance( const in vec3 rgb ) {\n\tconst vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );\n\treturn dot( weights, rgb );\n}\nbool isPerspectiveMatrix( mat4 m ) {\n\treturn m[ 2 ][ 3 ] == - 1.0;\n}\nvec2 equirectUv( in vec3 dir ) {\n\tfloat u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;\n\tfloat v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;\n\treturn vec2( u, v );\n}\nvec3 BRDF_Lambert( const in vec3 diffuseColor ) {\n\treturn RECIPROCAL_PI * diffuseColor;\n}\nvec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {\n\tfloat fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n\treturn f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n}\nfloat F_Schlick( const in float f0, const in float f90, const in float dotVH ) {\n\tfloat fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );\n\treturn f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );\n} // validated",cube_uv_reflection_fragment:"#ifdef ENVMAP_TYPE_CUBE_UV\n\t#define cubeUV_minMipLevel 4.0\n\t#define cubeUV_minTileSize 16.0\n\tfloat getFace( vec3 direction ) {\n\t\tvec3 absDirection = abs( direction );\n\t\tfloat face = - 1.0;\n\t\tif ( absDirection.x > absDirection.z ) {\n\t\t\tif ( absDirection.x > absDirection.y )\n\t\t\t\tface = direction.x > 0.0 ? 0.0 : 3.0;\n\t\t\telse\n\t\t\t\tface = direction.y > 0.0 ? 1.0 : 4.0;\n\t\t} else {\n\t\t\tif ( absDirection.z > absDirection.y )\n\t\t\t\tface = direction.z > 0.0 ? 2.0 : 5.0;\n\t\t\telse\n\t\t\t\tface = direction.y > 0.0 ? 1.0 : 4.0;\n\t\t}\n\t\treturn face;\n\t}\n\tvec2 getUV( vec3 direction, float face ) {\n\t\tvec2 uv;\n\t\tif ( face == 0.0 ) {\n\t\t\tuv = vec2( direction.z, direction.y ) / abs( direction.x );\n\t\t} else if ( face == 1.0 ) {\n\t\t\tuv = vec2( - direction.x, - direction.z ) / abs( direction.y );\n\t\t} else if ( face == 2.0 ) {\n\t\t\tuv = vec2( - direction.x, direction.y ) / abs( direction.z );\n\t\t} else if ( face == 3.0 ) {\n\t\t\tuv = vec2( - direction.z, direction.y ) / abs( direction.x );\n\t\t} else if ( face == 4.0 ) {\n\t\t\tuv = vec2( - direction.x, direction.z ) / abs( direction.y );\n\t\t} else {\n\t\t\tuv = vec2( direction.x, direction.y ) / abs( direction.z );\n\t\t}\n\t\treturn 0.5 * ( uv + 1.0 );\n\t}\n\tvec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {\n\t\tfloat face = getFace( direction );\n\t\tfloat filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );\n\t\tmipInt = max( mipInt, cubeUV_minMipLevel );\n\t\tfloat faceSize = exp2( mipInt );\n\t\thighp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;\n\t\tif ( face > 2.0 ) {\n\t\t\tuv.y += faceSize;\n\t\t\tface -= 3.0;\n\t\t}\n\t\tuv.x += face * faceSize;\n\t\tuv.x += filterInt * 3.0 * cubeUV_minTileSize;\n\t\tuv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );\n\t\tuv.x *= CUBEUV_TEXEL_WIDTH;\n\t\tuv.y *= CUBEUV_TEXEL_HEIGHT;\n\t\t#ifdef texture2DGradEXT\n\t\t\treturn texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;\n\t\t#else\n\t\t\treturn texture2D( envMap, uv ).rgb;\n\t\t#endif\n\t}\n\t#define cubeUV_r0 1.0\n\t#define cubeUV_m0 - 2.0\n\t#define cubeUV_r1 0.8\n\t#define cubeUV_m1 - 1.0\n\t#define cubeUV_r4 0.4\n\t#define cubeUV_m4 2.0\n\t#define cubeUV_r5 0.305\n\t#define cubeUV_m5 3.0\n\t#define cubeUV_r6 0.21\n\t#define cubeUV_m6 4.0\n\tfloat roughnessToMip( float roughness ) {\n\t\tfloat mip = 0.0;\n\t\tif ( roughness >= cubeUV_r1 ) {\n\t\t\tmip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;\n\t\t} else if ( roughness >= cubeUV_r4 ) {\n\t\t\tmip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;\n\t\t} else if ( roughness >= cubeUV_r5 ) {\n\t\t\tmip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;\n\t\t} else if ( roughness >= cubeUV_r6 ) {\n\t\t\tmip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;\n\t\t} else {\n\t\t\tmip = - 2.0 * log2( 1.16 * roughness );\t\t}\n\t\treturn mip;\n\t}\n\tvec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {\n\t\tfloat mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );\n\t\tfloat mipF = fract( mip );\n\t\tfloat mipInt = floor( mip );\n\t\tvec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );\n\t\tif ( mipF == 0.0 ) {\n\t\t\treturn vec4( color0, 1.0 );\n\t\t} else {\n\t\t\tvec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );\n\t\t\treturn vec4( mix( color0, color1, mipF ), 1.0 );\n\t\t}\n\t}\n#endif",defaultnormal_vertex:"vec3 transformedNormal = objectNormal;\n#ifdef USE_TANGENT\n\tvec3 transformedTangent = objectTangent;\n#endif\n#ifdef USE_BATCHING\n\tmat3 bm = mat3( batchingMatrix );\n\ttransformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );\n\ttransformedNormal = bm * transformedNormal;\n\t#ifdef USE_TANGENT\n\t\ttransformedTangent = bm * transformedTangent;\n\t#endif\n#endif\n#ifdef USE_INSTANCING\n\tmat3 im = mat3( instanceMatrix );\n\ttransformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );\n\ttransformedNormal = im * transformedNormal;\n\t#ifdef USE_TANGENT\n\t\ttransformedTangent = im * transformedTangent;\n\t#endif\n#endif\ntransformedNormal = normalMatrix * transformedNormal;\n#ifdef FLIP_SIDED\n\ttransformedNormal = - transformedNormal;\n#endif\n#ifdef USE_TANGENT\n\ttransformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;\n\t#ifdef FLIP_SIDED\n\t\ttransformedTangent = - transformedTangent;\n\t#endif\n#endif",displacementmap_pars_vertex:"#ifdef USE_DISPLACEMENTMAP\n\tuniform sampler2D displacementMap;\n\tuniform float displacementScale;\n\tuniform float displacementBias;\n#endif",displacementmap_vertex:"#ifdef USE_DISPLACEMENTMAP\n\ttransformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );\n#endif",emissivemap_fragment:"#ifdef USE_EMISSIVEMAP\n\tvec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );\n\ttotalEmissiveRadiance *= emissiveColor.rgb;\n#endif",emissivemap_pars_fragment:"#ifdef USE_EMISSIVEMAP\n\tuniform sampler2D emissiveMap;\n#endif",colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:"\nconst mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(\n\tvec3( 0.8224621, 0.177538, 0.0 ),\n\tvec3( 0.0331941, 0.9668058, 0.0 ),\n\tvec3( 0.0170827, 0.0723974, 0.9105199 )\n);\nconst mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(\n\tvec3( 1.2249401, - 0.2249404, 0.0 ),\n\tvec3( - 0.0420569, 1.0420571, 0.0 ),\n\tvec3( - 0.0196376, - 0.0786361, 1.0982735 )\n);\nvec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {\n\treturn vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );\n}\nvec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {\n\treturn vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );\n}\nvec4 LinearTransferOETF( in vec4 value ) {\n\treturn value;\n}\nvec4 sRGBTransferOETF( in vec4 value ) {\n\treturn vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );\n}\nvec4 LinearToLinear( in vec4 value ) {\n\treturn value;\n}\nvec4 LinearTosRGB( in vec4 value ) {\n\treturn sRGBTransferOETF( value );\n}",envmap_fragment:"#ifdef USE_ENVMAP\n\t#ifdef ENV_WORLDPOS\n\t\tvec3 cameraToFrag;\n\t\tif ( isOrthographic ) {\n\t\t\tcameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n\t\t} else {\n\t\t\tcameraToFrag = normalize( vWorldPosition - cameraPosition );\n\t\t}\n\t\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\t\t\tvec3 reflectVec = reflect( cameraToFrag, worldNormal );\n\t\t#else\n\t\t\tvec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );\n\t\t#endif\n\t#else\n\t\tvec3 reflectVec = vReflect;\n\t#endif\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tvec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );\n\t#else\n\t\tvec4 envColor = vec4( 0.0 );\n\t#endif\n\t#ifdef ENVMAP_BLENDING_MULTIPLY\n\t\toutgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );\n\t#elif defined( ENVMAP_BLENDING_MIX )\n\t\toutgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );\n\t#elif defined( ENVMAP_BLENDING_ADD )\n\t\toutgoingLight += envColor.xyz * specularStrength * reflectivity;\n\t#endif\n#endif",envmap_common_pars_fragment:"#ifdef USE_ENVMAP\n\tuniform float envMapIntensity;\n\tuniform float flipEnvMap;\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tuniform samplerCube envMap;\n\t#else\n\t\tuniform sampler2D envMap;\n\t#endif\n\t\n#endif",envmap_pars_fragment:"#ifdef USE_ENVMAP\n\tuniform float reflectivity;\n\t#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n\t\t#define ENV_WORLDPOS\n\t#endif\n\t#ifdef ENV_WORLDPOS\n\t\tvarying vec3 vWorldPosition;\n\t\tuniform float refractionRatio;\n\t#else\n\t\tvarying vec3 vReflect;\n\t#endif\n#endif",envmap_pars_vertex:"#ifdef USE_ENVMAP\n\t#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )\n\t\t#define ENV_WORLDPOS\n\t#endif\n\t#ifdef ENV_WORLDPOS\n\t\t\n\t\tvarying vec3 vWorldPosition;\n\t#else\n\t\tvarying vec3 vReflect;\n\t\tuniform float refractionRatio;\n\t#endif\n#endif",envmap_physical_pars_fragment:"#ifdef USE_ENVMAP\n\tvec3 getIBLIrradiance( const in vec3 normal ) {\n\t\t#ifdef ENVMAP_TYPE_CUBE_UV\n\t\t\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\t\t\tvec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );\n\t\t\treturn PI * envMapColor.rgb * envMapIntensity;\n\t\t#else\n\t\t\treturn vec3( 0.0 );\n\t\t#endif\n\t}\n\tvec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {\n\t\t#ifdef ENVMAP_TYPE_CUBE_UV\n\t\t\tvec3 reflectVec = reflect( - viewDir, normal );\n\t\t\treflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );\n\t\t\treflectVec = inverseTransformDirection( reflectVec, viewMatrix );\n\t\t\tvec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );\n\t\t\treturn envMapColor.rgb * envMapIntensity;\n\t\t#else\n\t\t\treturn vec3( 0.0 );\n\t\t#endif\n\t}\n\t#ifdef USE_ANISOTROPY\n\t\tvec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {\n\t\t\t#ifdef ENVMAP_TYPE_CUBE_UV\n\t\t\t\tvec3 bentNormal = cross( bitangent, viewDir );\n\t\t\t\tbentNormal = normalize( cross( bentNormal, bitangent ) );\n\t\t\t\tbentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );\n\t\t\t\treturn getIBLRadiance( viewDir, bentNormal, roughness );\n\t\t\t#else\n\t\t\t\treturn vec3( 0.0 );\n\t\t\t#endif\n\t\t}\n\t#endif\n#endif",envmap_vertex:"#ifdef USE_ENVMAP\n\t#ifdef ENV_WORLDPOS\n\t\tvWorldPosition = worldPosition.xyz;\n\t#else\n\t\tvec3 cameraToVertex;\n\t\tif ( isOrthographic ) {\n\t\t\tcameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n\t\t} else {\n\t\t\tcameraToVertex = normalize( worldPosition.xyz - cameraPosition );\n\t\t}\n\t\tvec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n\t\t#ifdef ENVMAP_MODE_REFLECTION\n\t\t\tvReflect = reflect( cameraToVertex, worldNormal );\n\t\t#else\n\t\t\tvReflect = refract( cameraToVertex, worldNormal, refractionRatio );\n\t\t#endif\n\t#endif\n#endif",fog_vertex:"#ifdef USE_FOG\n\tvFogDepth = - mvPosition.z;\n#endif",fog_pars_vertex:"#ifdef USE_FOG\n\tvarying float vFogDepth;\n#endif",fog_fragment:"#ifdef USE_FOG\n\t#ifdef FOG_EXP2\n\t\tfloat fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );\n\t#else\n\t\tfloat fogFactor = smoothstep( fogNear, fogFar, vFogDepth );\n\t#endif\n\tgl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n#endif",fog_pars_fragment:"#ifdef USE_FOG\n\tuniform vec3 fogColor;\n\tvarying float vFogDepth;\n\t#ifdef FOG_EXP2\n\t\tuniform float fogDensity;\n\t#else\n\t\tuniform float fogNear;\n\t\tuniform float fogFar;\n\t#endif\n#endif",gradientmap_pars_fragment:"#ifdef USE_GRADIENTMAP\n\tuniform sampler2D gradientMap;\n#endif\nvec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {\n\tfloat dotNL = dot( normal, lightDirection );\n\tvec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );\n\t#ifdef USE_GRADIENTMAP\n\t\treturn vec3( texture2D( gradientMap, coord ).r );\n\t#else\n\t\tvec2 fw = fwidth( coord ) * 0.5;\n\t\treturn mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );\n\t#endif\n}",lightmap_fragment:"#ifdef USE_LIGHTMAP\n\tvec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n\tvec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;\n\treflectedLight.indirectDiffuse += lightMapIrradiance;\n#endif",lightmap_pars_fragment:"#ifdef USE_LIGHTMAP\n\tuniform sampler2D lightMap;\n\tuniform float lightMapIntensity;\n#endif",lights_lambert_fragment:"LambertMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularStrength = specularStrength;",lights_lambert_pars_fragment:"varying vec3 vViewPosition;\nstruct LambertMaterial {\n\tvec3 diffuseColor;\n\tfloat specularStrength;\n};\nvoid RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_Lambert\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Lambert",lights_pars_begin:"uniform bool receiveShadow;\nuniform vec3 ambientLightColor;\n#if defined( USE_LIGHT_PROBES )\n\tuniform vec3 lightProbe[ 9 ];\n#endif\nvec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {\n\tfloat x = normal.x, y = normal.y, z = normal.z;\n\tvec3 result = shCoefficients[ 0 ] * 0.886227;\n\tresult += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;\n\tresult += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;\n\tresult += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;\n\tresult += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;\n\tresult += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;\n\tresult += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );\n\tresult += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;\n\tresult += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );\n\treturn result;\n}\nvec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {\n\tvec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n\tvec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );\n\treturn irradiance;\n}\nvec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {\n\tvec3 irradiance = ambientLightColor;\n\treturn irradiance;\n}\nfloat getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {\n\t#if defined ( LEGACY_LIGHTS )\n\t\tif ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {\n\t\t\treturn pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );\n\t\t}\n\t\treturn 1.0;\n\t#else\n\t\tfloat distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );\n\t\tif ( cutoffDistance > 0.0 ) {\n\t\t\tdistanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );\n\t\t}\n\t\treturn distanceFalloff;\n\t#endif\n}\nfloat getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {\n\treturn smoothstep( coneCosine, penumbraCosine, angleCosine );\n}\n#if NUM_DIR_LIGHTS > 0\n\tstruct DirectionalLight {\n\t\tvec3 direction;\n\t\tvec3 color;\n\t};\n\tuniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];\n\tvoid getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {\n\t\tlight.color = directionalLight.color;\n\t\tlight.direction = directionalLight.direction;\n\t\tlight.visible = true;\n\t}\n#endif\n#if NUM_POINT_LIGHTS > 0\n\tstruct PointLight {\n\t\tvec3 position;\n\t\tvec3 color;\n\t\tfloat distance;\n\t\tfloat decay;\n\t};\n\tuniform PointLight pointLights[ NUM_POINT_LIGHTS ];\n\tvoid getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {\n\t\tvec3 lVector = pointLight.position - geometryPosition;\n\t\tlight.direction = normalize( lVector );\n\t\tfloat lightDistance = length( lVector );\n\t\tlight.color = pointLight.color;\n\t\tlight.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );\n\t\tlight.visible = ( light.color != vec3( 0.0 ) );\n\t}\n#endif\n#if NUM_SPOT_LIGHTS > 0\n\tstruct SpotLight {\n\t\tvec3 position;\n\t\tvec3 direction;\n\t\tvec3 color;\n\t\tfloat distance;\n\t\tfloat decay;\n\t\tfloat coneCos;\n\t\tfloat penumbraCos;\n\t};\n\tuniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];\n\tvoid getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {\n\t\tvec3 lVector = spotLight.position - geometryPosition;\n\t\tlight.direction = normalize( lVector );\n\t\tfloat angleCos = dot( light.direction, spotLight.direction );\n\t\tfloat spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );\n\t\tif ( spotAttenuation > 0.0 ) {\n\t\t\tfloat lightDistance = length( lVector );\n\t\t\tlight.color = spotLight.color * spotAttenuation;\n\t\t\tlight.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );\n\t\t\tlight.visible = ( light.color != vec3( 0.0 ) );\n\t\t} else {\n\t\t\tlight.color = vec3( 0.0 );\n\t\t\tlight.visible = false;\n\t\t}\n\t}\n#endif\n#if NUM_RECT_AREA_LIGHTS > 0\n\tstruct RectAreaLight {\n\t\tvec3 color;\n\t\tvec3 position;\n\t\tvec3 halfWidth;\n\t\tvec3 halfHeight;\n\t};\n\tuniform sampler2D ltc_1;\tuniform sampler2D ltc_2;\n\tuniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];\n#endif\n#if NUM_HEMI_LIGHTS > 0\n\tstruct HemisphereLight {\n\t\tvec3 direction;\n\t\tvec3 skyColor;\n\t\tvec3 groundColor;\n\t};\n\tuniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];\n\tvec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {\n\t\tfloat dotNL = dot( normal, hemiLight.direction );\n\t\tfloat hemiDiffuseWeight = 0.5 * dotNL + 0.5;\n\t\tvec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );\n\t\treturn irradiance;\n\t}\n#endif",lights_toon_fragment:"ToonMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;",lights_toon_pars_fragment:"varying vec3 vViewPosition;\nstruct ToonMaterial {\n\tvec3 diffuseColor;\n};\nvoid RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n\tvec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_Toon\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Toon",lights_phong_fragment:"BlinnPhongMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularColor = specular;\nmaterial.specularShininess = shininess;\nmaterial.specularStrength = specularStrength;",lights_phong_pars_fragment:"varying vec3 vViewPosition;\nstruct BlinnPhongMaterial {\n\tvec3 diffuseColor;\n\tvec3 specularColor;\n\tfloat specularShininess;\n\tfloat specularStrength;\n};\nvoid RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n\treflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;\n}\nvoid RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\n#define RE_Direct\t\t\t\tRE_Direct_BlinnPhong\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_BlinnPhong",lights_physical_fragment:"PhysicalMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );\nvec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );\nfloat geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );\nmaterial.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;\nmaterial.roughness = min( material.roughness, 1.0 );\n#ifdef IOR\n\tmaterial.ior = ior;\n\t#ifdef USE_SPECULAR\n\t\tfloat specularIntensityFactor = specularIntensity;\n\t\tvec3 specularColorFactor = specularColor;\n\t\t#ifdef USE_SPECULAR_COLORMAP\n\t\t\tspecularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;\n\t\t#endif\n\t\t#ifdef USE_SPECULAR_INTENSITYMAP\n\t\t\tspecularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;\n\t\t#endif\n\t\tmaterial.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );\n\t#else\n\t\tfloat specularIntensityFactor = 1.0;\n\t\tvec3 specularColorFactor = vec3( 1.0 );\n\t\tmaterial.specularF90 = 1.0;\n\t#endif\n\tmaterial.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );\n#else\n\tmaterial.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );\n\tmaterial.specularF90 = 1.0;\n#endif\n#ifdef USE_CLEARCOAT\n\tmaterial.clearcoat = clearcoat;\n\tmaterial.clearcoatRoughness = clearcoatRoughness;\n\tmaterial.clearcoatF0 = vec3( 0.04 );\n\tmaterial.clearcoatF90 = 1.0;\n\t#ifdef USE_CLEARCOATMAP\n\t\tmaterial.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;\n\t#endif\n\t#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\t\tmaterial.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;\n\t#endif\n\tmaterial.clearcoat = saturate( material.clearcoat );\tmaterial.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );\n\tmaterial.clearcoatRoughness += geometryRoughness;\n\tmaterial.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );\n#endif\n#ifdef USE_IRIDESCENCE\n\tmaterial.iridescence = iridescence;\n\tmaterial.iridescenceIOR = iridescenceIOR;\n\t#ifdef USE_IRIDESCENCEMAP\n\t\tmaterial.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;\n\t#endif\n\t#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\t\tmaterial.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;\n\t#else\n\t\tmaterial.iridescenceThickness = iridescenceThicknessMaximum;\n\t#endif\n#endif\n#ifdef USE_SHEEN\n\tmaterial.sheenColor = sheenColor;\n\t#ifdef USE_SHEEN_COLORMAP\n\t\tmaterial.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;\n\t#endif\n\tmaterial.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );\n\t#ifdef USE_SHEEN_ROUGHNESSMAP\n\t\tmaterial.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;\n\t#endif\n#endif\n#ifdef USE_ANISOTROPY\n\t#ifdef USE_ANISOTROPYMAP\n\t\tmat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );\n\t\tvec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;\n\t\tvec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;\n\t#else\n\t\tvec2 anisotropyV = anisotropyVector;\n\t#endif\n\tmaterial.anisotropy = length( anisotropyV );\n\tif( material.anisotropy == 0.0 ) {\n\t\tanisotropyV = vec2( 1.0, 0.0 );\n\t} else {\n\t\tanisotropyV /= material.anisotropy;\n\t\tmaterial.anisotropy = saturate( material.anisotropy );\n\t}\n\tmaterial.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );\n\tmaterial.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;\n\tmaterial.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;\n#endif",lights_physical_pars_fragment:"struct PhysicalMaterial {\n\tvec3 diffuseColor;\n\tfloat roughness;\n\tvec3 specularColor;\n\tfloat specularF90;\n\t#ifdef USE_CLEARCOAT\n\t\tfloat clearcoat;\n\t\tfloat clearcoatRoughness;\n\t\tvec3 clearcoatF0;\n\t\tfloat clearcoatF90;\n\t#endif\n\t#ifdef USE_IRIDESCENCE\n\t\tfloat iridescence;\n\t\tfloat iridescenceIOR;\n\t\tfloat iridescenceThickness;\n\t\tvec3 iridescenceFresnel;\n\t\tvec3 iridescenceF0;\n\t#endif\n\t#ifdef USE_SHEEN\n\t\tvec3 sheenColor;\n\t\tfloat sheenRoughness;\n\t#endif\n\t#ifdef IOR\n\t\tfloat ior;\n\t#endif\n\t#ifdef USE_TRANSMISSION\n\t\tfloat transmission;\n\t\tfloat transmissionAlpha;\n\t\tfloat thickness;\n\t\tfloat attenuationDistance;\n\t\tvec3 attenuationColor;\n\t#endif\n\t#ifdef USE_ANISOTROPY\n\t\tfloat anisotropy;\n\t\tfloat alphaT;\n\t\tvec3 anisotropyT;\n\t\tvec3 anisotropyB;\n\t#endif\n};\nvec3 clearcoatSpecularDirect = vec3( 0.0 );\nvec3 clearcoatSpecularIndirect = vec3( 0.0 );\nvec3 sheenSpecularDirect = vec3( 0.0 );\nvec3 sheenSpecularIndirect = vec3(0.0 );\nvec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {\n    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );\n    float x2 = x * x;\n    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );\n    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );\n}\nfloat V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {\n\tfloat a2 = pow2( alpha );\n\tfloat gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n\tfloat gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n\treturn 0.5 / max( gv + gl, EPSILON );\n}\nfloat D_GGX( const in float alpha, const in float dotNH ) {\n\tfloat a2 = pow2( alpha );\n\tfloat denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;\n\treturn RECIPROCAL_PI * a2 / pow2( denom );\n}\n#ifdef USE_ANISOTROPY\n\tfloat V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {\n\t\tfloat gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );\n\t\tfloat gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );\n\t\tfloat v = 0.5 / ( gv + gl );\n\t\treturn saturate(v);\n\t}\n\tfloat D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {\n\t\tfloat a2 = alphaT * alphaB;\n\t\thighp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );\n\t\thighp float v2 = dot( v, v );\n\t\tfloat w2 = a2 / v2;\n\t\treturn RECIPROCAL_PI * a2 * pow2 ( w2 );\n\t}\n#endif\n#ifdef USE_CLEARCOAT\n\tvec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {\n\t\tvec3 f0 = material.clearcoatF0;\n\t\tfloat f90 = material.clearcoatF90;\n\t\tfloat roughness = material.clearcoatRoughness;\n\t\tfloat alpha = pow2( roughness );\n\t\tvec3 halfDir = normalize( lightDir + viewDir );\n\t\tfloat dotNL = saturate( dot( normal, lightDir ) );\n\t\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\t\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\t\tfloat dotVH = saturate( dot( viewDir, halfDir ) );\n\t\tvec3 F = F_Schlick( f0, f90, dotVH );\n\t\tfloat V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n\t\tfloat D = D_GGX( alpha, dotNH );\n\t\treturn F * ( V * D );\n\t}\n#endif\nvec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {\n\tvec3 f0 = material.specularColor;\n\tfloat f90 = material.specularF90;\n\tfloat roughness = material.roughness;\n\tfloat alpha = pow2( roughness );\n\tvec3 halfDir = normalize( lightDir + viewDir );\n\tfloat dotNL = saturate( dot( normal, lightDir ) );\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat dotVH = saturate( dot( viewDir, halfDir ) );\n\tvec3 F = F_Schlick( f0, f90, dotVH );\n\t#ifdef USE_IRIDESCENCE\n\t\tF = mix( F, material.iridescenceFresnel, material.iridescence );\n\t#endif\n\t#ifdef USE_ANISOTROPY\n\t\tfloat dotTL = dot( material.anisotropyT, lightDir );\n\t\tfloat dotTV = dot( material.anisotropyT, viewDir );\n\t\tfloat dotTH = dot( material.anisotropyT, halfDir );\n\t\tfloat dotBL = dot( material.anisotropyB, lightDir );\n\t\tfloat dotBV = dot( material.anisotropyB, viewDir );\n\t\tfloat dotBH = dot( material.anisotropyB, halfDir );\n\t\tfloat V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );\n\t\tfloat D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );\n\t#else\n\t\tfloat V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n\t\tfloat D = D_GGX( alpha, dotNH );\n\t#endif\n\treturn F * ( V * D );\n}\nvec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {\n\tconst float LUT_SIZE = 64.0;\n\tconst float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;\n\tconst float LUT_BIAS = 0.5 / LUT_SIZE;\n\tfloat dotNV = saturate( dot( N, V ) );\n\tvec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );\n\tuv = uv * LUT_SCALE + LUT_BIAS;\n\treturn uv;\n}\nfloat LTC_ClippedSphereFormFactor( const in vec3 f ) {\n\tfloat l = length( f );\n\treturn max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );\n}\nvec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {\n\tfloat x = dot( v1, v2 );\n\tfloat y = abs( x );\n\tfloat a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;\n\tfloat b = 3.4175940 + ( 4.1616724 + y ) * y;\n\tfloat v = a / b;\n\tfloat theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;\n\treturn cross( v1, v2 ) * theta_sintheta;\n}\nvec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {\n\tvec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];\n\tvec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];\n\tvec3 lightNormal = cross( v1, v2 );\n\tif( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );\n\tvec3 T1, T2;\n\tT1 = normalize( V - N * dot( V, N ) );\n\tT2 = - cross( N, T1 );\n\tmat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );\n\tvec3 coords[ 4 ];\n\tcoords[ 0 ] = mat * ( rectCoords[ 0 ] - P );\n\tcoords[ 1 ] = mat * ( rectCoords[ 1 ] - P );\n\tcoords[ 2 ] = mat * ( rectCoords[ 2 ] - P );\n\tcoords[ 3 ] = mat * ( rectCoords[ 3 ] - P );\n\tcoords[ 0 ] = normalize( coords[ 0 ] );\n\tcoords[ 1 ] = normalize( coords[ 1 ] );\n\tcoords[ 2 ] = normalize( coords[ 2 ] );\n\tcoords[ 3 ] = normalize( coords[ 3 ] );\n\tvec3 vectorFormFactor = vec3( 0.0 );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );\n\tvectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );\n\tfloat result = LTC_ClippedSphereFormFactor( vectorFormFactor );\n\treturn vec3( result );\n}\n#if defined( USE_SHEEN )\nfloat D_Charlie( float roughness, float dotNH ) {\n\tfloat alpha = pow2( roughness );\n\tfloat invAlpha = 1.0 / alpha;\n\tfloat cos2h = dotNH * dotNH;\n\tfloat sin2h = max( 1.0 - cos2h, 0.0078125 );\n\treturn ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );\n}\nfloat V_Neubelt( float dotNV, float dotNL ) {\n\treturn saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );\n}\nvec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {\n\tvec3 halfDir = normalize( lightDir + viewDir );\n\tfloat dotNL = saturate( dot( normal, lightDir ) );\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat dotNH = saturate( dot( normal, halfDir ) );\n\tfloat D = D_Charlie( sheenRoughness, dotNH );\n\tfloat V = V_Neubelt( dotNV, dotNL );\n\treturn sheenColor * ( D * V );\n}\n#endif\nfloat IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tfloat r2 = roughness * roughness;\n\tfloat a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;\n\tfloat b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;\n\tfloat DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );\n\treturn saturate( DG * RECIPROCAL_PI );\n}\nvec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {\n\tfloat dotNV = saturate( dot( normal, viewDir ) );\n\tconst vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );\n\tconst vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );\n\tvec4 r = roughness * c0 + c1;\n\tfloat a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;\n\tvec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;\n\treturn fab;\n}\nvec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {\n\tvec2 fab = DFGApprox( normal, viewDir, roughness );\n\treturn specularColor * fab.x + specularF90 * fab.y;\n}\n#ifdef USE_IRIDESCENCE\nvoid computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#else\nvoid computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n#endif\n\tvec2 fab = DFGApprox( normal, viewDir, roughness );\n\t#ifdef USE_IRIDESCENCE\n\t\tvec3 Fr = mix( specularColor, iridescenceF0, iridescence );\n\t#else\n\t\tvec3 Fr = specularColor;\n\t#endif\n\tvec3 FssEss = Fr * fab.x + specularF90 * fab.y;\n\tfloat Ess = fab.x + fab.y;\n\tfloat Ems = 1.0 - Ess;\n\tvec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;\tvec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );\n\tsingleScatter += FssEss;\n\tmultiScatter += Fms * Ems;\n}\n#if NUM_RECT_AREA_LIGHTS > 0\n\tvoid RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\t\tvec3 normal = geometryNormal;\n\t\tvec3 viewDir = geometryViewDir;\n\t\tvec3 position = geometryPosition;\n\t\tvec3 lightPos = rectAreaLight.position;\n\t\tvec3 halfWidth = rectAreaLight.halfWidth;\n\t\tvec3 halfHeight = rectAreaLight.halfHeight;\n\t\tvec3 lightColor = rectAreaLight.color;\n\t\tfloat roughness = material.roughness;\n\t\tvec3 rectCoords[ 4 ];\n\t\trectCoords[ 0 ] = lightPos + halfWidth - halfHeight;\t\trectCoords[ 1 ] = lightPos - halfWidth - halfHeight;\n\t\trectCoords[ 2 ] = lightPos - halfWidth + halfHeight;\n\t\trectCoords[ 3 ] = lightPos + halfWidth + halfHeight;\n\t\tvec2 uv = LTC_Uv( normal, viewDir, roughness );\n\t\tvec4 t1 = texture2D( ltc_1, uv );\n\t\tvec4 t2 = texture2D( ltc_2, uv );\n\t\tmat3 mInv = mat3(\n\t\t\tvec3( t1.x, 0, t1.y ),\n\t\t\tvec3(    0, 1,    0 ),\n\t\t\tvec3( t1.z, 0, t1.w )\n\t\t);\n\t\tvec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );\n\t\treflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );\n\t\treflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );\n\t}\n#endif\nvoid RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\tfloat dotNL = saturate( dot( geometryNormal, directLight.direction ) );\n\tvec3 irradiance = dotNL * directLight.color;\n\t#ifdef USE_CLEARCOAT\n\t\tfloat dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );\n\t\tvec3 ccIrradiance = dotNLcc * directLight.color;\n\t\tclearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );\n\t#endif\n\t#ifdef USE_SHEEN\n\t\tsheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );\n\t#endif\n\treflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );\n\treflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n\treflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {\n\t#ifdef USE_CLEARCOAT\n\t\tclearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );\n\t#endif\n\t#ifdef USE_SHEEN\n\t\tsheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );\n\t#endif\n\tvec3 singleScattering = vec3( 0.0 );\n\tvec3 multiScattering = vec3( 0.0 );\n\tvec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;\n\t#ifdef USE_IRIDESCENCE\n\t\tcomputeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );\n\t#else\n\t\tcomputeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );\n\t#endif\n\tvec3 totalScattering = singleScattering + multiScattering;\n\tvec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );\n\treflectedLight.indirectSpecular += radiance * singleScattering;\n\treflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;\n\treflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;\n}\n#define RE_Direct\t\t\t\tRE_Direct_Physical\n#define RE_Direct_RectArea\t\tRE_Direct_RectArea_Physical\n#define RE_IndirectDiffuse\t\tRE_IndirectDiffuse_Physical\n#define RE_IndirectSpecular\t\tRE_IndirectSpecular_Physical\nfloat computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {\n\treturn saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );\n}",lights_fragment_begin:"\nvec3 geometryPosition = - vViewPosition;\nvec3 geometryNormal = normal;\nvec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );\nvec3 geometryClearcoatNormal = vec3( 0.0 );\n#ifdef USE_CLEARCOAT\n\tgeometryClearcoatNormal = clearcoatNormal;\n#endif\n#ifdef USE_IRIDESCENCE\n\tfloat dotNVi = saturate( dot( normal, geometryViewDir ) );\n\tif ( material.iridescenceThickness == 0.0 ) {\n\t\tmaterial.iridescence = 0.0;\n\t} else {\n\t\tmaterial.iridescence = saturate( material.iridescence );\n\t}\n\tif ( material.iridescence > 0.0 ) {\n\t\tmaterial.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );\n\t\tmaterial.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );\n\t}\n#endif\nIncidentLight directLight;\n#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )\n\tPointLight pointLight;\n\t#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0\n\tPointLightShadow pointLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n\t\tpointLight = pointLights[ i ];\n\t\tgetPointLightInfo( pointLight, geometryPosition, directLight );\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )\n\t\tpointLightShadow = pointLightShadows[ i ];\n\t\tdirectLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )\n\tSpotLight spotLight;\n\tvec4 spotColor;\n\tvec3 spotLightCoord;\n\tbool inSpotLightMap;\n\t#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0\n\tSpotLightShadow spotLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n\t\tspotLight = spotLights[ i ];\n\t\tgetSpotLightInfo( spotLight, geometryPosition, directLight );\n\t\t#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n\t\t#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX\n\t\t#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\t#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS\n\t\t#else\n\t\t#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )\n\t\t#endif\n\t\t#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )\n\t\t\tspotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;\n\t\t\tinSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );\n\t\t\tspotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );\n\t\t\tdirectLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;\n\t\t#endif\n\t\t#undef SPOT_LIGHT_MAP_INDEX\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\tspotLightShadow = spotLightShadows[ i ];\n\t\tdirectLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )\n\tDirectionalLight directionalLight;\n\t#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0\n\tDirectionalLightShadow directionalLightShadow;\n\t#endif\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n\t\tdirectionalLight = directionalLights[ i ];\n\t\tgetDirectionalLightInfo( directionalLight, directLight );\n\t\t#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )\n\t\tdirectionalLightShadow = directionalLightShadows[ i ];\n\t\tdirectLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n\t\t#endif\n\t\tRE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )\n\tRectAreaLight rectAreaLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {\n\t\trectAreaLight = rectAreaLights[ i ];\n\t\tRE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n\t}\n\t#pragma unroll_loop_end\n#endif\n#if defined( RE_IndirectDiffuse )\n\tvec3 iblIrradiance = vec3( 0.0 );\n\tvec3 irradiance = getAmbientLightIrradiance( ambientLightColor );\n\t#if defined( USE_LIGHT_PROBES )\n\t\tirradiance += getLightProbeIrradiance( lightProbe, geometryNormal );\n\t#endif\n\t#if ( NUM_HEMI_LIGHTS > 0 )\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n\t\t\tirradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n#endif\n#if defined( RE_IndirectSpecular )\n\tvec3 radiance = vec3( 0.0 );\n\tvec3 clearcoatRadiance = vec3( 0.0 );\n#endif",lights_fragment_maps:"#if defined( RE_IndirectDiffuse )\n\t#ifdef USE_LIGHTMAP\n\t\tvec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n\t\tvec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;\n\t\tirradiance += lightMapIrradiance;\n\t#endif\n\t#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )\n\t\tiblIrradiance += getIBLIrradiance( geometryNormal );\n\t#endif\n#endif\n#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\n\t#ifdef USE_ANISOTROPY\n\t\tradiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );\n\t#else\n\t\tradiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );\n\t#endif\n\t#ifdef USE_CLEARCOAT\n\t\tclearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );\n\t#endif\n#endif",lights_fragment_end:"#if defined( RE_IndirectDiffuse )\n\tRE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif\n#if defined( RE_IndirectSpecular )\n\tRE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );\n#endif",logdepthbuf_fragment:"#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )\n\tgl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;\n#endif",logdepthbuf_pars_fragment:"#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )\n\tuniform float logDepthBufFC;\n\tvarying float vFragDepth;\n\tvarying float vIsPerspective;\n#endif",logdepthbuf_pars_vertex:"#ifdef USE_LOGDEPTHBUF\n\t#ifdef USE_LOGDEPTHBUF_EXT\n\t\tvarying float vFragDepth;\n\t\tvarying float vIsPerspective;\n\t#else\n\t\tuniform float logDepthBufFC;\n\t#endif\n#endif",logdepthbuf_vertex:"#ifdef USE_LOGDEPTHBUF\n\t#ifdef USE_LOGDEPTHBUF_EXT\n\t\tvFragDepth = 1.0 + gl_Position.w;\n\t\tvIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );\n\t#else\n\t\tif ( isPerspectiveMatrix( projectionMatrix ) ) {\n\t\t\tgl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;\n\t\t\tgl_Position.z *= gl_Position.w;\n\t\t}\n\t#endif\n#endif",map_fragment:"#ifdef USE_MAP\n\tvec4 sampledDiffuseColor = texture2D( map, vMapUv );\n\t#ifdef DECODE_VIDEO_TEXTURE\n\t\tsampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );\n\t\n\t#endif\n\tdiffuseColor *= sampledDiffuseColor;\n#endif",map_pars_fragment:"#ifdef USE_MAP\n\tuniform sampler2D map;\n#endif",map_particle_fragment:"#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n\t#if defined( USE_POINTS_UV )\n\t\tvec2 uv = vUv;\n\t#else\n\t\tvec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;\n\t#endif\n#endif\n#ifdef USE_MAP\n\tdiffuseColor *= texture2D( map, uv );\n#endif\n#ifdef USE_ALPHAMAP\n\tdiffuseColor.a *= texture2D( alphaMap, uv ).g;\n#endif",map_particle_pars_fragment:"#if defined( USE_POINTS_UV )\n\tvarying vec2 vUv;\n#else\n\t#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n\t\tuniform mat3 uvTransform;\n\t#endif\n#endif\n#ifdef USE_MAP\n\tuniform sampler2D map;\n#endif\n#ifdef USE_ALPHAMAP\n\tuniform sampler2D alphaMap;\n#endif",metalnessmap_fragment:"float metalnessFactor = metalness;\n#ifdef USE_METALNESSMAP\n\tvec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );\n\tmetalnessFactor *= texelMetalness.b;\n#endif",metalnessmap_pars_fragment:"#ifdef USE_METALNESSMAP\n\tuniform sampler2D metalnessMap;\n#endif",morphcolor_vertex:"#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )\n\tvColor *= morphTargetBaseInfluence;\n\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\t#if defined( USE_COLOR_ALPHA )\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];\n\t\t#elif defined( USE_COLOR )\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];\n\t\t#endif\n\t}\n#endif",morphnormal_vertex:"#ifdef USE_MORPHNORMALS\n\tobjectNormal *= morphTargetBaseInfluence;\n\t#ifdef MORPHTARGETS_TEXTURE\n\t\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];\n\t\t}\n\t#else\n\t\tobjectNormal += morphNormal0 * morphTargetInfluences[ 0 ];\n\t\tobjectNormal += morphNormal1 * morphTargetInfluences[ 1 ];\n\t\tobjectNormal += morphNormal2 * morphTargetInfluences[ 2 ];\n\t\tobjectNormal += morphNormal3 * morphTargetInfluences[ 3 ];\n\t#endif\n#endif",morphtarget_pars_vertex:"#ifdef USE_MORPHTARGETS\n\tuniform float morphTargetBaseInfluence;\n\t#ifdef MORPHTARGETS_TEXTURE\n\t\tuniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];\n\t\tuniform sampler2DArray morphTargetsTexture;\n\t\tuniform ivec2 morphTargetsTextureSize;\n\t\tvec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {\n\t\t\tint texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;\n\t\t\tint y = texelIndex / morphTargetsTextureSize.x;\n\t\t\tint x = texelIndex - y * morphTargetsTextureSize.x;\n\t\t\tivec3 morphUV = ivec3( x, y, morphTargetIndex );\n\t\t\treturn texelFetch( morphTargetsTexture, morphUV, 0 );\n\t\t}\n\t#else\n\t\t#ifndef USE_MORPHNORMALS\n\t\t\tuniform float morphTargetInfluences[ 8 ];\n\t\t#else\n\t\t\tuniform float morphTargetInfluences[ 4 ];\n\t\t#endif\n\t#endif\n#endif",morphtarget_vertex:"#ifdef USE_MORPHTARGETS\n\ttransformed *= morphTargetBaseInfluence;\n\t#ifdef MORPHTARGETS_TEXTURE\n\t\tfor ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {\n\t\t\tif ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];\n\t\t}\n\t#else\n\t\ttransformed += morphTarget0 * morphTargetInfluences[ 0 ];\n\t\ttransformed += morphTarget1 * morphTargetInfluences[ 1 ];\n\t\ttransformed += morphTarget2 * morphTargetInfluences[ 2 ];\n\t\ttransformed += morphTarget3 * morphTargetInfluences[ 3 ];\n\t\t#ifndef USE_MORPHNORMALS\n\t\t\ttransformed += morphTarget4 * morphTargetInfluences[ 4 ];\n\t\t\ttransformed += morphTarget5 * morphTargetInfluences[ 5 ];\n\t\t\ttransformed += morphTarget6 * morphTargetInfluences[ 6 ];\n\t\t\ttransformed += morphTarget7 * morphTargetInfluences[ 7 ];\n\t\t#endif\n\t#endif\n#endif",normal_fragment_begin:"float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;\n#ifdef FLAT_SHADED\n\tvec3 fdx = dFdx( vViewPosition );\n\tvec3 fdy = dFdy( vViewPosition );\n\tvec3 normal = normalize( cross( fdx, fdy ) );\n#else\n\tvec3 normal = normalize( vNormal );\n\t#ifdef DOUBLE_SIDED\n\t\tnormal *= faceDirection;\n\t#endif\n#endif\n#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )\n\t#ifdef USE_TANGENT\n\t\tmat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n\t#else\n\t\tmat3 tbn = getTangentFrame( - vViewPosition, normal,\n\t\t#if defined( USE_NORMALMAP )\n\t\t\tvNormalMapUv\n\t\t#elif defined( USE_CLEARCOAT_NORMALMAP )\n\t\t\tvClearcoatNormalMapUv\n\t\t#else\n\t\t\tvUv\n\t\t#endif\n\t\t);\n\t#endif\n\t#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n\t\ttbn[0] *= faceDirection;\n\t\ttbn[1] *= faceDirection;\n\t#endif\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\t#ifdef USE_TANGENT\n\t\tmat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n\t#else\n\t\tmat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );\n\t#endif\n\t#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n\t\ttbn2[0] *= faceDirection;\n\t\ttbn2[1] *= faceDirection;\n\t#endif\n#endif\nvec3 nonPerturbedNormal = normal;",normal_fragment_maps:"#ifdef USE_NORMALMAP_OBJECTSPACE\n\tnormal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n\t#ifdef FLIP_SIDED\n\t\tnormal = - normal;\n\t#endif\n\t#ifdef DOUBLE_SIDED\n\t\tnormal = normal * faceDirection;\n\t#endif\n\tnormal = normalize( normalMatrix * normal );\n#elif defined( USE_NORMALMAP_TANGENTSPACE )\n\tvec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;\n\tmapN.xy *= normalScale;\n\tnormal = normalize( tbn * mapN );\n#elif defined( USE_BUMPMAP )\n\tnormal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );\n#endif",normal_pars_fragment:"#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif",normal_pars_vertex:"#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n\t#ifdef USE_TANGENT\n\t\tvarying vec3 vTangent;\n\t\tvarying vec3 vBitangent;\n\t#endif\n#endif",normal_vertex:"#ifndef FLAT_SHADED\n\tvNormal = normalize( transformedNormal );\n\t#ifdef USE_TANGENT\n\t\tvTangent = normalize( transformedTangent );\n\t\tvBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n\t#endif\n#endif",normalmap_pars_fragment:"#ifdef USE_NORMALMAP\n\tuniform sampler2D normalMap;\n\tuniform vec2 normalScale;\n#endif\n#ifdef USE_NORMALMAP_OBJECTSPACE\n\tuniform mat3 normalMatrix;\n#endif\n#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )\n\tmat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {\n\t\tvec3 q0 = dFdx( eye_pos.xyz );\n\t\tvec3 q1 = dFdy( eye_pos.xyz );\n\t\tvec2 st0 = dFdx( uv.st );\n\t\tvec2 st1 = dFdy( uv.st );\n\t\tvec3 N = surf_norm;\n\t\tvec3 q1perp = cross( q1, N );\n\t\tvec3 q0perp = cross( N, q0 );\n\t\tvec3 T = q1perp * st0.x + q0perp * st1.x;\n\t\tvec3 B = q1perp * st0.y + q0perp * st1.y;\n\t\tfloat det = max( dot( T, T ), dot( B, B ) );\n\t\tfloat scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );\n\t\treturn mat3( T * scale, B * scale, N );\n\t}\n#endif",clearcoat_normal_fragment_begin:"#ifdef USE_CLEARCOAT\n\tvec3 clearcoatNormal = nonPerturbedNormal;\n#endif",clearcoat_normal_fragment_maps:"#ifdef USE_CLEARCOAT_NORMALMAP\n\tvec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;\n\tclearcoatMapN.xy *= clearcoatNormalScale;\n\tclearcoatNormal = normalize( tbn2 * clearcoatMapN );\n#endif",clearcoat_pars_fragment:"#ifdef USE_CLEARCOATMAP\n\tuniform sampler2D clearcoatMap;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tuniform sampler2D clearcoatNormalMap;\n\tuniform vec2 clearcoatNormalScale;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tuniform sampler2D clearcoatRoughnessMap;\n#endif",iridescence_pars_fragment:"#ifdef USE_IRIDESCENCEMAP\n\tuniform sampler2D iridescenceMap;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tuniform sampler2D iridescenceThicknessMap;\n#endif",opaque_fragment:"#ifdef OPAQUE\ndiffuseColor.a = 1.0;\n#endif\n#ifdef USE_TRANSMISSION\ndiffuseColor.a *= material.transmissionAlpha;\n#endif\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );",packing:"vec3 packNormalToRGB( const in vec3 normal ) {\n\treturn normalize( normal ) * 0.5 + 0.5;\n}\nvec3 unpackRGBToNormal( const in vec3 rgb ) {\n\treturn 2.0 * rgb.xyz - 1.0;\n}\nconst float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;\nconst vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );\nconst vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );\nconst float ShiftRight8 = 1. / 256.;\nvec4 packDepthToRGBA( const in float v ) {\n\tvec4 r = vec4( fract( v * PackFactors ), v );\n\tr.yzw -= r.xyz * ShiftRight8;\treturn r * PackUpscale;\n}\nfloat unpackRGBAToDepth( const in vec4 v ) {\n\treturn dot( v, UnpackFactors );\n}\nvec2 packDepthToRG( in highp float v ) {\n\treturn packDepthToRGBA( v ).yx;\n}\nfloat unpackRGToDepth( const in highp vec2 v ) {\n\treturn unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );\n}\nvec4 pack2HalfToRGBA( vec2 v ) {\n\tvec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );\n\treturn vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );\n}\nvec2 unpackRGBATo2Half( vec4 v ) {\n\treturn vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );\n}\nfloat viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {\n\treturn ( viewZ + near ) / ( near - far );\n}\nfloat orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {\n\treturn depth * ( near - far ) - near;\n}\nfloat viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {\n\treturn ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );\n}\nfloat perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {\n\treturn ( near * far ) / ( ( far - near ) * depth - far );\n}",premultiplied_alpha_fragment:"#ifdef PREMULTIPLIED_ALPHA\n\tgl_FragColor.rgb *= gl_FragColor.a;\n#endif",project_vertex:"vec4 mvPosition = vec4( transformed, 1.0 );\n#ifdef USE_BATCHING\n\tmvPosition = batchingMatrix * mvPosition;\n#endif\n#ifdef USE_INSTANCING\n\tmvPosition = instanceMatrix * mvPosition;\n#endif\nmvPosition = modelViewMatrix * mvPosition;\ngl_Position = projectionMatrix * mvPosition;",dithering_fragment:"#ifdef DITHERING\n\tgl_FragColor.rgb = dithering( gl_FragColor.rgb );\n#endif",dithering_pars_fragment:"#ifdef DITHERING\n\tvec3 dithering( vec3 color ) {\n\t\tfloat grid_position = rand( gl_FragCoord.xy );\n\t\tvec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );\n\t\tdither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );\n\t\treturn color + dither_shift_RGB;\n\t}\n#endif",roughnessmap_fragment:"float roughnessFactor = roughness;\n#ifdef USE_ROUGHNESSMAP\n\tvec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );\n\troughnessFactor *= texelRoughness.g;\n#endif",roughnessmap_pars_fragment:"#ifdef USE_ROUGHNESSMAP\n\tuniform sampler2D roughnessMap;\n#endif",shadowmap_pars_fragment:"#if NUM_SPOT_LIGHT_COORDS > 0\n\tvarying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#if NUM_SPOT_LIGHT_MAPS > 0\n\tuniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];\n#endif\n#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tvarying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tstruct DirectionalLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];\n\t\tstruct SpotLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\tuniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tstruct PointLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t\tfloat shadowCameraNear;\n\t\t\tfloat shadowCameraFar;\n\t\t};\n\t\tuniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n\t#endif\n\tfloat texture2DCompare( sampler2D depths, vec2 uv, float compare ) {\n\t\treturn step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );\n\t}\n\tvec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {\n\t\treturn unpackRGBATo2Half( texture2D( shadow, uv ) );\n\t}\n\tfloat VSMShadow (sampler2D shadow, vec2 uv, float compare ){\n\t\tfloat occlusion = 1.0;\n\t\tvec2 distribution = texture2DDistribution( shadow, uv );\n\t\tfloat hard_shadow = step( compare , distribution.x );\n\t\tif (hard_shadow != 1.0 ) {\n\t\t\tfloat distance = compare - distribution.x ;\n\t\t\tfloat variance = max( 0.00000, distribution.y * distribution.y );\n\t\t\tfloat softness_probability = variance / (variance + distance * distance );\t\t\tsoftness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );\t\t\tocclusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );\n\t\t}\n\t\treturn occlusion;\n\t}\n\tfloat getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n\t\tfloat shadow = 1.0;\n\t\tshadowCoord.xyz /= shadowCoord.w;\n\t\tshadowCoord.z += shadowBias;\n\t\tbool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;\n\t\tbool frustumTest = inFrustum && shadowCoord.z <= 1.0;\n\t\tif ( frustumTest ) {\n\t\t#if defined( SHADOWMAP_TYPE_PCF )\n\t\t\tvec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n\t\t\tfloat dx0 = - texelSize.x * shadowRadius;\n\t\t\tfloat dy0 = - texelSize.y * shadowRadius;\n\t\t\tfloat dx1 = + texelSize.x * shadowRadius;\n\t\t\tfloat dy1 = + texelSize.y * shadowRadius;\n\t\t\tfloat dx2 = dx0 / 2.0;\n\t\t\tfloat dy2 = dy0 / 2.0;\n\t\t\tfloat dx3 = dx1 / 2.0;\n\t\t\tfloat dy3 = dy1 / 2.0;\n\t\t\tshadow = (\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )\n\t\t\t) * ( 1.0 / 17.0 );\n\t\t#elif defined( SHADOWMAP_TYPE_PCF_SOFT )\n\t\t\tvec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n\t\t\tfloat dx = texelSize.x;\n\t\t\tfloat dy = texelSize.y;\n\t\t\tvec2 uv = shadowCoord.xy;\n\t\t\tvec2 f = fract( uv * shadowMapSize + 0.5 );\n\t\t\tuv -= f * texelSize;\n\t\t\tshadow = (\n\t\t\t\ttexture2DCompare( shadowMap, uv, shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +\n\t\t\t\ttexture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),\n\t\t\t\t\t f.x ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),\n\t\t\t\t\t f.x ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t f.y ) +\n\t\t\t\tmix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t f.y ) +\n\t\t\t\tmix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t\t  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),\n\t\t\t\t\t\t  f.x ),\n\t\t\t\t\t mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t\t  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),\n\t\t\t\t\t\t  f.x ),\n\t\t\t\t\t f.y )\n\t\t\t) * ( 1.0 / 9.0 );\n\t\t#elif defined( SHADOWMAP_TYPE_VSM )\n\t\t\tshadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );\n\t\t#else\n\t\t\tshadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );\n\t\t#endif\n\t\t}\n\t\treturn shadow;\n\t}\n\tvec2 cubeToUV( vec3 v, float texelSizeY ) {\n\t\tvec3 absV = abs( v );\n\t\tfloat scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );\n\t\tabsV *= scaleToCube;\n\t\tv *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );\n\t\tvec2 planar = v.xy;\n\t\tfloat almostATexel = 1.5 * texelSizeY;\n\t\tfloat almostOne = 1.0 - almostATexel;\n\t\tif ( absV.z >= almostOne ) {\n\t\t\tif ( v.z > 0.0 )\n\t\t\t\tplanar.x = 4.0 - v.x;\n\t\t} else if ( absV.x >= almostOne ) {\n\t\t\tfloat signX = sign( v.x );\n\t\t\tplanar.x = v.z * signX + 2.0 * signX;\n\t\t} else if ( absV.y >= almostOne ) {\n\t\t\tfloat signY = sign( v.y );\n\t\t\tplanar.x = v.x + 2.0 * signY + 2.0;\n\t\t\tplanar.y = v.z * signY - 2.0;\n\t\t}\n\t\treturn vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );\n\t}\n\tfloat getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {\n\t\tvec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );\n\t\tvec3 lightToPosition = shadowCoord.xyz;\n\t\tfloat dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );\t\tdp += shadowBias;\n\t\tvec3 bd3D = normalize( lightToPosition );\n\t\t#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )\n\t\t\tvec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;\n\t\t\treturn (\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +\n\t\t\t\ttexture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )\n\t\t\t) * ( 1.0 / 9.0 );\n\t\t#else\n\t\t\treturn texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );\n\t\t#endif\n\t}\n#endif",shadowmap_pars_vertex:"#if NUM_SPOT_LIGHT_COORDS > 0\n\tuniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];\n\tvarying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];\n#endif\n#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\tuniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tvarying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n\t\tstruct DirectionalLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\t\tstruct SpotLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t};\n\t\tuniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\tuniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tvarying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n\t\tstruct PointLightShadow {\n\t\t\tfloat shadowBias;\n\t\t\tfloat shadowNormalBias;\n\t\t\tfloat shadowRadius;\n\t\t\tvec2 shadowMapSize;\n\t\t\tfloat shadowCameraNear;\n\t\t\tfloat shadowCameraFar;\n\t\t};\n\t\tuniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n\t#endif\n#endif",shadowmap_vertex:"#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )\n\tvec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n\tvec4 shadowWorldPosition;\n#endif\n#if defined( USE_SHADOWMAP )\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n\t\t\tshadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );\n\t\t\tvDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\t\t#pragma unroll_loop_start\n\t\tfor ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n\t\t\tshadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );\n\t\t\tvPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;\n\t\t}\n\t\t#pragma unroll_loop_end\n\t#endif\n#endif\n#if NUM_SPOT_LIGHT_COORDS > 0\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {\n\t\tshadowWorldPosition = worldPosition;\n\t\t#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n\t\t\tshadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;\n\t\t#endif\n\t\tvSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;\n\t}\n\t#pragma unroll_loop_end\n#endif",shadowmask_pars_fragment:"float getShadowMask() {\n\tfloat shadow = 1.0;\n\t#ifdef USE_SHADOWMAP\n\t#if NUM_DIR_LIGHT_SHADOWS > 0\n\tDirectionalLightShadow directionalLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n\t\tdirectionalLight = directionalLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_SPOT_LIGHT_SHADOWS > 0\n\tSpotLightShadow spotLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n\t\tspotLight = spotLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#if NUM_POINT_LIGHT_SHADOWS > 0\n\tPointLightShadow pointLight;\n\t#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n\t\tpointLight = pointLightShadows[ i ];\n\t\tshadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;\n\t}\n\t#pragma unroll_loop_end\n\t#endif\n\t#endif\n\treturn shadow;\n}",skinbase_vertex:"#ifdef USE_SKINNING\n\tmat4 boneMatX = getBoneMatrix( skinIndex.x );\n\tmat4 boneMatY = getBoneMatrix( skinIndex.y );\n\tmat4 boneMatZ = getBoneMatrix( skinIndex.z );\n\tmat4 boneMatW = getBoneMatrix( skinIndex.w );\n#endif",skinning_pars_vertex:"#ifdef USE_SKINNING\n\tuniform mat4 bindMatrix;\n\tuniform mat4 bindMatrixInverse;\n\tuniform highp sampler2D boneTexture;\n\tmat4 getBoneMatrix( const in float i ) {\n\t\tint size = textureSize( boneTexture, 0 ).x;\n\t\tint j = int( i ) * 4;\n\t\tint x = j % size;\n\t\tint y = j / size;\n\t\tvec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );\n\t\tvec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );\n\t\tvec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );\n\t\tvec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );\n\t\treturn mat4( v1, v2, v3, v4 );\n\t}\n#endif",skinning_vertex:"#ifdef USE_SKINNING\n\tvec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );\n\tvec4 skinned = vec4( 0.0 );\n\tskinned += boneMatX * skinVertex * skinWeight.x;\n\tskinned += boneMatY * skinVertex * skinWeight.y;\n\tskinned += boneMatZ * skinVertex * skinWeight.z;\n\tskinned += boneMatW * skinVertex * skinWeight.w;\n\ttransformed = ( bindMatrixInverse * skinned ).xyz;\n#endif",skinnormal_vertex:"#ifdef USE_SKINNING\n\tmat4 skinMatrix = mat4( 0.0 );\n\tskinMatrix += skinWeight.x * boneMatX;\n\tskinMatrix += skinWeight.y * boneMatY;\n\tskinMatrix += skinWeight.z * boneMatZ;\n\tskinMatrix += skinWeight.w * boneMatW;\n\tskinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;\n\tobjectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;\n\t#ifdef USE_TANGENT\n\t\tobjectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n\t#endif\n#endif",specularmap_fragment:"float specularStrength;\n#ifdef USE_SPECULARMAP\n\tvec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );\n\tspecularStrength = texelSpecular.r;\n#else\n\tspecularStrength = 1.0;\n#endif",specularmap_pars_fragment:"#ifdef USE_SPECULARMAP\n\tuniform sampler2D specularMap;\n#endif",tonemapping_fragment:"#if defined( TONE_MAPPING )\n\tgl_FragColor.rgb = toneMapping( gl_FragColor.rgb );\n#endif",tonemapping_pars_fragment:"#ifndef saturate\n#define saturate( a ) clamp( a, 0.0, 1.0 )\n#endif\nuniform float toneMappingExposure;\nvec3 LinearToneMapping( vec3 color ) {\n\treturn saturate( toneMappingExposure * color );\n}\nvec3 ReinhardToneMapping( vec3 color ) {\n\tcolor *= toneMappingExposure;\n\treturn saturate( color / ( vec3( 1.0 ) + color ) );\n}\nvec3 OptimizedCineonToneMapping( vec3 color ) {\n\tcolor *= toneMappingExposure;\n\tcolor = max( vec3( 0.0 ), color - 0.004 );\n\treturn pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );\n}\nvec3 RRTAndODTFit( vec3 v ) {\n\tvec3 a = v * ( v + 0.0245786 ) - 0.000090537;\n\tvec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;\n\treturn a / b;\n}\nvec3 ACESFilmicToneMapping( vec3 color ) {\n\tconst mat3 ACESInputMat = mat3(\n\t\tvec3( 0.59719, 0.07600, 0.02840 ),\t\tvec3( 0.35458, 0.90834, 0.13383 ),\n\t\tvec3( 0.04823, 0.01566, 0.83777 )\n\t);\n\tconst mat3 ACESOutputMat = mat3(\n\t\tvec3(  1.60475, -0.10208, -0.00327 ),\t\tvec3( -0.53108,  1.10813, -0.07276 ),\n\t\tvec3( -0.07367, -0.00605,  1.07602 )\n\t);\n\tcolor *= toneMappingExposure / 0.6;\n\tcolor = ACESInputMat * color;\n\tcolor = RRTAndODTFit( color );\n\tcolor = ACESOutputMat * color;\n\treturn saturate( color );\n}\nconst mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(\n\tvec3( 1.6605, - 0.1246, - 0.0182 ),\n\tvec3( - 0.5876, 1.1329, - 0.1006 ),\n\tvec3( - 0.0728, - 0.0083, 1.1187 )\n);\nconst mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(\n\tvec3( 0.6274, 0.0691, 0.0164 ),\n\tvec3( 0.3293, 0.9195, 0.0880 ),\n\tvec3( 0.0433, 0.0113, 0.8956 )\n);\nvec3 agxDefaultContrastApprox( vec3 x ) {\n\tvec3 x2 = x * x;\n\tvec3 x4 = x2 * x2;\n\treturn + 15.5 * x4 * x2\n\t\t- 40.14 * x4 * x\n\t\t+ 31.96 * x4\n\t\t- 6.868 * x2 * x\n\t\t+ 0.4298 * x2\n\t\t+ 0.1191 * x\n\t\t- 0.00232;\n}\nvec3 AgXToneMapping( vec3 color ) {\n\tconst mat3 AgXInsetMatrix = mat3(\n\t\tvec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),\n\t\tvec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),\n\t\tvec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )\n\t);\n\tconst mat3 AgXOutsetMatrix = mat3(\n\t\tvec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),\n\t\tvec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),\n\t\tvec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )\n\t);\n\tconst float AgxMinEv = - 12.47393;\tconst float AgxMaxEv = 4.026069;\n\tcolor = LINEAR_SRGB_TO_LINEAR_REC2020 * color;\n\tcolor *= toneMappingExposure;\n\tcolor = AgXInsetMatrix * color;\n\tcolor = max( color, 1e-10 );\tcolor = log2( color );\n\tcolor = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );\n\tcolor = clamp( color, 0.0, 1.0 );\n\tcolor = agxDefaultContrastApprox( color );\n\tcolor = AgXOutsetMatrix * color;\n\tcolor = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );\n\tcolor = LINEAR_REC2020_TO_LINEAR_SRGB * color;\n\treturn color;\n}\nvec3 CustomToneMapping( vec3 color ) { return color; }",transmission_fragment:"#ifdef USE_TRANSMISSION\n\tmaterial.transmission = transmission;\n\tmaterial.transmissionAlpha = 1.0;\n\tmaterial.thickness = thickness;\n\tmaterial.attenuationDistance = attenuationDistance;\n\tmaterial.attenuationColor = attenuationColor;\n\t#ifdef USE_TRANSMISSIONMAP\n\t\tmaterial.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;\n\t#endif\n\t#ifdef USE_THICKNESSMAP\n\t\tmaterial.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;\n\t#endif\n\tvec3 pos = vWorldPosition;\n\tvec3 v = normalize( cameraPosition - pos );\n\tvec3 n = inverseTransformDirection( normal, viewMatrix );\n\tvec4 transmitted = getIBLVolumeRefraction(\n\t\tn, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,\n\t\tpos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,\n\t\tmaterial.attenuationColor, material.attenuationDistance );\n\tmaterial.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );\n\ttotalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );\n#endif",transmission_pars_fragment:"#ifdef USE_TRANSMISSION\n\tuniform float transmission;\n\tuniform float thickness;\n\tuniform float attenuationDistance;\n\tuniform vec3 attenuationColor;\n\t#ifdef USE_TRANSMISSIONMAP\n\t\tuniform sampler2D transmissionMap;\n\t#endif\n\t#ifdef USE_THICKNESSMAP\n\t\tuniform sampler2D thicknessMap;\n\t#endif\n\tuniform vec2 transmissionSamplerSize;\n\tuniform sampler2D transmissionSamplerMap;\n\tuniform mat4 modelMatrix;\n\tuniform mat4 projectionMatrix;\n\tvarying vec3 vWorldPosition;\n\tfloat w0( float a ) {\n\t\treturn ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );\n\t}\n\tfloat w1( float a ) {\n\t\treturn ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );\n\t}\n\tfloat w2( float a ){\n\t\treturn ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );\n\t}\n\tfloat w3( float a ) {\n\t\treturn ( 1.0 / 6.0 ) * ( a * a * a );\n\t}\n\tfloat g0( float a ) {\n\t\treturn w0( a ) + w1( a );\n\t}\n\tfloat g1( float a ) {\n\t\treturn w2( a ) + w3( a );\n\t}\n\tfloat h0( float a ) {\n\t\treturn - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );\n\t}\n\tfloat h1( float a ) {\n\t\treturn 1.0 + w3( a ) / ( w2( a ) + w3( a ) );\n\t}\n\tvec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {\n\t\tuv = uv * texelSize.zw + 0.5;\n\t\tvec2 iuv = floor( uv );\n\t\tvec2 fuv = fract( uv );\n\t\tfloat g0x = g0( fuv.x );\n\t\tfloat g1x = g1( fuv.x );\n\t\tfloat h0x = h0( fuv.x );\n\t\tfloat h1x = h1( fuv.x );\n\t\tfloat h0y = h0( fuv.y );\n\t\tfloat h1y = h1( fuv.y );\n\t\tvec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n\t\tvec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;\n\t\tvec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n\t\tvec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;\n\t\treturn g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +\n\t\t\tg1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );\n\t}\n\tvec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {\n\t\tvec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );\n\t\tvec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );\n\t\tvec2 fLodSizeInv = 1.0 / fLodSize;\n\t\tvec2 cLodSizeInv = 1.0 / cLodSize;\n\t\tvec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );\n\t\tvec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );\n\t\treturn mix( fSample, cSample, fract( lod ) );\n\t}\n\tvec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {\n\t\tvec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );\n\t\tvec3 modelScale;\n\t\tmodelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );\n\t\tmodelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );\n\t\tmodelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );\n\t\treturn normalize( refractionVector ) * thickness * modelScale;\n\t}\n\tfloat applyIorToRoughness( const in float roughness, const in float ior ) {\n\t\treturn roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );\n\t}\n\tvec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {\n\t\tfloat lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );\n\t\treturn textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );\n\t}\n\tvec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {\n\t\tif ( isinf( attenuationDistance ) ) {\n\t\t\treturn vec3( 1.0 );\n\t\t} else {\n\t\t\tvec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;\n\t\t\tvec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );\t\t\treturn transmittance;\n\t\t}\n\t}\n\tvec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,\n\t\tconst in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,\n\t\tconst in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,\n\t\tconst in vec3 attenuationColor, const in float attenuationDistance ) {\n\t\tvec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );\n\t\tvec3 refractedRayExit = position + transmissionRay;\n\t\tvec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );\n\t\tvec2 refractionCoords = ndcPos.xy / ndcPos.w;\n\t\trefractionCoords += 1.0;\n\t\trefractionCoords /= 2.0;\n\t\tvec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );\n\t\tvec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );\n\t\tvec3 attenuatedColor = transmittance * transmittedLight.rgb;\n\t\tvec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );\n\t\tfloat transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;\n\t\treturn vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );\n\t}\n#endif",uv_pars_fragment:"#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n\tvarying vec2 vUv;\n#endif\n#ifdef USE_MAP\n\tvarying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n\tvarying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n\tvarying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n\tvarying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n\tvarying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n\tvarying vec2 vNormalMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n\tvarying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n\tvarying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n\tvarying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n\tvarying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n\tvarying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tvarying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tvarying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n\tvarying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tvarying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n\tvarying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n\tvarying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n\tvarying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n\tvarying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n\tvarying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n\tuniform mat3 transmissionMapTransform;\n\tvarying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n\tuniform mat3 thicknessMapTransform;\n\tvarying vec2 vThicknessMapUv;\n#endif",uv_pars_vertex:"#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n\tvarying vec2 vUv;\n#endif\n#ifdef USE_MAP\n\tuniform mat3 mapTransform;\n\tvarying vec2 vMapUv;\n#endif\n#ifdef USE_ALPHAMAP\n\tuniform mat3 alphaMapTransform;\n\tvarying vec2 vAlphaMapUv;\n#endif\n#ifdef USE_LIGHTMAP\n\tuniform mat3 lightMapTransform;\n\tvarying vec2 vLightMapUv;\n#endif\n#ifdef USE_AOMAP\n\tuniform mat3 aoMapTransform;\n\tvarying vec2 vAoMapUv;\n#endif\n#ifdef USE_BUMPMAP\n\tuniform mat3 bumpMapTransform;\n\tvarying vec2 vBumpMapUv;\n#endif\n#ifdef USE_NORMALMAP\n\tuniform mat3 normalMapTransform;\n\tvarying vec2 vNormalMapUv;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n\tuniform mat3 displacementMapTransform;\n\tvarying vec2 vDisplacementMapUv;\n#endif\n#ifdef USE_EMISSIVEMAP\n\tuniform mat3 emissiveMapTransform;\n\tvarying vec2 vEmissiveMapUv;\n#endif\n#ifdef USE_METALNESSMAP\n\tuniform mat3 metalnessMapTransform;\n\tvarying vec2 vMetalnessMapUv;\n#endif\n#ifdef USE_ROUGHNESSMAP\n\tuniform mat3 roughnessMapTransform;\n\tvarying vec2 vRoughnessMapUv;\n#endif\n#ifdef USE_ANISOTROPYMAP\n\tuniform mat3 anisotropyMapTransform;\n\tvarying vec2 vAnisotropyMapUv;\n#endif\n#ifdef USE_CLEARCOATMAP\n\tuniform mat3 clearcoatMapTransform;\n\tvarying vec2 vClearcoatMapUv;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tuniform mat3 clearcoatNormalMapTransform;\n\tvarying vec2 vClearcoatNormalMapUv;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tuniform mat3 clearcoatRoughnessMapTransform;\n\tvarying vec2 vClearcoatRoughnessMapUv;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n\tuniform mat3 sheenColorMapTransform;\n\tvarying vec2 vSheenColorMapUv;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n\tuniform mat3 sheenRoughnessMapTransform;\n\tvarying vec2 vSheenRoughnessMapUv;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n\tuniform mat3 iridescenceMapTransform;\n\tvarying vec2 vIridescenceMapUv;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tuniform mat3 iridescenceThicknessMapTransform;\n\tvarying vec2 vIridescenceThicknessMapUv;\n#endif\n#ifdef USE_SPECULARMAP\n\tuniform mat3 specularMapTransform;\n\tvarying vec2 vSpecularMapUv;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n\tuniform mat3 specularColorMapTransform;\n\tvarying vec2 vSpecularColorMapUv;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n\tuniform mat3 specularIntensityMapTransform;\n\tvarying vec2 vSpecularIntensityMapUv;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n\tuniform mat3 transmissionMapTransform;\n\tvarying vec2 vTransmissionMapUv;\n#endif\n#ifdef USE_THICKNESSMAP\n\tuniform mat3 thicknessMapTransform;\n\tvarying vec2 vThicknessMapUv;\n#endif",uv_vertex:"#if defined( USE_UV ) || defined( USE_ANISOTROPY )\n\tvUv = vec3( uv, 1 ).xy;\n#endif\n#ifdef USE_MAP\n\tvMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ALPHAMAP\n\tvAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_LIGHTMAP\n\tvLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_AOMAP\n\tvAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_BUMPMAP\n\tvBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_NORMALMAP\n\tvNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_DISPLACEMENTMAP\n\tvDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_EMISSIVEMAP\n\tvEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_METALNESSMAP\n\tvMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ROUGHNESSMAP\n\tvRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_ANISOTROPYMAP\n\tvAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOATMAP\n\tvClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n\tvClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n\tvClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCEMAP\n\tvIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_IRIDESCENCE_THICKNESSMAP\n\tvIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_COLORMAP\n\tvSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SHEEN_ROUGHNESSMAP\n\tvSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULARMAP\n\tvSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_COLORMAP\n\tvSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_SPECULAR_INTENSITYMAP\n\tvSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_TRANSMISSIONMAP\n\tvTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;\n#endif\n#ifdef USE_THICKNESSMAP\n\tvThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;\n#endif",worldpos_vertex:"#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0\n\tvec4 worldPosition = vec4( transformed, 1.0 );\n\t#ifdef USE_BATCHING\n\t\tworldPosition = batchingMatrix * worldPosition;\n\t#endif\n\t#ifdef USE_INSTANCING\n\t\tworldPosition = instanceMatrix * worldPosition;\n\t#endif\n\tworldPosition = modelMatrix * worldPosition;\n#endif",background_vert:"varying vec2 vUv;\nuniform mat3 uvTransform;\nvoid main() {\n\tvUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n\tgl_Position = vec4( position.xy, 1.0, 1.0 );\n}",background_frag:"uniform sampler2D t2D;\nuniform float backgroundIntensity;\nvarying vec2 vUv;\nvoid main() {\n\tvec4 texColor = texture2D( t2D, vUv );\n\t#ifdef DECODE_VIDEO_TEXTURE\n\t\ttexColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );\n\t#endif\n\ttexColor.rgb *= backgroundIntensity;\n\tgl_FragColor = texColor;\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}",backgroundCube_vert:"varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n\tgl_Position.z = gl_Position.w;\n}",backgroundCube_frag:"#ifdef ENVMAP_TYPE_CUBE\n\tuniform samplerCube envMap;\n#elif defined( ENVMAP_TYPE_CUBE_UV )\n\tuniform sampler2D envMap;\n#endif\nuniform float flipEnvMap;\nuniform float backgroundBlurriness;\nuniform float backgroundIntensity;\nvarying vec3 vWorldDirection;\n#include <cube_uv_reflection_fragment>\nvoid main() {\n\t#ifdef ENVMAP_TYPE_CUBE\n\t\tvec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );\n\t#elif defined( ENVMAP_TYPE_CUBE_UV )\n\t\tvec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );\n\t#else\n\t\tvec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n\t#endif\n\ttexColor.rgb *= backgroundIntensity;\n\tgl_FragColor = texColor;\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}",cube_vert:"varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n\tgl_Position.z = gl_Position.w;\n}",cube_frag:"uniform samplerCube tCube;\nuniform float tFlip;\nuniform float opacity;\nvarying vec3 vWorldDirection;\nvoid main() {\n\tvec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );\n\tgl_FragColor = texColor;\n\tgl_FragColor.a *= opacity;\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}",depth_vert:"#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n\t#include <uv_vertex>\n\t#include <batching_vertex>\n\t#include <skinbase_vertex>\n\t#ifdef USE_DISPLACEMENTMAP\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvHighPrecisionZW = gl_Position.zw;\n}",depth_frag:"#if DEPTH_PACKING == 3200\n\tuniform float opacity;\n#endif\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( 1.0 );\n\t#if DEPTH_PACKING == 3200\n\t\tdiffuseColor.a = opacity;\n\t#endif\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <logdepthbuf_fragment>\n\tfloat fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;\n\t#if DEPTH_PACKING == 3200\n\t\tgl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );\n\t#elif DEPTH_PACKING == 3201\n\t\tgl_FragColor = packDepthToRGBA( fragCoordZ );\n\t#endif\n}",distanceRGBA_vert:"#define DISTANCE\nvarying vec3 vWorldPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <batching_vertex>\n\t#include <skinbase_vertex>\n\t#ifdef USE_DISPLACEMENTMAP\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <worldpos_vertex>\n\t#include <clipping_planes_vertex>\n\tvWorldPosition = worldPosition.xyz;\n}",distanceRGBA_frag:"#define DISTANCE\nuniform vec3 referencePosition;\nuniform float nearDistance;\nuniform float farDistance;\nvarying vec3 vWorldPosition;\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main () {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( 1.0 );\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\tfloat dist = length( vWorldPosition - referencePosition );\n\tdist = ( dist - nearDistance ) / ( farDistance - nearDistance );\n\tdist = saturate( dist );\n\tgl_FragColor = packDepthToRGBA( dist );\n}",equirect_vert:"varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvWorldDirection = transformDirection( position, modelMatrix );\n\t#include <begin_vertex>\n\t#include <project_vertex>\n}",equirect_frag:"uniform sampler2D tEquirect;\nvarying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n\tvec3 direction = normalize( vWorldDirection );\n\tvec2 sampleUV = equirectUv( direction );\n\tgl_FragColor = texture2D( tEquirect, sampleUV );\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n}",linedashed_vert:"uniform float scale;\nattribute float lineDistance;\nvarying float vLineDistance;\n#include <common>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\tvLineDistance = scale * lineDistance;\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n}",linedashed_frag:"uniform vec3 diffuse;\nuniform float opacity;\nuniform float dashSize;\nuniform float totalSize;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tif ( mod( vLineDistance, totalSize ) > dashSize ) {\n\t\tdiscard;\n\t}\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n}",meshbasic_vert:"#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )\n\t\t#include <beginnormal_vertex>\n\t\t#include <morphnormal_vertex>\n\t\t#include <skinbase_vertex>\n\t\t#include <skinnormal_vertex>\n\t\t#include <defaultnormal_vertex>\n\t#endif\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <fog_vertex>\n}",meshbasic_frag:"uniform vec3 diffuse;\nuniform float opacity;\n#ifndef FLAT_SHADED\n\tvarying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <specularmap_fragment>\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\t#ifdef USE_LIGHTMAP\n\t\tvec4 lightMapTexel = texture2D( lightMap, vLightMapUv );\n\t\treflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;\n\t#else\n\t\treflectedLight.indirectDiffuse += vec3( 1.0 );\n\t#endif\n\t#include <aomap_fragment>\n\treflectedLight.indirectDiffuse *= diffuseColor.rgb;\n\tvec3 outgoingLight = reflectedLight.indirectDiffuse;\n\t#include <envmap_fragment>\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshlambert_vert:"#define LAMBERT\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",meshlambert_frag:"#define LAMBERT\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_lambert_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <specularmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_lambert_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n\t#include <envmap_fragment>\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshmatcap_vert:"#define MATCAP\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n\tvViewPosition = - mvPosition.xyz;\n}",meshmatcap_frag:"#define MATCAP\nuniform vec3 diffuse;\nuniform float opacity;\nuniform sampler2D matcap;\nvarying vec3 vViewPosition;\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\tvec3 viewDir = normalize( vViewPosition );\n\tvec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n\tvec3 y = cross( viewDir, x );\n\tvec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;\n\t#ifdef USE_MATCAP\n\t\tvec4 matcapColor = texture2D( matcap, uv );\n\t#else\n\t\tvec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );\n\t#endif\n\tvec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshnormal_vert:"#define NORMAL\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n\tvarying vec3 vViewPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n\tvViewPosition = - mvPosition.xyz;\n#endif\n}",meshnormal_frag:"#define NORMAL\nuniform float opacity;\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )\n\tvarying vec3 vViewPosition;\n#endif\n#include <packing>\n#include <uv_pars_fragment>\n#include <normal_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\t#include <logdepthbuf_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\tgl_FragColor = vec4( packNormalToRGB( normal ), opacity );\n\t#ifdef OPAQUE\n\t\tgl_FragColor.a = 1.0;\n\t#endif\n}",meshphong_vert:"#define PHONG\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <envmap_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",meshphong_frag:"#define PHONG\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform vec3 specular;\nuniform float shininess;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_phong_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <specularmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_phong_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n\t#include <envmap_fragment>\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshphysical_vert:"#define STANDARD\nvarying vec3 vViewPosition;\n#ifdef USE_TRANSMISSION\n\tvarying vec3 vWorldPosition;\n#endif\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n#ifdef USE_TRANSMISSION\n\tvWorldPosition = worldPosition.xyz;\n#endif\n}",meshphysical_frag:"#define STANDARD\n#ifdef PHYSICAL\n\t#define IOR\n\t#define USE_SPECULAR\n#endif\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float roughness;\nuniform float metalness;\nuniform float opacity;\n#ifdef IOR\n\tuniform float ior;\n#endif\n#ifdef USE_SPECULAR\n\tuniform float specularIntensity;\n\tuniform vec3 specularColor;\n\t#ifdef USE_SPECULAR_COLORMAP\n\t\tuniform sampler2D specularColorMap;\n\t#endif\n\t#ifdef USE_SPECULAR_INTENSITYMAP\n\t\tuniform sampler2D specularIntensityMap;\n\t#endif\n#endif\n#ifdef USE_CLEARCOAT\n\tuniform float clearcoat;\n\tuniform float clearcoatRoughness;\n#endif\n#ifdef USE_IRIDESCENCE\n\tuniform float iridescence;\n\tuniform float iridescenceIOR;\n\tuniform float iridescenceThicknessMinimum;\n\tuniform float iridescenceThicknessMaximum;\n#endif\n#ifdef USE_SHEEN\n\tuniform vec3 sheenColor;\n\tuniform float sheenRoughness;\n\t#ifdef USE_SHEEN_COLORMAP\n\t\tuniform sampler2D sheenColorMap;\n\t#endif\n\t#ifdef USE_SHEEN_ROUGHNESSMAP\n\t\tuniform sampler2D sheenRoughnessMap;\n\t#endif\n#endif\n#ifdef USE_ANISOTROPY\n\tuniform vec2 anisotropyVector;\n\t#ifdef USE_ANISOTROPYMAP\n\t\tuniform sampler2D anisotropyMap;\n\t#endif\n#endif\nvarying vec3 vViewPosition;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <iridescence_fragment>\n#include <cube_uv_reflection_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_physical_pars_fragment>\n#include <transmission_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <clearcoat_pars_fragment>\n#include <iridescence_pars_fragment>\n#include <roughnessmap_pars_fragment>\n#include <metalnessmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <roughnessmap_fragment>\n\t#include <metalnessmap_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <clearcoat_normal_fragment_begin>\n\t#include <clearcoat_normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_physical_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;\n\tvec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;\n\t#include <transmission_fragment>\n\tvec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;\n\t#ifdef USE_SHEEN\n\t\tfloat sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );\n\t\toutgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;\n\t#endif\n\t#ifdef USE_CLEARCOAT\n\t\tfloat dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );\n\t\tvec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );\n\t\toutgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;\n\t#endif\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",meshtoon_vert:"#define TOON\nvarying vec3 vViewPosition;\n#include <common>\n#include <batching_pars_vertex>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <normal_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <normal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <displacementmap_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\tvViewPosition = - mvPosition.xyz;\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",meshtoon_frag:"#define TOON\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <gradientmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <normal_pars_fragment>\n#include <lights_toon_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\tReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n\tvec3 totalEmissiveRadiance = emissive;\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <color_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\t#include <normal_fragment_begin>\n\t#include <normal_fragment_maps>\n\t#include <emissivemap_fragment>\n\t#include <lights_toon_fragment>\n\t#include <lights_fragment_begin>\n\t#include <lights_fragment_maps>\n\t#include <lights_fragment_end>\n\t#include <aomap_fragment>\n\tvec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n\t#include <dithering_fragment>\n}",points_vert:"uniform float size;\nuniform float scale;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\n#ifdef USE_POINTS_UV\n\tvarying vec2 vUv;\n\tuniform mat3 uvTransform;\n#endif\nvoid main() {\n\t#ifdef USE_POINTS_UV\n\t\tvUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n\t#endif\n\t#include <color_vertex>\n\t#include <morphcolor_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <project_vertex>\n\tgl_PointSize = size;\n\t#ifdef USE_SIZEATTENUATION\n\t\tbool isPerspective = isPerspectiveMatrix( projectionMatrix );\n\t\tif ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );\n\t#endif\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <worldpos_vertex>\n\t#include <fog_vertex>\n}",points_frag:"uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <color_pars_fragment>\n#include <map_particle_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_particle_fragment>\n\t#include <color_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n\t#include <premultiplied_alpha_fragment>\n}",shadow_vert:"#include <common>\n#include <batching_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <shadowmap_pars_vertex>\nvoid main() {\n\t#include <batching_vertex>\n\t#include <beginnormal_vertex>\n\t#include <morphnormal_vertex>\n\t#include <skinbase_vertex>\n\t#include <skinnormal_vertex>\n\t#include <defaultnormal_vertex>\n\t#include <begin_vertex>\n\t#include <morphtarget_vertex>\n\t#include <skinning_vertex>\n\t#include <project_vertex>\n\t#include <logdepthbuf_vertex>\n\t#include <worldpos_vertex>\n\t#include <shadowmap_vertex>\n\t#include <fog_vertex>\n}",shadow_frag:"uniform vec3 color;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <logdepthbuf_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nvoid main() {\n\t#include <logdepthbuf_fragment>\n\tgl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n}",sprite_vert:"uniform float rotation;\nuniform vec2 center;\n#include <common>\n#include <uv_pars_vertex>\n#include <fog_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n\t#include <uv_vertex>\n\tvec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );\n\tvec2 scale;\n\tscale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );\n\tscale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );\n\t#ifndef USE_SIZEATTENUATION\n\t\tbool isPerspective = isPerspectiveMatrix( projectionMatrix );\n\t\tif ( isPerspective ) scale *= - mvPosition.z;\n\t#endif\n\tvec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;\n\tvec2 rotatedPosition;\n\trotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;\n\trotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;\n\tmvPosition.xy += rotatedPosition;\n\tgl_Position = projectionMatrix * mvPosition;\n\t#include <logdepthbuf_vertex>\n\t#include <clipping_planes_vertex>\n\t#include <fog_vertex>\n}",sprite_frag:"uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <alphatest_pars_fragment>\n#include <alphahash_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n\t#include <clipping_planes_fragment>\n\tvec3 outgoingLight = vec3( 0.0 );\n\tvec4 diffuseColor = vec4( diffuse, opacity );\n\t#include <logdepthbuf_fragment>\n\t#include <map_fragment>\n\t#include <alphamap_fragment>\n\t#include <alphatest_fragment>\n\t#include <alphahash_fragment>\n\toutgoingLight = diffuseColor.rgb;\n\t#include <opaque_fragment>\n\t#include <tonemapping_fragment>\n\t#include <colorspace_fragment>\n\t#include <fog_fragment>\n}"},Mr={common:{diffuse:{value:new ci(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ci(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ci(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new ci(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Sr={basic:{uniforms:tr([Mr.common,Mr.specularmap,Mr.envmap,Mr.aomap,Mr.lightmap,Mr.fog]),vertexShader:yr.meshbasic_vert,fragmentShader:yr.meshbasic_frag},lambert:{uniforms:tr([Mr.common,Mr.specularmap,Mr.envmap,Mr.aomap,Mr.lightmap,Mr.emissivemap,Mr.bumpmap,Mr.normalmap,Mr.displacementmap,Mr.fog,Mr.lights,{emissive:{value:new ci(0)}}]),vertexShader:yr.meshlambert_vert,fragmentShader:yr.meshlambert_frag},phong:{uniforms:tr([Mr.common,Mr.specularmap,Mr.envmap,Mr.aomap,Mr.lightmap,Mr.emissivemap,Mr.bumpmap,Mr.normalmap,Mr.displacementmap,Mr.fog,Mr.lights,{emissive:{value:new ci(0)},specular:{value:new ci(1118481)},shininess:{value:30}}]),vertexShader:yr.meshphong_vert,fragmentShader:yr.meshphong_frag},standard:{uniforms:tr([Mr.common,Mr.envmap,Mr.aomap,Mr.lightmap,Mr.emissivemap,Mr.bumpmap,Mr.normalmap,Mr.displacementmap,Mr.roughnessmap,Mr.metalnessmap,Mr.fog,Mr.lights,{emissive:{value:new ci(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yr.meshphysical_vert,fragmentShader:yr.meshphysical_frag},toon:{uniforms:tr([Mr.common,Mr.aomap,Mr.lightmap,Mr.emissivemap,Mr.bumpmap,Mr.normalmap,Mr.displacementmap,Mr.gradientmap,Mr.fog,Mr.lights,{emissive:{value:new ci(0)}}]),vertexShader:yr.meshtoon_vert,fragmentShader:yr.meshtoon_frag},matcap:{uniforms:tr([Mr.common,Mr.bumpmap,Mr.normalmap,Mr.displacementmap,Mr.fog,{matcap:{value:null}}]),vertexShader:yr.meshmatcap_vert,fragmentShader:yr.meshmatcap_frag},points:{uniforms:tr([Mr.points,Mr.fog]),vertexShader:yr.points_vert,fragmentShader:yr.points_frag},dashed:{uniforms:tr([Mr.common,Mr.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yr.linedashed_vert,fragmentShader:yr.linedashed_frag},depth:{uniforms:tr([Mr.common,Mr.displacementmap]),vertexShader:yr.depth_vert,fragmentShader:yr.depth_frag},normal:{uniforms:tr([Mr.common,Mr.bumpmap,Mr.normalmap,Mr.displacementmap,{opacity:{value:1}}]),vertexShader:yr.meshnormal_vert,fragmentShader:yr.meshnormal_frag},sprite:{uniforms:tr([Mr.sprite,Mr.fog]),vertexShader:yr.sprite_vert,fragmentShader:yr.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yr.background_vert,fragmentShader:yr.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:yr.backgroundCube_vert,fragmentShader:yr.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yr.cube_vert,fragmentShader:yr.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yr.equirect_vert,fragmentShader:yr.equirect_frag},distanceRGBA:{uniforms:tr([Mr.common,Mr.displacementmap,{referencePosition:{value:new We},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yr.distanceRGBA_vert,fragmentShader:yr.distanceRGBA_frag},shadow:{uniforms:tr([Mr.lights,Mr.fog,{color:{value:new ci(0)},opacity:{value:1}}]),vertexShader:yr.shadow_vert,fragmentShader:yr.shadow_frag}};Sr.physical={uniforms:tr([Sr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new ci(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new ci(0)},specularColor:{value:new ci(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:yr.meshphysical_vert,fragmentShader:yr.meshphysical_frag};const br={r:0,b:0,g:0};function Tr(t,e,n,i,r,o,l){const c=new ci(0);let h,u,d=!0===o?0:1,p=null,m=0,f=null;function g(e,n){e.getRGB(br,er(t)),i.buffers.color.setClear(br.r,br.g,br.b,n,l)}return{getClearColor:function(){return c},setClearColor:function(t,e=1){c.set(t),d=e,g(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(t){d=t,g(c,d)},render:function(o,_){let v=!1,x=!0===_.isScene?_.background:null;if(x&&x.isTexture){x=(_.backgroundBlurriness>0?n:e).get(x)}null===x?g(c,d):x&&x.isColor&&(g(x,1),v=!0);const y=t.xr.getEnvironmentBlendMode();"additive"===y?i.buffers.color.setClear(0,0,0,1,l):"alpha-blend"===y&&i.buffers.color.setClear(0,0,0,0,l),(t.autoClear||v)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),x&&(x.isCubeTexture||x.mapping===A)?(void 0===u&&(u=new Ji(new $i(1,1,1),new ir({name:"BackgroundCubeMaterial",uniforms:Qi(Sr.backgroundCube.uniforms),vertexShader:Sr.backgroundCube.vertexShader,fragmentShader:Sr.backgroundCube.fragmentShader,side:a,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(t,e,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&!1===x.isRenderTargetTexture?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.toneMapped=Re.getTransfer(x.colorSpace)!==Xt,p===x&&m===x.version&&f===t.toneMapping||(u.material.needsUpdate=!0,p=x,m=x.version,f=t.toneMapping),u.layers.enableAll(),o.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(void 0===h&&(h=new Ji(new xr(2,2),new ir({name:"BackgroundMaterial",uniforms:Qi(Sr.background.uniforms),vertexShader:Sr.background.vertexShader,fragmentShader:Sr.background.fragmentShader,side:s,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=Re.getTransfer(x.colorSpace)!==Xt,!0===x.matrixAutoUpdate&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),p===x&&m===x.version&&f===t.toneMapping||(h.material.needsUpdate=!0,p=x,m=x.version,f=t.toneMapping),h.layers.enableAll(),o.unshift(h,h.geometry,h.material,0,0,null))}}}function Er(t,e,n,i){const r=t.getParameter(t.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||null!==s,o={},l=p(null);let c=l,h=!1;function u(e){return i.isWebGL2?t.bindVertexArray(e):s.bindVertexArrayOES(e)}function d(e){return i.isWebGL2?t.deleteVertexArray(e):s.deleteVertexArrayOES(e)}function p(t){const e=[],n=[],i=[];for(let t=0;t<r;t++)e[t]=0,n[t]=0,i[t]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:e,enabledAttributes:n,attributeDivisors:i,object:t,attributes:{},index:null}}function m(){const t=c.newAttributes;for(let e=0,n=t.length;e<n;e++)t[e]=0}function f(t){g(t,0)}function g(n,r){const s=c.newAttributes,a=c.enabledAttributes,o=c.attributeDivisors;if(s[n]=1,0===a[n]&&(t.enableVertexAttribArray(n),a[n]=1),o[n]!==r){(i.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](n,r),o[n]=r}}function _(){const e=c.newAttributes,n=c.enabledAttributes;for(let i=0,r=n.length;i<r;i++)n[i]!==e[i]&&(t.disableVertexAttribArray(i),n[i]=0)}function v(e,n,i,r,s,a,o){!0===o?t.vertexAttribIPointer(e,n,i,s,a):t.vertexAttribPointer(e,n,i,r,s,a)}function x(){y(),h=!0,c!==l&&(c=l,u(c.object))}function y(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(r,l,d,x,y){let M=!1;if(a){const e=function(e,n,r){const a=!0===r.wireframe;let l=o[e.id];void 0===l&&(l={},o[e.id]=l);let c=l[n.id];void 0===c&&(c={},l[n.id]=c);let h=c[a];void 0===h&&(h=p(i.isWebGL2?t.createVertexArray():s.createVertexArrayOES()),c[a]=h);return h}(x,d,l);c!==e&&(c=e,u(c.object)),M=function(t,e,n,i){const r=c.attributes,s=e.attributes;let a=0;const o=n.getAttributes();for(const e in o){if(o[e].location>=0){const n=r[e];let i=s[e];if(void 0===i&&("instanceMatrix"===e&&t.instanceMatrix&&(i=t.instanceMatrix),"instanceColor"===e&&t.instanceColor&&(i=t.instanceColor)),void 0===n)return!0;if(n.attribute!==i)return!0;if(i&&n.data!==i.data)return!0;a++}}return c.attributesNum!==a||c.index!==i}(r,x,d,y),M&&function(t,e,n,i){const r={},s=e.attributes;let a=0;const o=n.getAttributes();for(const e in o){if(o[e].location>=0){let n=s[e];void 0===n&&("instanceMatrix"===e&&t.instanceMatrix&&(n=t.instanceMatrix),"instanceColor"===e&&t.instanceColor&&(n=t.instanceColor));const i={};i.attribute=n,n&&n.data&&(i.data=n.data),r[e]=i,a++}}c.attributes=r,c.attributesNum=a,c.index=i}(r,x,d,y)}else{const t=!0===l.wireframe;c.geometry===x.id&&c.program===d.id&&c.wireframe===t||(c.geometry=x.id,c.program=d.id,c.wireframe=t,M=!0)}null!==y&&n.update(y,t.ELEMENT_ARRAY_BUFFER),(M||h)&&(h=!1,function(r,s,a,o){if(!1===i.isWebGL2&&(r.isInstancedMesh||o.isInstancedBufferGeometry)&&null===e.get("ANGLE_instanced_arrays"))return;m();const l=o.attributes,c=a.getAttributes(),h=s.defaultAttributeValues;for(const e in c){const s=c[e];if(s.location>=0){let a=l[e];if(void 0===a&&("instanceMatrix"===e&&r.instanceMatrix&&(a=r.instanceMatrix),"instanceColor"===e&&r.instanceColor&&(a=r.instanceColor)),void 0!==a){const e=a.normalized,l=a.itemSize,c=n.get(a);if(void 0===c)continue;const h=c.buffer,u=c.type,d=c.bytesPerElement,p=!0===i.isWebGL2&&(u===t.INT||u===t.UNSIGNED_INT||a.gpuType===z);if(a.isInterleavedBufferAttribute){const n=a.data,i=n.stride,c=a.offset;if(n.isInstancedInterleavedBuffer){for(let t=0;t<s.locationSize;t++)g(s.location+t,n.meshPerAttribute);!0!==r.isInstancedMesh&&void 0===o._maxInstanceCount&&(o._maxInstanceCount=n.meshPerAttribute*n.count)}else for(let t=0;t<s.locationSize;t++)f(s.location+t);t.bindBuffer(t.ARRAY_BUFFER,h);for(let t=0;t<s.locationSize;t++)v(s.location+t,l/s.locationSize,u,e,i*d,(c+l/s.locationSize*t)*d,p)}else{if(a.isInstancedBufferAttribute){for(let t=0;t<s.locationSize;t++)g(s.location+t,a.meshPerAttribute);!0!==r.isInstancedMesh&&void 0===o._maxInstanceCount&&(o._maxInstanceCount=a.meshPerAttribute*a.count)}else for(let t=0;t<s.locationSize;t++)f(s.location+t);t.bindBuffer(t.ARRAY_BUFFER,h);for(let t=0;t<s.locationSize;t++)v(s.location+t,l/s.locationSize,u,e,l*d,l/s.locationSize*t*d,p)}}else if(void 0!==h){const n=h[e];if(void 0!==n)switch(n.length){case 2:t.vertexAttrib2fv(s.location,n);break;case 3:t.vertexAttrib3fv(s.location,n);break;case 4:t.vertexAttrib4fv(s.location,n);break;default:t.vertexAttrib1fv(s.location,n)}}}}_()}(r,l,d,x),null!==y&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(y).buffer))},reset:x,resetDefaultState:y,dispose:function(){x();for(const t in o){const e=o[t];for(const t in e){const n=e[t];for(const t in n)d(n[t].object),delete n[t];delete e[t]}delete o[t]}},releaseStatesOfGeometry:function(t){if(void 0===o[t.id])return;const e=o[t.id];for(const t in e){const n=e[t];for(const t in n)d(n[t].object),delete n[t];delete e[t]}delete o[t.id]},releaseStatesOfProgram:function(t){for(const e in o){const n=o[e];if(void 0===n[t.id])continue;const i=n[t.id];for(const t in i)d(i[t].object),delete i[t];delete n[t.id]}},initAttributes:m,enableAttribute:f,disableUnusedAttributes:_}}function wr(t,e,n,i){const r=i.isWebGL2;let s;this.setMode=function(t){s=t},this.render=function(e,i){t.drawArrays(s,e,i),n.update(i,s,1)},this.renderInstances=function(i,a,o){if(0===o)return;let l,c;if(r)l=t,c="drawArraysInstanced";else if(l=e.get("ANGLE_instanced_arrays"),c="drawArraysInstancedANGLE",null===l)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");l[c](s,i,a,o),n.update(a,s,o)},this.renderMultiDraw=function(t,i,r){if(0===r)return;const a=e.get("WEBGL_multi_draw");if(null===a)for(let e=0;e<r;e++)this.render(t[e],i[e]);else{a.multiDrawArraysWEBGL(s,t,0,i,0,r);let e=0;for(let t=0;t<r;t++)e+=i[t];n.update(e,s,1)}}}function Ar(t,e,n){let i;function r(e){if("highp"===e){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";e="mediump"}return"mediump"===e&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const s="undefined"!=typeof WebGL2RenderingContext&&"WebGL2RenderingContext"===t.constructor.name;let a=void 0!==n.precision?n.precision:"highp";const o=r(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);const l=s||e.has("WEBGL_draw_buffers"),c=!0===n.logarithmicDepthBuffer,h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),u=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),f=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),g=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),v=u>0,x=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:l,getMaxAnisotropy:function(){if(void 0!==i)return i;if(!0===e.has("EXT_texture_filter_anisotropic")){const n=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:r,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:f,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,floatFragmentTextures:x,floatVertexTextures:v&&x,maxSamples:s?t.getParameter(t.MAX_SAMPLES):0}}function Rr(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new pr,o=new fe,l={value:null,needsUpdate:!1};function c(t,n,i,r){const s=null!==t?t.length:0;let c=null;if(0!==s){if(c=l.value,!0!==r||null===c){const e=i+4*s,r=n.matrixWorldInverse;o.getNormalMatrix(r),(null===c||c.length<e)&&(c=new Float32Array(e));for(let e=0,n=i;e!==s;++e,n+=4)a.copy(t[e]).applyMatrix4(r,o),a.normal.toArray(c,n),c[n+3]=a.constant}l.value=c,l.needsUpdate=!0}return e.numPlanes=s,e.numIntersection=0,c}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(t,e){const n=0!==t.length||e||0!==i||r;return r=e,i=t.length,n},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(t,e){n=c(t,e,0)},this.setState=function(a,o,h){const u=a.clippingPlanes,d=a.clipIntersection,p=a.clipShadows,m=t.get(a);if(!r||null===u||0===u.length||s&&!p)s?c(null):function(){l.value!==n&&(l.value=n,l.needsUpdate=i>0);e.numPlanes=i,e.numIntersection=0}();else{const t=s?0:i,e=4*t;let r=m.clippingState||null;l.value=r,r=c(u,o,e,h);for(let t=0;t!==e;++t)r[t]=n[t];m.clippingState=r,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=t}}}function Cr(t){let e=new WeakMap;function n(t,e){return e===E?t.mapping=b:e===w&&(t.mapping=T),t}function i(t){const n=t.target;n.removeEventListener("dispose",i);const r=e.get(n);void 0!==r&&(e.delete(n),r.dispose())}return{get:function(r){if(r&&r.isTexture){const s=r.mapping;if(s===E||s===w){if(e.has(r)){return n(e.get(r).texture,r.mapping)}{const s=r.image;if(s&&s.height>0){const a=new cr(s.height/2);return a.fromEquirectangularTexture(t,r),e.set(r,a),r.addEventListener("dispose",i),n(a.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}class Lr extends rr{constructor(t=-1,e=1,n=1,i=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=null===t.view?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,s){null===this.view&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){null!==this.view&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,s=n+t,a=i+e,o=i-e;if(null!==this.view&&this.view.enabled){const t=(this.right-this.left)/this.view.fullWidth/this.zoom,e=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=t*this.view.offsetX,s=r+t*this.view.width,a-=e*this.view.offsetY,o=a-e*this.view.height}this.projectionMatrix.makeOrthographic(r,s,a,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,null!==this.view&&(e.object.view=Object.assign({},this.view)),e}}const Pr=[.125,.215,.35,.446,.526,.582],Ir=20,Ur=new Lr,Dr=new ci;let Nr=null,Or=0,Fr=0;const Br=(1+Math.sqrt(5))/2,zr=1/Br,Gr=[new We(1,1,1),new We(-1,1,1),new We(1,1,-1),new We(-1,1,-1),new We(0,Br,zr),new We(0,Br,-zr),new We(zr,0,Br),new We(-zr,0,Br),new We(Br,zr,0),new We(-Br,zr,0)];class Hr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Nr=this._renderer.getRenderTarget(),Or=this._renderer.getActiveCubeFace(),Fr=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){null===this._cubemapMaterial&&(this._cubemapMaterial=Xr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){null===this._equirectMaterial&&(this._equirectMaterial=Wr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),null!==this._cubemapMaterial&&this._cubemapMaterial.dispose(),null!==this._equirectMaterial&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){null!==this._blurMaterial&&this._blurMaterial.dispose(),null!==this._pingPongRenderTarget&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nr,Or,Fr),t.scissorTest=!1,kr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===b||t.mapping===T?this._setSize(0===t.image.length?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nr=this._renderer.getRenderTarget(),Or=this._renderer.getActiveCubeFace(),Fr=this._renderer.getActiveMipmapLevel();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:D,minFilter:D,generateMipmaps:!1,type:V,format:j,colorSpace:Ht,depthBuffer:!1},i=Vr(t,e,n);if(null===this._pingPongRenderTarget||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){null!==this._pingPongRenderTarget&&this._dispose(),this._pingPongRenderTarget=Vr(t,e,n);const{_lodMax:i}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(t){const e=[],n=[],i=[];let r=t;const s=t-4+1+Pr.length;for(let a=0;a<s;a++){const s=Math.pow(2,r);n.push(s);let o=1/s;a>t-4?o=Pr[a-t+4-1]:0===a&&(o=0),i.push(o);const l=1/(s-2),c=-l,h=1+l,u=[c,c,h,c,h,h,c,c,h,h,c,h],d=6,p=6,m=3,f=2,g=1,_=new Float32Array(m*p*d),v=new Float32Array(f*p*d),x=new Float32Array(g*p*d);for(let t=0;t<d;t++){const e=t%3*2/3-1,n=t>2?0:-1,i=[e,n,0,e+2/3,n,0,e+2/3,n+1,0,e,n,0,e+2/3,n+1,0,e,n+1,0];_.set(i,m*p*t),v.set(u,f*p*t);const r=[t,t,t,t,t,t];x.set(r,g*p*t)}const y=new Ii;y.setAttribute("position",new Mi(_,m)),y.setAttribute("uv",new Mi(v,f)),y.setAttribute("faceIndex",new Mi(x,g)),e.push(y),r>4&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}(i)),this._blurMaterial=function(t,e,n){const i=new Float32Array(Ir),r=new We(0,1,0),s=new ir({name:"SphericalGaussianBlur",defines:{n:Ir,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:jr(),fragmentShader:"\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform sampler2D envMap;\n\t\t\tuniform int samples;\n\t\t\tuniform float weights[ n ];\n\t\t\tuniform bool latitudinal;\n\t\t\tuniform float dTheta;\n\t\t\tuniform float mipInt;\n\t\t\tuniform vec3 poleAxis;\n\n\t\t\t#define ENVMAP_TYPE_CUBE_UV\n\t\t\t#include <cube_uv_reflection_fragment>\n\n\t\t\tvec3 getSample( float theta, vec3 axis ) {\n\n\t\t\t\tfloat cosTheta = cos( theta );\n\t\t\t\t// Rodrigues' axis-angle rotation\n\t\t\t\tvec3 sampleDirection = vOutputDirection * cosTheta\n\t\t\t\t\t+ cross( axis, vOutputDirection ) * sin( theta )\n\t\t\t\t\t+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );\n\n\t\t\t\treturn bilinearCubeUV( envMap, sampleDirection, mipInt );\n\n\t\t\t}\n\n\t\t\tvoid main() {\n\n\t\t\t\tvec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );\n\n\t\t\t\tif ( all( equal( axis, vec3( 0.0 ) ) ) ) {\n\n\t\t\t\t\taxis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );\n\n\t\t\t\t}\n\n\t\t\t\taxis = normalize( axis );\n\n\t\t\t\tgl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n\t\t\t\tgl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );\n\n\t\t\t\tfor ( int i = 1; i < n; i++ ) {\n\n\t\t\t\t\tif ( i >= samples ) {\n\n\t\t\t\t\t\tbreak;\n\n\t\t\t\t\t}\n\n\t\t\t\t\tfloat theta = dTheta * float( i );\n\t\t\t\t\tgl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );\n\t\t\t\t\tgl_FragColor.rgb += weights[ i ] * getSample( theta, axis );\n\n\t\t\t\t}\n\n\t\t\t}\n\t\t",blending:0,depthTest:!1,depthWrite:!1});return s}(i,t,e)}return i}_compileMaterial(t){const e=new Ji(this._lodPlanes[0],t);this._renderer.compile(e,Ur)}_sceneToCubeUV(t,e,n,i){const r=new sr(90,1,e,n),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Dr),l.toneMapping=p,l.autoClear=!1;const u=new pi({name:"PMREM.Background",side:a,depthWrite:!1,depthTest:!1}),d=new Ji(new $i,u);let m=!1;const f=t.background;f?f.isColor&&(u.color.copy(f),t.background=null,m=!0):(u.color.copy(Dr),m=!0);for(let e=0;e<6;e++){const n=e%3;0===n?(r.up.set(0,s[e],0),r.lookAt(o[e],0,0)):1===n?(r.up.set(0,0,s[e]),r.lookAt(0,o[e],0)):(r.up.set(0,s[e],0),r.lookAt(0,0,o[e]));const a=this._cubeSize;kr(i,n*a,e>2?a:0,a,a),l.setRenderTarget(i),m&&l.render(d,r),l.render(t,r)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===b||t.mapping===T;i?(null===this._cubemapMaterial&&(this._cubemapMaterial=Xr()),this._cubemapMaterial.uniforms.flipEnvMap.value=!1===t.isRenderTargetTexture?-1:1):null===this._equirectMaterial&&(this._equirectMaterial=Wr());const r=i?this._cubemapMaterial:this._equirectMaterial,s=new Ji(this._lodPlanes[0],r);r.uniforms.envMap.value=t;const a=this._cubeSize;kr(e,0,0,3*a,2*a),n.setRenderTarget(e),n.render(s,Ur)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let e=1;e<this._lodPlanes.length;e++){const n=Math.sqrt(this._sigmas[e]*this._sigmas[e]-this._sigmas[e-1]*this._sigmas[e-1]),i=Gr[(e-1)%Gr.length];this._blur(t,e-1,e,n,i)}e.autoClear=n}_blur(t,e,n,i,r){const s=this._pingPongRenderTarget;this._halfBlur(t,s,e,n,i,"latitudinal",r),this._halfBlur(s,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,s,a){const o=this._renderer,l=this._blurMaterial;"latitudinal"!==s&&"longitudinal"!==s&&console.error("blur direction must be either latitudinal or longitudinal!");const c=new Ji(this._lodPlanes[i],l),h=l.uniforms,u=this._sizeLods[n]-1,d=isFinite(r)?Math.PI/(2*u):2*Math.PI/39,p=r/d,m=isFinite(r)?1+Math.floor(3*p):Ir;m>Ir&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to 20`);const f=[];let g=0;for(let t=0;t<Ir;++t){const e=t/p,n=Math.exp(-e*e/2);f.push(n),0===t?g+=n:t<m&&(g+=2*n)}for(let t=0;t<f.length;t++)f[t]=f[t]/g;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value="latitudinal"===s,a&&(h.poleAxis.value=a);const{_lodMax:_}=this;h.dTheta.value=d,h.mipInt.value=_-n;const v=this._sizeLods[i];kr(e,3*v*(i>_-4?i-_+4:0),4*(this._cubeSize-v),3*v,2*v),o.setRenderTarget(e),o.render(c,Ur)}}function Vr(t,e,n){const i=new Ge(t,e,n);return i.texture.mapping=A,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function kr(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function Wr(){return new ir({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jr(),fragmentShader:"\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform sampler2D envMap;\n\n\t\t\t#include <common>\n\n\t\t\tvoid main() {\n\n\t\t\t\tvec3 outputDirection = normalize( vOutputDirection );\n\t\t\t\tvec2 uv = equirectUv( outputDirection );\n\n\t\t\t\tgl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );\n\n\t\t\t}\n\t\t",blending:0,depthTest:!1,depthWrite:!1})}function Xr(){return new ir({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jr(),fragmentShader:"\n\n\t\t\tprecision mediump float;\n\t\t\tprecision mediump int;\n\n\t\t\tuniform float flipEnvMap;\n\n\t\t\tvarying vec3 vOutputDirection;\n\n\t\t\tuniform samplerCube envMap;\n\n\t\t\tvoid main() {\n\n\t\t\t\tgl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );\n\n\t\t\t}\n\t\t",blending:0,depthTest:!1,depthWrite:!1})}function jr(){return"\n\n\t\tprecision mediump float;\n\t\tprecision mediump int;\n\n\t\tattribute float faceIndex;\n\n\t\tvarying vec3 vOutputDirection;\n\n\t\t// RH coordinate system; PMREM face-indexing convention\n\t\tvec3 getDirection( vec2 uv, float face ) {\n\n\t\t\tuv = 2.0 * uv - 1.0;\n\n\t\t\tvec3 direction = vec3( uv, 1.0 );\n\n\t\t\tif ( face == 0.0 ) {\n\n\t\t\t\tdirection = direction.zyx; // ( 1, v, u ) pos x\n\n\t\t\t} else if ( face == 1.0 ) {\n\n\t\t\t\tdirection = direction.xzy;\n\t\t\t\tdirection.xz *= -1.0; // ( -u, 1, -v ) pos y\n\n\t\t\t} else if ( face == 2.0 ) {\n\n\t\t\t\tdirection.x *= -1.0; // ( -u, v, 1 ) pos z\n\n\t\t\t} else if ( face == 3.0 ) {\n\n\t\t\t\tdirection = direction.zyx;\n\t\t\t\tdirection.xz *= -1.0; // ( -1, v, -u ) neg x\n\n\t\t\t} else if ( face == 4.0 ) {\n\n\t\t\t\tdirection = direction.xzy;\n\t\t\t\tdirection.xy *= -1.0; // ( -u, -1, v ) neg y\n\n\t\t\t} else if ( face == 5.0 ) {\n\n\t\t\t\tdirection.z *= -1.0; // ( u, v, -1 ) neg z\n\n\t\t\t}\n\n\t\t\treturn direction;\n\n\t\t}\n\n\t\tvoid main() {\n\n\t\t\tvOutputDirection = getDirection( uv, faceIndex );\n\t\t\tgl_Position = vec4( position, 1.0 );\n\n\t\t}\n\t"}function qr(t){let e=new WeakMap,n=null;function i(t){const n=t.target;n.removeEventListener("dispose",i);const r=e.get(n);void 0!==r&&(e.delete(n),r.dispose())}return{get:function(r){if(r&&r.isTexture){const s=r.mapping,a=s===E||s===w,o=s===b||s===T;if(a||o){if(r.isRenderTargetTexture&&!0===r.needsPMREMUpdate){r.needsPMREMUpdate=!1;let i=e.get(r);return null===n&&(n=new Hr(t)),i=a?n.fromEquirectangular(r,i):n.fromCubemap(r,i),e.set(r,i),i.texture}if(e.has(r))return e.get(r).texture;{const s=r.image;if(a&&s&&s.height>0||o&&s&&function(t){let e=0;const n=6;for(let i=0;i<n;i++)void 0!==t[i]&&e++;return e===n}(s)){null===n&&(n=new Hr(t));const s=a?n.fromEquirectangular(r):n.fromCubemap(r);return e.set(r,s),r.addEventListener("dispose",i),s.texture}return null}}}return r},dispose:function(){e=new WeakMap,null!==n&&(n.dispose(),n=null)}}}function Yr(t){const e={};function n(n){if(void 0!==e[n])return e[n];let i;switch(n){case"WEBGL_depth_texture":i=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=t.getExtension(n)}return e[n]=i,i}return{has:function(t){return null!==n(t)},init:function(t){t.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(t){const e=n(t);return null===e&&console.warn("THREE.WebGLRenderer: "+t+" extension not supported."),e}}}function Zr(t,e,n,i){const r={},s=new WeakMap;function a(t){const o=t.target;null!==o.index&&e.remove(o.index);for(const t in o.attributes)e.remove(o.attributes[t]);for(const t in o.morphAttributes){const n=o.morphAttributes[t];for(let t=0,i=n.length;t<i;t++)e.remove(n[t])}o.removeEventListener("dispose",a),delete r[o.id];const l=s.get(o);l&&(e.remove(l),s.delete(o)),i.releaseStatesOfGeometry(o),!0===o.isInstancedBufferGeometry&&delete o._maxInstanceCount,n.memory.geometries--}function o(t){const n=[],i=t.index,r=t.attributes.position;let a=0;if(null!==i){const t=i.array;a=i.version;for(let e=0,i=t.length;e<i;e+=3){const i=t[e+0],r=t[e+1],s=t[e+2];n.push(i,r,r,s,s,i)}}else{if(void 0===r)return;{const t=r.array;a=r.version;for(let e=0,i=t.length/3-1;e<i;e+=3){const t=e+0,i=e+1,r=e+2;n.push(t,i,i,r,r,t)}}}const o=new(_e(n)?bi:Si)(n,1);o.version=a;const l=s.get(t);l&&e.remove(l),s.set(t,o)}return{get:function(t,e){return!0===r[e.id]||(e.addEventListener("dispose",a),r[e.id]=!0,n.memory.geometries++),e},update:function(n){const i=n.attributes;for(const n in i)e.update(i[n],t.ARRAY_BUFFER);const r=n.morphAttributes;for(const n in r){const i=r[n];for(let n=0,r=i.length;n<r;n++)e.update(i[n],t.ARRAY_BUFFER)}},getWireframeAttribute:function(t){const e=s.get(t);if(e){const n=t.index;null!==n&&e.version<n.version&&o(t)}else o(t);return s.get(t)}}}function Jr(t,e,n,i){const r=i.isWebGL2;let s,a,o;this.setMode=function(t){s=t},this.setIndex=function(t){a=t.type,o=t.bytesPerElement},this.render=function(e,i){t.drawElements(s,i,a,e*o),n.update(i,s,1)},this.renderInstances=function(i,l,c){if(0===c)return;let h,u;if(r)h=t,u="drawElementsInstanced";else if(h=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",null===h)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");h[u](s,l,a,i*o,c),n.update(l,s,c)},this.renderMultiDraw=function(t,i,r){if(0===r)return;const l=e.get("WEBGL_multi_draw");if(null===l)for(let e=0;e<r;e++)this.render(t[e]/o,i[e]);else{l.multiDrawElementsWEBGL(s,i,0,a,t,0,r);let e=0;for(let t=0;t<r;t++)e+=i[t];n.update(e,s,1)}}}function Kr(t){const e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(n,i,r){switch(e.calls++,i){case t.TRIANGLES:e.triangles+=r*(n/3);break;case t.LINES:e.lines+=r*(n/2);break;case t.LINE_STRIP:e.lines+=r*(n-1);break;case t.LINE_LOOP:e.lines+=r*n;break;case t.POINTS:e.points+=r*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function $r(t,e){return t[0]-e[0]}function Qr(t,e){return Math.abs(e[1])-Math.abs(t[1])}function ts(t,e,n){const i={},r=new Float32Array(8),s=new WeakMap,a=new Be,o=[];for(let t=0;t<8;t++)o[t]=[t,0];return{update:function(l,c,h){const u=l.morphTargetInfluences;if(!0===e.isWebGL2){const d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=void 0!==d?d.length:0;let m=s.get(c);if(void 0===m||m.count!==p){void 0!==m&&m.texture.dispose();const _=void 0!==c.morphAttributes.position,v=void 0!==c.morphAttributes.normal,x=void 0!==c.morphAttributes.color,y=c.morphAttributes.position||[],M=c.morphAttributes.normal||[],S=c.morphAttributes.color||[];let b=0;!0===_&&(b=1),!0===v&&(b=2),!0===x&&(b=3);let T=c.attributes.position.count*b,E=1;T>e.maxTextureSize&&(E=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const w=new Float32Array(T*E*4*p),A=new He(w,T,E,p);A.type=H,A.needsUpdate=!0;const R=4*b;for(let L=0;L<p;L++){const P=y[L],I=M[L],U=S[L],D=T*E*4*L;for(let N=0;N<P.count;N++){const O=N*R;!0===_&&(a.fromBufferAttribute(P,N),w[D+O+0]=a.x,w[D+O+1]=a.y,w[D+O+2]=a.z,w[D+O+3]=0),!0===v&&(a.fromBufferAttribute(I,N),w[D+O+4]=a.x,w[D+O+5]=a.y,w[D+O+6]=a.z,w[D+O+7]=0),!0===x&&(a.fromBufferAttribute(U,N),w[D+O+8]=a.x,w[D+O+9]=a.y,w[D+O+10]=a.z,w[D+O+11]=4===U.itemSize?a.w:1)}}function C(){A.dispose(),s.delete(c),c.removeEventListener("dispose",C)}m={count:p,texture:A,size:new me(T,E)},s.set(c,m),c.addEventListener("dispose",C)}let f=0;for(let F=0;F<u.length;F++)f+=u[F];const g=c.morphTargetsRelative?1:1-f;h.getUniforms().setValue(t,"morphTargetBaseInfluence",g),h.getUniforms().setValue(t,"morphTargetInfluences",u),h.getUniforms().setValue(t,"morphTargetsTexture",m.texture,n),h.getUniforms().setValue(t,"morphTargetsTextureSize",m.size)}else{const B=void 0===u?0:u.length;let z=i[c.id];if(void 0===z||z.length!==B){z=[];for(let X=0;X<B;X++)z[X]=[X,0];i[c.id]=z}for(let j=0;j<B;j++){const q=z[j];q[0]=j,q[1]=u[j]}z.sort(Qr);for(let Y=0;Y<8;Y++)Y<B&&z[Y][1]?(o[Y][0]=z[Y][0],o[Y][1]=z[Y][1]):(o[Y][0]=Number.MAX_SAFE_INTEGER,o[Y][1]=0);o.sort($r);const G=c.morphAttributes.position,V=c.morphAttributes.normal;let k=0;for(let Z=0;Z<8;Z++){const J=o[Z],K=J[0],$=J[1];K!==Number.MAX_SAFE_INTEGER&&$?(G&&c.getAttribute("morphTarget"+Z)!==G[K]&&c.setAttribute("morphTarget"+Z,G[K]),V&&c.getAttribute("morphNormal"+Z)!==V[K]&&c.setAttribute("morphNormal"+Z,V[K]),r[Z]=$,k+=$):(G&&!0===c.hasAttribute("morphTarget"+Z)&&c.deleteAttribute("morphTarget"+Z),V&&!0===c.hasAttribute("morphNormal"+Z)&&c.deleteAttribute("morphNormal"+Z),r[Z]=0)}const W=c.morphTargetsRelative?1:1-k;h.getUniforms().setValue(t,"morphTargetBaseInfluence",W),h.getUniforms().setValue(t,"morphTargetInfluences",r)}}}}function es(t,e,n,i){let r=new WeakMap;function s(t){const e=t.target;e.removeEventListener("dispose",s),n.remove(e.instanceMatrix),null!==e.instanceColor&&n.remove(e.instanceColor)}return{update:function(a){const o=i.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(!1===a.hasEventListener("dispose",s)&&a.addEventListener("dispose",s),r.get(a)!==o&&(n.update(a.instanceMatrix,t.ARRAY_BUFFER),null!==a.instanceColor&&n.update(a.instanceColor,t.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){const t=a.skeleton;r.get(t)!==o&&(t.update(),r.set(t,o))}return c},dispose:function(){r=new WeakMap}}}class ns extends Fe{constructor(t,e,n,i,r,s,a,o,l,c){if((c=void 0!==c?c:q)!==q&&c!==Y)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");void 0===n&&c===q&&(n=G),void 0===n&&c===Y&&(n=X),super(null,i,r,s,a,o,c,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=void 0!==a?a:P,this.minFilter=void 0!==o?o:P,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return null!==this.compareFunction&&(e.compareFunction=this.compareFunction),e}}const is=new Fe,rs=new ns(1,1);rs.compareFunction=515;const ss=new He,as=new Ve,os=new lr,ls=[],cs=[],hs=new Float32Array(16),us=new Float32Array(9),ds=new Float32Array(4);function ps(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=ls[r];if(void 0===s&&(s=new Float32Array(r),ls[r]=s),0!==e){i.toArray(s,0);for(let i=1,r=0;i!==e;++i)r+=n,t[i].toArray(s,r)}return s}function ms(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function fs(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function gs(t,e){let n=cs[e];void 0===n&&(n=new Int32Array(e),cs[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function _s(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function vs(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y||(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ms(n,e))return;t.uniform2fv(this.addr,e),fs(n,e)}}function xs(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(void 0!==e.r)n[0]===e.r&&n[1]===e.g&&n[2]===e.b||(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(ms(n,e))return;t.uniform3fv(this.addr,e),fs(n,e)}}function ys(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ms(n,e))return;t.uniform4fv(this.addr,e),fs(n,e)}}function Ms(t,e){const n=this.cache,i=e.elements;if(void 0===i){if(ms(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),fs(n,e)}else{if(ms(n,i))return;ds.set(i),t.uniformMatrix2fv(this.addr,!1,ds),fs(n,i)}}function Ss(t,e){const n=this.cache,i=e.elements;if(void 0===i){if(ms(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),fs(n,e)}else{if(ms(n,i))return;us.set(i),t.uniformMatrix3fv(this.addr,!1,us),fs(n,i)}}function bs(t,e){const n=this.cache,i=e.elements;if(void 0===i){if(ms(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),fs(n,e)}else{if(ms(n,i))return;hs.set(i),t.uniformMatrix4fv(this.addr,!1,hs),fs(n,i)}}function Ts(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Es(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y||(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ms(n,e))return;t.uniform2iv(this.addr,e),fs(n,e)}}function ws(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ms(n,e))return;t.uniform3iv(this.addr,e),fs(n,e)}}function As(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ms(n,e))return;t.uniform4iv(this.addr,e),fs(n,e)}}function Rs(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function Cs(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y||(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ms(n,e))return;t.uniform2uiv(this.addr,e),fs(n,e)}}function Ls(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ms(n,e))return;t.uniform3uiv(this.addr,e),fs(n,e)}}function Ps(t,e){const n=this.cache;if(void 0!==e.x)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ms(n,e))return;t.uniform4uiv(this.addr,e),fs(n,e)}}function Is(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);const s=this.type===t.SAMPLER_2D_SHADOW?rs:is;n.setTexture2D(e||s,r)}function Us(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||as,r)}function Ds(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||os,r)}function Ns(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||ss,r)}function Os(t,e){t.uniform1fv(this.addr,e)}function Fs(t,e){const n=ps(e,this.size,2);t.uniform2fv(this.addr,n)}function Bs(t,e){const n=ps(e,this.size,3);t.uniform3fv(this.addr,n)}function zs(t,e){const n=ps(e,this.size,4);t.uniform4fv(this.addr,n)}function Gs(t,e){const n=ps(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Hs(t,e){const n=ps(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Vs(t,e){const n=ps(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function ks(t,e){t.uniform1iv(this.addr,e)}function Ws(t,e){t.uniform2iv(this.addr,e)}function Xs(t,e){t.uniform3iv(this.addr,e)}function js(t,e){t.uniform4iv(this.addr,e)}function qs(t,e){t.uniform1uiv(this.addr,e)}function Ys(t,e){t.uniform2uiv(this.addr,e)}function Zs(t,e){t.uniform3uiv(this.addr,e)}function Js(t,e){t.uniform4uiv(this.addr,e)}function Ks(t,e,n){const i=this.cache,r=e.length,s=gs(n,r);ms(i,s)||(t.uniform1iv(this.addr,s),fs(i,s));for(let t=0;t!==r;++t)n.setTexture2D(e[t]||is,s[t])}function $s(t,e,n){const i=this.cache,r=e.length,s=gs(n,r);ms(i,s)||(t.uniform1iv(this.addr,s),fs(i,s));for(let t=0;t!==r;++t)n.setTexture3D(e[t]||as,s[t])}function Qs(t,e,n){const i=this.cache,r=e.length,s=gs(n,r);ms(i,s)||(t.uniform1iv(this.addr,s),fs(i,s));for(let t=0;t!==r;++t)n.setTextureCube(e[t]||os,s[t])}function ta(t,e,n){const i=this.cache,r=e.length,s=gs(n,r);ms(i,s)||(t.uniform1iv(this.addr,s),fs(i,s));for(let t=0;t!==r;++t)n.setTexture2DArray(e[t]||ss,s[t])}class ea{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=function(t){switch(t){case 5126:return _s;case 35664:return vs;case 35665:return xs;case 35666:return ys;case 35674:return Ms;case 35675:return Ss;case 35676:return bs;case 5124:case 35670:return Ts;case 35667:case 35671:return Es;case 35668:case 35672:return ws;case 35669:case 35673:return As;case 5125:return Rs;case 36294:return Cs;case 36295:return Ls;case 36296:return Ps;case 35678:case 36198:case 36298:case 36306:case 35682:return Is;case 35679:case 36299:case 36307:return Us;case 35680:case 36300:case 36308:case 36293:return Ds;case 36289:case 36303:case 36311:case 36292:return Ns}}(e.type)}}class na{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=function(t){switch(t){case 5126:return Os;case 35664:return Fs;case 35665:return Bs;case 35666:return zs;case 35674:return Gs;case 35675:return Hs;case 35676:return Vs;case 5124:case 35670:return ks;case 35667:case 35671:return Ws;case 35668:case 35672:return Xs;case 35669:case 35673:return js;case 5125:return qs;case 36294:return Ys;case 36295:return Zs;case 36296:return Js;case 35678:case 36198:case 36298:case 36306:case 35682:return Ks;case 35679:case 36299:case 36307:return $s;case 35680:case 36300:case 36308:case 36293:return Qs;case 36289:case 36303:case 36311:case 36292:return ta}}(e.type)}}class ia{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,s=i.length;r!==s;++r){const s=i[r];s.setValue(t,e[s.id],n)}}}const ra=/(\w+)(\])?(\[|\.)?/g;function sa(t,e){t.seq.push(e),t.map[e.id]=e}function aa(t,e,n){const i=t.name,r=i.length;for(ra.lastIndex=0;;){const s=ra.exec(i),a=ra.lastIndex;let o=s[1];const l="]"===s[2],c=s[3];if(l&&(o|=0),void 0===c||"["===c&&a+2===r){sa(n,void 0===c?new ea(o,t,e):new na(o,t,e));break}{let t=n.map[o];void 0===t&&(t=new ia(o),sa(n,t)),n=t}}}class oa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const n=t.getActiveUniform(e,i);aa(n,t.getUniformLocation(e,n.name),this)}}setValue(t,e,n,i){const r=this.map[e];void 0!==r&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];void 0!==i&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,s=e.length;r!==s;++r){const s=e[r],a=n[s.id];!1!==a.needsUpdate&&s.setValue(t,a.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function la(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const ca=37297;let ha=0;function ua(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&""===r)return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const i=parseInt(s[1]);return n.toUpperCase()+"\n\n"+r+"\n\n"+function(t,e){const n=t.split("\n"),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let t=r;t<s;t++){const r=t+1;i.push(`${r===e?">":" "} ${r}: ${n[t]}`)}return i.join("\n")}(t.getShaderSource(e),i)}return r}function da(t,e){const n=function(t){const e=Re.getPrimaries(Re.workingColorSpace),n=Re.getPrimaries(t);let i;switch(e===n?i="":e===qt&&n===jt?i="LinearDisplayP3ToLinearSRGB":e===jt&&n===qt&&(i="LinearSRGBToLinearDisplayP3"),t){case Ht:case kt:return[i,"LinearTransferOETF"];case Gt:case Vt:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[i,"LinearTransferOETF"]}}(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function pa(t,e){let n;switch(e){case m:n="Linear";break;case f:n="Reinhard";break;case g:n="OptimizedCineon";break;case _:n="ACESFilmic";break;case x:n="AgX";break;case v:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function ma(t){return""!==t}function fa(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ga(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _a=/^[ \t]*#include +<([\w\d./]+)>/gm;function va(t){return t.replace(_a,ya)}const xa=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function ya(t,e){let n=yr[e];if(void 0===n){const t=xa.get(e);if(void 0===t)throw new Error("Can not resolve #include <"+e+">");n=yr[t],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,t)}return va(n)}const Ma=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sa(t){return t.replace(Ma,ba)}function ba(t,e,n,i){let r="";for(let t=parseInt(e);t<parseInt(n);t++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+t+" ]").replace(/UNROLLED_LOOP_INDEX/g,t);return r}function Ta(t){let e="precision "+t.precision+" float;\nprecision "+t.precision+" int;";return"highp"===t.precision?e+="\n#define HIGH_PRECISION":"mediump"===t.precision?e+="\n#define MEDIUM_PRECISION":"lowp"===t.precision&&(e+="\n#define LOW_PRECISION"),e}function Ea(t,e,s,a){const o=t.getContext(),l=s.defines;let c=s.vertexShader,m=s.fragmentShader;const f=function(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===n?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===i?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===r&&(e="SHADOWMAP_TYPE_VSM"),e}(s),g=function(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case b:case T:e="ENVMAP_TYPE_CUBE";break;case A:e="ENVMAP_TYPE_CUBE_UV"}return e}(s),_=function(t){let e="ENVMAP_MODE_REFLECTION";t.envMap&&t.envMapMode===T&&(e="ENVMAP_MODE_REFRACTION");return e}(s),v=function(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case h:e="ENVMAP_BLENDING_MULTIPLY";break;case u:e="ENVMAP_BLENDING_MIX";break;case d:e="ENVMAP_BLENDING_ADD"}return e}(s),x=function(t){const e=t.envMapCubeUVHeight;if(null===e)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}(s),y=s.isWebGL2?"":function(t){return[t.extensionDerivatives||t.envMapCubeUVHeight||t.bumpMap||t.normalMapTangentSpace||t.clearcoatNormalMap||t.flatShading||"physical"===t.shaderID?"#extension GL_OES_standard_derivatives : enable":"",(t.extensionFragDepth||t.logarithmicDepthBuffer)&&t.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",t.extensionDrawBuffers&&t.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(t.extensionShaderTextureLOD||t.envMap||t.transmission)&&t.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ma).join("\n")}(s),M=function(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ma).join("\n")}(s),S=function(t){const e=[];for(const n in t){const i=t[n];!1!==i&&e.push("#define "+n+" "+i)}return e.join("\n")}(l),E=o.createProgram();let w,R,C=s.glslVersion?"#version "+s.glslVersion+"\n":"";s.isRawShaderMaterial?(w=["#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,S].filter(ma).join("\n"),w.length>0&&(w+="\n"),R=[y,"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,S].filter(ma).join("\n"),R.length>0&&(R+="\n")):(w=[Ta(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,S,s.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",s.batching?"#define USE_BATCHING":"",s.instancing?"#define USE_INSTANCING":"",s.instancingColor?"#define USE_INSTANCING_COLOR":"",s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.map?"#define USE_MAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+_:"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.displacementMap?"#define USE_DISPLACEMENTMAP":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.mapUv?"#define MAP_UV "+s.mapUv:"",s.alphaMapUv?"#define ALPHAMAP_UV "+s.alphaMapUv:"",s.lightMapUv?"#define LIGHTMAP_UV "+s.lightMapUv:"",s.aoMapUv?"#define AOMAP_UV "+s.aoMapUv:"",s.emissiveMapUv?"#define EMISSIVEMAP_UV "+s.emissiveMapUv:"",s.bumpMapUv?"#define BUMPMAP_UV "+s.bumpMapUv:"",s.normalMapUv?"#define NORMALMAP_UV "+s.normalMapUv:"",s.displacementMapUv?"#define DISPLACEMENTMAP_UV "+s.displacementMapUv:"",s.metalnessMapUv?"#define METALNESSMAP_UV "+s.metalnessMapUv:"",s.roughnessMapUv?"#define ROUGHNESSMAP_UV "+s.roughnessMapUv:"",s.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+s.anisotropyMapUv:"",s.clearcoatMapUv?"#define CLEARCOATMAP_UV "+s.clearcoatMapUv:"",s.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+s.clearcoatNormalMapUv:"",s.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+s.clearcoatRoughnessMapUv:"",s.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+s.iridescenceMapUv:"",s.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+s.iridescenceThicknessMapUv:"",s.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+s.sheenColorMapUv:"",s.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+s.sheenRoughnessMapUv:"",s.specularMapUv?"#define SPECULARMAP_UV "+s.specularMapUv:"",s.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+s.specularColorMapUv:"",s.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+s.specularIntensityMapUv:"",s.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+s.transmissionMapUv:"",s.thicknessMapUv?"#define THICKNESSMAP_UV "+s.thicknessMapUv:"",s.vertexTangents&&!1===s.flatShading?"#define USE_TANGENT":"",s.vertexColors?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.flatShading?"#define FLAT_SHADED":"",s.skinning?"#define USE_SKINNING":"",s.morphTargets?"#define USE_MORPHTARGETS":"",s.morphNormals&&!1===s.flatShading?"#define USE_MORPHNORMALS":"",s.morphColors&&s.isWebGL2?"#define USE_MORPHCOLORS":"",s.morphTargetsCount>0&&s.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",s.morphTargetsCount>0&&s.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+s.morphTextureStride:"",s.morphTargetsCount>0&&s.isWebGL2?"#define MORPHTARGETS_COUNT "+s.morphTargetsCount:"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+f:"",s.sizeAttenuation?"#define USE_SIZEATTENUATION":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.useLegacyLights?"#define LEGACY_LIGHTS":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.logarithmicDepthBuffer&&s.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","\tattribute vec3 morphTarget0;","\tattribute vec3 morphTarget1;","\tattribute vec3 morphTarget2;","\tattribute vec3 morphTarget3;","\t#ifdef USE_MORPHNORMALS","\t\tattribute vec3 morphNormal0;","\t\tattribute vec3 morphNormal1;","\t\tattribute vec3 morphNormal2;","\t\tattribute vec3 morphNormal3;","\t#else","\t\tattribute vec3 morphTarget4;","\t\tattribute vec3 morphTarget5;","\t\tattribute vec3 morphTarget6;","\t\tattribute vec3 morphTarget7;","\t#endif","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif","\n"].filter(ma).join("\n"),R=[y,Ta(s),"#define SHADER_TYPE "+s.shaderType,"#define SHADER_NAME "+s.shaderName,S,s.useFog&&s.fog?"#define USE_FOG":"",s.useFog&&s.fogExp2?"#define FOG_EXP2":"",s.map?"#define USE_MAP":"",s.matcap?"#define USE_MATCAP":"",s.envMap?"#define USE_ENVMAP":"",s.envMap?"#define "+g:"",s.envMap?"#define "+_:"",s.envMap?"#define "+v:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",s.lightMap?"#define USE_LIGHTMAP":"",s.aoMap?"#define USE_AOMAP":"",s.bumpMap?"#define USE_BUMPMAP":"",s.normalMap?"#define USE_NORMALMAP":"",s.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",s.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",s.emissiveMap?"#define USE_EMISSIVEMAP":"",s.anisotropy?"#define USE_ANISOTROPY":"",s.anisotropyMap?"#define USE_ANISOTROPYMAP":"",s.clearcoat?"#define USE_CLEARCOAT":"",s.clearcoatMap?"#define USE_CLEARCOATMAP":"",s.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",s.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",s.iridescence?"#define USE_IRIDESCENCE":"",s.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",s.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",s.specularMap?"#define USE_SPECULARMAP":"",s.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",s.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",s.roughnessMap?"#define USE_ROUGHNESSMAP":"",s.metalnessMap?"#define USE_METALNESSMAP":"",s.alphaMap?"#define USE_ALPHAMAP":"",s.alphaTest?"#define USE_ALPHATEST":"",s.alphaHash?"#define USE_ALPHAHASH":"",s.sheen?"#define USE_SHEEN":"",s.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",s.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",s.transmission?"#define USE_TRANSMISSION":"",s.transmissionMap?"#define USE_TRANSMISSIONMAP":"",s.thicknessMap?"#define USE_THICKNESSMAP":"",s.vertexTangents&&!1===s.flatShading?"#define USE_TANGENT":"",s.vertexColors||s.instancingColor?"#define USE_COLOR":"",s.vertexAlphas?"#define USE_COLOR_ALPHA":"",s.vertexUv1s?"#define USE_UV1":"",s.vertexUv2s?"#define USE_UV2":"",s.vertexUv3s?"#define USE_UV3":"",s.pointsUvs?"#define USE_POINTS_UV":"",s.gradientMap?"#define USE_GRADIENTMAP":"",s.flatShading?"#define FLAT_SHADED":"",s.doubleSided?"#define DOUBLE_SIDED":"",s.flipSided?"#define FLIP_SIDED":"",s.shadowMapEnabled?"#define USE_SHADOWMAP":"",s.shadowMapEnabled?"#define "+f:"",s.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",s.numLightProbes>0?"#define USE_LIGHT_PROBES":"",s.useLegacyLights?"#define LEGACY_LIGHTS":"",s.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",s.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",s.logarithmicDepthBuffer&&s.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",s.toneMapping!==p?"#define TONE_MAPPING":"",s.toneMapping!==p?yr.tonemapping_pars_fragment:"",s.toneMapping!==p?pa("toneMapping",s.toneMapping):"",s.dithering?"#define DITHERING":"",s.opaque?"#define OPAQUE":"",yr.colorspace_pars_fragment,da("linearToOutputTexel",s.outputColorSpace),s.useDepthPacking?"#define DEPTH_PACKING "+s.depthPacking:"","\n"].filter(ma).join("\n")),c=va(c),c=fa(c,s),c=ga(c,s),m=va(m),m=fa(m,s),m=ga(m,s),c=Sa(c),m=Sa(m),s.isWebGL2&&!0!==s.isRawShaderMaterial&&(C="#version 300 es\n",w=[M,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join("\n")+"\n"+w,R=["precision mediump sampler2DArray;","#define varying in",s.glslVersion===Jt?"":"layout(location = 0) out highp vec4 pc_fragColor;",s.glslVersion===Jt?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join("\n")+"\n"+R);const L=C+w+c,P=C+R+m,I=la(o,o.VERTEX_SHADER,L),U=la(o,o.FRAGMENT_SHADER,P);function D(e){if(t.debug.checkShaderErrors){const n=o.getProgramInfoLog(E).trim(),i=o.getShaderInfoLog(I).trim(),r=o.getShaderInfoLog(U).trim();let s=!0,a=!0;if(!1===o.getProgramParameter(E,o.LINK_STATUS))if(s=!1,"function"==typeof t.debug.onShaderError)t.debug.onShaderError(o,E,I,U);else{const t=ua(o,I,"vertex"),e=ua(o,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+"\n\nProgram Info Log: "+n+"\n"+t+"\n"+e)}else""!==n?console.warn("THREE.WebGLProgram: Program Info Log:",n):""!==i&&""!==r||(a=!1);a&&(e.diagnostics={runnable:s,programLog:n,vertexShader:{log:i,prefix:w},fragmentShader:{log:r,prefix:R}})}o.deleteShader(I),o.deleteShader(U),N=new oa(o,E),O=function(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const i=t.getActiveAttrib(e,r),s=i.name;let a=1;i.type===t.FLOAT_MAT2&&(a=2),i.type===t.FLOAT_MAT3&&(a=3),i.type===t.FLOAT_MAT4&&(a=4),n[s]={type:i.type,location:t.getAttribLocation(e,s),locationSize:a}}return n}(o,E)}let N,O;o.attachShader(E,I),o.attachShader(E,U),void 0!==s.index0AttributeName?o.bindAttribLocation(E,0,s.index0AttributeName):!0===s.morphTargets&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E),this.getUniforms=function(){return void 0===N&&D(this),N},this.getAttributes=function(){return void 0===O&&D(this),O};let F=!1===s.rendererExtensionParallelShaderCompile;return this.isReady=function(){return!1===F&&(F=o.getProgramParameter(E,ca)),F},this.destroy=function(){a.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=s.shaderType,this.name=s.shaderName,this.id=ha++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=I,this.fragmentShader=U,this}let wa=0;class Aa{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),s=this._getShaderCacheForMaterial(t);return!1===s.has(i)&&(s.add(i),i.usedTimes++),!1===s.has(r)&&(s.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const t of e)t.usedTimes--,0===t.usedTimes&&this.shaderCache.delete(t.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return void 0===n&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return void 0===n&&(n=new Ra(t),e.set(t,n)),n}}class Ra{constructor(t){this.id=wa++,this.code=t,this.usedTimes=0}}function Ca(t,e,n,i,r,s,o){const l=new In,c=new Aa,h=[],u=r.isWebGL2,d=r.logarithmicDepthBuffer,m=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(t){return 0===t?"uv":`uv${t}`}return{getParameters:function(s,l,h,v,x){const y=v.fog,M=x.geometry,S=s.isMeshStandardMaterial?v.environment:null,b=(s.isMeshStandardMaterial?n:e).get(s.envMap||S),T=b&&b.mapping===A?b.image.height:null,E=g[s.type];null!==s.precision&&(f=r.getMaxPrecision(s.precision),f!==s.precision&&console.warn("THREE.WebGLProgram.getParameters:",s.precision,"not supported, using",f,"instead."));const w=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,R=void 0!==w?w.length:0;let C,L,P,I,U=0;if(void 0!==M.morphAttributes.position&&(U=1),void 0!==M.morphAttributes.normal&&(U=2),void 0!==M.morphAttributes.color&&(U=3),E){const t=Sr[E];C=t.vertexShader,L=t.fragmentShader}else C=s.vertexShader,L=s.fragmentShader,c.update(s),P=c.getVertexShaderID(s),I=c.getFragmentShaderID(s);const D=t.getRenderTarget(),N=!0===x.isInstancedMesh,O=!0===x.isBatchedMesh,F=!!s.map,B=!!s.matcap,z=!!b,G=!!s.aoMap,H=!!s.lightMap,V=!!s.bumpMap,k=!!s.normalMap,W=!!s.displacementMap,X=!!s.emissiveMap,j=!!s.metalnessMap,q=!!s.roughnessMap,Y=s.anisotropy>0,Z=s.clearcoat>0,J=s.iridescence>0,K=s.sheen>0,$=s.transmission>0,Q=Y&&!!s.anisotropyMap,tt=Z&&!!s.clearcoatMap,et=Z&&!!s.clearcoatNormalMap,nt=Z&&!!s.clearcoatRoughnessMap,it=J&&!!s.iridescenceMap,rt=J&&!!s.iridescenceThicknessMap,st=K&&!!s.sheenColorMap,at=K&&!!s.sheenRoughnessMap,ot=!!s.specularMap,lt=!!s.specularColorMap,ct=!!s.specularIntensityMap,ht=$&&!!s.transmissionMap,ut=$&&!!s.thicknessMap,dt=!!s.gradientMap,pt=!!s.alphaMap,mt=s.alphaTest>0,ft=!!s.alphaHash,gt=!!s.extensions,_t=!!M.attributes.uv1,vt=!!M.attributes.uv2,xt=!!M.attributes.uv3;let yt=p;return s.toneMapped&&(null!==D&&!0!==D.isXRRenderTarget||(yt=t.toneMapping)),{isWebGL2:u,shaderID:E,shaderType:s.type,shaderName:s.name,vertexShader:C,fragmentShader:L,defines:s.defines,customVertexShaderID:P,customFragmentShaderID:I,isRawShaderMaterial:!0===s.isRawShaderMaterial,glslVersion:s.glslVersion,precision:f,batching:O,instancing:N,instancingColor:N&&null!==x.instanceColor,supportsVertexTextures:m,outputColorSpace:null===D?t.outputColorSpace:!0===D.isXRRenderTarget?D.texture.colorSpace:Ht,map:F,matcap:B,envMap:z,envMapMode:z&&b.mapping,envMapCubeUVHeight:T,aoMap:G,lightMap:H,bumpMap:V,normalMap:k,displacementMap:m&&W,emissiveMap:X,normalMapObjectSpace:k&&1===s.normalMapType,normalMapTangentSpace:k&&0===s.normalMapType,metalnessMap:j,roughnessMap:q,anisotropy:Y,anisotropyMap:Q,clearcoat:Z,clearcoatMap:tt,clearcoatNormalMap:et,clearcoatRoughnessMap:nt,iridescence:J,iridescenceMap:it,iridescenceThicknessMap:rt,sheen:K,sheenColorMap:st,sheenRoughnessMap:at,specularMap:ot,specularColorMap:lt,specularIntensityMap:ct,transmission:$,transmissionMap:ht,thicknessMap:ut,gradientMap:dt,opaque:!1===s.transparent&&1===s.blending,alphaMap:pt,alphaTest:mt,alphaHash:ft,combine:s.combine,mapUv:F&&_(s.map.channel),aoMapUv:G&&_(s.aoMap.channel),lightMapUv:H&&_(s.lightMap.channel),bumpMapUv:V&&_(s.bumpMap.channel),normalMapUv:k&&_(s.normalMap.channel),displacementMapUv:W&&_(s.displacementMap.channel),emissiveMapUv:X&&_(s.emissiveMap.channel),metalnessMapUv:j&&_(s.metalnessMap.channel),roughnessMapUv:q&&_(s.roughnessMap.channel),anisotropyMapUv:Q&&_(s.anisotropyMap.channel),clearcoatMapUv:tt&&_(s.clearcoatMap.channel),clearcoatNormalMapUv:et&&_(s.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&_(s.clearcoatRoughnessMap.channel),iridescenceMapUv:it&&_(s.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&_(s.iridescenceThicknessMap.channel),sheenColorMapUv:st&&_(s.sheenColorMap.channel),sheenRoughnessMapUv:at&&_(s.sheenRoughnessMap.channel),specularMapUv:ot&&_(s.specularMap.channel),specularColorMapUv:lt&&_(s.specularColorMap.channel),specularIntensityMapUv:ct&&_(s.specularIntensityMap.channel),transmissionMapUv:ht&&_(s.transmissionMap.channel),thicknessMapUv:ut&&_(s.thicknessMap.channel),alphaMapUv:pt&&_(s.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(k||Y),vertexColors:s.vertexColors,vertexAlphas:!0===s.vertexColors&&!!M.attributes.color&&4===M.attributes.color.itemSize,vertexUv1s:_t,vertexUv2s:vt,vertexUv3s:xt,pointsUvs:!0===x.isPoints&&!!M.attributes.uv&&(F||pt),fog:!!y,useFog:!0===s.fog,fogExp2:y&&y.isFogExp2,flatShading:!0===s.flatShading,sizeAttenuation:!0===s.sizeAttenuation,logarithmicDepthBuffer:d,skinning:!0===x.isSkinnedMesh,morphTargets:void 0!==M.morphAttributes.position,morphNormals:void 0!==M.morphAttributes.normal,morphColors:void 0!==M.morphAttributes.color,morphTargetsCount:R,morphTextureStride:U,numDirLights:l.directional.length,numPointLights:l.point.length,numSpotLights:l.spot.length,numSpotLightMaps:l.spotLightMap.length,numRectAreaLights:l.rectArea.length,numHemiLights:l.hemi.length,numDirLightShadows:l.directionalShadowMap.length,numPointLightShadows:l.pointShadowMap.length,numSpotLightShadows:l.spotShadowMap.length,numSpotLightShadowsWithMaps:l.numSpotLightShadowsWithMaps,numLightProbes:l.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:s.dithering,shadowMapEnabled:t.shadowMap.enabled&&h.length>0,shadowMapType:t.shadowMap.type,toneMapping:yt,useLegacyLights:t._useLegacyLights,decodeVideoTexture:F&&!0===s.map.isVideoTexture&&Re.getTransfer(s.map.colorSpace)===Xt,premultipliedAlpha:s.premultipliedAlpha,doubleSided:2===s.side,flipSided:s.side===a,useDepthPacking:s.depthPacking>=0,depthPacking:s.depthPacking||0,index0AttributeName:s.index0AttributeName,extensionDerivatives:gt&&!0===s.extensions.derivatives,extensionFragDepth:gt&&!0===s.extensions.fragDepth,extensionDrawBuffers:gt&&!0===s.extensions.drawBuffers,extensionShaderTextureLOD:gt&&!0===s.extensions.shaderTextureLOD,extensionClipCullDistance:gt&&s.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:s.customProgramCacheKey()}},getProgramCacheKey:function(e){const n=[];if(e.shaderID?n.push(e.shaderID):(n.push(e.customVertexShaderID),n.push(e.customFragmentShaderID)),void 0!==e.defines)for(const t in e.defines)n.push(t),n.push(e.defines[t]);return!1===e.isRawShaderMaterial&&(!function(t,e){t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapCubeUVHeight),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.morphAttributeCount),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbes),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking)}(n,e),function(t,e){l.disableAll(),e.isWebGL2&&l.enable(0);e.supportsVertexTextures&&l.enable(1);e.instancing&&l.enable(2);e.instancingColor&&l.enable(3);e.matcap&&l.enable(4);e.envMap&&l.enable(5);e.normalMapObjectSpace&&l.enable(6);e.normalMapTangentSpace&&l.enable(7);e.clearcoat&&l.enable(8);e.iridescence&&l.enable(9);e.alphaTest&&l.enable(10);e.vertexColors&&l.enable(11);e.vertexAlphas&&l.enable(12);e.vertexUv1s&&l.enable(13);e.vertexUv2s&&l.enable(14);e.vertexUv3s&&l.enable(15);e.vertexTangents&&l.enable(16);e.anisotropy&&l.enable(17);e.alphaHash&&l.enable(18);e.batching&&l.enable(19);t.push(l.mask),l.disableAll(),e.fog&&l.enable(0);e.useFog&&l.enable(1);e.flatShading&&l.enable(2);e.logarithmicDepthBuffer&&l.enable(3);e.skinning&&l.enable(4);e.morphTargets&&l.enable(5);e.morphNormals&&l.enable(6);e.morphColors&&l.enable(7);e.premultipliedAlpha&&l.enable(8);e.shadowMapEnabled&&l.enable(9);e.useLegacyLights&&l.enable(10);e.doubleSided&&l.enable(11);e.flipSided&&l.enable(12);e.useDepthPacking&&l.enable(13);e.dithering&&l.enable(14);e.transmission&&l.enable(15);e.sheen&&l.enable(16);e.opaque&&l.enable(17);e.pointsUvs&&l.enable(18);e.decodeVideoTexture&&l.enable(19);t.push(l.mask)}(n,e),n.push(t.outputColorSpace)),n.push(e.customProgramCacheKey),n.join()},getUniforms:function(t){const e=g[t.type];let n;if(e){const t=Sr[e];n=nr.clone(t.uniforms)}else n=t.uniforms;return n},acquireProgram:function(e,n){let i;for(let t=0,e=h.length;t<e;t++){const e=h[t];if(e.cacheKey===n){i=e,++i.usedTimes;break}}return void 0===i&&(i=new Ea(t,n,e,s),h.push(i)),i},releaseProgram:function(t){if(0==--t.usedTimes){const e=h.indexOf(t);h[e]=h[h.length-1],h.pop(),t.destroy()}},releaseShaderCache:function(t){c.remove(t)},programs:h,dispose:function(){c.dispose()}}}function La(){let t=new WeakMap;return{get:function(e){let n=t.get(e);return void 0===n&&(n={},t.set(e,n)),n},remove:function(e){t.delete(e)},update:function(e,n,i){t.get(e)[n]=i},dispose:function(){t=new WeakMap}}}function Pa(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Ia(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Ua(){const t=[];let e=0;const n=[],i=[],r=[];function s(n,i,r,s,a,o){let l=t[e];return void 0===l?(l={id:n.id,object:n,geometry:i,material:r,groupOrder:s,renderOrder:n.renderOrder,z:a,group:o},t[e]=l):(l.id=n.id,l.object=n,l.geometry=i,l.material=r,l.groupOrder=s,l.renderOrder=n.renderOrder,l.z=a,l.group=o),e++,l}return{opaque:n,transmissive:i,transparent:r,init:function(){e=0,n.length=0,i.length=0,r.length=0},push:function(t,e,a,o,l,c){const h=s(t,e,a,o,l,c);a.transmission>0?i.push(h):!0===a.transparent?r.push(h):n.push(h)},unshift:function(t,e,a,o,l,c){const h=s(t,e,a,o,l,c);a.transmission>0?i.unshift(h):!0===a.transparent?r.unshift(h):n.unshift(h)},finish:function(){for(let n=e,i=t.length;n<i;n++){const e=t[n];if(null===e.id)break;e.id=null,e.object=null,e.geometry=null,e.material=null,e.group=null}},sort:function(t,e){n.length>1&&n.sort(t||Pa),i.length>1&&i.sort(e||Ia),r.length>1&&r.sort(e||Ia)}}}function Da(){let t=new WeakMap;return{get:function(e,n){const i=t.get(e);let r;return void 0===i?(r=new Ua,t.set(e,[r])):n>=i.length?(r=new Ua,i.push(r)):r=i[n],r},dispose:function(){t=new WeakMap}}}function Na(){const t={};return{get:function(e){if(void 0!==t[e.id])return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new We,color:new ci};break;case"SpotLight":n={position:new We,direction:new We,color:new ci,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new We,color:new ci,distance:0,decay:0};break;case"HemisphereLight":n={direction:new We,skyColor:new ci,groundColor:new ci};break;case"RectAreaLight":n={color:new ci,position:new We,halfWidth:new We,halfHeight:new We}}return t[e.id]=n,n}}}let Oa=0;function Fa(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Ba(t,e){const n=new Na,i=function(){const t={};return{get:function(e){if(void 0!==t[e.id])return t[e.id];let n;switch(e.type){case"DirectionalLight":case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3}}return t[e.id]=n,n}}}(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let t=0;t<9;t++)r.probe.push(new We);const s=new We,a=new Mn,o=new Mn;return{setup:function(s,a){let o=0,l=0,c=0;for(let t=0;t<9;t++)r.probe[t].set(0,0,0);let h=0,u=0,d=0,p=0,m=0,f=0,g=0,_=0,v=0,x=0,y=0;s.sort(Fa);const M=!0===a?Math.PI:1;for(let t=0,e=s.length;t<e;t++){const e=s[t],a=e.color,S=e.intensity,b=e.distance,T=e.shadow&&e.shadow.map?e.shadow.map.texture:null;if(e.isAmbientLight)o+=a.r*S*M,l+=a.g*S*M,c+=a.b*S*M;else if(e.isLightProbe){for(let t=0;t<9;t++)r.probe[t].addScaledVector(e.sh.coefficients[t],S);y++}else if(e.isDirectionalLight){const t=n.get(e);if(t.color.copy(e.color).multiplyScalar(e.intensity*M),e.castShadow){const t=e.shadow,n=i.get(e);n.shadowBias=t.bias,n.shadowNormalBias=t.normalBias,n.shadowRadius=t.radius,n.shadowMapSize=t.mapSize,r.directionalShadow[h]=n,r.directionalShadowMap[h]=T,r.directionalShadowMatrix[h]=e.shadow.matrix,f++}r.directional[h]=t,h++}else if(e.isSpotLight){const t=n.get(e);t.position.setFromMatrixPosition(e.matrixWorld),t.color.copy(a).multiplyScalar(S*M),t.distance=b,t.coneCos=Math.cos(e.angle),t.penumbraCos=Math.cos(e.angle*(1-e.penumbra)),t.decay=e.decay,r.spot[d]=t;const s=e.shadow;if(e.map&&(r.spotLightMap[v]=e.map,v++,s.updateMatrices(e),e.castShadow&&x++),r.spotLightMatrix[d]=s.matrix,e.castShadow){const t=i.get(e);t.shadowBias=s.bias,t.shadowNormalBias=s.normalBias,t.shadowRadius=s.radius,t.shadowMapSize=s.mapSize,r.spotShadow[d]=t,r.spotShadowMap[d]=T,_++}d++}else if(e.isRectAreaLight){const t=n.get(e);t.color.copy(a).multiplyScalar(S),t.halfWidth.set(.5*e.width,0,0),t.halfHeight.set(0,.5*e.height,0),r.rectArea[p]=t,p++}else if(e.isPointLight){const t=n.get(e);if(t.color.copy(e.color).multiplyScalar(e.intensity*M),t.distance=e.distance,t.decay=e.decay,e.castShadow){const t=e.shadow,n=i.get(e);n.shadowBias=t.bias,n.shadowNormalBias=t.normalBias,n.shadowRadius=t.radius,n.shadowMapSize=t.mapSize,n.shadowCameraNear=t.camera.near,n.shadowCameraFar=t.camera.far,r.pointShadow[u]=n,r.pointShadowMap[u]=T,r.pointShadowMatrix[u]=e.shadow.matrix,g++}r.point[u]=t,u++}else if(e.isHemisphereLight){const t=n.get(e);t.skyColor.copy(e.color).multiplyScalar(S*M),t.groundColor.copy(e.groundColor).multiplyScalar(S*M),r.hemi[m]=t,m++}}p>0&&(e.isWebGL2?!0===t.has("OES_texture_float_linear")?(r.rectAreaLTC1=Mr.LTC_FLOAT_1,r.rectAreaLTC2=Mr.LTC_FLOAT_2):(r.rectAreaLTC1=Mr.LTC_HALF_1,r.rectAreaLTC2=Mr.LTC_HALF_2):!0===t.has("OES_texture_float_linear")?(r.rectAreaLTC1=Mr.LTC_FLOAT_1,r.rectAreaLTC2=Mr.LTC_FLOAT_2):!0===t.has("OES_texture_half_float_linear")?(r.rectAreaLTC1=Mr.LTC_HALF_1,r.rectAreaLTC2=Mr.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=o,r.ambient[1]=l,r.ambient[2]=c;const S=r.hash;S.directionalLength===h&&S.pointLength===u&&S.spotLength===d&&S.rectAreaLength===p&&S.hemiLength===m&&S.numDirectionalShadows===f&&S.numPointShadows===g&&S.numSpotShadows===_&&S.numSpotMaps===v&&S.numLightProbes===y||(r.directional.length=h,r.spot.length=d,r.rectArea.length=p,r.point.length=u,r.hemi.length=m,r.directionalShadow.length=f,r.directionalShadowMap.length=f,r.pointShadow.length=g,r.pointShadowMap.length=g,r.spotShadow.length=_,r.spotShadowMap.length=_,r.directionalShadowMatrix.length=f,r.pointShadowMatrix.length=g,r.spotLightMatrix.length=_+v-x,r.spotLightMap.length=v,r.numSpotLightShadowsWithMaps=x,r.numLightProbes=y,S.directionalLength=h,S.pointLength=u,S.spotLength=d,S.rectAreaLength=p,S.hemiLength=m,S.numDirectionalShadows=f,S.numPointShadows=g,S.numSpotShadows=_,S.numSpotMaps=v,S.numLightProbes=y,r.version=Oa++)},setupView:function(t,e){let n=0,i=0,l=0,c=0,h=0;const u=e.matrixWorldInverse;for(let e=0,d=t.length;e<d;e++){const d=t[e];if(d.isDirectionalLight){const t=r.directional[n];t.direction.setFromMatrixPosition(d.matrixWorld),s.setFromMatrixPosition(d.target.matrixWorld),t.direction.sub(s),t.direction.transformDirection(u),n++}else if(d.isSpotLight){const t=r.spot[l];t.position.setFromMatrixPosition(d.matrixWorld),t.position.applyMatrix4(u),t.direction.setFromMatrixPosition(d.matrixWorld),s.setFromMatrixPosition(d.target.matrixWorld),t.direction.sub(s),t.direction.transformDirection(u),l++}else if(d.isRectAreaLight){const t=r.rectArea[c];t.position.setFromMatrixPosition(d.matrixWorld),t.position.applyMatrix4(u),o.identity(),a.copy(d.matrixWorld),a.premultiply(u),o.extractRotation(a),t.halfWidth.set(.5*d.width,0,0),t.halfHeight.set(0,.5*d.height,0),t.halfWidth.applyMatrix4(o),t.halfHeight.applyMatrix4(o),c++}else if(d.isPointLight){const t=r.point[i];t.position.setFromMatrixPosition(d.matrixWorld),t.position.applyMatrix4(u),i++}else if(d.isHemisphereLight){const t=r.hemi[h];t.direction.setFromMatrixPosition(d.matrixWorld),t.direction.transformDirection(u),h++}}},state:r}}function za(t,e){const n=new Ba(t,e),i=[],r=[];return{init:function(){i.length=0,r.length=0},state:{lightsArray:i,shadowsArray:r,lights:n},setupLights:function(t){n.setup(i,t)},setupLightsView:function(t){n.setupView(i,t)},pushLight:function(t){i.push(t)},pushShadow:function(t){r.push(t)}}}function Ga(t,e){let n=new WeakMap;return{get:function(i,r=0){const s=n.get(i);let a;return void 0===s?(a=new za(t,e),n.set(i,[a])):r>=s.length?(a=new za(t,e),s.push(a)):a=s[r],a},dispose:function(){n=new WeakMap}}}class Ha extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Va extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function ka(t,e,i){let o=new gr;const l=new me,c=new me,h=new Be,u=new Ha({depthPacking:3201}),d=new Va,p={},m=i.maxTextureSize,f={[s]:a,[a]:s,2:2},g=new ir({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:"void main() {\n\tgl_Position = vec4( position, 1.0 );\n}",fragmentShader:"uniform sampler2D shadow_pass;\nuniform vec2 resolution;\nuniform float radius;\n#include <packing>\nvoid main() {\n\tconst float samples = float( VSM_SAMPLES );\n\tfloat mean = 0.0;\n\tfloat squared_mean = 0.0;\n\tfloat uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );\n\tfloat uvStart = samples <= 1.0 ? 0.0 : - 1.0;\n\tfor ( float i = 0.0; i < samples; i ++ ) {\n\t\tfloat uvOffset = uvStart + i * uvStride;\n\t\t#ifdef HORIZONTAL_PASS\n\t\t\tvec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );\n\t\t\tmean += distribution.x;\n\t\t\tsquared_mean += distribution.y * distribution.y + distribution.x * distribution.x;\n\t\t#else\n\t\t\tfloat depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );\n\t\t\tmean += depth;\n\t\t\tsquared_mean += depth * depth;\n\t\t#endif\n\t}\n\tmean = mean / samples;\n\tsquared_mean = squared_mean / samples;\n\tfloat std_dev = sqrt( squared_mean - mean * mean );\n\tgl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );\n}"}),_=g.clone();_.defines.HORIZONTAL_PASS=1;const v=new Ii;v.setAttribute("position",new Mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ji(v,g),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=n;let M=this.type;function S(n,i){const r=e.update(x);g.defines.VSM_SAMPLES!==n.blurSamples&&(g.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),null===n.mapPass&&(n.mapPass=new Ge(l.x,l.y)),g.uniforms.shadow_pass.value=n.map.texture,g.uniforms.resolution.value=n.mapSize,g.uniforms.radius.value=n.radius,t.setRenderTarget(n.mapPass),t.clear(),t.renderBufferDirect(i,null,r,g,x,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value=n.mapSize,_.uniforms.radius.value=n.radius,t.setRenderTarget(n.map),t.clear(),t.renderBufferDirect(i,null,r,_,x,null)}function b(e,n,i,s){let a=null;const o=!0===i.isPointLight?e.customDistanceMaterial:e.customDepthMaterial;if(void 0!==o)a=o;else if(a=!0===i.isPointLight?d:u,t.localClippingEnabled&&!0===n.clipShadows&&Array.isArray(n.clippingPlanes)&&0!==n.clippingPlanes.length||n.displacementMap&&0!==n.displacementScale||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0){const t=a.uuid,e=n.uuid;let i=p[t];void 0===i&&(i={},p[t]=i);let r=i[e];void 0===r&&(r=a.clone(),i[e]=r,n.addEventListener("dispose",E)),a=r}if(a.visible=n.visible,a.wireframe=n.wireframe,a.side=s===r?null!==n.shadowSide?n.shadowSide:n.side:null!==n.shadowSide?n.shadowSide:f[n.side],a.alphaMap=n.alphaMap,a.alphaTest=n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,!0===i.isPointLight&&!0===a.isMeshDistanceMaterial){t.properties.get(a).light=i}return a}function T(n,i,s,a,l){if(!1===n.visible)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&l===r)&&(!n.frustumCulled||o.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(s.matrixWorldInverse,n.matrixWorld);const r=e.update(n),o=n.material;if(Array.isArray(o)){const e=r.groups;for(let c=0,h=e.length;c<h;c++){const h=e[c],u=o[h.materialIndex];if(u&&u.visible){const e=b(n,u,a,l);n.onBeforeShadow(t,n,i,s,r,e,h),t.renderBufferDirect(s,null,r,e,n,h),n.onAfterShadow(t,n,i,s,r,e,h)}}}else if(o.visible){const e=b(n,o,a,l);n.onBeforeShadow(t,n,i,s,r,e,null),t.renderBufferDirect(s,null,r,e,n,null),n.onAfterShadow(t,n,i,s,r,e,null)}}const c=n.children;for(let t=0,e=c.length;t<e;t++)T(c[t],i,s,a,l)}function E(t){t.target.removeEventListener("dispose",E);for(const e in p){const n=p[e],i=t.target.uuid;if(i in n){n[i].dispose(),delete n[i]}}}this.render=function(e,n,i){if(!1===y.enabled)return;if(!1===y.autoUpdate&&!1===y.needsUpdate)return;if(0===e.length)return;const s=t.getRenderTarget(),a=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.state;d.setBlending(0),d.buffers.color.setClear(1,1,1,1),d.buffers.depth.setTest(!0),d.setScissorTest(!1);const p=M!==r&&this.type===r,f=M===r&&this.type!==r;for(let s=0,a=e.length;s<a;s++){const a=e[s],u=a.shadow;if(void 0===u){console.warn("THREE.WebGLShadowMap:",a,"has no shadow.");continue}if(!1===u.autoUpdate&&!1===u.needsUpdate)continue;l.copy(u.mapSize);const g=u.getFrameExtents();if(l.multiply(g),c.copy(u.mapSize),(l.x>m||l.y>m)&&(l.x>m&&(c.x=Math.floor(m/g.x),l.x=c.x*g.x,u.mapSize.x=c.x),l.y>m&&(c.y=Math.floor(m/g.y),l.y=c.y*g.y,u.mapSize.y=c.y)),null===u.map||!0===p||!0===f){const t=this.type!==r?{minFilter:P,magFilter:P}:{};null!==u.map&&u.map.dispose(),u.map=new Ge(l.x,l.y,t),u.map.texture.name=a.name+".shadowMap",u.camera.updateProjectionMatrix()}t.setRenderTarget(u.map),t.clear();const _=u.getViewportCount();for(let t=0;t<_;t++){const e=u.getViewport(t);h.set(c.x*e.x,c.y*e.y,c.x*e.z,c.y*e.w),d.viewport(h),u.updateMatrices(a,t),o=u.getFrustum(),T(n,i,u.camera,a,this.type)}!0!==u.isPointLightShadow&&this.type===r&&S(u,i),u.needsUpdate=!1}M=this.type,y.needsUpdate=!1,t.setRenderTarget(s,a,u)}}function Wa(t,e,n){const i=n.isWebGL2;const r=new function(){let e=!1;const n=new Be;let i=null;const r=new Be(0,0,0,0);return{setMask:function(n){i===n||e||(t.colorMask(n,n,n,n),i=n)},setLocked:function(t){e=t},setClear:function(e,i,s,a,o){!0===o&&(e*=a,i*=a,s*=a),n.set(e,i,s,a),!1===r.equals(n)&&(t.clearColor(e,i,s,a),r.copy(n))},reset:function(){e=!1,i=null,r.set(-1,0,0,0)}}},s=new function(){let e=!1,n=null,i=null,r=null;return{setTest:function(e){e?j(t.DEPTH_TEST):q(t.DEPTH_TEST)},setMask:function(i){n===i||e||(t.depthMask(i),n=i)},setFunc:function(e){if(i!==e){switch(e){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:default:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL)}i=e}},setLocked:function(t){e=t},setClear:function(e){r!==e&&(t.clearDepth(e),r=e)},reset:function(){e=!1,n=null,i=null,r=null}}},h=new function(){let e=!1,n=null,i=null,r=null,s=null,a=null,o=null,l=null,c=null;return{setTest:function(n){e||(n?j(t.STENCIL_TEST):q(t.STENCIL_TEST))},setMask:function(i){n===i||e||(t.stencilMask(i),n=i)},setFunc:function(e,n,a){i===e&&r===n&&s===a||(t.stencilFunc(e,n,a),i=e,r=n,s=a)},setOp:function(e,n,i){a===e&&o===n&&l===i||(t.stencilOp(e,n,i),a=e,o=n,l=i)},setLocked:function(t){e=t},setClear:function(e){c!==e&&(t.clearStencil(e),c=e)},reset:function(){e=!1,n=null,i=null,r=null,s=null,a=null,o=null,l=null,c=null}}},u=new WeakMap,d=new WeakMap;let p={},m={},f=new WeakMap,g=[],_=null,v=!1,x=null,y=null,M=null,S=null,b=null,T=null,E=null,w=new ci(0,0,0),A=0,R=!1,C=null,L=null,P=null,I=null,U=null;const D=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,O=0;const F=t.getParameter(t.VERSION);-1!==F.indexOf("WebGL")?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=O>=1):-1!==F.indexOf("OpenGL ES")&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=O>=2);let B=null,z={};const G=t.getParameter(t.SCISSOR_BOX),H=t.getParameter(t.VIEWPORT),V=(new Be).fromArray(G),k=(new Be).fromArray(H);function W(e,n,r,s){const a=new Uint8Array(4),o=t.createTexture();t.bindTexture(e,o),t.texParameteri(e,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(e,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let o=0;o<r;o++)!i||e!==t.TEXTURE_3D&&e!==t.TEXTURE_2D_ARRAY?t.texImage2D(n+o,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,a):t.texImage3D(n,0,t.RGBA,1,1,s,0,t.RGBA,t.UNSIGNED_BYTE,a);return o}const X={};function j(e){!0!==p[e]&&(t.enable(e),p[e]=!0)}function q(e){!1!==p[e]&&(t.disable(e),p[e]=!1)}X[t.TEXTURE_2D]=W(t.TEXTURE_2D,t.TEXTURE_2D,1),X[t.TEXTURE_CUBE_MAP]=W(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(X[t.TEXTURE_2D_ARRAY]=W(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),X[t.TEXTURE_3D]=W(t.TEXTURE_3D,t.TEXTURE_3D,1,1)),r.setClear(0,0,0,1),s.setClear(1),h.setClear(0),j(t.DEPTH_TEST),s.setFunc(3),K(!1),$(1),j(t.CULL_FACE),J(0);const Y={[o]:t.FUNC_ADD,101:t.FUNC_SUBTRACT,102:t.FUNC_REVERSE_SUBTRACT};if(i)Y[103]=t.MIN,Y[104]=t.MAX;else{const t=e.get("EXT_blend_minmax");null!==t&&(Y[103]=t.MIN_EXT,Y[104]=t.MAX_EXT)}const Z={200:t.ZERO,201:t.ONE,202:t.SRC_COLOR,[l]:t.SRC_ALPHA,210:t.SRC_ALPHA_SATURATE,208:t.DST_COLOR,206:t.DST_ALPHA,203:t.ONE_MINUS_SRC_COLOR,[c]:t.ONE_MINUS_SRC_ALPHA,209:t.ONE_MINUS_DST_COLOR,207:t.ONE_MINUS_DST_ALPHA,211:t.CONSTANT_COLOR,212:t.ONE_MINUS_CONSTANT_COLOR,213:t.CONSTANT_ALPHA,214:t.ONE_MINUS_CONSTANT_ALPHA};function J(e,n,i,r,s,a,l,c,h,u){if(0!==e){if(!1===v&&(j(t.BLEND),v=!0),5===e)s=s||n,a=a||i,l=l||r,n===y&&s===b||(t.blendEquationSeparate(Y[n],Y[s]),y=n,b=s),i===M&&r===S&&a===T&&l===E||(t.blendFuncSeparate(Z[i],Z[r],Z[a],Z[l]),M=i,S=r,T=a,E=l),!1!==c.equals(w)&&h===A||(t.blendColor(c.r,c.g,c.b,h),w.copy(c),A=h),x=e,R=!1;else if(e!==x||u!==R){if(y===o&&b===o||(t.blendEquation(t.FUNC_ADD),y=o,b=o),u)switch(e){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",e)}else switch(e){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",e)}M=null,S=null,T=null,E=null,w.set(0,0,0),A=0,x=e,R=u}}else!0===v&&(q(t.BLEND),v=!1)}function K(e){C!==e&&(e?t.frontFace(t.CW):t.frontFace(t.CCW),C=e)}function $(e){0!==e?(j(t.CULL_FACE),e!==L&&(1===e?t.cullFace(t.BACK):2===e?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):q(t.CULL_FACE),L=e}function Q(e,n,i){e?(j(t.POLYGON_OFFSET_FILL),I===n&&U===i||(t.polygonOffset(n,i),I=n,U=i)):q(t.POLYGON_OFFSET_FILL)}return{buffers:{color:r,depth:s,stencil:h},enable:j,disable:q,bindFramebuffer:function(e,n){return m[e]!==n&&(t.bindFramebuffer(e,n),m[e]=n,i&&(e===t.DRAW_FRAMEBUFFER&&(m[t.FRAMEBUFFER]=n),e===t.FRAMEBUFFER&&(m[t.DRAW_FRAMEBUFFER]=n)),!0)},drawBuffers:function(i,r){let s=g,a=!1;if(i)if(s=f.get(r),void 0===s&&(s=[],f.set(r,s)),i.isWebGLMultipleRenderTargets){const e=i.texture;if(s.length!==e.length||s[0]!==t.COLOR_ATTACHMENT0){for(let n=0,i=e.length;n<i;n++)s[n]=t.COLOR_ATTACHMENT0+n;s.length=e.length,a=!0}}else s[0]!==t.COLOR_ATTACHMENT0&&(s[0]=t.COLOR_ATTACHMENT0,a=!0);else s[0]!==t.BACK&&(s[0]=t.BACK,a=!0);a&&(n.isWebGL2?t.drawBuffers(s):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(s))},useProgram:function(e){return _!==e&&(t.useProgram(e),_=e,!0)},setBlending:J,setMaterial:function(e,n){2===e.side?q(t.CULL_FACE):j(t.CULL_FACE);let i=e.side===a;n&&(i=!i),K(i),1===e.blending&&!1===e.transparent?J(0):J(e.blending,e.blendEquation,e.blendSrc,e.blendDst,e.blendEquationAlpha,e.blendSrcAlpha,e.blendDstAlpha,e.blendColor,e.blendAlpha,e.premultipliedAlpha),s.setFunc(e.depthFunc),s.setTest(e.depthTest),s.setMask(e.depthWrite),r.setMask(e.colorWrite);const o=e.stencilWrite;h.setTest(o),o&&(h.setMask(e.stencilWriteMask),h.setFunc(e.stencilFunc,e.stencilRef,e.stencilFuncMask),h.setOp(e.stencilFail,e.stencilZFail,e.stencilZPass)),Q(e.polygonOffset,e.polygonOffsetFactor,e.polygonOffsetUnits),!0===e.alphaToCoverage?j(t.SAMPLE_ALPHA_TO_COVERAGE):q(t.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:K,setCullFace:$,setLineWidth:function(e){e!==P&&(N&&t.lineWidth(e),P=e)},setPolygonOffset:Q,setScissorTest:function(e){e?j(t.SCISSOR_TEST):q(t.SCISSOR_TEST)},activeTexture:function(e){void 0===e&&(e=t.TEXTURE0+D-1),B!==e&&(t.activeTexture(e),B=e)},bindTexture:function(e,n,i){void 0===i&&(i=null===B?t.TEXTURE0+D-1:B);let r=z[i];void 0===r&&(r={type:void 0,texture:void 0},z[i]=r),r.type===e&&r.texture===n||(B!==i&&(t.activeTexture(i),B=i),t.bindTexture(e,n||X[e]),r.type=e,r.texture=n)},unbindTexture:function(){const e=z[B];void 0!==e&&void 0!==e.type&&(t.bindTexture(e.type,null),e.type=void 0,e.texture=void 0)},compressedTexImage2D:function(){try{t.compressedTexImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},compressedTexImage3D:function(){try{t.compressedTexImage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texImage2D:function(){try{t.texImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texImage3D:function(){try{t.texImage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},updateUBOMapping:function(e,n){let i=d.get(n);void 0===i&&(i=new WeakMap,d.set(n,i));let r=i.get(e);void 0===r&&(r=t.getUniformBlockIndex(n,e.name),i.set(e,r))},uniformBlockBinding:function(e,n){const i=d.get(n).get(e);u.get(n)!==i&&(t.uniformBlockBinding(n,i,e.__bindingPointIndex),u.set(n,i))},texStorage2D:function(){try{t.texStorage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texStorage3D:function(){try{t.texStorage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texSubImage2D:function(){try{t.texSubImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},texSubImage3D:function(){try{t.texSubImage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},compressedTexSubImage2D:function(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},compressedTexSubImage3D:function(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(t){console.error("THREE.WebGLState:",t)}},scissor:function(e){!1===V.equals(e)&&(t.scissor(e.x,e.y,e.z,e.w),V.copy(e))},viewport:function(e){!1===k.equals(e)&&(t.viewport(e.x,e.y,e.z,e.w),k.copy(e))},reset:function(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),!0===i&&(t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),p={},B=null,z={},m={},f=new WeakMap,g=[],_=null,v=!1,x=null,y=null,M=null,S=null,b=null,T=null,E=null,w=new ci(0,0,0),A=0,R=!1,C=null,L=null,P=null,I=null,U=null,V.set(0,0,t.canvas.width,t.canvas.height),k.set(0,0,t.canvas.width,t.canvas.height),r.reset(),s.reset(),h.reset()}}}function Xa(t,e,n,i,r,s,a){const o=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c="undefined"!=typeof navigator&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p="undefined"!=typeof OffscreenCanvas&&null!==new OffscreenCanvas(1,1).getContext("2d")}catch(t){}function m(t,e){return p?new OffscreenCanvas(t,e):ye("canvas")}function f(t,e,n,i){let r=1;if((t.width>i||t.height>i)&&(r=i/Math.max(t.width,t.height)),r<1||!0===e){if("undefined"!=typeof HTMLImageElement&&t instanceof HTMLImageElement||"undefined"!=typeof HTMLCanvasElement&&t instanceof HTMLCanvasElement||"undefined"!=typeof ImageBitmap&&t instanceof ImageBitmap){const i=e?he:Math.floor,s=i(r*t.width),a=i(r*t.height);void 0===u&&(u=m(s,a));const o=n?m(s,a):u;o.width=s,o.height=a;return o.getContext("2d").drawImage(t,0,0,s,a),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+t.width+"x"+t.height+") to ("+s+"x"+a+")."),o}return"data"in t&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+t.width+"x"+t.height+")."),t}return t}function g(t){return ce(t.width)&&ce(t.height)}function _(t,e){return t.generateMipmaps&&e&&t.minFilter!==P&&t.minFilter!==D}function v(e){t.generateMipmap(e)}function x(n,i,r,s,a=!1){if(!1===o)return i;if(null!==n){if(void 0!==t[n])return t[n];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+n+"'")}let l=i;if(i===t.RED&&(r===t.FLOAT&&(l=t.R32F),r===t.HALF_FLOAT&&(l=t.R16F),r===t.UNSIGNED_BYTE&&(l=t.R8)),i===t.RED_INTEGER&&(r===t.UNSIGNED_BYTE&&(l=t.R8UI),r===t.UNSIGNED_SHORT&&(l=t.R16UI),r===t.UNSIGNED_INT&&(l=t.R32UI),r===t.BYTE&&(l=t.R8I),r===t.SHORT&&(l=t.R16I),r===t.INT&&(l=t.R32I)),i===t.RG&&(r===t.FLOAT&&(l=t.RG32F),r===t.HALF_FLOAT&&(l=t.RG16F),r===t.UNSIGNED_BYTE&&(l=t.RG8)),i===t.RGBA){const e=a?Wt:Re.getTransfer(s);r===t.FLOAT&&(l=t.RGBA32F),r===t.HALF_FLOAT&&(l=t.RGBA16F),r===t.UNSIGNED_BYTE&&(l=e===Xt?t.SRGB8_ALPHA8:t.RGBA8),r===t.UNSIGNED_SHORT_4_4_4_4&&(l=t.RGBA4),r===t.UNSIGNED_SHORT_5_5_5_1&&(l=t.RGB5_A1)}return l!==t.R16F&&l!==t.R32F&&l!==t.RG16F&&l!==t.RG32F&&l!==t.RGBA16F&&l!==t.RGBA32F||e.get("EXT_color_buffer_float"),l}function y(t,e,n){return!0===_(t,n)||t.isFramebufferTexture&&t.minFilter!==P&&t.minFilter!==D?Math.log2(Math.max(e.width,e.height))+1:void 0!==t.mipmaps&&t.mipmaps.length>0?t.mipmaps.length:t.isCompressedTexture&&Array.isArray(t.image)?e.mipmaps.length:1}function M(e){return e===P||e===I||e===U?t.NEAREST:t.LINEAR}function S(t){const e=t.target;e.removeEventListener("dispose",S),function(t){const e=i.get(t);if(void 0===e.__webglInit)return;const n=t.source,r=d.get(n);if(r){const i=r[e.__cacheKey];i.usedTimes--,0===i.usedTimes&&T(t),0===Object.keys(r).length&&d.delete(n)}i.remove(t)}(e),e.isVideoTexture&&h.delete(e)}function b(e){const n=e.target;n.removeEventListener("dispose",b),function(e){const n=e.texture,r=i.get(e),s=i.get(n);void 0!==s.__webglTexture&&(t.deleteTexture(s.__webglTexture),a.memory.textures--);e.depthTexture&&e.depthTexture.dispose();if(e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(r.__webglFramebuffer[e]))for(let n=0;n<r.__webglFramebuffer[e].length;n++)t.deleteFramebuffer(r.__webglFramebuffer[e][n]);else t.deleteFramebuffer(r.__webglFramebuffer[e]);r.__webglDepthbuffer&&t.deleteRenderbuffer(r.__webglDepthbuffer[e])}else{if(Array.isArray(r.__webglFramebuffer))for(let e=0;e<r.__webglFramebuffer.length;e++)t.deleteFramebuffer(r.__webglFramebuffer[e]);else t.deleteFramebuffer(r.__webglFramebuffer);if(r.__webglDepthbuffer&&t.deleteRenderbuffer(r.__webglDepthbuffer),r.__webglMultisampledFramebuffer&&t.deleteFramebuffer(r.__webglMultisampledFramebuffer),r.__webglColorRenderbuffer)for(let e=0;e<r.__webglColorRenderbuffer.length;e++)r.__webglColorRenderbuffer[e]&&t.deleteRenderbuffer(r.__webglColorRenderbuffer[e]);r.__webglDepthRenderbuffer&&t.deleteRenderbuffer(r.__webglDepthRenderbuffer)}if(e.isWebGLMultipleRenderTargets)for(let e=0,r=n.length;e<r;e++){const r=i.get(n[e]);r.__webglTexture&&(t.deleteTexture(r.__webglTexture),a.memory.textures--),i.remove(n[e])}i.remove(n),i.remove(e)}(n)}function T(e){const n=i.get(e);t.deleteTexture(n.__webglTexture);const r=e.source;delete d.get(r)[n.__cacheKey],a.memory.textures--}let E=0;function w(e,r){const s=i.get(e);if(e.isVideoTexture&&function(t){const e=a.render.frame;h.get(t)!==e&&(h.set(t,e),t.update())}(e),!1===e.isRenderTargetTexture&&e.version>0&&s.__version!==e.version){const t=e.image;if(null===t)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(!1!==t.complete)return void J(s,e,r);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}n.bindTexture(t.TEXTURE_2D,s.__webglTexture,t.TEXTURE0+r)}const A={[R]:t.REPEAT,[C]:t.CLAMP_TO_EDGE,[L]:t.MIRRORED_REPEAT},z={[P]:t.NEAREST,[I]:t.NEAREST_MIPMAP_NEAREST,[U]:t.NEAREST_MIPMAP_LINEAR,[D]:t.LINEAR,[N]:t.LINEAR_MIPMAP_NEAREST,[O]:t.LINEAR_MIPMAP_LINEAR},k={512:t.NEVER,519:t.ALWAYS,513:t.LESS,515:t.LEQUAL,514:t.EQUAL,518:t.GEQUAL,516:t.GREATER,517:t.NOTEQUAL};function W(n,s,a){if(a?(t.texParameteri(n,t.TEXTURE_WRAP_S,A[s.wrapS]),t.texParameteri(n,t.TEXTURE_WRAP_T,A[s.wrapT]),n!==t.TEXTURE_3D&&n!==t.TEXTURE_2D_ARRAY||t.texParameteri(n,t.TEXTURE_WRAP_R,A[s.wrapR]),t.texParameteri(n,t.TEXTURE_MAG_FILTER,z[s.magFilter]),t.texParameteri(n,t.TEXTURE_MIN_FILTER,z[s.minFilter])):(t.texParameteri(n,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(n,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),n!==t.TEXTURE_3D&&n!==t.TEXTURE_2D_ARRAY||t.texParameteri(n,t.TEXTURE_WRAP_R,t.CLAMP_TO_EDGE),s.wrapS===C&&s.wrapT===C||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(n,t.TEXTURE_MAG_FILTER,M(s.magFilter)),t.texParameteri(n,t.TEXTURE_MIN_FILTER,M(s.minFilter)),s.minFilter!==P&&s.minFilter!==D&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),s.compareFunction&&(t.texParameteri(n,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(n,t.TEXTURE_COMPARE_FUNC,k[s.compareFunction])),!0===e.has("EXT_texture_filter_anisotropic")){const a=e.get("EXT_texture_filter_anisotropic");if(s.magFilter===P)return;if(s.minFilter!==U&&s.minFilter!==O)return;if(s.type===H&&!1===e.has("OES_texture_float_linear"))return;if(!1===o&&s.type===V&&!1===e.has("OES_texture_half_float_linear"))return;(s.anisotropy>1||i.get(s).__currentAnisotropy)&&(t.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s.anisotropy,r.getMaxAnisotropy())),i.get(s).__currentAnisotropy=s.anisotropy)}}function Z(e,n){let i=!1;void 0===e.__webglInit&&(e.__webglInit=!0,n.addEventListener("dispose",S));const r=n.source;let s=d.get(r);void 0===s&&(s={},d.set(r,s));const o=function(t){const e=[];return e.push(t.wrapS),e.push(t.wrapT),e.push(t.wrapR||0),e.push(t.magFilter),e.push(t.minFilter),e.push(t.anisotropy),e.push(t.internalFormat),e.push(t.format),e.push(t.type),e.push(t.generateMipmaps),e.push(t.premultiplyAlpha),e.push(t.flipY),e.push(t.unpackAlignment),e.push(t.colorSpace),e.join()}(n);if(o!==e.__cacheKey){void 0===s[o]&&(s[o]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,i=!0),s[o].usedTimes++;const r=s[e.__cacheKey];void 0!==r&&(s[e.__cacheKey].usedTimes--,0===r.usedTimes&&T(n)),e.__cacheKey=o,e.__webglTexture=s[o].texture}return i}function J(e,a,l){let c=t.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(c=t.TEXTURE_2D_ARRAY),a.isData3DTexture&&(c=t.TEXTURE_3D);const h=Z(e,a),u=a.source;n.bindTexture(c,e.__webglTexture,t.TEXTURE0+l);const d=i.get(u);if(u.version!==d.__version||!0===h){n.activeTexture(t.TEXTURE0+l);const e=Re.getPrimaries(Re.workingColorSpace),i=a.colorSpace===zt?null:Re.getPrimaries(a.colorSpace),p=a.colorSpace===zt||e===i?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,a.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,a.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,p);const m=function(t){return!o&&(t.wrapS!==C||t.wrapT!==C||t.minFilter!==P&&t.minFilter!==D)}(a)&&!1===g(a.image);let M=f(a.image,m,!1,r.maxTextureSize);M=nt(a,M);const S=g(M)||o,b=s.convert(a.format,a.colorSpace);let T,E=s.convert(a.type),w=x(a.internalFormat,b,E,a.colorSpace,a.isVideoTexture);W(c,a,S);const A=a.mipmaps,R=o&&!0!==a.isVideoTexture&&w!==at,L=void 0===d.__version||!0===h,I=y(a,M,S);if(a.isDepthTexture)w=t.DEPTH_COMPONENT,o?w=a.type===H?t.DEPTH_COMPONENT32F:a.type===G?t.DEPTH_COMPONENT24:a.type===X?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT16:a.type===H&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),a.format===q&&w===t.DEPTH_COMPONENT&&a.type!==B&&a.type!==G&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),a.type=G,E=s.convert(a.type)),a.format===Y&&w===t.DEPTH_COMPONENT&&(w=t.DEPTH_STENCIL,a.type!==X&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),a.type=X,E=s.convert(a.type))),L&&(R?n.texStorage2D(t.TEXTURE_2D,1,w,M.width,M.height):n.texImage2D(t.TEXTURE_2D,0,w,M.width,M.height,0,b,E,null));else if(a.isDataTexture)if(A.length>0&&S){R&&L&&n.texStorage2D(t.TEXTURE_2D,I,w,A[0].width,A[0].height);for(let e=0,i=A.length;e<i;e++)T=A[e],R?n.texSubImage2D(t.TEXTURE_2D,e,0,0,T.width,T.height,b,E,T.data):n.texImage2D(t.TEXTURE_2D,e,w,T.width,T.height,0,b,E,T.data);a.generateMipmaps=!1}else R?(L&&n.texStorage2D(t.TEXTURE_2D,I,w,M.width,M.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,M.width,M.height,b,E,M.data)):n.texImage2D(t.TEXTURE_2D,0,w,M.width,M.height,0,b,E,M.data);else if(a.isCompressedTexture)if(a.isCompressedArrayTexture){R&&L&&n.texStorage3D(t.TEXTURE_2D_ARRAY,I,w,A[0].width,A[0].height,M.depth);for(let e=0,i=A.length;e<i;e++)T=A[e],a.format!==j?null!==b?R?n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,e,0,0,0,T.width,T.height,M.depth,b,T.data,0,0):n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,e,w,T.width,T.height,M.depth,0,T.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?n.texSubImage3D(t.TEXTURE_2D_ARRAY,e,0,0,0,T.width,T.height,M.depth,b,E,T.data):n.texImage3D(t.TEXTURE_2D_ARRAY,e,w,T.width,T.height,M.depth,0,b,E,T.data)}else{R&&L&&n.texStorage2D(t.TEXTURE_2D,I,w,A[0].width,A[0].height);for(let e=0,i=A.length;e<i;e++)T=A[e],a.format!==j?null!==b?R?n.compressedTexSubImage2D(t.TEXTURE_2D,e,0,0,T.width,T.height,b,T.data):n.compressedTexImage2D(t.TEXTURE_2D,e,w,T.width,T.height,0,T.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?n.texSubImage2D(t.TEXTURE_2D,e,0,0,T.width,T.height,b,E,T.data):n.texImage2D(t.TEXTURE_2D,e,w,T.width,T.height,0,b,E,T.data)}else if(a.isDataArrayTexture)R?(L&&n.texStorage3D(t.TEXTURE_2D_ARRAY,I,w,M.width,M.height,M.depth),n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,M.width,M.height,M.depth,b,E,M.data)):n.texImage3D(t.TEXTURE_2D_ARRAY,0,w,M.width,M.height,M.depth,0,b,E,M.data);else if(a.isData3DTexture)R?(L&&n.texStorage3D(t.TEXTURE_3D,I,w,M.width,M.height,M.depth),n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,M.width,M.height,M.depth,b,E,M.data)):n.texImage3D(t.TEXTURE_3D,0,w,M.width,M.height,M.depth,0,b,E,M.data);else if(a.isFramebufferTexture){if(L)if(R)n.texStorage2D(t.TEXTURE_2D,I,w,M.width,M.height);else{let e=M.width,i=M.height;for(let r=0;r<I;r++)n.texImage2D(t.TEXTURE_2D,r,w,e,i,0,b,E,null),e>>=1,i>>=1}}else if(A.length>0&&S){R&&L&&n.texStorage2D(t.TEXTURE_2D,I,w,A[0].width,A[0].height);for(let e=0,i=A.length;e<i;e++)T=A[e],R?n.texSubImage2D(t.TEXTURE_2D,e,0,0,b,E,T):n.texImage2D(t.TEXTURE_2D,e,w,b,E,T);a.generateMipmaps=!1}else R?(L&&n.texStorage2D(t.TEXTURE_2D,I,w,M.width,M.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,b,E,M)):n.texImage2D(t.TEXTURE_2D,0,w,b,E,M);_(a,S)&&v(c),d.__version=u.version,a.onUpdate&&a.onUpdate(a)}e.__version=a.version}function K(e,r,a,o,c,h){const u=s.convert(a.format,a.colorSpace),d=s.convert(a.type),p=x(a.internalFormat,u,d,a.colorSpace);if(!i.get(r).__hasExternalTextures){const e=Math.max(1,r.width>>h),i=Math.max(1,r.height>>h);c===t.TEXTURE_3D||c===t.TEXTURE_2D_ARRAY?n.texImage3D(c,h,p,e,i,r.depth,0,u,d,null):n.texImage2D(c,h,p,e,i,0,u,d,null)}n.bindFramebuffer(t.FRAMEBUFFER,e),et(r)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,o,c,i.get(a).__webglTexture,0,tt(r)):(c===t.TEXTURE_2D||c>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,o,c,i.get(a).__webglTexture,h),n.bindFramebuffer(t.FRAMEBUFFER,null)}function $(e,n,i){if(t.bindRenderbuffer(t.RENDERBUFFER,e),n.depthBuffer&&!n.stencilBuffer){let r=!0===o?t.DEPTH_COMPONENT24:t.DEPTH_COMPONENT16;if(i||et(n)){const e=n.depthTexture;e&&e.isDepthTexture&&(e.type===H?r=t.DEPTH_COMPONENT32F:e.type===G&&(r=t.DEPTH_COMPONENT24));const i=tt(n);et(n)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,i,r,n.width,n.height):t.renderbufferStorageMultisample(t.RENDERBUFFER,i,r,n.width,n.height)}else t.renderbufferStorage(t.RENDERBUFFER,r,n.width,n.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,e)}else if(n.depthBuffer&&n.stencilBuffer){const r=tt(n);i&&!1===et(n)?t.renderbufferStorageMultisample(t.RENDERBUFFER,r,t.DEPTH24_STENCIL8,n.width,n.height):et(n)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,r,t.DEPTH24_STENCIL8,n.width,n.height):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_STENCIL,n.width,n.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.RENDERBUFFER,e)}else{const e=!0===n.isWebGLMultipleRenderTargets?n.texture:[n.texture];for(let r=0;r<e.length;r++){const a=e[r],o=s.convert(a.format,a.colorSpace),c=s.convert(a.type),h=x(a.internalFormat,o,c,a.colorSpace),u=tt(n);i&&!1===et(n)?t.renderbufferStorageMultisample(t.RENDERBUFFER,u,h,n.width,n.height):et(n)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,u,h,n.width,n.height):t.renderbufferStorage(t.RENDERBUFFER,h,n.width,n.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Q(e){const r=i.get(e),s=!0===e.isWebGLCubeRenderTarget;if(e.depthTexture&&!r.__autoAllocateDepthBuffer){if(s)throw new Error("target.depthTexture not supported in Cube render targets");!function(e,r){if(r&&r.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,e),!r.depthTexture||!r.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(r.depthTexture).__webglTexture&&r.depthTexture.image.width===r.width&&r.depthTexture.image.height===r.height||(r.depthTexture.image.width=r.width,r.depthTexture.image.height=r.height,r.depthTexture.needsUpdate=!0),w(r.depthTexture,0);const s=i.get(r.depthTexture).__webglTexture,a=tt(r);if(r.depthTexture.format===q)et(r)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,s,0,a):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,s,0);else{if(r.depthTexture.format!==Y)throw new Error("Unknown depthTexture format");et(r)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,s,0,a):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,s,0)}}(r.__webglFramebuffer,e)}else if(s){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)n.bindFramebuffer(t.FRAMEBUFFER,r.__webglFramebuffer[i]),r.__webglDepthbuffer[i]=t.createRenderbuffer(),$(r.__webglDepthbuffer[i],e,!1)}else n.bindFramebuffer(t.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer=t.createRenderbuffer(),$(r.__webglDepthbuffer,e,!1);n.bindFramebuffer(t.FRAMEBUFFER,null)}function tt(t){return Math.min(r.maxSamples,t.samples)}function et(t){const n=i.get(t);return o&&t.samples>0&&!0===e.has("WEBGL_multisampled_render_to_texture")&&!1!==n.__useRenderToTexture}function nt(t,n){const i=t.colorSpace,r=t.format,s=t.type;return!0===t.isCompressedTexture||!0===t.isVideoTexture||t.format===Kt||i!==Ht&&i!==zt&&(Re.getTransfer(i)===Xt?!1===o?!0===e.has("EXT_sRGB")&&r===j?(t.format=Kt,t.minFilter=D,t.generateMipmaps=!1):n=Ie.sRGBToLinear(n):r===j&&s===F||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",i)),n}this.allocateTextureUnit=function(){const t=E;return t>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+t+" texture units while this GPU supports only "+r.maxTextures),E+=1,t},this.resetTextureUnits=function(){E=0},this.setTexture2D=w,this.setTexture2DArray=function(e,r){const s=i.get(e);e.version>0&&s.__version!==e.version?J(s,e,r):n.bindTexture(t.TEXTURE_2D_ARRAY,s.__webglTexture,t.TEXTURE0+r)},this.setTexture3D=function(e,r){const s=i.get(e);e.version>0&&s.__version!==e.version?J(s,e,r):n.bindTexture(t.TEXTURE_3D,s.__webglTexture,t.TEXTURE0+r)},this.setTextureCube=function(e,a){const l=i.get(e);e.version>0&&l.__version!==e.version?function(e,a,l){if(6!==a.image.length)return;const c=Z(e,a),h=a.source;n.bindTexture(t.TEXTURE_CUBE_MAP,e.__webglTexture,t.TEXTURE0+l);const u=i.get(h);if(h.version!==u.__version||!0===c){n.activeTexture(t.TEXTURE0+l);const e=Re.getPrimaries(Re.workingColorSpace),i=a.colorSpace===zt?null:Re.getPrimaries(a.colorSpace),d=a.colorSpace===zt||e===i?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,a.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,a.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);const p=a.isCompressedTexture||a.image[0].isCompressedTexture,m=a.image[0]&&a.image[0].isDataTexture,M=[];for(let t=0;t<6;t++)M[t]=p||m?m?a.image[t].image:a.image[t]:f(a.image[t],!1,!0,r.maxCubemapSize),M[t]=nt(a,M[t]);const S=M[0],b=g(S)||o,T=s.convert(a.format,a.colorSpace),E=s.convert(a.type),w=x(a.internalFormat,T,E,a.colorSpace),A=o&&!0!==a.isVideoTexture,R=void 0===u.__version||!0===c;let C,L=y(a,S,b);if(W(t.TEXTURE_CUBE_MAP,a,b),p){A&&R&&n.texStorage2D(t.TEXTURE_CUBE_MAP,L,w,S.width,S.height);for(let e=0;e<6;e++){C=M[e].mipmaps;for(let i=0;i<C.length;i++){const r=C[i];a.format!==j?null!==T?A?n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i,0,0,r.width,r.height,T,r.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i,w,r.width,r.height,0,r.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):A?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i,0,0,r.width,r.height,T,E,r.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i,w,r.width,r.height,0,T,E,r.data)}}}else{C=a.mipmaps,A&&R&&(C.length>0&&L++,n.texStorage2D(t.TEXTURE_CUBE_MAP,L,w,M[0].width,M[0].height));for(let e=0;e<6;e++)if(m){A?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,M[e].width,M[e].height,T,E,M[e].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,w,M[e].width,M[e].height,0,T,E,M[e].data);for(let i=0;i<C.length;i++){const r=C[i].image[e].image;A?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i+1,0,0,r.width,r.height,T,E,r.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i+1,w,r.width,r.height,0,T,E,r.data)}}else{A?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,T,E,M[e]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,w,T,E,M[e]);for(let i=0;i<C.length;i++){const r=C[i];A?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i+1,0,0,T,E,r.image[e]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,i+1,w,T,E,r.image[e])}}}_(a,b)&&v(t.TEXTURE_CUBE_MAP),u.__version=h.version,a.onUpdate&&a.onUpdate(a)}e.__version=a.version}(l,e,a):n.bindTexture(t.TEXTURE_CUBE_MAP,l.__webglTexture,t.TEXTURE0+a)},this.rebindTextures=function(e,n,r){const s=i.get(e);void 0!==n&&K(s.__webglFramebuffer,e,e.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),void 0!==r&&Q(e)},this.setupRenderTarget=function(e){const l=e.texture,c=i.get(e),h=i.get(l);e.addEventListener("dispose",b),!0!==e.isWebGLMultipleRenderTargets&&(void 0===h.__webglTexture&&(h.__webglTexture=t.createTexture()),h.__version=l.version,a.memory.textures++);const u=!0===e.isWebGLCubeRenderTarget,d=!0===e.isWebGLMultipleRenderTargets,p=g(e)||o;if(u){c.__webglFramebuffer=[];for(let e=0;e<6;e++)if(o&&l.mipmaps&&l.mipmaps.length>0){c.__webglFramebuffer[e]=[];for(let n=0;n<l.mipmaps.length;n++)c.__webglFramebuffer[e][n]=t.createFramebuffer()}else c.__webglFramebuffer[e]=t.createFramebuffer()}else{if(o&&l.mipmaps&&l.mipmaps.length>0){c.__webglFramebuffer=[];for(let e=0;e<l.mipmaps.length;e++)c.__webglFramebuffer[e]=t.createFramebuffer()}else c.__webglFramebuffer=t.createFramebuffer();if(d)if(r.drawBuffers){const n=e.texture;for(let e=0,r=n.length;e<r;e++){const r=i.get(n[e]);void 0===r.__webglTexture&&(r.__webglTexture=t.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&e.samples>0&&!1===et(e)){const i=d?l:[l];c.__webglMultisampledFramebuffer=t.createFramebuffer(),c.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,c.__webglMultisampledFramebuffer);for(let n=0;n<i.length;n++){const r=i[n];c.__webglColorRenderbuffer[n]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,c.__webglColorRenderbuffer[n]);const a=s.convert(r.format,r.colorSpace),o=s.convert(r.type),l=x(r.internalFormat,a,o,r.colorSpace,!0===e.isXRRenderTarget),h=tt(e);t.renderbufferStorageMultisample(t.RENDERBUFFER,h,l,e.width,e.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+n,t.RENDERBUFFER,c.__webglColorRenderbuffer[n])}t.bindRenderbuffer(t.RENDERBUFFER,null),e.depthBuffer&&(c.__webglDepthRenderbuffer=t.createRenderbuffer(),$(c.__webglDepthRenderbuffer,e,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(u){n.bindTexture(t.TEXTURE_CUBE_MAP,h.__webglTexture),W(t.TEXTURE_CUBE_MAP,l,p);for(let n=0;n<6;n++)if(o&&l.mipmaps&&l.mipmaps.length>0)for(let i=0;i<l.mipmaps.length;i++)K(c.__webglFramebuffer[n][i],e,l,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+n,i);else K(c.__webglFramebuffer[n],e,l,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);_(l,p)&&v(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){const r=e.texture;for(let s=0,a=r.length;s<a;s++){const a=r[s],o=i.get(a);n.bindTexture(t.TEXTURE_2D,o.__webglTexture),W(t.TEXTURE_2D,a,p),K(c.__webglFramebuffer,e,a,t.COLOR_ATTACHMENT0+s,t.TEXTURE_2D,0),_(a,p)&&v(t.TEXTURE_2D)}n.unbindTexture()}else{let i=t.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o?i=e.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(i,h.__webglTexture),W(i,l,p),o&&l.mipmaps&&l.mipmaps.length>0)for(let n=0;n<l.mipmaps.length;n++)K(c.__webglFramebuffer[n],e,l,t.COLOR_ATTACHMENT0,i,n);else K(c.__webglFramebuffer,e,l,t.COLOR_ATTACHMENT0,i,0);_(l,p)&&v(i),n.unbindTexture()}e.depthBuffer&&Q(e)},this.updateRenderTargetMipmap=function(e){const r=g(e)||o,s=!0===e.isWebGLMultipleRenderTargets?e.texture:[e.texture];for(let a=0,o=s.length;a<o;a++){const o=s[a];if(_(o,r)){const r=e.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,s=i.get(o).__webglTexture;n.bindTexture(r,s),v(r),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(o&&e.samples>0&&!1===et(e)){const r=e.isWebGLMultipleRenderTargets?e.texture:[e.texture],s=e.width,a=e.height;let o=t.COLOR_BUFFER_BIT;const l=[],h=e.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,u=i.get(e),d=!0===e.isWebGLMultipleRenderTargets;if(d)for(let e=0;e<r.length;e++)n.bindFramebuffer(t.FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,u.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<r.length;n++){l.push(t.COLOR_ATTACHMENT0+n),e.depthBuffer&&l.push(h);const p=void 0!==u.__ignoreDepthValues&&u.__ignoreDepthValues;if(!1===p&&(e.depthBuffer&&(o|=t.DEPTH_BUFFER_BIT),e.stencilBuffer&&(o|=t.STENCIL_BUFFER_BIT)),d&&t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,u.__webglColorRenderbuffer[n]),!0===p&&(t.invalidateFramebuffer(t.READ_FRAMEBUFFER,[h]),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[h])),d){const e=i.get(r[n]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0)}t.blitFramebuffer(0,0,s,a,0,0,s,a,o,t.NEAREST),c&&t.invalidateFramebuffer(t.READ_FRAMEBUFFER,l)}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),d)for(let e=0;e<r.length;e++){n.bindFramebuffer(t.FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.RENDERBUFFER,u.__webglColorRenderbuffer[e]);const s=i.get(r[e]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,u.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.TEXTURE_2D,s,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=K,this.useMultisampledRTT=et}function ja(t,e,n){const i=n.isWebGL2;return{convert:function(n,r=""){let s;const a=Re.getTransfer(r);if(n===F)return t.UNSIGNED_BYTE;if(n===k)return t.UNSIGNED_SHORT_4_4_4_4;if(n===W)return t.UNSIGNED_SHORT_5_5_5_1;if(1010===n)return t.BYTE;if(1011===n)return t.SHORT;if(n===B)return t.UNSIGNED_SHORT;if(n===z)return t.INT;if(n===G)return t.UNSIGNED_INT;if(n===H)return t.FLOAT;if(n===V)return i?t.HALF_FLOAT:(s=e.get("OES_texture_half_float"),null!==s?s.HALF_FLOAT_OES:null);if(1021===n)return t.ALPHA;if(n===j)return t.RGBA;if(1024===n)return t.LUMINANCE;if(1025===n)return t.LUMINANCE_ALPHA;if(n===q)return t.DEPTH_COMPONENT;if(n===Y)return t.DEPTH_STENCIL;if(n===Kt)return s=e.get("EXT_sRGB"),null!==s?s.SRGB_ALPHA_EXT:null;if(1028===n)return t.RED;if(n===Z)return t.RED_INTEGER;if(1030===n)return t.RG;if(n===J)return t.RG_INTEGER;if(n===K)return t.RGBA_INTEGER;if(n===$||n===Q||n===tt||n===et)if(a===Xt){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),null===s)return null;if(n===$)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Q)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tt)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===et)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),null===s)return null;if(n===$)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Q)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tt)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===et)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===nt||n===it||n===rt||n===st){if(s=e.get("WEBGL_compressed_texture_pvrtc"),null===s)return null;if(n===nt)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===it)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rt)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===st)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===at)return s=e.get("WEBGL_compressed_texture_etc1"),null!==s?s.COMPRESSED_RGB_ETC1_WEBGL:null;if(n===ot||n===lt){if(s=e.get("WEBGL_compressed_texture_etc"),null===s)return null;if(n===ot)return a===Xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===lt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}if(n===ct||n===ht||n===ut||n===dt||n===pt||n===mt||n===ft||n===gt||n===_t||n===vt||n===xt||n===yt||n===Mt||n===St){if(s=e.get("WEBGL_compressed_texture_astc"),null===s)return null;if(n===ct)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ht)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ut)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ft)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_t)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mt)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===St)return a===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===bt||n===Tt||n===Et){if(s=e.get("EXT_texture_compression_bptc"),null===s)return null;if(n===bt)return a===Xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tt)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Et)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(36283===n||n===wt||n===At||n===Rt){if(s=e.get("EXT_texture_compression_rgtc"),null===s)return null;if(n===bt)return s.COMPRESSED_RED_RGTC1_EXT;if(n===wt)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===At)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rt)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===X?i?t.UNSIGNED_INT_24_8:(s=e.get("WEBGL_depth_texture"),null!==s?s.UNSIGNED_INT_24_8_WEBGL:null):void 0!==t[n]?t[n]:null}}}class qa extends sr{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ya extends jn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Za={type:"move"};class Ja{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return null===this._hand&&(this._hand=new Ya,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return null===this._targetRay&&(this._targetRay=new Ya,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new We,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new We),this._targetRay}getGripSpace(){return null===this._grip&&(this._grip=new Ya,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new We,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new We),this._grip}dispatchEvent(t){return null!==this._targetRay&&this._targetRay.dispatchEvent(t),null!==this._grip&&this._grip.dispatchEvent(t),null!==this._hand&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),null!==this._targetRay&&(this._targetRay.visible=!1),null!==this._grip&&(this._grip.visible=!1),null!==this._hand&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,s=null;const a=this._targetRay,o=this._grip,l=this._hand;if(t&&"visible-blurred"!==e.session.visibilityState){if(l&&t.hand){s=!0;for(const i of t.hand.values()){const t=e.getJointPose(i,n),r=this._getHandJoint(l,i);null!==t&&(r.matrix.fromArray(t.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,r.jointRadius=t.radius),r.visible=null!==t}const i=l.joints["index-finger-tip"],r=l.joints["thumb-tip"],a=i.position.distanceTo(r.position),o=.02,c=.005;l.inputState.pinching&&a>o+c?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&a<=o-c&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else null!==o&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),null!==r&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1));null!==a&&(i=e.getPose(t.targetRaySpace,n),null===i&&null!==r&&(i=r),null!==i&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Za)))}return null!==a&&(a.visible=null!==i),null!==o&&(o.visible=null!==r),null!==l&&(l.visible=null!==s),this}_getHandJoint(t,e){if(void 0===t.joints[e.jointName]){const n=new Ya;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ka extends te{constructor(t,e){super();const n=this;let i=null,r=1,s=null,a="local-floor",o=1,l=null,c=null,h=null,u=null,d=null,p=null;const m=e.getContextAttributes();let f=null,g=null;const _=[],v=[],x=new me;let y=null;const M=new sr;M.layers.enable(1),M.viewport=new Be;const S=new sr;S.layers.enable(2),S.viewport=new Be;const b=[M,S],T=new qa;T.layers.enable(1),T.layers.enable(2);let E=null,w=null;function A(t){const e=v.indexOf(t.inputSource);if(-1===e)return;const n=_[e];void 0!==n&&(n.update(t.inputSource,t.frame,l||s),n.dispatchEvent({type:t.type,data:t.inputSource}))}function R(){i.removeEventListener("select",A),i.removeEventListener("selectstart",A),i.removeEventListener("selectend",A),i.removeEventListener("squeeze",A),i.removeEventListener("squeezestart",A),i.removeEventListener("squeezeend",A),i.removeEventListener("end",R),i.removeEventListener("inputsourceschange",C);for(let t=0;t<_.length;t++){const e=v[t];null!==e&&(v[t]=null,_[t].disconnect(e))}E=null,w=null,t.setRenderTarget(f),d=null,u=null,h=null,i=null,g=null,D.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),n.dispatchEvent({type:"sessionend"})}function C(t){for(let e=0;e<t.removed.length;e++){const n=t.removed[e],i=v.indexOf(n);i>=0&&(v[i]=null,_[i].disconnect(n))}for(let e=0;e<t.added.length;e++){const n=t.added[e];let i=v.indexOf(n);if(-1===i){for(let t=0;t<_.length;t++){if(t>=v.length){v.push(n),i=t;break}if(null===v[t]){v[t]=n,i=t;break}}if(-1===i)break}const r=_[i];r&&r.connect(n)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(t){let e=_[t];return void 0===e&&(e=new Ja,_[t]=e),e.getTargetRaySpace()},this.getControllerGrip=function(t){let e=_[t];return void 0===e&&(e=new Ja,_[t]=e),e.getGripSpace()},this.getHand=function(t){let e=_[t];return void 0===e&&(e=new Ja,_[t]=e),e.getHandSpace()},this.setFramebufferScaleFactor=function(t){r=t,!0===n.isPresenting&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(t){a=t,!0===n.isPresenting&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(t){l=t},this.getBaseLayer=function(){return null!==u?u:d},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(c){if(i=c,null!==i){if(f=t.getRenderTarget(),i.addEventListener("select",A),i.addEventListener("selectstart",A),i.addEventListener("selectend",A),i.addEventListener("squeeze",A),i.addEventListener("squeezestart",A),i.addEventListener("squeezeend",A),i.addEventListener("end",R),i.addEventListener("inputsourceschange",C),!0!==m.xrCompatible&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),void 0===i.renderState.layers||!1===t.capabilities.isWebGL2){const n={antialias:void 0!==i.renderState.layers||m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,n),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new Ge(d.framebufferWidth,d.framebufferHeight,{format:j,type:F,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let n=null,s=null,a=null;m.depth&&(a=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,n=m.stencil?Y:q,s=m.stencil?X:G);const o={colorFormat:e.RGBA8,depthFormat:a,scaleFactor:r};h=new XRWebGLBinding(i,e),u=h.createProjectionLayer(o),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),g=new Ge(u.textureWidth,u.textureHeight,{format:j,type:F,depthTexture:new ns(u.textureWidth,u.textureHeight,s,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});t.properties.get(g).__ignoreDepthValues=u.ignoreDepthValues}g.isXRRenderTarget=!0,this.setFoveation(o),l=null,s=await i.requestReferenceSpace(a),D.setContext(i),D.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(null!==i)return i.environmentBlendMode};const L=new We,P=new We;function I(t,e){null===e?t.matrixWorld.copy(t.matrix):t.matrixWorld.multiplyMatrices(e.matrixWorld,t.matrix),t.matrixWorldInverse.copy(t.matrixWorld).invert()}this.updateCamera=function(t){if(null===i)return;T.near=S.near=M.near=t.near,T.far=S.far=M.far=t.far,E===T.near&&w===T.far||(i.updateRenderState({depthNear:T.near,depthFar:T.far}),E=T.near,w=T.far);const e=t.parent,n=T.cameras;I(T,e);for(let t=0;t<n.length;t++)I(n[t],e);2===n.length?function(t,e,n){L.setFromMatrixPosition(e.matrixWorld),P.setFromMatrixPosition(n.matrixWorld);const i=L.distanceTo(P),r=e.projectionMatrix.elements,s=n.projectionMatrix.elements,a=r[14]/(r[10]-1),o=r[14]/(r[10]+1),l=(r[9]+1)/r[5],c=(r[9]-1)/r[5],h=(r[8]-1)/r[0],u=(s[8]+1)/s[0],d=a*h,p=a*u,m=i/(-h+u),f=m*-h;e.matrixWorld.decompose(t.position,t.quaternion,t.scale),t.translateX(f),t.translateZ(m),t.matrixWorld.compose(t.position,t.quaternion,t.scale),t.matrixWorldInverse.copy(t.matrixWorld).invert();const g=a+m,_=o+m,v=d-f,x=p+(i-f),y=l*o/_*g,M=c*o/_*g;t.projectionMatrix.makePerspective(v,x,y,M,g,_),t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}(T,M,S):T.projectionMatrix.copy(M.projectionMatrix),function(t,e,n){null===n?t.matrix.copy(e.matrixWorld):(t.matrix.copy(n.matrixWorld),t.matrix.invert(),t.matrix.multiply(e.matrixWorld));t.matrix.decompose(t.position,t.quaternion,t.scale),t.updateMatrixWorld(!0),t.projectionMatrix.copy(e.projectionMatrix),t.projectionMatrixInverse.copy(e.projectionMatrixInverse),t.isPerspectiveCamera&&(t.fov=2*re*Math.atan(1/t.projectionMatrix.elements[5]),t.zoom=1)}(t,T,e)},this.getCamera=function(){return T},this.getFoveation=function(){if(null!==u||null!==d)return o},this.setFoveation=function(t){o=t,null!==u&&(u.fixedFoveation=t),null!==d&&void 0!==d.fixedFoveation&&(d.fixedFoveation=t)};let U=null;const D=new _r;D.setAnimationLoop((function(e,i){if(c=i.getViewerPose(l||s),p=i,null!==c){const e=c.views;null!==d&&(t.setRenderTargetFramebuffer(g,d.framebuffer),t.setRenderTarget(g));let n=!1;e.length!==T.cameras.length&&(T.cameras.length=0,n=!0);for(let i=0;i<e.length;i++){const r=e[i];let s=null;if(null!==d)s=d.getViewport(r);else{const e=h.getViewSubImage(u,r);s=e.viewport,0===i&&(t.setRenderTargetTextures(g,e.colorTexture,u.ignoreDepthValues?void 0:e.depthStencilTexture),t.setRenderTarget(g))}let a=b[i];void 0===a&&(a=new sr,a.layers.enable(i),a.viewport=new Be,b[i]=a),a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.projectionMatrix.fromArray(r.projectionMatrix),a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),a.viewport.set(s.x,s.y,s.width,s.height),0===i&&(T.matrix.copy(a.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),!0===n&&T.cameras.push(a)}}for(let t=0;t<_.length;t++){const e=v[t],n=_[t];null!==e&&void 0!==n&&n.update(e,i,l||s)}U&&U(e,i),i.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:i}),p=null})),this.setAnimationLoop=function(t){U=t},this.dispose=function(){}}}function $a(t,e){function n(t,e){!0===t.matrixAutoUpdate&&t.updateMatrix(),e.value.copy(t.matrix)}function i(i,r){i.opacity.value=r.opacity,r.color&&i.diffuse.value.copy(r.color),r.emissive&&i.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(i.map.value=r.map,n(r.map,i.mapTransform)),r.alphaMap&&(i.alphaMap.value=r.alphaMap,n(r.alphaMap,i.alphaMapTransform)),r.bumpMap&&(i.bumpMap.value=r.bumpMap,n(r.bumpMap,i.bumpMapTransform),i.bumpScale.value=r.bumpScale,r.side===a&&(i.bumpScale.value*=-1)),r.normalMap&&(i.normalMap.value=r.normalMap,n(r.normalMap,i.normalMapTransform),i.normalScale.value.copy(r.normalScale),r.side===a&&i.normalScale.value.negate()),r.displacementMap&&(i.displacementMap.value=r.displacementMap,n(r.displacementMap,i.displacementMapTransform),i.displacementScale.value=r.displacementScale,i.displacementBias.value=r.displacementBias),r.emissiveMap&&(i.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,i.emissiveMapTransform)),r.specularMap&&(i.specularMap.value=r.specularMap,n(r.specularMap,i.specularMapTransform)),r.alphaTest>0&&(i.alphaTest.value=r.alphaTest);const s=e.get(r).envMap;if(s&&(i.envMap.value=s,i.flipEnvMap.value=s.isCubeTexture&&!1===s.isRenderTargetTexture?-1:1,i.reflectivity.value=r.reflectivity,i.ior.value=r.ior,i.refractionRatio.value=r.refractionRatio),r.lightMap){i.lightMap.value=r.lightMap;const e=!0===t._useLegacyLights?Math.PI:1;i.lightMapIntensity.value=r.lightMapIntensity*e,n(r.lightMap,i.lightMapTransform)}r.aoMap&&(i.aoMap.value=r.aoMap,i.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(e,n){n.color.getRGB(e.fogColor.value,er(t)),n.isFog?(e.fogNear.value=n.near,e.fogFar.value=n.far):n.isFogExp2&&(e.fogDensity.value=n.density)},refreshMaterialUniforms:function(t,r,s,o,l){r.isMeshBasicMaterial||r.isMeshLambertMaterial?i(t,r):r.isMeshToonMaterial?(i(t,r),function(t,e){e.gradientMap&&(t.gradientMap.value=e.gradientMap)}(t,r)):r.isMeshPhongMaterial?(i(t,r),function(t,e){t.specular.value.copy(e.specular),t.shininess.value=Math.max(e.shininess,1e-4)}(t,r)):r.isMeshStandardMaterial?(i(t,r),function(t,i){t.metalness.value=i.metalness,i.metalnessMap&&(t.metalnessMap.value=i.metalnessMap,n(i.metalnessMap,t.metalnessMapTransform));t.roughness.value=i.roughness,i.roughnessMap&&(t.roughnessMap.value=i.roughnessMap,n(i.roughnessMap,t.roughnessMapTransform));const r=e.get(i).envMap;r&&(t.envMapIntensity.value=i.envMapIntensity)}(t,r),r.isMeshPhysicalMaterial&&function(t,e,i){t.ior.value=e.ior,e.sheen>0&&(t.sheenColor.value.copy(e.sheenColor).multiplyScalar(e.sheen),t.sheenRoughness.value=e.sheenRoughness,e.sheenColorMap&&(t.sheenColorMap.value=e.sheenColorMap,n(e.sheenColorMap,t.sheenColorMapTransform)),e.sheenRoughnessMap&&(t.sheenRoughnessMap.value=e.sheenRoughnessMap,n(e.sheenRoughnessMap,t.sheenRoughnessMapTransform)));e.clearcoat>0&&(t.clearcoat.value=e.clearcoat,t.clearcoatRoughness.value=e.clearcoatRoughness,e.clearcoatMap&&(t.clearcoatMap.value=e.clearcoatMap,n(e.clearcoatMap,t.clearcoatMapTransform)),e.clearcoatRoughnessMap&&(t.clearcoatRoughnessMap.value=e.clearcoatRoughnessMap,n(e.clearcoatRoughnessMap,t.clearcoatRoughnessMapTransform)),e.clearcoatNormalMap&&(t.clearcoatNormalMap.value=e.clearcoatNormalMap,n(e.clearcoatNormalMap,t.clearcoatNormalMapTransform),t.clearcoatNormalScale.value.copy(e.clearcoatNormalScale),e.side===a&&t.clearcoatNormalScale.value.negate()));e.iridescence>0&&(t.iridescence.value=e.iridescence,t.iridescenceIOR.value=e.iridescenceIOR,t.iridescenceThicknessMinimum.value=e.iridescenceThicknessRange[0],t.iridescenceThicknessMaximum.value=e.iridescenceThicknessRange[1],e.iridescenceMap&&(t.iridescenceMap.value=e.iridescenceMap,n(e.iridescenceMap,t.iridescenceMapTransform)),e.iridescenceThicknessMap&&(t.iridescenceThicknessMap.value=e.iridescenceThicknessMap,n(e.iridescenceThicknessMap,t.iridescenceThicknessMapTransform)));e.transmission>0&&(t.transmission.value=e.transmission,t.transmissionSamplerMap.value=i.texture,t.transmissionSamplerSize.value.set(i.width,i.height),e.transmissionMap&&(t.transmissionMap.value=e.transmissionMap,n(e.transmissionMap,t.transmissionMapTransform)),t.thickness.value=e.thickness,e.thicknessMap&&(t.thicknessMap.value=e.thicknessMap,n(e.thicknessMap,t.thicknessMapTransform)),t.attenuationDistance.value=e.attenuationDistance,t.attenuationColor.value.copy(e.attenuationColor));e.anisotropy>0&&(t.anisotropyVector.value.set(e.anisotropy*Math.cos(e.anisotropyRotation),e.anisotropy*Math.sin(e.anisotropyRotation)),e.anisotropyMap&&(t.anisotropyMap.value=e.anisotropyMap,n(e.anisotropyMap,t.anisotropyMapTransform)));t.specularIntensity.value=e.specularIntensity,t.specularColor.value.copy(e.specularColor),e.specularColorMap&&(t.specularColorMap.value=e.specularColorMap,n(e.specularColorMap,t.specularColorMapTransform));e.specularIntensityMap&&(t.specularIntensityMap.value=e.specularIntensityMap,n(e.specularIntensityMap,t.specularIntensityMapTransform))}(t,r,l)):r.isMeshMatcapMaterial?(i(t,r),function(t,e){e.matcap&&(t.matcap.value=e.matcap)}(t,r)):r.isMeshDepthMaterial?i(t,r):r.isMeshDistanceMaterial?(i(t,r),function(t,n){const i=e.get(n).light;t.referencePosition.value.setFromMatrixPosition(i.matrixWorld),t.nearDistance.value=i.shadow.camera.near,t.farDistance.value=i.shadow.camera.far}(t,r)):r.isMeshNormalMaterial?i(t,r):r.isLineBasicMaterial?(function(t,e){t.diffuse.value.copy(e.color),t.opacity.value=e.opacity,e.map&&(t.map.value=e.map,n(e.map,t.mapTransform))}(t,r),r.isLineDashedMaterial&&function(t,e){t.dashSize.value=e.dashSize,t.totalSize.value=e.dashSize+e.gapSize,t.scale.value=e.scale}(t,r)):r.isPointsMaterial?function(t,e,i,r){t.diffuse.value.copy(e.color),t.opacity.value=e.opacity,t.size.value=e.size*i,t.scale.value=.5*r,e.map&&(t.map.value=e.map,n(e.map,t.uvTransform));e.alphaMap&&(t.alphaMap.value=e.alphaMap,n(e.alphaMap,t.alphaMapTransform));e.alphaTest>0&&(t.alphaTest.value=e.alphaTest)}(t,r,s,o):r.isSpriteMaterial?function(t,e){t.diffuse.value.copy(e.color),t.opacity.value=e.opacity,t.rotation.value=e.rotation,e.map&&(t.map.value=e.map,n(e.map,t.mapTransform));e.alphaMap&&(t.alphaMap.value=e.alphaMap,n(e.alphaMap,t.alphaMapTransform));e.alphaTest>0&&(t.alphaTest.value=e.alphaTest)}(t,r):r.isShadowMaterial?(t.color.value.copy(r.color),t.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function Qa(t,e,n,i){let r={},s={},a=[];const o=n.isWebGL2?t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(t,e,n,i){const r=t.value,s=e+"_"+n;if(void 0===i[s])return i[s]="number"==typeof r||"boolean"==typeof r?r:r.clone(),!0;{const t=i[s];if("number"==typeof r||"boolean"==typeof r){if(t!==r)return i[s]=r,!0}else if(!1===t.equals(r))return t.copy(r),!0}return!1}function c(t){const e={boundary:0,storage:0};return"number"==typeof t||"boolean"==typeof t?(e.boundary=4,e.storage=4):t.isVector2?(e.boundary=8,e.storage=8):t.isVector3||t.isColor?(e.boundary=16,e.storage=12):t.isVector4?(e.boundary=16,e.storage=16):t.isMatrix3?(e.boundary=48,e.storage=48):t.isMatrix4?(e.boundary=64,e.storage=64):t.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",t),e}function h(e){const n=e.target;n.removeEventListener("dispose",h);const i=a.indexOf(n.__bindingPointIndex);a.splice(i,1),t.deleteBuffer(r[n.id]),delete r[n.id],delete s[n.id]}return{bind:function(t,e){const n=e.program;i.uniformBlockBinding(t,n)},update:function(n,u){let d=r[n.id];void 0===d&&(!function(t){const e=t.uniforms;let n=0;const i=16;for(let t=0,r=e.length;t<r;t++){const r=Array.isArray(e[t])?e[t]:[e[t]];for(let t=0,e=r.length;t<e;t++){const e=r[t],s=Array.isArray(e.value)?e.value:[e.value];for(let t=0,r=s.length;t<r;t++){const r=c(s[t]),a=n%i;0!==a&&i-a<r.boundary&&(n+=i-a),e.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),e.__offset=n,n+=r.storage}}}const r=n%i;r>0&&(n+=i-r);t.__size=n,t.__cache={}}(n),d=function(e){const n=function(){for(let t=0;t<o;t++)if(-1===a.indexOf(t))return a.push(t),t;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();e.__bindingPointIndex=n;const i=t.createBuffer(),r=e.__size,s=e.usage;return t.bindBuffer(t.UNIFORM_BUFFER,i),t.bufferData(t.UNIFORM_BUFFER,r,s),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,n,i),i}(n),r[n.id]=d,n.addEventListener("dispose",h));const p=u.program;i.updateUBOMapping(n,p);const m=e.render.frame;s[n.id]!==m&&(!function(e){const n=r[e.id],i=e.uniforms,s=e.__cache;t.bindBuffer(t.UNIFORM_BUFFER,n);for(let e=0,n=i.length;e<n;e++){const n=Array.isArray(i[e])?i[e]:[i[e]];for(let i=0,r=n.length;i<r;i++){const r=n[i];if(!0===l(r,e,i,s)){const e=r.__offset,n=Array.isArray(r.value)?r.value:[r.value];let i=0;for(let s=0;s<n.length;s++){const a=n[s],o=c(a);"number"==typeof a||"boolean"==typeof a?(r.__data[0]=a,t.bufferSubData(t.UNIFORM_BUFFER,e+i,r.__data)):a.isMatrix3?(r.__data[0]=a.elements[0],r.__data[1]=a.elements[1],r.__data[2]=a.elements[2],r.__data[3]=0,r.__data[4]=a.elements[3],r.__data[5]=a.elements[4],r.__data[6]=a.elements[5],r.__data[7]=0,r.__data[8]=a.elements[6],r.__data[9]=a.elements[7],r.__data[10]=a.elements[8],r.__data[11]=0):(a.toArray(r.__data,i),i+=o.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,e,r.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}(n),s[n.id]=m)},dispose:function(){for(const e in r)t.deleteBuffer(r[e]);a=[],r={},s={}}}}class to{constructor(t={}){const{canvas:n=Me(),context:i=null,depth:r=!0,stencil:o=!0,alpha:l=!1,antialias:c=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1}=t;let f;this.isWebGLRenderer=!0,f=null!==i?i.getContextAttributes().alpha:l;const g=new Uint32Array(4),_=new Int32Array(4);let v=null,x=null;const y=[],M=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gt,this._useLegacyLights=!1,this.toneMapping=p,this.toneMappingExposure=1;const S=this;let b=!1,T=0,E=0,w=null,A=-1,R=null;const C=new Be,L=new Be;let P=null;const I=new ci(0);let U=0,D=n.width,N=n.height,z=1,q=null,Y=null;const $=new Be(0,0,D,N),Q=new Be(0,0,D,N);let tt=!1;const et=new gr;let nt=!1,it=!1,rt=null;const st=new Mn,at=new me,ot=new We,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ct(){return null===w?z:1}let ht,ut,dt,pt,mt,ft,gt,_t,vt,xt,yt,Mt,St,bt,Tt,Et,wt,At,Rt,Ct,Lt,Pt,It,Ut,Dt=i;function Nt(t,e){for(let i=0;i<t.length;i++){const r=t[i],s=n.getContext(r,e);if(null!==s)return s}return null}try{const t={alpha:!0,depth:r,stencil:o,antialias:c,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${e}`),n.addEventListener("webglcontextlost",Bt,!1),n.addEventListener("webglcontextrestored",zt,!1),n.addEventListener("webglcontextcreationerror",Vt,!1),null===Dt){const e=["webgl2","webgl","experimental-webgl"];if(!0===S.isWebGL1Renderer&&e.shift(),Dt=Nt(e,t),null===Dt)throw Nt(e)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}"undefined"!=typeof WebGLRenderingContext&&Dt instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),void 0===Dt.getShaderPrecisionFormat&&(Dt.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(t){throw console.error("THREE.WebGLRenderer: "+t.message),t}function Ot(){ht=new Yr(Dt),ut=new Ar(Dt,ht,t),ht.init(ut),Pt=new ja(Dt,ht,ut),dt=new Wa(Dt,ht,ut),pt=new Kr(Dt),mt=new La,ft=new Xa(Dt,ht,dt,mt,ut,Pt,pt),gt=new Cr(S),_t=new qr(S),vt=new vr(Dt,ut),It=new Er(Dt,ht,vt,ut),xt=new Zr(Dt,vt,pt,It),yt=new es(Dt,xt,vt,pt),Rt=new ts(Dt,ut,ft),Et=new Rr(mt),Mt=new Ca(S,gt,_t,ht,ut,It,Et),St=new $a(S,mt),bt=new Da,Tt=new Ga(ht,ut),At=new Tr(S,gt,_t,dt,yt,f,h),wt=new ka(S,yt,ut),Ut=new Qa(Dt,pt,ut,dt),Ct=new wr(Dt,ht,pt,ut),Lt=new Jr(Dt,ht,pt,ut),pt.programs=Mt.programs,S.capabilities=ut,S.extensions=ht,S.properties=mt,S.renderLists=bt,S.shadowMap=wt,S.state=dt,S.info=pt}Ot();const Ft=new Ka(S,Dt);function Bt(t){t.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const t=pt.autoReset,e=wt.enabled,n=wt.autoUpdate,i=wt.needsUpdate,r=wt.type;Ot(),pt.autoReset=t,wt.enabled=e,wt.autoUpdate=n,wt.needsUpdate=i,wt.type=r}function Vt(t){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",t.statusMessage)}function kt(t){const e=t.target;e.removeEventListener("dispose",kt),function(t){(function(t){const e=mt.get(t).programs;void 0!==e&&(e.forEach((function(t){Mt.releaseProgram(t)})),t.isShaderMaterial&&Mt.releaseShaderCache(t))})(t),mt.remove(t)}(e)}function Wt(t,e,n){!0===t.transparent&&2===t.side&&!1===t.forceSinglePass?(t.side=a,t.needsUpdate=!0,Qt(t,e,n),t.side=s,t.needsUpdate=!0,Qt(t,e,n),t.side=2):Qt(t,e,n)}this.xr=Ft,this.getContext=function(){return Dt},this.getContextAttributes=function(){return Dt.getContextAttributes()},this.forceContextLoss=function(){const t=ht.get("WEBGL_lose_context");t&&t.loseContext()},this.forceContextRestore=function(){const t=ht.get("WEBGL_lose_context");t&&t.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(t){void 0!==t&&(z=t,this.setSize(D,N,!1))},this.getSize=function(t){return t.set(D,N)},this.setSize=function(t,e,i=!0){Ft.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(D=t,N=e,n.width=Math.floor(t*z),n.height=Math.floor(e*z),!0===i&&(n.style.width=t+"px",n.style.height=e+"px"),this.setViewport(0,0,t,e))},this.getDrawingBufferSize=function(t){return t.set(D*z,N*z).floor()},this.setDrawingBufferSize=function(t,e,i){D=t,N=e,z=i,n.width=Math.floor(t*i),n.height=Math.floor(e*i),this.setViewport(0,0,t,e)},this.getCurrentViewport=function(t){return t.copy(C)},this.getViewport=function(t){return t.copy($)},this.setViewport=function(t,e,n,i){t.isVector4?$.set(t.x,t.y,t.z,t.w):$.set(t,e,n,i),dt.viewport(C.copy($).multiplyScalar(z).floor())},this.getScissor=function(t){return t.copy(Q)},this.setScissor=function(t,e,n,i){t.isVector4?Q.set(t.x,t.y,t.z,t.w):Q.set(t,e,n,i),dt.scissor(L.copy(Q).multiplyScalar(z).floor())},this.getScissorTest=function(){return tt},this.setScissorTest=function(t){dt.setScissorTest(tt=t)},this.setOpaqueSort=function(t){q=t},this.setTransparentSort=function(t){Y=t},this.getClearColor=function(t){return t.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(t=!0,e=!0,n=!0){let i=0;if(t){let t=!1;if(null!==w){const e=w.texture.format;t=e===K||e===J||e===Z}if(t){const t=w.texture.type,e=t===F||t===G||t===B||t===X||t===k||t===W,n=At.getClearColor(),i=At.getClearAlpha(),r=n.r,s=n.g,a=n.b;e?(g[0]=r,g[1]=s,g[2]=a,g[3]=i,Dt.clearBufferuiv(Dt.COLOR,0,g)):(_[0]=r,_[1]=s,_[2]=a,_[3]=i,Dt.clearBufferiv(Dt.COLOR,0,_))}else i|=Dt.COLOR_BUFFER_BIT}e&&(i|=Dt.DEPTH_BUFFER_BIT),n&&(i|=Dt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Dt.clear(i)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Bt,!1),n.removeEventListener("webglcontextrestored",zt,!1),n.removeEventListener("webglcontextcreationerror",Vt,!1),bt.dispose(),Tt.dispose(),mt.dispose(),gt.dispose(),_t.dispose(),yt.dispose(),It.dispose(),Ut.dispose(),Mt.dispose(),Ft.dispose(),Ft.removeEventListener("sessionstart",jt),Ft.removeEventListener("sessionend",qt),rt&&(rt.dispose(),rt=null),Yt.stop()},this.renderBufferDirect=function(t,e,n,i,r,s){null===e&&(e=lt);const a=r.isMesh&&r.matrixWorld.determinant()<0,o=function(t,e,n,i,r){!0!==e.isScene&&(e=lt);ft.resetTextureUnits();const s=e.fog,a=i.isMeshStandardMaterial?e.environment:null,o=null===w?S.outputColorSpace:!0===w.isXRRenderTarget?w.texture.colorSpace:Ht,l=(i.isMeshStandardMaterial?_t:gt).get(i.envMap||a),c=!0===i.vertexColors&&!!n.attributes.color&&4===n.attributes.color.itemSize,h=!!n.attributes.tangent&&(!!i.normalMap||i.anisotropy>0),u=!!n.morphAttributes.position,d=!!n.morphAttributes.normal,m=!!n.morphAttributes.color;let f=p;i.toneMapped&&(null!==w&&!0!==w.isXRRenderTarget||(f=S.toneMapping));const g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=void 0!==g?g.length:0,v=mt.get(i),y=x.state.lights;if(!0===nt&&(!0===it||t!==R)){const e=t===R&&i.id===A;Et.setState(i,t,e)}let M=!1;i.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||v.outputColorSpace!==o||r.isBatchedMesh&&!1===v.batching?M=!0:r.isBatchedMesh||!0!==v.batching?r.isInstancedMesh&&!1===v.instancing?M=!0:r.isInstancedMesh||!0!==v.instancing?r.isSkinnedMesh&&!1===v.skinning?M=!0:r.isSkinnedMesh||!0!==v.skinning?r.isInstancedMesh&&!0===v.instancingColor&&null===r.instanceColor||r.isInstancedMesh&&!1===v.instancingColor&&null!==r.instanceColor||v.envMap!==l||!0===i.fog&&v.fog!==s?M=!0:void 0===v.numClippingPlanes||v.numClippingPlanes===Et.numPlanes&&v.numIntersection===Et.numIntersection?(v.vertexAlphas!==c||v.vertexTangents!==h||v.morphTargets!==u||v.morphNormals!==d||v.morphColors!==m||v.toneMapping!==f||!0===ut.isWebGL2&&v.morphTargetsCount!==_)&&(M=!0):M=!0:M=!0:M=!0:M=!0:(M=!0,v.__version=i.version);let b=v.currentProgram;!0===M&&(b=Qt(i,e,r));let T=!1,E=!1,C=!1;const L=b.getUniforms(),P=v.uniforms;dt.useProgram(b.program)&&(T=!0,E=!0,C=!0);i.id!==A&&(A=i.id,E=!0);if(T||R!==t){L.setValue(Dt,"projectionMatrix",t.projectionMatrix),L.setValue(Dt,"viewMatrix",t.matrixWorldInverse);const e=L.map.cameraPosition;void 0!==e&&e.setValue(Dt,ot.setFromMatrixPosition(t.matrixWorld)),ut.logarithmicDepthBuffer&&L.setValue(Dt,"logDepthBufFC",2/(Math.log(t.far+1)/Math.LN2)),(i.isMeshPhongMaterial||i.isMeshToonMaterial||i.isMeshLambertMaterial||i.isMeshBasicMaterial||i.isMeshStandardMaterial||i.isShaderMaterial)&&L.setValue(Dt,"isOrthographic",!0===t.isOrthographicCamera),R!==t&&(R=t,E=!0,C=!0)}if(r.isSkinnedMesh){L.setOptional(Dt,r,"bindMatrix"),L.setOptional(Dt,r,"bindMatrixInverse");const t=r.skeleton;t&&(ut.floatVertexTextures?(null===t.boneTexture&&t.computeBoneTexture(),L.setValue(Dt,"boneTexture",t.boneTexture,ft)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}r.isBatchedMesh&&(L.setOptional(Dt,r,"batchingTexture"),L.setValue(Dt,"batchingTexture",r._matricesTexture,ft));const I=n.morphAttributes;(void 0!==I.position||void 0!==I.normal||void 0!==I.color&&!0===ut.isWebGL2)&&Rt.update(r,n,b);(E||v.receiveShadow!==r.receiveShadow)&&(v.receiveShadow=r.receiveShadow,L.setValue(Dt,"receiveShadow",r.receiveShadow));i.isMeshGouraudMaterial&&null!==i.envMap&&(P.envMap.value=l,P.flipEnvMap.value=l.isCubeTexture&&!1===l.isRenderTargetTexture?-1:1);E&&(L.setValue(Dt,"toneMappingExposure",S.toneMappingExposure),v.needsLights&&(D=C,(U=P).ambientLightColor.needsUpdate=D,U.lightProbe.needsUpdate=D,U.directionalLights.needsUpdate=D,U.directionalLightShadows.needsUpdate=D,U.pointLights.needsUpdate=D,U.pointLightShadows.needsUpdate=D,U.spotLights.needsUpdate=D,U.spotLightShadows.needsUpdate=D,U.rectAreaLights.needsUpdate=D,U.hemisphereLights.needsUpdate=D),s&&!0===i.fog&&St.refreshFogUniforms(P,s),St.refreshMaterialUniforms(P,i,z,N,rt),oa.upload(Dt,te(v),P,ft));var U,D;i.isShaderMaterial&&!0===i.uniformsNeedUpdate&&(oa.upload(Dt,te(v),P,ft),i.uniformsNeedUpdate=!1);i.isSpriteMaterial&&L.setValue(Dt,"center",r.center);if(L.setValue(Dt,"modelViewMatrix",r.modelViewMatrix),L.setValue(Dt,"normalMatrix",r.normalMatrix),L.setValue(Dt,"modelMatrix",r.matrixWorld),i.isShaderMaterial||i.isRawShaderMaterial){const t=i.uniformsGroups;for(let e=0,n=t.length;e<n;e++)if(ut.isWebGL2){const n=t[e];Ut.update(n,b),Ut.bind(n,b)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return b}(t,e,n,i,r);dt.setMaterial(i,a);let l=n.index,c=1;if(!0===i.wireframe){if(l=xt.getWireframeAttribute(n),void 0===l)return;c=2}const h=n.drawRange,u=n.attributes.position;let d=h.start*c,m=(h.start+h.count)*c;null!==s&&(d=Math.max(d,s.start*c),m=Math.min(m,(s.start+s.count)*c)),null!==l?(d=Math.max(d,0),m=Math.min(m,l.count)):null!=u&&(d=Math.max(d,0),m=Math.min(m,u.count));const f=m-d;if(f<0||f===1/0)return;let g;It.setup(r,i,o,n,l);let _=Ct;if(null!==l&&(g=vt.get(l),_=Lt,_.setIndex(g)),r.isMesh)!0===i.wireframe?(dt.setLineWidth(i.wireframeLinewidth*ct()),_.setMode(Dt.LINES)):_.setMode(Dt.TRIANGLES);else if(r.isLine){let t=i.linewidth;void 0===t&&(t=1),dt.setLineWidth(t*ct()),r.isLineSegments?_.setMode(Dt.LINES):r.isLineLoop?_.setMode(Dt.LINE_LOOP):_.setMode(Dt.LINE_STRIP)}else r.isPoints?_.setMode(Dt.POINTS):r.isSprite&&_.setMode(Dt.TRIANGLES);if(r.isBatchedMesh)_.renderMultiDraw(r._multiDrawStarts,r._multiDrawCounts,r._multiDrawCount);else if(r.isInstancedMesh)_.renderInstances(d,f,r.count);else if(n.isInstancedBufferGeometry){const t=void 0!==n._maxInstanceCount?n._maxInstanceCount:1/0,e=Math.min(n.instanceCount,t);_.renderInstances(d,f,e)}else _.render(d,f)},this.compile=function(t,e,n=null){null===n&&(n=t),x=Tt.get(n),x.init(),M.push(x),n.traverseVisible((function(t){t.isLight&&t.layers.test(e.layers)&&(x.pushLight(t),t.castShadow&&x.pushShadow(t))})),t!==n&&t.traverseVisible((function(t){t.isLight&&t.layers.test(e.layers)&&(x.pushLight(t),t.castShadow&&x.pushShadow(t))})),x.setupLights(S._useLegacyLights);const i=new Set;return t.traverse((function(t){const e=t.material;if(e)if(Array.isArray(e))for(let r=0;r<e.length;r++){const s=e[r];Wt(s,n,t),i.add(s)}else Wt(e,n,t),i.add(e)})),M.pop(),x=null,i},this.compileAsync=function(t,e,n=null){const i=this.compile(t,e,n);return new Promise((e=>{function n(){i.forEach((function(t){mt.get(t).currentProgram.isReady()&&i.delete(t)})),0!==i.size?setTimeout(n,10):e(t)}null!==ht.get("KHR_parallel_shader_compile")?n():setTimeout(n,10)}))};let Xt=null;function jt(){Yt.stop()}function qt(){Yt.start()}const Yt=new _r;function Zt(t,e,n,i){if(!1===t.visible)return;if(t.layers.test(e.layers))if(t.isGroup)n=t.renderOrder;else if(t.isLOD)!0===t.autoUpdate&&t.update(e);else if(t.isLight)x.pushLight(t),t.castShadow&&x.pushShadow(t);else if(t.isSprite){if(!t.frustumCulled||et.intersectsSprite(t)){i&&ot.setFromMatrixPosition(t.matrixWorld).applyMatrix4(st);const e=yt.update(t),r=t.material;r.visible&&v.push(t,e,r,n,ot.z,null)}}else if((t.isMesh||t.isLine||t.isPoints)&&(!t.frustumCulled||et.intersectsObject(t))){const e=yt.update(t),r=t.material;if(i&&(void 0!==t.boundingSphere?(null===t.boundingSphere&&t.computeBoundingSphere(),ot.copy(t.boundingSphere.center)):(null===e.boundingSphere&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(t.matrixWorld).applyMatrix4(st)),Array.isArray(r)){const i=e.groups;for(let s=0,a=i.length;s<a;s++){const a=i[s],o=r[a.materialIndex];o&&o.visible&&v.push(t,e,o,n,ot.z,a)}}else r.visible&&v.push(t,e,r,n,ot.z,null)}const r=t.children;for(let t=0,s=r.length;t<s;t++)Zt(r[t],e,n,i)}function Jt(t,e,n,i){const r=t.opaque,s=t.transmissive,o=t.transparent;x.setupLightsView(n),!0===nt&&Et.setGlobalState(S.clippingPlanes,n),s.length>0&&function(t,e,n,i){const r=!0===n.isScene?n.overrideMaterial:null;if(null!==r)return;const s=ut.isWebGL2;null===rt&&(rt=new Ge(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")?V:F,minFilter:O,samples:s?4:0}));S.getDrawingBufferSize(at),s?rt.setSize(at.x,at.y):rt.setSize(he(at.x),he(at.y));const o=S.getRenderTarget();S.setRenderTarget(rt),S.getClearColor(I),U=S.getClearAlpha(),U<1&&S.setClearColor(16777215,.5);S.clear();const l=S.toneMapping;S.toneMapping=p,Kt(t,n,i),ft.updateMultisampleRenderTarget(rt),ft.updateRenderTargetMipmap(rt);let c=!1;for(let t=0,r=e.length;t<r;t++){const r=e[t],s=r.object,o=r.geometry,l=r.material,h=r.group;if(2===l.side&&s.layers.test(i.layers)){const t=l.side;l.side=a,l.needsUpdate=!0,$t(s,n,i,o,l,h),l.side=t,l.needsUpdate=!0,c=!0}}!0===c&&(ft.updateMultisampleRenderTarget(rt),ft.updateRenderTargetMipmap(rt));S.setRenderTarget(o),S.setClearColor(I,U),S.toneMapping=l}(r,s,e,n),i&&dt.viewport(C.copy(i)),r.length>0&&Kt(r,e,n),s.length>0&&Kt(s,e,n),o.length>0&&Kt(o,e,n),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Kt(t,e,n){const i=!0===e.isScene?e.overrideMaterial:null;for(let r=0,s=t.length;r<s;r++){const s=t[r],a=s.object,o=s.geometry,l=null===i?s.material:i,c=s.group;a.layers.test(n.layers)&&$t(a,e,n,o,l,c)}}function $t(t,e,n,i,r,o){t.onBeforeRender(S,e,n,i,r,o),t.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,t.matrixWorld),t.normalMatrix.getNormalMatrix(t.modelViewMatrix),r.onBeforeRender(S,e,n,i,t,o),!0===r.transparent&&2===r.side&&!1===r.forceSinglePass?(r.side=a,r.needsUpdate=!0,S.renderBufferDirect(n,e,i,r,t,o),r.side=s,r.needsUpdate=!0,S.renderBufferDirect(n,e,i,r,t,o),r.side=2):S.renderBufferDirect(n,e,i,r,t,o),t.onAfterRender(S,e,n,i,r,o)}function Qt(t,e,n){!0!==e.isScene&&(e=lt);const i=mt.get(t),r=x.state.lights,s=x.state.shadowsArray,a=r.state.version,o=Mt.getParameters(t,r.state,s,e,n),l=Mt.getProgramCacheKey(o);let c=i.programs;i.environment=t.isMeshStandardMaterial?e.environment:null,i.fog=e.fog,i.envMap=(t.isMeshStandardMaterial?_t:gt).get(t.envMap||i.environment),void 0===c&&(t.addEventListener("dispose",kt),c=new Map,i.programs=c);let h=c.get(l);if(void 0!==h){if(i.currentProgram===h&&i.lightsStateVersion===a)return ee(t,o),h}else o.uniforms=Mt.getUniforms(t),t.onBuild(n,o,S),t.onBeforeCompile(o,S),h=Mt.acquireProgram(o,l),c.set(l,h),i.uniforms=o.uniforms;const u=i.uniforms;return(t.isShaderMaterial||t.isRawShaderMaterial)&&!0!==t.clipping||(u.clippingPlanes=Et.uniform),ee(t,o),i.needsLights=function(t){return t.isMeshLambertMaterial||t.isMeshToonMaterial||t.isMeshPhongMaterial||t.isMeshStandardMaterial||t.isShadowMaterial||t.isShaderMaterial&&!0===t.lights}(t),i.lightsStateVersion=a,i.needsLights&&(u.ambientLightColor.value=r.state.ambient,u.lightProbe.value=r.state.probe,u.directionalLights.value=r.state.directional,u.directionalLightShadows.value=r.state.directionalShadow,u.spotLights.value=r.state.spot,u.spotLightShadows.value=r.state.spotShadow,u.rectAreaLights.value=r.state.rectArea,u.ltc_1.value=r.state.rectAreaLTC1,u.ltc_2.value=r.state.rectAreaLTC2,u.pointLights.value=r.state.point,u.pointLightShadows.value=r.state.pointShadow,u.hemisphereLights.value=r.state.hemi,u.directionalShadowMap.value=r.state.directionalShadowMap,u.directionalShadowMatrix.value=r.state.directionalShadowMatrix,u.spotShadowMap.value=r.state.spotShadowMap,u.spotLightMatrix.value=r.state.spotLightMatrix,u.spotLightMap.value=r.state.spotLightMap,u.pointShadowMap.value=r.state.pointShadowMap,u.pointShadowMatrix.value=r.state.pointShadowMatrix),i.currentProgram=h,i.uniformsList=null,h}function te(t){if(null===t.uniformsList){const e=t.currentProgram.getUniforms();t.uniformsList=oa.seqWithValue(e.seq,t.uniforms)}return t.uniformsList}function ee(t,e){const n=mt.get(t);n.outputColorSpace=e.outputColorSpace,n.batching=e.batching,n.instancing=e.instancing,n.instancingColor=e.instancingColor,n.skinning=e.skinning,n.morphTargets=e.morphTargets,n.morphNormals=e.morphNormals,n.morphColors=e.morphColors,n.morphTargetsCount=e.morphTargetsCount,n.numClippingPlanes=e.numClippingPlanes,n.numIntersection=e.numClipIntersection,n.vertexAlphas=e.vertexAlphas,n.vertexTangents=e.vertexTangents,n.toneMapping=e.toneMapping}Yt.setAnimationLoop((function(t){Xt&&Xt(t)})),"undefined"!=typeof self&&Yt.setContext(self),this.setAnimationLoop=function(t){Xt=t,Ft.setAnimationLoop(t),null===t?Yt.stop():Yt.start()},Ft.addEventListener("sessionstart",jt),Ft.addEventListener("sessionend",qt),this.render=function(t,e){if(void 0!==e&&!0!==e.isCamera)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(!0===b)return;!0===t.matrixWorldAutoUpdate&&t.updateMatrixWorld(),null===e.parent&&!0===e.matrixWorldAutoUpdate&&e.updateMatrixWorld(),!0===Ft.enabled&&!0===Ft.isPresenting&&(!0===Ft.cameraAutoUpdate&&Ft.updateCamera(e),e=Ft.getCamera()),!0===t.isScene&&t.onBeforeRender(S,t,e,w),x=Tt.get(t,M.length),x.init(),M.push(x),st.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),et.setFromProjectionMatrix(st),it=this.localClippingEnabled,nt=Et.init(this.clippingPlanes,it),v=bt.get(t,y.length),v.init(),y.push(v),Zt(t,e,0,S.sortObjects),v.finish(),!0===S.sortObjects&&v.sort(q,Y),this.info.render.frame++,!0===nt&&Et.beginShadows();const n=x.state.shadowsArray;if(wt.render(n,t,e),!0===nt&&Et.endShadows(),!0===this.info.autoReset&&this.info.reset(),At.render(v,t),x.setupLights(S._useLegacyLights),e.isArrayCamera){const n=e.cameras;for(let e=0,i=n.length;e<i;e++){const i=n[e];Jt(v,t,i,i.viewport)}}else Jt(v,t,e);null!==w&&(ft.updateMultisampleRenderTarget(w),ft.updateRenderTargetMipmap(w)),!0===t.isScene&&t.onAfterRender(S,t,e),It.resetDefaultState(),A=-1,R=null,M.pop(),x=M.length>0?M[M.length-1]:null,y.pop(),v=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(t,e,n){mt.get(t.texture).__webglTexture=e,mt.get(t.depthTexture).__webglTexture=n;const i=mt.get(t);i.__hasExternalTextures=!0,i.__hasExternalTextures&&(i.__autoAllocateDepthBuffer=void 0===n,i.__autoAllocateDepthBuffer||!0===ht.has("WEBGL_multisampled_render_to_texture")&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),i.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(t,e){const n=mt.get(t);n.__webglFramebuffer=e,n.__useDefaultFramebuffer=void 0===e},this.setRenderTarget=function(t,e=0,n=0){w=t,T=e,E=n;let i=!0,r=null,s=!1,a=!1;if(t){const o=mt.get(t);void 0!==o.__useDefaultFramebuffer?(dt.bindFramebuffer(Dt.FRAMEBUFFER,null),i=!1):void 0===o.__webglFramebuffer?ft.setupRenderTarget(t):o.__hasExternalTextures&&ft.rebindTextures(t,mt.get(t.texture).__webglTexture,mt.get(t.depthTexture).__webglTexture);const l=t.texture;(l.isData3DTexture||l.isDataArrayTexture||l.isCompressedArrayTexture)&&(a=!0);const c=mt.get(t).__webglFramebuffer;t.isWebGLCubeRenderTarget?(r=Array.isArray(c[e])?c[e][n]:c[e],s=!0):r=ut.isWebGL2&&t.samples>0&&!1===ft.useMultisampledRTT(t)?mt.get(t).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,C.copy(t.viewport),L.copy(t.scissor),P=t.scissorTest}else C.copy($).multiplyScalar(z).floor(),L.copy(Q).multiplyScalar(z).floor(),P=tt;if(dt.bindFramebuffer(Dt.FRAMEBUFFER,r)&&ut.drawBuffers&&i&&dt.drawBuffers(t,r),dt.viewport(C),dt.scissor(L),dt.setScissorTest(P),s){const i=mt.get(t.texture);Dt.framebufferTexture2D(Dt.FRAMEBUFFER,Dt.COLOR_ATTACHMENT0,Dt.TEXTURE_CUBE_MAP_POSITIVE_X+e,i.__webglTexture,n)}else if(a){const i=mt.get(t.texture),r=e||0;Dt.framebufferTextureLayer(Dt.FRAMEBUFFER,Dt.COLOR_ATTACHMENT0,i.__webglTexture,n||0,r)}A=-1},this.readRenderTargetPixels=function(t,e,n,i,r,s,a){if(!t||!t.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let o=mt.get(t).__webglFramebuffer;if(t.isWebGLCubeRenderTarget&&void 0!==a&&(o=o[a]),o){dt.bindFramebuffer(Dt.FRAMEBUFFER,o);try{const a=t.texture,o=a.format,l=a.type;if(o!==j&&Pt.convert(o)!==Dt.getParameter(Dt.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");const c=l===V&&(ht.has("EXT_color_buffer_half_float")||ut.isWebGL2&&ht.has("EXT_color_buffer_float"));if(!(l===F||Pt.convert(l)===Dt.getParameter(Dt.IMPLEMENTATION_COLOR_READ_TYPE)||l===H&&(ut.isWebGL2||ht.has("OES_texture_float")||ht.has("WEBGL_color_buffer_float"))||c))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");e>=0&&e<=t.width-i&&n>=0&&n<=t.height-r&&Dt.readPixels(e,n,i,r,Pt.convert(o),Pt.convert(l),s)}finally{const t=null!==w?mt.get(w).__webglFramebuffer:null;dt.bindFramebuffer(Dt.FRAMEBUFFER,t)}}},this.copyFramebufferToTexture=function(t,e,n=0){const i=Math.pow(2,-n),r=Math.floor(e.image.width*i),s=Math.floor(e.image.height*i);ft.setTexture2D(e,0),Dt.copyTexSubImage2D(Dt.TEXTURE_2D,n,0,0,t.x,t.y,r,s),dt.unbindTexture()},this.copyTextureToTexture=function(t,e,n,i=0){const r=e.image.width,s=e.image.height,a=Pt.convert(n.format),o=Pt.convert(n.type);ft.setTexture2D(n,0),Dt.pixelStorei(Dt.UNPACK_FLIP_Y_WEBGL,n.flipY),Dt.pixelStorei(Dt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),Dt.pixelStorei(Dt.UNPACK_ALIGNMENT,n.unpackAlignment),e.isDataTexture?Dt.texSubImage2D(Dt.TEXTURE_2D,i,t.x,t.y,r,s,a,o,e.image.data):e.isCompressedTexture?Dt.compressedTexSubImage2D(Dt.TEXTURE_2D,i,t.x,t.y,e.mipmaps[0].width,e.mipmaps[0].height,a,e.mipmaps[0].data):Dt.texSubImage2D(Dt.TEXTURE_2D,i,t.x,t.y,a,o,e.image),0===i&&n.generateMipmaps&&Dt.generateMipmap(Dt.TEXTURE_2D),dt.unbindTexture()},this.copyTextureToTexture3D=function(t,e,n,i,r=0){if(S.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");const s=t.max.x-t.min.x+1,a=t.max.y-t.min.y+1,o=t.max.z-t.min.z+1,l=Pt.convert(i.format),c=Pt.convert(i.type);let h;if(i.isData3DTexture)ft.setTexture3D(i,0),h=Dt.TEXTURE_3D;else{if(!i.isDataArrayTexture&&!i.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");ft.setTexture2DArray(i,0),h=Dt.TEXTURE_2D_ARRAY}Dt.pixelStorei(Dt.UNPACK_FLIP_Y_WEBGL,i.flipY),Dt.pixelStorei(Dt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),Dt.pixelStorei(Dt.UNPACK_ALIGNMENT,i.unpackAlignment);const u=Dt.getParameter(Dt.UNPACK_ROW_LENGTH),d=Dt.getParameter(Dt.UNPACK_IMAGE_HEIGHT),p=Dt.getParameter(Dt.UNPACK_SKIP_PIXELS),m=Dt.getParameter(Dt.UNPACK_SKIP_ROWS),f=Dt.getParameter(Dt.UNPACK_SKIP_IMAGES),g=n.isCompressedTexture?n.mipmaps[r]:n.image;Dt.pixelStorei(Dt.UNPACK_ROW_LENGTH,g.width),Dt.pixelStorei(Dt.UNPACK_IMAGE_HEIGHT,g.height),Dt.pixelStorei(Dt.UNPACK_SKIP_PIXELS,t.min.x),Dt.pixelStorei(Dt.UNPACK_SKIP_ROWS,t.min.y),Dt.pixelStorei(Dt.UNPACK_SKIP_IMAGES,t.min.z),n.isDataTexture||n.isData3DTexture?Dt.texSubImage3D(h,r,e.x,e.y,e.z,s,a,o,l,c,g.data):n.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Dt.compressedTexSubImage3D(h,r,e.x,e.y,e.z,s,a,o,l,g.data)):Dt.texSubImage3D(h,r,e.x,e.y,e.z,s,a,o,l,c,g),Dt.pixelStorei(Dt.UNPACK_ROW_LENGTH,u),Dt.pixelStorei(Dt.UNPACK_IMAGE_HEIGHT,d),Dt.pixelStorei(Dt.UNPACK_SKIP_PIXELS,p),Dt.pixelStorei(Dt.UNPACK_SKIP_ROWS,m),Dt.pixelStorei(Dt.UNPACK_SKIP_IMAGES,f),0===r&&i.generateMipmaps&&Dt.generateMipmap(h),dt.unbindTexture()},this.initTexture=function(t){t.isCubeTexture?ft.setTextureCube(t,0):t.isData3DTexture?ft.setTexture3D(t,0):t.isDataArrayTexture||t.isCompressedArrayTexture?ft.setTexture2DArray(t,0):ft.setTexture2D(t,0),dt.unbindTexture()},this.resetState=function(){T=0,E=0,w=null,dt.reset(),It.reset()},"undefined"!=typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Vt?"display-p3":"srgb",e.unpackColorSpace=Re.workingColorSpace===kt?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Gt?Bt:Ft}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Bt?Gt:Ht}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class eo extends to{}eo.prototype.isWebGL1Renderer=!0;class no{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ci(t),this.density=e}clone(){return new no(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class io{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ci(t),this.near=e,this.far=n}clone(){return new io(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ro extends jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,"undefined"!=typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),null!==t.background&&(this.background=t.background.clone()),null!==t.environment&&(this.environment=t.environment.clone()),null!==t.fog&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,null!==t.overrideMaterial&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return null!==this.fog&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),1!==this.backgroundIntensity&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class so{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=void 0!==t?t.length/e:0,this.usage=Zt,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=se()}onUploadCallback(){}set needsUpdate(t){!0===t&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){void 0===t.arrayBuffers&&(t.arrayBuffers={}),void 0===this.array.buffer._uuid&&(this.array.buffer._uuid=se()),void 0===t.arrayBuffers[this.array.buffer._uuid]&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return void 0===t.arrayBuffers&&(t.arrayBuffers={}),void 0===this.array.buffer._uuid&&(this.array.buffer._uuid=se()),void 0===t.arrayBuffers[this.array.buffer._uuid]&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ao=new We;class oo{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix4(t),this.setXYZ(e,ao.x,ao.y,ao.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyNormalMatrix(t),this.setXYZ(e,ao.x,ao.y,ao.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.transformDirection(t),this.setXYZ(e,ao.x,ao.y,ao.z);return this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ue(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ue(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ue(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ue(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(void 0===t){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let e=0;e<this.count;e++){const n=e*this.data.stride+this.offset;for(let e=0;e<this.itemSize;e++)t.push(this.data.array[n+e])}return new Mi(new this.array.constructor(t),this.itemSize,this.normalized)}return void 0===t.interleavedBuffers&&(t.interleavedBuffers={}),void 0===t.interleavedBuffers[this.data.uuid]&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new oo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(void 0===t){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let e=0;e<this.count;e++){const n=e*this.data.stride+this.offset;for(let e=0;e<this.itemSize;e++)t.push(this.data.array[n+e])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return void 0===t.interleavedBuffers&&(t.interleavedBuffers={}),void 0===t.interleavedBuffers[this.data.uuid]&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class lo extends di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ci(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let co;const ho=new We,uo=new We,po=new We,mo=new me,fo=new me,go=new Mn,_o=new We,vo=new We,xo=new We,yo=new me,Mo=new me,So=new me;class bo extends jn{constructor(t=new lo){if(super(),this.isSprite=!0,this.type="Sprite",void 0===co){co=new Ii;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),e=new so(t,5);co.setIndex([0,1,2,0,2,3]),co.setAttribute("position",new oo(e,3,0,!1)),co.setAttribute("uv",new oo(e,2,3,!1))}this.geometry=co,this.material=t,this.center=new me(.5,.5)}raycast(t,e){null===t.camera&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),uo.setFromMatrixScale(this.matrixWorld),go.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),po.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&!1===this.material.sizeAttenuation&&uo.multiplyScalar(-po.z);const n=this.material.rotation;let i,r;0!==n&&(r=Math.cos(n),i=Math.sin(n));const s=this.center;To(_o.set(-.5,-.5,0),po,s,uo,i,r),To(vo.set(.5,-.5,0),po,s,uo,i,r),To(xo.set(.5,.5,0),po,s,uo,i,r),yo.set(0,0),Mo.set(1,0),So.set(1,1);let a=t.ray.intersectTriangle(_o,vo,xo,!1,ho);if(null===a&&(To(vo.set(-.5,.5,0),po,s,uo,i,r),Mo.set(0,1),a=t.ray.intersectTriangle(_o,xo,vo,!1,ho),null===a))return;const o=t.ray.origin.distanceTo(ho);o<t.near||o>t.far||e.push({distance:o,point:ho.clone(),uv:ri.getInterpolation(ho,_o,vo,xo,yo,Mo,So,new me),face:null,object:this})}copy(t,e){return super.copy(t,e),void 0!==t.center&&this.center.copy(t.center),this.material=t.material,this}}function To(t,e,n,i,r,s){mo.subVectors(t,n).addScalar(.5).multiply(i),void 0!==r?(fo.x=s*mo.x-r*mo.y,fo.y=r*mo.x+s*mo.y):fo.copy(mo),t.copy(e),t.x+=fo.x,t.y+=fo.y,t.applyMatrix4(go)}const Eo=new We,wo=new We;class Ao extends jn{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let t=0,n=e.length;t<n;t++){const n=e[t];this.addLevel(n.object.clone(),n.distance,n.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);const i=this.levels;let r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let i=e[n].distance;if(e[n].object.visible&&(i-=i*e[n].hysteresis),t<i)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Eo.setFromMatrixPosition(this.matrixWorld);const n=t.ray.origin.distanceTo(Eo);this.getObjectForDistance(n).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){Eo.setFromMatrixPosition(t.matrixWorld),wo.setFromMatrixPosition(this.matrixWorld);const n=Eo.distanceTo(wo)/t.zoom;let i,r;for(e[0].object.visible=!0,i=1,r=e.length;i<r;i++){let t=e[i].distance;if(e[i].object.visible&&(t-=t*e[i].hysteresis),!(n>=t))break;e[i-1].object.visible=!1,e[i].object.visible=!0}for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){const e=super.toJSON(t);!1===this.autoUpdate&&(e.object.autoUpdate=!1),e.object.levels=[];const n=this.levels;for(let t=0,i=n.length;t<i;t++){const i=n[t];e.object.levels.push({object:i.object.uuid,distance:i.distance,hysteresis:i.hysteresis})}return e}}const Ro=new We,Co=new Be,Lo=new Be,Po=new We,Io=new Mn,Uo=new We,Do=new dn,No=new Mn,Oo=new yn;class Fo extends Ji{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=y,this.bindMatrix=new Mn,this.bindMatrixInverse=new Mn,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;null===this.boundingBox&&(this.boundingBox=new qe),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,Uo),this.boundingBox.expandByPoint(Uo)}computeBoundingSphere(){const t=this.geometry;null===this.boundingSphere&&(this.boundingSphere=new dn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,Uo),this.boundingSphere.expandByPoint(Uo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,null!==t.boundingBox&&(this.boundingBox=t.boundingBox.clone()),null!==t.boundingSphere&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;void 0!==n&&(null===this.boundingSphere&&this.computeBoundingSphere(),Do.copy(this.boundingSphere),Do.applyMatrix4(i),!1!==t.ray.intersectsSphere(Do)&&(No.copy(i).invert(),Oo.copy(t.ray).applyMatrix4(No),null!==this.boundingBox&&!1===Oo.intersectsBox(this.boundingBox)||this._computeIntersections(t,e,Oo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,void 0===e&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Be,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const i=1/t.manhattanLength();i!==1/0?t.multiplyScalar(i):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===y?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===M?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Co.fromBufferAttribute(i.attributes.skinIndex,t),Lo.fromBufferAttribute(i.attributes.skinWeight,t),Ro.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let t=0;t<4;t++){const i=Lo.getComponent(t);if(0!==i){const r=Co.getComponent(t);Io.multiplyMatrices(n.bones[r].matrixWorld,n.boneInverses[r]),e.addScaledVector(Po.copy(Ro).applyMatrix4(Io),i)}}return e.applyMatrix4(this.bindMatrixInverse)}boneTransform(t,e){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(t,e)}}class Bo extends jn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class zo extends Fe{constructor(t=null,e=1,n=1,i,r,s,a,o,l=1003,c=1003,h,u){super(null,s,a,o,l,c,i,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Go=new Mn,Ho=new Mn;class Vo{constructor(t=[],e=[]){this.uuid=se(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(16*t.length),0===e.length)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let t=0,e=this.bones.length;t<e;t++)this.boneInverses.push(new Mn)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const e=new Mn;this.bones[t]&&e.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(e)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const e=this.bones[t];e&&e.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const e=this.bones[t];e&&(e.parent&&e.parent.isBone?(e.matrix.copy(e.parent.matrixWorld).invert(),e.matrix.multiply(e.matrixWorld)):e.matrix.copy(e.matrixWorld),e.matrix.decompose(e.position,e.quaternion,e.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let i=0,r=t.length;i<r;i++){const r=t[i]?t[i].matrixWorld:Ho;Go.multiplyMatrices(r,e[i]),Go.toArray(n,16*i)}null!==i&&(i.needsUpdate=!0)}clone(){return new Vo(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(4*this.bones.length);t=4*Math.ceil(t/4),t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new zo(e,t,t,j,H);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const n=this.bones[e];if(n.name===t)return n}}dispose(){null!==this.boneTexture&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const i=t.bones[n];let r=e[i];void 0===r&&(console.warn("THREE.Skeleton: No bone found with UUID:",i),r=new Bo),this.bones.push(r),this.boneInverses.push((new Mn).fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const r=e[i];t.bones.push(r.uuid);const s=n[i];t.boneInverses.push(s.toArray())}return t}}class ko extends Mi{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Wo=new Mn,Xo=new Mn,jo=[],qo=new qe,Yo=new Mn,Zo=new Ji,Jo=new dn;class Ko extends Ji{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ko(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let t=0;t<n;t++)this.setMatrixAt(t,Yo)}computeBoundingBox(){const t=this.geometry,e=this.count;null===this.boundingBox&&(this.boundingBox=new qe),null===t.boundingBox&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wo),qo.copy(t.boundingBox).applyMatrix4(Wo),this.boundingBox.union(qo)}computeBoundingSphere(){const t=this.geometry,e=this.count;null===this.boundingSphere&&(this.boundingSphere=new dn),null===t.boundingSphere&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wo),Jo.copy(t.boundingSphere).applyMatrix4(Wo),this.boundingSphere.union(Jo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),null!==t.instanceColor&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,null!==t.boundingBox&&(this.boundingBox=t.boundingBox.clone()),null!==t.boundingSphere&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,16*t)}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Zo.geometry=this.geometry,Zo.material=this.material,void 0!==Zo.material&&(null===this.boundingSphere&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(n),!1!==t.ray.intersectsSphere(Jo)))for(let r=0;r<i;r++){this.getMatrixAt(r,Wo),Xo.multiplyMatrices(n,Wo),Zo.matrixWorld=Xo,Zo.raycast(t,jo);for(let t=0,n=jo.length;t<n;t++){const n=jo[t];n.instanceId=r,n.object=this,e.push(n)}jo.length=0}}setColorAt(t,e){null===this.instanceColor&&(this.instanceColor=new ko(new Float32Array(3*this.instanceMatrix.count),3)),e.toArray(this.instanceColor.array,3*t)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,16*t)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}function $o(t,e){return t.z-e.z}function Qo(t,e){return e.z-t.z}class tl{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e){const n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});const r=n[this.index];i.push(r),this.index++,r.start=t.start,r.count=t.count,r.z=e}reset(){this.list.length=0,this.index=0}}const el="batchId",nl=new Mn,il=new Mn,rl=new Mn,sl=new Mn,al=new gr,ol=new qe,ll=new dn,cl=new We,hl=new tl,ul=new Ji,dl=[];function pl(t,e,n=0){const i=e.itemSize;if(t.isInterleavedBufferAttribute||t.array.constructor!==e.array.constructor){const r=t.count;for(let s=0;s<r;s++)for(let r=0;r<i;r++)e.setComponent(s+n,r,t.getComponent(s,r))}else e.array.set(t.array,n*i);e.needsUpdate=!0}class ml extends Ji{get maxGeometryCount(){return this._maxGeometryCount}constructor(t,e,n=2*e,i){super(new Ii,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._drawRanges=[],this._reservedRanges=[],this._visibility=[],this._active=[],this._bounds=[],this._maxGeometryCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._geometryInitialized=!1,this._geometryCount=0,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._visibilityChanged=!0,this._matricesTexture=null,this._initMatricesTexture()}_initMatricesTexture(){let t=Math.sqrt(4*this._maxGeometryCount);t=4*Math.ceil(t/4),t=Math.max(t,4);const e=new Float32Array(t*t*4),n=new zo(e,t,t,j,H);this._matricesTexture=n}_initializeGeometry(t){const e=this.geometry,n=this._maxVertexCount,i=this._maxGeometryCount,r=this._maxIndexCount;if(!1===this._geometryInitialized){for(const i in t.attributes){const r=t.getAttribute(i),{array:s,itemSize:a,normalized:o}=r,l=new s.constructor(n*a),c=new r.constructor(l,a,o);c.setUsage(r.usage),e.setAttribute(i,c)}if(null!==t.getIndex()){const t=n>65536?new Uint32Array(r):new Uint16Array(r);e.setIndex(new Mi(t,1))}const s=i>65536?new Uint32Array(n):new Uint16Array(n);e.setAttribute(el,new Mi(s,1)),this._geometryInitialized=!0}}_validateGeometry(t){if(t.getAttribute(el))throw new Error(`BatchedMesh: Geometry cannot use attribute "${el}"`);const e=this.geometry;if(Boolean(t.getIndex())!==Boolean(e.getIndex()))throw new Error('BatchedMesh: All geometries must consistently have "index".');for(const n in e.attributes){if(n===el)continue;if(!t.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new qe);const t=this._geometryCount,e=this.boundingBox,n=this._active;e.makeEmpty();for(let i=0;i<t;i++)!1!==n[i]&&(this.getMatrixAt(i,nl),this.getBoundingBoxAt(i,ol).applyMatrix4(nl),e.union(ol))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new dn);const t=this._geometryCount,e=this.boundingSphere,n=this._active;e.makeEmpty();for(let i=0;i<t;i++)!1!==n[i]&&(this.getMatrixAt(i,nl),this.getBoundingSphereAt(i,ll).applyMatrix4(nl),e.union(ll))}addGeometry(t,e=-1,n=-1){if(this._initializeGeometry(t),this._validateGeometry(t),this._geometryCount>=this._maxGeometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");const i={vertexStart:-1,vertexCount:-1,indexStart:-1,indexCount:-1};let r=null;const s=this._reservedRanges,a=this._drawRanges,o=this._bounds;0!==this._geometryCount&&(r=s[s.length-1]),i.vertexCount=-1===e?t.getAttribute("position").count:e,i.vertexStart=null===r?0:r.vertexStart+r.vertexCount;const l=t.getIndex(),c=null!==l;if(c&&(i.indexCount=-1===n?l.count:n,i.indexStart=null===r?0:r.indexStart+r.indexCount),-1!==i.indexStart&&i.indexStart+i.indexCount>this._maxIndexCount||i.vertexStart+i.vertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");const h=this._visibility,u=this._active,d=this._matricesTexture,p=this._matricesTexture.image.data;h.push(!0),u.push(!0);const m=this._geometryCount;this._geometryCount++,rl.toArray(p,16*m),d.needsUpdate=!0,s.push(i),a.push({start:c?i.indexStart:i.vertexStart,count:-1}),o.push({boxInitialized:!1,box:new qe,sphereInitialized:!1,sphere:new dn});const f=this.geometry.getAttribute(el);for(let t=0;t<i.vertexCount;t++)f.setX(i.vertexStart+t,m);return f.needsUpdate=!0,this.setGeometryAt(m,t),m}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);const n=this.geometry,i=null!==n.getIndex(),r=n.getIndex(),s=e.getIndex(),a=this._reservedRanges[t];if(i&&s.count>a.indexCount||e.attributes.position.count>a.vertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");const o=a.vertexStart,l=a.vertexCount;for(const t in n.attributes){if(t===el)continue;const i=e.getAttribute(t),r=n.getAttribute(t);pl(i,r,o);const s=i.itemSize;for(let t=i.count,e=l;t<e;t++){const e=o+t;for(let t=0;t<s;t++)r.setComponent(e,t,0)}r.needsUpdate=!0}if(i){const t=a.indexStart;for(let e=0;e<s.count;e++)r.setX(t+e,o+s.getX(e));for(let e=s.count,n=a.indexCount;e<n;e++)r.setX(t+e,o);r.needsUpdate=!0}const c=this._bounds[t];null!==e.boundingBox?(c.box.copy(e.boundingBox),c.boxInitialized=!0):c.boxInitialized=!1,null!==e.boundingSphere?(c.sphere.copy(e.boundingSphere),c.sphereInitialized=!0):c.sphereInitialized=!1;const h=this._drawRanges[t],u=e.getAttribute("position");return h.count=i?s.count:u.count,this._visibilityChanged=!0,t}deleteGeometry(t){const e=this._active;return t>=e.length||!1===e[t]||(e[t]=!1,this._visibilityChanged=!0),this}getBoundingBoxAt(t,e){if(!1===this._active[t])return this;const n=this._bounds[t],i=n.box,r=this.geometry;if(!1===n.boxInitialized){i.makeEmpty();const e=r.index,s=r.attributes.position,a=this._drawRanges[t];for(let t=a.start,n=a.start+a.count;t<n;t++){let n=t;e&&(n=e.getX(n)),i.expandByPoint(cl.fromBufferAttribute(s,n))}n.boxInitialized=!0}return e.copy(i),e}getBoundingSphereAt(t,e){if(!1===this._active[t])return this;const n=this._bounds[t],i=n.sphere,r=this.geometry;if(!1===n.sphereInitialized){i.makeEmpty(),this.getBoundingBoxAt(t,ol),ol.getCenter(i.center);const e=r.index,s=r.attributes.position,a=this._drawRanges[t];let o=0;for(let t=a.start,n=a.start+a.count;t<n;t++){let n=t;e&&(n=e.getX(n)),cl.fromBufferAttribute(s,n),o=Math.max(o,i.center.distanceToSquared(cl))}i.radius=Math.sqrt(o),n.sphereInitialized=!0}return e.copy(i),e}setMatrixAt(t,e){const n=this._active,i=this._matricesTexture,r=this._matricesTexture.image.data;return t>=this._geometryCount||!1===n[t]||(e.toArray(r,16*t),i.needsUpdate=!0),this}getMatrixAt(t,e){const n=this._active,i=this._matricesTexture.image.data;return t>=this._geometryCount||!1===n[t]?null:e.fromArray(i,16*t)}setVisibleAt(t,e){const n=this._visibility,i=this._active;return t>=this._geometryCount||!1===i[t]||n[t]===e||(n[t]=e,this._visibilityChanged=!0),this}getVisibleAt(t){const e=this._visibility,n=this._active;return!(t>=this._geometryCount||!1===n[t])&&e[t]}raycast(t,e){const n=this._visibility,i=this._active,r=this._drawRanges,s=this._geometryCount,a=this.matrixWorld,o=this.geometry;ul.material=this.material,ul.geometry.index=o.index,ul.geometry.attributes=o.attributes,null===ul.geometry.boundingBox&&(ul.geometry.boundingBox=new qe),null===ul.geometry.boundingSphere&&(ul.geometry.boundingSphere=new dn);for(let o=0;o<s;o++){if(!n[o]||!i[o])continue;const s=r[o];ul.geometry.setDrawRange(s.start,s.count),this.getMatrixAt(o,ul.matrixWorld).premultiply(a),this.getBoundingBoxAt(o,ul.geometry.boundingBox),this.getBoundingSphereAt(o,ul.geometry.boundingSphere),ul.raycast(t,dl);for(let t=0,n=dl.length;t<n;t++){const n=dl[t];n.object=this,n.batchId=o,e.push(n)}dl.length=0}ul.material=null,ul.geometry.index=null,ul.geometry.attributes={},ul.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=null!==t.boundingBox?t.boundingBox.clone():null,this.boundingSphere=null!==t.boundingSphere?t.boundingSphere.clone():null,this._drawRanges=t._drawRanges.map((t=>({...t}))),this._reservedRanges=t._reservedRanges.map((t=>({...t}))),this._visibility=t._visibility.slice(),this._active=t._active.slice(),this._bounds=t._bounds.map((t=>({boxInitialized:t.boxInitialized,box:t.box.clone(),sphereInitialized:t.sphereInitialized,sphere:t.sphere.clone()}))),this._maxGeometryCount=t._maxGeometryCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._geometryCount=t._geometryCount,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.slice(),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this}onBeforeRender(t,e,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const s=i.getIndex(),a=null===s?1:s.array.BYTES_PER_ELEMENT,o=this._visibility,l=this._multiDrawStarts,c=this._multiDrawCounts,h=this._drawRanges,u=this.perObjectFrustumCulled;u&&(sl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),al.setFromProjectionMatrix(sl,t.isWebGPURenderer?Qt:$t));let d=0;if(this.sortObjects){il.copy(this.matrixWorld).invert(),cl.setFromMatrixPosition(n.matrixWorld).applyMatrix4(il);for(let t=0,e=o.length;t<e;t++)if(o[t]){this.getMatrixAt(t,nl),this.getBoundingSphereAt(t,ll).applyMatrix4(nl);let e=!1;if(u&&(e=!al.intersectsSphere(ll)),!e){const e=cl.distanceTo(ll.center);hl.push(h[t],e)}}const t=hl.list,e=this.customSort;null===e?t.sort(r.transparent?Qo:$o):e.call(this,t,n);for(let e=0,n=t.length;e<n;e++){const n=t[e];l[d]=n.start*a,c[d]=n.count,d++}hl.reset()}else for(let t=0,e=o.length;t<e;t++)if(o[t]){let e=!1;if(u&&(this.getMatrixAt(t,nl),this.getBoundingSphereAt(t,ll).applyMatrix4(nl),e=!al.intersectsSphere(ll)),!e){const e=h[t];l[d]=e.start*a,c[d]=e.count,d++}}this._multiDrawCount=d,this._visibilityChanged=!1}onBeforeShadow(t,e,n,i,r,s){this.onBeforeRender(t,null,i,r,s)}}class fl extends di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ci(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const gl=new We,_l=new We,vl=new Mn,xl=new yn,yl=new dn;class Ml extends jn{constructor(t=new Ii,e=new fl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(null===t.index){const e=t.attributes.position,n=[0];for(let t=1,i=e.count;t<i;t++)gl.fromBufferAttribute(e,t-1),_l.fromBufferAttribute(e,t),n[t]=n[t-1],n[t]+=gl.distanceTo(_l);t.setAttribute("lineDistance",new Ti(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,s=n.drawRange;if(null===n.boundingSphere&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(i),yl.radius+=r,!1===t.ray.intersectsSphere(yl))return;vl.copy(i).invert(),xl.copy(t.ray).applyMatrix4(vl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=new We,c=new We,h=new We,u=new We,d=this.isLineSegments?2:1,p=n.index,m=n.attributes.position;if(null!==p){for(let n=Math.max(0,s.start),i=Math.min(p.count,s.start+s.count)-1;n<i;n+=d){const i=p.getX(n),r=p.getX(n+1);l.fromBufferAttribute(m,i),c.fromBufferAttribute(m,r);if(xl.distanceSqToSegment(l,c,u,h)>o)continue;u.applyMatrix4(this.matrixWorld);const s=t.ray.origin.distanceTo(u);s<t.near||s>t.far||e.push({distance:s,point:h.clone().applyMatrix4(this.matrixWorld),index:n,face:null,faceIndex:null,object:this})}}else{for(let n=Math.max(0,s.start),i=Math.min(m.count,s.start+s.count)-1;n<i;n+=d){l.fromBufferAttribute(m,n),c.fromBufferAttribute(m,n+1);if(xl.distanceSqToSegment(l,c,u,h)>o)continue;u.applyMatrix4(this.matrixWorld);const i=t.ray.origin.distanceTo(u);i<t.near||i>t.far||e.push({distance:i,point:h.clone().applyMatrix4(this.matrixWorld),index:n,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){const n=t[e[0]];if(void 0!==n){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let t=0,e=n.length;t<e;t++){const e=n[t].name||String(t);this.morphTargetInfluences.push(0),this.morphTargetDictionary[e]=t}}}}}const Sl=new We,bl=new We;class Tl extends Ml{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(null===t.index){const e=t.attributes.position,n=[];for(let t=0,i=e.count;t<i;t+=2)Sl.fromBufferAttribute(e,t),bl.fromBufferAttribute(e,t+1),n[t]=0===t?0:n[t-1],n[t+1]=n[t]+Sl.distanceTo(bl);t.setAttribute("lineDistance",new Ti(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class El extends Ml{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class wl extends di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ci(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Al=new Mn,Rl=new yn,Cl=new dn,Ll=new We;class Pl extends jn{constructor(t=new Ii,e=new wl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,s=n.drawRange;if(null===n.boundingSphere&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(i),Cl.radius+=r,!1===t.ray.intersectsSphere(Cl))return;Al.copy(i).invert(),Rl.copy(t.ray).applyMatrix4(Al);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=n.index,c=n.attributes.position;if(null!==l){for(let n=Math.max(0,s.start),r=Math.min(l.count,s.start+s.count);n<r;n++){const r=l.getX(n);Ll.fromBufferAttribute(c,r),Il(Ll,r,o,i,t,e,this)}}else{for(let n=Math.max(0,s.start),r=Math.min(c.count,s.start+s.count);n<r;n++)Ll.fromBufferAttribute(c,n),Il(Ll,n,o,i,t,e,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){const n=t[e[0]];if(void 0!==n){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let t=0,e=n.length;t<e;t++){const e=n[t].name||String(t);this.morphTargetInfluences.push(0),this.morphTargetDictionary[e]=t}}}}}function Il(t,e,n,i,r,s,a){const o=Rl.distanceSqToPoint(t);if(o<n){const n=new We;Rl.closestPointToPoint(t,n),n.applyMatrix4(i);const l=r.ray.origin.distanceTo(n);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:n,index:e,face:null,object:a})}}class Ul extends Fe{constructor(t,e,n,i,r,s,a,o,l,c,h,u){super(null,s,a,o,l,c,i,r,h,u),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}}class Dl{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let s=1;s<=t;s++)n=this.getPoint(s/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let s;s=e||t*n[r-1];let a,o=0,l=r-1;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),a=n[i]-s,a<0)o=i+1;else{if(!(a>0)){l=i;break}l=i-1}if(i=l,n[i]===s)return i/(r-1);const c=n[i];return(i+(s-c)/(n[i+1]-c))/(r-1)}getTangent(t,e){const n=1e-4;let i=t-n,r=t+n;i<0&&(i=0),r>1&&(r=1);const s=this.getPoint(i),a=this.getPoint(r),o=e||(s.isVector2?new me:new We);return o.copy(a).sub(s).normalize(),o}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new We,i=[],r=[],s=[],a=new We,o=new Mn;for(let e=0;e<=t;e++){const n=e/t;i[e]=this.getTangentAt(n,new We)}r[0]=new We,s[0]=new We;let l=Number.MAX_VALUE;const c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);c<=l&&(l=c,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),s[0].crossVectors(i[0],r[0]);for(let e=1;e<=t;e++){if(r[e]=r[e-1].clone(),s[e]=s[e-1].clone(),a.crossVectors(i[e-1],i[e]),a.length()>Number.EPSILON){a.normalize();const t=Math.acos(ae(i[e-1].dot(i[e]),-1,1));r[e].applyMatrix4(o.makeRotationAxis(a,t))}s[e].crossVectors(i[e],r[e])}if(!0===e){let e=Math.acos(ae(r[0].dot(r[t]),-1,1));e/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(e=-e);for(let n=1;n<=t;n++)r[n].applyMatrix4(o.makeRotationAxis(i[n],e*n)),s[n].crossVectors(i[n],r[n])}return{tangents:i,normals:r,binormals:s}}clone(){return(new this.constructor).copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Nl extends Dl{constructor(t=0,e=0,n=1,i=1,r=0,s=2*Math.PI,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=a,this.aRotation=o}getPoint(t,e){const n=e||new me,i=2*Math.PI;let r=this.aEndAngle-this.aStartAngle;const s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(r=s?0:i),!0!==this.aClockwise||s||(r===i?r=-i:r-=i);const a=this.aStartAngle+t*r;let o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(0!==this.aRotation){const t=Math.cos(this.aRotation),e=Math.sin(this.aRotation),n=o-this.aX,i=l-this.aY;o=n*t-i*e+this.aX,l=n*e+i*t+this.aY}return n.set(o,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ol extends Nl{constructor(t,e,n,i,r,s){super(t,e,n,n,i,r,s),this.isArcCurve=!0,this.type="ArcCurve"}}function Fl(){let t=0,e=0,n=0,i=0;function r(r,s,a,o){t=r,e=a,n=-3*r+3*s-2*a-o,i=2*r-2*s+a+o}return{initCatmullRom:function(t,e,n,i,s){r(e,n,s*(n-t),s*(i-e))},initNonuniformCatmullRom:function(t,e,n,i,s,a,o){let l=(e-t)/s-(n-t)/(s+a)+(n-e)/a,c=(n-e)/a-(i-e)/(a+o)+(i-n)/o;l*=a,c*=a,r(e,n,l,c)},calc:function(r){const s=r*r;return t+e*r+n*s+i*(s*r)}}}const Bl=new We,zl=new Fl,Gl=new Fl,Hl=new Fl;class Vl extends Dl{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new We){const n=e,i=this.points,r=i.length,s=(r-(this.closed?0:1))*t;let a,o,l=Math.floor(s),c=s-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:0===c&&l===r-1&&(l=r-2,c=1),this.closed||l>0?a=i[(l-1)%r]:(Bl.subVectors(i[0],i[1]).add(i[0]),a=Bl);const h=i[l%r],u=i[(l+1)%r];if(this.closed||l+2<r?o=i[(l+2)%r]:(Bl.subVectors(i[r-1],i[r-2]).add(i[r-1]),o=Bl),"centripetal"===this.curveType||"chordal"===this.curveType){const t="chordal"===this.curveType?.5:.25;let e=Math.pow(a.distanceToSquared(h),t),n=Math.pow(h.distanceToSquared(u),t),i=Math.pow(u.distanceToSquared(o),t);n<1e-4&&(n=1),e<1e-4&&(e=n),i<1e-4&&(i=n),zl.initNonuniformCatmullRom(a.x,h.x,u.x,o.x,e,n,i),Gl.initNonuniformCatmullRom(a.y,h.y,u.y,o.y,e,n,i),Hl.initNonuniformCatmullRom(a.z,h.z,u.z,o.z,e,n,i)}else"catmullrom"===this.curveType&&(zl.initCatmullRom(a.x,h.x,u.x,o.x,this.tension),Gl.initCatmullRom(a.y,h.y,u.y,o.y,this.tension),Hl.initCatmullRom(a.z,h.z,u.z,o.z,this.tension));return n.set(zl.calc(c),Gl.calc(c),Hl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push((new We).fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function kl(t,e,n,i,r){const s=.5*(i-e),a=.5*(r-n),o=t*t;return(2*n-2*i+s+a)*(t*o)+(-3*n+3*i-2*s-a)*o+s*t+n}function Wl(t,e,n,i){return function(t,e){const n=1-t;return n*n*e}(t,e)+function(t,e){return 2*(1-t)*t*e}(t,n)+function(t,e){return t*t*e}(t,i)}function Xl(t,e,n,i,r){return function(t,e){const n=1-t;return n*n*n*e}(t,e)+function(t,e){const n=1-t;return 3*n*n*t*e}(t,n)+function(t,e){return 3*(1-t)*t*t*e}(t,i)+function(t,e){return t*t*t*e}(t,r)}class jl extends Dl{constructor(t=new me,e=new me,n=new me,i=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new me){const n=e,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(Xl(t,i.x,r.x,s.x,a.x),Xl(t,i.y,r.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ql extends Dl{constructor(t=new We,e=new We,n=new We,i=new We){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new We){const n=e,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return n.set(Xl(t,i.x,r.x,s.x,a.x),Xl(t,i.y,r.y,s.y,a.y),Xl(t,i.z,r.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yl extends Dl{constructor(t=new me,e=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new me){const n=e;return 1===t?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new me){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zl extends Dl{constructor(t=new We,e=new We){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new We){const n=e;return 1===t?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new We){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jl extends Dl{constructor(t=new me,e=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new me){const n=e,i=this.v0,r=this.v1,s=this.v2;return n.set(Wl(t,i.x,r.x,s.x),Wl(t,i.y,r.y,s.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kl extends Dl{constructor(t=new We,e=new We,n=new We){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new We){const n=e,i=this.v0,r=this.v1,s=this.v2;return n.set(Wl(t,i.x,r.x,s.x),Wl(t,i.y,r.y,s.y),Wl(t,i.z,r.z,s.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $l extends Dl{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new me){const n=e,i=this.points,r=(i.length-1)*t,s=Math.floor(r),a=r-s,o=i[0===s?s:s-1],l=i[s],c=i[s>i.length-2?i.length-1:s+1],h=i[s>i.length-3?i.length-1:s+2];return n.set(kl(a,o.x,l.x,c.x,h.x),kl(a,o.y,l.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const n=t.points[e];this.points.push((new me).fromArray(n))}return this}}var Ql=Object.freeze({__proto__:null,ArcCurve:Ol,CatmullRomCurve3:Vl,CubicBezierCurve:jl,CubicBezierCurve3:ql,EllipseCurve:Nl,LineCurve:Yl,LineCurve3:Zl,QuadraticBezierCurve:Jl,QuadraticBezierCurve3:Kl,SplineCurve:$l});class tc extends Dl{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=!0===t.isVector2?"LineCurve":"LineCurve3";this.curves.push(new Ql[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const t=i[r]-n,s=this.curves[r],a=s.getLength(),o=0===a?0:1-t/a;return s.getPointAt(o,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const s=r[i],a=s.isEllipseCurve?2*t:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?t*s.points.length:t,o=s.getPoints(a);for(let t=0;t<o.length;t++){const i=o[t];n&&n.equals(i)||(e.push(i),n=i)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const n=t.curves[e];this.curves.push((new Ql[n.type]).fromJSON(n))}return this}}class ec extends tc{constructor(t){super(),this.type="Path",this.currentPoint=new me,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Yl(this.currentPoint.clone(),new me(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Jl(this.currentPoint.clone(),new me(t,e),new me(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,s){const a=new jl(this.currentPoint.clone(),new me(t,e),new me(n,i),new me(r,s));return this.curves.push(a),this.currentPoint.set(r,s),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new $l(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,s){const a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+a,e+o,n,i,r,s),this}absarc(t,e,n,i,r,s){return this.absellipse(t,e,n,n,i,r,s),this}ellipse(t,e,n,i,r,s,a,o){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,i,r,s,a,o),this}absellipse(t,e,n,i,r,s,a,o){const l=new Nl(t,e,n,i,r,s,a,o);if(this.curves.length>0){const t=l.getPoint(0);t.equals(this.currentPoint)||this.lineTo(t.x,t.y)}this.curves.push(l);const c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class nc extends Ii{constructor(t=[new me(0,-.5),new me(.5,0),new me(0,.5)],e=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ae(i,0,2*Math.PI);const r=[],s=[],a=[],o=[],l=[],c=1/e,h=new We,u=new me,d=new We,p=new We,m=new We;let f=0,g=0;for(let e=0;e<=t.length-1;e++)switch(e){case 0:f=t[e+1].x-t[e].x,g=t[e+1].y-t[e].y,d.x=1*g,d.y=-f,d.z=0*g,m.copy(d),d.normalize(),o.push(d.x,d.y,d.z);break;case t.length-1:o.push(m.x,m.y,m.z);break;default:f=t[e+1].x-t[e].x,g=t[e+1].y-t[e].y,d.x=1*g,d.y=-f,d.z=0*g,p.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),o.push(d.x,d.y,d.z),m.copy(p)}for(let r=0;r<=e;r++){const d=n+r*c*i,p=Math.sin(d),m=Math.cos(d);for(let n=0;n<=t.length-1;n++){h.x=t[n].x*p,h.y=t[n].y,h.z=t[n].x*m,s.push(h.x,h.y,h.z),u.x=r/e,u.y=n/(t.length-1),a.push(u.x,u.y);const i=o[3*n+0]*p,c=o[3*n+1],d=o[3*n+0]*m;l.push(i,c,d)}}for(let n=0;n<e;n++)for(let e=0;e<t.length-1;e++){const i=e+n*t.length,s=i,a=i+t.length,o=i+t.length+1,l=i+1;r.push(s,a,l),r.push(o,l,a)}this.setIndex(r),this.setAttribute("position",new Ti(s,3)),this.setAttribute("uv",new Ti(a,2)),this.setAttribute("normal",new Ti(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nc(t.points,t.segments,t.phiStart,t.phiLength)}}class ic extends nc{constructor(t=1,e=1,n=4,i=8){const r=new ec;r.absarc(0,-e/2,t,1.5*Math.PI,0),r.absarc(0,e/2,t,0,.5*Math.PI),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new ic(t.radius,t.length,t.capSegments,t.radialSegments)}}class rc extends Ii{constructor(t=1,e=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],s=[],a=[],o=[],l=new We,c=new me;s.push(0,0,0),a.push(0,0,1),o.push(.5,.5);for(let r=0,h=3;r<=e;r++,h+=3){const u=n+r/e*i;l.x=t*Math.cos(u),l.y=t*Math.sin(u),s.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(s[h]/t+1)/2,c.y=(s[h+1]/t+1)/2,o.push(c.x,c.y)}for(let t=1;t<=e;t++)r.push(t,t+1,0);this.setIndex(r),this.setAttribute("position",new Ti(s,3)),this.setAttribute("normal",new Ti(a,3)),this.setAttribute("uv",new Ti(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class sc extends Ii{constructor(t=1,e=1,n=1,i=32,r=1,s=!1,a=0,o=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o};const l=this;i=Math.floor(i),r=Math.floor(r);const c=[],h=[],u=[],d=[];let p=0;const m=[],f=n/2;let g=0;function _(n){const r=p,s=new me,m=new We;let _=0;const v=!0===n?t:e,x=!0===n?1:-1;for(let t=1;t<=i;t++)h.push(0,f*x,0),u.push(0,x,0),d.push(.5,.5),p++;const y=p;for(let t=0;t<=i;t++){const e=t/i*o+a,n=Math.cos(e),r=Math.sin(e);m.x=v*r,m.y=f*x,m.z=v*n,h.push(m.x,m.y,m.z),u.push(0,x,0),s.x=.5*n+.5,s.y=.5*r*x+.5,d.push(s.x,s.y),p++}for(let t=0;t<i;t++){const e=r+t,i=y+t;!0===n?c.push(i,i+1,e):c.push(i+1,i,e),_+=3}l.addGroup(g,_,!0===n?1:2),g+=_}!function(){const s=new We,_=new We;let v=0;const x=(e-t)/n;for(let l=0;l<=r;l++){const c=[],g=l/r,v=g*(e-t)+t;for(let t=0;t<=i;t++){const e=t/i,r=e*o+a,l=Math.sin(r),m=Math.cos(r);_.x=v*l,_.y=-g*n+f,_.z=v*m,h.push(_.x,_.y,_.z),s.set(l,x,m).normalize(),u.push(s.x,s.y,s.z),d.push(e,1-g),c.push(p++)}m.push(c)}for(let t=0;t<i;t++)for(let e=0;e<r;e++){const n=m[e][t],i=m[e+1][t],r=m[e+1][t+1],s=m[e][t+1];c.push(n,i,s),c.push(i,r,s),v+=6}l.addGroup(g,v,0),g+=v}(),!1===s&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new Ti(h,3)),this.setAttribute("normal",new Ti(u,3)),this.setAttribute("uv",new Ti(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sc(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ac extends sc{constructor(t=1,e=1,n=32,i=1,r=!1,s=0,a=2*Math.PI){super(0,t,e,n,i,r,s,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:s,thetaLength:a}}static fromJSON(t){return new ac(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class oc extends Ii{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],s=[];function a(t,e,n,i){const r=i+1,s=[];for(let i=0;i<=r;i++){s[i]=[];const a=t.clone().lerp(n,i/r),o=e.clone().lerp(n,i/r),l=r-i;for(let t=0;t<=l;t++)s[i][t]=0===t&&i===r?a:a.clone().lerp(o,t/l)}for(let t=0;t<r;t++)for(let e=0;e<2*(r-t)-1;e++){const n=Math.floor(e/2);e%2==0?(o(s[t][n+1]),o(s[t+1][n]),o(s[t][n])):(o(s[t][n+1]),o(s[t+1][n+1]),o(s[t+1][n]))}}function o(t){r.push(t.x,t.y,t.z)}function l(e,n){const i=3*e;n.x=t[i+0],n.y=t[i+1],n.z=t[i+2]}function c(t,e,n,i){i<0&&1===t.x&&(s[e]=t.x-1),0===n.x&&0===n.z&&(s[e]=i/2/Math.PI+.5)}function h(t){return Math.atan2(t.z,-t.x)}!function(t){const n=new We,i=new We,r=new We;for(let s=0;s<e.length;s+=3)l(e[s+0],n),l(e[s+1],i),l(e[s+2],r),a(n,i,r,t)}(i),function(t){const e=new We;for(let n=0;n<r.length;n+=3)e.x=r[n+0],e.y=r[n+1],e.z=r[n+2],e.normalize().multiplyScalar(t),r[n+0]=e.x,r[n+1]=e.y,r[n+2]=e.z}(n),function(){const t=new We;for(let n=0;n<r.length;n+=3){t.x=r[n+0],t.y=r[n+1],t.z=r[n+2];const i=h(t)/2/Math.PI+.5,a=(e=t,Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))/Math.PI+.5);s.push(i,1-a)}var e;(function(){const t=new We,e=new We,n=new We,i=new We,a=new me,o=new me,l=new me;for(let u=0,d=0;u<r.length;u+=9,d+=6){t.set(r[u+0],r[u+1],r[u+2]),e.set(r[u+3],r[u+4],r[u+5]),n.set(r[u+6],r[u+7],r[u+8]),a.set(s[d+0],s[d+1]),o.set(s[d+2],s[d+3]),l.set(s[d+4],s[d+5]),i.copy(t).add(e).add(n).divideScalar(3);const p=h(i);c(a,d+0,t,p),c(o,d+2,e,p),c(l,d+4,n,p)}})(),function(){for(let t=0;t<s.length;t+=6){const e=s[t+0],n=s[t+2],i=s[t+4],r=Math.max(e,n,i),a=Math.min(e,n,i);r>.9&&a<.1&&(e<.2&&(s[t+0]+=1),n<.2&&(s[t+2]+=1),i<.2&&(s[t+4]+=1))}}()}(),this.setAttribute("position",new Ti(r,3)),this.setAttribute("normal",new Ti(r.slice(),3)),this.setAttribute("uv",new Ti(s,2)),0===i?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oc(t.vertices,t.indices,t.radius,t.details)}}class lc extends oc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new lc(t.radius,t.detail)}}const cc=new We,hc=new We,uc=new We,dc=new ri;class pc extends Ii{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},null!==t){const n=4,i=Math.pow(10,n),r=Math.cos(ie*e),s=t.getIndex(),a=t.getAttribute("position"),o=s?s.count:a.count,l=[0,0,0],c=["a","b","c"],h=new Array(3),u={},d=[];for(let t=0;t<o;t+=3){s?(l[0]=s.getX(t),l[1]=s.getX(t+1),l[2]=s.getX(t+2)):(l[0]=t,l[1]=t+1,l[2]=t+2);const{a:e,b:n,c:o}=dc;if(e.fromBufferAttribute(a,l[0]),n.fromBufferAttribute(a,l[1]),o.fromBufferAttribute(a,l[2]),dc.getNormal(uc),h[0]=`${Math.round(e.x*i)},${Math.round(e.y*i)},${Math.round(e.z*i)}`,h[1]=`${Math.round(n.x*i)},${Math.round(n.y*i)},${Math.round(n.z*i)}`,h[2]=`${Math.round(o.x*i)},${Math.round(o.y*i)},${Math.round(o.z*i)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let t=0;t<3;t++){const e=(t+1)%3,n=h[t],i=h[e],s=dc[c[t]],a=dc[c[e]],o=`${n}_${i}`,p=`${i}_${n}`;p in u&&u[p]?(uc.dot(u[p].normal)<=r&&(d.push(s.x,s.y,s.z),d.push(a.x,a.y,a.z)),u[p]=null):o in u||(u[o]={index0:l[t],index1:l[e],normal:uc.clone()})}}for(const t in u)if(u[t]){const{index0:e,index1:n}=u[t];cc.fromBufferAttribute(a,e),hc.fromBufferAttribute(a,n),d.push(cc.x,cc.y,cc.z),d.push(hc.x,hc.y,hc.z)}this.setAttribute("position",new Ti(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class mc extends ec{constructor(t){super(t),this.uuid=se(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const n=t.holes[e];this.holes.push((new ec).fromJSON(n))}return this}}const fc=function(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let s=gc(t,0,r,n,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(i&&(s=function(t,e,n,i){const r=[];let s,a,o,l,c;for(s=0,a=e.length;s<a;s++)o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,c=gc(t,o,l,i,!1),c===c.next&&(c.steiner=!0),r.push(Ac(c));for(r.sort(bc),s=0;s<r.length;s++)n=Tc(r[s],n);return n}(t,e,s,n)),t.length>80*n){o=c=t[0],l=h=t[1];for(let e=n;e<r;e+=n)u=t[e],d=t[e+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=0!==p?32767/p:0}return vc(s,a,n,o,l,p,0),a};function gc(t,e,n,i,r){let s,a;if(r===function(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}(t,e,n,i)>0)for(s=e;s<n;s+=i)a=Fc(s,t[s],t[s+1],a);else for(s=n-i;s>=e;s-=i)a=Fc(s,t[s],t[s+1],a);return a&&Pc(a,a.next)&&(Bc(a),a=a.next),a}function _c(t,e){if(!t)return t;e||(e=t);let n,i=t;do{if(n=!1,i.steiner||!Pc(i,i.next)&&0!==Lc(i.prev,i,i.next))i=i.next;else{if(Bc(i),i=e=i.prev,i===i.next)break;n=!0}}while(n||i!==e);return e}function vc(t,e,n,i,r,s,a){if(!t)return;!a&&s&&function(t,e,n,i){let r=t;do{0===r.z&&(r.z=wc(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next}while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,function(t){let e,n,i,r,s,a,o,l,c=1;do{for(n=t,t=null,s=null,a=0;n;){for(a++,i=n,o=0,e=0;e<c&&(o++,i=i.nextZ,i);e++);for(l=c;o>0||l>0&&i;)0!==o&&(0===l||!i||n.z<=i.z)?(r=n,n=n.nextZ,o--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;n=i}s.nextZ=null,c*=2}while(a>1)}(r)}(t,i,r,s);let o,l,c=t;for(;t.prev!==t.next;)if(o=t.prev,l=t.next,s?yc(t,i,r,s):xc(t))e.push(o.i/n|0),e.push(t.i/n|0),e.push(l.i/n|0),Bc(t),t=l.next,c=l.next;else if((t=l)===c){a?1===a?vc(t=Mc(_c(t),e,n),e,n,i,r,s,2):2===a&&Sc(t,e,n,i,r,s):vc(_c(t),e,n,i,r,s,1);break}}function xc(t){const e=t.prev,n=t,i=t.next;if(Lc(e,n,i)>=0)return!1;const r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,h=r<s?r<a?r:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=r>s?r>a?r:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c;let m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&Rc(r,o,s,l,a,c,m.x,m.y)&&Lc(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yc(t,e,n,i){const r=t.prev,s=t,a=t.next;if(Lc(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,f=o>l?o>c?o:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,_=wc(p,m,e,n,i),v=wc(f,g,e,n,i);let x=t.prevZ,y=t.nextZ;for(;x&&x.z>=_&&y&&y.z<=v;){if(x.x>=p&&x.x<=f&&x.y>=m&&x.y<=g&&x!==r&&x!==a&&Rc(o,h,l,u,c,d,x.x,x.y)&&Lc(x.prev,x,x.next)>=0)return!1;if(x=x.prevZ,y.x>=p&&y.x<=f&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&Rc(o,h,l,u,c,d,y.x,y.y)&&Lc(y.prev,y,y.next)>=0)return!1;y=y.nextZ}for(;x&&x.z>=_;){if(x.x>=p&&x.x<=f&&x.y>=m&&x.y<=g&&x!==r&&x!==a&&Rc(o,h,l,u,c,d,x.x,x.y)&&Lc(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=v;){if(y.x>=p&&y.x<=f&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&Rc(o,h,l,u,c,d,y.x,y.y)&&Lc(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Mc(t,e,n){let i=t;do{const r=i.prev,s=i.next.next;!Pc(r,s)&&Ic(r,i,i.next,s)&&Nc(r,s)&&Nc(s,r)&&(e.push(r.i/n|0),e.push(i.i/n|0),e.push(s.i/n|0),Bc(i),Bc(i.next),i=t=s),i=i.next}while(i!==t);return _c(i)}function Sc(t,e,n,i,r,s){let a=t;do{let t=a.next.next;for(;t!==a.prev;){if(a.i!==t.i&&Cc(a,t)){let o=Oc(a,t);return a=_c(a,a.next),o=_c(o,o.next),vc(a,e,n,i,r,s,0),void vc(o,e,n,i,r,s,0)}t=t.next}a=a.next}while(a!==t)}function bc(t,e){return t.x-e.x}function Tc(t,e){const n=function(t,e){let n,i=e,r=-1/0;const s=t.x,a=t.y;do{if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){const t=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(t<=s&&t>r&&(r=t,n=i.x<i.next.x?i:i.next,t===s))return n}i=i.next}while(i!==e);if(!n)return null;const o=n,l=n.x,c=n.y;let h,u=1/0;i=n;do{s>=i.x&&i.x>=l&&s!==i.x&&Rc(a<c?s:r,a,l,c,a<c?r:s,a,i.x,i.y)&&(h=Math.abs(a-i.y)/(s-i.x),Nc(i,t)&&(h<u||h===u&&(i.x>n.x||i.x===n.x&&Ec(n,i)))&&(n=i,u=h)),i=i.next}while(i!==o);return n}(t,e);if(!n)return e;const i=Oc(n,t);return _c(i,i.next),_c(n,n.next)}function Ec(t,e){return Lc(t.prev,t,e.prev)<0&&Lc(e.next,t,t.next)<0}function wc(t,e,n,i,r){return(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*r|0)|t<<8))|t<<4))|t<<2))|t<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Ac(t){let e=t,n=t;do{(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next}while(e!==t);return n}function Rc(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function Cc(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!function(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Ic(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}(t,e)&&(Nc(t,e)&&Nc(e,t)&&function(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do{n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next}while(n!==t);return i}(t,e)&&(Lc(t.prev,t,e.prev)||Lc(t,e.prev,e))||Pc(t,e)&&Lc(t.prev,t,t.next)>0&&Lc(e.prev,e,e.next)>0)}function Lc(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Pc(t,e){return t.x===e.x&&t.y===e.y}function Ic(t,e,n,i){const r=Dc(Lc(t,e,n)),s=Dc(Lc(t,e,i)),a=Dc(Lc(n,i,t)),o=Dc(Lc(n,i,e));return r!==s&&a!==o||(!(0!==r||!Uc(t,n,e))||(!(0!==s||!Uc(t,i,e))||(!(0!==a||!Uc(n,t,i))||!(0!==o||!Uc(n,e,i)))))}function Uc(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Dc(t){return t>0?1:t<0?-1:0}function Nc(t,e){return Lc(t.prev,t,t.next)<0?Lc(t,e,t.next)>=0&&Lc(t,t.prev,e)>=0:Lc(t,e,t.prev)<0||Lc(t,t.next,e)<0}function Oc(t,e){const n=new zc(t.i,t.x,t.y),i=new zc(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function Fc(t,e,n,i){const r=new zc(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Bc(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function zc(t,e,n){this.i=t,this.x=e,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}class Gc{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return.5*n}static isClockWise(t){return Gc.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Hc(t),Vc(n,t);let s=t.length;e.forEach(Hc);for(let t=0;t<e.length;t++)i.push(s),s+=e[t].length,Vc(n,e[t]);const a=fc(n,i);for(let t=0;t<a.length;t+=3)r.push(a.slice(t,t+3));return r}}function Hc(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function Vc(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class kc extends Ii{constructor(t=new mc([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let e=0,n=t.length;e<n;e++){s(t[e])}function s(t){const s=[],a=void 0!==e.curveSegments?e.curveSegments:12,o=void 0!==e.steps?e.steps:1,l=void 0!==e.depth?e.depth:1;let c=void 0===e.bevelEnabled||e.bevelEnabled,h=void 0!==e.bevelThickness?e.bevelThickness:.2,u=void 0!==e.bevelSize?e.bevelSize:h-.1,d=void 0!==e.bevelOffset?e.bevelOffset:0,p=void 0!==e.bevelSegments?e.bevelSegments:3;const m=e.extrudePath,f=void 0!==e.UVGenerator?e.UVGenerator:Wc;let g,_,v,x,y,M=!1;m&&(g=m.getSpacedPoints(o),M=!0,c=!1,_=m.computeFrenetFrames(o,!1),v=new We,x=new We,y=new We),c||(p=0,h=0,u=0,d=0);const S=t.extractPoints(a);let b=S.shape;const T=S.holes;if(!Gc.isClockWise(b)){b=b.reverse();for(let t=0,e=T.length;t<e;t++){const e=T[t];Gc.isClockWise(e)&&(T[t]=e.reverse())}}const E=Gc.triangulateShape(b,T),w=b;for(let t=0,e=T.length;t<e;t++){const e=T[t];b=b.concat(e)}function A(t,e,n){return e||console.error("THREE.ExtrudeGeometry: vec does not exist"),t.clone().addScaledVector(e,n)}const R=b.length,C=E.length;function L(t,e,n){let i,r,s;const a=t.x-e.x,o=t.y-e.y,l=n.x-t.x,c=n.y-t.y,h=a*a+o*o,u=a*c-o*l;if(Math.abs(u)>Number.EPSILON){const u=Math.sqrt(h),d=Math.sqrt(l*l+c*c),p=e.x-o/u,m=e.y+a/u,f=((n.x-c/d-p)*c-(n.y+l/d-m)*l)/(a*c-o*l);i=p+a*f-t.x,r=m+o*f-t.y;const g=i*i+r*r;if(g<=2)return new me(i,r);s=Math.sqrt(g/2)}else{let t=!1;a>Number.EPSILON?l>Number.EPSILON&&(t=!0):a<-Number.EPSILON?l<-Number.EPSILON&&(t=!0):Math.sign(o)===Math.sign(c)&&(t=!0),t?(i=-o,r=a,s=Math.sqrt(h)):(i=a,r=o,s=Math.sqrt(h/2))}return new me(i/s,r/s)}const P=[];for(let t=0,e=w.length,n=e-1,i=t+1;t<e;t++,n++,i++)n===e&&(n=0),i===e&&(i=0),P[t]=L(w[t],w[n],w[i]);const I=[];let U,D=P.concat();for(let t=0,e=T.length;t<e;t++){const e=T[t];U=[];for(let t=0,n=e.length,i=n-1,r=t+1;t<n;t++,i++,r++)i===n&&(i=0),r===n&&(r=0),U[t]=L(e[t],e[i],e[r]);I.push(U),D=D.concat(U)}for(let t=0;t<p;t++){const e=t/p,n=h*Math.cos(e*Math.PI/2),i=u*Math.sin(e*Math.PI/2)+d;for(let t=0,e=w.length;t<e;t++){const e=A(w[t],P[t],i);F(e.x,e.y,-n)}for(let t=0,e=T.length;t<e;t++){const e=T[t];U=I[t];for(let t=0,r=e.length;t<r;t++){const r=A(e[t],U[t],i);F(r.x,r.y,-n)}}}const N=u+d;for(let t=0;t<R;t++){const e=c?A(b[t],D[t],N):b[t];M?(x.copy(_.normals[0]).multiplyScalar(e.x),v.copy(_.binormals[0]).multiplyScalar(e.y),y.copy(g[0]).add(x).add(v),F(y.x,y.y,y.z)):F(e.x,e.y,0)}for(let t=1;t<=o;t++)for(let e=0;e<R;e++){const n=c?A(b[e],D[e],N):b[e];M?(x.copy(_.normals[t]).multiplyScalar(n.x),v.copy(_.binormals[t]).multiplyScalar(n.y),y.copy(g[t]).add(x).add(v),F(y.x,y.y,y.z)):F(n.x,n.y,l/o*t)}for(let t=p-1;t>=0;t--){const e=t/p,n=h*Math.cos(e*Math.PI/2),i=u*Math.sin(e*Math.PI/2)+d;for(let t=0,e=w.length;t<e;t++){const e=A(w[t],P[t],i);F(e.x,e.y,l+n)}for(let t=0,e=T.length;t<e;t++){const e=T[t];U=I[t];for(let t=0,r=e.length;t<r;t++){const r=A(e[t],U[t],i);M?F(r.x,r.y+g[o-1].y,g[o-1].x+n):F(r.x,r.y,l+n)}}}function O(t,e){let n=t.length;for(;--n>=0;){const i=n;let r=n-1;r<0&&(r=t.length-1);for(let t=0,n=o+2*p;t<n;t++){const n=R*t,s=R*(t+1);z(e+i+n,e+r+n,e+r+s,e+i+s)}}}function F(t,e,n){s.push(t),s.push(e),s.push(n)}function B(t,e,r){G(t),G(e),G(r);const s=i.length/3,a=f.generateTopUV(n,i,s-3,s-2,s-1);H(a[0]),H(a[1]),H(a[2])}function z(t,e,r,s){G(t),G(e),G(s),G(e),G(r),G(s);const a=i.length/3,o=f.generateSideWallUV(n,i,a-6,a-3,a-2,a-1);H(o[0]),H(o[1]),H(o[3]),H(o[1]),H(o[2]),H(o[3])}function G(t){i.push(s[3*t+0]),i.push(s[3*t+1]),i.push(s[3*t+2])}function H(t){r.push(t.x),r.push(t.y)}!function(){const t=i.length/3;if(c){let t=0,e=R*t;for(let t=0;t<C;t++){const n=E[t];B(n[2]+e,n[1]+e,n[0]+e)}t=o+2*p,e=R*t;for(let t=0;t<C;t++){const n=E[t];B(n[0]+e,n[1]+e,n[2]+e)}}else{for(let t=0;t<C;t++){const e=E[t];B(e[2],e[1],e[0])}for(let t=0;t<C;t++){const e=E[t];B(e[0]+R*o,e[1]+R*o,e[2]+R*o)}}n.addGroup(t,i.length/3-t,0)}(),function(){const t=i.length/3;let e=0;O(w,e),e+=w.length;for(let t=0,n=T.length;t<n;t++){const n=T[t];O(n,e),e+=n.length}n.addGroup(t,i.length/3-t,1)}()}this.setAttribute("position",new Ti(i,3)),this.setAttribute("uv",new Ti(r,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return function(t,e,n){if(n.shapes=[],Array.isArray(t))for(let e=0,i=t.length;e<i;e++){const i=t[e];n.shapes.push(i.uuid)}else n.shapes.push(t.uuid);n.options=Object.assign({},e),void 0!==e.extrudePath&&(n.options.extrudePath=e.extrudePath.toJSON());return n}(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const r=e[t.shapes[i]];n.push(r)}const i=t.options.extrudePath;return void 0!==i&&(t.options.extrudePath=(new Ql[i.type]).fromJSON(i)),new kc(n,t.options)}}const Wc={generateTopUV:function(t,e,n,i,r){const s=e[3*n],a=e[3*n+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new me(s,a),new me(o,l),new me(c,h)]},generateSideWallUV:function(t,e,n,i,r,s){const a=e[3*n],o=e[3*n+1],l=e[3*n+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],p=e[3*r+1],m=e[3*r+2],f=e[3*s],g=e[3*s+1],_=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-u),new me(d,1-m),new me(f,1-_)]:[new me(o,1-l),new me(h,1-u),new me(p,1-m),new me(g,1-_)]}};class Xc extends oc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xc(t.radius,t.detail)}}class jc extends oc{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new jc(t.radius,t.detail)}}class qc extends Ii{constructor(t=.5,e=1,n=32,i=1,r=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:s},n=Math.max(3,n);const a=[],o=[],l=[],c=[];let h=t;const u=(e-t)/(i=Math.max(1,i)),d=new We,p=new me;for(let t=0;t<=i;t++){for(let t=0;t<=n;t++){const i=r+t/n*s;d.x=h*Math.cos(i),d.y=h*Math.sin(i),o.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,c.push(p.x,p.y)}h+=u}for(let t=0;t<i;t++){const e=t*(n+1);for(let t=0;t<n;t++){const i=t+e,r=i,s=i+n+1,o=i+n+2,l=i+1;a.push(r,s,l),a.push(s,o,l)}}this.setIndex(a),this.setAttribute("position",new Ti(o,3)),this.setAttribute("normal",new Ti(l,3)),this.setAttribute("uv",new Ti(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Yc extends Ii{constructor(t=new mc([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],s=[];let a=0,o=0;if(!1===Array.isArray(t))l(t);else for(let e=0;e<t.length;e++)l(t[e]),this.addGroup(a,o,e),a+=o,o=0;function l(t){const a=i.length/3,l=t.extractPoints(e);let c=l.shape;const h=l.holes;!1===Gc.isClockWise(c)&&(c=c.reverse());for(let t=0,e=h.length;t<e;t++){const e=h[t];!0===Gc.isClockWise(e)&&(h[t]=e.reverse())}const u=Gc.triangulateShape(c,h);for(let t=0,e=h.length;t<e;t++){const e=h[t];c=c.concat(e)}for(let t=0,e=c.length;t<e;t++){const e=c[t];i.push(e.x,e.y,0),r.push(0,0,1),s.push(e.x,e.y)}for(let t=0,e=u.length;t<e;t++){const e=u[t],i=e[0]+a,r=e[1]+a,s=e[2]+a;n.push(i,r,s),o+=3}}this.setIndex(n),this.setAttribute("position",new Ti(i,3)),this.setAttribute("normal",new Ti(r,3)),this.setAttribute("uv",new Ti(s,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return function(t,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){const i=t[n];e.shapes.push(i.uuid)}else e.shapes.push(t.uuid);return e}(this.parameters.shapes,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const r=e[t.shapes[i]];n.push(r)}return new Yc(n,t.curveSegments)}}class Zc extends Ii{constructor(t=1,e=32,n=16,i=0,r=2*Math.PI,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:s,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const o=Math.min(s+a,Math.PI);let l=0;const c=[],h=new We,u=new We,d=[],p=[],m=[],f=[];for(let d=0;d<=n;d++){const g=[],_=d/n;let v=0;0===d&&0===s?v=.5/e:d===n&&o===Math.PI&&(v=-.5/e);for(let n=0;n<=e;n++){const o=n/e;h.x=-t*Math.cos(i+o*r)*Math.sin(s+_*a),h.y=t*Math.cos(s+_*a),h.z=t*Math.sin(i+o*r)*Math.sin(s+_*a),p.push(h.x,h.y,h.z),u.copy(h).normalize(),m.push(u.x,u.y,u.z),f.push(o+v,1-_),g.push(l++)}c.push(g)}for(let t=0;t<n;t++)for(let i=0;i<e;i++){const e=c[t][i+1],r=c[t][i],a=c[t+1][i],l=c[t+1][i+1];(0!==t||s>0)&&d.push(e,r,l),(t!==n-1||o<Math.PI)&&d.push(r,a,l)}this.setIndex(d),this.setAttribute("position",new Ti(p,3)),this.setAttribute("normal",new Ti(m,3)),this.setAttribute("uv",new Ti(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Jc extends oc{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Jc(t.radius,t.detail)}}class Kc extends Ii{constructor(t=1,e=.4,n=12,i=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const s=[],a=[],o=[],l=[],c=new We,h=new We,u=new We;for(let s=0;s<=n;s++)for(let d=0;d<=i;d++){const p=d/i*r,m=s/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(p),h.y=(t+e*Math.cos(m))*Math.sin(p),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),c.x=t*Math.cos(p),c.y=t*Math.sin(p),u.subVectors(h,c).normalize(),o.push(u.x,u.y,u.z),l.push(d/i),l.push(s/n)}for(let t=1;t<=n;t++)for(let e=1;e<=i;e++){const n=(i+1)*t+e-1,r=(i+1)*(t-1)+e-1,a=(i+1)*(t-1)+e,o=(i+1)*t+e;s.push(n,r,o),s.push(r,a,o)}this.setIndex(s),this.setAttribute("position",new Ti(a,3)),this.setAttribute("normal",new Ti(o,3)),this.setAttribute("uv",new Ti(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class $c extends Ii{constructor(t=1,e=.4,n=64,i=8,r=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:s},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new We,u=new We,d=new We,p=new We,m=new We,f=new We,g=new We;for(let a=0;a<=n;++a){const v=a/n*r*Math.PI*2;_(v,r,s,t,d),_(v+.01,r,s,t,p),f.subVectors(p,d),g.addVectors(p,d),m.crossVectors(f,g),g.crossVectors(m,f),m.normalize(),g.normalize();for(let t=0;t<=i;++t){const r=t/i*Math.PI*2,s=-e*Math.cos(r),p=e*Math.sin(r);h.x=d.x+(s*g.x+p*m.x),h.y=d.y+(s*g.y+p*m.y),h.z=d.z+(s*g.z+p*m.z),o.push(h.x,h.y,h.z),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(a/n),c.push(t/i)}}for(let t=1;t<=n;t++)for(let e=1;e<=i;e++){const n=(i+1)*(t-1)+(e-1),r=(i+1)*t+(e-1),s=(i+1)*t+e,o=(i+1)*(t-1)+e;a.push(n,r,o),a.push(r,s,o)}function _(t,e,n,i,r){const s=Math.cos(t),a=Math.sin(t),o=n/e*t,l=Math.cos(o);r.x=i*(2+l)*.5*s,r.y=i*(2+l)*a*.5,r.z=i*Math.sin(o)*.5}this.setIndex(a),this.setAttribute("position",new Ti(o,3)),this.setAttribute("normal",new Ti(l,3)),this.setAttribute("uv",new Ti(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $c(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class Qc extends Ii{constructor(t=new Kl(new We(-1,-1,0),new We(-1,1,0),new We(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const s=t.computeFrenetFrames(e,r);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;const a=new We,o=new We,l=new me;let c=new We;const h=[],u=[],d=[],p=[];function m(r){c=t.getPointAt(r/e,c);const l=s.normals[r],d=s.binormals[r];for(let t=0;t<=i;t++){const e=t/i*Math.PI*2,r=Math.sin(e),s=-Math.cos(e);o.x=s*l.x+r*d.x,o.y=s*l.y+r*d.y,o.z=s*l.z+r*d.z,o.normalize(),u.push(o.x,o.y,o.z),a.x=c.x+n*o.x,a.y=c.y+n*o.y,a.z=c.z+n*o.z,h.push(a.x,a.y,a.z)}}!function(){for(let t=0;t<e;t++)m(t);m(!1===r?e:0),function(){for(let t=0;t<=e;t++)for(let n=0;n<=i;n++)l.x=t/e,l.y=n/i,d.push(l.x,l.y)}(),function(){for(let t=1;t<=e;t++)for(let e=1;e<=i;e++){const n=(i+1)*(t-1)+(e-1),r=(i+1)*t+(e-1),s=(i+1)*t+e,a=(i+1)*(t-1)+e;p.push(n,r,a),p.push(r,s,a)}}()}(),this.setIndex(p),this.setAttribute("position",new Ti(h,3)),this.setAttribute("normal",new Ti(u,3)),this.setAttribute("uv",new Ti(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Qc((new Ql[t.path.type]).fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class th extends Ii{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},null!==t){const e=[],n=new Set,i=new We,r=new We;if(null!==t.index){const s=t.attributes.position,a=t.index;let o=t.groups;0===o.length&&(o=[{start:0,count:a.count,materialIndex:0}]);for(let t=0,l=o.length;t<l;++t){const l=o[t],c=l.start;for(let t=c,o=c+l.count;t<o;t+=3)for(let o=0;o<3;o++){const l=a.getX(t+o),c=a.getX(t+(o+1)%3);i.fromBufferAttribute(s,l),r.fromBufferAttribute(s,c),!0===eh(i,r,n)&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{const s=t.attributes.position;for(let t=0,a=s.count/3;t<a;t++)for(let a=0;a<3;a++){const o=3*t+a,l=3*t+(a+1)%3;i.fromBufferAttribute(s,o),r.fromBufferAttribute(s,l),!0===eh(i,r,n)&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ti(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function eh(t,e,n){const i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`;return!0!==n.has(i)&&!0!==n.has(r)&&(n.add(i),n.add(r),!0)}var nh=Object.freeze({__proto__:null,BoxGeometry:$i,CapsuleGeometry:ic,CircleGeometry:rc,ConeGeometry:ac,CylinderGeometry:sc,DodecahedronGeometry:lc,EdgesGeometry:pc,ExtrudeGeometry:kc,IcosahedronGeometry:Xc,LatheGeometry:nc,OctahedronGeometry:jc,PlaneGeometry:xr,PolyhedronGeometry:oc,RingGeometry:qc,ShapeGeometry:Yc,SphereGeometry:Zc,TetrahedronGeometry:Jc,TorusGeometry:Kc,TorusKnotGeometry:$c,TubeGeometry:Qc,WireframeGeometry:th});class ih extends di{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ci(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class rh extends ir{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class sh extends di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ci(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ci(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ah extends sh{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ci(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ci(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ci(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class oh extends di{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ci(16777215),this.specular=new ci(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ci(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class lh extends di{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ci(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ci(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class ch extends di{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class hh extends di{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ci(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ci(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class uh extends di{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ci(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}}class dh extends fl{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}function ph(t,e,n){return!t||!n&&t.constructor===e?t:"number"==typeof e.BYTES_PER_ELEMENT?new e(t):Array.prototype.slice.call(t)}function mh(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function fh(t){const e=t.length,n=new Array(e);for(let t=0;t!==e;++t)n[t]=t;return n.sort((function(e,n){return t[e]-t[n]})),n}function gh(t,e,n){const i=t.length,r=new t.constructor(i);for(let s=0,a=0;a!==i;++s){const i=n[s]*e;for(let n=0;n!==e;++n)r[a++]=t[i+n]}return r}function _h(t,e,n,i){let r=1,s=t[0];for(;void 0!==s&&void 0===s[i];)s=t[r++];if(void 0===s)return;let a=s[i];if(void 0!==a)if(Array.isArray(a))do{a=s[i],void 0!==a&&(e.push(s.time),n.push.apply(n,a)),s=t[r++]}while(void 0!==s);else if(void 0!==a.toArray)do{a=s[i],void 0!==a&&(e.push(s.time),a.toArray(n,n.length)),s=t[r++]}while(void 0!==s);else do{a=s[i],void 0!==a&&(e.push(s.time),n.push(a)),s=t[r++]}while(void 0!==s)}const vh={convertArray:ph,isTypedArray:mh,getKeyframeOrder:fh,sortedArray:gh,flattenJSON:_h,subclip:function(t,e,n,i,r=30){const s=t.clone();s.name=e;const a=[];for(let t=0;t<s.tracks.length;++t){const e=s.tracks[t],o=e.getValueSize(),l=[],c=[];for(let t=0;t<e.times.length;++t){const s=e.times[t]*r;if(!(s<n||s>=i)){l.push(e.times[t]);for(let n=0;n<o;++n)c.push(e.values[t*o+n])}}0!==l.length&&(e.times=ph(l,e.times.constructor),e.values=ph(c,e.values.constructor),a.push(e))}s.tracks=a;let o=1/0;for(let t=0;t<s.tracks.length;++t)o>s.tracks[t].times[0]&&(o=s.tracks[t].times[0]);for(let t=0;t<s.tracks.length;++t)s.tracks[t].shift(-1*o);return s.resetDuration(),s},makeClipAdditive:function(t,e=0,n=t,i=30){i<=0&&(i=30);const r=n.tracks.length,s=e/i;for(let e=0;e<r;++e){const i=n.tracks[e],r=i.ValueTypeName;if("bool"===r||"string"===r)continue;const a=t.tracks.find((function(t){return t.name===i.name&&t.ValueTypeName===r}));if(void 0===a)continue;let o=0;const l=i.getValueSize();i.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(o=l/3);let c=0;const h=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(c=h/3);const u=i.times.length-1;let d;if(s<=i.times[0]){const t=o,e=l-o;d=i.values.slice(t,e)}else if(s>=i.times[u]){const t=u*l+o,e=t+l-o;d=i.values.slice(t,e)}else{const t=i.createInterpolant(),e=o,n=l-o;t.evaluate(s),d=t.resultBuffer.slice(e,n)}if("quaternion"===r){(new ke).fromArray(d).normalize().conjugate().toArray(d)}const p=a.times.length;for(let t=0;t<p;++t){const e=t*h+c;if("quaternion"===r)ke.multiplyQuaternionsFlat(a.values,e,d,0,a.values,e);else{const t=h-2*c;for(let n=0;n<t;++n)a.values[e+n]-=d[n]}}}return t.blendMode=Ot,t}};class xh{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=void 0!==i?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let s;n:{i:if(!(t<i)){for(let s=n+2;;){if(void 0===i){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===s)break;if(r=i,i=e[++n],t<i)break e}s=e.length;break n}if(t>=r)break t;{const a=e[1];t<a&&(n=2,r=a);for(let s=n-2;;){if(void 0===r)return this._cachedIndex=0,this.copySampleValue_(0);if(n===s)break;if(i=r,r=e[--n-1],t>=r)break e}s=n,n=0}}for(;n<s;){const i=n+s>>>1;t<e[i]?s=i:n=i+1}if(i=e[n],r=e[n-1],void 0===r)return this._cachedIndex=0,this.copySampleValue_(0);if(void 0===i)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let t=0;t!==i;++t)e[t]=n[r+t];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class yh extends xh{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:It,endingEnd:It}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,s=t+1,a=i[r],o=i[s];if(void 0===a)switch(this.getSettings_().endingStart){case Ut:r=t,a=2*e-n;break;case Dt:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(void 0===o)switch(this.getSettings_().endingEnd){case Ut:s=t,o=2*n-e;break;case Dt:s=1,o=n+i[1]-i[0];break;default:s=t-1,o=e}const l=.5*(n-e),c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(o-n),this._offsetPrev=r*c,this._offsetNext=s*c}interpolate_(t,e,n,i){const r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),m=p*p,f=m*p,g=-u*f+2*u*m-u*p,_=(1+u)*f+(-1.5-2*u)*m+(-.5+u)*p+1,v=(-1-d)*f+(1.5+d)*m+.5*p,x=d*f-d*m;for(let t=0;t!==a;++t)r[t]=g*s[c+t]+_*s[l+t]+v*s[o+t]+x*s[h+t];return r}}class Mh extends xh{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=(n-e)/(i-e),h=1-c;for(let t=0;t!==a;++t)r[t]=s[l+t]*h+s[o+t]*c;return r}}class Sh extends xh{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class bh{constructor(t,e,n,i){if(void 0===t)throw new Error("THREE.KeyframeTrack: track name is undefined");if(void 0===e||0===e.length)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ph(e,this.TimeBufferType),this.values=ph(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ph(t.times,Array),values:ph(t.values,Array)};const e=t.getInterpolation();e!==t.DefaultInterpolation&&(n.interpolation=e)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ct:e=this.InterpolantFactoryMethodDiscrete;break;case Lt:e=this.InterpolantFactoryMethodLinear;break;case Pt:e=this.InterpolantFactoryMethodSmooth}if(void 0===e){const e="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(void 0===this.createInterpolant){if(t===this.DefaultInterpolation)throw new Error(e);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",e),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ct;case this.InterpolantFactoryMethodLinear:return Lt;case this.InterpolantFactoryMethodSmooth:return Pt}}getValueSize(){return this.values.length/this.times.length}shift(t){if(0!==t){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(1!==t){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,s=i-1;for(;r!==i&&n[r]<t;)++r;for(;-1!==s&&n[s]>e;)--s;if(++s,0!==r||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);const t=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*t,s*t)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;0===r&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let e=0;e!==r;e++){const i=n[e];if("number"==typeof i&&isNaN(i)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,e,i),t=!1;break}if(null!==s&&s>i){console.error("THREE.KeyframeTrack: Out of order keys.",this,e,i,s),t=!1;break}s=i}if(void 0!==i&&mh(i))for(let e=0,n=i.length;e!==n;++e){const n=i[e];if(isNaN(n)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,e,n),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Pt,r=t.length-1;let s=1;for(let a=1;a<r;++a){let r=!1;const o=t[a];if(o!==t[a+1]&&(1!==a||o!==t[0]))if(i)r=!0;else{const t=a*n,i=t-n,s=t+n;for(let a=0;a!==n;++a){const n=e[t+a];if(n!==e[i+a]||n!==e[s+a]){r=!0;break}}}if(r){if(a!==s){t[s]=t[a];const i=a*n,r=s*n;for(let t=0;t!==n;++t)e[r+t]=e[i+t]}++s}}if(r>0){t[s]=t[r];for(let t=r*n,i=s*n,a=0;a!==n;++a)e[i+a]=e[t+a];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=e.slice(0,s*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=new(0,this.constructor)(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}}bh.prototype.TimeBufferType=Float32Array,bh.prototype.ValueBufferType=Float32Array,bh.prototype.DefaultInterpolation=Lt;class Th extends bh{}Th.prototype.ValueTypeName="bool",Th.prototype.ValueBufferType=Array,Th.prototype.DefaultInterpolation=Ct,Th.prototype.InterpolantFactoryMethodLinear=void 0,Th.prototype.InterpolantFactoryMethodSmooth=void 0;class Eh extends bh{}Eh.prototype.ValueTypeName="color";class wh extends bh{}wh.prototype.ValueTypeName="number";class Ah extends xh{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=(n-e)/(i-e);let l=t*a;for(let t=l+a;l!==t;l+=4)ke.slerpFlat(r,0,s,l-a,s,l,o);return r}}class Rh extends bh{InterpolantFactoryMethodLinear(t){return new Ah(this.times,this.values,this.getValueSize(),t)}}Rh.prototype.ValueTypeName="quaternion",Rh.prototype.DefaultInterpolation=Lt,Rh.prototype.InterpolantFactoryMethodSmooth=void 0;class Ch extends bh{}Ch.prototype.ValueTypeName="string",Ch.prototype.ValueBufferType=Array,Ch.prototype.DefaultInterpolation=Ct,Ch.prototype.InterpolantFactoryMethodLinear=void 0,Ch.prototype.InterpolantFactoryMethodSmooth=void 0;class Lh extends bh{}Lh.prototype.ValueTypeName="vector";class Ph{constructor(t,e=-1,n,i=2500){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=se(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let t=0,r=n.length;t!==r;++t)e.push(Ih(n[t]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let t=0,i=n.length;t!==i;++t)e.push(bh.toJSON(n[t]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,s=[];for(let t=0;t<r;t++){let a=[],o=[];a.push((t+r-1)%r,t,(t+1)%r),o.push(0,1,0);const l=fh(a);a=gh(a,1,l),o=gh(o,1,l),i||0!==a[0]||(a.push(r),o.push(o[0])),s.push(new wh(".morphTargetInfluences["+e[t].name+"]",a,o).scale(1/n))}return new this(t,-1,s)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const e=t;n=e.geometry&&e.geometry.animations||e.animations}for(let t=0;t<n.length;t++)if(n[t].name===e)return n[t];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let e=0,n=t.length;e<n;e++){const n=t[e],s=n.name.match(r);if(s&&s.length>1){const t=s[1];let e=i[t];e||(i[t]=e=[]),e.push(n)}}const s=[];for(const t in i)s.push(this.CreateFromMorphTargetSequence(t,i[t],e,n));return s}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(t,e,n,i,r){if(0!==n.length){const s=[],a=[];_h(n,s,a,i),0!==s.length&&r.push(new t(e,s,a))}},i=[],r=t.name||"default",s=t.fps||30,a=t.blendMode;let o=t.length||-1;const l=t.hierarchy||[];for(let t=0;t<l.length;t++){const r=l[t].keys;if(r&&0!==r.length)if(r[0].morphTargets){const t={};let e;for(e=0;e<r.length;e++)if(r[e].morphTargets)for(let n=0;n<r[e].morphTargets.length;n++)t[r[e].morphTargets[n]]=-1;for(const n in t){const t=[],s=[];for(let i=0;i!==r[e].morphTargets.length;++i){const i=r[e];t.push(i.time),s.push(i.morphTarget===n?1:0)}i.push(new wh(".morphTargetInfluence["+n+"]",t,s))}o=t.length*s}else{const s=".bones["+e[t].name+"]";n(Lh,s+".position",r,"pos",i),n(Rh,s+".quaternion",r,"rot",i),n(Lh,s+".scale",r,"scl",i)}}if(0===i.length)return null;return new this(r,o,i,a)}resetDuration(){let t=0;for(let e=0,n=this.tracks.length;e!==n;++e){const n=this.tracks[e];t=Math.max(t,n.times[n.times.length-1])}return this.duration=t,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Ih(t){if(void 0===t.type)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return wh;case"vector":case"vector2":case"vector3":case"vector4":return Lh;case"color":return Eh;case"quaternion":return Rh;case"bool":case"boolean":return Th;case"string":return Ch}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}(t.type);if(void 0===t.times){const e=[],n=[];_h(t.keys,e,n,"value"),t.times=e,t.values=n}return void 0!==e.parse?e.parse(t):new e(t.name,t.times,t.values,t.interpolation)}const Uh={enabled:!1,files:{},add:function(t,e){!1!==this.enabled&&(this.files[t]=e)},get:function(t){if(!1!==this.enabled)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};class Dh{constructor(t,e,n){const i=this;let r,s=!1,a=0,o=0;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(t){o++,!1===s&&void 0!==i.onStart&&i.onStart(t,a,o),s=!0},this.itemEnd=function(t){a++,void 0!==i.onProgress&&i.onProgress(t,a,o),a===o&&(s=!1,void 0!==i.onLoad&&i.onLoad())},this.itemError=function(t){void 0!==i.onError&&i.onError(t)},this.resolveURL=function(t){return r?r(t):t},this.setURLModifier=function(t){return r=t,this},this.addHandler=function(t,e){return l.push(t,e),this},this.removeHandler=function(t){const e=l.indexOf(t);return-1!==e&&l.splice(e,2),this},this.getHandler=function(t){for(let e=0,n=l.length;e<n;e+=2){const n=l[e],i=l[e+1];if(n.global&&(n.lastIndex=0),n.test(t))return i}return null}}}const Nh=new Dh;class Oh{constructor(t){this.manager=void 0!==t?t:Nh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise((function(i,r){n.load(t,i,e,r)}))}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Oh.DEFAULT_MATERIAL_NAME="__DEFAULT";const Fh={};class Bh extends Error{constructor(t,e){super(t),this.response=e}}class zh extends Oh{constructor(t){super(t)}load(t,e,n,i){void 0===t&&(t=""),void 0!==this.path&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Uh.get(t);if(void 0!==r)return this.manager.itemStart(t),setTimeout((()=>{e&&e(r),this.manager.itemEnd(t)}),0),r;if(void 0!==Fh[t])return void Fh[t].push({onLoad:e,onProgress:n,onError:i});Fh[t]=[],Fh[t].push({onLoad:e,onProgress:n,onError:i});const s=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,o=this.responseType;fetch(s).then((e=>{if(200===e.status||0===e.status){if(0===e.status&&console.warn("THREE.FileLoader: HTTP Status 0 received."),"undefined"==typeof ReadableStream||void 0===e.body||void 0===e.body.getReader)return e;const n=Fh[t],i=e.body.getReader(),r=e.headers.get("Content-Length")||e.headers.get("X-File-Size"),s=r?parseInt(r):0,a=0!==s;let o=0;const l=new ReadableStream({start(t){!function e(){i.read().then((({done:i,value:r})=>{if(i)t.close();else{o+=r.byteLength;const i=new ProgressEvent("progress",{lengthComputable:a,loaded:o,total:s});for(let t=0,e=n.length;t<e;t++){const e=n[t];e.onProgress&&e.onProgress(i)}t.enqueue(r),e()}}))}()}});return new Response(l)}throw new Bh(`fetch for "${e.url}" responded with ${e.status}: ${e.statusText}`,e)})).then((t=>{switch(o){case"arraybuffer":return t.arrayBuffer();case"blob":return t.blob();case"document":return t.text().then((t=>(new DOMParser).parseFromString(t,a)));case"json":return t.json();default:if(void 0===a)return t.text();{const e=/charset="?([^;"\s]*)"?/i.exec(a),n=e&&e[1]?e[1].toLowerCase():void 0,i=new TextDecoder(n);return t.arrayBuffer().then((t=>i.decode(t)))}}})).then((e=>{Uh.add(t,e);const n=Fh[t];delete Fh[t];for(let t=0,i=n.length;t<i;t++){const i=n[t];i.onLoad&&i.onLoad(e)}})).catch((e=>{const n=Fh[t];if(void 0===n)throw this.manager.itemError(t),e;delete Fh[t];for(let t=0,i=n.length;t<i;t++){const i=n[t];i.onError&&i.onError(e)}this.manager.itemError(t)})).finally((()=>{this.manager.itemEnd(t)})),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Gh extends Oh{constructor(t){super(t)}load(t,e,n,i){void 0!==this.path&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,s=Uh.get(t);if(void 0!==s)return r.manager.itemStart(t),setTimeout((function(){e&&e(s),r.manager.itemEnd(t)}),0),s;const a=ye("img");function o(){c(),Uh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(e){c(),i&&i(e),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){a.removeEventListener("load",o,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",o,!1),a.addEventListener("error",l,!1),"data:"!==t.slice(0,5)&&void 0!==this.crossOrigin&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class Hh extends jn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ci(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,void 0!==this.groundColor&&(e.object.groundColor=this.groundColor.getHex()),void 0!==this.distance&&(e.object.distance=this.distance),void 0!==this.angle&&(e.object.angle=this.angle),void 0!==this.decay&&(e.object.decay=this.decay),void 0!==this.penumbra&&(e.object.penumbra=this.penumbra),void 0!==this.shadow&&(e.object.shadow=this.shadow.toJSON()),e}}class Vh extends Hh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ci(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const kh=new Mn,Wh=new We,Xh=new We;class jh{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.map=null,this.mapPass=null,this.matrix=new Mn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Wh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wh),Xh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xh),e.updateMatrixWorld(),kh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return(new this.constructor).copy(this)}toJSON(){const t={};return 0!==this.bias&&(t.bias=this.bias),0!==this.normalBias&&(t.normalBias=this.normalBias),1!==this.radius&&(t.radius=this.radius),512===this.mapSize.x&&512===this.mapSize.y||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class qh extends jh{constructor(){super(new sr(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=2*re*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;n===e.fov&&i===e.aspect&&r===e.far||(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Yh extends Hh{constructor(t,e,n=0,i=Math.PI/3,r=0,s=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.target=new jn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=s,this.map=null,this.shadow=new qh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Zh=new Mn,Jh=new We,Kh=new We;class $h extends jh{constructor(){super(new sr(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new We(1,0,0),new We(-1,0,0),new We(0,0,1),new We(0,0,-1),new We(0,1,0),new We(0,-1,0)],this._cubeUps=[new We(0,1,0),new We(0,1,0),new We(0,1,0),new We(0,1,0),new We(0,0,1),new We(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Jh.setFromMatrixPosition(t.matrixWorld),n.position.copy(Jh),Kh.copy(n.position),Kh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Kh),n.updateMatrixWorld(),i.makeTranslation(-Jh.x,-Jh.y,-Jh.z),Zh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zh)}}class Qh extends Hh{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new $h}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class tu extends jh{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class eu extends Hh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.target=new jn,this.shadow=new tu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class nu extends Hh{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class iu extends Hh{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){const e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}}class ru{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new We)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){const n=t.x,i=t.y,r=t.z,s=this.coefficients;return e.copy(s[0]).multiplyScalar(.282095),e.addScaledVector(s[1],.488603*i),e.addScaledVector(s[2],.488603*r),e.addScaledVector(s[3],.488603*n),e.addScaledVector(s[4],n*i*1.092548),e.addScaledVector(s[5],i*r*1.092548),e.addScaledVector(s[6],.315392*(3*r*r-1)),e.addScaledVector(s[7],n*r*1.092548),e.addScaledVector(s[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){const n=t.x,i=t.y,r=t.z,s=this.coefficients;return e.copy(s[0]).multiplyScalar(.886227),e.addScaledVector(s[1],1.023328*i),e.addScaledVector(s[2],1.023328*r),e.addScaledVector(s[3],1.023328*n),e.addScaledVector(s[4],.858086*n*i),e.addScaledVector(s[5],.858086*i*r),e.addScaledVector(s[6],.743125*r*r-.247708),e.addScaledVector(s[7],.858086*n*r),e.addScaledVector(s[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return(new this.constructor).copy(this)}fromArray(t,e=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+3*i);return this}toArray(t=[],e=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+3*i);return t}static getBasisAt(t,e){const n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}}class su extends Hh{constructor(t=new ru,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){const e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}}class au extends Oh{constructor(t){super(t),this.textures={}}load(t,e,n,i){const r=this,s=new zh(r.manager);s.setPath(r.path),s.setRequestHeader(r.requestHeader),s.setWithCredentials(r.withCredentials),s.load(t,(function(n){try{e(r.parse(JSON.parse(n)))}catch(e){i?i(e):console.error(e),r.manager.itemError(t)}}),n,i)}parse(t){const e=this.textures;function n(t){return void 0===e[t]&&console.warn("THREE.MaterialLoader: Undefined texture",t),e[t]}const i=au.createMaterialFromType(t.type);if(void 0!==t.uuid&&(i.uuid=t.uuid),void 0!==t.name&&(i.name=t.name),void 0!==t.color&&void 0!==i.color&&i.color.setHex(t.color),void 0!==t.roughness&&(i.roughness=t.roughness),void 0!==t.metalness&&(i.metalness=t.metalness),void 0!==t.sheen&&(i.sheen=t.sheen),void 0!==t.sheenColor&&(i.sheenColor=(new ci).setHex(t.sheenColor)),void 0!==t.sheenRoughness&&(i.sheenRoughness=t.sheenRoughness),void 0!==t.emissive&&void 0!==i.emissive&&i.emissive.setHex(t.emissive),void 0!==t.specular&&void 0!==i.specular&&i.specular.setHex(t.specular),void 0!==t.specularIntensity&&(i.specularIntensity=t.specularIntensity),void 0!==t.specularColor&&void 0!==i.specularColor&&i.specularColor.setHex(t.specularColor),void 0!==t.shininess&&(i.shininess=t.shininess),void 0!==t.clearcoat&&(i.clearcoat=t.clearcoat),void 0!==t.clearcoatRoughness&&(i.clearcoatRoughness=t.clearcoatRoughness),void 0!==t.iridescence&&(i.iridescence=t.iridescence),void 0!==t.iridescenceIOR&&(i.iridescenceIOR=t.iridescenceIOR),void 0!==t.iridescenceThicknessRange&&(i.iridescenceThicknessRange=t.iridescenceThicknessRange),void 0!==t.transmission&&(i.transmission=t.transmission),void 0!==t.thickness&&(i.thickness=t.thickness),void 0!==t.attenuationDistance&&(i.attenuationDistance=t.attenuationDistance),void 0!==t.attenuationColor&&void 0!==i.attenuationColor&&i.attenuationColor.setHex(t.attenuationColor),void 0!==t.anisotropy&&(i.anisotropy=t.anisotropy),void 0!==t.anisotropyRotation&&(i.anisotropyRotation=t.anisotropyRotation),void 0!==t.fog&&(i.fog=t.fog),void 0!==t.flatShading&&(i.flatShading=t.flatShading),void 0!==t.blending&&(i.blending=t.blending),void 0!==t.combine&&(i.combine=t.combine),void 0!==t.side&&(i.side=t.side),void 0!==t.shadowSide&&(i.shadowSide=t.shadowSide),void 0!==t.opacity&&(i.opacity=t.opacity),void 0!==t.transparent&&(i.transparent=t.transparent),void 0!==t.alphaTest&&(i.alphaTest=t.alphaTest),void 0!==t.alphaHash&&(i.alphaHash=t.alphaHash),void 0!==t.depthFunc&&(i.depthFunc=t.depthFunc),void 0!==t.depthTest&&(i.depthTest=t.depthTest),void 0!==t.depthWrite&&(i.depthWrite=t.depthWrite),void 0!==t.colorWrite&&(i.colorWrite=t.colorWrite),void 0!==t.blendSrc&&(i.blendSrc=t.blendSrc),void 0!==t.blendDst&&(i.blendDst=t.blendDst),void 0!==t.blendEquation&&(i.blendEquation=t.blendEquation),void 0!==t.blendSrcAlpha&&(i.blendSrcAlpha=t.blendSrcAlpha),void 0!==t.blendDstAlpha&&(i.blendDstAlpha=t.blendDstAlpha),void 0!==t.blendEquationAlpha&&(i.blendEquationAlpha=t.blendEquationAlpha),void 0!==t.blendColor&&void 0!==i.blendColor&&i.blendColor.setHex(t.blendColor),void 0!==t.blendAlpha&&(i.blendAlpha=t.blendAlpha),void 0!==t.stencilWriteMask&&(i.stencilWriteMask=t.stencilWriteMask),void 0!==t.stencilFunc&&(i.stencilFunc=t.stencilFunc),void 0!==t.stencilRef&&(i.stencilRef=t.stencilRef),void 0!==t.stencilFuncMask&&(i.stencilFuncMask=t.stencilFuncMask),void 0!==t.stencilFail&&(i.stencilFail=t.stencilFail),void 0!==t.stencilZFail&&(i.stencilZFail=t.stencilZFail),void 0!==t.stencilZPass&&(i.stencilZPass=t.stencilZPass),void 0!==t.stencilWrite&&(i.stencilWrite=t.stencilWrite),void 0!==t.wireframe&&(i.wireframe=t.wireframe),void 0!==t.wireframeLinewidth&&(i.wireframeLinewidth=t.wireframeLinewidth),void 0!==t.wireframeLinecap&&(i.wireframeLinecap=t.wireframeLinecap),void 0!==t.wireframeLinejoin&&(i.wireframeLinejoin=t.wireframeLinejoin),void 0!==t.rotation&&(i.rotation=t.rotation),void 0!==t.linewidth&&(i.linewidth=t.linewidth),void 0!==t.dashSize&&(i.dashSize=t.dashSize),void 0!==t.gapSize&&(i.gapSize=t.gapSize),void 0!==t.scale&&(i.scale=t.scale),void 0!==t.polygonOffset&&(i.polygonOffset=t.polygonOffset),void 0!==t.polygonOffsetFactor&&(i.polygonOffsetFactor=t.polygonOffsetFactor),void 0!==t.polygonOffsetUnits&&(i.polygonOffsetUnits=t.polygonOffsetUnits),void 0!==t.dithering&&(i.dithering=t.dithering),void 0!==t.alphaToCoverage&&(i.alphaToCoverage=t.alphaToCoverage),void 0!==t.premultipliedAlpha&&(i.premultipliedAlpha=t.premultipliedAlpha),void 0!==t.forceSinglePass&&(i.forceSinglePass=t.forceSinglePass),void 0!==t.visible&&(i.visible=t.visible),void 0!==t.toneMapped&&(i.toneMapped=t.toneMapped),void 0!==t.userData&&(i.userData=t.userData),void 0!==t.vertexColors&&("number"==typeof t.vertexColors?i.vertexColors=t.vertexColors>0:i.vertexColors=t.vertexColors),void 0!==t.uniforms)for(const e in t.uniforms){const r=t.uniforms[e];switch(i.uniforms[e]={},r.type){case"t":i.uniforms[e].value=n(r.value);break;case"c":i.uniforms[e].value=(new ci).setHex(r.value);break;case"v2":i.uniforms[e].value=(new me).fromArray(r.value);break;case"v3":i.uniforms[e].value=(new We).fromArray(r.value);break;case"v4":i.uniforms[e].value=(new Be).fromArray(r.value);break;case"m3":i.uniforms[e].value=(new fe).fromArray(r.value);break;case"m4":i.uniforms[e].value=(new Mn).fromArray(r.value);break;default:i.uniforms[e].value=r.value}}if(void 0!==t.defines&&(i.defines=t.defines),void 0!==t.vertexShader&&(i.vertexShader=t.vertexShader),void 0!==t.fragmentShader&&(i.fragmentShader=t.fragmentShader),void 0!==t.glslVersion&&(i.glslVersion=t.glslVersion),void 0!==t.extensions)for(const e in t.extensions)i.extensions[e]=t.extensions[e];if(void 0!==t.lights&&(i.lights=t.lights),void 0!==t.clipping&&(i.clipping=t.clipping),void 0!==t.size&&(i.size=t.size),void 0!==t.sizeAttenuation&&(i.sizeAttenuation=t.sizeAttenuation),void 0!==t.map&&(i.map=n(t.map)),void 0!==t.matcap&&(i.matcap=n(t.matcap)),void 0!==t.alphaMap&&(i.alphaMap=n(t.alphaMap)),void 0!==t.bumpMap&&(i.bumpMap=n(t.bumpMap)),void 0!==t.bumpScale&&(i.bumpScale=t.bumpScale),void 0!==t.normalMap&&(i.normalMap=n(t.normalMap)),void 0!==t.normalMapType&&(i.normalMapType=t.normalMapType),void 0!==t.normalScale){let e=t.normalScale;!1===Array.isArray(e)&&(e=[e,e]),i.normalScale=(new me).fromArray(e)}return void 0!==t.displacementMap&&(i.displacementMap=n(t.displacementMap)),void 0!==t.displacementScale&&(i.displacementScale=t.displacementScale),void 0!==t.displacementBias&&(i.displacementBias=t.displacementBias),void 0!==t.roughnessMap&&(i.roughnessMap=n(t.roughnessMap)),void 0!==t.metalnessMap&&(i.metalnessMap=n(t.metalnessMap)),void 0!==t.emissiveMap&&(i.emissiveMap=n(t.emissiveMap)),void 0!==t.emissiveIntensity&&(i.emissiveIntensity=t.emissiveIntensity),void 0!==t.specularMap&&(i.specularMap=n(t.specularMap)),void 0!==t.specularIntensityMap&&(i.specularIntensityMap=n(t.specularIntensityMap)),void 0!==t.specularColorMap&&(i.specularColorMap=n(t.specularColorMap)),void 0!==t.envMap&&(i.envMap=n(t.envMap)),void 0!==t.envMapIntensity&&(i.envMapIntensity=t.envMapIntensity),void 0!==t.reflectivity&&(i.reflectivity=t.reflectivity),void 0!==t.refractionRatio&&(i.refractionRatio=t.refractionRatio),void 0!==t.lightMap&&(i.lightMap=n(t.lightMap)),void 0!==t.lightMapIntensity&&(i.lightMapIntensity=t.lightMapIntensity),void 0!==t.aoMap&&(i.aoMap=n(t.aoMap)),void 0!==t.aoMapIntensity&&(i.aoMapIntensity=t.aoMapIntensity),void 0!==t.gradientMap&&(i.gradientMap=n(t.gradientMap)),void 0!==t.clearcoatMap&&(i.clearcoatMap=n(t.clearcoatMap)),void 0!==t.clearcoatRoughnessMap&&(i.clearcoatRoughnessMap=n(t.clearcoatRoughnessMap)),void 0!==t.clearcoatNormalMap&&(i.clearcoatNormalMap=n(t.clearcoatNormalMap)),void 0!==t.clearcoatNormalScale&&(i.clearcoatNormalScale=(new me).fromArray(t.clearcoatNormalScale)),void 0!==t.iridescenceMap&&(i.iridescenceMap=n(t.iridescenceMap)),void 0!==t.iridescenceThicknessMap&&(i.iridescenceThicknessMap=n(t.iridescenceThicknessMap)),void 0!==t.transmissionMap&&(i.transmissionMap=n(t.transmissionMap)),void 0!==t.thicknessMap&&(i.thicknessMap=n(t.thicknessMap)),void 0!==t.anisotropyMap&&(i.anisotropyMap=n(t.anisotropyMap)),void 0!==t.sheenColorMap&&(i.sheenColorMap=n(t.sheenColorMap)),void 0!==t.sheenRoughnessMap&&(i.sheenRoughnessMap=n(t.sheenRoughnessMap)),i}setTextures(t){return this.textures=t,this}static createMaterialFromType(t){return new{ShadowMaterial:ih,SpriteMaterial:lo,RawShaderMaterial:rh,ShaderMaterial:ir,PointsMaterial:wl,MeshPhysicalMaterial:ah,MeshStandardMaterial:sh,MeshPhongMaterial:oh,MeshToonMaterial:lh,MeshNormalMaterial:ch,MeshLambertMaterial:hh,MeshDepthMaterial:Ha,MeshDistanceMaterial:Va,MeshBasicMaterial:pi,MeshMatcapMaterial:uh,LineDashedMaterial:dh,LineBasicMaterial:fl,Material:di}[t]}}class ou{static decodeText(t){if("undefined"!=typeof TextDecoder)return(new TextDecoder).decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch(t){return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return-1===e?"./":t.slice(0,e+1)}static resolveURL(t,e){return"string"!=typeof t||""===t?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class lu extends Ii{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class cu extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new zh(r.manager);s.setPath(r.path),s.setRequestHeader(r.requestHeader),s.setWithCredentials(r.withCredentials),s.load(t,(function(n){try{e(r.parse(JSON.parse(n)))}catch(e){i?i(e):console.error(e),r.manager.itemError(t)}}),n,i)}parse(t){const e={},n={};function i(t,i){if(void 0!==e[i])return e[i];const r=t.interleavedBuffers[i],s=function(t,e){if(void 0!==n[e])return n[e];const i=t.arrayBuffers,r=i[e],s=new Uint32Array(r).buffer;return n[e]=s,s}(t,r.buffer),a=xe(r.type,s),o=new so(a,r.stride);return o.uuid=r.uuid,e[i]=o,o}const r=t.isInstancedBufferGeometry?new lu:new Ii,s=t.data.index;if(void 0!==s){const t=xe(s.type,s.array);r.setIndex(new Mi(t,1))}const a=t.data.attributes;for(const e in a){const n=a[e];let s;if(n.isInterleavedBufferAttribute){const e=i(t.data,n.data);s=new oo(e,n.itemSize,n.offset,n.normalized)}else{const t=xe(n.type,n.array);s=new(n.isInstancedBufferAttribute?ko:Mi)(t,n.itemSize,n.normalized)}void 0!==n.name&&(s.name=n.name),void 0!==n.usage&&s.setUsage(n.usage),r.setAttribute(e,s)}const o=t.data.morphAttributes;if(o)for(const e in o){const n=o[e],s=[];for(let e=0,r=n.length;e<r;e++){const r=n[e];let a;if(r.isInterleavedBufferAttribute){const e=i(t.data,r.data);a=new oo(e,r.itemSize,r.offset,r.normalized)}else{const t=xe(r.type,r.array);a=new Mi(t,r.itemSize,r.normalized)}void 0!==r.name&&(a.name=r.name),s.push(a)}r.morphAttributes[e]=s}t.data.morphTargetsRelative&&(r.morphTargetsRelative=!0);const l=t.data.groups||t.data.drawcalls||t.data.offsets;if(void 0!==l)for(let t=0,e=l.length;t!==e;++t){const e=l[t];r.addGroup(e.start,e.count,e.materialIndex)}const c=t.data.boundingSphere;if(void 0!==c){const t=new We;void 0!==c.center&&t.fromArray(c.center),r.boundingSphere=new dn(t,c.radius)}return t.name&&(r.name=t.name),t.userData&&(r.userData=t.userData),r}}const hu={UVMapping:S,CubeReflectionMapping:b,CubeRefractionMapping:T,EquirectangularReflectionMapping:E,EquirectangularRefractionMapping:w,CubeUVReflectionMapping:A},uu={RepeatWrapping:R,ClampToEdgeWrapping:C,MirroredRepeatWrapping:L},du={NearestFilter:P,NearestMipmapNearestFilter:I,NearestMipmapLinearFilter:U,LinearFilter:D,LinearMipmapNearestFilter:N,LinearMipmapLinearFilter:O};let pu;class mu{static getContext(){return void 0===pu&&(pu=new(window.AudioContext||window.webkitAudioContext)),pu}static setContext(t){pu=t}}const fu=new Mn,gu=new Mn,_u=new Mn;class vu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=xu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=xu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function xu(){return("undefined"==typeof performance?Date:performance).now()}const yu=new We,Mu=new ke,Su=new We,bu=new We;class Tu extends jn{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(!0===this.isPlaying)return void console.warn("THREE.Audio: Audio is already playing.");if(!1===this.hasPlaybackControl)return void console.warn("THREE.Audio: this Audio has no playback control.");this._startedAt=this.context.currentTime+t;const e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(!1!==this.hasPlaybackControl)return!0===this.isPlaying&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,!0===this.loop&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this;console.warn("THREE.Audio: this Audio has no playback control.")}stop(){if(!1!==this.hasPlaybackControl)return this._progress=0,null!==this.source&&(this.source.stop(),this.source.onended=null),this.isPlaying=!1,this;console.warn("THREE.Audio: this Audio has no playback control.")}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(!1!==this._connected){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),!0===this._connected?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){if(this.detune=t,void 0!==this.source.detune)return!0===this.isPlaying&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(!1!==this.hasPlaybackControl)return this.playbackRate=t,!0===this.isPlaying&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this;console.warn("THREE.Audio: this Audio has no playback control.")}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return!1===this.hasPlaybackControl?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(!1!==this.hasPlaybackControl)return this.loop=t,!0===this.isPlaying&&(this.source.loop=this.loop),this;console.warn("THREE.Audio: this Audio has no playback control.")}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}}const Eu=new We,wu=new ke,Au=new We,Ru=new We;class Cu{constructor(t,e,n){let i,r,s;switch(this.binding=t,this.valueSize=n,e){case"quaternion":i=this._slerp,r=this._slerpAdditive,s=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(6*n),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,s=this._setAdditiveIdentityOther,this.buffer=new Array(5*n);break;default:i=this._lerp,r=this._lerpAdditive,s=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(5*n)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=s,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,r=t*i+i;let s=this.cumulativeWeight;if(0===s){for(let t=0;t!==i;++t)n[r+t]=n[t];s=e}else{s+=e;const t=e/s;this._mixBufferRegion(n,r,0,t,i)}this.cumulativeWeight=s}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;0===this.cumulativeWeightAdditive&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,s=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const t=e*this._origIndex;this._mixBufferRegion(n,i,t,1-r,e)}s>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let t=e,r=e+e;t!==r;++t)if(n[t]!==n[t+e]){a.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let t=n,r=i;t!==r;++t)e[t]=e[i+t%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=3*this.valueSize;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let i=0;i!==r;++i)t[e+i]=t[n+i]}_slerp(t,e,n,i){ke.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){const s=this._workIndex*r;ke.multiplyQuaternionsFlat(t,s,t,e,t,n),ke.slerpFlat(t,e,t,e,t,s,i)}_lerp(t,e,n,i,r){const s=1-i;for(let a=0;a!==r;++a){const r=e+a;t[r]=t[r]*s+t[n+a]*i}}_lerpAdditive(t,e,n,i,r){for(let s=0;s!==r;++s){const r=e+s;t[r]=t[r]+t[n+s]*i}}}const Lu="\\[\\]\\.:\\/",Pu=new RegExp("["+Lu+"]","g"),Iu="[^"+Lu+"]",Uu="[^"+Lu.replace("\\.","")+"]",Du=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Iu)+/(WCOD+)?/.source.replace("WCOD",Uu)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Iu)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Iu)+"$"),Nu=["material","materials","bones","map"];class Ou{constructor(t,e,n){this.path=e,this.parsedPath=n||Ou.parseTrackName(e),this.node=Ou.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Ou.Composite(t,e,n):new Ou(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pu,"")}static parseTrackName(t){const e=Du.exec(t);if(null===e)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(void 0!==i&&-1!==i){const t=n.nodeName.substring(i+1);-1!==Nu.indexOf(t)&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=t)}if(null===n.propertyName||0===n.propertyName.length)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(void 0===e||""===e||"."===e||-1===e||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(void 0!==n)return n}if(t.children){const n=function(t){for(let i=0;i<t.length;i++){const r=t[i];if(r.name===e||r.uuid===e)return r;const s=n(r.children);if(s)return s}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=Ou.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let i=e.objectIndex;switch(n){case"materials":if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let e=0;e<t.length;e++)if(t[e].name===i){i=e;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(void 0===t[n])return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[n]}if(void 0!==i){if(void 0===t[i])return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[i]}}const s=t[i];if(void 0===s){const n=e.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+n+"."+i+" but it wasn't found.",t)}let a=this.Versioning.None;this.targetObject=t,void 0!==t.needsUpdate?a=this.Versioning.NeedsUpdate:void 0!==t.matrixWorldNeedsUpdate&&(a=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(void 0!==r){if("morphTargetInfluences"===i){if(!t.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);void 0!==t.morphTargetDictionary[r]&&(r=t.morphTargetDictionary[r])}o=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else void 0!==s.fromArray&&void 0!==s.toArray?(o=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(o=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ou.Composite=class{constructor(t,e,n){const i=n||Ou.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];void 0!==i&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ou.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ou.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ou.prototype.GetterByBindingType=[Ou.prototype._getValue_direct,Ou.prototype._getValue_array,Ou.prototype._getValue_arrayElement,Ou.prototype._getValue_toArray],Ou.prototype.SetterByBindingTypeAndVersioning=[[Ou.prototype._setValue_direct,Ou.prototype._setValue_direct_setNeedsUpdate,Ou.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ou.prototype._setValue_array,Ou.prototype._setValue_array_setNeedsUpdate,Ou.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ou.prototype._setValue_arrayElement,Ou.prototype._setValue_arrayElement_setNeedsUpdate,Ou.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ou.prototype._setValue_fromArray,Ou.prototype._setValue_fromArray_setNeedsUpdate,Ou.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Fu{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const r=e.tracks,s=r.length,a=new Array(s),o={endingStart:It,endingEnd:It};for(let t=0;t!==s;++t){const e=r[t].createInterpolant(null);a[t]=e,e.settings=o}this._interpolantSettings=o,this._interpolants=a,this._propertyBindings=new Array(s),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&0!==this.timeScale&&null===this._startTime&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const n=this._clip.duration,i=t._clip.duration,r=i/n,s=n/i;t.warp(1,r,e),this.warp(s,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return null!==t&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,r=i.time,s=this.timeScale;let a=this._timeScaleInterpolant;null===a&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,o[1]=r+n,l[0]=t/s,l[1]=e/s,this}stopWarping(){const t=this._timeScaleInterpolant;return null!==t&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled)return void this._updateWeight(t);const r=this._startTime;if(null!==r){const i=(t-r)*n;i<0||0===n?e=0:(this._startTime=null,e=n*i)}e*=this._updateTimeScale(t);const s=this._updateTime(e),a=this._updateWeight(t);if(a>0){const t=this._interpolants,e=this._propertyBindings;if(this.blendMode===Ot)for(let n=0,i=t.length;n!==i;++n)t[n].evaluate(s),e[n].accumulateAdditive(a);else for(let n=0,r=t.length;n!==r;++n)t[n].evaluate(s),e[n].accumulate(i,a)}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(null!==n){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),0===i&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(null!==n){e*=n.evaluate(t)[0],t>n.parameterPositions[1]&&(this.stopWarping(),0===e?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,r=this._loopCount;const s=2202===n;if(0===t)return-1===r?i:s&&1==(1&r)?e-i:i;if(2200===n){-1===r&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else{if(!(i<0)){this.time=i;break t}i=0}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(-1===r&&(t>=0?(r=0,this._setEndings(!0,0===this.repetitions,s)):this._setEndings(0===this.repetitions,!0,s)),i>=e||i<0){const n=Math.floor(i/e);i-=e*n,r+=Math.abs(n);const a=this.repetitions-r;if(a<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(1===a){const e=t<0;this._setEndings(e,!e,s)}else this._setEndings(!1,!1,s);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:n})}}else this.time=i;if(s&&1==(1&r))return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=Ut,i.endingEnd=Ut):(i.endingStart=t?this.zeroSlopeAtStart?Ut:It:Dt,i.endingEnd=e?this.zeroSlopeAtEnd?Ut:It:Dt)}_scheduleFading(t,e,n){const i=this._mixer,r=i.time;let s=this._weightInterpolant;null===s&&(s=i._lendControlInterpolant(),this._weightInterpolant=s);const a=s.parameterPositions,o=s.sampleValues;return a[0]=r,o[0]=e,a[1]=r+t,o[1]=n,this}}const Bu=new Float32Array(1);class zu{constructor(t){this.value=t}clone(){return new zu(void 0===this.value.clone?this.value:this.value.clone())}}let Gu=0;function Hu(t,e){return t.distance-e.distance}function Vu(t,e,n,i){if(t.layers.test(e.layers)&&t.raycast(e,n),!0===i){const i=t.children;for(let t=0,r=i.length;t<r;t++)Vu(i[t],e,n,!0)}}const ku=new me;const Wu=new We,Xu=new We;const ju=new We;const qu=new We,Yu=new Mn,Zu=new Mn;function Ju(t){const e=[];!0===t.isBone&&e.push(t);for(let n=0;n<t.children.length;n++)e.push.apply(e,Ju(t.children[n]));return e}const Ku=new We,$u=new ci,Qu=new ci;const td=new We,ed=new We,nd=new We;const id=new We,rd=new rr;function sd(t,e,n,i,r,s,a){id.set(r,s,a).unproject(i);const o=e[t];if(void 0!==o){const t=n.getAttribute("position");for(let e=0,n=o.length;e<n;e++)t.setXYZ(o[e],id.x,id.y,id.z)}}const ad=new qe;const od=new We;let ld,cd;"undefined"!=typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:e}})),"undefined"!=typeof window&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=e),t.ACESFilmicToneMapping=_,t.AddEquation=o,t.AddOperation=d,t.AdditiveAnimationBlendMode=Ot,t.AdditiveBlending=2,t.AgXToneMapping=x,t.AlphaFormat=1021,t.AlwaysCompare=519,t.AlwaysDepth=1,t.AlwaysStencilFunc=519,t.AmbientLight=nu,t.AnimationAction=Fu,t.AnimationClip=Ph,t.AnimationLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new zh(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(t,(function(n){try{e(r.parse(JSON.parse(n)))}catch(e){i?i(e):console.error(e),r.manager.itemError(t)}}),n,i)}parse(t){const e=[];for(let n=0;n<t.length;n++){const i=Ph.parse(t[n]);e.push(i)}return e}},t.AnimationMixer=class extends te{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,s=t._propertyBindings,a=t._interpolants,o=n.uuid,l=this._bindingsByRootAndName;let c=l[o];void 0===c&&(c={},l[o]=c);for(let t=0;t!==r;++t){const r=i[t],l=r.name;let h=c[l];if(void 0!==h)++h.referenceCount,s[t]=h;else{if(h=s[t],void 0!==h){null===h._cacheIndex&&(++h.referenceCount,this._addInactiveBinding(h,o,l));continue}const i=e&&e._propertyBindings[t].binding.parsedPath;h=new Cu(Ou.create(n,l,i),r.ValueTypeName,r.getValueSize()),++h.referenceCount,this._addInactiveBinding(h,o,l),s[t]=h}a[t].resultBuffer=h.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(null===t._cacheIndex){const e=(t._localRoot||this._root).uuid,n=t._clip.uuid,i=this._actionsByClip[n];this._bindAction(t,i&&i.knownActions[0]),this._addInactiveAction(t,n,e)}const e=t._propertyBindings;for(let t=0,n=e.length;t!==n;++t){const n=e[t];0==n.useCount++&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let t=0,n=e.length;t!==n;++t){const n=e[t];0==--n.useCount&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return null!==e&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,r=this._actionsByClip;let s=r[e];if(void 0===s)s={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=s;else{const e=s.knownActions;t._byClipCacheIndex=e.length,e.push(t)}t._cacheIndex=i.length,i.push(t),s.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const r=t._clip.uuid,s=this._actionsByClip,a=s[r],o=a.knownActions,l=o[o.length-1],c=t._byClipCacheIndex;l._byClipCacheIndex=c,o[c]=l,o.pop(),t._byClipCacheIndex=null;delete a.actionByRoot[(t._localRoot||this._root).uuid],0===o.length&&delete s[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let t=0,n=e.length;t!==n;++t){const n=e[t];0==--n.referenceCount&&this._removeInactiveBinding(n)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,r=this._bindings;let s=i[e];void 0===s&&(s={},i[e]=s),s[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,s=this._bindingsByRootAndName,a=s[i],o=e[e.length-1],l=t._cacheIndex;o._cacheIndex=l,e[l]=o,e.pop(),delete a[r],0===Object.keys(a).length&&delete s[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return void 0===n&&(n=new Mh(new Float32Array(2),new Float32Array(2),1,Bu),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){const i=e||this._root,r=i.uuid;let s="string"==typeof t?Ph.findByName(i,t):t;const a=null!==s?s.uuid:t,o=this._actionsByClip[a];let l=null;if(void 0===n&&(n=null!==s?s.blendMode:Nt),void 0!==o){const t=o.actionByRoot[r];if(void 0!==t&&t.blendMode===n)return t;l=o.knownActions[0],null===s&&(s=l._clip)}if(null===s)return null;const c=new Fu(this,s,e,n);return this._bindAction(c,l),this._addInactiveAction(c,a,r),c}existingAction(t,e){const n=e||this._root,i=n.uuid,r="string"==typeof t?Ph.findByName(n,t):t,s=r?r.uuid:t,a=this._actionsByClip[s];return void 0!==a&&a.actionByRoot[i]||null}stopAllAction(){const t=this._actions;for(let e=this._nActiveActions-1;e>=0;--e)t[e].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),s=this._accuIndex^=1;for(let a=0;a!==n;++a){e[a]._update(i,t,r,s)}const a=this._bindings,o=this._nActiveBindings;for(let t=0;t!==o;++t)a[t].apply(s);return this}setTime(t){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(void 0!==r){const t=r.knownActions;for(let n=0,i=t.length;n!==i;++n){const i=t[n];this._deactivateAction(i);const r=i._cacheIndex,s=e[e.length-1];i._cacheIndex=null,i._byClipCacheIndex=null,s._cacheIndex=r,e[r]=s,e.pop(),this._removeInactiveBindingsForAction(i)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const t in n){const i=n[t].actionByRoot[e];void 0!==i&&(this._deactivateAction(i),this._removeInactiveAction(i))}const i=this._bindingsByRootAndName[e];if(void 0!==i)for(const t in i){const e=i[t];e.restoreOriginalState(),this._removeInactiveBinding(e)}}uncacheAction(t,e){const n=this.existingAction(t,e);null!==n&&(this._deactivateAction(n),this._removeInactiveAction(n))}},t.AnimationObjectGroup=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=se(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;const t={};this._indicesByUUID=t;for(let e=0,n=arguments.length;e!==n;++e)t[arguments[e].uuid]=e;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};const e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){const t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,s=r.length;let a,o=t.length,l=this.nCachedObjects_;for(let c=0,h=arguments.length;c!==h;++c){const h=arguments[c],u=h.uuid;let d=e[u];if(void 0===d){d=o++,e[u]=d,t.push(h);for(let t=0,e=s;t!==e;++t)r[t].push(new Ou(h,n[t],i[t]))}else if(d<l){a=t[d];const o=--l,c=t[o];e[c.uuid]=d,t[d]=c,e[u]=o,t[o]=h;for(let t=0,e=s;t!==e;++t){const e=r[t],s=e[o];let a=e[d];e[d]=s,void 0===a&&(a=new Ou(h,n[t],i[t])),e[o]=a}}else t[d]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){const t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_;for(let s=0,a=arguments.length;s!==a;++s){const a=arguments[s],o=a.uuid,l=e[o];if(void 0!==l&&l>=r){const s=r++,c=t[s];e[c.uuid]=l,t[l]=c,e[o]=s,t[s]=a;for(let t=0,e=i;t!==e;++t){const e=n[t],i=e[s],r=e[l];e[l]=i,e[s]=r}}}this.nCachedObjects_=r}uncache(){const t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_,s=t.length;for(let a=0,o=arguments.length;a!==o;++a){const o=arguments[a].uuid,l=e[o];if(void 0!==l)if(delete e[o],l<r){const a=--r,o=t[a],c=--s,h=t[c];e[o.uuid]=l,t[l]=o,e[h.uuid]=a,t[a]=h,t.pop();for(let t=0,e=i;t!==e;++t){const e=n[t],i=e[a],r=e[c];e[l]=i,e[a]=r,e.pop()}}else{const r=--s,a=t[r];r>0&&(e[a.uuid]=l),t[l]=a,t.pop();for(let t=0,e=i;t!==e;++t){const e=n[t];e[l]=e[r],e.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){const n=this._bindingsIndicesByPath;let i=n[t];const r=this._bindings;if(void 0!==i)return r[i];const s=this._paths,a=this._parsedPaths,o=this._objects,l=o.length,c=this.nCachedObjects_,h=new Array(l);i=r.length,n[t]=i,s.push(t),a.push(e),r.push(h);for(let n=c,i=o.length;n!==i;++n){const i=o[n];h[n]=new Ou(i,t,e)}return h}unsubscribe_(t){const e=this._bindingsIndicesByPath,n=e[t];if(void 0!==n){const i=this._paths,r=this._parsedPaths,s=this._bindings,a=s.length-1,o=s[a];e[t[a]]=n,s[n]=o,s.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},t.AnimationUtils=vh,t.ArcCurve=Ol,t.ArrayCamera=qa,t.ArrowHelper=class extends jn{constructor(t=new We(0,0,1),e=new We(0,0,0),n=1,i=16776960,r=.2*n,s=.2*r){super(),this.type="ArrowHelper",void 0===ld&&(ld=new Ii,ld.setAttribute("position",new Ti([0,0,0,0,1,0],3)),cd=new sc(0,.5,1,5,1),cd.translate(0,-.5,0)),this.position.copy(e),this.line=new Ml(ld,new fl({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ji(cd,new pi({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,s)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{od.set(t.z,0,-t.x).normalize();const e=Math.acos(t.y);this.quaternion.setFromAxisAngle(od,e)}}setLength(t,e=.2*t,n=.2*e){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},t.AttachedBindMode=y,t.Audio=Tu,t.AudioAnalyser=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0;const e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},t.AudioContext=mu,t.AudioListener=class extends jn{constructor(){super(),this.type="AudioListener",this.context=mu.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new vu}getInput(){return this.gain}removeFilter(){return null!==this.filter&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return null!==this.filter?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t);const e=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(yu,Mu,Su),bu.set(0,0,-1).applyQuaternion(Mu),e.positionX){const t=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(yu.x,t),e.positionY.linearRampToValueAtTime(yu.y,t),e.positionZ.linearRampToValueAtTime(yu.z,t),e.forwardX.linearRampToValueAtTime(bu.x,t),e.forwardY.linearRampToValueAtTime(bu.y,t),e.forwardZ.linearRampToValueAtTime(bu.z,t),e.upX.linearRampToValueAtTime(n.x,t),e.upY.linearRampToValueAtTime(n.y,t),e.upZ.linearRampToValueAtTime(n.z,t)}else e.setPosition(yu.x,yu.y,yu.z),e.setOrientation(bu.x,bu.y,bu.z,n.x,n.y,n.z)}},t.AudioLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new zh(this.manager);function a(e){i?i(e):console.error(e),r.manager.itemError(t)}s.setResponseType("arraybuffer"),s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(t,(function(t){try{const n=t.slice(0);mu.getContext().decodeAudioData(n,(function(t){e(t)})).catch(a)}catch(t){a(t)}}),n,i)}},t.AxesHelper=class extends Tl{constructor(t=1){const e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=new Ii;n.setAttribute("position",new Ti(e,3)),n.setAttribute("color",new Ti([1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],3));super(n,new fl({vertexColors:!0,toneMapped:!1})),this.type="AxesHelper"}setColors(t,e,n){const i=new ci,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},t.BackSide=a,t.BasicDepthPacking=3200,t.BasicShadowMap=0,t.BatchedMesh=ml,t.Bone=Bo,t.BooleanKeyframeTrack=Th,t.Box2=class{constructor(t=new me(1/0,1/0),e=new me(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ku.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return(new this.constructor).copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ku).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},t.Box3=qe,t.Box3Helper=class extends Tl{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Ii;i.setIndex(new Mi(n,1)),i.setAttribute("position",new Ti([1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],3)),super(i,new fl({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){const e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}},t.BoxGeometry=$i,t.BoxHelper=class extends Tl{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new Ii;r.setIndex(new Mi(n,1)),r.setAttribute("position",new Mi(i,3)),super(r,new fl({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(t){if(void 0!==t&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),void 0!==this.object&&ad.setFromObject(this.object),ad.isEmpty())return;const e=ad.min,n=ad.max,i=this.geometry.attributes.position,r=i.array;r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=e.x,r[4]=n.y,r[5]=n.z,r[6]=e.x,r[7]=e.y,r[8]=n.z,r[9]=n.x,r[10]=e.y,r[11]=n.z,r[12]=n.x,r[13]=n.y,r[14]=e.z,r[15]=e.x,r[16]=n.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=n.x,r[22]=e.y,r[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},t.BufferAttribute=Mi,t.BufferGeometry=Ii,t.BufferGeometryLoader=cu,t.ByteType=1010,t.Cache=Uh,t.Camera=rr,t.CameraHelper=class extends Tl{constructor(t){const e=new Ii,n=new fl({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],s={};function a(t,e){o(t),o(e)}function o(t){i.push(0,0,0),r.push(0,0,0),void 0===s[t]&&(s[t]=[]),s[t].push(i.length/3-1)}a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4"),e.setAttribute("position",new Ti(i,3)),e.setAttribute("color",new Ti(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=s,this.update();const l=new ci(16755200),c=new ci(16711680),h=new ci(43775),u=new ci(16777215),d=new ci(3355443);this.setColors(l,c,h,u,d)}setColors(t,e,n,i,r){const s=this.geometry.getAttribute("color");s.setXYZ(0,t.r,t.g,t.b),s.setXYZ(1,t.r,t.g,t.b),s.setXYZ(2,t.r,t.g,t.b),s.setXYZ(3,t.r,t.g,t.b),s.setXYZ(4,t.r,t.g,t.b),s.setXYZ(5,t.r,t.g,t.b),s.setXYZ(6,t.r,t.g,t.b),s.setXYZ(7,t.r,t.g,t.b),s.setXYZ(8,t.r,t.g,t.b),s.setXYZ(9,t.r,t.g,t.b),s.setXYZ(10,t.r,t.g,t.b),s.setXYZ(11,t.r,t.g,t.b),s.setXYZ(12,t.r,t.g,t.b),s.setXYZ(13,t.r,t.g,t.b),s.setXYZ(14,t.r,t.g,t.b),s.setXYZ(15,t.r,t.g,t.b),s.setXYZ(16,t.r,t.g,t.b),s.setXYZ(17,t.r,t.g,t.b),s.setXYZ(18,t.r,t.g,t.b),s.setXYZ(19,t.r,t.g,t.b),s.setXYZ(20,t.r,t.g,t.b),s.setXYZ(21,t.r,t.g,t.b),s.setXYZ(22,t.r,t.g,t.b),s.setXYZ(23,t.r,t.g,t.b),s.setXYZ(24,e.r,e.g,e.b),s.setXYZ(25,e.r,e.g,e.b),s.setXYZ(26,e.r,e.g,e.b),s.setXYZ(27,e.r,e.g,e.b),s.setXYZ(28,e.r,e.g,e.b),s.setXYZ(29,e.r,e.g,e.b),s.setXYZ(30,e.r,e.g,e.b),s.setXYZ(31,e.r,e.g,e.b),s.setXYZ(32,n.r,n.g,n.b),s.setXYZ(33,n.r,n.g,n.b),s.setXYZ(34,n.r,n.g,n.b),s.setXYZ(35,n.r,n.g,n.b),s.setXYZ(36,n.r,n.g,n.b),s.setXYZ(37,n.r,n.g,n.b),s.setXYZ(38,i.r,i.g,i.b),s.setXYZ(39,i.r,i.g,i.b),s.setXYZ(40,r.r,r.g,r.b),s.setXYZ(41,r.r,r.g,r.b),s.setXYZ(42,r.r,r.g,r.b),s.setXYZ(43,r.r,r.g,r.b),s.setXYZ(44,r.r,r.g,r.b),s.setXYZ(45,r.r,r.g,r.b),s.setXYZ(46,r.r,r.g,r.b),s.setXYZ(47,r.r,r.g,r.b),s.setXYZ(48,r.r,r.g,r.b),s.setXYZ(49,r.r,r.g,r.b),s.needsUpdate=!0}update(){const t=this.geometry,e=this.pointMap;rd.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),sd("c",e,t,rd,0,0,-1),sd("t",e,t,rd,0,0,1),sd("n1",e,t,rd,-1,-1,-1),sd("n2",e,t,rd,1,-1,-1),sd("n3",e,t,rd,-1,1,-1),sd("n4",e,t,rd,1,1,-1),sd("f1",e,t,rd,-1,-1,1),sd("f2",e,t,rd,1,-1,1),sd("f3",e,t,rd,-1,1,1),sd("f4",e,t,rd,1,1,1),sd("u1",e,t,rd,.7,1.1,-1),sd("u2",e,t,rd,-.7,1.1,-1),sd("u3",e,t,rd,0,2,-1),sd("cf1",e,t,rd,-1,0,1),sd("cf2",e,t,rd,1,0,1),sd("cf3",e,t,rd,0,-1,1),sd("cf4",e,t,rd,0,1,1),sd("cn1",e,t,rd,-1,0,-1),sd("cn2",e,t,rd,1,0,-1),sd("cn3",e,t,rd,0,-1,-1),sd("cn4",e,t,rd,0,1,-1),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}},t.CanvasTexture=class extends Fe{constructor(t,e,n,i,r,s,a,o,l){super(t,e,n,i,r,s,a,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},t.CapsuleGeometry=ic,t.CatmullRomCurve3=Vl,t.CineonToneMapping=g,t.CircleGeometry=rc,t.ClampToEdgeWrapping=C,t.Clock=vu,t.Color=ci,t.ColorKeyframeTrack=Eh,t.ColorManagement=Re,t.CompressedArrayTexture=class extends Ul{constructor(t,e,n,i,r,s){super(t,e,n,r,s),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=C}},t.CompressedCubeTexture=class extends Ul{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,b),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},t.CompressedTexture=Ul,t.CompressedTextureLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=this,s=[],a=new Ul,o=new zh(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(r.withCredentials);let l=0;function c(c){o.load(t[c],(function(t){const n=r.parse(t,!0);s[c]={width:n.width,height:n.height,format:n.format,mipmaps:n.mipmaps},l+=1,6===l&&(1===n.mipmapCount&&(a.minFilter=D),a.image=s,a.format=n.format,a.needsUpdate=!0,e&&e(a))}),n,i)}if(Array.isArray(t))for(let e=0,n=t.length;e<n;++e)c(e);else o.load(t,(function(t){const n=r.parse(t,!0);if(n.isCubemap){const t=n.mipmaps.length/n.mipmapCount;for(let e=0;e<t;e++){s[e]={mipmaps:[]};for(let t=0;t<n.mipmapCount;t++)s[e].mipmaps.push(n.mipmaps[e*n.mipmapCount+t]),s[e].format=n.format,s[e].width=n.width,s[e].height=n.height}a.image=s}else a.image.width=n.width,a.image.height=n.height,a.mipmaps=n.mipmaps;1===n.mipmapCount&&(a.minFilter=D),a.format=n.format,a.needsUpdate=!0,e&&e(a)}),n,i);return a}},t.ConeGeometry=ac,t.ConstantAlphaFactor=213,t.ConstantColorFactor=211,t.CubeCamera=or,t.CubeReflectionMapping=b,t.CubeRefractionMapping=T,t.CubeTexture=lr,t.CubeTextureLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=new lr;r.colorSpace=Gt;const s=new Gh(this.manager);s.setCrossOrigin(this.crossOrigin),s.setPath(this.path);let a=0;function o(n){s.load(t[n],(function(t){r.images[n]=t,a++,6===a&&(r.needsUpdate=!0,e&&e(r))}),void 0,i)}for(let e=0;e<t.length;++e)o(e);return r}},t.CubeUVReflectionMapping=A,t.CubicBezierCurve=jl,t.CubicBezierCurve3=ql,t.CubicInterpolant=yh,t.CullFaceBack=1,t.CullFaceFront=2,t.CullFaceFrontBack=3,t.CullFaceNone=0,t.Curve=Dl,t.CurvePath=tc,t.CustomBlending=5,t.CustomToneMapping=v,t.CylinderGeometry=sc,t.Cylindrical=class{constructor(t=1,e=0,n=0){return this.radius=t,this.theta=e,this.y=n,this}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return(new this.constructor).copy(this)}},t.Data3DTexture=Ve,t.DataArrayTexture=He,t.DataTexture=zo,t.DataTextureLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=this,s=new zo,a=new zh(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,(function(t){let n;try{n=r.parse(t)}catch(t){if(void 0===i)return void console.error(t);i(t)}void 0!==n.image?s.image=n.image:void 0!==n.data&&(s.image.width=n.width,s.image.height=n.height,s.image.data=n.data),s.wrapS=void 0!==n.wrapS?n.wrapS:C,s.wrapT=void 0!==n.wrapT?n.wrapT:C,s.magFilter=void 0!==n.magFilter?n.magFilter:D,s.minFilter=void 0!==n.minFilter?n.minFilter:D,s.anisotropy=void 0!==n.anisotropy?n.anisotropy:1,void 0!==n.colorSpace?s.colorSpace=n.colorSpace:void 0!==n.encoding&&(s.encoding=n.encoding),void 0!==n.flipY&&(s.flipY=n.flipY),void 0!==n.format&&(s.format=n.format),void 0!==n.type&&(s.type=n.type),void 0!==n.mipmaps&&(s.mipmaps=n.mipmaps,s.minFilter=O),1===n.mipmapCount&&(s.minFilter=D),void 0!==n.generateMipmaps&&(s.generateMipmaps=n.generateMipmaps),s.needsUpdate=!0,e&&e(s,n)}),n,i),s}},t.DataUtils=vi,t.DecrementStencilOp=7683,t.DecrementWrapStencilOp=34056,t.DefaultLoadingManager=Nh,t.DepthFormat=q,t.DepthStencilFormat=Y,t.DepthTexture=ns,t.DetachedBindMode=M,t.DirectionalLight=eu,t.DirectionalLightHelper=class extends jn{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",void 0===e&&(e=1);let i=new Ii;i.setAttribute("position",new Ti([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));const r=new fl({fog:!1,toneMapped:!1});this.lightPlane=new Ml(i,r),this.add(this.lightPlane),i=new Ii,i.setAttribute("position",new Ti([0,0,0,0,0,1],3)),this.targetLine=new Ml(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),td.setFromMatrixPosition(this.light.matrixWorld),ed.setFromMatrixPosition(this.light.target.matrixWorld),nd.subVectors(ed,td),this.lightPlane.lookAt(ed),void 0!==this.color?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(ed),this.targetLine.scale.z=nd.length()}},t.DiscreteInterpolant=Sh,t.DisplayP3ColorSpace=Vt,t.DodecahedronGeometry=lc,t.DoubleSide=2,t.DstAlphaFactor=206,t.DstColorFactor=208,t.DynamicCopyUsage=35050,t.DynamicDrawUsage=35048,t.DynamicReadUsage=35049,t.EdgesGeometry=pc,t.EllipseCurve=Nl,t.EqualCompare=514,t.EqualDepth=4,t.EqualStencilFunc=514,t.EquirectangularReflectionMapping=E,t.EquirectangularRefractionMapping=w,t.Euler=Pn,t.EventDispatcher=te,t.ExtrudeGeometry=kc,t.FileLoader=zh,t.Float16BufferAttribute=class extends Mi{constructor(t,e,n){super(new Uint16Array(t),e,n),this.isFloat16BufferAttribute=!0}getX(t){let e=_i(this.array[t*this.itemSize]);return this.normalized&&(e=ue(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=gi(e),this}getY(t){let e=_i(this.array[t*this.itemSize+1]);return this.normalized&&(e=ue(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=gi(e),this}getZ(t){let e=_i(this.array[t*this.itemSize+2]);return this.normalized&&(e=ue(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=gi(e),this}getW(t){let e=_i(this.array[t*this.itemSize+3]);return this.normalized&&(e=ue(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=gi(e),this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=gi(e),this.array[t+1]=gi(n),this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.array[t+0]=gi(e),this.array[t+1]=gi(n),this.array[t+2]=gi(i),this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),r=de(r,this.array)),this.array[t+0]=gi(e),this.array[t+1]=gi(n),this.array[t+2]=gi(i),this.array[t+3]=gi(r),this}},t.Float32BufferAttribute=Ti,t.Float64BufferAttribute=class extends Mi{constructor(t,e,n){super(new Float64Array(t),e,n)}},t.FloatType=H,t.Fog=io,t.FogExp2=no,t.FramebufferTexture=class extends Fe{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=P,this.minFilter=P,this.generateMipmaps=!1,this.needsUpdate=!0}},t.FrontSide=s,t.Frustum=gr,t.GLBufferAttribute=class{constructor(t,e,n,i,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.version=0}set needsUpdate(t){!0===t&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},t.GLSL1="100",t.GLSL3=Jt,t.GreaterCompare=516,t.GreaterDepth=6,t.GreaterEqualCompare=518,t.GreaterEqualDepth=5,t.GreaterEqualStencilFunc=518,t.GreaterStencilFunc=516,t.GridHelper=class extends Tl{constructor(t=10,e=10,n=4473924,i=8947848){n=new ci(n),i=new ci(i);const r=e/2,s=t/e,a=t/2,o=[],l=[];for(let t=0,c=0,h=-a;t<=e;t++,h+=s){o.push(-a,0,h,a,0,h),o.push(h,0,-a,h,0,a);const e=t===r?n:i;e.toArray(l,c),c+=3,e.toArray(l,c),c+=3,e.toArray(l,c),c+=3,e.toArray(l,c),c+=3}const c=new Ii;c.setAttribute("position",new Ti(o,3)),c.setAttribute("color",new Ti(l,3));super(c,new fl({vertexColors:!0,toneMapped:!1})),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},t.Group=Ya,t.HalfFloatType=V,t.HemisphereLight=Vh,t.HemisphereLightHelper=class extends jn{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";const i=new jc(e);i.rotateY(.5*Math.PI),this.material=new pi({wireframe:!0,fog:!1,toneMapped:!1}),void 0===this.color&&(this.material.vertexColors=!0);const r=i.getAttribute("position"),s=new Float32Array(3*r.count);i.setAttribute("color",new Mi(s,3)),this.add(new Ji(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){const t=this.children[0];if(void 0!==this.color)this.material.color.set(this.color);else{const e=t.geometry.getAttribute("color");$u.copy(this.light.color),Qu.copy(this.light.groundColor);for(let t=0,n=e.count;t<n;t++){const i=t<n/2?$u:Qu;e.setXYZ(t,i.r,i.g,i.b)}e.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),t.lookAt(Ku.setFromMatrixPosition(this.light.matrixWorld).negate())}},t.IcosahedronGeometry=Xc,t.ImageBitmapLoader=class extends Oh{constructor(t){super(t),this.isImageBitmapLoader=!0,"undefined"==typeof createImageBitmap&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),"undefined"==typeof fetch&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){void 0===t&&(t=""),void 0!==this.path&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,s=Uh.get(t);if(void 0!==s)return r.manager.itemStart(t),s.then?void s.then((n=>{e&&e(n),r.manager.itemEnd(t)})).catch((t=>{i&&i(t)})):(setTimeout((function(){e&&e(s),r.manager.itemEnd(t)}),0),s);const a={};a.credentials="anonymous"===this.crossOrigin?"same-origin":"include",a.headers=this.requestHeader;const o=fetch(t,a).then((function(t){return t.blob()})).then((function(t){return createImageBitmap(t,Object.assign(r.options,{colorSpaceConversion:"none"}))})).then((function(n){return Uh.add(t,n),e&&e(n),r.manager.itemEnd(t),n})).catch((function(e){i&&i(e),Uh.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)}));Uh.add(t,o),r.manager.itemStart(t)}},t.ImageLoader=Gh,t.ImageUtils=Ie,t.IncrementStencilOp=7682,t.IncrementWrapStencilOp=34055,t.InstancedBufferAttribute=ko,t.InstancedBufferGeometry=lu,t.InstancedInterleavedBuffer=class extends so{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},t.InstancedMesh=Ko,t.Int16BufferAttribute=class extends Mi{constructor(t,e,n){super(new Int16Array(t),e,n)}},t.Int32BufferAttribute=class extends Mi{constructor(t,e,n){super(new Int32Array(t),e,n)}},t.Int8BufferAttribute=class extends Mi{constructor(t,e,n){super(new Int8Array(t),e,n)}},t.IntType=z,t.InterleavedBuffer=so,t.InterleavedBufferAttribute=oo,t.Interpolant=xh,t.InterpolateDiscrete=Ct,t.InterpolateLinear=Lt,t.InterpolateSmooth=Pt,t.InvertStencilOp=5386,t.KeepStencilOp=Yt,t.KeyframeTrack=bh,t.LOD=Ao,t.LatheGeometry=nc,t.Layers=In,t.LessCompare=513,t.LessDepth=2,t.LessEqualCompare=515,t.LessEqualDepth=3,t.LessEqualStencilFunc=515,t.LessStencilFunc=513,t.Light=Hh,t.LightProbe=su,t.Line=Ml,t.Line3=class{constructor(t=new We,e=new We){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Wu.subVectors(t,this.start),Xu.subVectors(this.end,this.start);const n=Xu.dot(Xu);let i=Xu.dot(Wu)/n;return e&&(i=ae(i,0,1)),i}closestPointToPoint(t,e,n){const i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return(new this.constructor).copy(this)}},t.LineBasicMaterial=fl,t.LineCurve=Yl,t.LineCurve3=Zl,t.LineDashedMaterial=dh,t.LineLoop=El,t.LineSegments=Tl,t.LinearDisplayP3ColorSpace=kt,t.LinearEncoding=Ft,t.LinearFilter=D,t.LinearInterpolant=Mh,t.LinearMipMapLinearFilter=1008,t.LinearMipMapNearestFilter=1007,t.LinearMipmapLinearFilter=O,t.LinearMipmapNearestFilter=N,t.LinearSRGBColorSpace=Ht,t.LinearToneMapping=m,t.LinearTransfer=Wt,t.Loader=Oh,t.LoaderUtils=ou,t.LoadingManager=Dh,t.LoopOnce=2200,t.LoopPingPong=2202,t.LoopRepeat=2201,t.LuminanceAlphaFormat=1025,t.LuminanceFormat=1024,t.MOUSE={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},t.Material=di,t.MaterialLoader=au,t.MathUtils=pe,t.Matrix3=fe,t.Matrix4=Mn,t.MaxEquation=104,t.Mesh=Ji,t.MeshBasicMaterial=pi,t.MeshDepthMaterial=Ha,t.MeshDistanceMaterial=Va,t.MeshLambertMaterial=hh,t.MeshMatcapMaterial=uh,t.MeshNormalMaterial=ch,t.MeshPhongMaterial=oh,t.MeshPhysicalMaterial=ah,t.MeshStandardMaterial=sh,t.MeshToonMaterial=lh,t.MinEquation=103,t.MirroredRepeatWrapping=L,t.MixOperation=u,t.MultiplyBlending=4,t.MultiplyOperation=h,t.NearestFilter=P,t.NearestMipMapLinearFilter=1005,t.NearestMipMapNearestFilter=1004,t.NearestMipmapLinearFilter=U,t.NearestMipmapNearestFilter=I,t.NeverCompare=512,t.NeverDepth=0,t.NeverStencilFunc=512,t.NoBlending=0,t.NoColorSpace=zt,t.NoToneMapping=p,t.NormalAnimationBlendMode=Nt,t.NormalBlending=1,t.NotEqualCompare=517,t.NotEqualDepth=7,t.NotEqualStencilFunc=517,t.NumberKeyframeTrack=wh,t.Object3D=jn,t.ObjectLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=this,s=""===this.path?ou.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||s;const a=new zh(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,(function(n){let s=null;try{s=JSON.parse(n)}catch(e){return void 0!==i&&i(e),void console.error("THREE:ObjectLoader: Can't parse "+t+".",e.message)}const a=s.metadata;if(void 0===a||void 0===a.type||"geometry"===a.type.toLowerCase())return void 0!==i&&i(new Error("THREE.ObjectLoader: Can't load "+t)),void console.error("THREE.ObjectLoader: Can't load "+t);r.parse(s,e)}),n,i)}async loadAsync(t,e){const n=""===this.path?ou.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||n;const i=new zh(this.manager);i.setPath(this.path),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials);const r=await i.loadAsync(t,e),s=JSON.parse(r),a=s.metadata;if(void 0===a||void 0===a.type||"geometry"===a.type.toLowerCase())throw new Error("THREE.ObjectLoader: Can't load "+t);return await this.parseAsync(s)}parse(t,e){const n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),s=this.parseImages(t.images,(function(){void 0!==e&&e(l)})),a=this.parseTextures(t.textures,s),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,r,o,a,n),c=this.parseSkeletons(t.skeletons,l);if(this.bindSkeletons(l,c),void 0!==e){let t=!1;for(const e in s)if(s[e].data instanceof HTMLImageElement){t=!0;break}!1===t&&e(l)}return l}async parseAsync(t){const e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),s=this.parseTextures(t.textures,r),a=this.parseMaterials(t.materials,s),o=this.parseObject(t.object,i,a,s,e),l=this.parseSkeletons(t.skeletons,o);return this.bindSkeletons(o,l),o}parseShapes(t){const e={};if(void 0!==t)for(let n=0,i=t.length;n<i;n++){const i=(new mc).fromJSON(t[n]);e[i.uuid]=i}return e}parseSkeletons(t,e){const n={},i={};if(e.traverse((function(t){t.isBone&&(i[t.uuid]=t)})),void 0!==t)for(let e=0,r=t.length;e<r;e++){const r=(new Vo).fromJSON(t[e],i);n[r.uuid]=r}return n}parseGeometries(t,e){const n={};if(void 0!==t){const i=new cu;for(let r=0,s=t.length;r<s;r++){let s;const a=t[r];switch(a.type){case"BufferGeometry":case"InstancedBufferGeometry":s=i.parse(a);break;default:a.type in nh?s=nh[a.type].fromJSON(a,e):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${a.type}"`)}s.uuid=a.uuid,void 0!==a.name&&(s.name=a.name),void 0!==a.userData&&(s.userData=a.userData),n[a.uuid]=s}}return n}parseMaterials(t,e){const n={},i={};if(void 0!==t){const r=new au;r.setTextures(e);for(let e=0,s=t.length;e<s;e++){const s=t[e];void 0===n[s.uuid]&&(n[s.uuid]=r.parse(s)),i[s.uuid]=n[s.uuid]}}return i}parseAnimations(t){const e={};if(void 0!==t)for(let n=0;n<t.length;n++){const i=t[n],r=Ph.parse(i);e[r.uuid]=r}return e}parseImages(t,e){const n=this,i={};let r;function s(t){if("string"==typeof t){const e=t;return function(t){return n.manager.itemStart(t),r.load(t,(function(){n.manager.itemEnd(t)}),void 0,(function(){n.manager.itemError(t),n.manager.itemEnd(t)}))}(/^(\/\/)|([a-z]+:(\/\/)?)/i.test(e)?e:n.resourcePath+e)}return t.data?{data:xe(t.type,t.data),width:t.width,height:t.height}:null}if(void 0!==t&&t.length>0){const n=new Dh(e);r=new Gh(n),r.setCrossOrigin(this.crossOrigin);for(let e=0,n=t.length;e<n;e++){const n=t[e],r=n.url;if(Array.isArray(r)){const t=[];for(let e=0,n=r.length;e<n;e++){const n=s(r[e]);null!==n&&(n instanceof HTMLImageElement?t.push(n):t.push(new zo(n.data,n.width,n.height)))}i[n.uuid]=new De(t)}else{const t=s(n.url);i[n.uuid]=new De(t)}}}return i}async parseImagesAsync(t){const e=this,n={};let i;async function r(t){if("string"==typeof t){const n=t,r=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(n)?n:e.resourcePath+n;return await i.loadAsync(r)}return t.data?{data:xe(t.type,t.data),width:t.width,height:t.height}:null}if(void 0!==t&&t.length>0){i=new Gh(this.manager),i.setCrossOrigin(this.crossOrigin);for(let e=0,i=t.length;e<i;e++){const i=t[e],s=i.url;if(Array.isArray(s)){const t=[];for(let e=0,n=s.length;e<n;e++){const n=s[e],i=await r(n);null!==i&&(i instanceof HTMLImageElement?t.push(i):t.push(new zo(i.data,i.width,i.height)))}n[i.uuid]=new De(t)}else{const t=await r(i.url);n[i.uuid]=new De(t)}}}return n}parseTextures(t,e){function n(t,e){return"number"==typeof t?t:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",t),e[t])}const i={};if(void 0!==t)for(let r=0,s=t.length;r<s;r++){const s=t[r];void 0===s.image&&console.warn('THREE.ObjectLoader: No "image" specified for',s.uuid),void 0===e[s.image]&&console.warn("THREE.ObjectLoader: Undefined image",s.image);const a=e[s.image],o=a.data;let l;Array.isArray(o)?(l=new lr,6===o.length&&(l.needsUpdate=!0)):(l=o&&o.data?new zo:new Fe,o&&(l.needsUpdate=!0)),l.source=a,l.uuid=s.uuid,void 0!==s.name&&(l.name=s.name),void 0!==s.mapping&&(l.mapping=n(s.mapping,hu)),void 0!==s.channel&&(l.channel=s.channel),void 0!==s.offset&&l.offset.fromArray(s.offset),void 0!==s.repeat&&l.repeat.fromArray(s.repeat),void 0!==s.center&&l.center.fromArray(s.center),void 0!==s.rotation&&(l.rotation=s.rotation),void 0!==s.wrap&&(l.wrapS=n(s.wrap[0],uu),l.wrapT=n(s.wrap[1],uu)),void 0!==s.format&&(l.format=s.format),void 0!==s.internalFormat&&(l.internalFormat=s.internalFormat),void 0!==s.type&&(l.type=s.type),void 0!==s.colorSpace&&(l.colorSpace=s.colorSpace),void 0!==s.encoding&&(l.encoding=s.encoding),void 0!==s.minFilter&&(l.minFilter=n(s.minFilter,du)),void 0!==s.magFilter&&(l.magFilter=n(s.magFilter,du)),void 0!==s.anisotropy&&(l.anisotropy=s.anisotropy),void 0!==s.flipY&&(l.flipY=s.flipY),void 0!==s.generateMipmaps&&(l.generateMipmaps=s.generateMipmaps),void 0!==s.premultiplyAlpha&&(l.premultiplyAlpha=s.premultiplyAlpha),void 0!==s.unpackAlignment&&(l.unpackAlignment=s.unpackAlignment),void 0!==s.compareFunction&&(l.compareFunction=s.compareFunction),void 0!==s.userData&&(l.userData=s.userData),i[s.uuid]=l}return i}parseObject(t,e,n,i,r){let s,a,o;function l(t){return void 0===e[t]&&console.warn("THREE.ObjectLoader: Undefined geometry",t),e[t]}function c(t){if(void 0!==t){if(Array.isArray(t)){const e=[];for(let i=0,r=t.length;i<r;i++){const r=t[i];void 0===n[r]&&console.warn("THREE.ObjectLoader: Undefined material",r),e.push(n[r])}return e}return void 0===n[t]&&console.warn("THREE.ObjectLoader: Undefined material",t),n[t]}}function h(t){return void 0===i[t]&&console.warn("THREE.ObjectLoader: Undefined texture",t),i[t]}switch(t.type){case"Scene":s=new ro,void 0!==t.background&&(Number.isInteger(t.background)?s.background=new ci(t.background):s.background=h(t.background)),void 0!==t.environment&&(s.environment=h(t.environment)),void 0!==t.fog&&("Fog"===t.fog.type?s.fog=new io(t.fog.color,t.fog.near,t.fog.far):"FogExp2"===t.fog.type&&(s.fog=new no(t.fog.color,t.fog.density)),""!==t.fog.name&&(s.fog.name=t.fog.name)),void 0!==t.backgroundBlurriness&&(s.backgroundBlurriness=t.backgroundBlurriness),void 0!==t.backgroundIntensity&&(s.backgroundIntensity=t.backgroundIntensity);break;case"PerspectiveCamera":s=new sr(t.fov,t.aspect,t.near,t.far),void 0!==t.focus&&(s.focus=t.focus),void 0!==t.zoom&&(s.zoom=t.zoom),void 0!==t.filmGauge&&(s.filmGauge=t.filmGauge),void 0!==t.filmOffset&&(s.filmOffset=t.filmOffset),void 0!==t.view&&(s.view=Object.assign({},t.view));break;case"OrthographicCamera":s=new Lr(t.left,t.right,t.top,t.bottom,t.near,t.far),void 0!==t.zoom&&(s.zoom=t.zoom),void 0!==t.view&&(s.view=Object.assign({},t.view));break;case"AmbientLight":s=new nu(t.color,t.intensity);break;case"DirectionalLight":s=new eu(t.color,t.intensity);break;case"PointLight":s=new Qh(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":s=new iu(t.color,t.intensity,t.width,t.height);break;case"SpotLight":s=new Yh(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay);break;case"HemisphereLight":s=new Vh(t.color,t.groundColor,t.intensity);break;case"LightProbe":s=(new su).fromJSON(t);break;case"SkinnedMesh":a=l(t.geometry),o=c(t.material),s=new Fo(a,o),void 0!==t.bindMode&&(s.bindMode=t.bindMode),void 0!==t.bindMatrix&&s.bindMatrix.fromArray(t.bindMatrix),void 0!==t.skeleton&&(s.skeleton=t.skeleton);break;case"Mesh":a=l(t.geometry),o=c(t.material),s=new Ji(a,o);break;case"InstancedMesh":a=l(t.geometry),o=c(t.material);const e=t.count,n=t.instanceMatrix,i=t.instanceColor;s=new Ko(a,o,e),s.instanceMatrix=new ko(new Float32Array(n.array),16),void 0!==i&&(s.instanceColor=new ko(new Float32Array(i.array),i.itemSize));break;case"BatchedMesh":a=l(t.geometry),o=c(t.material),s=new ml(t.maxGeometryCount,t.maxVertexCount,t.maxIndexCount,o),s.geometry=a,s.perObjectFrustumCulled=t.perObjectFrustumCulled,s.sortObjects=t.sortObjects,s._drawRanges=t.drawRanges,s._reservedRanges=t.reservedRanges,s._visibility=t.visibility,s._active=t.active,s._bounds=t.bounds.map((t=>{const e=new qe;e.min.fromArray(t.boxMin),e.max.fromArray(t.boxMax);const n=new dn;return n.radius=t.sphereRadius,n.center.fromArray(t.sphereCenter),{boxInitialized:t.boxInitialized,box:e,sphereInitialized:t.sphereInitialized,sphere:n}})),s._maxGeometryCount=t.maxGeometryCount,s._maxVertexCount=t.maxVertexCount,s._maxIndexCount=t.maxIndexCount,s._geometryInitialized=t.geometryInitialized,s._geometryCount=t.geometryCount,s._matricesTexture=h(t.matricesTexture.uuid);break;case"LOD":s=new Ao;break;case"Line":s=new Ml(l(t.geometry),c(t.material));break;case"LineLoop":s=new El(l(t.geometry),c(t.material));break;case"LineSegments":s=new Tl(l(t.geometry),c(t.material));break;case"PointCloud":case"Points":s=new Pl(l(t.geometry),c(t.material));break;case"Sprite":s=new bo(c(t.material));break;case"Group":s=new Ya;break;case"Bone":s=new Bo;break;default:s=new jn}if(s.uuid=t.uuid,void 0!==t.name&&(s.name=t.name),void 0!==t.matrix?(s.matrix.fromArray(t.matrix),void 0!==t.matrixAutoUpdate&&(s.matrixAutoUpdate=t.matrixAutoUpdate),s.matrixAutoUpdate&&s.matrix.decompose(s.position,s.quaternion,s.scale)):(void 0!==t.position&&s.position.fromArray(t.position),void 0!==t.rotation&&s.rotation.fromArray(t.rotation),void 0!==t.quaternion&&s.quaternion.fromArray(t.quaternion),void 0!==t.scale&&s.scale.fromArray(t.scale)),void 0!==t.up&&s.up.fromArray(t.up),void 0!==t.castShadow&&(s.castShadow=t.castShadow),void 0!==t.receiveShadow&&(s.receiveShadow=t.receiveShadow),t.shadow&&(void 0!==t.shadow.bias&&(s.shadow.bias=t.shadow.bias),void 0!==t.shadow.normalBias&&(s.shadow.normalBias=t.shadow.normalBias),void 0!==t.shadow.radius&&(s.shadow.radius=t.shadow.radius),void 0!==t.shadow.mapSize&&s.shadow.mapSize.fromArray(t.shadow.mapSize),void 0!==t.shadow.camera&&(s.shadow.camera=this.parseObject(t.shadow.camera))),void 0!==t.visible&&(s.visible=t.visible),void 0!==t.frustumCulled&&(s.frustumCulled=t.frustumCulled),void 0!==t.renderOrder&&(s.renderOrder=t.renderOrder),void 0!==t.userData&&(s.userData=t.userData),void 0!==t.layers&&(s.layers.mask=t.layers),void 0!==t.children){const a=t.children;for(let t=0;t<a.length;t++)s.add(this.parseObject(a[t],e,n,i,r))}if(void 0!==t.animations){const e=t.animations;for(let t=0;t<e.length;t++){const n=e[t];s.animations.push(r[n])}}if("LOD"===t.type){void 0!==t.autoUpdate&&(s.autoUpdate=t.autoUpdate);const e=t.levels;for(let t=0;t<e.length;t++){const n=e[t],i=s.getObjectByProperty("uuid",n.object);void 0!==i&&s.addLevel(i,n.distance,n.hysteresis)}}return s}bindSkeletons(t,e){0!==Object.keys(e).length&&t.traverse((function(t){if(!0===t.isSkinnedMesh&&void 0!==t.skeleton){const n=e[t.skeleton];void 0===n?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",t.skeleton):t.bind(n,t.bindMatrix)}}))}},t.ObjectSpaceNormalMap=1,t.OctahedronGeometry=jc,t.OneFactor=201,t.OneMinusConstantAlphaFactor=214,t.OneMinusConstantColorFactor=212,t.OneMinusDstAlphaFactor=207,t.OneMinusDstColorFactor=209,t.OneMinusSrcAlphaFactor=c,t.OneMinusSrcColorFactor=203,t.OrthographicCamera=Lr,t.P3Primaries=qt,t.PCFShadowMap=n,t.PCFSoftShadowMap=i,t.PMREMGenerator=Hr,t.Path=ec,t.PerspectiveCamera=sr,t.Plane=pr,t.PlaneGeometry=xr,t.PlaneHelper=class extends Ml{constructor(t,e=1,n=16776960){const i=n,r=new Ii;r.setAttribute("position",new Ti([1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],3)),r.computeBoundingSphere(),super(r,new fl({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;const s=new Ii;s.setAttribute("position",new Ti([1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],3)),s.computeBoundingSphere(),this.add(new Ji(s,new pi({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},t.PointLight=Qh,t.PointLightHelper=class extends Ji{constructor(t,e,n){super(new Zc(e,4,2),new pi({wireframe:!0,fog:!1,toneMapped:!1})),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),void 0!==this.color?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},t.Points=Pl,t.PointsMaterial=wl,t.PolarGridHelper=class extends Tl{constructor(t=10,e=16,n=8,i=64,r=4473924,s=8947848){r=new ci(r),s=new ci(s);const a=[],o=[];if(e>1)for(let n=0;n<e;n++){const i=n/e*(2*Math.PI),l=Math.sin(i)*t,c=Math.cos(i)*t;a.push(0,0,0),a.push(l,0,c);const h=1&n?r:s;o.push(h.r,h.g,h.b),o.push(h.r,h.g,h.b)}for(let e=0;e<n;e++){const l=1&e?r:s,c=t-t/n*e;for(let t=0;t<i;t++){let e=t/i*(2*Math.PI),n=Math.sin(e)*c,r=Math.cos(e)*c;a.push(n,0,r),o.push(l.r,l.g,l.b),e=(t+1)/i*(2*Math.PI),n=Math.sin(e)*c,r=Math.cos(e)*c,a.push(n,0,r),o.push(l.r,l.g,l.b)}}const l=new Ii;l.setAttribute("position",new Ti(a,3)),l.setAttribute("color",new Ti(o,3));super(l,new fl({vertexColors:!0,toneMapped:!1})),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},t.PolyhedronGeometry=oc,t.PositionalAudio=class extends Tu{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),!0===this.hasPlaybackControl&&!1===this.isPlaying)return;this.matrixWorld.decompose(Eu,wu,Au),Ru.set(0,0,1).applyQuaternion(wu);const e=this.panner;if(e.positionX){const t=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(Eu.x,t),e.positionY.linearRampToValueAtTime(Eu.y,t),e.positionZ.linearRampToValueAtTime(Eu.z,t),e.orientationX.linearRampToValueAtTime(Ru.x,t),e.orientationY.linearRampToValueAtTime(Ru.y,t),e.orientationZ.linearRampToValueAtTime(Ru.z,t)}else e.setPosition(Eu.x,Eu.y,Eu.z),e.setOrientation(Ru.x,Ru.y,Ru.z)}},t.PropertyBinding=Ou,t.PropertyMixer=Cu,t.QuadraticBezierCurve=Jl,t.QuadraticBezierCurve3=Kl,t.Quaternion=ke,t.QuaternionKeyframeTrack=Rh,t.QuaternionLinearInterpolant=Ah,t.RED_GREEN_RGTC2_Format=At,t.RED_RGTC1_Format=36283,t.REVISION=e,t.RGBADepthPacking=3201,t.RGBAFormat=j,t.RGBAIntegerFormat=K,t.RGBA_ASTC_10x10_Format=yt,t.RGBA_ASTC_10x5_Format=_t,t.RGBA_ASTC_10x6_Format=vt,t.RGBA_ASTC_10x8_Format=xt,t.RGBA_ASTC_12x10_Format=Mt,t.RGBA_ASTC_12x12_Format=St,t.RGBA_ASTC_4x4_Format=ct,t.RGBA_ASTC_5x4_Format=ht,t.RGBA_ASTC_5x5_Format=ut,t.RGBA_ASTC_6x5_Format=dt,t.RGBA_ASTC_6x6_Format=pt,t.RGBA_ASTC_8x5_Format=mt,t.RGBA_ASTC_8x6_Format=ft,t.RGBA_ASTC_8x8_Format=gt,t.RGBA_BPTC_Format=bt,t.RGBA_ETC2_EAC_Format=lt,t.RGBA_PVRTC_2BPPV1_Format=st,t.RGBA_PVRTC_4BPPV1_Format=rt,t.RGBA_S3TC_DXT1_Format=Q,t.RGBA_S3TC_DXT3_Format=tt,t.RGBA_S3TC_DXT5_Format=et,t.RGB_BPTC_SIGNED_Format=Tt,t.RGB_BPTC_UNSIGNED_Format=Et,t.RGB_ETC1_Format=at,t.RGB_ETC2_Format=ot,t.RGB_PVRTC_2BPPV1_Format=it,t.RGB_PVRTC_4BPPV1_Format=nt,t.RGB_S3TC_DXT1_Format=$,t.RGFormat=1030,t.RGIntegerFormat=J,t.RawShaderMaterial=rh,t.Ray=yn,t.Raycaster=class{constructor(t,e,n=0,i=1/0){this.ray=new yn(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new In,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Vu(t,this,n,e),n.sort(Hu),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Vu(t[i],this,n,e);return n.sort(Hu),n}},t.Rec709Primaries=jt,t.RectAreaLight=iu,t.RedFormat=1028,t.RedIntegerFormat=Z,t.ReinhardToneMapping=f,t.RenderTarget=ze,t.RepeatWrapping=R,t.ReplaceStencilOp=7681,t.ReverseSubtractEquation=102,t.RingGeometry=qc,t.SIGNED_RED_GREEN_RGTC2_Format=Rt,t.SIGNED_RED_RGTC1_Format=wt,t.SRGBColorSpace=Gt,t.SRGBTransfer=Xt,t.Scene=ro,t.ShaderChunk=yr,t.ShaderLib=Sr,t.ShaderMaterial=ir,t.ShadowMaterial=ih,t.Shape=mc,t.ShapeGeometry=Yc,t.ShapePath=class{constructor(){this.type="ShapePath",this.color=new ci,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new ec,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,s){return this.currentPath.bezierCurveTo(t,e,n,i,r,s),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(t,e){const n=e.length;let i=!1;for(let r=n-1,s=0;s<n;r=s++){let n=e[r],a=e[s],o=a.x-n.x,l=a.y-n.y;if(Math.abs(l)>Number.EPSILON){if(l<0&&(n=e[s],o=-o,a=e[r],l=-l),t.y<n.y||t.y>a.y)continue;if(t.y===n.y){if(t.x===n.x)return!0}else{const e=l*(t.x-n.x)-o*(t.y-n.y);if(0===e)return!0;if(e<0)continue;i=!i}}else{if(t.y!==n.y)continue;if(a.x<=t.x&&t.x<=n.x||n.x<=t.x&&t.x<=a.x)return!0}}return i}const n=Gc.isClockWise,i=this.subPaths;if(0===i.length)return[];let r,s,a;const o=[];if(1===i.length)return s=i[0],a=new mc,a.curves=s.curves,o.push(a),o;let l=!n(i[0].getPoints());l=t?!l:l;const c=[],h=[];let u,d,p=[],m=0;h[m]=void 0,p[m]=[];for(let e=0,a=i.length;e<a;e++)s=i[e],u=s.getPoints(),r=n(u),r=t?!r:r,r?(!l&&h[m]&&m++,h[m]={s:new mc,p:u},h[m].s.curves=s.curves,l&&m++,p[m]=[]):p[m].push({h:s,p:u[0]});if(!h[0])return function(t){const e=[];for(let n=0,i=t.length;n<i;n++){const i=t[n],r=new mc;r.curves=i.curves,e.push(r)}return e}(i);if(h.length>1){let t=!1,n=0;for(let t=0,e=h.length;t<e;t++)c[t]=[];for(let i=0,r=h.length;i<r;i++){const r=p[i];for(let s=0;s<r.length;s++){const a=r[s];let o=!0;for(let r=0;r<h.length;r++)e(a.p,h[r].p)&&(i!==r&&n++,o?(o=!1,c[r].push(a)):t=!0);o&&c[i].push(a)}}n>0&&!1===t&&(p=c)}for(let t=0,e=h.length;t<e;t++){a=h[t].s,o.push(a),d=p[t];for(let t=0,e=d.length;t<e;t++)a.holes.push(d[t].h)}return o}},t.ShapeUtils=Gc,t.ShortType=1011,t.Skeleton=Vo,t.SkeletonHelper=class extends Tl{constructor(t){const e=Ju(t),n=new Ii,i=[],r=[],s=new ci(0,0,1),a=new ci(0,1,0);for(let t=0;t<e.length;t++){const n=e[t];n.parent&&n.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(s.r,s.g,s.b),r.push(a.r,a.g,a.b))}n.setAttribute("position",new Ti(i,3)),n.setAttribute("color",new Ti(r,3));super(n,new fl({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0})),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(t){const e=this.bones,n=this.geometry,i=n.getAttribute("position");Zu.copy(this.root.matrixWorld).invert();for(let t=0,n=0;t<e.length;t++){const r=e[t];r.parent&&r.parent.isBone&&(Yu.multiplyMatrices(Zu,r.matrixWorld),qu.setFromMatrixPosition(Yu),i.setXYZ(n,qu.x,qu.y,qu.z),Yu.multiplyMatrices(Zu,r.parent.matrixWorld),qu.setFromMatrixPosition(Yu),i.setXYZ(n+1,qu.x,qu.y,qu.z),n+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose()}},t.SkinnedMesh=Fo,t.Source=De,t.Sphere=dn,t.SphereGeometry=Zc,t.Spherical=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){const t=1e-6;return this.phi=Math.max(t,Math.min(Math.PI-t,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),0===this.radius?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ae(e/this.radius,-1,1))),this}clone(){return(new this.constructor).copy(this)}},t.SphericalHarmonics3=ru,t.SplineCurve=$l,t.SpotLight=Yh,t.SpotLightHelper=class extends jn{constructor(t,e){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";const n=new Ii,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let t=0,e=1,n=32;t<n;t++,e++){const r=t/n*Math.PI*2,s=e/n*Math.PI*2;i.push(Math.cos(r),Math.sin(r),1,Math.cos(s),Math.sin(s),1)}n.setAttribute("position",new Ti(i,3));const r=new fl({fog:!1,toneMapped:!1});this.cone=new Tl(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1);const t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),ju.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(ju),void 0!==this.color?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},t.Sprite=bo,t.SpriteMaterial=lo,t.SrcAlphaFactor=l,t.SrcAlphaSaturateFactor=210,t.SrcColorFactor=202,t.StaticCopyUsage=35046,t.StaticDrawUsage=Zt,t.StaticReadUsage=35045,t.StereoCamera=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new sr,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new sr,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){const e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,_u.copy(t.projectionMatrix);const n=e.eyeSep/2,i=n*e.near/e.focus,r=e.near*Math.tan(ie*e.fov*.5)/e.zoom;let s,a;gu.elements[12]=-n,fu.elements[12]=n,s=-r*e.aspect+i,a=r*e.aspect+i,_u.elements[0]=2*e.near/(a-s),_u.elements[8]=(a+s)/(a-s),this.cameraL.projectionMatrix.copy(_u),s=-r*e.aspect-i,a=r*e.aspect-i,_u.elements[0]=2*e.near/(a-s),_u.elements[8]=(a+s)/(a-s),this.cameraR.projectionMatrix.copy(_u)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(gu),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(fu)}},t.StreamCopyUsage=35042,t.StreamDrawUsage=35040,t.StreamReadUsage=35041,t.StringKeyframeTrack=Ch,t.SubtractEquation=101,t.SubtractiveBlending=3,t.TOUCH={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},t.TangentSpaceNormalMap=0,t.TetrahedronGeometry=Jc,t.Texture=Fe,t.TextureLoader=class extends Oh{constructor(t){super(t)}load(t,e,n,i){const r=new Fe,s=new Gh(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(t,(function(t){r.image=t,r.needsUpdate=!0,void 0!==e&&e(r)}),n,i),r}},t.TorusGeometry=Kc,t.TorusKnotGeometry=$c,t.Triangle=ri,t.TriangleFanDrawMode=2,t.TriangleStripDrawMode=1,t.TrianglesDrawMode=0,t.TubeGeometry=Qc,t.TwoPassDoubleSide=2,t.UVMapping=S,t.Uint16BufferAttribute=Si,t.Uint32BufferAttribute=bi,t.Uint8BufferAttribute=class extends Mi{constructor(t,e,n){super(new Uint8Array(t),e,n)}},t.Uint8ClampedBufferAttribute=class extends Mi{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},t.Uniform=zu,t.UniformsGroup=class extends te{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Gu++}),this.name="",this.usage=Zt,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){const e=this.uniforms.indexOf(t);return-1!==e&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(t){this.name=t.name,this.usage=t.usage;const e=t.uniforms;this.uniforms.length=0;for(let t=0,n=e.length;t<n;t++){const n=Array.isArray(e[t])?e[t]:[e[t]];for(let t=0;t<n.length;t++)this.uniforms.push(n[t].clone())}return this}clone(){return(new this.constructor).copy(this)}},t.UniformsLib=Mr,t.UniformsUtils=nr,t.UnsignedByteType=F,t.UnsignedInt248Type=X,t.UnsignedIntType=G,t.UnsignedShort4444Type=k,t.UnsignedShort5551Type=W,t.UnsignedShortType=B,t.VSMShadowMap=r,t.Vector2=me,t.Vector3=We,t.Vector4=Be,t.VectorKeyframeTrack=Lh,t.VideoTexture=class extends Fe{constructor(t,e,n,i,r,s,a,o,l){super(t,e,n,i,r,s,a,o,l),this.isVideoTexture=!0,this.minFilter=void 0!==s?s:D,this.magFilter=void 0!==r?r:D,this.generateMipmaps=!1;const c=this;"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback((function e(){c.needsUpdate=!0,t.requestVideoFrameCallback(e)}))}clone(){return new this.constructor(this.image).copy(this)}update(){const t=this.image;!1==="requestVideoFrameCallback"in t&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}},t.WebGL1Renderer=eo,t.WebGL3DRenderTarget=class extends Ge{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Ve(null,t,e,n),this.texture.isRenderTargetTexture=!0}},t.WebGLArrayRenderTarget=class extends Ge{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new He(null,t,e,n),this.texture.isRenderTargetTexture=!0}},t.WebGLCoordinateSystem=$t,t.WebGLCubeRenderTarget=cr,t.WebGLMultipleRenderTargets=class extends Ge{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLMultipleRenderTargets=!0;const r=this.texture;this.texture=[];for(let t=0;t<n;t++)this.texture[t]=r.clone(),this.texture[t].isRenderTargetTexture=!0}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.texture.length;i<r;i++)this.texture[i].image.width=t,this.texture[i].image.height=e,this.texture[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}copy(t){this.dispose(),this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,null!==t.depthTexture&&(this.depthTexture=t.depthTexture.clone()),this.texture.length=0;for(let e=0,n=t.texture.length;e<n;e++)this.texture[e]=t.texture[e].clone(),this.texture[e].isRenderTargetTexture=!0;return this}},t.WebGLRenderTarget=Ge,t.WebGLRenderer=to,t.WebGLUtils=ja,t.WebGPUCoordinateSystem=Qt,t.WireframeGeometry=th,t.WrapAroundEnding=Dt,t.ZeroCurvatureEnding=It,t.ZeroFactor=200,t.ZeroSlopeEnding=Ut,t.ZeroStencilOp=0,t._SRGBAFormat=Kt,t.createCanvasElement=Me,t.sRGBEncoding=Bt}));

;function makeHome(THREE) {
const T=THREE, pi=Math.PI, V=T.Vector3, scene=new T.Group(), colors={
white:'#f7f4ec',ivory:'#e3d7c5',stone:'#bcb8b2',oak:'#ad744d',pale:'#c99e73',walnut:'#724833',ebony:'#503429',grey:'#75777a',black:'#242629',brass:'#c8a16c',metal:'#8b949b',warm:'#fff1cb',led:'#e9f7ff',linen:'#b7b1a7',navy:'#323c4c',leather:'#713e29',ceramic:'#f8f6ee',glass:'#b0d8e6',plaster:'#e1d9ca',cut:'#504a46',base:'#655246',blue:'#596978',rug:'#938676',suede:'#7c7b7c',drape:'#635f5d',paper:'#ede4d1',chalk:'#394550',woodcase:'#724531'
};
let randSeed=84931, rnd=()=>((randSeed=Math.imul(1664525,randSeed)+1013904223>>>0)/4294967296),pick=a=>a[Math.floor(rnd()*a.length)],cache={},mats={},parent=scene,layer='interior';
for(let i=0;i<8;i++) colors['floor'+i]=['#a57654','#a87754','#996847','#b08362','#a67656','#a7795f','#ab7d5d','#976749'][i];
function material(k){
 if(typeof k==='object')return k;
 if(mats[k])return mats[k];
 if(!colors[k]&&!k.startsWith('#'))throw new Error(k);
 let metalness=k==='metal'?.62:k==='brass'?.6:0,roughness=k==='leather'?.42:(k==='ceramic'||k==='metal'||k==='brass')?.29:.76;
 let m=mats[k]=new T.MeshStandardMaterial({color:colors[k]||k,roughness,metalness});
 if(k==='glass'){m.transparent=true;m.opacity=.085;m.depthWrite=false}
 if(k==='warm'||k==='led'){m.emissive.set(k==='led'?'#e6f1fe':'#ffde9b');m.emissiveIntensity=1.8}
 m.name=k;
 return m;
}
function group(x,y,z,a,f){
 const g=new T.Group(),old=parent; g.position.set(x,y,z);g.rotation.y=a;parent.add(g);parent=g;f();parent=old;return g;
}
function section(s,f){let l=layer;layer=s;f();layer=l}
function mesh(geo,x,y,z,c,ry=0){
 const m=new T.Mesh(geo,material(c));m.position.set(x,y,z);m.rotation.y=ry;m.userData.layer=layer;parent.add(m);return m;
}
function rounded(w,h,d,r,n=3){
 r=Math.min(r,w*.499,h*.499,d*.499);
 let g=new T.BoxGeometry(2,2,2,n*2+1,n*2+1,n*2+1),p=g.attributes.position,nm=g.attributes.normal;
 const v=new V(),v2=new V();
 for(let i=0;i<p.count;i++){
   v.fromBufferAttribute(p,i);v2.set(Math.sign(v.x)*(w/2-r),Math.sign(v.y)*(h/2-r),Math.sign(v.z)*(d/2-r));
   for(let a of ['x','y','z'])v[a]=Math.sign(v[a])*Math.max(0,Math.abs(v[a])*(n+.5)-.5);
   v.normalize();nm.setXYZ(i,v.x,v.y,v.z);v.multiplyScalar(r).add(v2);p.setXYZ(i,v.x,v.y,v.z);
 }return g
}
function box(x,y,z,w,h,d,k,r=0,a=0){
 let id=[w,h,d,r].join('|'),g=r?cache[id]||(cache[id]=rounded(w,h,d,r,r>.04?3:r>.012?2:1)):cache.cube||(cache.cube=new T.BoxGeometry());
 let m=mesh(g,x,y,z,k,a);if(!r)m.scale.set(w,h,d);return m
}
function cyl(x,y,z,r1,r2,h,k,n=24){
 let key='c'+[r1,r2,h,n].join('|');return mesh(cache[key]||(cache[key]=new T.CylinderGeometry(r1,r2,h,n)),x,y,z,k)
}
function ball(x,y,z,rx,ry,rz,k){
 let m=mesh(cache.ball||(cache.ball=new T.SphereGeometry(1,16,10)),x,y,z,k);m.scale.set(rx,ry,rz);return m;
}
function rod(a,b,r,k,n=10){
 let p=new V(...a),q=new V(...b),dir=q.clone().sub(p),v=p.lerp(q,.5);
 let m=cyl(v.x,v.y,v.z,r,r,dir.length(),k,n);m.quaternion.setFromUnitVectors(new V(0,1,0),dir.normalize());return m;
}
function arc(x,y,z,r,t,k,rx=0,ry=0,rz=0,span=2*pi){
 let m=mesh(new T.TorusGeometry(r,t,7,40,span),x,y,z,k);m.rotation.set(rx,ry,rz);return m
}
function oc(x,y,z,w,d,s=.4){
 if(typeof document==='undefined')return;
 let m=mesh(cache.plane||(cache.plane=new T.PlaneGeometry()),x,y+.003,z,'black');
 m.scale.set(w*1.4,d*1.4,1);m.rotation.x=-pi/2;m.userData.layer='ao';m.userData.s=s;
}
const spines=['#776958','#534939','#973e2c','#4b5b65','#304050','#814b36','#913938','#e0d8c6','#cdb699','#979986','#e6e1d2','#f0e7da','#7e99ad','#445762','#88623a','#373332','#788586','#c4aa7a','#4f6666','#cfc9b9','#ebe0c9','#be9877','#594547','#c0beb1'];
function stack(x,y,z,n,w=.27){
 for(let i=0;i<n;i++){let h=.019+rnd()*.022,b=w*(.9+rnd()*.15);
 group(x+rnd()*.02,y,z,rnd()*.34-.17,()=>{let k=pick(spines);box(0,h/2,0,b,h,b*.73,k);box(0,h/2,b*.36,b*.95,h*.68,.008,'paper')});y+=h+.001}return y
}
function mug(x,y,z,k='ceramic'){
 cyl(x,y+.048,z,.046,.038,.096,k);cyl(x,y+.097,z,.04,.04,.002,'ebony');arc(x+.044,y+.05,z,.028,.006,k)
}
function plant(x,y,z,h){
 const r=.166*h;oc(x,y,z,r*2,r*2);
 cyl(x,y+h*.15,z,r,r*.78,h*.30,'ivory');cyl(x,y+h*.30,z,r*.91,r*.91,.012,'ebony');
 for(let j=0;j<14;j++){
 let a=j*2.4,l=h*(.09+rnd()*.20),b=h*(.52+rnd()*.35);
 let v=[x+Math.sin(a)*l,y+b,z+Math.cos(a)*l];rod([x,y+h*.27,z],v,h*.005,'#4b5d39',5);
 let m=ball(...v,.061*h,.14*h,.016*h,pick(['#5b7649','#6f8753','#415d3c','#465938','#8c9957']));m.rotation.set(.55+rnd()*.8,a,0,'YXZ')
 }}
function rocket(x,y,z,h){
 group(x,y,z,0,()=>{
 cyl(0,.018,0,.165,.17,.036,'black');cyl(0,.38,0,.065,.065,.68,'white');
 cyl(0,.81,0,.084,.084,.18,'ivory');cyl(0,.945,0,.003,.084,.09,'white');
 for(let f of [.13,.50,.68,.72,.825])cyl(0,f,0,.068,.068,.022,f===.68?'#b73926':'navy');
 for(let i=0;i<4;i++){let a=i*pi/2;group(Math.sin(a)*.105,0,Math.cos(a)*.105,a,()=>{
 cyl(0,.24,0,.042,.042,.38,'white');cyl(0,.46,0,.006,.042,.067,'white');cyl(0,.095,0,.043,.043,.035,'navy');cyl(0,.05,0,.023,.035,.034,'metal')
 })}box(0,.59,.065,.022,.12,.003,'#bd3326')
 }).scale.setScalar(h)
}
function rover(x,y,z,l){
 group(x,y,z,.12,()=>{
 box(0,.026,0,.91,.052,.66,'black',.01);box(0,.246,0,.44,.203,.33,'brass',.014);
 for(let s of [-1,1]){for(let i=-1;i<2;i++)rod([i*.19,.136,s*.165],[i*.19,.136,s*.239],.081,'grey',14);
 box(s*.32,.37,0,.275,.02,.375,'#203757');
 for(let u=-1;u<2;u++)box(s*.32+u*.09,.382,0,.006,.006,.37,'metal')}
 rod([-.12,.32,0],[-.12,.64,0],.023,'metal');box(-.12,.64,0,.12,.068,.06,'white');ball(-.12,.645,.034,.027,.027,.027,'black')
 }).scale.setScalar(l)
}
function shelf(x,y,z,w,h,n,b,angle=0){
 group(x,y,z,angle,()=>{
 const cw=(w-.034)/b,dy=(h-.092)/n;
 box(0,h/2,-.141,w,h,.02,'ebony');box(0,.036,0,w,.072,.278,'walnut');
 for(let j=0;j<=b;j++)box(-w/2+.017+j*cw,h/2,0,.034,h,.318,'woodcase',.003);
 for(let i=0;i<=n;i++)box(0,.074+dy*i,0,w,.035,.315,'woodcase',.003);
 for(let j=0;j<b;j++) for(let i=0;i<n;i++){
 let left=-w/2+j*cw+.04,right=left+cw-.055,level=.092+dy*i;
 if(rnd()<.13&&cw>.53){stack(left+.145,level,.018,3+Math.floor(3*rnd()),Math.min(.245,cw*.32));left+=.31}
 if(rnd()<.13&&right-left>.35){
  let col=pick(['#857260','#b7b8ac','#5b6461','#967d68']);box(left+.146,level+.112,0,.275,.22,.254,col,.005); box(left+.146,level+.16,.128,.08,.031,.004,'paper');left+=.3
 }
 let color=pick(spines),u=.68+.22*rnd();
 while(left<right-.044){
 let thick=.017+rnd()*.036;if(left+thick>right)break;
 if(rnd()<.63)color=pick(spines);if(rnd()<.32)u=.64+.25*rnd();
 let ht=(dy-.045)*(u+.08*rnd()),dep=.174+.073*rnd(),zc=.015+rnd()*.023,xx=left+thick/2;
 box(xx,level+ht/2,zc,thick,ht,dep,color);
 if(rnd()<.91){
 const c=rnd()<.4?'brass':(color==='#e0d8c6'||color==='#e6e1d2'?'walnut':'paper');
 box(xx,level+ht*(.68+rnd()*.17),zc+dep/2+.0006,thick*.68,.005+rnd()*.02,.0016,c);
 if(layer==='library' && thick>.026) {
 const cover=spines.indexOf(color),ink=[7,8,10,11,12,17,19,20,21,23].includes(cover)?'#423932':'#e9d9b5';
 for(let l=0;l<5;l++){
 let w=thick*(.43+.28*Math.sin(l*31.45+xx*79));
 box(xx,level+ht*(.615-l*.040),zc+dep/2+.0009,w,.0045,.0015,ink);
 }
 box(xx,level+.019,zc+dep/2+.0008,thick*.61,.006,.002,ink);
 }
 if(rnd()<.44)box(xx,level+.028,zc+dep/2+.0006,thick*.87,.006,.0016,c)
 }
 left+=thick+.0015;
 if(right-left<.18&&rnd()<.18)break
 }}});
}


;
(()=>{
const H=2.8;
function floor(x1,x2,z1,z2,tile=false){
 let w=x2-x1,d=z2-z1,x=(x1+x2)/2,z=(z1+z2)/2;
 section('slab',()=>{
 box(x,-.121,z,w,.196,d,'base');box(x,-.222,z,w-.016,.034,d-.016,'ebony');
 let s=tile?.535:.154,rows=Math.round(d/s);s=d/rows;
 for(let i=0;i<rows;i++){
 let a=x1;while(a<x2-.001){
 let b=Math.min(x2,a+(tile?w/Math.round(w/.54):((a===x1?.35:1.24)+rnd()*1.03)));
 box((a+b)/2,-.0115,z1+s*(i+.5),b-a-(tile?.003:.0016),.023,s-(tile?.003:.0014),tile?({2:'#918a80',3:'#829896',4:'#ad9f8f'}[tile]||'stone'):'floor'+Math.floor(rnd()*8));a=b
 }}
 })
}
floor(-1.18,3.4,4.32,8);floor(-1.18,3.4,1.38,4.32);floor(3.4,7.6,2.72,8);floor(4.72,7.6,-.08,2.72);floor(7.6,11.68,-.08,2.9,true);floor(7.6,8.9,2.9,5.5);floor(8.9,11.68,2.9,5.5,true);floor(7.6,11.68,5.5,9.53);floor(-1.18,7.6,8,9.53,2);
floor(11.68,14.43,1.32,4.2,3);floor(11.68,14.43,4.2,7.50,4);
function span(x,z,L,ang,cb){group(x,0,z,ang,()=>cb(L))}
function wall(L){
 section('low',()=>{box(0,.43,0,L,.86,.14,'plaster');box(0,.047,0,L,.094,.164,'walnut');});
 section('high',()=>{box(0,1.83,0,L,1.94,.14,'plaster');box(0,2.815,0,L,.03,.14,'cut')});
 section('caps',()=>box(0,.865,0,L,.017,.14,'cut'))
}
function win(L,base,top=2.46,panes=3,open=false){
 let ht=top-base;
 for(let s of [-1,1])section('frames',()=>box(s*(L-.046)/2,(base+top)/2,0,.053,ht,.135,'black'));
 section('frames',()=>{
 if(base>.1){
  box(0,base/2,0,L,base,.14,'plaster');box(0,base,0,L,.05,.216,'oak')
 }
 for(let i=0;i<2;i++)box(0,i?top:base+.028,0,L,.05,.112,'black');
 for(let i=0;i<panes;i++){
 let x=(i+.5)*L/panes-L/2;
 if(!open||i!==Math.floor(panes/2))box(x,base+ht/2,.01,L/panes-.04,ht-.04,.009,'glass');
 if(i>0)box(i*L/panes-L/2,base+ht/2,0,.042,ht,.063,'black');
 }
 if(!open&&base>0)box(0,top-.41,0,L,.032,.063,'black');
 if(open)for(let i of [-1,1])box(i*(L/panes/2+.041),1.07,-.063,.018,.22,.036,'metal',.006);
 });
 section('lintel',()=>box(0,(H+top)/2,0,L,H-top,.14,'plaster'))
}
function door(L,closed=false) {
 section('lintel',()=>{box(0,2.505,0,L,.59,.14,'plaster');box(0,2.2,0,L,.065,.18,'walnut')});
 section('frames',()=>{for(let s of [-1,1])box(s*(L-.045)/2,1.09,0,.056,2.18,.174,'walnut');
 box(0,.007,0,L,.014,.144,'oak');
 if(closed){
 box(0,1.09,0,L-.096,2.164,.063,'walnut',.009);
 for(let i=0;i<6;i++)box(0,.21+i*.349,.033,L-.136,.342,.008,'ebony');
 box(-.344,1.09,.058,.068,.29,.044,'black',.008);box(-.279,1.113,.087,.155,.022,.032,'brass',.009);ball(0,1.57,.039,.014,.014,.007,'brass');
 }
 })
}
function X(a,b,z,fn=wall){span((a+b)/2,z,b-a,0,fn)}
function Z(x,a,b,fn=wall){span(x,(a+b)/2,b-a,-pi/2,fn)}
const door0=l=>door(l),window0=l=>win(l,.885),patio=l=>win(l,.002,2.53,3,true);
X(4.73,5.14,0);X(5.14,7.05,0,window0);X(7.05,8.02,0);X(8.02,10.77,0,l=>win(l,1.035,2.44,3));X(10.77,11.67,0);
Z(4.8,0,2.8);X(-1.17,3.47,1.45);X(3.4,3.61,2.8);X(3.61,4.62,2.8,l=>door(l,true));X(4.62,4.8,2.8);
Z(-1.1,1.45,8);X(-1.1,3.4,4.32);
Z(3.4,1.45,3.03);Z(3.4,3.03,3.92,door0);Z(3.4,3.92,6.92);Z(3.4,6.92,7.83,door0);Z(3.4,7.83,8);
Z(7.6,0,.28);
Z(7.6,.28,2.75,l=>{
 win(l,.91,2.422,4);
 section('breakfast',()=>{
 box(0,.91,0,l+.064,.054,.263,'oak',.008);
 box(0,1.667,0,l,.022,.068,'black');
 for(let x of [-.614,.614])for(let s of [-1,1])box(x+s*.053,1.363,.049,.016,.144,.034,'brass',.004);
 for(let j of [-1,1])box(j*(l/2-.04),2.433,0,.06,.052,.151,'walnut')
 })
});
Z(7.6,2.75,2.9);X(7.6,7.77,2.9);X(7.77,9.02,2.9,door0);X(9.02,11.67,2.9);
Z(11.6,0,2.9);Z(11.6,5.5,9.45);
X(11.67,14.42,1.4);X(11.67,14.42,7.42);
Z(14.35,1.47,2.36);Z(14.35,2.36,3.97,l=>win(l,1.4,2.43,2));Z(14.35,3.97,4.43);
Z(14.35,4.43,6.04,l=>win(l,1.4,2.43,2));Z(14.35,6.04,7.35);
X(8.9,14.28,4.2);Z(8.9,2.9,3.13);Z(8.9,3.13,4.01,door0);Z(8.9,4.01,5.5);
X(7.6,7.76,5.5);X(7.76,8.73,5.5,door0);X(8.73,9.1,5.5);X(9.1,10.02,5.5,door0);X(10.02,11.67,5.5);
// Four telescoping panes park against the shared wall. The clear opening is 85 cm.
for(const s of [-1,1]){
 const mid=4.2+s*.65,edge=4.2+s*.366,finish=s>0?'brass':'metal';
 section('lintel',()=>box(11.6,2.505,mid,.14,.59,1.16,'plaster'));
 section('frames',()=>{
  box(11.6,2.19,mid,.155,.057,1.16,'black');
  box(11.6,.006,mid,.155,.012,1.16,finish);
  for(let i=0;i<4;i++)section((typeof document==='undefined'||!i)?'frames':(s>0?'doorMain':'doorGuest')+i,()=>{
   const x=11.636-.024*i,z=4.2+s*(.216+.005*i);
   box(x,1.088,z,.009,2.138,.29,'glass');
   for(let d of [-1,1])box(x,1.088,z+d*.144,.018,2.144,.015,finish);
   for(let y of [.024,2.148])box(x,y,z,.018,.018,.29,finish);
   if(i===3){
    for(let y of [.91,1.21])rod([11.564,y,edge-s*.034],[11.53,y,edge-s*.034],.007,finish);
    rod([11.53,.89,edge-s*.034],[11.53,1.23,edge-s*.034],.009,finish)
   }
  });
 });
}
Z(7.6,4.1,9.45);X(7.6,7.97,9.45);X(7.97,11.25,9.45,l=>win(l,.82,2.48,4));X(11.25,11.67,9.45);
X(-1.17,-.75,8);X(-.75,2.87,8,patio);X(2.87,3.65,8);X(3.65,7.28,8,patio);X(7.28,7.6,8);
function curtains(a,b,z,wide){
 section('curtains'+a,()=>{
 rod([a-.12,2.657,z],[b+.12,2.657,z],.018,'black');
 for(let s of [1,-1]){
 let xx=s>0?a-.087:b+.087;
 for(let i=0;i<2;i++){
 const geo=new T.PlaneGeometry(1,1,80,10),p=geo.attributes.position;
 for(let j=0;j<p.count;j++){
 let u=p.getX(j)+.5,v=p.getY(j)+.5,t=u*10*pi+.18*Math.sin(v*6+u*1.4);
 p.setXYZ(j,xx+s*(u*wide*(1+.10*Math.cos(v*pi))+.017*Math.sin(t)+i*wide*.37),.028+v*2.59+.014*Math.sin(t+.6),z-.068*Math.sin(t)*(1.2-v*.25)-.08*Math.sin(v*3.2)+.102*i)
 }
 geo.computeVertexNormals();if(s<0){let idx=geo.index.array;for(let k=0;k<idx.length;k+=3){[idx[k],idx[k+1]]=[idx[k+1],idx[k]]}geo.computeVertexNormals()}
 let m=mesh(geo,0,0,0,i?'#bebbb5':'drape');m.material.side=T.DoubleSide;
 }
 const ring=new T.TorusGeometry(.027,.004,5,16);
 for(let i=0;i<8;i++)mesh(ring,xx+s*wide*i/7,2.644,z,'metal',pi/2)
 }
 })
}
curtains(3.65,7.28,7.829,.33);curtains(-.75,2.87,7.79,.365);curtains(7.97,11.25,9.25,.36);
section('balcony',()=>{
 for(let i=0;i<69;i++){let x=-1.075+i*.126;box(x,.557,9.434,.019,1.055,.022,'black')}
 for(let i=0;i<12;i++)box(-1.08,.557,8.045+i*.126,.02,1.055,.019,'black');
 for(let i=0;i<8;i++)box(-1.08+i*1.231,.56,9.438,.048,1.12,.049,'black');
 for(let h of [.105,1.067,1.135]){box(3.241,h,9.435,8.666,.036,.052,'black');box(-1.08,h,8.72,.05,.036,1.46,'black')}
});
section('ceiling',()=>{
 function ceil(x1,x2,z1,z2){box((x1+x2)/2,2.855,(z1+z2)/2,x2-x1,.11,z2-z1,'ivory')}
 ceil(4.8,11.6,0,2.8);ceil(-1.1,3.4,1.45,2.8);ceil(-1.1,11.6,2.8,9.45);ceil(11.6,14.35,1.4,7.42);
 for(const z of [2.82,5.58])for(const x of [12.34,13.68]){
  cyl(x,2.789,z,.089,.087,.02,'black');cyl(x,2.777,z,.073,.073,.008,'warm')
 }
 for(let x of [4.18,6.94]){
 box(x,2.767,5.78,.038,.055,3.5,'black');
 for(let z of [4.38,5.71,7.19]){cyl(x,2.677,z,.048,.048,.138,'black');cyl(x,2.606,z,.045,.045,.007,'warm')}
 }
});
})();

;
(()=>{
const ash='#b2ada4', light='#cfbca5',stitch='#ae7152';
function foot(x,z,y=.146,r=.022,k='ebony'){cyl(x,y/2,z,r*1.2,r,y,k,12)}
function pillow(x,y,z,k,twist){
 let g=group(x,y,z,0,()=>{
 let m=box(0,0,0,.455,.445,.175,k,.082);m.geometry=rounded(.455,.445,.175,.084,9);let geo=m.geometry.clone(),p=geo.attributes.position;
 for(let i=0;i<p.count;i++){
 let u=p.getX(i)/.227,v=p.getY(i)/.222,w=p.getZ(i);
 p.setXYZ(i,p.getX(i)*(1-.08*(1-v*v)),p.getY(i)*(1-.065*(1-u*u)),w*(.65+.98*(1-u*u)*(1-v*v))+.008*Math.sin(u*15)*v*v+.008*Math.sin(v*16)*u*u)
 }
 geo.computeVertexNormals();m.geometry=geo
 });g.rotation.set(-.23,.06,twist);return g
}
function sofa(x,z,angle,w,k){
 group(x,0,z,angle,()=>{
 oc(0,0,0,w+.16,1.11,.68);
 for(let i of [-1,1])for(let j of [-1,1])foot(i*(w/2-.113),j*.32,.14,.033);
 box(0,.231,0,w,.235,.844,k,.052);box(0,.573,-.336,w,.552,.20,k,.057);
 for(let s of [-1,1]){
  box(s*(w/2-.094),.439,0,.19,.417,.86,k,.052);
  let cw=(w-.399)/2;
  box(s*(cw+.01)/2,.417,.099,cw,.176,.675,k,.057);
  box(s*(cw+.01)/2,.707,-.208,cw,.51,.215,k,.075).rotation.x=-.14;
  if(k==='leather'){
   box(s*(cw+.01)/2,.433,.436,cw-.104,.006,.004,stitch);
   for(let a of [-1,1])ball(s*(cw+.01)/2+a*cw*.225,.71,-.10,.015,.014,.009,'walnut');
   for(let j of [-1,1])box(s*(w/2-.094)+j*.063,.652,.012,.004,.003,.737,stitch)
  }
 }
 if(k==='leather'){
 pillow(-.807,.731,.081,'#d39c9a',-.299).scale.setScalar(.64);pillow(.81,.725,.056,'#ba998a',.299).scale.setScalar(.63)
 }else pillow(-.365,.69,.036,'navy',-.18)
 })
}
function portrait(x,y,z,a,w,h,mat='ebony'){
 group(x,y,z,a,()=>{
 box(0,h/2,0,w,h,.031,mat,.004);box(0,h/2,.017,w-.024,h-.024,.004,'paper');
 box(0,h*.52,.02,w*.77,h*.75,.004,'navy');ball(-w*.114,h*.577,.025,w*.16,w*.16,.004,'#ddba83');
 box(0,h*.281,.024,w*.76,h*.19,.004,'#516479');box(0,h*.225,.027,w*.76,h*.118,.004,'#484b4b');
 })
}
function tableLamp(x,y,z){
 cyl(x,y+.018,z,.105,.11,.03,'brass');cyl(x,y+.074,z,.044,.072,.11,'ebony');
 cyl(x,y+.187,z,.013,.013,.291,'brass');
 cyl(x,y+.417,z,.134,.175,.255,'warm',48);
 for(let i of [-1,1])cyl(x,y+.417+i*.126,z,.158-.021*i,.158-.021*i,.006,'brass',48)
}
function littleChair(x,z,a,k){
 group(x,0,z,a,()=>{
 oc(0,0,0,.62,.62,.5);
 for(let i=0;i<5;i++){let x=.29*Math.sin(i*1.2566),z=.29*Math.cos(i*1.2566);
 rod([0,.145,0],[x,.064,z],.017,'black');cyl(x,.035,z,.025,.025,.07,'black')}
 cyl(0,.264,0,.03,.036,.332,'black');cyl(0,.425,0,.162,.121,.051,'black');
 cyl(0,.476,0,.22,.213,.044,k,36);
 for(let s of [-1,1])rod([s*.106,.443,-.12],[s*.115,.83,-.227],.012,'black');
 box(0,.801,-.19,.443,.172,.047,k,.02).rotation.x=-.157
 })
}
function deskLegs(x,z,w,d,h){
 for(let s of [-1,1]){
 box(x+s*(w/2-.072),h/2,z,.039,h,d*.87,'black',.008);
 box(x+s*(w/2-.072),.033,z,.087,.054,d*.95,'black',.012);
 }
}
function saturn(x,y,z,r){
 cyl(x,y+.009,z,r*.85,r*.92,.018,'black');rod([x,y,z],[x,y+r*1.8,z],.011,'brass');
 ball(x,y+r*1.87,z,r,r,r,'#bba57e');
 for(let j=0;j<3;j++)arc(x,y+r*1.87,z,r*(1.28+j*.12),.006,'brass',1.33,.28,-.18)
}
section('library',()=>{
 shelf(7.368,0,5.827,3.572,2.57,7,5,-pi/2);
 // library ladder and sliding rail
 rod([7.176,2.297,4.062],[7.176,2.297,7.596],.015,'brass');
 for(let z of [6.858,7.258]){
  rod([6.957,.024,z],[7.208,2.485,z],.026,'#b07a50');
  ball(6.957,.037,z,.031,.037,.034,'black');rod([7.133,2.299,z],[7.215,2.299,z],.031,'brass');
 }
 for(let i=0;i<9;i++)box(6.979+i*.024,.242+.236*i,7.058,.091,.026,.43,'oak',.005);
 shelf(3.643,0,4.47,.98,2.565,7,1,pi/2);
 shelf(3.643,0,6.512,.714,2.565,7,1,pi/2);
 // lower cabinets and a technical display niche
 group(3.7,0,5.557,pi/2,()=>{
 box(0,.398,-.042,1.193,.742,.347,'ebony');
 for(let s of [-1,1]){box(.295*s,.415,.141,.582,.656,.026,'woodcase',.006);box(.065*s,.547,.162,.019,.149,.019,'brass')}
 box(0,.806,0,1.212,.058,.455,'walnut',.012);box(0,1.446,-.206,1.19,1.324,.034,'chalk');
 box(0,2.307,-.05,1.205,.515,.351,'woodcase',.005);
 for(let i of [-1,1])box(i*.296,2.308,.141,.582,.504,.019,'oak',.005);
 box(0,2.031,.113,1.17,.017,.028,'led');
 for(let i=0;i<4;i++){
  let x=(i-1.5)*.233;box(x,1.667+i%2*.1,-.183,.187,.246,.009,'paper').rotation.z=(rnd()-.5)*.15;
  box(x,1.667+i%2*.1,-.172,.156,.169,.005,i%2?'#54647a':'#1c2632');
  ball(x+.017,1.685+i%2*.1,-.167,.046,.046,.007,i%2?'ivory':'#9c968b')
 }
 for(let i=0;i<3;i++){box(0,.894+.096*i,.045,.39,.092,.214,'oak',.004);ball(0,.925+.096*i,.151,.017,.015,.005,'black')}
 stack(.389,.84,.026,6,.28);rocket(-.39,.837,.028,.585);portrait(.3,1.049,.037,.05,.241,.283)
 });
});
section('living',()=>{
 box(5.493,.012,5.106,2.677,.024,2.39,'rug',.011);
 for(let s of [-1,1])for(let i=0;i<4;i++){
  let k=i%2?'#807262':'#c1af95';box(5.495,.025,5.106+s*(1.13-.016*i),2.55,.002,.008,k);
  box(5.495+s*(1.26-.016*i),.025,5.106,.008,.002,2.268,k);
 }
 sofa(5.636,6.046,pi,1.986,'leather');
 sofa(4.278,4.864,pi/2,1.568,'suede');
 function table(x,z,r,h,k){
  oc(x,.024,z,r*2.28,r*2.28,.46);
  for(let i=0;i<3;i++){
   let a=i*2.094+.426;
   rod([x+r*.78*Math.sin(a),.023,z+r*.78*Math.cos(a)],[x+r*.57*Math.sin(a),h-.024,z+r*.57*Math.cos(a)],.023,'black')
  }
  cyl(x,h-.038,z,r*.993,r*.946,.036,'walnut',60);cyl(x,h-.011,z,r*.997,r,.023,k,60)
 }
 table(5.51,4.986,.467,.435,'oak'); table(6.046,4.71,.28,.35,'walnut');
 stack(5.362,.436,4.881,2,.249);
 section('storybook',()=>group(5.363,.527,4.88,-.12,()=>{
 box(0,0,0,.226,.019,.168,'navy',.003);
 ball(.059,.01,.012,.045,.002,.045,'#d8c299');
 arc(.058,.013,.012,.055,.0013,'brass',pi/2,.28);
 for(let i=0;i<4;i++)box(-.067,.011,.036-i*.014,.052+i*.004,.001,.004,'paper')
 }));mug(5.66,.436,4.832,'#4b535a');
 cyl(5.583,.444,5.134,.162,.158,.016,'ebony',40);
 ball(5.59,.523,5.134,.093,.07,.093,'ceramic');cyl(5.59,.59,5.134,.055,.062,.016,'ceramic');ball(5.59,.608,5.134,.018,.017,.018,'walnut');
 arc(5.686,.526,5.134,.048,.012,'ceramic');rod([5.544,.515,5.139],[5.448,.578,5.133],.017,'ceramic');
 for(let j of [-1,1]){cyl(6.048+j*.097,.39,4.724+j*.027,.047,.032,.08,'ceramic');cyl(6.048+j*.097,.431,4.724+j*.027,.041,.041,.002,'walnut')}
 // desk at the head of the sofa
 let x=5.432,z=6.948;
 deskLegs(x,z,1.898,.677,.728);box(x,.756,z,1.928,.051,.7,'#403733',.012);
 box(x,.622,z-.302,1.766,.235,.046,'#393532');
 littleChair(5.55,7.483,pi+.12,'oak');littleChair(6.925,4.374,-1.56,'black');
 stack(6.206,.783,7.028,5,.298);stack(5.959,.783,6.841,3,.273);stack(4.873,.783,6.94,3,.237);
 rocket(6.278,.782,6.747,.612);rover(5.207,.786,6.86,.432);
 portrait(5.781,.784,6.741,pi-.23,.18,.242,'pale');
 for(let i=0;i<4;i++)box(5.584,.784+.003*i,7.067,.297,.002,.216,'paper',0,.08*i);
 group(5.584,.795,7.067,.24,()=>{
 box(0,0,0,.288,.002,.201,'#e6e0d2');
 box(-.041,.0016,0,.179,.001,.17,'#344863');
 for(let i=0;i<11;i++){
 box(-.041,.00245,-.08+.016*i,.173,.0005,.00055,'#778691');box(-.121+.016*i,.00245,0,.00055,.0005,.166,'#778691')
 }
 for(let i=0;i<3;i++){
 let a=arc(-.04,.003,0,.046+.013*i,.00055,'paper',pi/2,0,.41*i);
 a.scale.y=.47+i*.07;
 }
 ball(-.04,.0035,0,.019,.002,.019,'#b4ccdc');ball(-.085,.003,.033,.003,.001,.003,'brass');
 for(let i=0;i<16;i++)box(.09,.0027,.069-i*.009,i%4===2?.046:.068,.0005,i===0?.005:.002,'#5f6a73');
 rod([.14,.005,.004],[.156,.005,-.134],.004,'black');rod([.14,.005,.004],[.139,.005,.013],.0028,'brass');
 });
 cyl(4.676,.848,6.807,.052,.051,.131,'metal');for(let i=0;i<7;i++)rod([4.671,.825,6.805],[4.68+(rnd()-.5)*.106,.949+rnd()*.072,6.817+(rnd()-.5)*.08],.005,i%2?'brass':'black');
 // jointed black desk lamp
 cyl(4.602,.806,7.027,.093,.112,.044,'black');
 for(let dx of [-.016,.016]){rod([4.6+dx,.827,7.034],[4.492+dx,1.288,7.035],.009,'black');rod([4.494+dx,1.283,7.035],[4.893+dx,1.492,7.035],.009,'black')}
 for(let a of [[4.6,.827],[4.492,1.288],[4.893,1.492]])ball(a[0],a[1],7.035,.032,.032,.032,'black');
 let lamp=group(4.944,1.423,7.035,0,()=>{
 cyl(0,-.035,0,.043,.127,.135,'black',32);cyl(0,.052,0,.041,.044,.055,'black');cyl(0,-.103,0,.116,.116,.005,'warm')
 });lamp.rotation.z=.55;
 // small lamp near side of sofa
 box(4.315,.29,6.11,.53,.552,.552,'walnut',.012);box(4.315,.58,6.11,.57,.045,.57,'oak',.009);
 for(let i=0;i<3;i++){box(4.59,.138+.165*i,6.11,.025,.15,.511,'woodcase');ball(4.611,.149+.165*i,6.11,.016,.018,.017,'brass')}
 tableLamp(4.286,.604,6.126);
 // entrance screen, keys and small collectibles
 box(4.391,.434,3.953,1.56,.819,.292,'walnut',.012);box(4.39,.868,3.953,1.605,.054,.334,'oak',.009);
 for(let j=0;j<3;j++){let x=3.874+.517*j;box(x,.448,3.798,.506,.734,.02,'woodcase',.006);box(x+.163,.679,3.78,.089,.013,.013,'brass')}
 tableLamp(4.02,.896,3.958);stack(4.318,.896,3.947,3,.243);saturn(4.617,.897,3.916,.083);
 for(let j=0;j<4;j++)box(3.69+.064*j,1.836,4.01,.033,1.924,.075,'oak',.005);
 // Low-voltage pin lights threaded across a warm curtain rail.
 for(let j=0;j<5;j++){
  const strand=t=>[3.694+.721*(j+t),2.643-.114*Math.sin(t*pi),7.562];
  for(let k=0;k<8;k++){
   rod(strand(k/8),strand((k+1)/8),.0034,'brass',5);
   if(k%2===0){let p=strand(k/8);ball(p[0],p[1]-.016,p[2],.015,.021,.015,'warm')}
  }
 }
 group(4.865,.896,3.933,.48,()=>{
  cyl(0,.013,0,.09,.09,.026,'brass');
  for(let s of [-1,1]){
   box(.029*s,.056,0,.048,.066,.063,'white',.014);
   rod([s*.044,.139,0],[s*.072,.086,-.021],.022,'white');
   ball(s*.072,.083,-.019,.021,.024,.023,'metal')
  }
  box(0,.127,0,.104,.108,.081,'ivory',.022);
  box(0,.128,-.043,.053,.032,.007,'navy');
  ball(0,.217,0,.083,.081,.076,'white');ball(0,.215,-.042,.067,.055,.039,'brass');
  ball(0,.215,-.052,.062,.051,.038,'navy')
 });
 for(let s of [-1,1]){
  const x=s<0?3.851:7.106;
  for(let k=0;k<9;k++){
   const p=[x+.051*Math.sin(k*1.5),2.6-.164*k,7.554];
   if(k)rod([x+.051*Math.sin((k-1)*1.5),2.6-.164*(k-1),7.554],p,.003,'brass',5);
   ball(...p,.017,.021,.017,'warm')
  }
 }
 // wall clock on the end of kitchen partition
 group(4.899,1.969,1.934,pi/2,()=>{
 rod([0,0,-.013],[0,0,.019],.207,'brass',48);rod([0,0,.018],[0,0,.024],.196,'black',48);
 for(let i=0;i<12;i++){let t=pi*i/6;rod([.163*Math.sin(t),.163*Math.cos(t),.029],[.181*Math.sin(t),.181*Math.cos(t),.029],.004,'brass')}
 rod([0,0,.03],[.056,.089,.03],.006,'ivory');rod([0,0,.031],[-.117,.071,.031],.004,'ivory');
 rod([0,-.18,0],[0,-.594,0],.004,'brass');rod([0,-.583,-.01],[0,-.583,.017],.062,'black',24)
 });
});
section('terrace',()=>{
 function deckchair(x,z,a){
 group(x,0,z,a,()=>{
 for(let s of [-1,1]){
 rod([s*.18,.019,-.197],[s*.18,.483,.173],.012,'black');rod([s*.18,.018,.192],[s*.18,.826,-.238],.012,'black')
 }
 for(let j=0;j<6;j++)box(0,.451,-.139+.059*j,.423,.024,.051,'oak',.005);
 for(let j=0;j<3;j++)box(0,.684+j*.069,-.153-j*.037,.422,.057,.021,'oak',.005).rotation.x=-.43;
 })
 }
 group(2.32,0,8.729,.023,()=>{
 for(let s of [-1,1])for(let q of [-1,1])rod([q*.21,.017,s*.212],[-q*.208,.721,s*.212],.014,'black');
 for(let i=0;i<9;i++)box(-.277+i*.069,.74,0,.062,.032,.60,'oak',.004);
 section('oldTea',()=>{mug(.098,.756,-.112,'ivory');mug(-.088,.756,.096,'navy')});
 });
 deckchair(1.602,8.631,1.34);deckchair(3.047,8.727,-1.52);plant(7.151,0,8.936,1.07);plant(-.65,0,8.94,.812)
});
})();

;
section('telescope',()=>{
 const enamel='#e5e2d9',matte='#202933',trim='#adb5b8',rim='#9e7243';
 group(6.345,0,8.754,.13,()=>{
 oc(0,0,0,1.12,1.1,.33);
 // Tripod with aluminium sliding legs, a spreader tray and tension clamps.
 for(let j=0;j<3;j++){
  group(0,0,0,j*2*pi/3+.32,()=>{
   const at=y=>[.528-.407*y,y,0];
   rod(at(.04),at(.666),.0235,trim,16);
   rod(at(.581),at(1.103),.0345,enamel,18);
   for(let h of [.037,.563,1.036,1.096])rod(at(h-.029),at(h+.029),.042,matte,16);
   cyl(.521,.025,0,.037,.026,.05,matte);
   rod([.276,.567,.016],[.322,.567,.016],.009,trim);
   ball(.329,.567,.016,.014,.023,.011,matte);
   rod([0,.514,0],at(.478),.012,matte);
   rod([.061,1.103,0],at(1.085),.043,matte);
   rod([.086,1.087,-.046],[.086,1.087,.046],.014,trim)
  })
 }
 cyl(0,.525,0,.159,.145,.027,matte,6);cyl(0,.539,0,.119,.119,.004,'black');
 rod([0,.434,0],[0,1.171,0],.0115,trim);cyl(0,.477,0,.028,.028,.037,matte);
 cyl(0,1.13,0,.099,.113,.062,matte);cyl(0,1.17,0,.088,.089,.018,rim);
 cyl(0,1.221,0,.061,.082,.09,matte);
 group(0,0,0,.888,()=>{
 // Polar mount, slow-motion controls and counterweight.
 rod([0,1.208,-.028],[0,1.342,.036],.069,matte,24);
 rod([-.151,1.363,.018],[.11,1.306,.012],.051,matte,24);
 rod([.098,1.308,.012],[.367,1.244,.012],.011,trim);
 rod([.226,1.278,.012],[.317,1.255,.012],.066,matte,32);
 rod([.36,1.246,.012],[.38,1.241,.012],.019,matte);
 rod([-.121,1.338,0],[-.118,1.453,0],.044,trim);
 rod([.013,1.243,-.057],[.015,1.125,-.259],.008,matte);
 rod([.015,1.125,-.259],[.015,1.108,-.291],.022,matte,16);
 group(-.118,1.478,0,0,()=>{
  function tube(a,b,r,k,x=0,y=0){rod([x,y,a],[x,y,b],r,k,36)}
  tube(-.425,.479,.074,enamel);
  tube(.36,.595,.089,'white');tube(.342,.367,.09,matte);
  tube(.575,.605,.092,matte);tube(.579,.584,.093,trim);
  tube(.604,.606,.08,'#0c1b27');tube(.606,.607,.066,'#1f4354');
  tube(-.464,-.415,.079,matte);tube(-.491,-.461,.054,enamel);
  tube(-.579,-.487,.031,trim);tube(-.61,-.56,.036,matte);
  rod([0,0,-.592],[0,.072,-.592],.025,matte,20);
  rod([0,.059,-.592],[0,.094,-.592],.029,trim,20);
  rod([0,.09,-.592],[0,.138,-.592],.033,matte,20);
  for(let d of [-.167,.099]){
   tube(d,d+.025,.082,matte);tube(d+.004,d+.008,.083,trim);
   box(0,-.082,d+.013,.063,.022,.04,matte,.004);
  }
  box(0,-.097,-.023,.061,.013,.313,matte,.003);
  for(let a of [-.325,-.212])rod([0,.066,a],[0,.127,a],.012,matte);
  tube(-.37,-.123,.023,enamel,0,.123);tube(-.167,-.102,.028,matte,0,.123);tube(-.419,-.342,.016,matte,0,.123);
  tube(-.148,-.142,.0285,rim,0,.123);
  rod([-.068,-.029,-.478],[.068,-.029,-.478],.007,trim);
  for(let d of [-1,1])rod([.057*d,-.029,-.478],[.076*d,-.029,-.478],.022,matte,22)
 }).rotation.x=-.609
 })
 })
});

;
section('kids',()=>{
  const sky='#203565', teal='#659795', blue='#6386ab', night='#364f75', cream='#f6ead2', gold='#efbc62', coral='#d47855', maple='#dcb488', mist='#b9cfdf', brown='#b27b53';
  const both=[-1,1], books=[teal,gold,blue,coral,cream,night];
  let seed=912;
  function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
  function relief(shape,x,y,z,d,material,bevel=0){
    const geo=new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:!!bevel,bevelThickness:bevel,bevelSize:bevel,bevelSegments:2,curveSegments:30});
    return mesh(geo,x,y,z,material);
  }
  function star(x,y,z,r,k,tips=5,flat=false,b=0){
    const shape=new T.Shape();
    for(let i=0;i<tips*2;i++){
      let a=i*pi/tips,l=i%2?r*(tips===4?.238:.492):r;
      shape[i?'lineTo':'moveTo'](l*Math.sin(a),l*Math.cos(a));
    }
    shape.closePath();
    const s=relief(shape,x,y,z,b||.002,k,b);
    if(flat)s.rotation.x=-pi/2;
    return s;
  }
  function dot(x,y,z,r,k){
    const m=cyl(x,y,z,r,r,.003,k,12);
    m.rotation.x=pi/2;
    return m;
  }
  function bookRow(x,y,z,n){
    for(let i=0;i<n;i++){
      const h=.133+random()*.089,c=x+.035*i;
      box(c,y+h/2,z,.033,h,.143,books[(i+3)%6],.002);
      box(c,y+h*.77,z+.073,.024,.012,.003,cream);
    }
  }
  const pink='#ec9d9d',petal='#f5c8bd',azure='#4a76a6';
  // Indigo wall with a carved crescent and two connected constellations.
  group(-.84,0,-.58,0,()=>{
  box(1.99,1.447,4.978,4.353,2.704,.015,sky);
  const moon=new T.Shape();
  moon.moveTo(.086,.295);
  moon.bezierCurveTo(-.347,.354,-.449,-.267,-.037,-.312);
  moon.bezierCurveTo(.112,-.331,.256,-.249,.287,-.113);
  moon.bezierCurveTo(.005,-.235,-.195,.135,.086,.295);
  moon.closePath();
  relief(moon,.97,1.94,4.996,.045,'warm',.009);
  star(1.097,1.962,5.007,.066,gold,5,false,.003).rotation.z=-.24;
  const constellations=[
    [[1.679,1.928],[1.997,2.129],[2.317,2.051],[2.623,2.235],[3.038,2.168],[3.117,1.866],[2.734,1.927],[2.623,2.235]],
    [[-.044,1.596],[.166,1.316],[.401,1.505],[.622,1.329],[.798,1.475]]
  ];
  for(let line of constellations) {
    line.forEach(([x,y],i)=>{
      if(i) rod([...line[i-1],4.991],[x,y,4.991],.003,'#95adce',6);
      if(i===7)return;
      dot(x,y,4.996,.021,i%2?'warm':cream);
      if(i%3===0)star(x,y,4.998,.047,'warm',4);
    });
  }
  for(let i=0;i<336;i++){
    const x=-.134+4.197*random(),y=.842+1.907*random(),r=random();
    if(Math.hypot(x-.97,y-1.94)<.393||constellations.some(l=>l.some(p=>Math.hypot(x-p[0],y-p[1])<.082)))continue;
    if(r>.908)star(x,y,4.99,.022+.028*random(),i%3?gold:'warm',i%4?4:5);
    else dot(x,y,4.99,.0026+.0076*r,[cream,mist,gold,'warm'][i%4]);
  }
  });
  // West wall relief, a ringed planet, a satellite and a travelling rocket.
  box(-1.022,1.447,6.161,.015,2.704,3.529,'#bdced7');
  group(-1.009,1.789,5.758,pi/2,()=>{
    ball(.185,0,.04,.194,.194,.048,'#cc845b');
    let ring=arc(.185,0,.07,.3,.019,cream);
    ring.scale.y=.245;ring.rotation.z=.382;
    ball(-.552,-.263,.02,.104,.104,.031,blue);
    ball(.661,.335,.02,.069,.069,.027,teal);
    for(const [x,y] of [[-.76,.21],[-.25,.4],[.6,-.32],[.07,-.48],[-.603,.506]])star(x,y,.01,.059,gold,4);
    let ship=group(-.283,.177,.039,0,()=>{
      ball(0,.005,0,.074,.17,.042,'white');
      cyl(0,.137,0,.005,.058,.118,coral);
      dot(0,.026,.044,.037,sky);
      dot(0,.026,.047,.024,mist);
      for(const i of both)ball(i*.059,-.082,0,.031,.084,.027,coral).rotation.z=.37*i;
      ball(0,-.181,0,.026,.062,.025,gold);
    });ship.rotation.z=.54;
    for(let i=0;i<6;i++){
      const f=i/5;
      star(-.419-.569*f,-.096-.069*f+.265*f*f,.018,.035-.014*f,i%2?'white':gold,4);
    }
    // The little satellite and its two banks of blue solar cells.
    group(-1.287,.14,.033,-.015,()=>{
      box(0,0,0,.113,.135,.057,gold,.014);
      box(0,-.01,.032,.08,.071,.01,cream,.004);
      for(let s of both){
        rod([s*.038,0,0],[s*.113,0,0],.009,'brass');
        box(s*.156,0,0,.14,.096,.02,azure,.007);
        for(let i=0;i<3;i++)box(s*.156+.032*(i-1),0,.012,.003,.087,.004,mist);
        box(s*.156,0,.014,.13,.003,.004,mist)
      }
      rod([0,.056,0],[0,.131,0],.006,'brass');
      ball(0,.13,0,.018,.018,.016,coral)
    }).rotation.z=.35;
    for(let [x,y] of [[-.953,-.41],[-1.57,.03],[-1.13,.451],[.927,-.178],[-.736,.561]])star(x,y,.017,.049,cream,4);
  });
  group(-.84,0,-.56,0,()=>{
  // Low bed and slatted partial guard.
  group(.681,0,6.034,0,()=>{
    oc(0,0,0,1.31,2.272,.54);
    for(let s of both)for(let j of both)cyl(s*.461,.095,j*.876,.04,.033,.19,maple);
    box(0,.216,0,1.088,.186,1.959,maple,.027);
    box(0,.478,-.938,1.091,.697,.077,maple,.037);
    box(0,.506,-.894,.97,.463,.063,teal,.031);
    box(0,.359,.024,1.029,.172,1.869,cream,.064);
    box(0,.456,.221,1.029,.131,1.479,mist,.058);
    box(0,.503,-.417,1.04,.052,.214,cream,.023);
    box(.023,.49,-.688,.85,.131,.374,'white',.065).rotation.x=.055;
    box(.351,.666,-.726,.284,.296,.151,blue,.069).rotation.x=-.216;
    star(.348,.68,-.638,.104,gold,5,false,.009).rotation.x=-.18;
    box(0,.537,.631,1.059,.077,.433,night,.036);
    box(0,.437,.952,1.048,.213,.082,mist,.039);
    for(let s of both){
      box(0,.577,.63+s*.159,1.033,.004,.009,cream);
      box(s*.525,.464,.632,.058,.194,.409,night,.028);
    }
    for(let i=0;i<5;i++)star((i-2)*.19,.579,.636,.046,i%2?cream:gold,5,true);
    for(let i=0;i<3;i++)for(let j=0;j<5;j++)star(.19*(j-2)+(i%2?.037:0),.524,-.169+i*.192,.034,j%2?'white':blue,4,true);
    for(let i=0;i<6;i++)cyl(.537,.484,-.843+i*.136,.014,.014,.391,maple,12);
    box(.537,.681,-.5,.054,.058,.778,maple,.026);
    box(0,.298,.99,1.089,.228,.062,maple,.029);
    // Velvet rabbit.
    group(-.353,.539,-.465,.397,()=>{
      ball(0,.105,0,.127,.143,.094,cream);
      ball(0,.263,.02,.129,.116,.103,cream);
      for(let s of both){
        ball(s*.063,.417,.023,.035,.122,.028,cream).rotation.z=-s*.156;
        ball(s*.063,.421,.045,.017,.084,.01,'#dea78c').rotation.z=-s*.156;
        ball(s*.048,.264,.117,.011,.013,.008,'black');
        ball(s*.119,.127,.024,.035,.072,.041,cream).rotation.z=s*.44;
        ball(s*.071,.04,.086,.05,.044,.066,cream);
      }
      ball(0,.237,.124,.014,.011,.009,brown);
      cyl(0,.184,0,.096,.104,.037,pink);
      for(let s of both)ball(.03*s,.183,.097,.034,.021,.013,pink).rotation.z=s*.185;
      star(0,.184,.111,.019,gold,5);
    }).scale.setScalar(.87);
  });
  // Low book cubbies and a globe.
  group(1.545,0,5.203,0,()=>{
    oc(0,0,0,.64,.475);
    for(let s of both)box(s*.254,.548,0,.035,1.096,.359,maple,.007);
    box(0,.569,-.171,.506,1.039,.021,cream);
    for(let i=0;i<=3;i++)box(0,.071+.342*i,0,.497,.033,.353,maple,.007);
    box(0,.21,.018,.431,.239,.304,blue,.015);
    box(0,.251,.173,.099,.021,.009,cream,.004);
    bookRow(-.207,.432,.045,8);
    stack(.136,.432,.027,3,.155);
    bookRow(-.196,.773,.042,11);
    cyl(0,1.116,0,.082,.096,.041,night);
    cyl(0,1.173,0,.012,.012,.083,'brass');
    ball(0,1.329,0,.148,.148,.148,blue);
    arc(0,1.329,0,.166,.007,'brass',0,.836,.36);
    for(let i=0;i<3;i++)ball(-.046+i*.043,1.382-i*.041,.133,.046,.033,.012,teal);
  });
  // Study desk, yellow swivel lamp and painted chair.
  box(2.567,.641,5.309,1.391,.06,.571,maple,.024);
  for(let s of both)box(2.567+s*.618,.316,5.309,.054,.619,.512,cream,.009);
  box(2.567,.495,5.102,1.237,.19,.035,maple);
  box(2.366,.677,5.368,.49,.012,.316,teal,.005);
  for(let s of both)box(2.371+s*.084,.699,5.353,.165,.032,.223,cream,.009).rotation.z=s*.049;
  rod([2.434,.724,5.305],[2.49,.724,5.423],.006,coral);
  star(2.302,.719,5.335,.035,gold,5,true);
  for(let i=0;i<3;i++)box(2.299,.719,5.383+i*.011,.079-.013*i,.002,.004,blue);
  for(let i=0;i<5;i++)box(2.46,.72,5.287+i*.016,.081-.007*i,.002,.004,i===0?coral:teal);
  for(let i=0;i<4;i++){
    let c=2.636+i*.023;
    rod([c,.681,5.372],[c+.01,.681,5.513],.006,[coral,blue,teal,gold][i],8);
    rod([c,.681,5.368],[c-.002,.681,5.355],.003,brown,8)
  }
  bookRow(1.992,.673,5.196,5);
  cyl(2.693,.743,5.172,.053,.045,.14,coral);
  for(let i=0;i<6;i++)rod([2.693,.743,5.172],[2.693+.056*Math.cos(i),.862+i*.01,5.172+.042*Math.sin(i)],.006,books[i]);
  cyl(3.071,.69,5.211,.099,.109,.035,gold);
  rod([3.071,.706,5.211],[3.071,1.292,5.211],.013,'brass');
  rod([3.071,1.291,5.211],[2.89,1.271,5.38],.013,'brass');
  cyl(2.89,1.219,5.38,.05,.111,.147,gold).rotation.z=-.25;
  cyl(2.872,1.148,5.38,.104,.104,.008,'warm').rotation.z=-.25;
  group(2.356,0,5.825,-.166,()=>{
    oc(0,0,0,.588,.513,.35);
    for(let i of both)for(let j of both)rod([i*.153,.012,j*.161],[i*.128,.343,j*.123],.024,maple);
    box(0,.362,0,.391,.062,.361,teal,.03);
    for(let s of both)rod([s*.142,.352,.141],[s*.142,.661,.206],.018,maple);
    box(0,.619,.194,.41,.168,.057,teal,.027).rotation.x=.166;
  });
  });
  // Children's wardrobe with a scalloped crown and a bench.
  group(2.92,0,4.667,0,()=>{
    for(let s of both)for(let j of both)cyl(s*.324,.063,j*.172,.025,.03,.126,brown,14);
    box(0,.996,0,.797,1.812,.489,maple,.022);
    for(let i of [0,1]){
      box(0,.212+i*.228,.24,.759,.217,.034,i?cream:azure,.015);
      for(let s of both)ball(s*.228,.222+i*.228,.261,.026,.025,.015,gold)
    }
    for(let s of both){
      box(s*.193,1.221,.242,.377,1.321,.032,cream,.013);
      box(s*.193,1.242,.26,.338,1.234,.009,mist,.004);
      box(s*.193,1.242,.267,.309,1.205,.008,cream,.003);
      dot(s*.106,1.119,.278,.041,azure);
      star(s*.106,1.119,.285,.034,gold,5,false,.003)
    }
    box(0,1.901,0,.812,.038,.507,azure,.014);
    const crest=new T.Shape();
    crest.moveTo(-.347,0);crest.bezierCurveTo(-.335,.086,-.28,.132,-.176,.117);
    crest.bezierCurveTo(-.125,.288,.109,.313,.181,.127);
    crest.bezierCurveTo(.285,.158,.35,.086,.348,0);crest.closePath();
    relief(crest,0,1.912,.2,.035,cream,.005);
    star(.009,2.035,.243,.074,pink,5,false,.004);
    for(let i of [-1,1])star(i*.187,1.993,.243,.034,gold,4)
  });
  group(2.87,0,5.248,0,()=>{
    oc(0,0,0,.749,.381,.33);
    for(let s of both)for(let i of both)
      rod([s*.272,.013,i*.124],[s*.251,.216,i*.098],.022,brown,12);
    box(0,.208,0,.691,.086,.325,maple,.029);
    box(0,.285,0,.719,.096,.351,petal,.046);
    for(let i=-1;i<2;i++)star(i*.175,.205,.169,.026,cream,4)
  });
  // A circular woven solar system rug, with concentric orbit inlays.
  group(1.504,0,6.532,0,()=>{
    cyl(0,.011,0,.727,.727,.021,'#385379',80);
    for(let r of [.695,.671,.519,.409])arc(0,.023,0,r,r>.68?.008:.003,r>.6?cream:blue,pi/2);
    cyl(0,.026,0,.247,.247,.006,gold,48);
    const halo=arc(0,.031,0,.378,.019,cream,pi/2,0,.43);
    halo.scale.y=.311;
    for(let i=0;i<7;i++){
      let a=i*2.4,r=i%2?.519:.409;
      cyl(r*Math.cos(a),.026,r*Math.sin(a),.032,.032,.007,books[i%6]);
      star(.59*Math.cos(a+.7),.024,.59*Math.sin(a+.7),.042,cream,4,true);
    }
  }).scale.set(1.38,1,1.38);
  // A small wooden block village beside the rug.
  group(2.393,.023,6.174,.27,()=>{
    const hut=(x,z,k,roof)=>{
      box(x,.044,z,.082,.087,.082,k,.005);
      const g=new T.Shape();g.moveTo(-.048,0);g.lineTo(0,.063);g.lineTo(.048,0);g.closePath();
      relief(g,x,.087,z-.043,.085,roof,.002);
      box(x,.026,z+.042,.028,.051,.003,maple);dot(x,.067,z+.043,.01,cream)
    };
    hut(-.053,-.021,teal,gold);hut(.06,-.009,cream,coral);
    box(-.179,.027,.057,.058,.054,.058,petal,.005,.18);
    box(-.119,.026,.108,.058,.054,.058,gold,.005,-.303);
    cyl(.011,.034,.108,.029,.029,.068,blue,18);
    cyl(.011,.081,.108,.005,.034,.037,petal,18)
  });
  group(3.109,0,6.314,-pi/2,()=>{
    box(0,.22,0,1.036,.412,.386,maple,.023);
    for(let i=-1;i<2;i++){
      box(i*.336,.226,.183,.315,.331,.048,[cream,teal,cream][i+1],.016);
      ball(i*.336,.312,.214,.026,.023,.015,gold);
    }
    rocket(-.307,.426,0,.421);
    stack(0,.426,0,3,.221);
    for(let i=0;i<4;i++)cyl(.302,.454+i*.053,0,.091-i*.015,.091-i*.015,.049,books[i]);
    ball(.302,.668,0,.041,.041,.041,gold);
  });
});

;
section('bedroom',()=>{(() => {
  const pi = Math.PI, both = [-1, 1];
  const dark = '#312923', thread = '#d4c9b4';
  function sideTable(s, guest, lamp) {
    const a = guest ? .326 : .33, h = guest ? .49 : .545, w = guest ? .43 : .47;
    const wood = guest ? 'oak' : 'walnut';
    oc(a,.002,.0,.59,.57,.46);
    for (const i of both) for (const j of both) {
      rod([a+i*.16,.01,j*(w/2-.055)],[a+i*.149,h-.29,j*(w/2-.07)],.017,wood);
    }
    box(a,h-.167,0,.43,.31,w,wood,.012);
    box(a,h-.01,0,.454,.023,w+.016,wood,.007);
    for (let r=0; r<2; r++) {
      box(a+.219,h-.099-.14*r,0,.019,.131,w-.035,'oak',.006);
      box(a+.233,h-.07-.14*r,0,.012,.012,.115,'brass',.003);
    }
    if (!lamp) {
      stack(a,h+.002,0,3,.246);
      return;
    }
    const t = guest ? .873 : .945;
    cyl(a,h+.017,0,.1,.105,.027,'black');
    cyl(a,h+.037,0,.071,.073,.014,'brass');
    cyl(a,(h+t)/2,0,.013,.013,t-h,'brass',16);
    ball(a,t-.145,0,.04,.04,.04,'black');
    cyl(a,t,0,.124,.146,.218,'warm',32);
    cyl(a,t-.108,0,.147,.147,.007,'brass',32);
    cyl(a,t+.108,0,.125,.125,.006,'brass',32);
    rod([a+.035,t-.05,.03],[a+.035,t-.183,.03],.002,'brass');
    ball(a+.035,t-.19,.03,.01,.011,.01,'brass');
    if (!guest && s>0) {
      box(a+.152,h+.013,.08,.135,.019,.073,'black',.008,.08);
      box(a+.152,h+.024,.08,.121,.003,.063,'#313d45',.001,.08);
    }
  }
  // Local length axis runs from headboard to foot.
  function bed(guest) {
    const w = guest ? 1.32 : 1.66, len = guest ? 1.92 : 2.01;
    const wood = guest ? 'oak' : 'walnut', bedding = guest ? '#cac5ae' : '#8794a0';
    const folded = guest ? '#ece5d4' : '#bbc4c7', throwCol = guest ? '#7f9187' : '#44596b';
    const foot = .105+len;
    oc(1.085,.004,0,2.55,w+.41,.67);
    box(1.59,.009,0,1.71,.016,w+.47,guest ? '#a6937a' : '#7e7a74',.006);
    box(1.59,.018,0,1.678,.004,w+.438,guest ? '#c7b699' : '#aaa398');
    for (const s of both) {
      box(1.59,.021,s*(w/2+.177),1.661,.003,.013,thread);
      box(1.59+s*.799,.021,0,.013,.003,w+.355,thread);
    }
    box(.061,.51,0,.119,1.02,w+.13,wood,.021);
    box(.068,1.024,0,.133,.026,w+.144,wood,.008);
    for (const s of both) {
      box(.127,.672,s*w*.249,.07,.58,w*.487,guest?'#b2a58c':'#515658',.034);
      for (const x of [.213,foot-.133]) {
        box(x,.108,s*(w*.5-.057),.072,.18,.074,wood,.009);
        box(x,.04,s*(w*.5-.057),.074,.031,.076,'brass',.005);
      }
      group(0,0,s*(guest?.935:1.11),0,()=>sideTable(s,guest,!guest||s<0));
    }
    box(foot/2+.043,.203,0,len+.057,.162,w+.065,wood,.019);
    box(foot/2+.026,.283,0,len+.073,.031,w+.082,wood,.009);
    box(foot/2+.057,.402,0,len,.228,w,'ivory',.071);
    box(foot/2+.057,.455,0,len+.003,.012,w+.008,'#d1ccbe',.005);
    const start = .568, d = foot-start+.04;
    box(start+d/2,.542,0,d,.155,w+.116,bedding,.071);
    for(const s of both){
      box(start+d/2+.026,.417,s*(w/2+.053),d-.054,.257,.087,bedding,.041);
      box(start+d/2+.021,.306,s*(w/2+.098),d-.074,.012,.006,folded,.002);
      const p = s*(w/4-.006);
      const base = box(.32,.689,p,.192,.444,w/2-.046,folded,.087);
      base.rotation.z=.29;
      base.rotation.x=s*.029;
      const pillow=box(.484,.656,p,.216,.304,w/2-.075,guest?'ivory':'#d2d7d5',.102);
      pillow.rotation.z=.49;
      pillow.rotation.x=-s*.036;
    }
    box(.745,.618,0,.304,.074,w+.123,folded,.035,.009);
    box(.873,.651,0,.028,.009,w+.116,bedding,.004,.009);
    box(foot+.031,.435,0,.086,.243,w+.071,bedding,.039);
    const blanketX=foot-.37;
    group(blanketX,0,.012,-.013,()=>{
      box(0,.64,0,.49,.067,w+.183,throwCol,.031);
      for(const s of both) {
        const depth = s<0 ? .34 : .397;
        box(0,.627-depth*.5,s*(w/2+.107),.488,depth,.066,throwCol,.03);
        for(const l of [-.204,-.185,.19,.204]) {
          const stripe=guest?'#bdc0a2':'#8497a4';
          box(l,.674,0,.007,.002,w+.158,stripe);
          box(l,.624-depth*.5,s*(w/2+.14),.007,depth-.049,.003,stripe);
        }
        for(let k=0;k<12;k++) {
          const x=-.209+k*.038;
          rod([x,.645-depth,s*(w/2+.111)],[x+.006*Math.cos(k),.604-depth-.005*Math.sin(k),s*(w/2+.111)],.003,throwCol);
        }
      }
    });
  }
  // Chair faces the window in the local +Z direction.
  function deskChair() {
    oc(0,.002,0,.7,.62,.38);
    for(const s of both) for(const j of both) {
      rod([s*.186,.014,j*.189],[s*.139,.445,j*.133],.014,'black');
    }
    box(0,.433,0,.423,.04,.386,'walnut',.019);
    box(0,.462,0,.409,.037,.369,'#63564c',.018);
    for(const s of both) rod([s*.148,.432,-.143],[s*.152,.761,-.239],.013,'black');
    box(0,.746,-.218,.434,.166,.047,'oak',.022).rotation.x=-.17;
  }
  function readingChair(){
    oc(0,.003,0,1,.952,.45);
    for (const s of both) {
      const x = s*.32;
      rod([x,.035,-.352],[x,.035,.317],.017,'black');
      rod([x,.035,.316],[x,.562,.259],.017,'black');
      rod([x,.035,-.314],[x,.567,-.161],.017,'black');
      rod([x,.547,.254],[x,.577,-.279],.019,'black');
      box(x,.575,.003,.061,.037,.504,'walnut',.012).rotation.x=.058;
    }
    box(0,.284,-.015,.632,.068,.63,'black',.026).rotation.x=-.119;
    box(0,.373,.035,.603,.145,.582,'leather',.065).rotation.x=-.119;
    box(0,.515,-.269,.629,.051,.064,'black',.011);
    box(0,.606,-.283,.622,.581,.144,'leather',.067).rotation.x=-.278;
    box(0,.631,-.246,.581,.486,.133,'leather',.064).rotation.x=-.278;
    box(0,.486,-.117,.434,.186,.127,'#a66943',.061).rotation.x=-.33;
  }
  function speaker(x){
    group(x,.767,8.965,0,()=>{
      box(0,.124,0,.141,.248,.156,'oak',.007);
      box(0,.125,-.08,.13,.235,.012,'black',.004);
      for (const [h,r] of [[.183,.028],[.084,.05]]) {
        cyl(0,h,-.089,r,r,.009,'#4b4844').rotation.x=pi/2;
        cyl(0,h,-.095,r*.84,r*.84,.008,'black').rotation.x=pi/2;
        ball(0,h,-.098,r*.39,r*.39,r*.14,'#79766f');
      }
    });
  }
  group(11.51,0,6.99,pi,()=>bed(false));
  // South-facing workbench with books to either side.
  shelf(7.847,0,7.366,1.816,2.25,6,2,pi/2);
  shelf(8.063,0,9.122,.658,2.25,6,1,pi);
  shelf(11.284,0,9.108,.434,2.25,6,1,pi);
  group(8.504,0,7.257,1.074,readingChair);
  box(9.731,.734,8.941,2.672,.064,.604,'oak',.012);
  box(9.731,.632,9.185,2.661,.155,.041,'walnut',.006);
  for(const x of [8.495,10.971]){
    box(x,.36,8.962,.046,.711,.554,'walnut',.009);
  }
  group(9.141,0,8.314,-.047,deskChair);
  group(10.331,0,8.354,.037,deskChair);
  speaker(8.541);
  speaker(10.924);
  stack(10.609,.767,8.904,3,.29);
  // Desk lamp, folios, stationery.
  cyl(8.768,.781,8.987,.096,.107,.026,'black');
  rod([8.768,.785,8.987],[8.702,1.181,8.987],.012,'black');
  rod([8.702,1.181,8.987],[8.918,1.322,8.882],.011,'black');
  ball(8.702,1.181,8.987,.023,.023,.023,'brass');
  cyl(8.946,1.258,8.88,.042,.093,.132,'#58615f').rotation.z=.205;
  cyl(8.96,1.195,8.88,.089,.089,.009,'warm').rotation.z=.205;
  box(9.252,.772,8.85,.553,.01,.368,'#44474a',.004);
  group(9.214,.777,8.849,-.079,()=>{
    box(0,.01,0,.263,.019,.198,'navy',.006);
    for(const s of both) box(.064*s,.022,0,.125,.018,.187,'ivory',.006).rotation.z=s*.033;
    rod([.049,.036,-.06],[.089,.036,.066],.004,'brass');
  });
  mug(9.569,.767,8.885,'ceramic');
  cyl(9.483,.835,9.093,.041,.039,.131,'black',16);
  for(let i=0;i<6;i++) rod([9.483,.832,9.093],[9.483+.033*Math.cos(i),.949+.008*i,9.093+.031*Math.sin(i)],.005,i%2?'pale':'navy');
  const colors=['#343d49','#b49a71','#a79c8d','#585757','#e3d7c3','#4b5f68','#9c6546'];
  for(let i=0;i<9;i++) {
    let h=.198+.045*Math.sin(1.4*i);
    box(9.756+i*.035,.767+h/2,9.014,.034,h,.158,colors[i%7],.001);
    box(9.756+i*.035,.805,8.933,.022,.012,.004,'ivory');
  }
  plant(10.264,.767,9.014,.295);
  function print(x,y,z,w,h,s) {
    box(x,y,z,w,h,.034,'walnut',.006);
    box(x,y,z+.019,w-.028,h-.028,.009,'ivory');
    box(x,y,z+.025,w*.773,h*.806,.003,s?'#354857':'#b4af9e');
    cyl(x-w*.105,y+h*.092,z+.029,w*.192,w*.192,.004,s?'#dfc391':'#ddd6bb',40).rotation.x=pi/2;
    cyl(x-w*.05,y+h*.128,z+.032,w*.161,w*.161,.004,s?'#354857':'#b4af9e',40).rotation.x=pi/2;
    for(let i=0;i<5;i++) box(x,y-h*.16-.023*i,z+.032,w*(.41-.052*i),.004,.002,'ivory');
  }
  print(10.483,1.516,5.598,.606,.809,true);
  print(11.152,1.516,5.598,.606,.809,false);
})();

});
;
section('service',()=>{;(()=>{
  const pi=Math.PI, half=pi/2, ink='#343b3d', ash='#938b7d', cloud='#e9e4d9', sage='#717f77', blue='#536674';
  function chair(x,z,r,cloth='linen'){
    group(x,0,z,r,()=>{
      oc(0,0,0,.57,.59,.32);
      for(let i of [-1,1]){
        for(let j of [-1,1])rod([i*.194,.012,j*.195],[i*.16,.43,j*.15],.018,'walnut');
        rod([i*.166,.415,.151],[i*.177,.835,.221],.017,'walnut');
      }
      box(0,.406,0,.405,.05,.393,'walnut',.014);
      box(0,.452,0,.433,.072,.421,cloth,.032);
      box(0,.758,.202,.434,.167,.048,'oak',.023).rotation.x=.16;
      box(0,.765,.176,.382,.117,.039,cloth,.019).rotation.x=.16;
    })
  }
  function carafe(x,y,z,h,r,c){
    const profile=[[.55,1,1],[.18,.45,1],[.235,.45,.45],[.035,.52,.52]];
    for(const [a,b,d] of profile){
      cyl(x,y+a*h/2,z,r*b,r*d,h*a,c); y+=a*h;
    }
  }
  function drawer(x,y,z,w,h,m){
    box(x,y,z,w-.006,h-.005,.025,m,.004);
    box(x,y+h*.28,z+.025,Math.min(.17,.56*w),.012,.029,'brass',.003);
  }
  // Dining area
  group(6.06,0,1.58,0,()=>{
    oc(0,0,0,1.84,1.12,.34);
    for(let i of [-1,1]){
      for(let j of [-1,1]){
        rod([i*.643,.012,j*.34],[i*.58,.719,j*.302],.031,'walnut');
        chair(i*.342,j*.602,j===1?i*.05:pi-i*.05,i===1?'linen':'#a99c8a');
      }
      box(0,.688,i*.304,1.22,.079,.034,'walnut',.005);
      box(i*.58,.688,0,.04,.079,.61,'walnut',.005);
    }
    box(0,.728,0,1.438,.036,.766,'walnut',.013);
    box(0,.756,0,1.474,.049,.801,'oak',.019);
    box(0,.782,0,1.48,.004,.262,'linen');
    section('tableDecor',()=>{
    cyl(-.036,.796,0,.132,.119,.026,'walnut');
    cyl(-.036,.811,0,.12,.118,.007,'pale');
    carafe(-.081,.813,-.033,.218,.045,'ivory');
    for(let i=0;i<4;i++){
      const x=-.081+(i-1.65)*.041,y=1.18+.071*Math.sin(i*4),z=-.033+.067*Math.cos(i*2);
      rod([-.081,1.014,-.033],[x,y,z],.0024,sage);
      ball(x,y,z,.013,.039,.019,i%2?sage:'#899377').rotation.z=i-.8;
    }
    mug(.021,.814,.035,'ceramic'); mug(.47,.782,-.047,'navy');
    stack(-.476,.781,.041,2,.233);
    });
    cyl(0,2.776,0,.087,.087,.048,'black');cyl(0,2.395,0,.005,.005,.79,'black',10);
    cyl(0,2,0,.023,.026,.106,'brass');
    cyl(0,1.918,0,.046,.096,.071,ink);
    cyl(0,1.838,0,.097,.241,.096,ink,40);
    cyl(0,1.785,0,.241,.241,.012,'brass',40);
    cyl(0,1.779,0,.226,.226,.007,'warm',40);
    ball(0,1.773,0,.067,.051,.067,'warm');
  });
  group(7.315,0,1.56,-half,()=>{
    oc(0,0,0,1.99,.61,.44);
    for(const i of [-1,1])for(const j of [-1,1])cyl(i*.714,.09,j*.136,.025,.018,.18,'walnut');
    box(0,.475,0,1.681,.646,.37,'walnut',.011);
    for(let i of [-1,1])drawer(.55*i,.476,.191,.547,.607,'oak');
    for(let j=0;j<3;j++)drawer(0,.274+j*.202,.191,.542,.202,'oak');
    box(0,.807,0,1.707,.038,.398,'walnut',.011);
    // Keep the clear interior window above the sideboard.
    for(let i=0;i<3;i++)cyl(-.526,.832+i*.013,0,.142-i*.01,.113-i*.01,.013,'ceramic');
    box(.16,.84,0,.38,.022,.213,'ebony',.006);
    for(let i of [-1,1])cyl(.165+i*.082,.868,0,.048,.038,.044,'ceramic');
  });
  const graphite='#313940', quartz='#ded9cf',almond='#d7b28b',peach='#ca6449', denim='#54768e',steel='#a6abb0';
  function band(x,y,z,r,k,t=.002){
    arc(x,y,z,r,t,k,half);
  }
  function lever(x,y,z,len,k){
    for(let s of [-1,1])rod([x+s*len*.41,y,z],[x+s*len*.41,y,z+.021],.005,k);
    rod([x-len/2,y,z+.021],[x+len/2,y,z+.021],.006,k);
  }
  function bottle(x,y,z,h,r,body,label,lid='oak'){
    cyl(x,y+h*.326,z,r,r*.99,h*.652,body,16);
    cyl(x,y+h*.718,z,r*.39,r,h*.134,body,16);
    cyl(x,y+h*.865,z,r*.39,r*.39,h*.16,body,16);
    cyl(x,y+h*.973,z,r*.45,r*.45,h*.058,lid,16);
    cyl(x,y+h*.368,z,r+.0008,r+.0008,h*.325,label,16);
    cyl(x,y+h*.286,z,r+.001,r+.001,h*.045,lid,16);
  }
  function fruit(x,y,z,r,k){
    ball(x,y,z,r,.92*r,r,k);
    rod([x,y+.8*r,z],[x+.16*r,y+1.16*r,z],.0022,'walnut',6);
    ball(x+.31*r,y+1.075*r,z,.39*r,.025*r,.152*r,'#6b8643').rotation.z=.3;
  }
  function pump(x,y,z,body,h=.154){
    cyl(x,y+h*.41,z,.03,.035,h*.82,body,16);
    cyl(x,y+h*.418,z,.033,.034,h*.318,'paper',16);
    cyl(x,y+h*.874,z,.017,.017,h*.12,'brass',16);
    rod([x,y+h*.93,z],[x,y+h*1.06,z],.006,'black',8);
    box(x+.012,y+h*1.072,z,.041,.009,.012,'black',.003);
  }
  function baseCabinet(w,n){
    box(0,.074,-.019,w-.014,.148,.513,graphite);
    box(0,.476,-.016,w,.735,.592,'walnut',.005);
    for(let j=0;j<n;j++){
      const x=(j+.5)*w/n-w*.5;
      for(let [y,h] of [[.38,.521],[.747,.198]]){
        box(x,y,.277,w/n-.006,h,.03,almond,.004);
        lever(x,y+h*.5-.046,.293,.145,graphite)
      }
    }
    box(0,.868,0,w,.053,.63,quartz,.009);
  }
  // Bright L-shaped kitchen with a wide worktop below the exterior window.
  group(9.6,0,.402,0,()=>{
    baseCabinet(3.826,7);
    box(0,.931,-.301,3.81,.08,.026,quartz);
    // sink, drainboard and swan neck tap
    box(-.96,.898,.031,.83,.009,.429,'metal',.004);
    box(-.96,.903,.031,.775,.006,.382,'grey',.002);
    box(-.96,.906,.031,.719,.004,.331,graphite,.001);
    box(-.96,.908,.03,.615,.002,.244,'metal');
    cyl(-.96,.909,.043,.044,.044,.004,'grey');
    cyl(-.96,.913,.043,.035,.035,.006,'metal');
    for(let i=0;i<7;i++)rod([-.507+i*.037,.899,-.136],[-.507+i*.037,.899,.193],.005,'metal');
    rod([-.96,.899,-.225],[-.96,1.132,-.225],.016,'metal');
    arc(-.96,1.132,-.114,.111,.013,'metal',0,half,0,pi);
    rod([-.96,1.133,-.003],[-.96,1.084,-.003],.019,'metal');
    cyl(-.96,.926,-.225,.039,.039,.062,'metal');
    rod([-.96,.935,-.225],[-.897,.957,-.202],.006,'metal');
    pump(-.684,.9,-.2,'#859a75');
    plant(-1.645,.897,-.153,.399);
    for(let i=0;i<4;i++)cyl(-1.627,.901+i*.019,.095,.114,.093,.023,'ivory');
    for(let i=0;i<2;i++){
      const x=.994-i*.196,y=1.076-i*.031;
      box(x,y,-.209,.252,.36-i*.062,.035,i?'oak':'pale',.016).rotation.x=-.18;
      box(x,y+.207-i*.031,-.231,.066,.096,.028,i?'oak':'pale',.012).rotation.x=-.18;
      ball(x,y+.226-i*.031,-.21,.009,.009,.004,'ebony');
    }
    // oval snack board with fresh fruit and a breakfast loaf
    box(.366,.913,.027,.631,.034,.38,'oak',.016);
    box(.711,.912,.028,.136,.031,.087,'oak',.013);
    ball(.742,.928,.028,.012,.002,.012,graphite);
    section('oldBread',()=>{
    ball(.256,1.006,.035,.18,.083,.108,'#bc7433');
    for(let j=0;j<4;j++)ball(.152+.068*j,1.081-(j===0||j===3?.013:0),.031,.013,.006,.047,'#ebbb7e').rotation.y=.39;
    fruit(.527,.978,.095,.051,peach);fruit(.508,.983,-.02,.056,'#abb453');
    });
    cyl(1.185,1.005,.016,.067,.059,.221,'ceramic',20);
    for(let j=-2;j<3;j++){
      const x=1.185+j*.049,z=.019+.038*Math.sin(j*2);
      rod([1.185,1.015,.015],[x,1.204,z],.008,j%2?'walnut':'metal');
      if(j%2)ball(x,1.234,z,.025,.045,.009,'oak').rotation.z=-j*.231;
      else box(x,1.224,z,.038,.061,.01,'metal',.004).rotation.z=-j*.151
    }
    for(let i=0;i<3;i++)bottle(1.448+i*.126,.903,-.163,.206+i*.03,.046,['#70794d','#926744','#33332e'][i],'paper','black');
  });
  // Induction hob, under-counter oven and extractor.
  group(11.191,0,1.318,-half,()=>{
    const hot='#ff591f';
    baseCabinet(1.187,0);
    box(0,1.267,-.3,1.202,.767,.038,cloud);
    for(let i=0;i<4;i++)for(let j=0;j<5;j++)box(-.476+j*.238,.991+i*.178,-.275,.234,.174,.011,i%2?cloud:'#e3e0da');
    box(0,2.048,-.125,1.191,.911,.376,'ebony',.005);
    for(let i=-1;i<=1;i++){
      box(i*.4,2.057,.073,.389,.9,.035,'ivory',.006);
      box(i*.4,1.656,.091,.107,.012,.014,'brass');
    }
    box(0,1.544,-.04,.836,.122,.513,'metal',.012);
    box(0,1.541,.209,.825,.105,.029,graphite,.006);
    for(let j=0;j<4;j++)ball(.205+.043*j,1.544,.225,.009,.009,.003,'metal');
    for(let j=0;j<10;j++)box(-.047,1.482,-.181+j*.031,.562,.008,.008,ink);
    for(let j of [-1,1])cyl(j*.323,1.478,.054,.038,.037,.009,'led',18);
    box(0,.905,0,.828,.022,.499,'black',.009);
    for(let i of [-1,1]){
      let x=.195*i;
      cyl(x,.917,-.014,.15,.15,.003,graphite,36);
      band(x,.919,-.014,.15,steel,.0018);
      band(x,.919,-.014,.104,'grey',.0015);
      section('hobOn',()=>{
        for(let u of [.069,.084,.104,.12,.135,.146])
          band(x,.925,-.014,u,hot,.0033);
      })
    }
    for(let i=-2;i<=2;i++)cyl(i*.046,.918,.214,.008,.008,.004,'metal',12);
    section('hobOn',()=>box(0,.919,.169,.102,.005,.009,hot));
    for(let j=0;j<3;j++){
      let z=-.168+j*.146;
      cyl(-.508,.969,z,.051,.049,.147,[sage,'ivory',ash][j],18);
      cyl(-.508,1.05,z,.052,.051,.016,'oak',18);
      box(-.508,.968,z+.049,.052,.025,.003,'paper');
    }
    section('oldPan',()=>{
    cyl(.195,.98,-.014,.123,.101,.118,peach,36);
    band(.195,1.039,-.014,.122,ink,.005);
    cyl(.195,1.055,-.014,.079,.127,.027,peach,36);
    band(.195,1.067,-.014,.068,'#b3452c',.002);
    cyl(.195,1.086,-.014,.029,.018,.031,'black');
    for(let i of [-1,1]){
      box(.195+.135*i,1.019,-.014,.055,.022,.064,peach,.006);
      box(.195+.155*i,1.02,-.014,.023,.021,.064,ink,.006)
    }
    });
    for(let s of [-1,1]){
      box(.472*s,.475,.283,.23,.718,.038,almond,.003);
      box(.473*s,.698,.31,.011,.159,.021,graphite,.003);
    }
    box(0,.475,.287,.707,.704,.06,ink,.012);
    box(0,.455,.319,.631,.457,.013,'black',.005);
    box(0,.438,.328,.552,.316,.011,'#464846',.004);
    for(let i=0;i<6;i++)box(0,.319+i*.041,.335,.469,.006,.002,'grey');
    for(let j of [-1,1])rod([j*.24,.75,.319],[j*.24,.75,.349],.033,'metal',24);
    for(let j of [-1,1])rod([j*.239,.635,.334],[j*.239,.635,.366],.014,'metal');
    rod([-.279,.635,.367],[.279,.635,.367],.014,'metal',12);
    box(0,.75,.321,.177,.063,.012,'black',.005);
    for(let j=0;j<4;j++)box(-.033+.022*j,.751,.329,.011,.017,.003,steel)
  });
  group(9.535,0,2.551,pi,()=>{
    box(0,.449,0,.707,.852,.489,'walnut',.011);
    for(let j=0;j<3;j++)drawer(0,.181+.267*j,.246,.688,.263,'oak');
    box(0,.902,0,.711,.055,.52,'pale',.011);
    // compact coffee bar
    box(.069,1.107,-.126,.32,.343,.165,graphite,.022);
    box(.069,1.293,-.01,.321,.098,.376,'black',.03);
    box(.069,1.254,.194,.317,.048,.035,'metal',.012);
    box(.069,.95,.075,.31,.048,.291,'metal',.018);
    for(let j=0;j<6;j++)box(.069,.975,.033+j*.027,.252,.003,.009,ink);
    cyl(.069,1.204,.091,.074,.055,.053,'metal');
    rod([.102,1.192,.094],[.287,1.168,.146],.014,ink);
    mug(.007,.979,.138,'ceramic');
    for(let j=0;j<2;j++){
      cyl(-.222,1.035-j*.008,-.109+j*.157,.054,.054,.194-j*.016,j?'ivory':ink);
      cyl(-.222,1.132-j*.016,-.109+j*.157,.056,.056,.023,'brass')
    }
  });
  // The refrigerator front lies on x=10.806. Door, seals, magnets,
  // racks and contents all rotate about the same right-hand hinge.
  group(10.806,0,2.355,-half,()=>{
    const enamel='#dce3e5',liner='#f3f6f4',glassEdge='#a2c4cc';
    box(0,.066,-.338,.705,.122,.59,graphite,.009);
    box(0,1.011,-.661,.781,1.901,.078,steel,.015);
    box(0,1.233,-.617,.711,1.349,.025,liner);
    for(let j of [-1,1]){
      box(.37*j,1.013,-.346,.046,1.892,.635,steel,.013);
      box(.345*j,1.216,-.347,.012,1.33,.513,liner);
      box(.326*j,1.33,-.286,.012,1.031,.016,'led',.004);
    }
    box(0,1.937,-.353,.784,.067,.655,steel,.016);
    box(0,1.901,-.319,.396,.018,.115,'led',.005);
    box(0,.312,-.326,.701,.467,.625,enamel);
    box(0,.32,.002,.762,.486,.088,steel,.021);
    box(0,.498,.045,.66,.033,.014,graphite,.006);
    box(0,.569,-.303,.716,.032,.58,'metal');
    for(let j=0;j<4;j++){
      let y=.837+j*.277;
      box(0,y,-.378,.681,.014,.452,'glass');
      box(0,y,-.151,.686,.026,.019,glassEdge,.005);
      for(let i of [-1,1])box(i*.302,y-.014,-.361,.05,.013,.403,enamel)
    }
    box(0,.696,-.371,.659,.201,.471,'glass',.012);
    box(0,.616,-.141,.647,.056,.016,glassEdge,.005);
    box(0,.788,-.153,.655,.023,.019,glassEdge,.005);
    for(let j=0;j<5;j++){
      let x=-.239+j*.127;
      fruit(x,.688,-.236,.059,[peach,'#e5972c','#be3b34','#96aa52','#e27e38'][j]);
      for(let i=0;i<2;i++)ball(x+.022*i,.739,-.426+i*.027,.061,.072,.094,i?'#668d48':'#95b753').rotation.x=i*.6
    }
    // Two milk cartons, one with a little star, and stacked yoghurts.
    for(let i=0;i<2;i++){
      const x=-.235+i*.143,k=i?denim:sage;
      box(x,.941,-.321,.115,.191,.107,'ceramic',.006);
      box(x,.951,-.263,.083,.091,.004,k);
      ball(x,.956,-.259,.023,.023,.003,'ivory');
      for(let s of [-1,1]){
        box(x,1.053,-.321+s*.029,.115,.064,.009,k,.002).rotation.x=-s*.849;
        box(x+.055*s,1.047,-.321,.004,.042,.057,'paper');
      }
      box(x,1.085,-.321,.117,.019,.008,k);
    }
    for(let j=0;j<2;j++)for(let i=0;i<2;i++){
      const x=.075+i*.122;
      cyl(x,.896+j*.112,-.283,.052,.042,.099,'white',14);
      cyl(x,.948+j*.112,-.283,.055,.055,.012,j?peach:'#e8b053',14);
    }
    for(let i=0;i<4;i++)bottle(-.241+i*.153,1.12,-.296,.235,.053,[denim,'#bb772f',sage,'#a2472c'][i],'paper','brass');
    box(0,1.456,-.472,.571,.105,.237,glassEdge,.011);
    box(0,1.514,-.472,.581,.017,.243,'ceramic',.005);
    for(let i=0;i<5;i++)fruit(-.254+i*.124,1.748,-.306,.054,[peach,'#adb35e','#e8973e',peach,sage][i]);
    section('fridgeDoor',()=>{
      box(0,1.26,-.031,.737,1.365,.02,graphite,.009);
      box(0,1.262,.006,.76,1.366,.074,steel,.021);
      box(0,1.261,-.044,.651,1.281,.019,liner,.007);
      for(let i=0;i<3;i++){
        const y=.702+i*.369;
        box(0,y,-.106,.594,.021,.111,glassEdge,.005);
        box(0,y+.052,-.157,.588,.093,.016,'glass');
        box(0,y+.091,-.158,.596,.015,.014,glassEdge);
        for(let s of [-1,1])box(s*.29,y+.049,-.102,.016,.101,.11,liner,.003);
        if(i<2){
          for(let k=0;k<4;k++)bottle(-.205+k*.128,y+.013,-.099,(i?.204:.248)-k*.013,.034,[peach,'#e8ab43','#627b51','#ebe2cb'][(k+i)%4],'paper','metal');
        }else{
          for(let j=0;j<6;j++)ball(-.207+j*.082,y+.06,-.102,.031,.049,.031,['#ce9666','paper','ivory'][j%3]);
        }
      }
      for(let j of [-1,1])rod([-.313,1.252+j*.274,.033],[-.313,1.252+j*.274,.082],.014,'black');
      rod([-.313,.953,.084],[-.313,1.551,.084],.016,graphite,16);
      box(.195,1.646,.047,.143,.167,.016,graphite,.007);
      for(let i=0;i<3;i++)box(.193,1.606+.028*i,.056,.075-i*.012,.006,.003,i?'grey':'led');
      // Family souvenir magnets and a drawing pinned to the door
      group(-.071,1.32,.046,0,()=>{
        box(0,0,0,.25,.322,.006,'paper').rotation.z=.081;
        box(.004,.022,.005,.201,.222,.004,denim).rotation.z=.081;
        ball(.039,.05,.012,.028,.028,.004,'#eabc65');
        ball(-.048,.021,.013,.021,.058,.004,'white').rotation.z=-.41;
        ball(-.019,.074,.014,.013,.021,.004,peach).rotation.z=-.41;
        ball(-.044,.031,.018,.009,.009,.004,denim);
        ball(-.07,-.038,.019,.011,.033,.004,'#f8cc81').rotation.z=-.41;
        for(let i=0;i<5;i++)ball(.031+.041*Math.sin(i*7),-.046+.021*Math.sin(i*4),.014,.006,.006,.003,'paper');
        rod([-.024,.144,.004],[-.024,.144,.024],.022,peach,20);
      });
      for(let i=0;i<3;i++)rod([.165+i*.044,1.195+.061*i,.04],[.165+i*.044,1.195+.061*i,.062],.028,[sage,'#ebbc63',denim][i],20)
    })
  });
  // A continuous porcelain shell curves from the toe of the bath over its
  // rolled lip and back into the bowl. The last ring meets the recessed drain.
  function soakingTub(){
    const n=72,rings=[
      [.012,.628,.235],[.016,.647,.244],[.031,.668,.253],
      [.086,.714,.273],[.205,.772,.298],[.411,.835,.328],
      [.546,.859,.339],[.571,.86,.34],[.582,.855,.338],
      [.589,.846,.330],[.59,.83,.314],[.585,.815,.299],
      [.575,.809,.293],[.55,.804,.29],[.42,.767,.271],
      [.255,.707,.247],[.193,.664,.224],[.162,.611,.196],
      [.151,.55,.177],[.148,.39,.12],[.147,.04,.031]
    ];
    const pts=[],ix=[],squircle=v=>Math.sign(v)*Math.pow(Math.abs(v),.81);
    for(let j=0;j<rings.length;j++){
      const [h,w,d]=rings[j];
      for(let i=0;i<n;i++){
        const a=i*2*pi/n;
        pts.push(1.21*w*squircle(Math.cos(a)),h,1.38*d*squircle(Math.sin(a)));
        if(j){
          const p=(j-1)*n+i,q=(j-1)*n+(i+1)%n;
          ix.push(p,p+n,q,q,p+n,q+n)
        }
      }
    }
    const shell=new T.BufferGeometry();
    shell.setAttribute('position',new T.Float32BufferAttribute(pts,3));
    shell.setIndex(ix);shell.computeVertexNormals();mesh(shell,11.61,0,.652,'ceramic');
    oc(11.61,0,.652,1.83,.844,.54);
    cyl(11.61,.015,.652,.7865,.772,.03,'brass',48).scale.z=.427;
    cyl(11.61,.146,.652,.046,.046,.009,'brass');
    // A shallow waterline inside the rim, with two small ripples under the tap.
    const water=new T.Shape();
    for(let i=0;i<n;i++){
      const a=i*2*pi/n;
      water[i?'lineTo':'moveTo'](.935*squircle(Math.cos(a)),.378*squircle(Math.sin(a)))
    }
    water.closePath();
    section('bathWater',()=>{
      mesh(new T.ShapeGeometry(water),11.61,.424,.652,'#94c4c8').rotation.x=-half;
      for(let r of [.062,.095])mesh(new T.TorusGeometry(r,.00155,5,36),11.3,.427,.509,'#cde5e1').rotation.x=half;
      for(const [x,z,r] of [[11.48,.374,.024],[11.51,.39,.013],[11.542,.38,.019],[11.13,.523,.03],[11.165,.545,.015],[11.103,.561,.022],[11.16,.5,.012],[11.114,.493,.011],[11.53,.611,.013]]){
        ball(x,.425,z+.078,r,r*.76,r,'#dcefed');
      }
    });
    if(typeof document!=='undefined')section('bathFlow',()=>{
      // The browser anchors the upper ring to the aerator and moves only the
      // outlet end. The taper follows the increasing speed of falling water.
      const a=.752,b=.184,x=11.3,z=.509,rows=18,sides=14,xyz=[],tri=[];
      for(let j=0;j<=rows;j++){
        const t=j/rows,r=.0126/Math.pow(1+7*t,.25),y=a+(b-a)*t;
        for(let i=0;i<sides;i++){
          const angle=i*2*pi/sides,rad=r*(1+.047*Math.cos(angle*4+t*4.5));
          xyz.push(x+rad*Math.cos(angle),y,z+rad*Math.sin(angle));
          if(j){
            const p=(j-1)*sides+i,q=(j-1)*sides+(i+1)%sides;
            tri.push(p,q,p+sides,q,q+sides,p+sides)
          }
        }
      }
      const jet=new T.BufferGeometry();
      jet.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
      jet.setIndex(tri);jet.computeVertexNormals();mesh(jet,0,0,0,'#acdbe2');
      // A fine off-centre glint and a small foam crown at the waterline.
      const shine=[];
      for(let i=0;i<=8;i++){
        const t=i/8,r=.0126/Math.pow(1+7*t,.25),u=2.18+.16*Math.sin(t*8);
        shine.push(new V(x+r*Math.cos(u),a+(b-a)*t,z+r*Math.sin(u)))
      }
      mesh(new T.TubeGeometry(new T.CatmullRomCurve3(shine),20,.0013,5,false),0,0,0,'#e5f8f8');
      for(let i=0;i<9;i++){
        const u=i*2.4,r=.008+.002*(i%4),h=.009+.0045*(i%3);
        ball(x+r*Math.cos(u),b+.005,z+r*Math.sin(u),.006,h,.006,i%2?'#d8f1f1':'#b8e2e3')
      }
    });
    // Brushed brass wall mixer and a curved spout with a downward-facing lip.
    const tube=(p,r)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>new V(...q))),18,r,10,false),0,0,0,'brass');
    box(11.30,.823,.106,.45,.088,.028,'brass',.012);
    for(const x of [11.137,11.463]){
      rod([x,.823,.116],[x,.823,.173],.029,'brass',16);
      rod([x,.823,.157],[x,.892,.157],.006,'brass');
    }
    tube([[11.3,.823,.11],[11.3,.823,.4],[11.3,.818,.472],[11.3,.79,.505],[11.3,.757,.509]],.017);
    cyl(11.3,.754,.509,.014,.014,.005,ink);
    // Walnut caddy, bath oil and a low candle. Leave the entry end open.
    for(let i=0;i<3;i++)box(11.99+i*.06,.603,.652,.054,.026,.954,'walnut',.005);
    for(let z of [.232,1.072])box(12.05,.622,z,.18,.014,.02,'brass',.004);
    for(let i=0;i<2;i++)box(12.05,.642+i*.046,.91,.157,.047,.192,i?'linen':sage,.02);
    pump(12.05,.616,.36,'#936443',.155);
    bottle(12.05,.616,.484,.135,.034,sage,'ivory','brass');
    cyl(12.05,.657,.686,.054,.049,.082,almond);
    cyl(12.05,.699,.686,.047,.047,.008,'warm');
    cyl(12.05,.707,.686,.002,.002,.012,ink,8);
    box(11.32,1.265,.178,.77,.034,.174,'walnut',.008);
    for(let j=0;j<2;j++)box(11.18,1.32+j*.072,.175,.37,.073,.162,j?'linen':sage,.03);
    bottle(11.48,1.282,.175,.191,.044,'#9c643e','paper','brass');
    pump(11.607,1.282,.177,sage,.147);
  }
  // Bathrooms share one plumbing wall. Main bathroom opens only to the suite.
  function bath(z0,master){
    const wood=master?'walnut':'oak',tiles=master?'#d2c3ae':'#c6d2ce',finish=master?'brass':'metal';
    group(0,0,z0,0,()=>{
      const columns=master?15:7,tw=(master?5.31:2.56)/columns;
      for(let i=0;i<columns;i++)for(let j=0;j<8;j++)box(8.97+(i+.5)*tw,.18+j*.348,.084,tw-.003,.345,.012,tiles);
      box(9.475,.491,.314,.866,.557,.414,wood,.007);
      for(let j=0;j<2;j++){
        box(9.475,.353+j*.274,.523,.855,.266,.021,master?'oak':'pale',.005);
        lever(9.475,.443+j*.273,.534,.243,finish)
      }
      oc(9.475,0,.345,.936,.514,.38);
      box(9.475,.787,.331,.882,.052,.461,'stone',.014);
      box(9.47,.857,.384,.528,.094,.28,'ceramic',.043);
      box(9.47,.902,.384,.452,.008,.212,'ivory',.004);
      cyl(9.47,.908,.371,.024,.024,.008,finish);
      rod([9.47,.806,.18],[9.47,1.064,.18],.016,finish);
      rod([9.47,1.064,.18],[9.47,1.064,.327],.016,finish);
      rod([9.47,1.064,.324],[9.47,1.032,.324],.016,finish);
      pump(9.124,.814,.349,master?'black':'ivory');
      cyl(9.815,.876,.346,.039,.036,.121,'ceramic');
      for(let j of [-1,1])rod([9.81,.86,.346],[9.814+j*.034,1.024,.341],.005,j===1?denim:peach);
      if(master){
        rod([9.48,1.541,.094],[9.48,1.541,.122],.385,finish,48);
        rod([9.48,1.541,.123],[9.48,1.541,.127],.37,'metal',48);
        arc(9.48,1.541,.126,.372,.006,'warm')
      }else{
        box(9.477,1.53,.112,.779,.824,.042,wood,.013);
        box(9.477,1.53,.136,.761,.807,.012,'metal',.005);
      }
      box(9.49,2.01,.17,.659,.033,.127,finish,.008);
      box(9.49,1.992,.208,.626,.009,.048,'warm');
      group(10.295,0,.434,0,()=>{
        oc(0,0,0,.525,.733,.44);
        box(0,.44,-.227,.386,.756,.163,'ceramic',.044);
        cyl(0,.822,-.228,.034,.034,.009,'metal');
        box(0,.17,0,.251,.32,.341,'ceramic',.052);
        ball(0,.321,.026,.194,.097,.277,'ceramic');
        box(0,.409,.061,.387,.054,.476,'ivory',.025);
        ball(0,.435,.063,.128,.004,.171,'#84a8b8');
        ball(0,.438,.06,.113,.004,.155,'#cee4e7');
        for(let s of [-1,1])rod([.09*s,.442,-.151],[.121*s,.442,-.151],.014,finish,12);
        section(master?'lidMain':'lidGuest',()=>box(0,.452,.063,.351,.024,.44,'ceramic',.011));
      });
      box(10.295,1.56,.173,.694,.796,.173,wood,.009);
      for(let j of [-1,1]){
        box(10.295+j*.169,1.566,.261,.335,.779,.022,master?'walnut':'ivory',.006);
        box(10.295+j*.043,1.273,.279,.023,.067,.013,finish,.006)
      }
      if(master)group(1.49,0,0,0,soakingTub);
      const tx=master?10.35:9.54;
      rod([tx-.236,1.29,1.16],[tx+.236,1.29,1.16],.011,finish);
      for(let j of [-1,1])rod([tx+j*.204,1.29,1.16],[tx+j*.204,1.29,1.235],.009,finish);
      box(tx,1.035,1.142,.332,.546,.044,master?'linen':sage,.018);
      for(let i=0;i<2;i++)box(tx,.822+i*.023,1.119,.319,.009,.005,'ivory');
    })
  }
  // The two wet rooms face each other. Local depth, measured from the
  // shower wall, is mirrored without reversing face normals or winding.
  function wetRoom(master){
    const s=master?-1:1,finish=master?'brass':'metal',wood=master?'walnut':'oak';
    const slate=master?'#887766':'#577574',tile=master?'#d9cdbb':'#c2d3cc',accent=master?almond:sage;
    group(0,0,master?7.42:1.4,0,()=>{
      for(let i=0;i<6;i++)for(let j=0;j<7;j++){
        box(11.67+(i+.5)*.435,.2+j*.4,s*.084,.432,.396,.012,i<3?tile:slate);
      }
      // Wall-hung linen cabinet, open illuminated niche and folded towels.
      oc(12.32,.001,s*.248,1.21,.38,.38);
      box(12.32,.453,s*.25,1.212,.605,.318,wood,.01);
      for(const x of [12.023,12.617]){
        box(x,.449,s*.415,.584,.58,.02,master?'walnut':'pale',.005);
        box(x,.687,s*.436,.201,.011,.024,finish,.004);
      }
      box(12.32,.77,s*.263,1.236,.044,.357,quartz,.01);
      box(12.32,1.56,s*.103,1.188,1.087,.03,wood);
      for(const x of [11.736,12.904])box(x,1.56,s*.23,.032,1.087,.292,wood);
      for(const h of [1.03,1.474,2.086]){
        box(12.32,h,s*.231,1.167,.032,.287,wood);
        if(h>1.1)box(12.32,h-.021,s*.337,1.121,.009,.026,'warm');
      }
      for(let j=0;j<3;j++){
        box(12.04,1.086+j*.079,s*.243,.455,.078,.237,[sage,'ivory','paper'][j],.026);
        box(12.655,1.53+j*.079,s*.243,.351,.078,.236,[accent,'linen','white'][j],.026);
      }
      for(const x of [11.94,12.17,12.4]){
        bottle(x,1.49,s*.246,.21+(x-11.94)*.22,.067,x===12.17?'#a27042':cloud,'paper',finish);
      }
      for(let i=0;i<3;i++)pump(12.443+i*.127,1.046,s*.243,[ink,accent,'ivory'][i],.19+i*.03);
      // A shallow stone tray, matching linear drain and walk-in glass shield.
      box(13.665,.009,s*.595,1.22,.018,1.019,ink);
      for(let j=0;j<7;j++)box(13.665,.02,s*(.159+j*.145),1.216,.008,.141,master?'#a49788':'#859999');
      box(13.665,.025,s*.284,.738,.004,.059,finish);
      for(let i=-7;i<=7;i++)box(13.665+i*.046,.028,s*.284,.024,.003,.034,ink);
      box(13.025,1.062,s*.425,.012,2.092,.689,'glass');
      for(let h of [.023,2.103])box(13.025,h,s*.425,.027,.025,.689,finish);
      for(let d of [.092,.758])box(13.025,1.06,s*d,.024,2.08,.022,finish);
      // Rain head, handheld shower with hose, and a pair of mixer knobs.
      const x=13.665,z=s*.57;
      for(const h of [.98,1.982])rod([x,h,s*.09],[x,h,s*.166],.024,finish);
      rod([x,.98,s*.163],[x,2.276,s*.163],.013,finish);
      rod([x,2.276,s*.163],[x,2.276,z],.013,finish);
      cyl(x,2.241,z,.017,.029,.07,finish);
      cyl(x,2.199,z,.142,.154,.032,finish,32);
      cyl(x,2.182,z,.14,.14,.004,graphite,32);
      box(x,.98,s*.141,.388,.106,.087,finish,.017);
      for(let dx of [-.142,.142]){
        rod([x+dx,.98,s*.173],[x+dx,.98,s*.214],.033,finish,16);
        box(x+dx,.98,s*.216,.004,.03,.006,ink);
      }
      rod([13.917,.97,s*.145],[13.917,1.807,s*.145],.01,finish);
      rod([13.917,1.53,s*.15],[13.917,1.721,s*.21],.017,finish);
      ball(13.917,1.746,s*.204,.051,.073,.024,finish);
      ball(13.917,1.746,s*.223,.042,.059,.009,graphite);
      const hose=[[13.795,.933,.16],[13.784,.62,.159],[13.853,.528,.16],[13.992,.65,.16],[13.917,1.541,.153]];
      mesh(new T.TubeGeometry(new T.CatmullRomCurve3(hose.map(([u,v,d])=>new V(u,v,s*d))),22,.007,6,false),0,0,0,finish);
      box(13.287,1.065,s*.155,.35,.031,.133,finish,.006);
      for(let i=0;i<3;i++)pump(13.19+i*.097,1.081,s*.16,[ink,'ivory',accent][i],.18+i*.018);
      if(typeof document!=='undefined')section(master?'rainMain':'rainGuest',()=>{
        for(let i=0;i<22;i++){
          const a=i*2.4,r=.129*Math.sqrt((i+.5)/22),dx=Math.cos(a)*r,dz=Math.sin(a)*r;
          const at=t=>[x+dx*(1+t*.85),2.18-2.15*t,z+dz*(1+t*.85)];
          const shift=(i*13%17)/100;
          for(const [a,b] of [[0,.25+shift],[.298+shift,.625+shift],[.674+shift,1]]){
            rod(at(a),at(b),.0024,i%4?'#bedbde':'#e1f4fa',5);
          }
          if(i%3===0)rod(at(.647+shift),at(.661+shift),.003,'#e1f4fa',5);
        }
      });
      if(!master){
        // A dry, slatted seat on the opposite wall with a towel rail above.
        oc(13.38,0,2.504,1.66,.433,.4);
        for(const u of [12.69,14.07]){
          box(u,.204,2.505,.055,.408,.37,wood,.006);
          box(u,.038,2.505,.058,.076,.372,finish,.004);
        }
        for(let j=0;j<5;j++)box(13.38,.425,2.349+j*.078,1.65,.046,.071,'pale',.008);
        for(let j=0;j<3;j++)box(13.891,.487+j*.078,2.485,.377,.078,.28,[sage,cloud,'white'][j],.029);
        rod([12.767,1.527,2.612],[13.954,1.527,2.612],.014,finish);
        for(const u of [12.81,13.901])rod([u,1.527,2.61],[u,1.527,2.73],.011,finish);
        for(const u of [13.13,13.58]){
          box(u,1.238,2.6,.37,.62,.054,u===13.13?sage:cloud,.021);
          for(let j=0;j<2;j++)box(u,.991+j*.022,2.57,.353,.008,.008,u===13.13?cloud:sage);
        }
      }
    })
  }
  bath(2.9,false);bath(4.2,true);wetRoom(false);wetRoom(true);
})();

});
;
// L-shaped built-ins. Each of the two rotary rails is recessed into its own bay.
section('closet',()=>{
  const ink='#24252a',graph='#38393e',pewter='#4e4d51',suede='#70635f',trim='brass',light='warm';
  const blush='#d19c9d',satin='#f1dbc4',camel='#ad795a',wine='#8a263b',red='#bc4151',jade='#45706d',
    pearl='#eae5df',petal='#f0c8c4',smoke='#867d8c',blue='#7893b0',midnight='#303d54',charcoal='#39343c';
  const tau=2*pi,cx=-.232,cz=3.197;
  const dotGeo=new T.SphereGeometry(1,8,5);
  function cab(x,y,z,w,h,d,c=graph){return box(x,y,z,w,h,d,c)}
  function dot(x,y,z,rx,ry,rz,c){
    const ob=mesh(dotGeo,x,y,z,c);ob.scale.set(rx,ry,rz);return ob
  }
  function edge(x,y,z,w,h,d,c=trim){return cab(x,y,z,w,h,d,c)}
  function tube(a,b,r,k=trim,n=7){return rod(a,b,r,k,n)}
  function hoop(x,y,z,r,k=trim){return arc(x,y,z,r,.009,k,pi/2)}
  function curve(points,r,k,steps=11){
    const path=new T.CatmullRomCurve3(points.map(p=>new V(...p)));
    return mesh(new T.TubeGeometry(path,steps,r,5,false),0,0,0,k)
  }
  // Horizontal sections model the cut of each garment. The folds become
  // stronger towards the hem and are phase-aligned across the fabric.
  function drape(rings,c,n,phase=0,pleat=0,wave=0) {
    const xyz=[],ix=[];
    rings.forEach(([x,y,z,w,d],i)=>{
      const h=i/(rings.length-1);
      for(let j=0;j<n;j++){
        const a=tau*j/n,b=a+.11*h+.18*phase;
        const fold=pleat*(.1+h*h*.9)*(Math.sin(6*b)+.38*Math.sin(9*b+.3));
        xyz.push(x+Math.cos(a)*(w+fold*.37),y+wave*h**5*Math.sin(5*a+phase),
                 z+Math.sin(a)*(d+fold)+.003*h*Math.sin(3*a+phase));
        if(i){let v=i*n+j,u=i*n+(j+1)%n;ix.push(v-n,u-n,v, v,u-n,u)}
      }
    });
    const last=(rings.length-1)*n;
    for(let j=1;j<n-1;j++)ix.push(0,j+1,j,last,last+j,last+j+1);
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
    g.setIndex(ix);g.computeVertexNormals();mesh(g,0,0,0,c)
  }
  function applique(q,k){
    const g=new T.BufferGeometry(),idx=[];
    for(let i=1;i<q.length-1;i++)idx.push(0,i,i+1,0,i+1,i);
    g.setAttribute('position',new T.Float32BufferAttribute([].concat(...q),3));g.setIndex(idx);
    const n=new Float32Array(q.length*3);for(let i=2;i<n.length;i+=3)n[i]=1;g.setAttribute('normal',new T.BufferAttribute(n,3));
    mesh(g,0,0,0,k)
  }
  function hanger(){
    curve([[-.026,.006,0],[0,.028,0],[.025,.013,0],[.021,-.012,0],[0,-.039,0],[0,-.091,0]],.004,trim,8);
    for(let s of [-1,1])tube([0,-.079,0],[s*.207,-.152,0],.012,'pale');
    tube([-.204,-.152,0],[.204,-.152,0],.007,'pale')
  }
  // Type 0 knit, 1 jacket, 2 belted coat, 3/4 silk and evening dresses,
  // 5 pleated skirt, 6 ruffled blouse. All heights are below the rod.
  function wear(x,y,z,ry,type,c,len,p){
    group(x,y,z,ry,()=>{
      hanger();
      let formal=type===1||type===2,long=type===3||type===4,skirt=type===5;
      let narrow=type===4,accent=type===1?pearl:formal?camel:satin;
      let waist=skirt?.174:Math.min(.534,len*.565),end=long?.214:skirt?.229:formal?.174:.165;
      if(skirt){
        for(let s of [-1,1])edge(.106*s,-.165,.014,.024,.032,.016);
        drape([[0,-.157,0,.12,.028],[0,-.208,0,.119,.034],[0,-.296,0,.161,.041],
          [0,-len*.68,0,.193,.043],[.01,-len,0,end,.046]],c,24,p,.013,.009);
        drape([[0,-.156,0,.124,.032],[0,-.204,0,.125,.038]],c,12,p);
        edge(0,-.177,.038,.035,.018,.006);
        return;
      }
      const first=long?.179:.103,wh=long?.116:formal?.15:.134,bd=long?.051:.044;
      let rings=[[0,-first,0,long?.127:.063,.019],[0,-(long?.223:.153),0,long?.142:.176,.034],
        [0,-.222,0,long?.147:.181,.043],[0,-.319,0,long?.153:.169,bd],
        [0,-waist,0,wh,bd*.82],[.003,-(waist+.092),0,wh+.021,bd*.94],
        [.007,-(waist+(len-waist)*.64),0,(wh+end)*.54,bd],
        [.011,-len,0,end,bd*1.1]];
      drape(rings,c,long?26:20,p,long?.014:.006,long?.009:.0045);
      if(long){
        for(let s of [-1,1]){
          tube([s*.11,-.119,0],[s*.126,-.224,.019],type===3?.009:.006,c,6);
          tube([s*.11,-.119,0],[s*.126,-.224,-.019],type===3?.009:.006,c,6);
          if(type===4)tube([s*.105,-.191,.014],[0,-.273,.052],.004,accent);
        }
      }else{
        for(let s of [-1,1]){
          const cuff=type===6?.423:Math.min(.779,len+.036),puff=type===6;
          drape([[s*.132,-.138,0,.027,.013],[s*.167,-.174,0,.047,.04],
            [s*.179,-.232,.001,puff?.064:.046,.047],
            [s*.194,-(.224+cuff)*.52,.005,puff?.061:.046,.039],
            [s*.193,-(cuff-.052),.014,.04,.035],[s*.19,-cuff,.021,.037,.032]],c,10,p,.003,.004);
          if(type===1||puff)drA(.19*s,cuff,.021,.039,.034,.026,accent);
        }
        if(formal){
          applique([[-.067,-.115,.047],[0,-.355,.058],[.067,-.115,.047]],pearl);
          for(let s of [-1,1]){
            let f=type===2?'#8d6150':graph;
            applique([[.061*s,-.114,.051],[.133*s,-.177,.044],[.084*s,-.204,.05],
                      [.108*s,-.223,.051],[.004*s,-.384,.058]],f);
            tube([.056*s,-.12,.054],[0,-.38,.061],.0033,type===2?camel:pearl);
            cab(s*.094,-(waist+.074),.042,.075,.015,.011,c).rotation.z=s*.067;
            tube([s*.057,-waist-.078,.049],[s*.13,-waist-.072,.049],.0025,f,5);
          }
          for(let i=0;i<3;i++)dot(.006,-.401-i*.063,.052,.009,.009,.005,trim);
          tube([.008,-waist-.046,.056],[.016,-len+.009,.061],.0028,type===2?'#8d6150':c,5);
        }else{
          drA(0,.131,0,.069,.03,.04,type===6?satin:c);
          if(type===6)for(let i=0;i<3;i++)dot(0,-.202-.061*i,.043,.007,.007,.005,pearl);
        }
      }
      if(long||type===2){
        drA(0,waist+.023,0,wh+.01,bd*.96,type===2?.046:.024,type===2?charcoal:accent);
        edge(.016,-waist,.054,.035,.022,.01);
        if(type===2)cab(-.054,-(waist+.114),.057,.026,.219,.009,charcoal).rotation.z=-.16
      }
      function drA(a,b,z,w,d,h,col){
        drape([[a,h-b,z,w,d],[a,-b,z,w,d]],col,12)
      }
    })
  }
  function purse(x,y,z,c,w=.235) {
    group(x,y,z,0,()=>{
      drape([[0,.16,0,.103,.046],[0,.14,0,.113,.055],[0,.026,0,.132,.066],[0,0,0,.126,.057]],c,16);
      curve([[-.065,.145,0],[-.051,.227,0],[0,.241,0],[.051,.227,0],[.065,.145,0]],.0085,c);
      edge(0,.099,.062,.199,.005,.008);edge(0,.099,.065,.023,.031,.009);
      for(let s of [-1,1])edge(s*.063,.155,.015,.013,.025,.012)
    }).scale.setScalar(w/.25)
  }
  function parcel(x,y,z,w,h,d,c){
    cab(x,y+h/2,z,w,h,d,c);cab(x,y+h-.016,z,w+.008,.036,d+.009,c);
    edge(x,y+h*.426,z+d/2,.086,.026,.006,'ivory');
    edge(x,y+h*.428,z+d/2+.004,.046,.009,.005,trim)
  }
  function pumps(x,y,z,c){
    for(let q of [-.058,.058])group(x+q,y,z,q*.65,()=>{
      dot(0,.029,.069,.047,.028,.087,c);
      dot(0,.042,.03,.048,.017,.045,c);
      tube([0,0,-.073],[0,.094,-.082],.008,trim);
      cab(0,.068,-.026,.074,.017,.149,c).rotation.x=.514;
      dot(0,.102,-.082,.042,.046,.031,c);
      dot(0,.115,-.064,.037,.019,.033,camel)
    })
  }
  // The north return meets the deep rotating cabinet at a flush corner.
  function drawer(x,y,z,w,h){
    cab(x,y,z,w-.012,h-.008,.044,graph);edge(x,y+.033,z+.029,.23,.011,.016)
  }
  cab(1.922,1.355,1.551,2.762,2.561,.042,pewter);
  cab(1.922,.045,1.808,2.752,.09,.533,ink);
  const dividers=[.561,1.149,2.217,3.285];
  for(let x of dividers){
    cab(x,1.374,1.835,.038,2.531,.601,ink);
    edge(x,1.36,2.137,.009,2.477,.006,trim);
    if(x<3)edge(x+.025,1.306,2.047,.007,2.245,.014,light)
  }
  for(let h of [.107,2.128,2.635]){
    cab(1.922,h,1.835,2.763,.042,.602,ink);
    edge(1.922,h-.008,2.139,2.745,.004,.006,trim);
    if(h>.2)edge(1.922,h-.025,2.038,2.693,.008,.019,light)
  }
  cab(1.922,2.722,1.835,2.763,.132,.602,graph);
  edge(1.922,2.662,2.139,2.763,.009,.006,trim);
  for(let i=0;i<3;i++){
    const x=(dividers[i]+dividers[i+1])/2,w=dividers[i+1]-dividers[i]-.043;
    tube([x-w*.5,2.015,1.825],[x+w*.5,2.015,1.825],.013,trim,12);
    if(i===2){
      for(let j of [-1,1]){
        cab(x+j*.256,2.366,2.104,.507,.412,.041,graph);
        edge(x+j*.056,2.248,2.129,.066,.009,.023)
      }
    }else if(i===1){
      parcel(x-.241,2.151,1.895,.423,.268,.395,suede);
      parcel(x+.239,2.151,1.891,.419,.295,.399,ink)
    }else purse(x,2.151,1.922,petal,.352);
    const thresholds=i===2?[.358,.572]:[.302];
    for(let h of thresholds){
      cab(x,h,1.834,w,.027,.576,ink);
      if(h>.5)edge(x,h-.016,2.053,.99,.006,.011,light)
    }
    if(i===2){
      drawer(x,.237,2.098,1.02,.201);drawer(x,.454,2.098,1.02,.183)
    }else drawer(x,.209,2.098,w,.16)
  }
  wear(.855,2.009,1.805,.043,3,red,1.607,.2);
  wear(1.403,2.009,1.805,-.027,2,camel,1.431,.6);
  wear(1.928,2.009,1.805,-.113,4,midnight,1.604,.83);
  const suits=[pearl,satin,petal,blush,red,wine,smoke,blue,midnight];
  for(let i=0;i<suits.length;i++){
    wear(2.309+i*.11,2.013,1.823,1.43,[6,1,2,6,1,3,2,6,1][i],suits[i],
      [.769,.915,1.271,.871,.866,1.322,1.186,.86,.912][i],.126*i)
  }
  for(let h of [.123,2.122])cab(2.205,h,2.157,2.129,.02,.04,ink);
  section('closetPanel',()=>{
    const x=1.671,z=2.159;
    cab(x,1.122,z,1.022,1.947,.009,'glass');
    for(let s of [-1,1]){
      edge(x+s*.521,1.123,z,.024,1.984,.024,ink);
      edge(x+s*.521,1.123,z+.015,.006,1.96,.006);
      edge(x,1.123+s*.981,z,1.047,.022,.024,ink)
    }
    for(let h of [.876,1.317])tube([x-.462,h,z],[x-.462,h,z+.041],.009);
    tube([x-.462,.841,z+.042],[x-.462,1.353,z+.042],.012,trim,12)
  });
  // Full-depth west carcass. Local Z is cabinet depth, positive toward the room.
  // Each 1.50 m clear opening accommodates a complete 1.41 m swept diameter.
  group(cx,0,cz,pi/2,()=>{
    const front=.779;
    // Enclosed inside corner behind the junction of the two runs.
    cab(1.357,1.433,0,.609,2.707,1.542,graph);
    cab(1.355,.046,-.033,.612,.091,1.475,ink);
    cab(0,.046,-.028,2.079,.092,1.462,ink);
    cab(0,1.378,-.772,2.09,2.579,.034,ink);
    cab(0,2.72,0,2.098,.137,1.559,graph);
    for(let s of [-1,1]){
      cab(1.03*s,1.367,0,.039,2.558,1.556,ink);
      cab(.773*s,1.367,0,.046,2.55,1.556,ink);
      edge(.771*s,1.365,front,.011,2.515,.009);
      edge(1.03*s,1.376,front,.008,2.55,.009);
      cab(s*.745,1.36,-.007,.009,2.362,1.447,pewter);
      edge(s*.74,1.371,.681,.008,2.382,.019,light);
      // Inset accessory bays on both sides of the moving sections.
      const u=s*.904;
      cab(u,1.35,.44,.21,2.504,.026,pewter);
      for(let [i,h] of [.217,.493,.771,1.049,1.375,1.712,2.055,2.38].entries()){
        cab(u,h,.609,.216,.021,.333,ink);
        edge(u,h-.013,.738,.198,.006,.012,light);
        if(i<3)pumps(u,h+.011,.608,(s>0?[camel,wine,pearl]:[blush,graph,satin])[i]);
        if(i>=3&&i<7)purse(u,h+.012,.641,(s>0?[red,camel,petal,ink]:[satin,wine,camel,petal])[i-3],.176)
      }
      parcel(u,2.392,.593,.169,.134,.222,suede)
    }
    for(let h of [.137,1.414,2.636]){
      const ht=h<1?.088:h<2?.058:.044;
      cab(0,h,0,2.097,ht,1.558,ink);
      cab(0,h,front+.004,2.096,ht*.88,.012,graph);
      edge(0,h-.009,front+.011,2.086,.008,.005)
    }
    for(let level=0;level<2;level++){
      const lo=level?1.443:.181,hi=level?2.614:1.385;
      // Deep felt lining, fixed shelf, motor plate and under-shelf light.
      cab(0,(lo+hi)/2,-.742,1.49,hi-lo,.024,suede);
      cab(0,lo+.007,-.008,1.499,.014,1.535,pewter);
      edge(0,hi-.008,.704,1.487,.013,.028,light);
      edge(0,lo+.023,.748,1.481,.008,.008,trim);
      cyl(0,hi-.014,0,.178,.16,.028,graph,36);
      cyl(0,hi-.029,0,.148,.148,.012,trim,36);
      // Recessed lip at each motor housing, with a small rotary control.
      for(let s of [-1,1]){
        edge(s*.738,(lo+hi)/2,.754,.019,hi-lo,.025,graph);
        edge(s*.738,(lo+hi)/2,.769,.006,hi-lo-.011,.009)
      }
    }
    for(let i=0;i<2;i++){
      const u=-.774,y=i?1.563:1.251;
      cab(u,y,.783,.039,.134,.017,graph);
      tube([u,y,.786],[u,y,.796],.016,trim,12);
      tube([u,y,.796],[u,y,.798],.009,light,12)
    }
  });
  // No freestanding base or centre post: each overhead track turns independently.
  for(let s of [0,1]){
    let y=s?2.432:1.213;
    section(s?'carouselTop':'carouselBottom',()=>{
      group(cx,y,cz,0,()=>{
        cyl(0,.086,0,.116,.118,.135,ink,24);
        cyl(0,.097,0,.121,.121,.017,trim,24);
        cyl(0,.118,0,.482,.512,.038,ink,48);
        cyl(0,.099,0,.514,.514,.011,trim,48);
        hoop(0,.092,0,.492,light);
        for(let j=0;j<6;j++){
          const a=tau*j/6;
          tube([0,.091,0],[.461*Math.sin(a),0,.461*Math.cos(a)],.011)
        }
        hoop(0,0,0,.462);
        const upper=[jade,pearl,blue,midnight,smoke,satin,blush,wine,red,petal,pearl,camel,blush,charcoal,blue,petal];
        const lower=[satin,petal,red,wine,blush,camel,satin,smoke,midnight,blue,jade,pearl,petal,blush,camel,charcoal];
        const types=s?[1,6,1,0,1,0,6,1,0,6,1,0,6,1,1,6]:[5,6,5,0,5,5,1,5,0,1,5,5,0,1,5,6];
        for(let i=0;i<16;i++){
          const a=tau*i/16+.068+(s?.13:0),t=types[i];
          let len=(t===5?.904:t===6?.726:t===1?.862:.796)+.035*Math.sin(i*2.56);
          wear(.46*Math.sin(a),-.006,.46*Math.cos(a),a+1.159,t,(s?upper:lower)[i],len,i*.223)
        }
      })
    })
  }
  // Vanity with a bronze mirror and perfume trays.
  group(2.555,0,4.079,pi,()=>{
    cab(0,.392,-.014,1.456,.749,.306,ink);
    for(let s of [-1,1])for(let j=0;j<3;j++)drawer(s*.36,.178+j*.214,.145,.711,.212);
    cab(0,.785,0,1.496,.047,.341,'stone');
    edge(0,.755,.17,1.495,.011,.013);
    tube([0,1.631,-.144],[0,1.631,-.114],.531,trim,56);
    tube([0,1.631,-.115],[0,1.631,-.103],.514,'metal',56);
    arc(0,1.631,-.098,.485,.009,light);
    for(let i=0;i<5;i++){
      let x=-.616+i*.098,z=i%2?.058:-.026,h=.088+i%3*.02;
      cab(x,.811+h/2,z,.071,h,.072,[petal,camel,pearl,blush,ink][i]);
      cyl(x,.836+h,z,.018,.023,.041,trim,10)
    }
    purse(.45,.814,.022,wine,.298)
  });
  // Thin flush-mounted perimeter lighting. The scene already supplies a ceiling.
  for(let x of [.91,1.808,2.706]){
    cyl(x,2.769,3.006,.075,.075,.032,ink,20);
    cyl(x,2.752,3.006,.055,.055,.005,light,20)
  }
});

;
scene.updateMatrixWorld(true);
const main=new T.Group(),sets={};
const web=typeof document!=='undefined',walls=main.userData.walls=[];
const paint=new Map();
function cellFor(layer,matrix){
 const x=matrix.elements[12],z=matrix.elements[14];
 if(layer==='library')return x<5?'left':z<5.75?'right1':'right2';
 if(layer==='service')return x<7.6?'west':z<2.9&&x<11.6?'kitchen':z<4.2?'shared':'private';
 if(layer==='bedroom'||layer==='kids')return z<6.5?'near':'far';
 return '';
}
scene.traverse(o=>{
 if(!o.isMesh)return;
 let layer=o.userData.layer;
 if(layer==='ao'){
 const shadow=o.clone();shadow.matrix.copy(o.matrixWorld);shadow.matrixAutoUpdate=false;main.add(shadow);return;
 }
 let material=o.material;
 if(web&&layer==='low'&&material.name==='plaster'){
  // Only the solid wall spans built by wall(), never windows or doorways.
  const bounds=new T.Box3().setFromObject(o),lo=bounds.min,hi=bounds.max;
  if(hi.x-lo.x>hi.z-lo.z)walls.push([1,(lo.z+hi.z)*.5,lo.x+.002,hi.x-.002]);
  else walls.push([0,(lo.x+hi.x)*.5,lo.z+.002,hi.z-.002])
 }
 const tint=web&&!material.transparent&&!material.emissive.getHex()&&!material.map&&layer!=='hobOn';
 let id=layer+'_'+material.name;
 if(tint){
  const key=material.roughness+'_'+material.metalness+'_'+material.side;
  if(!paint.has(key)){
   const m=material.clone();m.color.set(0xffffff);m.vertexColors=true;m.name='paint';paint.set(key,m)
  }
  material=paint.get(key);id=layer+'_'+key+'_'+cellFor(layer,o.matrixWorld)
 }
 while(web&&sets[id]&&sets[id].verts+o.geometry.attributes.position.count>=65536)id+='_';
 let s=sets[id]||(sets[id]={objects:[],verts:0,indices:0,material,layer,tint});
 s.objects.push(o);let geo=o.geometry;s.verts+=geo.attributes.position.count;s.indices+=geo.index?geo.index.count:geo.attributes.position.count
});
for(let s of Object.values(sets)){
 // The binary scene exporter requires 32-bit indices. Use smaller buffers in WebGL.
 const IndexArray=typeof document!=='undefined'&&s.verts<65536?Uint16Array:Uint32Array;
 let p=new Float32Array(s.verts*3),nrm=new Float32Array(s.verts*3),idx=new IndexArray(s.indices),i=0,j=0;
 const rgb=s.tint?new Uint16Array(s.verts*3):null;
 let v=new V(),N=new T.Matrix3();
 for(let o of s.objects){
 let g=o.geometry,a=g.attributes.position,b=g.attributes.normal;
 const color=o.material.color,r=Math.round(color.r*65535),green=Math.round(color.g*65535),blue=Math.round(color.b*65535);
 N.getNormalMatrix(o.matrixWorld);
 if(g.index)for(let k of g.index.array) idx[j++]=i+k;
 else for(let k=0;k<a.count;k++)idx[j++]=i+k;
 for(let k=0;k<a.count;k++){
 if(rgb){rgb[3*i]=r;rgb[3*i+1]=green;rgb[3*i+2]=blue}
 v.fromBufferAttribute(a,k).applyMatrix4(o.matrixWorld).toArray(p,i*3);
 v.fromBufferAttribute(b,k).applyNormalMatrix(N).toArray(nrm,i*3);i++
 }
 }
 let geo=new T.BufferGeometry();
 if(rgb)geo.setAttribute('color',new T.BufferAttribute(rgb,3,true));
 geo.setAttribute('position',new T.BufferAttribute(p,3));geo.setAttribute('normal',new T.BufferAttribute(nrm,3));geo.setIndex(new T.BufferAttribute(idx,1));
 let m=new T.Mesh(geo,s.material);m.userData.layer=s.layer;main.add(m)
}
return main;
}

;const Walk=(()=>{
 const rect=[
 // West wing and recessed entry
 [-1.1,0,3.4,1.524],[3.33,0,4.874,2.874],
 [-1.1,4.25,3.47,4.39],[3.31,1.45,3.49,3.09],[3.31,3.86,3.49,6.98],[3.31,7.77,3.49,8.07],
 // Dining-room glass partition, kitchen opening and hall
 [7.53,0,7.67,2.97],[7.6,2.83,7.827,2.97],[8.964,2.83,11.6,2.97],
 // Two bathrooms, the second only accessible from the main bedroom
 [8.83,2.9,8.97,3.189],[8.83,3.951,8.97,5.5],[8.9,4.13,14.35,4.27],
 [7.53,4.03,7.67,9.5],[7.6,5.43,7.815,5.57],[8.674,5.43,9.156,5.57],[9.964,5.43,11.6,5.57],
 // Sliding glass doors, curtains and balcony furniture
 [-1.1,7.94,.48,8.05],[1.64,7.94,4.895,8.05],[6.033,7.94,7.6,8.05],
 [-1.1,7.58,-.21,8.06],[2.643,7.58,4.155,8.06],[6.884,7.69,7.59,8.06],
 [1.335,8.403,1.878,8.918],[2.013,8.427,2.62,9.029],[2.777,8.46,3.331,8.986],[6.024,8.516,6.741,9.043],
 // living room
 [3.45,3.919,3.897,6.869],[3.574,3.778,5.199,4.12],[3.837,4.072,4.717,5.649],
 [4.019,5.823,4.602,6.401],[4.636,5.616,6.632,6.479],
 [7.19,4.026,7.615,7.641],[6.927,6.818,7.238,7.317],
 [4.466,6.583,6.397,7.314],
 // Children's room
 [-.749,4.487,.413,6.502],[.422,4.42,.989,4.833],[1.017,4.45,2.453,5.05],[1.283,5.058,1.739,5.499],
 [2.52,4.42,3.32,4.926],[2.50,5.06,3.24,5.43],[2.891,5.78,3.323,6.839],
 // Dining and kitchen. Keep the fridge's open position clear as well.
 [5.316,1.172,6.812,1.991],[7.087,.685,7.612,2.411],
 [7.68,.078,11.52,.72],[10.82,.72,11.52,1.91],[10.706,1.954,11.52,2.755],[10.043,2.5,10.819,2.807],[9.177,2.28,9.891,2.826],
 // Main bedroom
 [9.292,6.087,11.567,7.888],[10.87,5.585,11.591,8.4],[7.617,6.443,8.019,8.288],[7.639,8.628,11.6,9.5],
 // Dressing room
 [-1.01,1.53,3.307,2.218],[-1.03,1.53,.564,4.25],[1.805,3.903,3.304,4.24]
 ];
 const baths={
  '公卫':{dry:[10.94,3.52],wet:[13.55,2.72],shower:[13.665,1.97]},
  '主卫':{dry:[10.94,4.74],wet:[13.16,6.29],shower:[13.665,6.85]}
 };
 const bathLens=[];
 function wall(a,b,c,d){bathLens.push(rect.length);rect.push([a,b,c,d])}
 for(const z of [2.9,4.2])rect.push([9.03,z+.105,9.93,z+.568],[10.06,z+.104,10.52,z+.75]);
 // Kitchen/bedroom party walls, then the open sliders on the dry/wet boundary.
 wall(11.526,1.4,11.674,2.97);
 wall(11.526,5.43,11.674,7.42);
 wall(11.52,3.823,11.68,4.577);
 // Glass shower fins and fittings. Keep both shower floors accessible.
 wall(13.01,1.47,13.044,2.17);wall(13.01,6.65,13.044,7.35);
 wall(13.06,1.47,14.28,1.62);wall(13.06,7.2,14.28,7.35);
 wall(11.7,1.47,12.94,1.85);wall(11.7,6.97,12.94,7.35);
 rect.push([12.55,3.70,14.21,4.13],[12.055,4.27,14.147,5.326]);
 const mapEnd=rect.length;
 // These two cutouts mark the exterior, so they do not appear as furniture on the map.
 wall(11.526,0,14.35,1.474);wall(11.526,7.346,14.35,9.45);
 const circles=[[5.51,4.986,.465],[6.046,4.71,.28],[6.925,4.374,.25],[5.55,7.483,.216],[7.115,8.93,.249],[-.65,8.94,.19],[8.5,7.257,.394],[9.141,8.314,.247],[10.331,8.354,.247]];
 for(let s of [-1,1])for(let i of [-1,1])circles.push([6.06+s*.342,1.58+i*.602,.227]);
 const R=.145,bounds=[-1.026,.074,14.276,9.382];
 function walkable(x,z){
  if(!(x>bounds[0]+R&&x<bounds[2]-R&&z>bounds[1]+R&&z<bounds[3]-R))return false;
  for(let i=0;i<rect.length;i++){
   let a=rect[i];if(x<a[0]-R||z<a[1]-R||x>a[2]+R||z>a[3]+R)continue;
   let dx=Math.max(a[0]-x,0,x-a[2]),dz=Math.max(a[1]-z,0,z-a[3]);if(dx*dx+dz*dz<R*R)return false
  }
  for(let c of circles)if((x-c[0])**2+(z-c[1])**2<(c[2]+R)**2)return false;
  return true
 }
 function zone(x,z){
  if(z>=8&&x<7.6)return '阳台';
  if(x<3.4)return z<4.32?'衣帽间':'星空儿童房';
  if(x>7.6){
    if(x>=11.6&&z>=1.4&&z<=7.42)return z<4.2?'公卫':'主卫';
    if(z<2.9)return '厨房';
    if(z<5.5)return x<8.9?'走廊':z<4.2?'公卫':'主卫';
    return '主卧'
  }
  return z>6.51?'书桌区':z>3.924?'客厅':x<5.13?'玄关':z<2.805?'餐厅':'过道'
 }
 const spots=[
 ['入户',5.64,3.122,5.55,6.3],['客厅',6.13,3.991,5.513,6.825],['书桌',4.286,7.469,5.528,6.89],
 ['阳台',5.085,8.476,6.314,8.731],['星空儿童房',1.463,6.976,.962,4.881],['主卧',8.371,5.945,9.86,8.489],
 ['餐厅',5.854,2.725,6.172,1.36],['厨房',9.257,1.61,11.14,1.307],['衣帽间',2.336,3.315,.931,2.979],
 ['公卫',...baths['公卫'].dry,...baths['公卫'].wet],['主卫',...baths['主卫'].dry,...baths['主卫'].wet]
 ];
 return {walkable,zone,spots,rect,circles,R,bounds,baths,bathLens,mapEnd}
})();
if(typeof module!=='undefined')module.exports=Walk;

function findRoute(sx,sz,gx,gz){
 const step=.04,W=Walk.walkable,bounds=Walk.bounds||[-1.2,0,15,10];
 // Keep a blocked border of at least one cell for the four-way search.
 const origin=1-Math.floor(bounds[0]/step),north=1-Math.floor(bounds[1]/step);
 const cols=origin+Math.ceil(bounds[2]/step)+2,rows=north+Math.ceil(bounds[3]/step)+2,N=cols*rows;
 const wx=i=>(i%cols-origin)*step,wz=i=>(Math.floor(i/cols)-north)*step;
 const geometry=Walk.bounds&&Walk.R>0&&Walk.rect&&Walk.circles;
 const R=Walk.R;
 // The endpoints are already known to be clear. Check the full segment
 // against the same rounded rectangles and circles as Walk.walkable.
 function free(x,z,u,v){
  const dx=u-x,dz=v-z,d2=dx*dx+dz*dz;
  if(!d2)return true;
  if(!geometry){
   // Test harnesses may supply an extra room restriction via walkable only.
   const n=Math.ceil(Math.sqrt(d2)/.0075);
   for(let i=1;i<=n;i++)if(!W(x+dx*i/n,z+dz*i/n))return false;
   return true
  }
  const l=Math.min(x,u)-R,r=Math.max(x,u)+R,t=Math.min(z,v)-R,b=Math.max(z,v)+R;
  function near(a,c,radius){
   const h=a-x,k=c-z,dot=h*dx+k*dz;
   if(dot<=0||dot>=d2)return false;
   const cross=h*dz-k*dx;
   return cross*cross<radius*radius*d2
  }
  for(let i=0;i<Walk.rect.length;i++){
   const q=Walk.rect[i];
   if(q[0]>r||q[2]<l||q[1]>b||q[3]<t)continue;
   // The two expanded strips cover the four edges. The circular corner
   // caps below complete the exact swept disk test, even at grazing angles.
   if(strip(q[0]-R,q[1],q[2]+R,q[3])||strip(q[0],q[1]-R,q[2],q[3]+R)||
      near(q[0],q[1],R)||near(q[0],q[3],R)||near(q[2],q[1],R)||near(q[2],q[3],R))return false;
  }
  for(let i=0;i<Walk.circles.length;i++){
   const c=Walk.circles[i];if(near(c[0],c[1],c[2]+R))return false
  }
  return true;
  function strip(a,c,h,k){
   // Open intervals, so a line tangent to a wall remains legal.
   const x0=dx?(a-x)/dx:-Infinity,x1=dx?(h-x)/dx:Infinity;
   const z0=dz?(c-z)/dz:-Infinity,z1=dz?(k-z)/dz:Infinity;
   if((!dx&&(x<=a||x>=h))||(!dz&&(z<=c||z>=k)))return false;
   return Math.max(0,Math.min(x0,x1),Math.min(z0,z1))<Math.min(1,Math.max(x0,x1),Math.max(z0,z1))
  }
 }
 if(!W(sx,sz)||!Number.isFinite(gx)||!Number.isFinite(gz))return null;
 if(W(gx,gz)&&free(sx,sz,gx,gz))return [[gx,gz]];
 let grid=findRoute.grid;
 if(!grid){
  grid=findRoute.grid=new Uint8Array(N);
  // Requests are synchronous. Reuse search buffers when tapping rooms in succession.
  findRoute.parent=new Int32Array(N);
  findRoute.queue=new Int32Array(N);
  // Bit 4 marks legal centres. Bits 0-3 permit crossing the left, right,
  // top and bottom edge respectively. Also test the destination in BFS.
  if(geometry){
   const left=origin+Math.floor((bounds[0]+R)/step)+1,right=origin+Math.ceil((bounds[2]-R)/step);
   const top=north+Math.floor((bounds[1]+R)/step)+1,bottom=north+Math.ceil((bounds[3]-R)/step);
   for(let j=top;j<bottom;j++)grid.fill(31,j*cols+left,j*cols+right);
   // Stamp each obstacle only inside its own expanded bounding box.
   function block(a,b,c,d,r){
    const i0=Math.max(left,origin+Math.floor((a-r)/step)),i1=Math.min(right-1,origin+Math.ceil((c+r)/step));
    const j0=Math.max(top,north+Math.floor((b-r)/step)),j1=Math.min(bottom-1,north+Math.ceil((d+r)/step));
    for(let j=j0;j<=j1;j++){
     const z=(j-north)*step,dz=Math.max(b-z,0,z-d);
     for(let i=i0,k=j*cols+i;i<=i1;i++,k++){
      const x=(i-origin)*step,dx=Math.max(a-x,0,x-c);
      if(dx*dx+dz*dz<r*r){grid[k]=0;continue}
      // A circle's extreme tip can cut a grid edge between two clear centres.
      if(x>=c&&x-step<=a&&dz<r){grid[k]&=~1;grid[k-1]&=~2}
      if(z>=d&&z-step<=b&&dx<r){grid[k]&=~4;grid[k-cols]&=~8}
     }
    }
   }
   for(const q of Walk.rect)block(q[0],q[1],q[2],q[3],R);
   for(const c of Walk.circles)block(c[0],c[1],c[0],c[1],c[2]+R)
  }else{
   for(let k=0;k<N;k++){
    const x=wx(k),z=wz(k);
    if(!W(x,z))continue;
    grid[k]=16;
    if(grid[k-1]&&free(x,z,wx(k-1),z)){grid[k]|=1;grid[k-1]|=2}
    if(grid[k-cols]&&free(x,z,x,wz(k-cols))){grid[k]|=4;grid[k-cols]|=8}
   }
  }
 }
 let root=-1,best=Infinity;
 const su=Math.round(sx/step)+origin,sv=Math.round(sz/step)+north;
 for(let v=sv-3;v<=sv+3;v++){
  for(let u=su-3;u<=su+3;u++){
   let k=v*cols+u;if(!grid[k])continue;
   const d=(sx-wx(k))**2+(sz-wz(k))**2;
   if(d<best&&free(sx,sz,wx(k),wz(k))){root=k;best=d}
  }
 }
 if(root<0)return null;
 const parent=findRoute.parent,queue=findRoute.queue,deltas=[-1,1,-cols,cols];
 parent.fill(0);
 parent[root]=-1;queue[0]=root;let tail=1,finish=root;best=Infinity;
 for(let j=0;j<tail;j++){
  const k=queue[j],x=wx(k),z=wz(k);
  let d=(gx-x)**2+(gz-z)**2;
  if(d<best){best=d;finish=k;if(d<.00055)break}
  for(let b=0;b<4;b++){
   if(!(grid[k]&(1<<b)))continue;
   const m=k+deltas[b];
   if(!grid[m]||parent[m]!==0)continue;
   queue[tail++]=m;parent[m]=k
  }
 }
 if(best>.29**2)return null;
 let raw=[],path=[];
 for(let k=finish;k!==-1;k=parent[k])raw.push([wx(k),wz(k)]);
 raw.reverse();
 if(W(gx,gz)&&free(...raw[raw.length-1],gx,gz))raw.push([gx,gz]);
 let anchor=[sx,sz];
 for(let p=0;p<raw.length;){
   let j=raw.length-1;
   while(j>=p&&!free(anchor[0],anchor[1],raw[j][0],raw[j][1]))j--;
   if(j<p)return null;
   anchor=raw[j];path.push(anchor);p=j+1
 }
 return path
}

;// Shared metric positions for the interactive scene and the offline renders.
const FAMILY_HOME={
 dad:[5.239,.51,5.942,Math.PI-.112],
 mom:[5.692,.51,5.898,Math.PI+.185],
 sit:[6.06,.505,5.777,Math.PI+.142],
 hug:[5.497,.628,5.593,-2.686],
 stand:[6.098,5.395],
 // Give the child's two buns space as she settles onto the sofa between her parents.
 slide:{dad:-.045,mom:.157}
};
// The same articulated model feeds WebGL, glTF and the studio renders.
// Lengths in metres. The character looks in local +Z. A separate group is used for every joint.
function createResident(T,role='girl'){
 const autumn=role==='autumn',kid=role==='girl'||autumn,mom=role==='mom',dad=!kid&&!mom;
 const pi=Math.PI,tau=pi*2,V=T.Vector3,down=new V(0,-1,0),{cos,sin,sqrt,pow,exp,abs,max,min}=Math;
 const clip=(f,a=0,b=1)=>min(b,max(a,f)),mix=(a,b,k)=>a+(b-a)*k,smooth=t=>clip(t)**2*(3-2*clip(t));
 const gauss=(a,b)=>exp(-a*a-b*b),ovalY=u=>sqrt(max(0,1-u*u));
 const skin=kid?'#ffddc1':mom?'#ffe1c8':'#ffdabd',earColor=kid?'#e78976':mom?'#e29380':'#de937d';
 const hair=dad?'#192238':mom?'#4b2730':'#602f24',strand=dad?'#2e4267':mom?'#823e30':'#984930',gloss=dad?'#7898c4':mom?'#df9060':'#eb9b69';
 const deep=dad?'#11192c':mom?'#371f28':'#3f211c',ink=dad?'#2c1d25':'#522427',warm='#fff3db',cream='#fff4de',white='#fffaf5',gold='#ffc764',pink='#f68a96';
 const denim='#2d5a88',seam='#b1cee3',shirt=autumn?'#c87540':kid?'#ffa3b5':mom?'#cb8a62':'#fff2da',rib=autumn?'#9d4c29':kid?'#e67890':mom?'#a96448':'#e2c5a4';
 const pants=autumn?'#c57138':kid?'#4b87ae':mom?'#714034':'#212739',edge=autumn?'#994a28':kid?'#275b88':mom?'#362021':'#121219';
 const scale=kid?.694:mom?.949:1,shoulder=kid?.425:mom?.494:.526,h=shoulder;
 const thigh=kid?.345:mom?.438:.446,shin=kid?.333:mom?.412:.416,ankle=kid?.077:.073;
 const sw=kid?.143:mom?.157:.18,L1=kid?.217:mom?.277:.291,L2=kid?.197:mom?.246:.259,center=kid?.079:mom?.088:.091;
 const root=new T.Group();root.name=kid?'星星':mom?'妈妈':'爸爸';root.userData.role=role;
 function joint(parent,x=0,y=0,z=0,name=''){let g=new T.Group();g.name=name;g.position.set(x,y,z);parent.add(g);return g}
 const frame=joint(root),hip=joint(frame,0,0,0,'pelvis'),body=joint(hip,0,0,0,'spine'),head=joint(body,0,h+.085,.013,'head');
 frame.scale.setScalar(scale);
 const faceScale=kid?1.729:mom?1.51:1.458;
 head.scale.set(faceScale*(kid?1.073:1.05),faceScale*(kid?.958:1),faceScale*.971);
 const buckets=new Map(),materials={},colors=new Map();
 function C(key){if(key&&key.isColor)return key;if(!colors.has(key))colors.set(key,new T.Color(key));return colors.get(key)}
 const tone=(a,b,t)=>C(a).clone().lerp(C(b),clip(t));
 const shade=(a,f)=>{let c=C(a).clone().multiplyScalar(f);c.r=clip(c.r);c.g=clip(c.g);c.b=clip(c.b);return c};
 for(const [k,r,m,e] of [['fabric',.84,0,0],['skin',.86,0,.093],['hair',.69,.011,.025],['detail',.8,0,.022],['eyes',.79,0,.14],['metal',.33,.46,.04]]){
  const mat=new T.MeshStandardMaterial({name:k,roughness:r,metalness:m,vertexColors:true,side:T.DoubleSide});
  if(e)mat.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * '+e.toFixed(3)+';')
  };
  mat.customProgramCacheKey=()=>String(e);
  materials[k]=mat
 }
 function add(g,geo,col='white',type='fabric',mat=null){
  if(!buckets.has(g))buckets.set(g,new Map());
  const groups=buckets.get(g);
  if(!groups.has(type))groups.set(type,{p:[],n:[],rgb:[],i:[]});
  const q=groups.get(type),start=q.p.length/3;
  const norm=mat?new T.Matrix3().getNormalMatrix(mat):null,pt=new V(),n=new V();
  const {position:P,normal:N}=geo.attributes;
  for(let j=0;j<P.count;j++){
   pt.fromBufferAttribute(P,j);n.fromBufferAttribute(N,j);
   if(mat){pt.applyMatrix4(mat);n.applyNormalMatrix(norm)}
   let c=C(Array.isArray(col)?col[j]:col);
   q.p.push(pt.x,pt.y,pt.z);q.n.push(n.x,n.y,n.z);q.rgb.push(c.r,c.g,c.b)
  }
  if(geo.index)for(const i of geo.index.array)q.i.push(start+i);
  else for(let j=0;j<P.count;j++)q.i.push(start+j);
 }
 const sphere=new T.SphereGeometry(1,18,14),small=new T.SphereGeometry(1,11,8),cube=new T.BoxGeometry();
 function put(g,geo,c,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1,type='fabric'){
  add(g,geo,c,type,new T.Matrix4().compose(new V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new V(sx,sy,sz)))
 }
 function oval(g,x,y,z,w,h,d,c,rz=0,rx=0,ry=0,type='fabric'){
  put(g,w>.022?sphere:small,c,x,y,z,rx,ry,rz,w,h,d,type)
 }
 const gem=(g,x,y,z,r,c=gold)=>oval(g,x,y,z,r,r,r,c,0,0,0,'metal');
 function box(g,x,y,z,w,h,d,c,rx=0,ry=0,rz=0,type='fabric'){put(g,cube,c,x,y,z,rx,ry,rz,w,h,d,type)}
 function star(g,x,y,z,r,c,tilt=0,ry=0){
  const sh=new T.Shape();
  for(let j=0;j<10;j++){let u=pi*.4+j*pi/5+tilt,r1=r*(j%2?.5:1);sh[j?'lineTo':'moveTo'](sin(u)*r1,cos(u)*r1)}
  sh.closePath();put(g,new T.ExtrudeGeometry(sh,{depth:.002,bevelEnabled:true,bevelThickness:r*.063,bevelSize:r*.056,bevelSegments:2}),c,x,y,z,0,ry,0,1,1,1,'metal')
 }
 // Wrapped grids share the seam vertex, which also keeps normals smooth at the back.
 function sheet(g,n,m,fn,color,type='fabric',loop=false,cap=false,flip=false){
  const geo=new T.BufferGeometry(),p=[],ix=[],cc=[],stride=loop?n:n+1;
  function tri(a,b,c){if(flip)ix.push(a,c,b);else ix.push(a,b,c)}
  for(let j=0;j<=m;j++)for(let i=0;i<stride;i++){
   let u=i/n,v=j/m,pt=fn(u,v,i,j);p.push(...pt);
   if(typeof color==='function')cc.push(color(u,v,pt,i,j));
   if(j&&i<n){
    let k=(j-1)*stride+i,l=(j-1)*stride+(i+1)%stride;
    tri(k,l,k+stride);tri(l,l+stride,k+stride)
   }
  }
  if(loop&&cap)for(let i=1,k=m*stride;i<n-1;i++){tri(0,i+1,i);tri(k,k+i,k+i+1)}
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setIndex(ix);geo.computeVertexNormals();
  add(g,geo,cc.length?cc:color,type)
 }
 function spline(rows,t){
  const n=rows.length-1,h=clip(t)*n,i=min(n-1,Math.floor(h)),u=h-i,u2=u*u,u3=u*u2;
  const a=rows[max(0,i-1)],b=rows[i],c=rows[i+1],d=rows[min(n,i+2)];
  return b.map((x,k)=>mix(x,c[k],3*u2-2*u3)+.5*((c[k]-a[k])*(u3-2*u2+u)+(d[k]-x)*(u3-u2)))
 }
 function profile(rows,y){
  if(y<=rows[0][0])return rows[0];
  for(let j=1;j<rows.length;j++)if(y<=rows[j][0])return spline(rows,(j-1+(y-rows[j-1][0])/(rows[j][0]-rows[j-1][0]))/(rows.length-1));
  return rows[rows.length-1]
 }
 function form(g,c,rows,n=24,type='fabric',fold=null,steps=1){
  const rr=rows.map(([y,x,d=x,z=0,dx=0])=>[y,x,d,z,dx]);
  const coords=Array.from({length:(rr.length-1)*steps+1},(_,j)=>spline(rr,j/((rr.length-1)*steps)));
  sheet(g,n,coords.length-1,(u,t,i,j)=>{
   const [y,w,d,z,x]=coords[j],a=tau*u,r=fold?fold(a,t,y):1;
   return [x+w*r*sin(a),y,z+r*d*cos(a)]
  },c,type,true,true)
 }
 function arc(g,pts,r,c,n=11,type='fabric',sides=6){
  const curve=new T.CatmullRomCurve3(pts.map(p=>new V(...p)));
  add(g,new T.TubeGeometry(curve,n,r,sides,false),c,type)
 }
 // A tapered elliptical section follows the guide. Broad locks use a ridged surface
 // with a soft highlight along their length, fine wisps use the same frame.
 function sweep(g,pts,w,d,c,type='hair',axis=[0,0,1],count=18,sides=10,shape=null,twist=0){
  const curve=new T.CatmullRomCurve3(pts.map(p=>new V(...p))),sections=[];
  let old=null;
  for(let j=0;j<=count;j++){
   let t=j/count,P=curve.getPoint(t),D=curve.getTangent(t);
   const normal=new V(...(typeof axis==='function'?axis(t):axis)),A=new V().crossVectors(D,normal);
   if(A.lengthSq()<.001)A.copy(old||new V(1,0,0)).addScaledVector(D,-D.dot(old||new V(1,0,0)));
   A.normalize();if(old&&old.dot(A)<0)A.negate();old=A.clone();
   A.applyAxisAngle(D,typeof twist==='function'?twist(t):twist*t);
   const B=new V().crossVectors(A,D).normalize();
   const radius=shape?shape(t):.008+.992*pow(sin(pi*t),.65);
   sections.push([P,A.multiplyScalar(w*radius),B.multiplyScalar(d*radius)])
  }
  sheet(g,sides,count,(u,t,i,j)=>{
   const [P,a,b]=sections[j],r=tau*u;
   return P.clone().addScaledVector(a,sin(r)).addScaledVector(b,cos(r)).toArray()
  },c,type,true,true)
 }
 function lock(g,pts,w,d,base=hair,light=strand,axis=[0,0,1],opt={}){
  const phase=opt.phase||0;
  sweep(g,pts,w,d,(u,t)=>{
   const a=tau*u,spec=pow(max(0,cos(a+.25)),2),v=.17+.16*sin(t*pi)+.16*cos(a*3+.7)+.085*sin(a*5);
   const b=tone(base,light,clip(v+.29*spec));
   const luster=(opt.luster==null ? .23 : opt.luster)*exp(-(((t-.4-phase+.04*sin(a*2))/.11)**2));
   return tone(b,gloss,luster*(.25+.75*spec))
  },'hair',axis,opt.n||16,opt.sides||12,opt.shape||((t)=>.01+.99*pow(sin(pi*pow(t,.77)),.64)*(1.1-.23*t)),opt.twist||0)
 }
 function wisp(g,pts,w=.0015,c=strand,axis=[0,0,1],t='hair'){
  sweep(g,pts,w,w*.58,c,t,axis,13,6)
 }

 // The three characters share one hand-shaped rounded head. Cheeks, brows,
 // smile, irises and eyelids are separate curved meshes. No image textures.
 const shape=[
 [0,.003,.045,.038],[.003,.023,.058,.014],[.009,.042,.07,-.019],[.018,.058,.08,-.046],
 [.031,.076,.088,-.064],[.046,.089,.092,-.082],[.063,.096,.093,-.094],
 [.082,.099,.094,-.102],[.1,.101,.095,-.108],[.122,.102,.096,-.11],
 [.144,.1,.091,-.107],[.164,.094,.085,-.1],[.184,.082,.075,-.089],[.202,.062,.057,-.071],
 [.215,.041,.034,-.049],[.222,.023,.016,-.03],[.225,.002,-.005,-.009]
 ].map(([y,x,f,b])=>[y,x*(kid?1.02:dad?1-.066*clip((.088-y)/.051):1-.052*clip((.087-y)/.053)),f,b]);
 const ex=kid?.0395:mom?.039:.038,ey=kid?.0785:mom?.0825:.0834;
 const noseY=kid?.058:.0598,my=kid?.0386:.0381;
 function faceDepth(x,y,rec=profile(shape,y)){
  const [,w,f,b]=rec,g=clip(1-(x/w)**2);
  return (f+b)*.5+(f-b)*.5*sqrt(g)*(1+.218*(1-g))+
   ((kid?.0029:.0043)*gauss(x/.0069,(y-noseY)/.0057)+.0027*gauss((abs(x)-.058)/.021,(y-.056)/.016))*smooth(g*3)
 }
 const rings=Array.from({length:61},(_,j)=>spline(shape,j/60));
 sheet(head,92,60,(u,v,i,j)=>{
  const a=u*tau,R=rings[j],[y,w,f,b]=R,x=w*sin(a);
  return [x,y,cos(a)>0?faceDepth(x,y,R):(f+b)*.5+(f-b)*.5*cos(a)]
 },(u,v,[x,y,z])=>{
  let col=tone(skin,'#ffbf90',.27*smooth((.04-y)/.048));
  if(z<0)return col;
  const tint=gauss((abs(x)-.060)/.023,(y-.054)/.0124);
  col.lerp(C(kid?'#ff8887':mom?'#ff988b':'#ff967e'),(dad?.7:.89)*tint);
  col.lerp(C('#f49c7c'),.48*gauss(x/.0085,(y-noseY+.001)/.0049));
  col.lerp(C('#ec975f'),.11*gauss((abs(x)-ex)/.02,(y-ey-.022)/.008));
  return col
 },'skin',true,true);
 const gaze=joint(head,0,0,0,'bright eyes'),closed=joint(head,0,0,0,'closed eyes'),glasses=joint(head,0,0,0,'spectacles');
 // All features conform to the cheeks from any viewing direction.
 function trace(g,n,m,fn,c,offset=.001,type='detail',flip=false){
  sheet(g,n,m,(u,v)=>{const [x,y,rel=0]=fn(u,v);return [x,y,faceDepth(x,y)+offset+rel]},c,type,false,false,flip)
 }
 function disc(g,x,y,rx,ry,c,depth=.0013,type='detail',curve=0,rot=0){
  trace(g,36,8,(u,v)=>{
   const dx=rx*cos(tau*u)*v,dy=ry*sin(tau*u)*v;
   return [x+dx*cos(rot)-dy*sin(rot),y+dx*sin(rot)+dy*cos(rot),curve*(1-v*v)]
  },c,depth,type,true)
 }
 const eh=kid?.0218:mom?.0205:.0186,ew=kid?.0196:mom?.0188:.0179;
 for(const s of [-1,1]){
  oval(head,s*.099,.07,-.006,.0168,.022,.015,skin,-s*.17,0,0,'skin');
  oval(head,s*.104,.071,.005,.0087,.013,.005,'#ffb097',-s*.22,0,0,'skin');
  oval(head,s*.103,.067,.009,.0056,.0065,.0021,'#ffc5a8',0,0,0,'skin');
  if(mom){
   gem(head,s*.103,.053,.007,.00355,'#ffc260');
   arc(head,[[s*.103,.052,.009],[s*.103,.041,.011],[s*.104,.034,.012]],.00089,gold,5,'metal');
   star(head,s*.104,.031,.013,.0061,'#ffdc83',s*.19);
   gem(head,s*.104,.022,.012,.0032,'#fff5e4')
  }
  const centerX=s*ex,icx=centerX-.0012*s+(mom?.0013:0),icy=ey-.0007;
  const col=dad?'#1c1d32':'#361d24';
  const rim=dad?'#344e71':mom?'#955036':'#924125',iris=dad?'#6eadd2':mom?'#f0a750':'#ffc05c';
  const irisW=ew*.817,irisH=eh*.93;
  disc(gaze,centerX,ey,ew*1.035,eh,'#fff7e8',.00085,'eyes',.00071);
  disc(gaze,icx,icy,irisW,irisH,(u,v,[x,y])=>{
   const q=(y-icy)/irisH;
   const darker=tone(rim,iris,smooth(-q*1.64)*.94);
   return tone(darker,col,clip(smooth((v-.82)*6)+smooth((q+.11)*1.9)))
  },.00171,'eyes',.00098);
  disc(gaze,icx,icy+.0019,irisW*.755,irisH*.75,dad?'#171b32':'#30191c',.00284,'eyes',.00037);
  const shine=ew*.249;
  disc(gaze,icx-.00496,icy+eh*.4,shine,shine*1.012,'#fffef8',.0038,'eyes');
  disc(gaze,icx+.0049,icy-eh*.277,shine*.408,shine*.41,'#fffbee',.00389,'eyes');
  disc(gaze,icx-.0016,icy-eh*.675,shine*.56,shine*.213,dad?'#9cceed':'#ffe4af',.00378,'eyes');
  const lineTint=dad?'#282135':'#542127';
  trace(gaze,28,3,(t,v)=>{
   const a=mix(-.14,pi-.32,t),r=(1.001+.039*v);
   return [centerX+s*cos(a)*ew*r,ey+eh*sin(a)+.0028*(v-.51)*(.24+.76*sin(pi*t)**.46)]
  },lineTint,.00355,'detail',s>0);
  if(!dad){
   for(let k=0;k<2;k++){
    const theta=.54+.35*k;
    trace(gaze,10,2,(t,v)=>{
     return [centerX+s*(cos(theta)*ew+.0067*t-.001*t*k),ey+sin(theta)*eh+(.002+.0031*k)*t+.0029*t*t+.0027*(v-.4)*(1-t)]
    },lineTint,.0037,'detail',s<0)
   }
  }
  trace(closed,22,3,(t,v)=>{
   const r=2*t-1;
   return [centerX+s*ew*r,ey-.0039+.0051*r*r+.00365*(v-.5)*(.37+.63*sin(pi*t))]
  },lineTint,.00185,'detail',s<0);
  trace(head,26,3,(t,v)=>{
   const r=2*t-1,X=ex+r*(dad?.0173:.0157),Y=ey+eh+.0086+.0047*sin(.95*t*pi)-(dad?.00048:.0008)*r;
   const f=(dad?.0058:.0039)*(.08+.92*pow(sin(pi*t**.79),.55));
   return [s*X,Y+(v-.5)*f]
  },dad?'#292134':mom?'#6a3226':'#733128',.00155,'detail',s<0);
  if(!dad)for(let i=0;i<3;i++)disc(head,s*(.055+i*.0044),.0524+i*.0003,.00089,.00218,'#ff9786',.00085,'detail',0,-.29);
  if(dad){
   const bronze='#875533',glass=t=>[s*(ex+.0289*cos(t)),ey-.002+.0265*sin(t),.108-.0095*cos(t)];
   arc(glasses,Array.from({length:29},(_,j)=>glass(j*tau/28)),.00135,bronze,49,'metal',8);
   arc(glasses,[[0,ey+.002,.114],[s*.006,ey+.001,.114],glass(pi)],.00128,bronze,8,'metal');
   arc(glasses,[glass(.09),[s*.088,ey+.002,.076],[s*.103,ey+.003,.028],[s*.105,ey+.007,-.006]],.00134,bronze,12,'metal');
   gem(glasses,s*.067,ey-.002,.095,.002,'#e6c172')
  }
 }
 // A wide little U-shaped smile with a peach lower lip.
 const mouthWidth=kid?.0164:mom?.0149:.0148;
 const up=q=>my+.0049*q*q;
 const low=q=>up(q)-(kid?.012:mom?.0079:.0046)*pow(clip(1-q*q),.75);
 trace(head,34,8,(u,v)=>{let q=u*2-1;return [mouthWidth*q,mix(low(q),up(q),v)]},(u,v)=>tone('#b83f42','#72252a',smooth(v*1.25)),.00129);
 trace(head,28,2,(u,v)=>{let r=u*2-1;return [mouthWidth*r,up(r)+.00161*(v-.55)*(.2+.8*sin(u*pi))]},'#7c3430',.0015);
 if(!dad){
  trace(head,21,3,(u,v)=>{let q=(u*2-1)*.79;return [mouthWidth*q,low(q)+(.00015+.00383*sin(u*pi))*v]},'#fb8982',.00157);
  trace(head,24,3,(u,v)=>{let q=(u*2-1)*.74;return [mouthWidth*q,up(q)-.0003-(kid?.00296:.00218)*v*sin(u*pi)**.68]},'#fff6ec',.00172)
 }
 disc(head,-.0011,noseY+.001,.0017,.00075,'#ffdfc5',.0005);

 // Glossy sculpted hair. Swept forelocks and ribbons follow the head,
 // the long hair below the shoulder is attached to the upper body.
 const crown=(a,t)=>{
  const c=cos(a),cot=max(0,c),bottom=2.584-1.397*pow(cot,1.14)-.112*cos(3*a+.36)*cot;
  const p=.001+bottom*(1-t),r=.113+.0017*cos(a*9+t*1.3);
  return [r*sin(a)*sin(p),.116+.127*cos(p),-.006+.12*cos(a)*sin(p)]
 };
 sheet(head,88,31,(u,t)=>crown(u*tau,t),(u,t)=>tone(hair,strand,.17+.057*cos(13*tau*u+2*t)+.12*t),'hair',true,true);
 function curl(g,path,w,d,opts={}){
  const {sway=.28,hilite=.141,axis=[0,.12,1],base=hair,shade=strand,shift=0}=opts;
  lock(g,path,w,d,base,shade,axis,{n:21,sides:17,twist:sway,luster:hilite,phase:shift,shape:t=>.004+.996*pow(sin(pi*pow(t,.802)),.655)})
 }
 if(dad){
  for(let s of [-1,1]){
   for(let j=0;j<4;j++){
    const q=.33*j;
    curl(head,[[s*.021,.226,.03-.066*q],[s*.084,.205,.053-.116*q],[s*.105,.181,.03-.088*q],[s*.104,.128,.024-.082*q],[s*.094,.081-.025*q,.023-.081*q]],.024,.012,{axis:[s,.16,.21],shift:q*.083,hilite:.103})
   }
  }
  curl(head,[[.018,.169,.083],[-.016,.205,.104],[-.071,.184,.081],[-.086,.136,.069],[-.066,.116,.065]],.026,.016,{sway:.074});
  curl(head,[[.028,.174,.085],[.013,.214,.094],[-.04,.208,.107],[-.057,.163,.105],[-.03,.125,.098]],.026,.018,{sway:.43});
  curl(head,[[.022,.182,.088],[-.011,.193,.108],[-.019,.16,.118],[.002,.132,.104]],.015,.012,{sway:.44,hilite:.072});
  curl(head,[[.02,.183,.078],[.062,.201,.087],[.098,.165,.061],[.09,.104,.052]],.026,.017,{sway:-.47});
  curl(head,[[.018,.17,.09],[.042,.197,.099],[.079,.173,.086],[.082,.13,.061],[.067,.106,.063]],.018,.013,{sway:-.36});
  curl(head,[[.014,.205,.071],[-.016,.235,.073],[-.068,.232,.055],[-.099,.219,.027],[-.117,.226,.006]],.022,.015,{sway:.18,axis:[0,.71,.68],hilite:.11});
  curl(head,[[.017,.207,.068],[.041,.236,.068],[.078,.223,.055],[.109,.206,.036]],.019,.014,{sway:-.42,axis:[0,.45,.91]});
  curl(head,[[.043,.212,.015],[.006,.246,.022],[-.044,.243,.01],[-.079,.238,-.03]],.023,.012,{axis:[0,1,.08]});
  curl(head,[[-.042,.209,-.015],[-.078,.227,-.021],[-.099,.214,-.019],[-.122,.218,-.005]],.015,.011,{axis:[0,.62,.58]});
  wisp(head,[[-.022,.204,.125],[-.044,.194,.124],[-.052,.181,.12]],.00165,gloss);
  wisp(head,[[.061,.197,.105],[.075,.186,.097],[.079,.178,.095]],.00156,gloss)
 }else if(mom){
  // Soft side part, half-up twist, a loose curl at the temple.
  oval(head,.004,.216,-.087,.052,.042,.049,hair,0,0,0,'hair');
  for(let j=0;j<6;j++){
   let q=(j-2.5)*.012;
   curl(head,[[q*.5,.22,-.052],[q-.015,.25,-.077],[q,.247,-.111],[q+.012,.201,-.122]],.015,.011,{axis:[0,1,-.45],shift:.025*j})
  }
  for(let s of [-1,1]){
   for(let j=0;j<4;j++){
    const q=j/3;
    curl(head,[[-.006,.167+.051*q,.093-.068*q],[s*.043,.191+.039*q,.099-.075*q],[s*.089,.177+.025*q,.069-.086*q],[s*.107,.117+.025*q,-.006-.049*q],[s*.085,.035,-.059-.031*q]],.022,.012,{axis:[s*.27,.22,1],shift:q*.05,sway:-.28*s})
   }
   curl(head,[[-.007,.171,.09],[s*.041,.177,.096],[s*.084,.144,.076],[s*.092,.096,.048],[s*.082,.06,.06],[s*.095,.019,.048],[s*.089,-.012,.038]],.009,.0069,{sway:.5*s,hilite:.093});
   for(let j=0;j<3;j++){
    let q=j*.5;
    curl(head,[[s*.06,.172,-.054],[s*.097,.12,-.052],[s*.107,.056,-.051-.033*q],[s*.113,.003,-.055-.046*q],[s*.095,-.043,-.081-.035*q],[s*.085,-.074,-.092-.033*q],[s*.078,-.104,-.105-.028*q]],.021,.016,{axis:[s,.02,.41],sway:-.32*s,shift:.053*j})
   }
  }
  for(let i=-4;i<=4;i++){
   const x=i*.038,y=.154+.048*cos(i*1.86);
   curl(body,[[x*.68,.771,-.07],[x*.94,.635,-.13],[x*.96,.47,-.137],[x*1.13,.328,-.147],[x+.014,.226,-.125],[x-.012,y,-.111]],.042,.037,{axis:[0,.16,-1],sway:.17*i,shift:.015*i})
  }
  for(let j=0;j<3;j++){
   let q=j/2;
   curl(body,[[.089,.652,-.064],[.123+.021*q,.561,.025],[.125+.036*q,.493,.088],[.108+.051*q,.424,.124-.031*q],[.13+.049*q,.359,.122-.036*q],[.116+.036*q,.297-.032*q,.129-.042*q],[.091+.031*q,.294-.038*q,.11-.058*q]],.0187,.016,{axis:[.2,0,1],sway:.63,shift:.05*j})
  }
  curl(body,[[-.1,.714,-.062],[-.143,.596,.026],[-.162,.51,.077],[-.171,.428,.102],[-.143,.371,.099],[-.155,.326,.07]],.021,.017);
  wisp(head,[[-.074,.181,.093],[-.089,.167,.084],[-.097,.146,.071]],.00174,'#d99167')
 }else{
  for(let s of [-1,1]){
   curl(head,[[s*.059,.186,.05],[s*.099,.159,.05],[s*.108,.102,.026],[s*.098,.051,.03],[s*.106,.04,.041]],.014,.011,{sway:.34*s});
   curl(head,[[s*.046,.201,.06],[s*.099,.161,.035],[s*.109,.119,.008],[s*.096,.068,-.009]],.018,.012,{axis:[s,.21,.1]})
  }
  for(let j=-3;j<=3;j++){
   let q=j/3,x=q*.081,z=(autumn?.108:.119)-.036*q*q,y=.122+.012*abs(q)+.009*(.5+.5*cos(q*7.1));
   curl(head,[[x*.4+.009,.211,.041],[x*.84+.011,.188,z-.019],[x+.005,.157,z-.004],[x-.004,y+.008,z-.005],[x-.013,y,z-.013]],.0174,.0108,{sway:-.14,shift:.014*j,hilite:.139})
  }
  if(autumn){
   const cap=joint(head,0,.194,.001);cap.rotation.z=-.064;cap.scale.set(1.055,1,1.064);
   form(cap,cream,[[-.033,.105,.116],[-.006,.12,.126],[.035,.117,.124,-.003,.004],[.065,.093,.109,-.014,.012],[.085,.074,.086,-.021,.022],[.094,.049,.054,-.032,.044],[.098,.015,.018,-.038,.057]],44,'fabric',(a,t)=>1+.012*cos(a*9+t),3);
   oval(cap,.073,.086,-.026,.032,.031,.031,cream);
   form(cap,white,[[-.051,.11,.124],[-.047,.12,.13],[-.038,.123,.132],[-.011,.123,.132],[-.003,.116,.127],[.002,.11,.122]],80,'fabric',(a,t)=>1+.006*cos(a*40),2);
   for(let j=0;j<48;j++){
    const a=tau*j/48;
    arc(cap,[[.119*sin(a),-.043,.13*cos(a)],[.123*sin(a),-.027,.132*cos(a)],[.119*sin(a),-.009,.13*cos(a)]],.0015,'#eadcbc',4)
   }
   star(cap,-.057,-.023,.121,.013,gold,.23,-.42)
  }else{
   for(let s of [-1,1]){
    const bun=joint(head,s*.089,.21,-.038);bun.rotation.z=-s*.48;
    oval(bun,0,.009,0,.05,.05,.05,hair,0,0,0,'hair');
    for(let j=0;j<7;j++){
     const a=tau*j/7;
     const f=t=>[.05*cos(a+t*.86)*sin(t*pi),.006-.055*cos(t*pi),.05*sin(a+t*.86)*sin(t*pi)];
     curl(bun,[f(0),f(.22),f(.48),f(.76),f(1)],.021,.009,{axis:[cos(a+.43),0,sin(a+.43)],shift:.038*cos(a)})
    }
    form(bun,pink,[[-.04,.04],[-.034,.045],[-.026,.045]],24);
    oval(bun,s*.025,-.032,.029,.024,.013,.012,pink,s*.64);
    oval(bun,-s*.014,-.033,.043,.019,.012,.011,'#ffafbc',-s*.57);
    star(bun,.006*s,-.029,.049,.014,gold,-s*.13);
    star(bun,s*.015,-.027,-.049,.014,gold,.37,pi)
   }
   star(head,-.069,.149,.101,.0143,gold,.29,-.58);
   star(head,-.049,.148,.113,.0068,cream,-.4,-.41)
  }
 }
 // The neckline is a moving bridge from the collarbone to the base of the skull.
 const neck=joint(body,0,h-.044,-.006,'neck'),nr=kid?.057:mom?.0355:.043;
 form(neck,(u,v)=>tone(skin,earColor,.083+.118*max(0,sin(u*tau))*.47+.24*smooth((v-.42)*2)),[[0,nr*1.49,nr*1.28],[.13,nr*1.37,nr*1.19],[.41,nr*1.053,nr*.993],[.66,nr*.97,nr*.973],[.822,nr*1.025,nr*1.012],[1,nr*1.13,nr*1.082]],30,'skin',null,3);
 const bodyWidth=kid?.147:mom?.15:.167;
 oval(hip,0,.008,-.01,bodyWidth,.09,kid?.098:.105,pants);
 const rolls=(a,t)=>1+(.014*cos(a*7+t*2.2)+.01*cos(a*12-3*t))*sin(pi*t);
 const collar=(a,t)=>1+.004*sin(a*8+t*2);
 function fabricZ(r,x,y){
  const a=profile(r,y);
  return a[3]+a[2]*pow(clip(1-(x/a[1])**2),.5)
 }
 const shirtKid=[[-.014,.125,.094,0],[.031,.137,.095,0],[.14,.133,.093,0],[.273,.144,.101,.002],[.366,.161,.105,.001],[.423,.156,.089,0],[.449,.121,.081,.001],[.466,.082,.069,.003],[.469,.058,.06,0]];
 if(kid){
  form(body,shirt,shirtKid,32,'fabric',rolls,3);
  form(body,rib,[[.442,.093,.078],[.454,.088,.074],[.47,.068,.067],[.474,.065,.06]],32,'fabric',collar,2);
  const yoke=(x,y)=>fabricZ(shirtKid,x,y);
  if(autumn){
   // A wrapped, knitted scarf with a small constellation embroidered on the end.
   form(body,cream,[[.359,.122,.115],[.383,.162,.128],[.416,.181,.149],[.455,.183,.15],[.482,.148,.125],[.49,.104,.095]],40,'fabric',rolls,3);
   lock(body,[[-.157,.455,.029],[-.12,.445,.112],[0,.403,.145],[.119,.42,.118],[.161,.446,.025]],.038,.028,cream,'#fffdf7',[0,0,1],{n:25,luster:0});
   oval(body,-.041,.438,.124,.141,.044,.046,white,-.291);
   const tail=joint(body,-.089,.418,.133);tail.rotation.z=-.121;
   form(tail,white,[[-.272,.052,.012],[-.261,.052,.018],[-.136,.048,.023],[-.095,.051,.026],[.013,.052,.026]],26,'fabric',rolls,3);
   for(let j=-3;j<=3;j++)arc(tail,[[j*.014,-.266,.003],[j*.014,-.285,.004],[j*.014+.005,-.298+.005*sin(j*4),.006]],.0049,cream,5);
   star(tail,0,-.216,.022,.016,'#dbac69',.18);
   form(body,rib,[[.061,.141,.099],[.085,.14,.098]],32);
   form(body,'#e89955',[[.069,.141,.101],[.081,.141,.1]],32);
   arc(body,[[0,.071,.1],[0,.207,.102],[0,.35,.11]],.0031,rib);
   gem(body,0,.33,.11,.0069,gold);
   for(const s of [-1,1]){
    arc(body,[[s*.069,.181,.09],[s*.111,.148,.056],[s*.137,.126,.028]],.004,rib);
    arc(body,[[s*.067,.188,.092],[s*.107,.155,.063],[s*.132,.129,.032]],.0024,'#f5bc80')
   }
  }else{
   form(body,pants,[[-.059,.143,.099],[.006,.154,.11],[.082,.156,.112],[.131,.147,.106],[.144,.145,.106]],32,'fabric',rolls,3);
   const bib=(u,v,s=1)=>{const x=(u*2-1)*(.144-.037*smooth(v)),y=.128+.164*v;return [x,y,s*(.112*ovalY(x/.163)+.006)]};
   for(let s of [1,-1]){
    sheet(body,28,9,(u,v)=>bib(u,v,s),pants,'fabric',false,false,s<0);
    arc(body,Array.from({length:11},(_,j)=>bib(j/10,.996,s)),.0038,edge,15);
    for(const t of [-1,1]){
     const x=t*.079;
     const strap=[[x,.271,s*.114],[x+.01*t,.365,s*.097],[x+.015*t,.424,s*.079],[x+.012*t,.45,s*.06],[x+.01*t,.47,0]];
     sweep(body,strap,.0198,.006,pants,'fabric',[0,0,s],18,10,()=>1);
     arc(body,strap.map(([x,y,z])=>[x+.014*t,y+.002,z+.003*s]),.00115,'#f8d99e',16);
     if(s===1){
      oval(body,x,.281,.117,.014,.015,.006,gold,0,0,0,'metal');
      gem(body,x,.282,.123,.004,'#784e3b')
     }
    }
   }
   sheet(body,24,5,(u,v)=>{const x=(u-.5)*.125;return [x,.158+.016*(2*u-1)**2+v*.075,.122*ovalY(x/.165)+.004]},edge);
   star(body,-.001,.202,.13,.029,'#ffe2a3',.12);
   arc(body,[[-.059,.237,.121],[0,.238,.126],[.059,.237,.121]],.002,'#dcbb86');
   oval(body,0,.213,-.125,.029,.029,.007,gold);
   oval(body,0,.209,-.131,.053,.005,.005,cream,-.38);
   star(body,.044,.236,-.123,.008,white,.15,pi);
   star(body,-.051,.186,-.121,.011,white,.12,pi);
   for(let j=0;j<9;j++){
    const x=(j-4)*.021;
    arc(body,[[x-.006,.265,.112*ovalY((x-.006)/.164)+.008],[x+.006,.265,.112*ovalY((x+.006)/.164)+.008]],.0013,'#f0d19c',2)
   }
  }
 }else if(mom){
  // Curved, vertically ribbed cardigan over a dark inset. The edges are cut on a
  // V and bound separately so the neckline still reads in profile.
  const chest=[[.18,.11,.076,0],[.303,.124,.083,.006],[.363,.13,.094,.009],[.415,.129,.089,.005],[.461,.124,.077,0],[.486,.124,.061,-.002],[.506,.116,.054,-.003],[.522,.079,.044,-.005],[.541,.039,.037,-.009]];
  form(body,skin,chest,52,'skin',null,4);
  const knit=[[.004,.151,.106,-.002],[.045,.15,.11,0],[.107,.14,.103,.004],[.162,.121,.092,.006],[.212,.122,.092,.007],[.26,.129,.099,.007],[.323,.141,.106,.008],[.359,.149,.109,.01],[.401,.15,.102,.007],[.453,.157,.089,.004],[.486,.171,.08,-.002],[.509,.158,.073,-.003],[.527,.095,.059,-.007],[.543,.049,.041,-.01]];
  form(body,'#211a1e',[[.22,.109,.080,.003],[.33,.121,.095,.01],[.37,.131,.100,.01],[.397,.131,.1,.009]],36,'fabric',null,2);
  const cut=y=>.001+.721*pow(clip((y-.221)/.314),1.97);
  const cardigan=(a,y,extra=0)=>{
   const [,w,d,z]=profile(knit,y),r=extra+.0011*cos(a*13+.8*y)*sin(y*pi/.534)+.00064*sin(83*a);
   return [(w+r)*sin(a),y,z+(d+r)*cos(a)]
  };
  for(let s of [-1,1]){
   sheet(body,159,43,(u,v)=>{
    let y=mix(.004,.543,v),a=s*mix(cut(y),pi,u);
    return cardigan(a,y)
   },(u,v,[x,y,z])=>{
    const [,w,d,z0]=profile(knit,y);
    const a=Math.atan2(x/w,(z-z0)/d);
    return tone(shirt,rib,.29+.37*cos(83*a))
   },'fabric',false,false,s<0);
   sheet(body,9,27,(u,v)=>{
    const y=mix(.218,.543,v),a=s*mix(cut(y)-.067,cut(y)+.127,u);
    return cardigan(a,y,.003+.0018*sin(pi*u))
   },(u,v)=>tone(rib,shirt,.37+.22*cos(u*5*pi)),'fabric',false,false,s<0);
   const edgePts=Array.from({length:26},(_,j)=>{
    let y=.213+j*.0131;return cardigan(s*(cut(y)-.066),y,.0047)
   });
   arc(body,edgePts,.00145,'#dba989',31);
   const chain=[[s*.036,.535,.017],[s*.047,.52,.037],[s*.04,.482,.068],[s*.021,.453,.08],[0,.438,.091]];
   arc(body,chain,.00076,'#efc59b',16,'metal')
  }
  gem(body,0,.435,.091,.0037,gold);
  const belt=[[.135,.135,.104,.005],[.14,.135,.104,.006],[.197,.122,.094,.007],[.207,.12,.095,.006]];
  form(body,'#1b141a',belt,52,'fabric',null,3);
  const buckle=[[.024,.14,.113],[.027,.143,.113],[.027,.2,.107],[.024,.204,.107],[-.024,.204,.107],[-.027,.201,.107],[-.027,.143,.113],[-.024,.14,.113],[.024,.14,.113]];
  arc(body,buckle,.00225,'#e1b174',36,'metal');arc(body,[[-.027,.171,.115],[.01,.171,.115]],.0017,gold,4,'metal');
  for(const y of [.067,.112,.23,.28]){
   const z=fabricZ(knit,.011,y)+.005;
   oval(body,-.002,y,z,.009,.009,.003,'#291b17',0,0,0,'metal');
   gem(body,-.003,y,z+.002,.0017,'#b6977b')
  }
  form(body,pants,[[-.041,.149,.103],[.012,.156,.113],[.051,.15,.104]],38)
 }else{
  // Chalk jacket over a black crewneck, darted fronts, angled welt, short notch lapels.
  const black=[[.031,.133,.096,0],[.1,.138,.099,.003],[.205,.139,.094,.003],[.315,.147,.101,.004],[.414,.174,.108,.006],[.47,.18,.102,.001],[.515,.169,.09,-.004],[.537,.115,.076,-.006],[.55,.072,.059,-.006],[.558,.047,.045,-.007]];
  form(body,'#17161b',black,42,'fabric',rolls,3);
  form(body,'#222027',[[.537,.108,.075,-.005],[.547,.086,.071,-.006],[.557,.061,.055,-.006],[.563,.047,.047,-.006]],40,'fabric',collar,2);
  const coat=[[.015,.167,.121,.003],[.027,.17,.12,.003],[.092,.167,.114,.004],[.181,.162,.111,.003],[.297,.165,.116,.005],[.395,.18,.122,.006],[.462,.195,.116,.005],[.508,.196,.103,-.002],[.535,.175,.093,-.005],[.553,.105,.076,-.006],[.564,.071,.058,-.009]];
  function jacket(q,y,pad=0){
   const [,w,d,z]=profile(coat,y),a=q;
   const drape=.0021*sin(q*9+1.16*y)*sin(pi*y/.565);
   return [(w+pad+drape)*sin(a),y,z+(d+pad+drape)*cos(a)]
  }
  function opening(y){return y<.28?.283+.086*(1-y/.28):.283+.552*((y-.28)/.284)**1.87}
  const coatSide=(s,t,v,pad=0)=>{
   const y=mix(.015,.564,v),a=mix(opening(y),pi,t);
   return jacket(s*a,y,pad)
  };
  for(let s of [-1,1]){
   sheet(body,53,48,(u,v)=>coatSide(s,u,v),shirt,'fabric',false,false,s<0);
   arc(body,Array.from({length:26},(_,j)=>coatSide(s,0,j/25)),.0037,'#e7dbce',42);
   function facing(rows,hue){
    const at=(u,v)=>{
     const [y,start,end,depth]=spline(rows,v),a=mix(start,end,u);
     return jacket(s*a,y,depth+.0037*sin(pi*u))
    };
    sheet(body,14,27,at,hue,'fabric',false,false,s<0);
    arc(body,Array.from({length:23},(_,j)=>at(1,j/22)),.00169,'#e0d4c8',35)
   }
   facing([[.219,.297,.3,.003],[.268,.272,.433,.009],[.362,.32,.64,.011],[.42,.381,.787,.012],[.452,.444,.888,.014],[.465,.487,.715,.014],[.476,.519,.607,.016]],'#f6ece3');
   facing([[.45,.449,.52,.017],[.472,.469,.756,.016],[.477,.475,.827,.014],[.512,.549,.862,.017],[.55,.582,.946,.014],[.569,.613,1.06,.009]],'#ecdfd2');
   arc(body,Array.from({length:12},(_,j)=>jacket(s*(.553+j*.066),.114+.0019*j,.004)),.00435,'#d6cabe',17);
   arc(body,Array.from({length:11},(_,j)=>jacket(s*(.52+j*.073),.123+.0019*j,.005)),.0052,shirt,18);
   if(s===1)arc(body,Array.from({length:9},(_,j)=>jacket(s*(.89+j*.049),.394+.0012*j,.005)),.004,'#e5dacf',16);
   for(let j=0;j<2;j++){
    let [x,y,z]=jacket(s*(.513+j*.008),.171+j*.089,.009);
    oval(body,x,y,z,.0115,.0125,.004,'#2a2221',0,0,s*.32,'metal');
    gem(body,x+s*.001,y,z+.004,.0014,'#9c8570')
   }
  }
  form(body,pants,[[-.039,.157,.101],[.024,.16,.099],[.091,.141,.097]],32);
  form(body,'#1b1a1d',[[.071,.148,.104],[.099,.141,.101]],32);
  box(body,0,.084,.104,.048,.026,.006,'#ac9d87',0,0,0,'metal')
 }
 const footColor=kid?'#eb837f':mom?'#bda596':'#414149',soleColor=kid?cream:'#7b6556';
 const book=joint(body,0,h-.156,.368);
 for(let s of [-1,1]){
  const page=joint(book,s*.071,0,-.018);page.rotation.y=s*.254;
  box(page,0,0,.01,.146,.199,.01,'#245267');
  box(page,0,0,-.003,.14,.19,.019,cream);
  box(page,0,0,-.014,.138,.187,.005,white);
  box(page,0,.068,.016,.114,.007,.0014,'#e6bd70');
  box(page,0,-.069,.016,.114,.007,.0014,'#e6bd70');
  if(s===1){
   oval(page,0,0,.017,.039,.039,.002,'#d9af64');
   oval(page,.014,.009,.019,.033,.033,.002,'#245267');
   star(page,.012,.001,.022,.017,cream,.2)
  }
  for(let j=0;j<8;j++)box(page,0,.067-j*.017,-.018,j%3?.108:.087,.004,.001,'#a7a195');
 }
 box(book,0,0,.004,.017,.202,.019,'#d1a456');
 const limbs=[];
 for(let s of [-1,1]){
  let leg=joint(hip,s*center,0,0),knee=joint(leg,0,-thigh,0),shoe=joint(knee,0,-shin,0);
  const legscale=kid?.967:mom?.962:1;
  const narrow=(list)=>list.map(([y,x,z,w=0])=>[y,x*legscale,z*legscale,w]);
  form(leg,pants,narrow([[-thigh-.049,.033,.033],[-thigh-.024,.061,.06],[-thigh+.008,.066,.069],[-thigh+.047,.067,.069],[-thigh+.104,.068,.072],[-.135,.082,.092],[-.042,.092,.099],[.019,.08,.084],[.058,.055,.053]]),27,'fabric',rolls,3);
  if(kid&&!autumn){
   arc(leg,[[s*.073,-.115,.034],[s*.067,-.148,.045],[s*.061,-.206,.037]],.0026,edge);
   star(leg,-s*.008,-.228,.074,.02,'#ffdd96',-.24)
  }
  form(knee,pants,narrow([[-shin+.054,.053,.055],[-shin+.084,.056,.056],[-shin+.103,.061,.063],[-shin+.153,.06,.066],[ -shin+.217,.064,.072,-.005],[-.089,.061,.064],[-.019,.066,.071],[.011,.065,.065],[.042,.047,.043]]),28,'fabric',rolls,3);
  form(knee,edge,narrow([[-shin+.045,.057,.06],[-shin+.05,.059,.062],[-shin+.077,.059,.061]]),24);
  if(kid)form(knee,autumn?'#de8843':'#6399c8',[[-shin+.049,.058,.061],[-shin+.079,.06,.061]],24);
  form(knee,kid?cream:'#c6b5a5',[[-shin-.024,.041,.049],[-shin+.082,.045,.05]],20);
  const socks=joint(shoe),slippers=joint(shoe);
  if(kid){
   oval(socks,0,-.022,.041,.05,.04,.104,cream);
   oval(socks,0,-.024,.108,.051,.038,.046,'#ffcbbb');
  }
  form(slippers,soleColor,[[-ankle,.053,.101,.044],[-ankle+.005,.061,.116,.047],[-ankle+.017,.062,.118,.047],[-ankle+.019,.06,.111,.047]],26);
  oval(slippers,0,-.038,.047,.061,.042,.114,footColor);
  oval(slippers,0,-.019,.067,.06,.038,.082,footColor);
  oval(slippers,0,.001,.045,.061,.017,.039,autumn?cream:kid?'#ffb54e':soleColor,0,.32);
  if(kid)oval(slippers,0,.017,.063,.017,.017,.02,cream);
  const sy=h-(kid?.039:.042),upper=joint(body,s*sw,sy,0,'upper arm'),lower=joint(body,0,0,0,'forearm'),hand=joint(body,0,0,0,'wrist');
  const cloth=mom?(u,t)=>tone(shirt,rib,.36+.34*cos(u*tau*27)):shirt;
  const pleat=(a,t,y)=>1+(mom?.012*cos(a*27):0)+.026*sin(a*4-t*8)*sin(t*pi)+.014*sin(a*9+t*5)+.012*sin(a*3-t*19);
  form(upper,cloth,[[-L1-.045,.035,.034],[-L1-.015,.055,.056],[-L1,.059,.062],[-L1+.052,.058,.062],[-L1+.087,.06,.06],[-.084,.063,.065],[-.033,.064,.066],[.004,.064,.064],[.029,.058,.056],[.05,.046,.044],[.06,.031,.031],[.063,.01,.012]],mom?72:27,'fabric',pleat,3);
  form(lower,cloth,[[-L2+.012,.039,.044],[-L2+.032,.045,.047],[-L2+.061,.051,.055],[-L2+.082,.051,.054],[-.091,.06,.061],[-.057,.06,.064],[-.024,.064,.066],[.013,.055,.056],[.036,.036,.04],[.044,.009,.01]],mom?72:26,'fabric',pleat,3);
  form(lower,mom?rib:dad?shirt:pink,[[-L2-.003,.036,.034],[-L2+.004,.041,.041],[-L2+.029,.046,.047],[-L2+.046,.043,.046]],48,'fabric',a=>1+(mom?.015:.003)*cos(a*23),2);
  if(dad){
   form(lower,'#e3d8ce',[[-L2+.003,.042,.042],[-L2+.012,.043,.043]],28);
   for(let j=0;j<3;j++)gem(lower,s*(.044+.002*j),-L2+.029+.016*j,-.006,.005,'#413834')
  }
  if(mom)form(lower,gold,[[-L2-.003,.032,.034],[-L2,.033,.034]],28,'metal');
  // Rounded mitten-like hands keep the whole family in the same toy scale.
  const palm=joint(hand);
  const handSize=kid?.961:mom?.94:1;
  palm.scale.setScalar(handSize);
  oval(palm,0,0,.017,.035,.030,.043,skin,0,0,0,'skin');
  oval(palm,0,-.003,.064,.0415,.029,.059,skin,.032,0,0,'skin');
  oval(palm,-s*.034,.006,.05,.0181,.0177,.032,skin,-s*.19,-.18,-s*.26,'skin');
  oval(palm,s*.014,-.007,.091,.023,.019,.03,skin,0,0,0,'skin');
  limbs.push({s,leg,knee,shoe,socks,slippers,upper,lower,hand,start:new V(s*sw,sy,0)})
 }
 for(const [parent,map] of buckets)for(const [k,a] of map){
  const geo=new T.BufferGeometry();
  for(const [name,v] of [['position',a.p],['normal',a.n],['color',a.rgb]])geo.setAttribute(name,new T.Float32BufferAttribute(v,3));
  geo.setIndex(a.i);
  const mesh=new T.Mesh(geo,materials[k]);
  mesh.name=root.name+' · '+k;mesh.castShadow=true;mesh.receiveShadow=true;
  parent.add(mesh)
 }
 buckets.clear();

 const armDir=new V(),pole=new V(),v=new V(),spineInverse=new T.Quaternion();
 // Fold both shins inward. The left ankle crosses above the right ankle.
 // Store local rotations so switching seats preserves the original bone lengths.
 const seatHeight=.101;
 for(const limb of limbs){
  const {s}=limb,top=s>0;
  const kneeY=(top?.232:.13)-seatHeight,kneeX=(top?.648:.677)*thigh;
  const kneeZ=sqrt(thigh*thigh-kneeX*kneeX-kneeY*kneeY);
  const shinY=(top?.23:.084)-seatHeight-kneeY,shinZ=top?.055:-.021;
  const hipQ=new T.Quaternion().setFromUnitVectors(down,new V(s*kneeX,kneeY,kneeZ).normalize());
  const shinQ=new T.Quaternion().setFromUnitVectors(down,new V(-s*sqrt(shin*shin-shinY*shinY-shinZ*shinZ),shinY,shinZ).normalize());
  const toeQ=new T.Quaternion().setFromEuler(new T.Euler(0,-s*1.93,s*1.2,'YXZ'));
  limb.fold=[hipQ,hipQ.clone().invert().multiply(shinQ),shinQ.clone().invert().multiply(toeQ)]
 }
 function pose({time=0,stride,walk=0,sit=0,lie=0,book:read=0,wave=0,reach=0,sleep=0,still=false,close=0,hug=0,meal=false,eat=0,toast=0,floor=0,build=0,cheer=0}={}){
  const rug=clip(floor),joy=clip(cheer)*(1-lie),place=rug*clip(build)*(1-joy);
  sit=max(sit,rug);
  const f=Math.max(0,1-sit-lie),w=walk*f,phase=stride==null?time*(kid?7.87:6.53):stride,p=Math.sin(phase),breath=Math.sin(time*2.51);
  const cozy=kid?0:close*sit*(1-hug),lean=(dad?-1:1)*cozy;
  let extent=0;
  for(const {s,leg,knee,shoe,socks,slippers,fold} of limbs){
   socks.visible=kid&&(lie>.41||rug>.5);slippers.visible=!socks.visible;
   let lift=Math.max(0,-Math.cos(phase)*s),a=(-.308*s*p-.278*lift)*w-.019*f-sit*1.561-lie*.036;
   let b=(.51*lift+.026)*w+.035*f+1.597*sit+.06*lie;
   leg.rotation.set(a,(mom?.053:0)*sit,s*(.021+(mom?.013:kid?.043:.06)*sit+.034*lie));knee.rotation.set(b,0,0);
   shoe.rotation.set(-a-b+w*lift*.31+.283*sit+.27*lie,s*(.1+.14*lie),0);
   if(rug){
    leg.quaternion.slerp(fold[0],rug);
    knee.quaternion.slerp(fold[1],rug);
    shoe.quaternion.slerp(fold[2],rug)
   }
   extent=Math.max(extent,thigh*Math.cos(a)+shin*Math.cos(a+b))
  }
  const y=(extent+ankle)*f+(kid?.098:.096)*sit+.121*lie;
  hip.position.set(.014*p*w,mix(y,seatHeight,rug),-.017*lie);
  hip.rotation.set(-pi/2*lie,.059*p*w,0,'YXZ');
  body.rotation.set(.012+.046*w-.074*sit+.036*read+.005*breath+(kid?.061:dad?.088:.02)*hug,-.135*p*w+(dad?-.074:mom?.15:.088)*hug,-.034*p*w-(dad?.046:.09)*lean,'YXZ');
  head.position.set(lean*(mom?.025:.015)+(dad?.035:mom?-.026:0)*hug,h+(kid?.032:mom?.038:.052)-(mom?.009:.002)*cozy,.025+.054*lie+(mom?.021:kid?.056:0)*lie);
  head.rotation.set(.021+.238*read+(kid?-.16:dad?.218:.144)*hug+.106*lie+.008*breath-(mom?.075:0)*cozy,.061*p*w+.042*Math.sin(time*1.07)*(1-read)+(mom?.286:.04)*lean+(dad?-.27:mom?.217:.144)*hug,.029*p*w+.017*Math.sin(time*.83)-(mom?.077:.069)*lean+(kid?-.023:dad?.093:-.074)*hug);
  if(meal){
   body.rotation.x=.035+.062*eat+.096*toast;
   head.rotation.x=.104+.19*eat-.18*toast;
   head.rotation.y+=(dad?.205:mom?-.152:.114)*(1-eat)
  }
  body.position.y=kid?.0075*place:0;
  if(rug||joy){
   body.rotation.x+=.168*rug+.50*place-(.156+.043*sin(8*time))*joy;
   body.rotation.y+=.094*place;
   body.rotation.z+=.089*place+.037*sin(6*time)*joy;
   head.rotation.x+=.14*rug-.156*place-.291*joy;
   head.rotation.y-=.183*place;
   head.rotation.z-=.045*place+.032*sin(6*time)*joy;
   spineInverse.copy(body.quaternion).invert()
  }
  const end=new V(0,kid?.108:.089,-.017).applyQuaternion(head.quaternion).add(head.position).sub(neck.position);
  neck.scale.y=end.length();neck.quaternion.setFromUnitVectors(new V(0,1,0),end.normalize());
  glasses.visible=dad&&hug>.45;
  // Eyes blink briefly; a static time of zero keeps the eyes fully open.
  const blink=(time+.93)%4.17;
  closed.visible=sleep>.62||(!still&&blink<.112);gaze.visible=!closed.visible;
  book.visible=read>.032;book.scale.setScalar((.86+.14*read)*(1-smooth(hug*3.1)));
  book.position.set(-.025*lean,h-.25-.064*(1-read)+.01*cozy,.334+.021*lie);book.rotation.set(.462-.135*lie,-.09*lean,.067*lean);
  const greeting=Math.max(0,Math.min(1,wave))*(1-lie),swingHand=Math.sin(time*9.5);
  for(const {s,upper,lower,hand,start} of limbs){
   const swing=s*.325*p*w;
   const inner=Math.max(0,s*lean);
   upper.position.x=start.x=s*(sw-.008*inner);
   hand.position.set(s*(sw+.028+.046*lie),h-L1-L2+.026+Math.abs(swing)*.12,.082-.44*swing);
   hand.position.lerp(v.set(s*(mom?.086:.123),.098,.223),sit);
   hand.position.lerp(v.set(s*.27,.002,.087),lie);
   hand.position.lerp(v.set(s*.153+book.position.x,book.position.y-.049,book.position.z-.037),read);
   const drape=dad&&s===-1?cozy:0;
   hand.position.lerp(v.set(-.641,h-.093,-.183),drape);
   // Raise the arm away from the other occupants on the sofa. The free hand
   // stays at the book or on the lap, even during a wave.
   const salute=s===(dad?1:-1)?greeting*(1-hug):0;
   hand.position.lerp(v.set(s*(sw+.128+.043*swingHand),h+L2*.614+.009*Math.cos(19*time),.222),salute);
   if(kid&&s===-1&&reach>0)hand.position.lerp(v.set(-.156,h+.032,.431),reach);
   if(dad)hand.position.lerp(s===-1?v.set(-.342,.308,.399):v.set(-.043,.248,.441),hug);
   if(kid)hand.position.lerp(s===-1?v.set(-.099,.337,.182):v.set(.161,.437,.167),hug);
   if(meal){
    const y0=kid?.227:dad?.255:.27;
    if(s===-1)hand.position.set(-.155+.059*eat,y0+eat*(h-y0+.003),.282-.083*eat);
    else hand.position.set(.154-.044*toast,y0+.202*toast,.253+.149*toast)
   }
   const pump=sin(time*8.7+s*.37),taking=s<0?place:0;
   if(rug){
    // Rest palms above the folded legs. Reach over the lower knee on the right.
    v.set(s*(kid?.236:.302),s<0?.144:.236,kid?.195:.251);
    if(s<0){
     const lift=sin(pi*place);
     v.x=mix(v.x,kid?-.125:-.154,place)-.06*lift;
     v.y=mix(v.y,.051,place)+.09*lift;
     v.z=mix(v.z,kid?.532:mom?.618:.65,place)
    }else v.z+=.061*place;
    v.y-=body.position.y;
    hand.position.lerp(v.applyQuaternion(spineInverse),rug)
   }
   if(joy){
    const raised=kid?.781+.033*pump:.796+.052*pump;
    v.set(s*(sw+.173+.043*pump),start.y+(L1+L2)*raised,kid?.098:.122);
    hand.position.lerp(v,joy)
   }
   armDir.subVectors(hand.position,start);
   let span=armDir.length();armDir.normalize();
   const d=Math.min(span,L1+L2-.0001),base=(L1*L1-L2*L2+d*d)/(2*d);
   pole.set(s*(.275+.225*read-.35*inner),-.625,-1);
   pole.lerp(v.set(-.123,-.31,-.78),drape);
   pole.lerp(v.set(.54*s,-.886,.087),salute);
   if(dad&&s===-1)pole.lerp(v.set(-.82,-.45,-.16),hug);
   if(dad&&s===1)pole.lerp(v.set(.932,-.38,.2),hug);
   if(rug)pole.lerp(v.set(s*(.65+.532*taking),-.29+.57*taking,-.78+.91*taking),rug);
   if(joy)pole.lerp(v.set(s*.89,-.053,.53),joy);
   pole.addScaledVector(armDir,-pole.dot(armDir)).normalize();
   lower.position.copy(start).addScaledVector(armDir,base).addScaledVector(pole,Math.sqrt(Math.max(0,L1*L1-base*base)));
   upper.quaternion.setFromUnitVectors(down,v.subVectors(lower.position,start).normalize());
   lower.quaternion.setFromUnitVectors(down,v.subVectors(hand.position,lower.position).normalize());
   const wrist=(1-read)*(1.32+swing*.78-1.237*sit)-.46*read;
   hand.rotation.set(wrist*(1-salute)*(1-(s===-1?reach:0))-1.416*salute,-s*(.1+.247*read)*(1-salute),-s*.39*swingHand*salute,'ZXY');
   if(meal)hand.rotation.set(0,-s*.43,0,'YXZ');
   else if(hug>.5&&dad)hand.rotation.set(s<0?.22:.016,s<0?1.057:-1.552,s<0?-.35:1.845,'YXZ');
   else if(hug>.5&&kid)hand.rotation.set(s<0?.31:-1.395,-s*.388,.12,'YXZ');
   else if(drape>.5)hand.rotation.set(.566,-1.43,.25);
   else if(read>.5)hand.rotation.set(-.105,-s*1.05,-s*.29,'YXZ');
   else if(sit>.6&&salute<.1)hand.rotation.set(.125,-s*.38,-s*.08,'YXZ')
   if(rug||joy){
    const target=hand.rotation;
    const x=mix(target.x,.093+.216*taking-.053*(place-taking),rug);
    const y=mix(target.y,-s*.724-.57*taking,rug);
    hand.rotation.set(mix(x,-1.364+.083*pump,joy),mix(y,s*.22,joy),mix(target.z,-s*.095+.21*taking,rug)+s*.311*pump*joy,'YXZ')
   }
  }
 }
 pose();
 root.userData.role=role;
 return {root,pose,limbs,height:kid?1.156:mom?1.681:1.82};
}

;(()=>{
'use strict';
const $=id=>document.getElementById(id),body=document.body,nav=$('nav'),canvas=$('stage'),T=THREE;
const boot=window.HomeBoot;
const mobile=window.innerWidth<850||matchMedia('(pointer: coarse)').matches||!!(boot&&boot.lite);
let ready=false;
const perspectives=[
 ['全屋',null,null,0],['俯视',null,null,0],
 ['客厅',[5.648,1.48,2.89],[5.58,1.02,6.51],83],
 ['书桌',[4.49,1.55,7.70],[5.77,1.003,6.89],70],
 ['阳台',[6.745,1.514,6.79],[6.235,1.29,8.72],71],
 ['星空儿童房',[1.169,1.6,7.909],[1.057,.986,4.993],94],
 ['主卧',[8.536,1.4,5.749],[9.818,1.015,8.646],84],
 ['餐厅',[5.211,1.53,2.723],[7.744,1.33,1.417],84],
 ['厨房',[8.12,1.473,2.289],[11.14,1.157,1.596],84],
 ['衣帽间',[3.228,1.48,3.83],[.749,1.31,2.871],94],
 ['公卫',[11.77,1.55,3.44],[13.46,1.092,2.473],97],
 ['主卧内卫',[11.805,1.69,6.308],[12.98,.651,4.858],84],
 ['玄关',[5.635,1.544,2.25],[3.882,1.122,3.121],77],
 ['主卧看内卫',[9.81,1.489,8.29],[9.486,1.101,5.51],85]
];
let current=0,photo=0,gallery=false,night=false,inside=false,unavailable=false,raf=0;
let scene,model,renderer,spot,ambient,keyLight,accentLight,moveCamera,ortho,cam,ground,dayTexture,nightTexture;
const outside=[],points=[],shadows=new Map(),mats=new Set(),photos=Object.entries(GALLERY),pos=new T.Vector3(),target=new T.Vector3();
let pitch,yaw,zoom,fov=74;
const rad=Math.PI/180,lim=(n,a,b)=>Math.max(a,Math.min(b,n));
// Allocate at the screen's physical resolution. Only ease the pixel budget
// on sustained slow frames, and always return to a crisp still frame.
let pixelCap=Infinity,frameStamp=0,totalTime=0,samples=0,sharpenTimer=0;
let viewWidth=0,viewHeight=0,sharpRatio=1,appliedRatio=0;
function sizeSurface(){
 const ratio=Math.min(pixelCap,sharpRatio);
 if(appliedRatio===ratio)return;
 appliedRatio=ratio;
 renderer.setSize(Math.round(viewWidth*ratio),Math.round(viewHeight*ratio),false)
}
function frameBudget(t){
 if(!mobile||!ready)return;
 const dt=t-frameStamp;frameStamp=t;
 if(dt<=0||dt>250){totalTime=0;samples=0}
 else{
  samples++;totalTime+=dt;
  if(samples===8){
   const ms=totalTime/samples;
   if(ms>28&&appliedRatio>1.4)pixelCap=Math.max(1.4,appliedRatio*(ms>42?.7:.85));
   totalTime=0;samples=0;
  }
 }
 if(isFinite(pixelCap)){
  clearTimeout(sharpenTimer);
  sharpenTimer=setTimeout(()=>{
   pixelCap=Infinity;frameStamp=0;samples=totalTime=0;draw()
  },300)
 }
}
const cullBoxes=[];
// A whole mesh can be skipped only if all four floor-plan corners lie
// behind the same uninterrupted floor-to-ceiling wall, from the actual lens.
function hiddenBehindWall(x0,z0,x1,z1){
 const cx=cam.position.x,cz=cam.position.z;
 for(const w of model.userData.walls){
  const horizontal=w[0],cx0=horizontal?cz:cx,cy0=horizontal?cx:cz;
  const a=horizontal?z0:x0,b=horizontal?z1:x1,line=w[1];
  if(!(cx0<line&&a>line||cx0>line&&b<line))continue;
  const h=(horizontal?x0:z0)-cy0,k=(horizontal?x1:z1)-cy0;
  const r=(line-cx0)/(a-cx0),s=(line-cx0)/(b-cx0);
  if(cy0+Math.min(r*h,s*h)>w[2]&&cy0+Math.max(r*k,s*k)<w[3])return true
 }
 return false
}
function visibility(){
 const test=inside&&cam.position.y>0&&cam.position.y<2.78;
 for(const entry of cullBoxes){
  const box=entry.box;
  const layer=entry.object.userData.layer;
  const obscure=onTerrace()?terraceMask.includes(layer):isPrep()&&layer==='frames';
  entry.object.visible=!obscure&&(!test||!hiddenBehindWall(box.min.x,box.min.z,box.max.x,box.max.z))
 }
 if(life.outing)return;
 const show=life.meal||life.bedtime||life.workshop||!test||!hiddenBehindWall(4.82,5.25,6.14,6.46);
 life.actors.dad.root.visible=life.actors.mom.root.visible=show
}
let afterWalk=null,walking=false,route=[],finalTurn=null,walkSpot=0,walkFrame=0,lastTick=0,activeRoom='',hintTimer=0,lastNote='',camHeight=1.48;
const pressed=new Set(), stick={x:0,y:0};
const mapCanvas=$('map'),mapInk=mapCanvas.getContext('2d');
const mapWidth=mapCanvas.width||360,mapHeight=mapCanvas.height||300;
const mapOutline=[[-1.1,1.45],[3.4,1.45],[3.4,2.8],[4.8,2.8],[4.8,0],[11.6,0],[11.6,1.4],[14.35,1.4],[14.35,7.42],[11.6,7.42],[11.6,9.45],[-1.1,9.45]];
const mapScale=Math.min((mapWidth-24)/15.45,(mapHeight-24)/9.45);
const mapDx=mapWidth/2-mapScale*(14.35-1.1)/2,mapDz=(mapHeight-9.45*mapScale)/2;
let lastMap=-Infinity;
let mapOpen=!matchMedia('(max-width: 700px)').matches;
function mapPaint(){
 if(!walking)return;
 const c=mapInk;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,mapWidth,mapHeight);
 c.setTransform(mapScale,0,0,mapScale,mapDx,mapDz);
 c.beginPath();for(let p of mapOutline)c.lineTo(...p);c.closePath();c.fillStyle='#b9b5a7';c.fill();
 c.fillStyle='#92b6c2';c.fillRect(11.6,1.4,2.75,5.6);
 c.strokeStyle='#f6e9d6';c.lineWidth=.099;c.stroke();
 for(let [x1,z1,x2,z2] of Walk.rect.slice(2,Walk.mapEnd)){
  c.fillStyle=x2-x1<.21||z2-z1<.21?'#37322f':'#766d61';
  c.fillRect(x1,z1,x2-x1,z2-z1)
 }
 for(let [x,z,r] of Walk.circles){c.fillStyle='#8b8176';c.beginPath();c.arc(x,z,r,0,Math.PI*2);c.fill()}
 if(route.length){
  c.beginPath();c.moveTo(pos.x,pos.z);for(let p of route)c.lineTo(...p);
  c.strokeStyle='#ffeda5';c.lineWidth=.147;c.lineCap='round';c.lineJoin='round';c.stroke();let a=route[route.length-1];c.beginPath();c.arc(a[0],a[1],.26,0,Math.PI*2);c.fillStyle='#ffeca1';c.fill()
 }
 c.save();c.translate(pos.x,pos.z);c.rotate(-yaw);
 c.beginPath();c.moveTo(0,-.586);c.lineTo(.34,.337);c.lineTo(0,.205);c.lineTo(-.34,.337);c.closePath();c.fillStyle='#be552d';c.fill();c.lineWidth=.086;c.strokeStyle='#fff9e6';c.stroke();c.restore()
}
function mapChange(){
 mapCanvas.hidden=!mapOpen;$('mapToggle').setAttribute('aria-expanded',mapOpen);$('turnMap').style.transform=mapOpen?'rotate(0)':'rotate(180deg)';mapPaint()
}
$('mapToggle').onclick=()=>{mapOpen=!mapOpen;mapChange()};
mapCanvas.addEventListener('click',e=>{
 let r=mapCanvas.getBoundingClientRect();
 goTo(((e.clientX-r.left)*mapWidth/r.width-mapDx)/mapScale,((e.clientY-r.top)*mapHeight/r.height-mapDz)/mapScale)
});
function stopAuto(){
 route=[];finalTurn=null;walkSpot=-1;afterWalk=null;body.classList.remove('hasRoute');life.moving=false;
 $('halt').hidden=true;
}
function setRoom(force=false){
 let name=Walk.zone(pos.x,pos.z);
 const wet=!!Walk.baths[name]&&pos.x>=11.6;
 if(activeRoom!==name||force||life.wet!==wet){
  life.wet=wet;
  activeRoom=name;
  $('location').textContent=(name==='主卫'?'主卧内卫':name)+(Walk.baths[name]?(wet?' · 湿区':' · 干区'):'');
  current=({'星空儿童房':5,'客厅':2,'书桌区':3,'阳台':4,'主卧':6,'餐厅':7,'厨房':8,'公卫':10,'主卫':11,'衣帽间':9,'玄关':12,'过道':2,'走廊':12})[name]||2;
  lights();familyActions();
  Array.from(nav.children).forEach((b,i)=>b.setAttribute('aria-pressed',Walk.zone(Walk.spots[i][1],Walk.spots[i][2])===name))
 }
 if(mapOpen&&(force||!life.moving||performance.now()-lastMap>=60)){lastMap=performance.now();mapPaint()}
}
function note(str){
 clearTimeout(hintTimer);$('tips').textContent=str;
 hintTimer=setTimeout(()=>{if(walking)interfaceState()},2150)
}
function halt(){stopAuto();pressed.clear();stick.x=stick.y=0;$('knob').style.transform='';walkFrame=0;lastTick=0;life.gait=0;draw()}
function leaveWalk(){
 leaveScene();
 halt();clearSpeech();walking=false;activeRoom='';body.classList.remove('walking');clearTimeout(hintTimer);$('walk').setAttribute('aria-pressed','false')
}
function clearPanel(el){
 if(el.replaceChildren)el.replaceChildren();
 else el.textContent='';
}
function beginWalk(atStart=false){
 if(unavailable)return;
 let resume=!atStart&&inside&&!gallery&&Walk.walkable(pos.x,pos.z);
 halt();walking=true;gallery=false;inside=true;body.classList.add('walking');
 cam=moveCamera;fov=89;night=true;
 if(!resume){pos.set(FAMILY_HOME.stand[0],camHeight,FAMILY_HOME.stand[1]);yaw=2.817;pitch=-.16}
 else pos.y=camHeight;
 resetFamily(!resume);
 $('walk').setAttribute('aria-pressed','true');$('live').setAttribute('aria-pressed','false');
 clearPanel(nav);Walk.spots.forEach((q,i)=>{
  let b=document.createElement('button');b.textContent=i===10?'主卧内卫':q[0];b.title=i===10?'从主卧进入内卫':'步行前往'+q[0];b.onclick=()=>goTo(q[1],q[2],i);nav.append(b)
 });
 interfaceState();resize();mapChange();setRoom(true);draw()
}
function goTo(x,z,idx=-1,done=null){
 if(!walking)return;
 const way=findRoute(pos.x,pos.z,x,z);
 if(!way){note('这里有遮挡，请点附近的空地');return}
 stopAuto();rise();clearSpeech();route=way;walkSpot=idx;afterWalk=done;body.classList.add('hasRoute');
 if(idx>=0&&(!life.follow||!roomViews[idx])){
  const q=Walk.spots[idx];finalTurn=[Math.atan2(x-q[3],z-q[4]),[-.129,-.16,-.357,-.13,-.179,-.195,-.263,-.224,-.244,-.184,-.201][idx]]
 }
 $('halt').hidden=false;clearTimeout(hintTimer);
 $('tips').textContent=idx===10?'经主卧进入内卫　·　拖动画面可停下':idx>=0?'正走向'+Walk.spots[idx][0]+'　·　拖动画面可停下':'正走向选定位置　·　拖动画面可停下';
 schedule()
}
function floorTap(x,y){
 if(!walking||gallery)return;
 const r=canvas.getBoundingClientRect();
 const ray=new T.Raycaster();ray.setFromCamera(new T.Vector2(2*(x-r.left)/r.width-1,1-2*(y-r.top)/r.height),moveCamera);
 if(familyHit(ray))return;
 const floor=new T.Vector3();
 if(!ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),floor)||floor.distanceTo(pos)>9.1){note('点击地面行走，或点下方房间名自动前往');return}
 goTo(floor.x,floor.z)
}
function kick(){stopAuto();rise();clearSpeech();interfaceState();schedule()}
// One animation callback updates position, poses and camera before drawing.
function schedule(){if(walking){walkFrame=1;draw()}}
function turnTowards(a,b,max){
 const d=Math.atan2(Math.sin(b-a),Math.cos(b-a));return a+lim(d,-max,max)
}
function step(t){
 walkFrame=0;if(!walking)return;
 const dt=lastTick?lim((t-lastTick)*.001,.001,.075):.016;lastTick=t;
 const held=k=>+pressed.has(k);
 const vx=held('d')-held('a')+stick.x,vz=held('w')+held('arrowup')-held('s')-held('arrowdown')-stick.y;
 const rotation=held('arrowleft')-held('arrowright');
 let moving=false;const ox=pos.x,oz=pos.z;
 if(vx||vz||rotation){
  yaw+=rotation*dt*1.32;
  const s=dt*.86/Math.max(1,Math.hypot(vx,vz));
  const dx=(vx*Math.cos(yaw)-vz*Math.sin(yaw))*s,dz=(-vx*Math.sin(yaw)-vz*Math.cos(yaw))*s;
  const n=Math.ceil(s/.024);
  for(let j=0;j<n;j++){
   if(Walk.walkable(pos.x+dx/n,pos.z))pos.x+=dx/n;
   if(Walk.walkable(pos.x,pos.z+dz/n))pos.z+=dz/n
  }
  moving=true
 }else if(route.length){
  const [x,z]=route[0],dx=x-pos.x,dz=z-pos.z,d=Math.hypot(dx,dz);
  if(d>.00001){
   const a=Math.atan2(-dx,-dz),speed=lim(.77+.38*Math.cos(a-yaw),.39,1);
   yaw=turnTowards(yaw,a,dt*3.44);
   pitch+=(-.165-pitch)*Math.min(1,dt*4.8);
   const portion=Math.min(1,dt*.97*speed/d);pos.x+=dx*portion;pos.z+=dz*portion;
   if(portion>=1)route.shift()
  }else{pos.x=x;pos.z=z;route.shift()}
  moving=true
 }else if(finalTurn){
  yaw=turnTowards(yaw,finalTurn[0],dt*2.31);pitch=turnTowards(pitch,finalTurn[1],dt*1.33);
  if(Math.cos(yaw-finalTurn[0])>.99998&&Math.abs(pitch-finalTurn[1])<.002)finalTurn=null;
  moving=true
 }
 const distance=Math.hypot(pos.x-ox,pos.z-oz);
 life.moving=distance>.0001;
 life.stride+=distance*9.35;
 life.gait=life.moving?lim(distance/(dt*.84),.22,1):0;
 if(life.moving)life.facing=turnTowards(life.facing,Math.atan2(pos.x-ox,pos.z-oz),dt*10);
 else if(moving)life.facing=yaw+Math.PI;
 if(moving) {setRoom();schedule()}
 else{lastTick=0;const done=afterWalk,idx=walkSpot;stopAuto();interfaceState();if(idx>=0)arrived(idx);if(done)done();familyActions();if(mapOpen)mapPaint()}
}
function onMoveKey(e){
 const key=e.key.toLowerCase();
 if(life.observing)return true;
 if(!walking||e.ctrlKey||e.metaKey||e.altKey)return false;
 if(key==='escape'||e.code==='Space'&&e.target===body){halt();interfaceState();mapPaint();return true}
 if(!['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(key))return false;
 if(!pressed.has(key)){pressed.add(key);kick()}
 return true
}
window.addEventListener('keyup',e=>pressed.delete(e.key.toLowerCase()));
window.addEventListener('blur',()=>{if(walking){halt();interfaceState();mapPaint()}});
$('walk').onclick=()=>{if(!walking)beginWalk()};
$('halt').onclick=()=>{halt();interfaceState();mapPaint()};
let touchId=-1,stickBounds;
function steer(e){
 const r=stickBounds,x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
 const travel=Math.max(17,r.width/2-20),distance=Math.hypot(x,y);
 const amount=lim((distance-1.25)/(travel-1.25),0,1)/Math.max(1,distance);
 stick.x=x*amount;stick.y=y*amount;
 $('knob').style.transform='translate3d('+stick.x*travel+'px,'+stick.y*travel+'px,0)';schedule()
}
$('joy').onpointerdown=e=>{
 if(touchId!==-1)return;
 stickBounds=$('joy').getBoundingClientRect();touchId=e.pointerId;
 $('joy').setPointerCapture(touchId);kick();steer(e)
};
$('joy').onpointermove=e=>{if(touchId===e.pointerId)steer(e)};
function releaseStick(e){
 if(e.pointerId!==touchId)return;
 touchId=-1;stick.x=stick.y=0;$('knob').style.transform='';
 schedule()
}
$('joy').onpointerup=$('joy').onpointercancel=$('joy').onlostpointercapture=releaseStick;


;// Interactive family and furnishings. Geometry in the apartment uses world coordinates.
const PI=Math.PI,V3=T.Vector3, life={
 actors:{},parts:{},tracks:{},wave:{},lines:{dad:0,mom:0},follow:true,pose:'sit',facing:PI,moving:false,
 shot:null,book:false,fridge:false,hob:false,panel:false,top:0,bottom:0,timer:0,focus:null,
 outing:'',lidMain:false,lidGuest:false,stride:0,gait:0,stars:false,water:0,observing:false,meal:false,bedtime:false,workshop:false,rainMain:false,rainGuest:false
};
const rest={sit:FAMILY_HOME.sit,hug:FAMILY_HOME.hug,kids:[-.139,.537,5.369,0],bed:[10.51,.61,6.99,-PI/2]};
const cameras={
 sit:[[5.78,1.369,3.856],[5.645,1.157,5.914],56.5],
 hug:[[5.58,1.392,3.974],[5.504,1.152,5.865],51.5],
 entry:[[5.177,1.661,1.922],[5.8,.82,4.52],84],
 balcony:[[3.67,1.489,8.209],[6.24,.952,8.617],71],
 sofa:[[5.635,1.54,2.922],[5.562,.966,5.694],84],
 kids:[[1.814,1.773,6.992],[-.043,.725,5.516],74],
 bed:[[8.452,1.978,5.912],[10.43,.77,7.029],76],
 panel:[[2.574,1.535,3.756],[1.842,1.15,1.993],90],
 carousel:[[3.098,1.467,3.966],[.195,1.236,3.061],83],
 fridge:[[8.803,1.514,1.096],[10.902,1.029,2.105],74],
 hob:[[9.238,1.827,2.159],[11.014,.857,1.328],69],
 outfit:[[3.191,1.25,3.576],[1.447,.68,3.104],80],
 guestbath:[[9.065,1.54,3.993],[11.28,.997,3.38],82],
 ensuite:[[9.064,1.541,5.315],[11.33,.997,4.868],84],
 tub:[[11.805,1.69,6.308],[12.98,.651,4.858],84],
 mainWet:[[11.77,1.535,5.472],[13.35,1.012,5.811],98],
 guestWet:[[11.77,1.55,3.44],[13.46,1.092,2.473],97],
 rainMain:[[12.13,1.478,5.174],[13.648,1.098,6.81],82],
 rainGuest:[[12.26,1.478,3.646],[13.648,1.098,1.991],82],
 starwall:[[1.093,1.075,7.261],[.78,1.841,4.954],76],
 scope:[[4.427,1.486,8.275],[6.107,1.128,8.84],78],
 book:[[5.182,1.43,4.35],[6.79,.859,5.317],76],
 kitchen:[[8.071,1.582,2.246],[10.693,1.025,1.558],85],
 closet:[[3.228,1.48,3.83],[.749,1.213,2.871],96],
 child:[[2.382,1.577,7.821],[.921,.856,5.33],92],
 bedroom:[[8.167,1.678,8.48],[9.53,.925,6.82],92],
 dining:[[5.037,1.627,3.638],[6.828,.95,1.613],86]
};
const pick=(k)=>life.parts[k]||[];
function initFamily(){
 for(const role of ['girl','dad','mom']){
  const a=createResident(T,role);life.actors[role]=a;
  a.root.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=true}});
  scene.add(a.root)
 }
 life.actors.dad.root.position.set(...FAMILY_HOME.dad);
 life.actors.mom.root.position.set(...FAMILY_HOME.mom);
 const c=document.createElement('canvas');c.width=c.height=64;
 const ctx=c.getContext('2d'),g=ctx.createRadialGradient(32,32,1,32,32,32);
 g.addColorStop(0,'rgba(38,18,13,.44)');g.addColorStop(1,'rgba(38,18,13,0)');ctx.fillStyle=g;ctx.fillRect(0,0,64,64);
 life.shadow=new T.Mesh(new T.PlaneGeometry(.704,.564),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}));
 life.shadow.rotation.x=-PI/2;scene.add(life.shadow);
 for(const o of model.children){
  const k=o.userData.layer;
  if(!/^door(Main|Guest)/.test(k)&&!['hobOn','closetPanel','carouselTop','carouselBottom','fridgeDoor','storybook','tableDecor','oldTea','oldBread','oldPan','lidMain','lidGuest','bathWater','bathFlow','rainMain','rainGuest'].includes(k))continue;
  if(!life.parts[k])life.parts[k]=[];
  life.parts[k].push(o);o.castShadow=false;
  if(k==='hobOn'){o.material=o.material.clone();o.material.emissive.set('#ff350d');o.material.emissiveIntensity=1.6}
 }
 life.cold=new T.PointLight(0xd7ecff,0,1.32,1.57);life.cold.position.set(10.934,1.702,2.357);
 life.heat=new T.PointLight(0xff5728,0,.69,1.83);life.heat.position.set(11.12,1.009,1.303);
 scene.add(life.cold,life.heat);
 $('watch').onclick=()=>{life.follow=!life.follow;life.shot=null;familyActions();draw()};
}
function clearSpeech(){clearTimeout(life.timer);$('say').hidden=true}
function say(who,line){
 clearSpeech();let author=document.createElement('strong');author.textContent=who;
 const bubble=$('say');clearPanel(bubble);bubble.append(author,document.createTextNode(line));bubble.hidden=false;
 life.timer=setTimeout(clearSpeech,life.outing==='watch'?9000:4050)
}
function resetFamily(atSofa){
 leaveScene();
 clearSpeech();life.moving=false;life.follow=true;life.facing=yaw+PI;
 life.pose=atSofa?'sit':'';life.shot=atSofa?'sit':null;life.tracks={};life.wave={};life.transition=null;life.reachStart=null;
 if(atSofa)Object.assign(life,{lidMain:false,lidGuest:false,book:false,hob:false,panel:false,fridge:false,top:0,bottom:0,stars:false,water:0,rainMain:false,rainGuest:false});
 familyActions()
}
function releaseCamera(){life.shot=null}
function rise(){
 leaveScene();
 if(life.pose){
  life.transition={pose:life.pose,since:performance.now(),up:true,x:pos.x,z:pos.z,angle:life.facing};
  if(life.pose==='sit'||life.pose==='hug'){yaw=.152;pitch=-.22}
  else if(life.pose==='kids'){yaw=-2.32;pitch=-.19}
  else{yaw=PI;pitch=-.19}
  life.pose='';life.facing=yaw+PI;familyActions()
 }
 releaseCamera()
}
function repose(id){
 const from=life.pose,across=(id==='hug'&&from==='sit')||(id==='sit'&&from==='hug');
 if(id==='hug'){life.book=false;delete life.tracks.book;life.wave={}}
 life.pose=id;life.follow=true;life.shot=id;
 life.transition={pose:id,from,across,since:performance.now(),up:false,x:pos.x,z:pos.z,angle:life.facing};
 familyActions();draw()
}
const roomViews=['entry','sofa',null,'balcony','child','bedroom','dining','kitchen','closet','guestbath','ensuite'];
function arrived(idx){
 life.shot=roomViews[idx];
 if(life.shot&&life.follow){
  const q=Walk.spots[idx];
  yaw=Math.atan2(pos.x-q[3],pos.z-q[4]);pitch=-.168
 }
 life.facing=yaw+PI
}
const icons={
 hug:'M20.8 5.8a5.51 5.51 0 0 0-7.8 0L12 6.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.4a5.5 5.5 0 0 0 0-7.8Z',
 dad:'M20 11a8 8 0 0 1-8 8H9l-5 2 1-5a8.1 8.1 0 1 1 15-5ZM9 11h.1m3 0h.1m3 0h.1',
 book:'M12 6C8 4 6 4 2 5v14c4-1 6-1 10 1 4-2 6-2 10-1V5c-4-1-6-1-10 1v14',
 sit:'M5 11V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2ZM6 19v2m12-2v2',
 stand:'M12 20V4m-6 6 6-6 6 6',bed:'M3 6v14m18 0v-7H3m0 4h18M6 12V9h5v3m2 0V9h5v3',
 top:'M20 9a8 8 0 1 0-1 8M20 4v6h-6',panel:'M4 3h16v18H4zM12 3v18M9 10v4m6-4v4',
 fridge:'M5 3h14v18H5zM5 15h14M8 8v3m0 6v1',
 hob:'M3 13h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM8 9c2-2-2-3 0-5m5 5c2-2-2-3 0-5m5 5c2-2-2-3 0-5'
};
function familyActions(){
 const box=$('actions'),a=[],add=(id,label,symbol=id)=>a.push([id,label,symbol]);
 const zone=Walk.zone(pos.x,pos.z),living=['客厅','过道','书桌区','玄关'].includes(zone);
 $('watch').textContent=life.follow?'第一人称':'跟随女孩';
 if(life.outing){
  outingActions(add)
 }else if(life.workshop){
  const w=life.rocket;
  if(w.stage<4)add('build',workshop.steps[w.stage][2]+' '+(w.stage+1)+'/4','');
  else add('launch',w.done?'再飞一次':'一起倒数','');
  add('paint','换配色','');
  if(w.stage===4)add('again','重拼','top');
  add('photo','合照','');add('finish','起身','stand')
 }else if(life.meal){
  add('eat','夹菜','hob');add('toast','碰杯','hug');add('photo','合照','');add('finish','吃好了','stand')
 }else if(life.bedtime){
  add('read','讲睡前故事','book');add('kiss','道晚安','hug');add('photo','合照','');add('finish','起床走走','stand')
 }else{
 if(life.pose)add('stand',life.pose==='hug'?'下来走走':life.pose==='sit'?'起身走走':'起床');
 if(living){
  add('watch','阳台观星','');
  if(life.pose!=='sit')add('sit',life.pose==='hug'?'回妈妈身边':'坐到妈妈身边');
  if(life.pose!=='hug')add('hug','爸爸抱抱');
  add('dad','和爸爸说话');add('mom','和妈妈说话','dad')
  if(life.pose==='sit'||life.pose==='hug')add('photo','全家合照','')
 }else if(zone==='星空儿童房'){
  add('rocket','一起拼火箭','');
  add('sleep','哄我睡觉','hug');
  if(!life.pose)add('kids','躺到小床上','bed');
  add('stars',life.stars?'关星空灯':'开星空灯','');
 }
 else if(zone==='主卧'&&!life.pose){add('bed','躺到床上');add('bath','进内卫','panel')}
 else if(Walk.baths[zone]){
  const main=zone==='主卫',rain=main?'rainMain':'rainGuest';
  add('brush','刷牙','');
  const lid=main?'lidMain':'lidGuest';
  add('lid',life[lid]?'合上马桶盖':'打开马桶盖','');
  if(life[lid])add('seat','坐下','sit');
  add('cross',pos.x>=11.6?'回干区':'去湿区','panel');
  if(main)add('water',life.water?'浴缸排水':'浴缸放水','');
  add('shower',life[rain]?'关淋浴':'开淋浴','');
  if(main)add('room','回主卧','bed')
 }
 else if(zone==='餐厅'){add('dinner','一起吃饭','hob')}
 else if(zone==='衣帽间'){
  add('panel',life.panel?'关衣柜':'开衣柜');add('top','旋转上层');add('bottom','旋转下层','top');add('outfit',life.autumn?'换星星背带裤':'换秋日亲子装','')
 }else if(zone==='厨房'){
  if(life.fridge){add('ice','冰淇淋','');add('cake','草莓蛋糕','')}
  add('fridge',life.fridge?'关冰箱':'开冰箱');
  add('fry','爸爸炒菜','');add('soup','煲汤','');add('salad','妈妈拌沙拉','');
  add('chop','切菜','');add('sink','开水龙头','');add('hob',life.hob?'关闭灶台':'打开灶台')
 }else if(zone==='阳台'){add('watch','全家观星','');add('tea','坐下喝茶','');add('scope','看望远镜','');add('sky','找星座','')}
 if((living||life.book)&&life.pose!=='hug')add('book',life.book?'放回绘本':'拿绘本');
 if(life.book)add('read','一起读绘本','book');
 }
 clearPanel(box);
 for(const [id,label,key] of a){
  let b=document.createElement('button');b.dataset.action=id;
  if(life.workshop&&life.rocket.action&&['launch','build','again'].includes(id))b.disabled=true;
  if(icons[key])b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[key]+'"/></svg>';
  b.append(document.createTextNode(label));b.onclick=()=>doAction(id);box.append(b)
 }
}
function tween(k,next,duration){
 const prev=trackValue(k,performance.now());life[k]=next;
 life.tracks[k]={prev,target:+next,since:performance.now(),duration};draw()
}
function trackValue(k,now){
 const t=life.tracks[k];if(!t)return +life[k];
 const a=lim((now-t.since)/t.duration,0,1);
 if(a>=1)delete life.tracks[k];
 return t.prev+(t.target-t.prev)*a*a*(3-2*a)
}
function talk(role){
 const dad=role==='dad',n=life.lines[role]++%3;
 const line=life.pose==='hug'?(dad?['抱紧啦。准备好飞去月亮了吗？','你看，我们的小星星比窗外的还亮。','三、二、一，小小航天员，出发！']:['爸爸一抱你，你就笑成了小月牙。','等会儿也来抱抱妈妈。','来，咱们三个拍张全家福。']):dad?['这页画的是月球车。一起看看它的轮子？','等天再黑一点，我们去阳台看月亮吧。','今晚想听火箭的故事，还是小兔子的故事？']:
 [life.autumn?'这条围巾和妈妈的衣服都是秋天的颜色。':'今天的两个小丸子，是两颗小行星呀。','妈妈旁边给你留了个位置，来靠一靠吧。','睡前再读一页，好不好？'];
 life.wave[role]=performance.now();
 say(dad?'爸爸':'妈妈',!dad&&n===1&&life.pose==='sit'?'靠在妈妈旁边，我们一起听爸爸讲。':line[n]);
 if(life.follow)life.shot=life.pose==='hug'?'hug':life.pose==='sit'?'sit':activeRoom==='过道'?'entry':'sofa';
 draw()
}
function approach(x,z,act){
 if(Math.hypot(x-pos.x,z-pos.z)<.06){act();familyActions();draw()}else goTo(x,z,-1,act)
}
function doAction(id){
 if(!walking||life.observing)return;
 halt();interfaceState();clearSpeech();
 if(life.outing==='watch')stopNarration();
 if(id==='photo'){
  if(life.pose==='sit'||life.pose==='hug'){life.follow=true;life.shot=life.pose;familyActions()}
  life.snapshot=true;draw();return
 }
 if(outingModules[id])return visitOuting(id);
 if(life.outing&&id!=='finish'&&id!=='sky')return outingAction(id);
 if(id==='lid')return toggleLid();
 if(id==='dinner'||id==='sleep'||id==='rocket')return startScene(id);
 if(life.workshop&&id!=='finish')return rocketAction(id);
 if(id==='eat'||id==='toast')return toastOrBite(id);
 if(id==='kiss'){life.sleepStart=performance.now()-3100;say('妈妈','晚安，我的小星星。爸爸妈妈都在这里。');draw();return}
 if(id==='finish'){
  const back=life.outing?outingReturn():life.meal?'dining':'child';
  leaveScene();life.shot=back;
  interfaceState();draw();return
 }
 if(id==='read'){
  life.observing=true;openStory(done=>{
   life.observing=false;if(done&&life.bedtime)say('妈妈','小星星回家了，我们也该睡啦。');draw()
  });return
 }
 if(id==='dad'||id==='mom')return talk(id);
 if(id==='sky'){
  life.observing=true;
  openTelescope(count=>{
   life.observing=false;life.shot=life.outing?null:'scope';life.follow=true;
   if(life.outing==='watch'){life.speaker='dad';life.starStart=performance.now()}
   say('爸爸',count?'找到 '+count+' 组星星啦，回家把它们画进绘本吧。':'等你想看星星了，爸爸再陪你来。');draw()
  });return
 }
 if(id==='stars'){
  life.stars=!life.stars;
  if(life.stars){night=true;life.follow=true;life.shot='starwall';say('妈妈','看，月亮旁边亮起了小星星。')}
  else life.shot=life.pose==='kids'?'kids':'child';
  lights();interfaceState();familyActions();draw();return
 }
 if(id==='cross'||id==='shower'||id==='water'){
  const bath=Walk.baths[activeRoom],main=activeRoom==='主卫';
  if(!bath)return;
  const dry=id==='cross'&&pos.x>=11.6,point=dry?bath.dry:id==='water'?[12.95,5.56]:bath.wet;
  const rain=main?'rainMain':'rainGuest';
  approach(...point,()=>{
   life.follow=true;
   life.shot=dry?(main?'ensuite':'guestbath'):id==='water'?'tub':id==='shower'?rain:main?'mainWet':'guestWet';
   life.facing=id==='water'?PI:main&&id==='shower'?0:id==='shower'?PI:PI/2;
   yaw=life.facing-PI;pitch=-.18;
   if(id==='water')tween('water',life.water?0:1,life.water?2100:3600);
   if(id==='shower'){life[rain]=!life[rain];life.rainStart=performance.now()}
   familyActions();draw()
  });return
 }
 if(id==='bath'||id==='room'){const i=id==='bath'?10:5;goTo(Walk.spots[i][1],Walk.spots[i][2],i);return}
 if(id==='stand'){const prev=life.pose;rise();if(prev==='sit'||prev==='hug')life.shot='sofa';draw();return}
 if(id==='hug'||id==='sit'||id==='kids'||id==='bed'){
  const [x,z]={sit:FAMILY_HOME.stand,hug:FAMILY_HOME.stand,kids:[.81,5.96],bed:[9.092,6.785]}[id];
  if(life.pose!==id)approach(x,z,()=>{repose(id);if(id==='hug')say('爸爸','来，抱抱我的小星星。')});
  return
 }
 if(id==='book'){
  if(life.pose==='hug')repose('sit');
  const take=()=>{tween('book',!life.book,480);life.follow=true;
   if(!life.pose&&life.book){life.shot='book';life.facing=-2.25}
   if(life.book)say('女儿','找到了！是那本画着月亮的书。');
   familyActions();draw()};
  if(life.pose==='sit'||life.book&&['客厅','过道','书桌区'].includes(activeRoom))take();
  else approach(6.925,5.29,take);
  return
 }
 const props={fridge:[9.72,2.09,1.33,'fridge'],hob:[10.19,1.35,1.61,'hob'],panel:[1.74,2.93,PI,'panel'],
 top:[1.407,3.183,-1.562,'carousel'],bottom:[1.407,3.183,-1.562,'carousel'],outfit:[1.407,3.183,1.298,'outfit'],scope:[5.694,8.611,1.37,'scope']};
 if(!props[id])return;
 const [x,z,a,shot]=props[id];
 approach(x,z,()=>{
  life.facing=a;yaw=a-PI;pitch=-.22;life.shot=shot;life.follow=true;
  life.reachStart=performance.now();
  if(id==='top'||id==='bottom')tween(id,life[id]+(id==='top'?1:-1)*PI/2,1550);
  else if(id==='outfit'){
   if(!life.spare){
    life.spare=createResident(T,'autumn');
    life.spare.root.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=true}})
   }
   scene.remove(life.actors.girl.root);[life.actors.girl,life.spare]=[life.spare,life.actors.girl];scene.add(life.actors.girl.root);
   life.autumn=!life.autumn;
   say('女儿',life.autumn?'妈妈，我们穿的是一样的秋天！':'星星背带裤，准备去看月亮！')
  }
  else if(id==='scope')say('女儿','爸爸，今晚我们看月亮吧！');
  else{if(id==='fridge'&&!life.treats)startTreats();tween(id,!life[id],id==='hob'?240:810);if(id==='hob'&&life.hob)say('妈妈','我们一起煮一小锅玉米汤吧。')}
  familyActions();draw()
 })
}
function familyHit(ray){
 if(life.outing){
  return outingHit(ray)
 }else if(life.workshop){
  const w=life.rocket;
  if(w.action)return true;
  const people=ray.intersectObjects(Object.values(life.actors).map(a=>a.root),true);
  doAction(people.length?'photo':w.stage<4?'build':'launch');return true
 }
 if(life.meal||life.bedtime){
  const hits=ray.intersectObjects(Object.values(life.actors).map(a=>a.root),true);
  doAction(life.meal?(hits.length?'toast':'eat'):(hits.length?'kiss':'read'));return true
 }
 const zone=activeRoom;
 if(['客厅','过道','书桌区','玄关','餐厅'].includes(zone)){
  if(!life.book&&ray.intersectObjects(pick('storybook'),false).length){doAction('book');return true}
  const hits=ray.intersectObjects([life.actors.dad.root,life.actors.mom.root],true);
  if(hits.length){
   let o=hits[0].object;while(o&&!o.userData.role)o=o.parent;
   if(o){doAction(o.userData.role);return true}
  }
 }
 const boxes={
 '餐厅':[['dinner',5.31,.52,1.16,6.81,1.26,2]],
 '客厅':[['book',5.215,.431,4.716,5.52,.603,5.05],['sit',4.637,.25,5.585,6.66,1.03,6.445],['book',7.203,.3,4.071,7.565,2.462,7.581]],
 '星空儿童房':[['kids',-.749,.15,4.49,.413,.959,6.502],['rocket',.855,.02,5.814,2.53,.223,7.234]],
 '主卧':[['bed',9.29,.25,6.087,11.49,1.032,7.888]],
 '主卫':[['brush',9.025,.5,4.285,9.934,1.97,4.75],['lid',10.065,.02,4.30,10.53,.921,4.955],['water',12.056,.04,4.29,14.144,.89,5.325],['shower',13.032,.1,6.48,14.21,2.31,7.38]],
 '公卫':[['brush',9.025,.5,2.985,9.934,1.97,3.45],['lid',10.065,.02,3,10.53,.921,3.655],['shower',13.032,.1,1.44,14.21,2.31,2.34]],
 '厨房':[['sink',8.197,.83,.139,9.07,1.32,.656],['chop',9.598,.86,.215,10.39,1.176,.675],['hob',10.865,.7,.896,11.459,1.194,1.747],['fridge',10.739,.24,1.927,11.513,1.973,2.756]],
 '衣帽间':[['panel',1.143,.14,1.595,3.27,2.229,2.222],['top',-.99,1.26,2.447,.534,2.507,3.939],['bottom',-.99,.04,2.447,.534,1.26,3.939]],
  '阳台':[['tea',1.293,.072,8.33,3.338,1.055,9.055],['watch',5.787,.161,8.31,6.84,1.97,9.211]]
 };
 if(zone==='厨房'&&life.fridge)boxes['厨房'].unshift(['ice',10.96,1.395,2.39,11.162,1.635,2.633],['cake',10.96,1.39,2.1,11.17,1.6,2.334]);
 if(zone==='厨房'&&ray.intersectObjects(pick('fridgeDoor'),false).length){doAction('fridge');return true}
 for(let [id,x,y,z,u,v,w] of boxes[zone]||(['过道','书桌区','玄关'].includes(zone)?boxes['客厅']:[])){
  if(ray.ray.intersectsBox(new T.Box3(new V3(x,y,z),new V3(u,v,w)))){
   doAction(id==='sit'&&life.pose==='sit'?'stand':id);return true
  }
 }
 return false
}
function rotateLayer(name,x,z,a){
 const c=Math.cos(a),s=Math.sin(a);
 for(const o of pick(name)){
  o.rotation.y=a;o.position.set(x-x*c-z*s,0,z+x*s-z*c)
 }
}
function updateObjects(t){
 updateFixtures(t);
 // Open before reaching a sill, then close the partition behind the visitor.
 for(const wing of ['Main','Guest']){
  const side=wing==='Main'?1:-1;
  const distance=Math.max(Math.abs(pos.x-11.6),Math.abs(pos.z-(4.2+side*.65))-.35);
  const a=walking?lim((distance-.22)/.41,0,1):inside?0:1;
  for(let i=1;i<=3;i++){
   for(const o of pick('door'+wing+i))o.position.z=side*i*.284*a*a*(3-2*a)
  }
 }
 for(const key of ['rainMain','rainGuest']){
  for(const o of pick(key)){
   o.visible=life[key];
   if(o.visible)o.position.y=.01*Math.sin(.043*t)
  }
 }
 if((life.rainMain||life.rainGuest)&&t-life.rainStart<2600)draw();
 for(const o of pick('tableDecor'))o.visible=!life.meal;
 const water=trackValue('water',t),level=.184+.24*water,s=.92+.08*water;
 for(const o of pick('bathWater')){
  o.visible=water>.005;
  o.scale.set(s,level/.424,s);o.position.set(13.1*(1-s),0,4.852*(1-s))
 }
 for(const o of pick('bathFlow')){
  o.visible=!!(life.water&&life.tracks.water);
  const radius=1+.045*Math.sin(t*.027);
  o.scale.set(radius,(.752-level)/.568,radius);
  o.position.set(12.79*(1-radius),.752*(1-o.scale.y),4.709*(1-radius))
 }
 const door=trackValue('fridge',t),heat=trackValue('hob',t),panel=trackValue('panel',t);
 rotateLayer('fridgeDoor',10.806,2.72,door*1.61);
 rotateLayer('carouselTop',-.232,3.197,trackValue('top',t));
 rotateLayer('carouselBottom',-.232,3.197,trackValue('bottom',t));
 for(const o of pick('closetPanel'))o.position.x=1.06*panel;
 for(const o of pick('hobOn'))o.visible=heat>.08;
 for(const o of pick('storybook'))o.visible=!life.book;
 life.cold.intensity=door*.45;life.heat.intensity=heat*.397
}
function poseFamily(t){
 if(walking&&life.outing)return outingModules[life.outing].pose(t);
 if(walking&&life.workshop)return poseWorkshop(t);
 if(walking&&life.meal)return poseDinner(t);
 if(walking&&life.bedtime)return poseBedtime(t);
 const {dad,mom,girl}=life.actors;
 const tr=walking&&life.transition,pose=walking?life.pose:'sit',id=tr?tr.pose:pose;
 const r=rest[id],isSeated=id==='sit'||id==='hug';
 let p=id?1:0;
 if(tr){
  const u=lim((t-tr.since)/(tr.across?1170:tr.up?360:640),0,1);
  p=u*u*(3-2*u);if(tr.up)p=1-p;
  if(u===1)life.transition=null
 }
 const across=tr&&tr.across;
 const hug=across?(id==='hug'?p:1-p):id==='hug'?p:0;
 const reading=walking?trackValue('book',t):0;
 for(const role of ['dad','mom']){
  const dadRole=role==='dad',person=dadRole?dad:mom;
  const start=life.wave[role];
  let elapsed=(t-(start==null?-5000:start))*.001;
  const amp=walking?lim(Math.min(elapsed*4,(2.21-elapsed)*2.9),0,1):0;
  if(elapsed>=2.21)delete life.wave[role];
  const gesture=amp*(1-hug);
  person.pose({sit:1,close:1-gesture*.87,book:dadRole?(1-.64*gesture)*lim(1-3.1*hug,0,1):0,hug,wave:gesture,still:!amp,time:t*.001+(dadRole?.42:.93)});
  const base=FAMILY_HOME[role][3];
  let target=isSeated?(dadRole?-.38:-.33):lim(Math.atan2(person.root.position.x-pos.x,5.965-pos.z),-.73,.73);
  person.root.position.x=FAMILY_HOME[role][0]+FAMILY_HOME.slide[role]*hug;
  person.root.rotation.y=base*(1-gesture)+(PI+target)*gesture
 }
 const base=girl.root;let a=life.facing;
 base.position.set(pos.x,.011,pos.z);
 if(r){
  if(across){
   const from=rest[tr.from];
   base.position.set(...from);a=from[3];
   base.position.lerp(new V3(...r),p);
   base.position.z-=.279*Math.sin(p*PI);
   base.position.y+=.071*Math.sin(p*PI);
  }else{
   base.position.lerp(new V3(...r),p);
   base.position.y+=Math.sin(p*PI)*(isSeated?.173:.34);
   if(id==='hug')base.position.z-=.157*Math.sin(p*PI)
  }
  a+=Math.atan2(Math.sin(r[3]-a),Math.cos(r[3]-a))*p
 }
 base.rotation.y=a;
 const rt=life.reachStart===null?1:lim((t-life.reachStart)/860,0,1),reach=Math.sin(rt*PI);
 if(rt===1)life.reachStart=null;
 girl.pose({time:t*.001,stride:life.stride,reach,still:!life.moving,sleep:!isSeated&&night&&!reading?p:0,walk:walking&&life.moving?life.gait:0,sit:across?1-.19*Math.sin(p*PI):isSeated?p:0,lie:!isSeated?p:0,book:reading,hug});
 base.visible=!walking||life.follow&&!['lidMain','lidGuest','tub','ensuite','guestbath','mainWet','guestWet','rainMain','rainGuest'].includes(life.shot);
 life.shadow.visible=!!(walking&&base.visible&&life.follow&&!across&&p<.14);life.shadow.position.set(pos.x,.033,pos.z);
}
const lensBlocks=Walk.rect.filter((r,i)=>i<=21||[26,30,31,33,38,40,42,44,45,49,50,52,53].includes(i)||Walk.bathLens.includes(i));
lensBlocks.push([10.103,2.555,10.78,2.745]);
let lastLens=0,armLength=0;
function cameraDistance(dx,dz,len){
 // Intersect the camera ray with expanded walls and furniture continuously,
 // avoiding the 5.6 cm steps of the previous sample-based camera.
 const x=pos.x,z=pos.z,ix=1/(dx||1e-10),iz=1/(dz||1e-10);
 let cut=Math.min(len,(dx<0?-.953-x:Walk.bounds[2]-.068-x)*ix,(dz<0?.141-z:9.349-z)*iz);
 for(let i=0,n=lensBlocks.length-(life.fridge?0:1);i<n;i++){
  const a=lensBlocks[i];
  const xa=(a[0]-.065-x)*ix,xb=(a[2]+.065-x)*ix;
  const za=(a[1]-.065-z)*iz,zb=(a[3]+.065-z)*iz;
  const enter=Math.max(Math.min(xa,xb),Math.min(za,zb));
  if(enter>=0&&enter<cut&&enter<=Math.min(Math.max(xa,xb),Math.max(za,zb)))cut=enter
 }
 const now=performance.now(),dt=(now-lastLens)*.001;
 const goal=cut<len?Math.max(.035,cut-.04):len;
 if(lastLens&&dt<.2&&goal>armLength+.003){
  armLength+=(goal-armLength)*(1-Math.exp(-dt*14));draw()
 }else armLength=goal;
 lastLens=now;return armLength
}
function familyCamera(){
 if(life.outing)return outingModules[life.outing].camera();
 if(life.shot==='lidMain'||life.shot==='lidGuest')return lidCamera();
 if(life.workshop)return workshopCamera();
 if(life.meal)return dinnerCamera();
 if(life.bedtime)return bedtimeCamera();
 const body=life.actors.girl.root.position,shot=cameras[life.shot];
 if(!life.follow){
  cam.position.y=1.086;
  if(life.pose){
   if(life.pose==='sit'){cam.position.set(FAMILY_HOME.sit[0],1.059,5.635);cam.rotation.set(pitch,yaw-PI,0,'YXZ')}
   else if(life.pose==='hug'){cam.position.set(5.416,1.122,5.528);cam.lookAt(5.227,1.31,5.836)}
   else cam.position.copy(body).add(new V3(0,.321,0))
  }
  return
 }
 const aspect=cam.aspect;
 const narrowShot=life.shot==='sit'||life.shot==='hug';
 const fit=width=>2*Math.atan(Math.tan(width*rad/2)/Math.max(narrowShot?.616:.84,Math.min(2.12,aspect)))/rad;
 if(shot){
  lastLens=0;
  const [eye,at,angle]=shot;
  const offset=narrowShot?lim((.975-aspect)*.31,0,.19):0;
  cam.position.set(...eye);cam.lookAt(at[0],at[1]-offset,at[2]);
  cam.fov=lim(fit(angle)*(fov/89),23,104);return
 }
 const sx=Math.sin(yaw),sz=Math.cos(yaw);
 let x=body.x,z=body.z,lift=(life.pose==='sit'||life.pose==='hug')?.255:life.pose?.121:0;
 const back=life.pose?1.98:cameraDistance(sx,sz,1.83);
 const near=lim(1-back/1.62,0,1);
 let y=lim(1.274+lift+near*.99-Math.sin(pitch)*1.57,.51,2.43);
 if(life.pose){
  const pt=life.pose==='sit'?[5.683,1.005,5.804]:life.pose==='hug'?[5.396,1.126,5.727]:life.pose==='kids'?[-.139,.688,5.46]:[10.45,.81,6.99];
  const minX=life.pose==='kids'?-.89:life.pose==='bed'?7.81:3.97;
  const maxX=life.pose==='kids'?3.22:life.pose==='bed'?11.34:7.11;
  const minZ=life.pose==='kids'?4.54:life.pose==='bed'?5.723:3.21;
  const maxZ=life.pose==='kids'?7.79:life.pose==='bed'?8.87:7.78;
  cam.position.set(lim(pt[0]+sx*2.07,minX,maxX),Math.max(1.365,y),lim(pt[2]+sz*2.07,minZ,maxZ));cam.lookAt(...pt)
 }else{
  const aim=.44-.33*near;
  cam.position.set(x+sx*back,y,z+sz*back);
  cam.lookAt(x-sx*aim,lim(.889+pitch*.81,.38,1.7),z-sz*aim);
 }
 cam.fov=lim(Math.max(52,fit(94+near*12))*(fov/89),30,108)
}
function familyFrame(){
 const t=performance.now();
 updateObjects(t);poseFamily(t);
 if(walking)familyCamera();
 if(onTerrace())renderStarMap(t);
 if(Object.keys(life.tracks).length||walking&&(life.transition||life.reachStart!==null||Object.keys(life.wave).length))draw()
}



;// Local origin is at the top of the runner. All the porcelain and food share one draw call.
function createFeast(T){
 const meal=new T.Group(),pi=Math.PI,tau=pi*2,cos=Math.cos,sin=Math.sin;
 const p=[],n=[],c=[],ix=[],paint=new Map(),mat=new T.Matrix4(),normal=new T.Matrix3();
 const v=new T.Vector3(),rot=new T.Quaternion(),e=new T.Euler(),offset=new T.Vector3(),scale=new T.Vector3();
 const porcelain='#fff6df',ink='#265e81',rim='#63adba',cream='#f4cb83';
 const oval=new T.SphereGeometry(1,10,7),small=new T.SphereGeometry(1,6,4),cube=new T.BoxGeometry();
 meal.name='一家人的晚餐';
 function tint(col){
  if(!paint.has(col))paint.set(col,new T.Color(col));return paint.get(col)
 }
 function part(geo,col,x,y,z,w,h,d,angle=0,tilt=0){
  const k=p.length/3,rgb=tint(col),pos=geo.attributes.position,nor=geo.attributes.normal;
  mat.compose(offset.set(x,y,z),rot.setFromEuler(e.set(0,angle,tilt,'YXZ')),scale.set(w,h,d));
  normal.getNormalMatrix(mat);
  for(let j=0;j<pos.count;j++){
   v.fromBufferAttribute(pos,j).applyMatrix4(mat);p.push(v.x,v.y,v.z);
   v.fromBufferAttribute(nor,j).applyNormalMatrix(normal);n.push(v.x,v.y,v.z);
   c.push(rgb.r,rgb.g,rgb.b)
  }
  for(let j of geo.index.array)ix.push(k+j)
 }
 // Each lathed strip has its own glazed band, from the underside inwards over the lip.
 function dish(x,z,w,d,y,h,deep,edge=ink){
  const rows=deep?[[.44,0],[.44,.1],[.7,.29],[.94,.72],[.98,.84],[1,1],[.94,1],[.84,.69],[.71,.47],[.04,.47]]:
   [[.51,0],[.55,.15],[.86,.51],[1,.85],[.99,1],[.9,.91],[.88,.78],[.7,.45],[.01,.44]];
  const palette=deep?[ink,porcelain,porcelain,edge,porcelain,rim,porcelain,porcelain,porcelain]:
   [ink,porcelain,porcelain,edge,porcelain,edge,porcelain,porcelain];
  const count=w>.16?32:22;
  for(let j=1;j<rows.length;j++){
   const a=rows[j-1],b=rows[j],rgb=tint(palette[j-1]),k=p.length/3;
   for(let i=0;i<count;i++){
    const t=tau*i/count,u=cos(t),l=sin(t);
    v.set((b[1]-a[1])*h*u/w,a[0]-b[0],(b[1]-a[1])*h*l/d).normalize();
    for(const row of [a,b]){
     p.push(x+w*u*row[0],y+h*row[1],z+d*l*row[0]);
     n.push(v.x,v.y,v.z);c.push(rgb.r,rgb.g,rgb.b)
    }
    const l0=k+2*i,l1=k+2*((i+1)%count);
    ix.push(l0,l0+1,l1,l1,l0+1,l1+1)
   }
  }
 }
 function rice(x,z){
  dish(x,z,.086,.086,-.0035,.017,false);
  dish(x,z,.062,.062,.004,.062,true);
  part(oval,'#fff9e2',x,.064,z,.06,.026,.06);
  for(let j=0;j<27;j++){
   const a=j*2.4,q=Math.sqrt(j/29);
   part(small,j%3?'#fffbed':'#f7eaca',x+.054*q*cos(a),.064+.026*Math.sqrt(1-.81*q*q),z+.054*q*sin(a),.006,.0024,.0031,2*a)
  }
  for(let j=0;j<4;j++)part(small,'#466f45',x+.005*cos(j*1.6),.092,z+.005*sin(j*1.6),.004,.001,.002,j)
 }
 rice(-.342,-.265);rice(.342,-.265);rice(.342,.265);
 // Steamed sea bass on a long platter with ginger, chives, soy sauce and red pepper.
 const fx=-.127;
 dish(fx,0,.229,.113,0,.031,false);
 part(oval,'#9a4721',fx,.014,0,.188,.006,.09);
 part(oval,'#f0d5aa',fx-.01,.042,0,.146,.039,.051);
 part(oval,'#939e91',fx-.01,.047,-.012,.143,.033,.046);
 part(oval,'#afb4a4',fx-.128,.046,0,.051,.035,.044);
 for(let s of [-1,1]){
  part(oval,'#889587',fx+.15,.04,.018*s,.046,.011,.018,-s*.52);
  part(small,'#a38461',fx-.076,.045,.051*s,.035,.006,.013,-s*.5)
 }
 part(oval,'#ffe4a8',fx-.139,.078,.012,.012,.005,.012);
 part(small,'#2b2427',fx-.14,.082,.012,.007,.004,.007);
 for(let j=0;j<5;j++){
  const x=fx-.066+j*.034,y=.08-.013*((j-2)/2)**2;
  part(oval,'#fff1cd',x,y-.002,.008,.009,.005,.039,-.31);
  part(cube,'#f59c49',x+.006,y+.004,0,.039,.003,.004,.32);
  part(cube,j%2?'#e34327':'#5ca03a',x,y+.009,.005,.052,.003,.006,-.27);
  part(cube,'#abd150',x,y+.012,-.016,.041,.003,.004,.16)
 }
 for(let j=0;j<13;j++)part(small,j%3?'#60a83a':'#d8432a',fx+cos(j*2.4)*.125,.021,(j%2?1:-1)*(.063+.007*sin(j*3)),.008,.003,.005,j);
 // Golden broth with corn rounds and carrots.
 const sx=.218;
 dish(sx,0,.122,.122,0,.102,true,'#b75536');
 part(oval,'#efae50',sx,.076,0,.108,.004,.108);
 for(const [a,b] of [[-.044,-.026],[.04,.025]]){
  part(oval,'#e09b25',sx+a,.084,b,.037,.021,.037);
  part(oval,'#fff3ae',sx+a,.099,b,.022,.009,.022);
  for(let j=0;j<10;j++){
   const t=tau*j/10;
   part(small,j%3?'#ffda3b':'#ffbd27',sx+a+.028*cos(t),.1,b+.028*sin(t),.011,.011,.01,-t)
  }
 }
 for(let j=0;j<12;j++){
  const t=j*.52;
  part(j%3?small:cube,j%3?'#66a536':'#ff6b17',sx+.079*cos(t),.081,.079*sin(t),j%3?.009:.026,.007,j%3?.006:.021,t)
 }
 // Pleats follow the crest of each crescent dumpling.
 const dx=-.52;
 dish(dx,0,.128,.118,0,.029,false);
 for(let j=0;j<6;j++){
  const a=j*tau/6,x=dx+.077*cos(a),z=.07*sin(a);
  part(oval,'#f8dea7',x,.035,z,.026,.021,.036,-a);
  for(let k=-2;k<=2;k++){
   const dr=.008-.003*k*k,dl=.011*k;
   part(small,'#fff1cd',x+cos(a)*dr-sin(a)*dl,.052-.002*k*k,z+sin(a)*dr+cos(a)*dl,.008,.012,.009,-a-.24*k)
  }
 }
 dish(dx,0,.035,.035,.013,.023,true);
 part(oval,'#622717',dx,.031,0,.032,.003,.032);
 for(let j=0;j<3;j++)part(small,'#e85b29',dx+.015*cos(j*2),.035,.015*sin(j*2),.006,.001,.004,j);
 // Broccoli crowns and halved cherry tomatoes.
 const bx=.514;
 dish(bx,0,.132,.12,0,.035,false);
 for(let j=0;j<8;j++){
  const a=j*tau/7,x=bx+(j===7?0:.076*cos(a)),z=j===7?0:.066*sin(a),y=j===7?.072:.039;
  part(oval,'#b5d75d',x-.021*cos(a),y,z-.021*sin(a),.029,.009,.011,-a,.35);
  for(let k=0;k<5;k++){
   const t=k*2.4;
   part(small,['#479641','#6cae39','#3a8334'][k%3],x+.018*cos(t),y+.015+.008*sin(3*t),z+.017*sin(t),.02,.018,.021)
  }
  if(j%2===1){
   const u=x-.042*cos(a+.68),l=z-.042*sin(a+.68);
   part(oval,'#ef3922',u,y+.035,l,.018,.017,.018);
   part(small,'#ffb48b',u-.004,y+.05,l+.006,.005,.002,.003)
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));
 g.setAttribute('normal',new T.Float32BufferAttribute(n,3));
 g.setAttribute('color',new T.Float32BufferAttribute(c,3));
 g.setIndex(ix);g.computeBoundingSphere();
 const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.64}));
 m.receiveShadow=true;meal.add(m);return meal
}

;// Only allocate the tableware on the first visit to dinner. The props are
// attached to the current wrists, even after a change into the autumn outfit.
const seats={dad:[5.718,.485,.946,.08],mom:[6.402,.485,.946,-.22],girl:[6.402,.596,2.173,-2.74]};
function prepareMeal(){
 const table=createFeast(T);
 table.position.set(6.06,.784,1.58);scene.add(table);
 const extra=new T.Mesh(new T.CylinderGeometry(.19,.193,.11,32),new T.MeshLambertMaterial({color:'#de8768'}));
 extra.position.set(.342,-.244,.592);table.add(extra);
 const place={};
 const modelPart=(group,shape,col,x,y,z)=>{
  const m=new T.Mesh(shape,new T.MeshLambertMaterial({color:col}));m.position.set(x,y,z);group.add(m);return m
 };
 for(const role of Object.keys(seats)){
  const cup=new T.Group(),sticks=new T.Group(),kid=role==='girl';
  const hue=kid?'#f49e8d':role==='dad'?'#52879b':'#f4ca91';
  modelPart(cup,new T.CylinderGeometry(.042,.033,.097,20),hue,0,0,0);
  modelPart(cup,new T.CylinderGeometry(.039,.039,.003,20),'#ffb443',0,.049,0);
  modelPart(cup,new T.TorusGeometry(.041,.0026,6,20),'#fff3df',0,.049,0).rotation.x=PI/2;
  cup.position.set(-.034,.004,.09);
  for(const side of [-1,1]){
   const rod=modelPart(sticks,new T.CylinderGeometry(.0024,.0043,.203,8),'#683b24',side*.009,.004,0);
   rod.rotation.z=side*.054
  }
  const bite=modelPart(sticks,new T.SphereGeometry(.021,10,7),kid?'#ffc64f':'#ffecc7',0,.105,0);
  bite.scale.set(1,.8,.75);
  sticks.position.set(.011,.01,.059);
  place[role]={cup,sticks,bite}
 }
 return {table,place}
}
function startScene(id){
 life.meal=id==='dinner';life.bedtime=id==='sleep';life.workshop=id==='rocket';
 life.savedView=[life.follow,fov];life.follow=true;fov=89;life.pose='';life.shot=null;
 life.book=false;delete life.tracks.book;life.wave={};life.transition=null;life.reachStart=null;
 body.classList.add('gathering');
 body.classList.toggle('building',life.workshop);
 if(outingModules[id])startOuting(id);
 else if(life.workshop){
  if(!life.rocket)life.rocket=makeRocket();
  const w=life.rocket;w.group.visible=true;
  Object.assign(w,{stage:w.stage||0,action:null,angle:0,eye:1.34});
  say('女儿',w.stage===4?'星星号准备好了，一起倒数吧！':'爸爸妈妈，我们在地毯上拼一枚火箭吧！')
 }else if(life.meal){
  if(!life.supper)life.supper=prepareMeal();
  life.supper.table.visible=true;
  for(const [role,{cup,sticks}] of Object.entries(life.supper.place)){
   for(const {s,hand} of life.actors[role].limbs)hand.add(s<0?sticks:cup)
  }
  life.servings=0;life.diningAngle=-.557;life.diningHeight=1.61;
  toastOrBite('eat');
  say('妈妈','开饭啦！尝尝今天的元宝饺子。')
 }else{
  life.sleepStart=performance.now();life.stars=true;night=true;
  if(!life.quilt){life.quilt=makeQuilt();scene.add(life.quilt)}
  life.quilt.visible=true;
  say('爸爸','从前，有一颗小星星在找回家的路……')
 }
 lights();interfaceState();familyActions();draw()
}
function leaveScene(){
 if(!life.meal&&!life.bedtime&&!life.workshop&&!life.outing)return;
 if(life.outing)endOuting();
 if(life.meal){
  life.supper.table.visible=false;
  for(const {cup,sticks} of Object.values(life.supper.place)){cup.removeFromParent();sticks.removeFromParent()}
 }
 if(life.quilt)life.quilt.visible=false;
 if(life.rocket){life.rocket.group.visible=false;life.rocket.action=null}
 life.workshop=life.meal=life.bedtime=false;life.serving=null;
 for(const role of ['dad','mom'])life.actors[role].root.position.set(...FAMILY_HOME[role]);
 body.classList.remove('gathering');
 body.classList.remove('building');
 [life.follow,fov]=life.savedView;
 life.shot=null;clearSpeech();lights();familyActions();draw()
}
function toastOrBite(id){
 life.serving={id,since:performance.now()};
 if(id==='toast')say('女儿','干杯！明天也要一起吃饭哦。');
 else{
  const lines=[['爸爸','第一口，尝尝鲜。'],['女儿','饺子像小月亮，我还想再吃一个！'],['妈妈','尝一口玉米汤，甜甜的。'],['爸爸','小航天员，再来一朵西兰花？']];
  say(...lines[life.servings++%lines.length])
 }
 draw()
}
function poseDinner(t){
 life.shadow.visible=false;
 const action=life.serving,ms=action?t-action.since:0,cheers=action&&action.id==='toast';
 let i=0;
 for(const [role,seat] of Object.entries(seats)){
  const {root,pose}=life.actors[role],{sticks,bite}=life.supper.place[role];
  root.visible=true;root.position.set(...seat);root.rotation.y=seat[3];
  const u=lim((ms-(cheers?0:i*225))/(cheers?2270:1810),0,1);
  const a=Math.min(1,Math.sin(u*PI)*1.08),rise=a*a*(3-2*a);
  const eat=cheers?0:rise,toast=cheers?rise:0;
  pose({sit:1,meal:true,time:ms*.001+i*.43,eat,toast,still:!action||ms>2200});
  const toward=1.88*eat;
  sticks.quaternion.setFromUnitVectors(new V3(0,1,0),new V3(.73,-.53+.55*eat,.38-toward*.62).normalize());
  bite.visible=eat>.014&&u<.406;
  i++
 }
 if(action&&ms<2400)draw();else life.serving=null
}
function dinnerCamera(){
 const a=life.diningAngle;
 cam.position.set(6.048+Math.sin(a)*1.91,life.diningHeight,1.596+Math.cos(a)*1.91);
 cam.lookAt(6.048,cam.aspect<.75?.976:1.052,1.596);
 cam.fov=lim(2*Math.atan(Math.tan(30*rad)/lim(cam.aspect,.568,1.81))/rad*(fov/89),24,109)
}

;function makeQuilt(){
 const rows=34,cols=42,material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
 const vertices=[],colors=[],index=[];
 const sky=new T.Color('#5176ae'),trim=new T.Color('#bad8ff'),star=new T.Color('#ffe7a1');
 for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
  const u=j/cols*2-1,v=i/rows;
  const x=.29*u,y=.175*Math.pow(Math.max(0,1-u*u),.68)+.008*Math.cos(15*u+3*v);
  const z=.936*v+.022*Math.sin(3*u);
  const fold=.021*Math.exp(-Math.pow((v-.054)*32,2));
  vertices.push(x,y+fold+.013*Math.cos(v*13+u*3),z);
  const dx=Math.abs((u+2.15+.18*Math.floor(i/7))%.49-.245),dy=Math.abs((i+1)%7-3);
  const c=i<=3||i===5?trim:dx*16+dy<1.45?star:sky;colors.push(c.r,c.g,c.b);
  const n=vertices.length/3-1;
  if(i&&j)index.push(n-cols-2,n-1,n,n-cols-2,n,n-cols-1)
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(index);geo.computeVertexNormals();
 return new T.Mesh(geo,material)
}
// A quiet six-second tableau. The guard rail ends at z=5.36, leaving two
// places on the open edge of the mattress. Local +Z points out into the room.
function poseBedtime(t){
 const {girl,mom,dad}=life.actors;
 const time=lim((t-life.sleepStart)*.001,0,6);
 const sway=Math.sin(time*Math.PI/3),nod=Math.sin(time*Math.PI/2)**2;
 const sleepy=lim((time-.55)/1.35,0,1);
 const ease=sleepy*sleepy*(3-2*sleepy);
 life.quilt.position.set(-.209,.559+.009*sway,5.475-.313*ease);
 life.quilt.scale.z=.67+.33*ease;
 girl.root.visible=mom.root.visible=dad.root.visible=true;
 life.shadow.visible=false;
 girl.root.position.set(-.163,.544,5.385);
 girl.root.rotation.y=0;
 girl.pose({lie:1,still:true,sleep:sleepy,time});
 const childHead=girl.root.getObjectByName('head');
 childHead.rotation.y=.26-.13*sleepy;
 mom.root.position.set(.206,.522,5.625);
 mom.root.rotation.y=1.775;
 mom.pose({sit:1,time:time+.52,still:time>=6});
 const motherHead=mom.root.getObjectByName('head');
 motherHead.rotation.set(.38+.052*nod,.77+.058*sway,-.12,'YXZ');
 dad.root.position.set(.191,.571,6.174);
 dad.root.rotation.y=1.694;
 dad.pose({sit:1,book:1,still:time>=6,time});
 const fatherHead=dad.root.getObjectByName('head');
 fatherHead.rotation.set(.324+.038*nod,.137+.073*sway,.032,'YXZ');
 if(time<6)draw()
}
function bedtimeCamera(){
 cam.position.set(1.967,1.845,5.157);
 cam.lookAt(.135,.805,5.629);
 cam.fov=lim(2*Math.atan(Math.max(.498,.52/Math.max(.325,cam.aspect)))/rad*(fov/89),24,114)
}

;function openTelescope(onExit){
 if(document.getElementById('skyLens'))return;
 const oldFocus=document.activeElement,root=document.createElement('div');
 root.id='skyLens';
 root.setAttribute('role','dialog');
 root.setAttribute('aria-modal','true');
 root.setAttribute('aria-label','阳台望远镜');
 root.innerHTML=`<style>
#skyLens{position:fixed;z-index:1000;inset:0;display:flex;flex-direction:column;isolation:isolate;background:#071022;color:#fff6e1;text-align:center;overflow:hidden;touch-action:manipulation;padding:14px;padding:max(14px,env(safe-area-inset-top)) max(14px,env(safe-area-inset-right)) max(16px,env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left))}
#skyLens canvas{position:absolute;inset:0;width:100%;height:100%;cursor:default;pointer-events:none}
#skyLens .skyBg{z-index:-1}
#skyLens .skyTop{display:flex;align-items:center;justify-content:space-between;width:100%;max-width:1040px;margin:0 auto;color:#cce3fa;font-size:13px;letter-spacing:.05em}
#skyLens .skyBack{color:inherit;font-size:14px;min-height:40px;border:1px solid #d3efff35;background:#0b16386b;padding:8px 15px}
#skyLens h2{font:600 clamp(23px,3vw,32px)/1.4 "Songti SC",SimSun,serif;letter-spacing:.17em;margin:10px 0 4px;text-shadow:0 2px 10px #08152a}
#skyLens .skySub{color:#d1dff1;font-size:13px;letter-spacing:.06em}
#skyLens .skyBoard{position:relative;flex:1;min-height:0;width:100%;max-width:1120px;margin:auto;touch-action:none}
#skyLens .starKey{position:absolute;width:44px;height:44px;min-height:0;padding:0;transform:translate(-50%,-50%);background:transparent;color:#badfff;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#skyLens .starKey:after{content:"";position:absolute;inset:6px;border-radius:50%;border:1px solid currentColor;opacity:.47}
#skyLens .starKey:hover:after,#skyLens .starKey:focus-visible:after{opacity:1}
#skyLens .starKey.lit:after{color:#ffd692;animation:skyGlow .48s ease-out forwards}
#skyLens .starKey.lit{color:#ffdb97}
#skyLens .starKey:focus-visible,#skyLens .skyBack:focus-visible,#skyLens .skyNext:focus-visible{outline:2px solid #ffd58a}
@keyframes skyGlow{from{transform:scale(.7);opacity:1}to{transform:scale(1.75);opacity:0}}
#skyLens .skyDock{display:flex;flex-direction:column;align-items:center;width:100%;padding-bottom:4px}
#skyLens .skyNote{font-size:15px;line-height:1.6;min-height:3.5em;max-width:520px;display:flex;align-items:center;justify-content:center;letter-spacing:.025em;text-shadow:0 1px 6px #000b}
#skyLens .skySteps{display:flex;min-height:46px;align-items:center;justify-content:center}
#skyLens .skySteps i{width:8px;height:8px;border-radius:100%;margin:0 5px;background:#a2ccff52}
#skyLens .skySteps i.lit{background:#ffd98b;box-shadow:0 0 9px #ffca68}
#skyLens .skyNext{background:#ffe2ad;color:#282735;padding:11px 26px;min-height:44px;font-size:15px}
@media(max-height:540px){
 #skyLens{padding-top:6px;padding-bottom:max(5px,env(safe-area-inset-bottom))}
 #skyLens h2{margin:-37px 0 0;font-size:21px;pointer-events:none}
 #skyLens .skyDock{flex-direction:row;justify-content:center;padding-bottom:0}
 #skyLens .skyNote{font-size:13px;min-height:0;max-width:59%;margin-right:12px}
 #skyLens .skyNext{font-size:13px;padding:8px 15px;min-height:38px}
 #skyLens .skySteps i{margin:0 3px}
 #skyLens .skySub{font-size:12px}
}
@media(max-width:515px) and (max-height:540px){#skyLens h2{margin:0}}
@media(prefers-reduced-motion:reduce){#skyLens .starKey.lit:after{animation:none;opacity:0}}
</style>
<canvas class="skyBg" aria-hidden="true"></canvas>
<div class="skyTop"><button type="button" class="skyBack">‹　返回阳台</button><span class="skyCount"></span></div>
<h2></h2><div class="skySub"></div>
<div class="skyBoard"><canvas aria-hidden="true"></canvas></div>
<div class="skyDock"><div class="skyNote" aria-live="polite"></div><div class="skySteps"></div>
<button type="button" class="skyNext" hidden></button></div>`;
 document.body.appendChild(root);
 const $=s=>root.querySelector(s),board=$('.skyBoard'),note=$('.skyNote'),next=$('.skyNext'),back=$('.skyBack'),steps=$('.skySteps');
 const maps=[
  ['北斗七星','摇光 开阳 玉衡 天权 天玑 天璇 天枢',[[0,31],[16,10],[32,21],[49,41],[56,85],[84,86],[100,29]],'01234563','爸爸说，先找找那把挂在天上的大勺子。','爸爸说，从天璇向天枢连线，再延长约五倍，就能找到北极星。'],
  ['仙后座','王良一 王良四 策 阁道三 阁道二',[[0,24],[26,83],[49,38],[72,87],[100,11]],'01234','妈妈说，找一找藏在星空里的字母 W。','妈妈说，这五颗星好像一顶小皇冠。'],
  ['猎户座','参宿四 参宿五 参宿三 参宿二 参宿一 参宿六 参宿七',[[12,0],[84,11],[66,43],[50,48],[34,53],[21,95],[79,100]],'432104562','爸爸说，腰带上的三颗星排成了一条斜线。','女儿说，今晚的星星，我都想讲给小熊听。']
 ];
 let page=0,found=0,lit=[],keys=[],points=[],stars=[],closed=false,resizeId=0;
 const TAU=Math.PI*2,ball=(c,x,y,r,t)=>{c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=t;c.fill()};
 function paint(canvas){
  const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(2,window.devicePixelRatio||1,Math.sqrt(2600000/Math.max(1,w*h)));
  canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);
  const c=canvas.getContext('2d');c.scale(d,d);return c
 }
 function halo(c,x,y,r,t){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,t);g.addColorStop(1,'rgba(12,24,61,0)');ball(c,x,y,r,g)
 }
 function sky(){
  const c=paint($('.skyBg')),w=root.clientWidth,h=root.clientHeight;
  let seed=71038;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const g=c.createLinearGradient(0,0,0,h);
  g.addColorStop(0,'#060c1c');g.addColorStop(.66,'#102142');g.addColorStop(1,'#201e3c');c.fillStyle=g;c.fillRect(0,0,w,h);
  c.globalCompositeOperation='lighter';
  for(let i=0;i<42;i++){
   let t=rand();
   halo(c,t*w,h*(.8-.66*t+.22*(rand()-.5)),Math.min(w,h)*(.11+rand()*.26),i%3?'rgba(33,92,137,.075)':'rgba(101,67,140,.12)')
  }
  for(let i=0;i<Math.min(4300,w*h/230);i++){
   const x=rand()*w,y=i%2?rand()*h:(.8-.66*x/w+(rand()+rand()-1)*.27)*h;
   const s=rand()**5;c.globalAlpha=.12+.6*rand();
   ball(c,x,y,.33+s*.97,i%7?'#adcdef':'#ffe1b2');
   if(s>.88)halo(c,x,y,5,'#509cd5')
  }
  c.globalAlpha=1;c.globalCompositeOperation='source-over';
  const r=Math.min(47,w*.084,h*.075),x=w*.135,y=h<540?h*.3:Math.max(102,h*.17);
  halo(c,x,y,r*2.65,'#8eaad786');c.save();c.translate(x,y);
  ball(c,0,0,r,'#dde1e3');c.clip();
  for(let i=0;i<1450;i++){
   const u=(rand()*2-1)*r,v=(rand()*2-1)*r,d=(i<32?.28:.047)*r*rand();
   ball(c,u,v,d,i<32?'#42536f29':'#45537330');
   ball(c,u+d*.18,v-d*.24,d*.87,'#fffff522')
  }
  const shade=c.createRadialGradient(r*.57,-r*.36,r*.15,r*.57,-r*.36,1.7*r);
  shade.addColorStop(0,'#fff8d6a1');shade.addColorStop(.5,'#646e860c');shade.addColorStop(.72,'#1c2c48ce');shade.addColorStop(1,'#0b142ddd');
  ball(c,0,0,r,shade);c.restore()
 }
 function render(){
  const cv=board.querySelector('canvas'),c=paint(cv),w=board.clientWidth,h=board.clientHeight,chart=maps[page];
  const width=Math.max(1,Math.min(w-46,(h-50)*(page===2?1.32:2.14),680));
  const height=Math.max(1,Math.min(h-50,width*(page===2?1.04:.64)));
  points=chart[2].map(([u,v],i)=>{
   const x=w*.5+(u/100-.5)*width,y=h*.5+(v/100-.5)*height;
   keys[i].style.left=x+'px';keys[i].style.top=y+'px';return [x,y]
  });
  const line=chart[3];
  for(let i=1;i<line.length;i++){
   const a=+line[i-1],b=+line[i],seen=lit[a]&&lit[b];
   c.beginPath();c.moveTo(...points[a]);c.lineTo(...points[b]);
   c.strokeStyle=seen?'#ffda95':'#a9d9ff70';c.lineWidth=seen?1.65:1;c.setLineDash(seen?[]:[3,6]);c.stroke()
  }
  points.forEach(([x,y],i)=>{
   const on=lit[i],warm=page===2&&i===0;
   halo(c,x,y,on?35:24,on?'#ffad4cb6':warm?'#f68855a0':'#72c5ffbc');
   c.save();c.translate(x,y);c.beginPath();c.fillStyle=on?'#ffdb96':warm?'#ffb08b':'#c1e6ff';
   const r=on?17:12;
   for(let j=0;j<8;j++){
    let a=j*Math.PI/4,R=j%2?2.9:r;c.lineTo(Math.sin(a)*R,Math.cos(a)*R)
   }
   c.fill();ball(c,0,0,on?4.7:3.5,'#fffef4');c.restore()
  })
 }
 function pick(i){
  const wasLit=lit[i];lit[i]=true;
  const count=lit.filter(Boolean).length,complete=count===keys.length;
  keys[i].setAttribute('aria-pressed','true');keys[i].classList.add('lit');
  steps.children[count-1].classList.add('lit');
  if(complete){
   found=page+1;steps.hidden=true;next.hidden=false;
   $('.skyCount').textContent='已找到　'+found+' / '+maps.length;
   $('.skySub').textContent='已连成'+maps[page][0]+'　✦';
   note.textContent=maps[page][5]
  }else{
   $('.skySub').textContent='点击圈中的亮星　'+count+' / '+keys.length;
   note.textContent='点亮了「'+stars[i]+'」　还差 '+(keys.length-count)+' 颗'
  }
  if(!wasLit)render()
 }
 function load(){
  const chart=maps[page];stars=chart[1].split(' ');lit=[];steps.textContent='';
  keys.forEach(b=>b.remove());
  keys=stars.map((s,i)=>{
   const b=document.createElement('button');b.className='starKey';b.type='button';
   b.setAttribute('aria-label','点亮'+s);b.setAttribute('aria-pressed','false');
   b.onclick=()=>pick(i);board.appendChild(b);steps.appendChild(document.createElement('i'));return b
  });
  $('.skyCount').textContent='已找到　'+found+' / '+maps.length;
  $('h2').textContent=chart[0];
  $('.skySub').textContent='点击圈中的亮星　0 / '+stars.length;
  note.textContent=chart[4];steps.hidden=false;next.hidden=true;
  next.textContent=page===maps.length-1?'回到阳台':'找下一组星　›';render()
 }
 function handle(e){
  if(e.key==='Escape'){e.preventDefault();exit();return}
  if(e.key==='Tab'){
   const last=next.hidden?keys[keys.length-1]:next;
   if(e.shiftKey&&document.activeElement===back){e.preventDefault();last.focus()}
   if(!e.shiftKey&&document.activeElement===last){e.preventDefault();back.focus()}
  }
  e.stopPropagation()
 }
 function resize(){
  cancelAnimationFrame(resizeId);resizeId=requestAnimationFrame(()=>{sky();render()})
 }
 function exit(){
  if(closed)return;closed=true;cancelAnimationFrame(resizeId);
  window.removeEventListener('resize',resize);root.removeEventListener('keydown',handle);
  root.remove();if(oldFocus&&oldFocus.focus)oldFocus.focus();
  if(onExit)onExit(found)
 }
 next.onclick=()=>{if(page===maps.length-1)return exit();page++;load();keys[0].focus()};
 back.onclick=exit;back.focus();root.addEventListener('keydown',handle);window.addEventListener('resize',resize);
 sky();load()
}

;function openStory(onExit){
 if(document.getElementById('storyLight'))return;
 const book=document.createElement('div'),before=document.activeElement;
 book.id='storyLight';book.setAttribute('role','dialog');book.setAttribute('aria-modal','true');book.setAttribute('aria-label','绘本《送星星回家》');
 book.innerHTML=`<style>
#storyLight{position:fixed;inset:0;z-index:1000;background:#0d1425e8;display:flex;align-items:center;justify-content:center;padding:14px;touch-action:manipulation;overflow:auto;overscroll-behavior:contain}
#storyLight .book{position:relative;background:linear-gradient(115deg,#fffaf0,#ffefd6);border-radius:24px;padding:14px 18px 18px;color:#4a3540;width:min(92vw,570px);max-height:100%;overflow:auto;box-shadow:0 9px 0 #be8e69,0 22px 50px #06091380}
#storyLight .bar,#storyLight .turn{display:flex;justify-content:space-between;align-items:center;gap:6px}
#storyLight .bar{margin-bottom:9px}
#storyLight strong{font:700 21px "Songti SC",SimSun,serif;letter-spacing:.1em}
#storyLight button{font-size:14px;color:#573d45;min-height:40px;padding:9px 14px;touch-action:manipulation}
#storyLight .leave{padding:6px;background:#f0dfce;width:38px;min-height:38px;font-size:20px}
#storyLight .scene{padding:0;display:block;width:100%;border-radius:16px;overflow:hidden;background:#1b2850;position:relative}
#storyLight svg{width:100%;height:auto;display:block;stroke:none;fill:none}
#storyLight .words{font-size:clamp(16px,2vw,19px);line-height:1.85;letter-spacing:.035em;padding:16px 5px 12px;min-height:9.3em}
#storyLight .speaker{color:#a35641;font-size:13px;font-weight:600;letter-spacing:.09em;display:block;margin-bottom:5px}
#storyLight .prev{border:1px solid #96624750}
#storyLight .prev:disabled{opacity:.43;cursor:default}
#storyLight .forward{background:#283858;color:#fff6e5;min-width:100px}
#storyLight .page{font:italic 16px Georgia;color:#91684d}
#storyLight .tag{position:absolute;bottom:10px;right:10px;background:#14182b9c;border:1px solid #ffefc93d;padding:5px 10px;border-radius:18px;color:#ffefd1;font-size:12px}
#storyLight .gleam{opacity:.14;transition:opacity .32s}
#storyLight .on .gleam{opacity:1}
#storyLight .words,#storyLight .scene{animation:bookOpen .3s ease-out}
@keyframes bookOpen{from{opacity:.65;transform:translateX(5px)}to{opacity:1;transform:none}}
@media(min-aspect-ratio:6/5) and (min-width:540px){
 #storyLight .book{width:min(92vw,936px);display:grid;grid-template-columns:54% 1fr;grid-template-rows:auto 1fr auto;column-gap:20px}
 #storyLight .bar{grid-column:2;grid-row:1}
 #storyLight .scene{grid-row:1/4;align-self:center}
 #storyLight .words{min-height:0;align-self:center;padding:0 0 12px}
 #storyLight .forward{min-width:0}
}
@media(max-height:430px){
 #storyLight .book{padding:10px 12px;column-gap:12px}
 #storyLight .words{font-size:15px;line-height:1.6}
 #storyLight button{font-size:13px;padding:7px 10px}
 #storyLight strong{font-size:18px}
 #storyLight .scene svg{max-height:79vh}
}
@media(prefers-reduced-motion:reduce){#storyLight .words,#storyLight .scene{animation:none}}
</style>
<div class="book">
 <div class="bar"><strong>送星星回家</strong><button class="leave" aria-label="合上绘本">×</button></div>
 <button class="scene" aria-label="点亮小星星"></button>
 <div class="words" aria-live="polite"></div>
 <div class="turn"><button class="prev">‹　上一页</button><span class="page"></span><button class="forward"></button></div>
</div>`;
 document.body.appendChild(book);
 const $=s=>book.querySelector(s),scene=$('.scene'),prev=$('.prev'),next=$('.forward'),close=$('.leave');
 const pages=[
  ['爸爸读','一颗小星星掉进了胡萝卜田。小兔放下水壶，轻轻地说，“别怕，我有一艘小火箭。”','星星在发光啦'],
  ['妈妈读','飞过最后一朵云，小星星有点儿着急。“天上有这么多星星，哪一颗才是我家呀？”','有人在眨眼睛'],
  ['女儿读','远处，两颗星星一眨，一眨。是爸爸和妈妈！小星星挤到他们中间。瞧，现在有三盏小夜灯了。','晚安，小星星']
 ];
 let i=0,done=false;const lights=[false,false,false];
 function picture(){
  const x=[321,347,338][i],y=[212,99,142][i];
  const stars=Array.from({length:53},(_,j)=>'<circle cx="'+(j*127%475+3)+'" cy="'+(j*j*31%234+6)+'" r="'+(j%8===0?1.8:.85)+'" fill="#ffffec" opacity="'+(.34+j%6*.11)+'"/>').join('');
  const rabbit=`<g fill="#fff4df"><ellipse cx="-17" cy="-38" rx="12" ry="36" transform="rotate(-13 -17 -38)"/><ellipse cx="13" cy="-41" rx="12" ry="38" transform="rotate(9 13 -41)"/><g fill="#f6bbac"><ellipse cx="-18" cy="-43" rx="6" ry="22" transform="rotate(-13 -17 -38)"/><ellipse cx="14" cy="-46" rx="6" ry="24" transform="rotate(9 13 -41)"/></g><ellipse rx="42" ry="34"/><g fill="#483044"><ellipse cx="-9" cy="-1" rx="3" ry="4"/><ellipse cx="23" cy="-1" rx="3" ry="4"/></g><g fill="#f69f97"><ellipse cx="-22" cy="8" rx="7" ry="4"/><ellipse cx="31" cy="8" rx="6" ry="4"/></g><path d="M4 6q4 6 8 0z" fill="#8b5355"/><path d="M8 9q0 8 7 4M8 9q0 8-7 4" stroke="#895769" stroke-width="1.5" fill="none"/></g>`;
  const rocket=`<g transform="translate(${i===1?'150 147) rotate(26) scale(.96':'103 182) rotate(34) scale(.57'})"><path d="M-23 58Q-35 96 0 151Q34 101 23 58" fill="#fc996e"/><path d="M-13 66Q-14 86 0 120Q17 78 13 66" fill="#ffe896"/><path d="M-34 6Q-83 21-68 91L0 53 68 91Q83 21 34 6" fill="#db605b"/><rect x="-31" y="57" rx="9" width="62" height="20" fill="#688aa4"/><path d="M-33 65Q-76-43 0-122Q76-43 33 65Z" fill="#fff2d7"/><path d="M-36-65Q-24-99 0-122Q24-99 36-65Q0-54-36-65" fill="#fa8568"/><circle r="39" fill="#db8b57"/><circle r="34" fill="#3c557c"/><g transform="translate(-2 9) scale(.5)">${rabbit}</g><path d="M-40 44H40" stroke="#f8ad68" stroke-width="8"/></g>`;
  const carrots=Array.from({length:6},(_,j)=>`<g transform="translate(${j*87+19} ${283-j%2*20}) rotate(${j*31%38-20})"><path d="M0 0Q-40-20-13-24L-4-9Q-10-48 6-35L5-11Q31-34 24-16Z" fill="#91bb88"/><ellipse rx="13" ry="8" fill="#ff9a58"/></g>`).join('');
  const garden=`<path d="M0 196Q104 160 236 220T480 186V310H0Z" fill="#40526a"/><path d="M0 233Q136 206 282 233T480 210V310H0Z" fill="#436e6c"/>${carrots}<g transform="translate(163 152) scale(1.18)"><ellipse cy="57" rx="30" ry="43" fill="#fff4df"/><circle cx="-29" cy="76" r="11" fill="#fff4df"/><path d="M-25 23Q-38 37-62 32L-57 48Q-28 49-18 30" fill="#fb785c"/><ellipse cy="28" rx="32" ry="11" fill="#ec674a"/>${rabbit}<ellipse cx="26" cy="48" rx="21" ry="11" transform="rotate(-23 26 48)" fill="#ffebd3"/></g>`;
  const smile=`<path d="M0-36Q4-36 12-13L35-11Q40-9 22 8L23 30Q20 35 0 23L-21 32Q-27 31-20 8L-36-8Q-36-12-12-13Q-4-36 0-36" fill="#ffd16e"/><path d="M-9-1v3m18-3v3M-4 7Q0 12 4 7" stroke="#754137" stroke-width="3"/>`;
  const cloud=`<path d="M0 251Q17 218 51 245Q108 204 138 268Q221 239 234 306H0M480 211Q404 197 407 253Q361 229 329 275Q266 259 258 306H480" fill="#b3bce6" opacity=".56"/>`;
  return `<svg viewBox="0 0 480 306" aria-hidden="true"><defs><linearGradient id="storySky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#142549"/><stop offset=".58" stop-color="#485588"/><stop offset="1" stop-color="#${i?'9c92c2':'ffad81'}"/></linearGradient><radialGradient id="storyHalo"><stop stop-color="#ffdb70"/><stop offset="1" stop-color="#ffcb6c" stop-opacity="0"/></radialGradient></defs><path fill="url(#storySky)" d="M0 0H480V306H0Z"/>${stars}<path d="M68 32A26 26 0 1 0 92 65Q55 70 68 32" fill="#ffe8ab"/>${i?cloud+rocket:garden}
  <g class="gleam"><circle cx="${x}" cy="${y}" r="110" fill="url(#storyHalo)"/>${i===1?'<g transform="translate(270 55) scale(.55)">'+smile+'</g><g transform="translate(414 48) scale(.55)">'+smile+'</g>':''}</g>
  ${i===2?'<g transform="translate(258 122) scale(1.25)">'+smile+'</g><g transform="translate(417 122) scale(1.2)">'+smile+'</g>':''}
  <g transform="translate(${x} ${y})">${smile}</g></svg>`
 }
 function illuminate(){
  scene.classList.toggle('on',lights[i]);scene.setAttribute('aria-pressed',String(lights[i]));
  $('.tag').textContent=lights[i]?pages[i][2]:'点亮小星星　✦'
 }
 function show(){
  scene.innerHTML=picture()+'<span class="tag"></span>';illuminate();
  $('.words').innerHTML='<span class="speaker">'+pages[i][0]+'</span>'+pages[i][1];
  $('.page').textContent=(i+1)+' / 3';prev.disabled=i===0;next.textContent=i===2?'合上绘本':'下一页　›';
  if(scene.animate&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)scene.animate([{opacity:.5,transform:'translateX(5px)'},{opacity:1,transform:'translateX(0)'}],{duration:230})
 }
 function exit(){
  if(done)return;done=true;book.remove();if(before&&before.focus)before.focus();
  if(onExit)onExit(i===2)
 }
 scene.onclick=()=>{lights[i]=!lights[i];illuminate()};
 prev.onclick=()=>{if(i){i--;show()}};next.onclick=()=>{if(i===2)return exit();i++;show()};close.onclick=exit;
 book.onkeydown=e=>{
  e.stopPropagation();
  if(e.key==='Escape')exit();
  if(e.key==='ArrowLeft')prev.onclick();
  if(e.key==='ArrowRight'&&i<2)next.onclick();
  if(e.key==='Tab'&&((e.shiftKey&&e.target===close)||(!e.shiftKey&&e.target===next))){e.preventDefault();(e.shiftKey?next:close).focus()}
 };
 show();close.focus()
}

;// The launch pad stays on the sun in the centre of the woven rug.
const workshop={
 pad:[1.465,.036,6.582],
 seats:{dad:[.872,.030,6.08,.75],mom:[1.8,.030,5.867,-.32],girl:[2.048,.030,6.61,-1.316]},
 steps:[
  ['dad','爸爸','装发动机','我来装发动机，检查一下喷口。'],
  ['mom','妈妈','拼助推器','一左一右，两边要一样高哦。'],
  ['girl','女儿','装驾驶舱','给小兔子留一扇看星星的窗！'],
  ['girl','女儿','扣上尖顶','咔哒！爸爸妈妈，我拼好啦！']
 ]
};
function makeRocket(){
 const group=new T.Group(),ship=new T.Group(),glow=new T.Group(),parts=[],paints=[];
 group.name='星星号 · 地毯发射场';group.position.set(...workshop.pad);scene.add(group);group.add(ship);
 const red='#fc5441',white='#fff4db',gold='#ffb735',dark='#284367',teal='#49bed0',pale='#a4ecfa';
 const plastic=new T.MeshPhongMaterial({vertexColors:true,shininess:27,specular:0x433b34});
 const peg=new T.CylinderGeometry(.012,.012,.009,12),boxGeo=new T.BoxGeometry(),eye=new T.SphereGeometry(1,12,9);
 const sp=new T.Vector3(),rot=new T.Quaternion(),scale=new T.Vector3(),m=new T.Matrix4(),normal=new T.Matrix3(),v=new T.Vector3();
 // Bake the studs and blocks of each moving section into a single mesh.
 function batch(parent,fn){
  const pos=[],nor=[],colors=[],idx=[],accent=[];
  function add(g,c,x,y,z,w=1,h=1,d=1,rx=0,ry=0,rz=0){
   const p=g.attributes.position,n=g.attributes.normal,k=pos.length/3,color=new T.Color(c);
   m.compose(sp.set(x,y,z),rot.setFromEuler(new T.Euler(rx,ry,rz)),scale.set(w,h,d));normal.getNormalMatrix(m);
   for(let j=0;j<p.count;j++){
    v.fromBufferAttribute(p,j).applyMatrix4(m);pos.push(v.x,v.y,v.z);
    v.fromBufferAttribute(n,j).applyNormalMatrix(normal);nor.push(v.x,v.y,v.z);
    colors.push(color.r,color.g,color.b);if(c===red)accent.push(k+j)
   }
   if(g.index)for(const i of g.index.array)idx.push(k+i);else for(let j=0;j<p.count;j++)idx.push(k+j)
  }
  function block(x,y,z,a,b,c,h=.042,turn=0){
   add(boxGeo,c,x,y+h*.5,z,a*.04-.001,h-.001,b*.04-.001,0,turn);
   for(let i=0;i<a;i++)for(let j=0;j<b;j++){
    const u=(i-(a-1)*.5)*.04,r=(j-(b-1)*.5)*.04;
    add(peg,c,x+u*Math.cos(turn)+r*Math.sin(turn),y+h+.0035,z+r*Math.cos(turn)-u*Math.sin(turn))
   }
  }
  function cone(c,y,top,base,h,x=0,z=0){add(new T.CylinderGeometry(top,base,h,16),c,x,y+h*.5,z)}
  fn(block,cone,add);
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(idx);
  const mesh=new T.Mesh(geo,plastic);parent.add(mesh);
  if(accent.length)paints.push([geo.attributes.color,accent]);return mesh
 }
 batch(group,(b,c)=>{
  c(dark,0,.216,.226,.021);c(white,.021,.2,.204,.009);c('#567698',.030,.179,.179,.006);
  for(let a=0;a<8;a++){let k=a*PI/4;b(Math.sin(k)*.184,.034,Math.cos(k)*.184,1,1,a%2?gold:teal,.009,k)}
  for(const [x,z,a,d,col,h,r] of [[-.433,.218,2,3,red,.041,.31],[-.241,.436,2,2,gold,.053,.62],[.195,.476,3,2,teal,.039,-.3],[.39,.381,1,2,white,.044,.36],[-.48,.351,2,1,teal,.038,-.35],[.026,.471,2,1,white,.033,.2]])b(x,0,z,a,d,col,h,r)
 });
 parts.push(batch(ship,(b,c)=>{
  c(dark,0,.049,.078,.072);c(gold,.069,.064,.058,.019);b(0,.088,0,4,4,white,.042);b(0,.13,0,4,4,red,.039)
 }));
 parts.push(batch(ship,(b,c)=>{
  b(0,.169,0,4,4,white,.069);b(0,.238,0,4,4,dark,.026);
  for(const s of [-1,1]){
   const x=s*.119;c(dark,0,.028,.042,.046,x);b(x,.046,0,2,2,red,.035);b(x,.081,0,2,2,white,.108);
   b(x,.189,0,2,2,gold,.031);c(red,.22,.005,.043,.081,x);
   b(x+s*.06,.047,0,1,2,red,.056);b(x+s*.055,.102,0,1,1,red,.037)
  }
 }));
 parts.push(batch(ship,(b,c,add)=>{
  b(0,.264,0,4,4,white,.131);
  add(new T.CylinderGeometry(.064,.064,.018,24),dark,0,.334,.088,1,1,1,PI/2);
  add(new T.TorusGeometry(.059,.009,8,24),gold,0,.334,.1);
  add(eye,teal,0,.334,.099,.052,.052,.011);
  for(const s of [-1,1])add(eye,white,.015*s,.352,.109,.011,.025,.006,0,0,-s*.22);
  add(eye,white,0,.326,.111,.031,.024,.007);
  for(const s of [-1,1])add(eye,dark,.011*s,.329,.118,.003,.004,.002);
  add(eye,red,0,.322,.119,.004,.003,.002)
 }));
 parts.push(batch(ship,(b,c)=>{
  b(0,.395,0,4,4,red,.031);b(0,.426,0,3,3,white,.031);
  c(red,.457,.021,.068,.096);c(gold,.553,.021,.021,.018)
 }));
 // Unassembled parts sit upright at the front corners so each tap moves a real piece.
 const places=[[-.298,.005,.149],[.024,.005,.327],[.319,-.259,.19],[-.299,-.390,.315]];
 const exhaust=(color,r,h,x,y)=>{
  const flame=new T.Mesh(new T.CylinderGeometry(r,.001,h,9),new T.MeshBasicMaterial({color}));
  flame.position.set(x,y-h*.5,0);glow.add(flame)
 };
 exhaust(0xff9d32,.068,.171,0,0);exhaust(0xffea89,.036,.21,0,-.02);
 for(const s of [-1,1])exhaust(0xffcd58,.034,.115,.119*s,0);
 ship.add(glow);glow.visible=false;
 for(const [role,[x,,z]] of Object.entries(workshop.seats)){
  const shadow=life.shadow.clone();shadow.position.set(x-group.position.x,.001,z-group.position.z);
  shadow.scale.setScalar(role==='girl'?1:1.46);group.add(shadow)
 }
 const dots=new T.BufferGeometry(),p=[],hues=[];
 for(let i=0;i<44;i++){p.push(0,0,0);hues.push(...new T.Color([gold,pale,red,white][i%4]).toArray())}
 dots.setAttribute('position',new T.Float32BufferAttribute(p,3));dots.setAttribute('color',new T.Float32BufferAttribute(hues,3));
 const sparks=new T.Points(dots,new T.PointsMaterial({vertexColors:true,size:.018,transparent:true,depthWrite:false}));
 sparks.frustumCulled=false;group.add(sparks);
 return {group,ship,glow,parts,paints,places,sparks,color:0}
}
function rocketAction(id){
 const w=life.rocket;
 if(id==='paint'){
  const c=new T.Color(['#fc5441','#518dfe','#bc70ec'][w.color=(w.color+1)%3]);
  for(const [attribute,indices] of w.paints){
   for(const i of indices)attribute.setXYZ(i,c.r,c.g,c.b);attribute.needsUpdate=true
  }
 }else if(id==='again'){
  w.stage=0;w.action=null;w.done=false;w.assembly=0;
  say('女儿','这一回，换个颜色再拼吧！')
 }else if(id==='build'&&!w.action&&w.stage<4){
  const [,role,,line]=workshop.steps[w.stage];
  w.action='build';w.start=performance.now();say(role,line)
 }else if(id==='launch'&&!w.action&&w.stage===4){
  w.action='launch';w.start=performance.now();w.count=-1
 }
 familyActions();draw()
}
function poseWorkshop(t){
 const w=life.rocket,{ship,group,glow,parts,sparks}=w;
 const dt=w.action?Math.max(0,(t-w.start)*.001):0,building=w.action==='build',flying=w.action==='launch';
 const u=building?lim(dt/1.29,0,1):0,phase=lim((dt-2.1)/2.86,0,1);
 const rise=flying?Math.sin(phase*PI):0,cheer=lim(rise*2,0,1),role=building?workshop.steps[w.stage][0]:'';
 if(flying){
  const beat=Math.min(3,Math.floor(dt/.7));
  if(w.count!==beat){
   w.count=beat;
   say(['爸爸','妈妈','女儿','一家三口'][beat],['三！','二！','一！','星星号，出发！'][beat])
  }
 }
 life.shadow.visible=false;
 const playful=life.snapshot?1:cheer;
 for(const [r,seat] of Object.entries(workshop.seats)){
  const actor=life.actors[r];actor.root.visible=true;
  actor.root.position.set(...seat);actor.root.rotation.y=seat[3];
  actor.pose({sit:1,floor:1,build:r===role?Math.sin(u*PI):0,cheer:life.snapshot&&r==='girl'?.08:playful,still:!w.action||dt>4.9,time:dt+(r==='dad'?.3:r==='mom'?.82:0)});
  const head=actor.root.getObjectByName('head');
  if(life.snapshot){head.rotation.x=r==='girl'?-.37:-.195;head.rotation.y=-seat[3]*.74}
  else if(r!==role){head.rotation.x+=.071-.194*cheer;if(r==='girl')head.rotation.y+=.21+.213*cheer}
 }
 for(let i=0;i<parts.length;i++){
  const part=parts[i],loose=w.places[i];
  part.visible=true;
  if(i<w.stage){part.position.set(0,0,0);part.rotation.y=0;continue}
  part.position.set(...loose);part.rotation.y=i===1?.23:-.4;
  if(i===w.stage&&building){
   const palm=life.actors[role].limbs.find(l=>l.s===-1).hand.localToWorld(new V3(0,-.025,.08)).sub(group.position);
   const y=[.072,.128,.331,.478][i];palm.y-=y;palm.z+=.068;
   const a=lim(u*2.45,0,1),b=lim((u-.41)/.59,0,1),ease=b*b*(3-2*b);
   part.position.lerp(palm,a*a*(3-2*a)).multiplyScalar(1-ease);
   part.position.y+=Math.sin(PI*b)*.172+.036*ease+.06*Math.sin(PI*a);
   part.position.y=Math.max(loose[1],part.position.y);part.rotation.y*=1-ease
  }
 }
 ship.position.y=.036+.489*rise;
 // Each loose subassembly is positioned relative to the base of the ship.
 for(let i=w.stage;i<parts.length;i++)parts[i].position.y-=.036;
 glow.visible=rise>.04;glow.scale.y=Math.min(1,rise*2)*(.93+.11*Math.sin(dt*39));
 sparks.visible=rise>.04||building&&u>.61;
 if(sparks.visible){
  const attr=sparks.geometry.attributes.position,burst=flying?rise:Math.sin((u-.61)*PI/.39);
  for(let j=0;j<attr.count;j++){
   const angle=j*2.4+dt*.42,r=burst*(.21+.026*(j%10));
   attr.setXYZ(j,Math.cos(angle)*r,(flying?.22:.11+w.stage*.116)+burst*(.04+(j%13)*(flying?.055:.018)),r*Math.sin(angle))
  }
  sparks.material.opacity=lim(burst*3,0,1);attr.needsUpdate=true
 }
 if(building&&u>=1||flying&&phase>=1){
  if(building)w.stage++;
  else{w.done=true;say('女儿','等我长大了，带你们一起去看星星！')}
  w.action=null;familyActions();draw()
 }else if(w.action)draw()
}
function workshopCamera(){
 const a=life.rocket.angle,d=1.525;
 cam.position.set(1.486+d*Math.sin(a),life.rocket.eye,6.352+d*Math.cos(a));
 cam.lookAt(1.486,.442,6.352);
 const span=Math.max(life.snapshot?.89:.744,Math.min(1.205,cam.aspect*.814));
 cam.fov=lim(2*Math.atan(span/lim(cam.aspect,.437,1.46))/rad*fov/89,25,134)
}

;// Copy the freshly rendered frame while the WebGL drawing buffer is valid.
// The postcard never leaves the browser.
function familyPrint(){
 life.snapshot=false;
 let shade;
 try{
  const caption=life.outing==='watch'?'爸爸怀里的小星星':life.outing==='tea'?'阳台上的晚茶':life.workshop?'我们一起造的星星号':life.bedtime?'晚安，我的小星星':life.meal?'一家人的晚饭':life.pose==='hug'?'爸爸的怀抱':'沙发上的一家三口';
  const src=renderer.domElement,card=document.createElement('canvas'),ctx=card.getContext('2d');
  const sw=src.width,sh=src.height;
  const cw=Math.min(sw,sh*1.91),ch=Math.min(sh,sw*1.36),scale=Math.min(2,1780/Math.max(cw,ch));
  const w=Math.round(cw*scale),h=Math.round(ch*scale),u=Math.min(w,h)/600,pad=Math.round(18*u);
  card.width=w+2*pad;card.height=h+pad+Math.round(98*u);
  ctx.fillStyle='#fff9ee';ctx.fillRect(0,0,card.width,card.height);
  ctx.drawImage(src,(sw-cw)/2,(sh-ch)/2,cw,ch,pad,pad,w,h);
  ctx.translate(pad,h+pad);ctx.scale(u,u);
  ctx.fillStyle='#48312b';ctx.font='bold 27px "Songti SC",SimSun,serif';
  ctx.fillText(caption,7,43);
  ctx.font='16px sans-serif';ctx.fillStyle='#876e5b';ctx.fillText('天 宇 名 城     /     星 星 的 家',8,77);
  ctx.translate(w/u-45,47);ctx.fillStyle='#eca84f';ctx.beginPath();ctx.arc(0,0,21,0,2*PI);ctx.fill();
  ctx.strokeStyle='#805c49';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,0,36,8,-.46,0,PI*2);ctx.stroke();
  const url=card.toDataURL('image/jpeg',.96);
  shade=document.createElement('div');shade.className='postcard';shade.setAttribute('role','dialog');shade.setAttribute('aria-label','全家合照');shade.setAttribute('aria-modal','true');
  const img=document.createElement('img'),actions=document.createElement('div'),save=document.createElement('a'),close=document.createElement('button'),tip=document.createElement('small');
  img.alt=caption;img.src=url;
  save.href=url;save.download=caption+'.jpg';save.textContent='保存合照';
  close.textContent='回到小屋';tip.textContent='也可以长按图片保存到手机';
  const exit=()=>{window.removeEventListener('keydown',key,true);shade.remove();life.observing=false;draw()};
  const key=e=>{if(e.key==='Escape'){e.stopPropagation();exit()}};
  shade.onclick=e=>{if(e.target===shade)exit()};close.onclick=exit;
  actions.append(save,close);shade.append(img,actions,tip);
  life.observing=true;document.body.append(shade);window.addEventListener('keydown',key,true);close.focus()
 }catch(e){
  if(shade)shade.remove();life.observing=false;
  say('小屋','合照没有保存好，可以再试一次。')
 }
 draw()
}

;// The upright eyepiece sits behind the axis of the tilted barrel in scope.js.
// Transform the eyecup and its optical axis into apartment coordinates once.
const watchOptics=(()=>{
 const tilt=new T.Euler(-.609,1.018,0,'YXZ');
 const axis=new V3(0,1,0).applyEuler(tilt);
 const pupil=new V3(0,.138,-.592).applyEuler(tilt)
  .add(new V3(-.118,0,0).applyAxisAngle(new V3(0,1,0),1.018))
  .add(new V3(6.345,1.478,8.754)).addScaledVector(axis,.021);
 return {pupil}
})();

// Position an articulated arm by the wrist in world space. Both upper and
// lower lengths come from the active character, including the child's scale.
function watchArm(actor,side,wrist,elbowOut,grip){
 const {upper,lower,hand}=actor.limbs[side<0?0:1],spine=upper.parent;
 const a=upper.position.distanceTo(lower.position),b=lower.position.distanceTo(hand.position);
 const arm=spine.worldToLocal(wrist).sub(upper.position),d=lim(arm.length(),Math.abs(a-b)+.001,a+b-.0001);
 arm.normalize();
 const x=(a*a+d*d-b*b)/(2*d);
 elbowOut.addScaledVector(arm,-elbowOut.dot(arm)).normalize();
 lower.position.copy(upper.position).addScaledVector(arm,x).addScaledVector(elbowOut,Math.sqrt(Math.max(0,a*a-x*x)));
 hand.position.copy(upper.position).addScaledVector(arm,d);
 const down=new V3(0,-1,0);
 upper.quaternion.setFromUnitVectors(down,arm.subVectors(lower.position,upper.position).normalize());
 lower.quaternion.setFromUnitVectors(down,arm.subVectors(hand.position,lower.position).normalize());
 hand.rotation.set(...grip,'YXZ')
}

function poseNightwatch(t){
 const {girl,mom,dad}=life.actors,photo=!!life.snapshot;
 const time=Math.max(0,(t-(life.starStart==null?t:life.starStart))*.001),u=lim((t-(life.peekStart==null?0:life.peekStart))/840,0,1);
 const blend=u*u*(3-2*u),lookingUp=life.speaker==='girl'&&life.starStart===life.peekStart;
 const peek=photo?0:life.peeking?blend:lookingUp?1-blend:0;
 const breathe=Math.sin(time*2.28),accent=Math.sin(Math.min(1,time/1.65)*PI);
 const nod=role=>!photo&&life.speaker===role?.055*accent*Math.sin(time*7):0;
 const W=(x,y,z)=>new V3(x,y,z);
 const head=a=>a.root.getObjectByName('head');
 const spine=a=>a.root.getObjectByName('spine');
 const point=(a,x,y,z)=>a.root.localToWorld(W(x,y,z));
 // A single camera position is used for the photograph and all three gazes.
 function look(actor,yaw,pitch,tilt){
  const face=head(actor);
  if(photo){
   const d=watchEye().sub(face.getWorldPosition(W(0,0,0)));
   yaw=Math.atan2(d.x,d.z);
   pitch=-Math.atan2(d.y-.09,Math.hypot(d.x,d.z));
  }
  const local=face.parent.getWorldQuaternion(new T.Quaternion()).invert();
  face.quaternion.copy(local.multiply(new T.Quaternion().setFromEuler(new T.Euler(pitch,yaw,tilt,'YXZ'))))
 }
 life.shadow.visible=false;
 for(const a of [girl,mom,dad])a.root.visible=true;
 dad.root.position.set(5.12,.006,8.749);dad.root.rotation.y=1.986;
 mom.root.position.set(4.774,.006,8.6);mom.root.rotation.y=2.354;
 girl.root.position.set(5.54,1.051+.007*breathe,8.672);girl.root.rotation.y=1.929-.213*peek;
 dad.pose({time:time+.31,still:photo});
 mom.pose({time:time+.98,still:photo});
 girl.pose({time,sit:1,still:photo||peek>.3});
 spine(dad).rotation.set(.014+.134*peek+.005*breathe,.047,.025,'YXZ');
 spine(mom).rotation.set(.031,-.068,.112,'YXZ');
 spine(girl).rotation.set(.117+.396*peek,.03,.012,'YXZ');
 look(dad,2.013+.117*peek+.046*accent,-.241+.625*peek+nod('dad'),-.04);
 look(mom,2.004+.056*breathe,-.188+.347*peek+nod('mom'),.12);
 look(girl,1.997+(1.018-1.997)*peek,(-.31+nod('girl'))*(1-peek)+(PI/2-.609)*peek,.065*(1-peek));
 // Bring the left pupil to the eyecup, accounting for the head pivot,
 // larger child proportions and the tilt of her father's arms.
 if(peek){
  const eye=head(girl).localToWorld(W(.0383,.0778,.093));
  girl.root.position.addScaledVector(watchOptics.pupil.clone().sub(eye),peek)
 }
 // His rear arm carries the weight just below her thighs. The front arm
 // steadies her near hip. Mother's hand rests against his upper arm.
 watchArm(dad,-1,point(girl,-.059,.017,-.052),W(-.43,-1,.2),[-.047,.352,1.51]);
 watchArm(dad,1,point(girl,.107,.126,-.039),W(.43,-1,-.11),[-.064,-.166,-.605]);
 const arm=dad.limbs[1].upper;
 watchArm(mom,-1,arm.localToWorld(W(.021,-.085,-.106)),W(-.313,-1,-.025),[-.353,-.21,.671]);
 const pointUp=life.speaker==='girl'&&!photo?accent*(1-peek):0;
 const littleHand=point(girl,.103,.149,.151);
 littleHand.lerp(point(girl,.114,.384,.271),pointUp);
 littleHand.lerp(W(5.769,1.179,8.49),peek);
 watchArm(girl,1,littleHand,W(.519,-.474,-.4),[.017-.593*pointUp-.376*peek,-.32+.127*pointUp-.267*peek,-.04]);
 watchArm(girl,-1,point(girl,-.087,.148,.147),W(-.453,-.618,-.4),[.07,.32,0]);
 if(!photo&&(time<4.4||life.peeking&&u<1))draw()
}

function watchEye(){
 const a=.195+lim(life.angle||0,-.43,.319);
 return new V3(5.719+2.693*Math.sin(a),1.382,8.61-2.693*Math.cos(a))
}
function nightwatchCamera(){
 cam.position.copy(watchEye());
 // Compensate for the nearer person's apparent width when orbiting.
 cam.lookAt(5.68+.432*lim(life.angle||0,-.43,.319),1.346,8.61);
 const half=Math.max(.759,1.235/Math.max(.31,cam.aspect));
 cam.fov=lim(2*Math.atan(half/2.693)/rad*(fov/89),19,118)
}

;// The folding chairs and table are part of the apartment. Everything here
// disappears on leaving the balcony, including the child's booster stool.
function startTea(){
 if(!life.tea){
  const group=new T.Group(),seats=[
   ['dad',1.602,.464,8.631,1.49,2.083,8.58,'#438798'],
   ['mom',3.047,.464,8.727,-1.64,2.581,8.615,'#eb996d'],
   ['girl',2.32,.545,9.192,Math.PI,2.32,8.951,'#e37e91']
  ],cups=[],mats={};
  group.name='阳台茶会';scene.add(group);
  const make=(parent,g,col,x,y,z)=>{
   const mat=mats[col]||(mats[col]=new T.MeshLambertMaterial({color:col}));
   const m=new T.Mesh(g,mat);m.position.set(x,y,z);parent.add(m);return m
  };
  const cyl=(o,x,y,z,r,b,h,col)=>make(o,new T.CylinderGeometry(r,b,h,24),col,x,y,z);
  const ring=(o,x,y,z,r,t,col)=>make(o,new T.TorusGeometry(r,t,6,24),col,x,y,z);
  const ball=(o,x,y,z,w,h,d,col)=>{
   const m=make(o,new T.SphereGeometry(1,14,9),col,x,y,z);m.scale.set(w,h,d);return m
  };
  const cream='#fff2d6',gold='#e3aa5d',clay='#ad6340';
  // Wide upholstered seat, low foot rest, and a small curved back.
  for(const x of [2.216,2.424])for(const z of [9.104,9.28])cyl(group,x,.25,z,.022,.017,.5,clay);
  cyl(group,2.32,.47,9.192,.173,.169,.035,clay);
  cyl(group,2.32,.514,9.192,.173,.174,.062,'#d27661');
  cyl(group,2.32,.177,9.192,.154,.154,.018,clay);
  ball(group,2.32,.63,9.329,.144,.17,.039,'#de836e');
  // Celadon pot with a curved bamboo handle.
  const pot=new T.Group();pot.position.set(2.36,.756,8.696);group.add(pot);
  ball(pot,0,.067,0,.092,.074,.082,'#79b2a2');
  cyl(pot,0,.014,0,.072,.058,.026,'#579180');
  cyl(pot,0,.127,0,.039,.053,.012,gold);
  ball(pot,0,.135,0,.051,.014,.049,'#99cebb');
  ball(pot,0,.154,0,.014,.013,.014,gold);
  const spout=cyl(pot,-.1,.091,0,.014,.033,.12,'#91c6b5');spout.rotation.z=.91;
  ring(pot,-.147,.128,0,.014,.003,gold).rotation.x=Math.PI/2;
  ring(pot,.083,.075,0,.057,.008,clay);
  // Hand-painted saucer with flower-shaped shortbread.
  cyl(group,2.305,.77,8.526,.097,.061,.025,'#438798');
  cyl(group,2.305,.783,8.526,.092,.094,.005,cream);
  for(let i=0;i<3;i++){
   const x=2.305+.046*Math.cos(i*2.094),z=8.526+.046*Math.sin(i*2.094);
   for(let j=0;j<5;j++)ball(group,x+.018*Math.cos(j*1.257),.796,z+.018*Math.sin(j*1.257),.017,.012,.017,i===2?'#df9463':'#f4c176');
   ball(group,x,.802,z,.011,.01,.011,'#a13a2c')
  }
  for(const [role,x,y,z,a,cx,cz,col] of seats){
   const cup=new T.Group(),kid=role==='girl',r=kid?.033:.043,h=kid?.076:.088;
   group.add(cup);
   cyl(cup,0,0,0,r,r*.73,h,col);
   cyl(cup,0,h/2,0,r*.94,r*.94,.001,kid?cream:'#984710');
   ring(cup,0,h/2,0,r,.003,cream).rotation.x=Math.PI/2;
   ring(cup,0,-h*.36,0,r*.77,.002,gold).rotation.x=Math.PI/2;
   ball(cup,0,0,r*.875,.009,.009,.003,cream);
   cups.push({cup,role,x,y,z,a,r,h,rest:new V3(cx,.758+h*.5,cz)})
  }
  life.tea={group,cups}
 }
 const q=life.tea;
 q.group.visible=true;
 q.saved=q.cups.map(({role})=>{
  const o=life.actors[role].root;
  return [o.position.clone(),o.quaternion.clone(),o.visible]
 });
}
function endTea(){
 const q=life.tea;if(!q||!q.group.visible)return;
 q.group.visible=false;
 q.saved.forEach(([p,r,v],i)=>{
  const o=life.actors[q.cups[i].role].root;
  o.position.copy(p);o.quaternion.copy(r);o.visible=v
 })
}
function poseTea(t){
 const ms=t-life.sipStart,down=new V3(0,-1,0);
 life.shadow.visible=false;
 life.tea.cups.forEach(({cup,role,x,y,z,a,r,h,rest},i)=>{
  const {root,pose,limbs}=life.actors[role],kid=role==='girl',dad=role==='dad',side=dad?1:-1;
  const u=lim((ms-i*165)/2420,0,1),v=Math.min(1,1.085*Math.sin(u*Math.PI)),sip=v*v*(3-2*v);
  const looking=life.looking&&!life.snapshot?1-sip:0,snap=life.snapshot?1-sip:0;
  root.visible=true;root.position.set(x,y,z);root.rotation.set(0,a,0);
  pose({time:t*.001+i*.35,sit:1,meal:true,still:true});
  const torso=limbs[0].hand.parent,head=root.getObjectByName('head');
  torso.rotation.y=kid?0:side*(.11+.39*snap-.31*looking)*(1-sip);
  torso.rotation.x=.071+.05*sip-.17*looking;
  head.rotation.x=.094-.141*sip-.55*looking-.12*snap;
  head.rotation.y=kid?.10*(1-sip):side*(.064+.76*snap-.63*looking)*(1-sip);
  head.rotation.z=side*.03*(1-sip);
  head.updateWorldMatrix(true,false);
  // The nearest point on the cup lip follows the mouth. The centre of the
  // cup thus travels slightly outwards while the bottom tilts upwards.
  cup.rotation.set(-.38*sip,a,0,'YXZ');
  const mouth=new V3(0,.037,.087).applyMatrix4(head.matrixWorld);
  const rim=new V3(0,h*.5,-r).applyQuaternion(cup.quaternion);
  cup.position.copy(rest).lerp(mouth.sub(rim),sip);
  cup.position.y+=.017*Math.sin(Math.PI*sip);
  const inverse=torso.matrixWorld.clone().invert();
  for(const {s,hand,upper,lower,start} of limbs){
   if(!kid&&s!==side)continue;
   const l1=kid?.217:dad?.291:.277,l2=kid?.197:dad?.259:.246;
   const scale=kid?.694:dad?1:.949;
   hand.position.set(s*(r+.032*scale),0,-.062*scale).applyQuaternion(cup.quaternion)
      .add(cup.position).applyMatrix4(inverse);
   hand.rotation.set(-.32*sip,-s*.28,s*1.03,'YXZ');
   const dir=hand.position.clone().sub(start),d=Math.min(dir.length(),l1+l2-.0001);
   dir.normalize();hand.position.copy(start).addScaledVector(dir,d);
   const pole=new V3(s*.75,-1,-.38);
   pole.addScaledVector(dir,-pole.dot(dir)).normalize();
   const base=(l1*l1-l2*l2+d*d)/(2*d);
   lower.position.copy(start).addScaledVector(dir,base).addScaledVector(pole,Math.sqrt(Math.max(0,l1*l1-base*base)));
   upper.quaternion.setFromUnitVectors(down,lower.position.clone().sub(start).normalize());
   lower.quaternion.setFromUnitVectors(down,hand.position.clone().sub(lower.position).normalize())
  }
 });
 if(ms>=0&&ms<2780)draw()
}
function teaCamera(){
 const a=lim(life.angle||0,-.24,.24),up=life.looking&&!life.snapshot;
 const y=up?1.11:1.21;
 cam.position.set(2.32+Math.sin(a)*1.98,y,8.735-Math.cos(a)*1.98);
 cam.lookAt(2.32,up?1.26:1.076,8.735);
 const aspect=cam.aspect;
 cam.fov=lim(2*Math.atan(Math.max(.443,(.637+.15*Math.abs(a))/aspect))/rad*(fov/89),29,119)
}

;// The brush and cup live in spine coordinates. The character can change
// outfits between visits, so bind them to the current skeleton on each visit.
function startBrush(){
 endBrush();
 const girl=life.actors.girl,spine=girl.root.getObjectByName('spine'),head=girl.root.getObjectByName('head');
 const props=new T.Group(),bath=new T.Group(),brush=new T.Group(),cup=new T.Group(),foam=new T.Group();
 props.add(brush,cup,foam);spine.add(props);scene.add(bath);
 bath.position.set(9.47,0,life.brushMain?4.2:2.9);
 const mint='#59bcbd',light='#e4ffff',pink='#ff859d',lemon='#ffcd6f';
 const colors={},unit=new T.SphereGeometry(1,12,8);
 function piece(group,geo,color,x,y,z){
  const m=new T.Mesh(geo,colors[color]||(colors[color]=new T.MeshLambertMaterial({color})));
  m.position.set(x,y,z);group.add(m);return m
 }
 function oval(group,c,x,y,z,w,h=w,d=w){
  const m=piece(group,unit,c,x,y,z);m.scale.set(w,h,d);return m
 }
 // Step stool with a nonslip insert and softly flared feet.
 for(const side of [-1,1])for(const d of [-1,1]){
  const foot=piece(bath,new T.CylinderGeometry(.024,.031,.246,12),mint,side*.145,.124,.78+d*.123);
  foot.rotation.set(-.09*d,0,.12*side);
  oval(bath,light,side*.16,.012,.78+d*.134,.035,.012,.035)
 }
 piece(bath,new T.CylinderGeometry(.261,.25,.037,40),mint,0,.24,.78).scale.z=.79;
 piece(bath,new T.CylinderGeometry(.244,.248,.012,40),light,0,.264,.78).scale.z=.79;
 for(const side of [-1,1])for(let i=0;i<4;i++)oval(bath,mint,side*.181,.27,.722+i*.039,.012,.002,.012);
 // Toothbrush points along local -X from the bristle bed to the handle.
 oval(brush,pink,-.164,0,0,.105,.014,.016);
 oval(brush,light,-.19,.01,0,.063,.006,.011);
 oval(brush,pink,-.051,0,0,.062,.008,.01);
 oval(brush,light,0,0,0,.031,.015,.01);
 for(let i=-2;i<=2;i++)oval(brush,i%2?mint:light,i*.009,0,-.013,.005,.014,.012);
 for(let i=0;i<13;i++){
  const a=i*2.4,r=.007+.006*Math.abs(Math.sin(i));
  oval(foam,i%3?light:'#f6ffff',.034*Math.sin(a),.009*Math.cos(a*3),.006+.004*Math.cos(a),r,r*.83,r*.91)
 }
 // A hollow cup with a little water, a contrasting rolled lip and a handle.
 const profile=[[0,-.076],[.047,-.076],[.051,-.071],[.063,.073],[.06,.078],[.055,.073],[.045,-.063],[0,-.063]];
 piece(cup,new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),28),mint,0,0,0);
 piece(cup,new T.TorusGeometry(.059,.005,8,24),light,0,.074,0).rotation.x=PI/2;
 piece(cup,new T.TorusGeometry(.043,.009,8,24),mint,.073,0,0).scale.x=.9;
 piece(cup,new T.CylinderGeometry(.056,.052,.005,24),'#99deff',0,.03,0);
 oval(cup,lemon,0,.003,.056,.027,.027,.006);
 for(const d of [-1,1])oval(cup,'#885742',d*.009,.008,.062,.003,.004,.002);
 const drops=[];
 for(let i=0;i<9;i++)drops.push(oval(bath,i%3?'#bfeaf4':light,0,0,0,.004,.009,.004));
 const jet=piece(bath,new T.CylinderGeometry(.006,.004,.125,12),'#aee7f1',0,.97,.324);
 life.brushing={spine,head,props,bath,brush,cup,foam,drops,jet};
}
function endBrush(){
 if(!life.brushing)return;
 const {props,bath}=life.brushing,assets=new Set();
 for(const group of [props,bath]){
  group.removeFromParent();
  group.traverse(m=>{if(m.isMesh){assets.add(m.geometry);assets.add(m.material)}})
 }
 for(const asset of assets)asset.dispose();
 life.brushing=null
}
function poseBrush(t){
 const girl=life.actors.girl,{spine,head,brush,cup,foam,drops,jet,bath}=life.brushing;
 const rinse=life.rinseStart>=0,sec=lim((t-life.rinseStart)*.001,0,4.1);
 const time=Math.max(0,((rinse?life.rinseStart:t)-life.brushStart)*.001);
 const ease=x=>{const u=lim(x,0,1);return u*u*(3-2*u)};
 const stage=(a,b)=>rinse?ease((sec-a)/(b-a)):0;
 const ready=ease(time/.72)*(1-stage(0,.48));
 const sip=stage(.32,.96)-stage(1.28,1.85),tilt=stage(.93,1.19)-stage(1.24,1.52);
 const lean=stage(2.23,2.93)-stage(3.48,4.1);
 const swish=(stage(1.39,1.66)-stage(2.16,2.38))*Math.sin(sec*18);
 const wave=Math.sin(time*17),turn=Math.sin(time*2.1);
 girl.root.position.set(9.47,.27,bath.position.z+.802-.054*lean);
 girl.root.visible=true;life.shadow.visible=false;girl.root.rotation.y=PI;
 girl.pose({time:time+(rinse?sec:0),still:rinse&&sec>=4.1,sleep:lean});
 spine.rotation.x=.021+.47*lean;
 head.rotation.set(-.03+.053*turn*ready-.104*tilt+.096*lean,
  .066*turn*ready+.08*swish,.042*ready*Math.sin(time*2.8)+.064*swish);
 head.updateMatrix();
 const lip=new V3(0,.033,.091).applyMatrix4(head.matrix);
 foam.position.copy(lip);
 foam.scale.setScalar(ease((time-.58)/1.18)*(1-stage(.46,.88)));
 foam.visible=foam.scale.x>.01;
 brush.position.set(-.148+.002*lean,.28+.096*lean,.259-.168*lean).lerp(new V3(.022*wave,.005*Math.sin(12*time),.022).add(lip),ready);
 brush.rotation.set(0,.704+.049*wave*ready-.579*lean,-.56+.49*lean+ready*(.797+.038*turn),'YXZ');
 cup.rotation.x=-.82*tilt-.47*lean;
 const contact=new V3(0,.076,-.059).applyQuaternion(cup.quaternion);
 cup.position.set(.217+.026*lean,.238+.172*lean,.242-.11*lean).lerp(new V3().subVectors(lip,contact),sip);
 brush.updateMatrix();cup.updateMatrix();
 // Place each wrist on its grip and solve the two arm segments exactly.
 const down=new V3(0,-1,0),dir=new V3(),pole=new V3(),v=new V3();
 for(const {s,upper,lower,hand,start} of girl.limbs){
  const left=s>0;
  const grip=left?new V3(.083,0,0).applyMatrix4(cup.matrix):new V3(-.177,0,0).applyMatrix4(brush.matrix);
  hand.rotation.set(left?-.44-.19*sip:-.42,-s*(left?.34:.56),-.13*s,'YXZ');
  hand.position.copy(grip).sub(v.set(0,0,.062).applyQuaternion(hand.quaternion));
  dir.subVectors(hand.position,start);
  const span=dir.length(),d=lim(span,.021,.41399),base=(.217**2-.197**2+d*d)/(2*d);
  dir.normalize();
  hand.position.copy(start).addScaledVector(dir,d);
  pole.set(s*.77,-.913,-.18);
  pole.addScaledVector(dir,-pole.dot(dir)).normalize();
  lower.position.copy(start).addScaledVector(dir,base).addScaledVector(pole,Math.sqrt(Math.max(0,.217**2-base**2)));
  upper.quaternion.setFromUnitVectors(down,v.subVectors(lower.position,start).normalize());
  lower.quaternion.setFromUnitVectors(down,v.subVectors(hand.position,lower.position).normalize())
 }
 jet.visible=rinse&&sec>.25&&sec<3.83;
 const pouring=rinse&&sec>2.91&&sec<3.51;
 for(const drop of drops)drop.visible=pouring;
 if(pouring){
  const origin=bath.worldToLocal(spine.localToWorld(lip));
  drops.forEach((drop,i)=>{
   const u=((sec-2.91)*4.25+i/drops.length)%1;
   drop.position.set(origin.x+.003*Math.sin(9*u),origin.y-(origin.y-.911)*u*u,origin.z-.108*u);
   drop.visible=u<(sec-2.91)*4.25&&u>(sec-3.26)*4.25
  })
 }
 if(!rinse||sec<4.1)draw()
}
function brushCamera(){
 const z=life.brushMain?4.2:2.9;
 cam.position.set(9.427,1.217,z+.151);
 cam.lookAt(9.473,1.163,z+.646);
 cam.fov=lim(2*Math.atan(Math.max(.758,.694/Math.max(.34,cam.aspect)))/rad*(fov/89),31,126)
}

;// The window-side induction ring in service.js is 30 cm across.
const chefRing=[11.205,.928,1.123];
function chefProps(){
 const root=new T.Group(),apron=new T.Group(),up=new V3(0,1,0);
 const hues=new Map(),sphere=new T.SphereGeometry(1,16,11),cube=new T.BoxGeometry();
 const steel='#b4bab9',gold='#efb65f',ink='#252c3b',wood='#91502b',rim='#d2d2c7';
 function group(g){
  const o=new T.Group();g.add(o);return o
 }
 function part(g,geo,c,x=0,y=0,z=0){
  if(!hues.has(c)){
   const metal=c===steel||c===gold||c===rim;
   hues.set(c,new T.MeshPhongMaterial({color:c,side:T.DoubleSide,shininess:metal?67:21,specular:metal?0x888789:0x24221b}))
  }
  const m=new T.Mesh(geo,hues.get(c));g.add(m);m.position.set(x,y,z);return m
 }
 function oval(g,c,x,y,z,a,b,d){
  const o=part(g,sphere,c,x,y,z);o.scale.set(a,b,d);return o
 }
 function lathe(g,c,rows){
  return part(g,new T.LatheGeometry(rows.map(([r,h])=>new T.Vector2(r,h)),52),c)
 }
 function ring(g,c,r,b,y){
  const o=part(g,new T.TorusGeometry(r,b,7,50),c,0,y,0);o.rotation.x=PI/2;return o
 }
 function rod(g,c,a,b,r,r1=r){
  const p=new V3(...a),q=new V3(...b);
  const o=part(g,new T.CylinderGeometry(r1,r,p.distanceTo(q),15),c);
  o.position.lerpVectors(p,q,.5);o.quaternion.setFromUnitVectors(up,q.sub(p).normalize());return o
 }
 function arc(g,c,points,r){
  const path=new T.CatmullRomCurve3(points.map(p=>new V3(...p)));
  return part(g,new T.TubeGeometry(path,18,r,7,false),c)
 }
 // Curved cloth bib and skirt. The whole apron follows the father's spine.
 const cloth='#354f67',thread='#f2cf8c';
 const rows=[[-.238,.211,.163],[-.07,.19,.153],[.038,.177,.144],[.169,.17,.136],[.24,.131,.134],[.331,.102,.14],[.423,.109,.146]];
 const clothPoint=([y,w,d],u)=>[w*Math.sin(u),y,d*Math.cos(.87*u)+.004*Math.sin(7*u)];
 const p=[],idx=[];
 for(const [j,row] of rows.entries()){
  const arcSpan=j<4?1.37:j===4?1.07:1;
  for(let i=0;i<=26;i++){
   const n=p.length/3;p.push(...clothPoint(row,arcSpan*(i/13-1)));
   if(j&&i)idx.push(n-28,n-27,n-1,n-1,n-27,n)
  }
 }
 const sheet=new T.BufferGeometry();sheet.setAttribute('position',new T.Float32BufferAttribute(p,3));
 sheet.setIndex(idx);sheet.computeVertexNormals();part(apron,sheet,cloth);
 for(const side of [-1,1]){
  arc(apron,cloth,[[side*.08,.405,.099],[side*.086,.48,.122],[side*.078,.55,.083],[side*.064,.575,.005],[side*.051,.561,-.065]],.013);
  oval(apron,gold,side*.08,.411,.115,.008,.008,.006)
 }
 for(const y of [.152,.167])arc(apron,thread,Array.from({length:20},(_,i)=>clothPoint([y,.174,.14],(i-9.5)/7)),.002);
 oval(apron,'#ffbf5f',0,.332,.144,.033,.033,.006);
 oval(apron,'#fef3d9',0,.329,.15,.056,.005,.004).rotation.z=.41;
 oval(apron,thread,.04,.372,.14,.006,.006,.004);
 // The skillet and the enamel casserole share the same centre, but only
 // the active vessel and its utensil are drawn.
 function vessel(soup){
  const set=group(root),pan=group(set),tool=group(set),food=[],bubbles=[];
  const red='#cb4730';
  if(soup){
   lathe(pan,red,[[0,0],[.099,0],[.119,.014],[.129,.044],[.134,.143],[.128,.145],[.121,.063],[0,.058]]);
   ring(pan,rim,.132,.005,.145);
   lathe(pan,'#fff0ca',[[.123,.069],[.128,.144]]);
   for(const s of [-1,1]){
    arc(pan,red,[[s*.123,.114,-.034],[s*.17,.12,-.033],[s*.177,.122,0],[s*.17,.12,.033],[s*.123,.114,.034]],.01);
    rod(pan,ink,[s*.177,.122,-.024],[s*.177,.122,.024],.012)
   }
   const liquid=lathe(pan,'#ec9d46',[[0,.109],[.118,.109],[.128,.112]]);
   liquid.material.shininess=57;
   ring(pan,'#fad883',.122,.0028,.112);
   for(let j=0;j<17;j++)bubbles.push(oval(pan,'#ffe5a2',0,.11,0,1,1,1));
   lathe(tool,steel,[[0,-.012],[.017,-.009],[.032,.002],[.04,.018],[.04,.022],[.037,.021],[.03,.006],[0,-.008]]);
   lathe(tool,'#f7b960',[[0,.016],[.038,.017]]);
   oval(tool,'#f9e3a0',.008,.018,0,.013,.011,.013)
  }else{
   lathe(pan,ink,[[0,0],[.083,0],[.114,.019],[.144,.052],[.164,.09],[.158,.091],[.137,.056],[.106,.024],[.079,.01],[0,.01]]);
   ring(pan,steel,.162,.0035,.09);ring(pan,'#535867',.124,.002,.032);
   rod(pan,steel,[-.14,.077,-.04],[-.203,.094,-.058],.017,.015);
   rod(pan,wood,[-.19,.091,-.055],[-.383,.142,-.111],.023,.027);
   rod(pan,gold,[-.196,.092,-.056],[-.21,.096,-.06],.024);
   rod(pan,ink,[-.37,.139,-.107],[-.388,.144,-.112],.028);
   oval(tool,'#c18045',0,0,0,.044,.01,.063);
   for(const x of [-.02,0,.02])oval(tool,'#814620',x,.008,-.011,.002,.002,.026)
  }
  rod(tool,soup?steel:'#b6743d',[0,.006,.027],[0,.23,.007],.008,.01);
  rod(tool,wood,[0,.215,.009],[0,.417,0],.014,.018);
  rod(tool,gold,[0,.217,.009],[0,.232,.008],.015);
  oval(tool,wood,0,.417,0,.018,.011,.018);
  // Golden egg, tomato, mushrooms, carrot florets, greens and spring onion.
  for(let n=0;n<(soup?16:30);n++){
   const o=group(pan),k=n%6;
   if(k===0){
    rod(o,'#f58027',[0,-.006,0],[0,.005,0],.017);
    for(let i=0;i<5;i++)oval(o,'#ff8f32',.014*Math.cos(2*i*PI/5),0,.014*Math.sin(2*i*PI/5),.009,.006,.009);
    oval(o,'#ffc152',0,.006,0,.008,.002,.008)
   }else if(k===1){
    oval(o,'#9b5433',0,0,0,.022,.013,.019);
    for(const a of [-.76,.76])oval(o,'#ffe3a9',0,.012,0,.002,.0015,.012).rotation.y=a
   }else if(k===2){
    oval(o,'#94b638',0,0,0,.031,.008,.011);
    oval(o,'#4b973e',.01,.005,0,.022,.008,.014).rotation.z=.31
   }else if(k===3){
    oval(o,'#ef4832',0,0,0,.022,.014,.022);
    oval(o,'#ff8e39',0,.011,0,.018,.005,.017)
   }else if(k===4){
    if(soup)part(o,cube,'#fff3c6').scale.set(.029,.019,.028);
    else for(let s=-1;s<=1;s++)oval(o,s?'#ffd450':'#fff098',s*.012,0,.006*s*s,.016,.011,.016)
   }else if(soup){
    rod(o,'#f3ad37',[0,-.005,0],[0,.004,0],.019);
    for(let i=0;i<10;i++)oval(o,'#ffdc52',.017*Math.cos(i*PI/5),.003,.017*Math.sin(i*PI/5),.005,.006,.005);
    oval(o,'#fff1b1',0,.005,0,.012,.002,.012)
   }else ring(o,'#84bb3b',.009,.0037,0);
   food.push(o)
  }
  return {set,pan,tool,food,bubbles}
 }
 const soup=vessel(true),fry=vessel(false),steam=[];
 for(let i=0;i<8;i++){
  const wisp=arc(root,'#fff5e3',[[0,0,0],[.008,.034,0],[-.007,.067,0],[0,.105,0]],.006);
  wisp.material=new T.MeshBasicMaterial({color:0xfffbeb,transparent:true,depthWrite:false,opacity:0});
  steam.push(wisp)
 }
 root.name='厨房 · 爸爸掌勺';scene.add(root);
 return {root,apron,soup,fry,steam}
}
function startChef(){
 if(!life.chef)life.chef=chefProps();
 const c=life.chef;c.root.visible=true;
 life.actors.dad.root.getObjectByName('spine').add(c.apron);
 life.chefStart=performance.now()
}
function endChef(){
 const c=life.chef;
 if(c){c.root.visible=false;c.apron.removeFromParent()}
 for(const role of ['dad','mom']){
  const a=life.actors[role];a.root.position.set(...FAMILY_HOME[role]);a.root.rotation.y=FAMILY_HOME[role][3]
 }
}
function poseChef(t){
 const c=life.chef;if(!c)return;
 const {dad,mom,girl}=life.actors,soup=life.outing==='soup',active=soup?c.soup:c.fry;
 const {sin,cos}=Math,point=(...args)=>new V3(...args);
 const {pan,tool,food,bubbles}=active,elapsed=lim((t-life.chefStart)*.001,0,5.6);
 const a=elapsed*PI*2,beat=elapsed%1.85;
 const toss=soup?0:lim((beat-.661)/.575,0,1);
 const flip=sin(toss*PI)**2;
 const scoop=soup?sin(PI*lim((elapsed-3.442)/1.939,0,1))**2:0;
 const smile=sin(PI*lim((elapsed-4.314)/1.286,0,1))**2;
 c.soup.set.visible=soup;c.fry.set.visible=!soup;
 life.shadow.visible=false;
 dad.root.visible=mom.root.visible=girl.root.visible=true;
 mom.root.position.set(...FAMILY_HOME.mom);mom.root.rotation.y=FAMILY_HOME.mom[3];
 mom.pose({time:elapsed,sit:1,still:true});
 girl.root.position.set(9.963,.006,2.038);girl.root.rotation.y=1.88;
 girl.pose({time:elapsed+.82});
 girl.root.getObjectByName('head').rotation.x=-.358-.067*flip;
 dad.root.position.set(10.62,.005,1.271);
 dad.root.rotation.y=1.851;
 dad.pose({time:elapsed+.27,still:!!life.snapshot});
 const spine=dad.root.getObjectByName('spine'),face=dad.root.getObjectByName('head');
 spine.rotation.set(.127+.026*sin(a*.57)-.055*flip,.047*sin(a*.62),.017*cos(a*.62),'YXZ');
 const glance=life.snapshot?1:smile;
 face.quaternion.setFromEuler(new T.Euler(.253-.154*flip-.109*scoop-.565*glance,.423+.074*sin(a*.637)+.582*glance,-.053-.042*glance,'YXZ'));
 // Throw the pan up, roll the lip, then settle it back on the ring.
 pan.position.set(...chefRing);
 pan.position.y+=.074*flip;pan.position.x-=.048*flip;
 pan.rotation.z=.283*sin(2*PI*toss)*flip;
 for(let j=0;j<food.length;j++){
  const o=food[j],r=(soup?.101:.124)*Math.sqrt((j+.35)/food.length);
  const phase=j*2.39996+elapsed*(soup?1.19:1.38)+.24*sin(a+j);
  if(soup){
   o.position.set(r*cos(phase),.109+.0016*sin(a*2.2+j),r*sin(phase));
   o.rotation.set(.075*cos(a+j),phase,.087*sin(a*1.3+j))
  }else{
   // Small pieces leave the bowl at different instants. Their vertical
   // offset is a ballistic arc with a short, staggered catch.
   const flight=.344+.012*(j%8),s=lim((beat-.741-.008*(j%5))/flight,0,1);
   const h=4.905*flight*flight*s*(1-s);
   o.position.set(r*cos(phase)+h*.154,.037+.022*(r/.124)**4+h+.006*sin(j*13),r*sin(phase));
   o.rotation.set(.106*sin(a+j)+s*PI*2,phase,.162*cos(a+j)+s*PI*2)
  }
 }
 for(let j=0;j<bubbles.length;j++){
  const o=bubbles[j],v=(elapsed*1.93+j*.618034)%1;
  o.position.set(.112*cos(j*2.44),.11+.012*v,.112*sin(j*2.44));
  o.scale.setScalar(.0067*sin(v*PI))
 }
 for(let j=0;j<c.steam.length;j++){
  const o=c.steam[j],v=(elapsed*.776+j*.313)%1;
  o.position.set(chefRing[0]+.069*cos(2.4*j)+.026*sin(a*.53+j),pan.position.y+(soup?.137:.078)+v*.214,chefRing[2]+.054*sin(j*3.8));
  o.rotation.y=j*2.2+sin(a*.37+j);
  o.scale.set(1+.64*v,.49+.64*v,1);
  o.material.opacity=(soup?.199:.124)*sin(PI*v)**2
 }
 // Both wrists follow their actual props, including the rise of the wok.
 const turn=a*(soup?.65:.93);
 const lift=soup?0:sin(PI*lim((beat-.41)/1.113,0,1))**2;
 const radius=soup?.072:.078;
 const offset=soup?.101+.115*scoop:.043+.137*lift;
 const blade=pan.localToWorld(point(radius*cos(turn)-.085*lift,offset,radius*sin(turn)+.103*lift));
 const direction=point(-.684-.066*sin(turn),.717+.059*scoop,.391+.076*cos(turn)).normalize();
 tool.position.copy(blade);tool.quaternion.setFromUnitVectors(point(0,1,0),direction);
 const rightGrip=tool.localToWorld(point(0,.344,0));
 const leftGrip=pan.localToWorld(soup?point(-.179,.124,0):point(-.319,.127,-.093));
 watchArm(dad,-1,rightGrip.sub(point(.041,-.022,-.014)),point(-.74,-1,-.341),[.428,.163,-.47]);
 watchArm(dad,1,leftGrip.sub(point(.049,.007,.005)),point(.653,-1,-.36),[-.016,-.214,.311]);
 if(elapsed<5.6)draw()
}
function chefCamera(){
 const angle=lim(life.angle||0,-.24,.24);
 cam.position.set(10.853+.668*angle,1.685-.24*angle,.105+.6*angle*angle);
 cam.lookAt(10.773+.174*angle,1.365,1.22);
 const fitWidth=.61-.253*Math.min(angle,0);
 cam.fov=lim(2*Math.atan(Math.max(.687,fitWidth/Math.max(.315,cam.aspect)))/rad*(fov/89),22,122)
}

;// The chopping board belongs to the existing counter. Its top is our local Y=0.
function startPrep(){
 if(!life.prep){
  const group=new T.Group(),chop=new T.Group(),salad=new T.Group();
  group.name='厨房小帮手';group.position.set(9.966,.93,.429);group.add(chop,salad);scene.add(group);
  const {sin,cos}=Math,tau=2*PI,unit=new T.SphereGeometry(1,10,7),tube=new T.CylinderGeometry(1,1,1,20);
  const block=new T.BoxGeometry(),material=new T.MeshLambertMaterial({vertexColors:true});
  const p=[],n=[],c=[],ix=[],v=new V3(),mat=new T.Matrix4(),norm=new T.Matrix3(),color=new T.Color();
  // Bake one small vertex-coloured mesh for each independently moving piece.
  function part(geo,col,x,y,z,w,h,d,ry=0,rz=0){
   const k=p.length/3,pos=geo.attributes.position,nor=geo.attributes.normal;
   mat.compose(v.set(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(0,ry,rz,'YXZ')),new V3(w,h,d));
   norm.getNormalMatrix(mat);color.set(col);
   for(let i=0;i<pos.count;i++){
    v.fromBufferAttribute(pos,i).applyMatrix4(mat);p.push(v.x,v.y,v.z);
    v.fromBufferAttribute(nor,i).applyNormalMatrix(norm);n.push(v.x,v.y,v.z);
    c.push(color.r,color.g,color.b)
   }
   for(const j of geo.index.array)ix.push(k+j)
  }
  function bake(o){
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(p,3));
   g.setAttribute('normal',new T.Float32BufferAttribute(n,3));
   g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);
   p.length=n.length=c.length=ix.length=0;
   const m=new T.Mesh(g,material);m.receiveShadow=true;o.add(m);return m
  }
  function tomato(x,y,z){
   part(unit,'#f83b1d',x,y,z,.026,.025,.025);
   part(unit,'#ffb085',x+.009,y+.018,z-.014,.006,.003,.003);
   for(let i=0;i<3;i++)part(unit,'#518d36',x,y+.024,z,.016,.002,.004,PI*i/3)
  }
  // A few spare tomatoes and carrot blossoms at the end of the board.
  const carrot='#ff7c22',honey='#ffcc4a',skin='#348338',mint='#8ec541',flesh='#d4ec84';
  for(let j=0;j<3;j++){
   tomato(-.267+.032*j,.026,-.048-.046*(j%2));
   for(let i=0;i<5;i++){
    const a=i*tau/5;
    part(unit,carrot,-.27+.035*j+.017*cos(a),.007+j*.008,.047+j*.013+.017*sin(a),.017,.007,.015)
   }
   part(tube,honey,-.27+.035*j,.007+j*.008,.047+j*.013,.012,.015,.012)
  }
  bake(group);
  function coin(x,y,z,r,tilt){
   part(tube,skin,x,y,z,r,.017,r,0,tilt);
   const u=cos(tilt),v=sin(tilt);
   part(tube,flesh,x-v*.0086,y+u*.0086,z,r*.88,.001,r*.88,0,tilt);
   for(let i=0;i<3;i++){
    const a=i*tau/3;
    part(unit,'#fff5ac',x-v*.009+u*r*.32*cos(a),y+u*.009+v*r*.32*cos(a),z+r*.32*sin(a),.006,.0013,.004,0,tilt)
   }
  }
  part(tube,skin,.5,0,0,.039,1,.039,0,-PI/2);
  for(let i=0;i<9;i++){
   const a=i*tau/9;
   part(tube,'#60ad3c',.5,.036*cos(a),.036*sin(a),.004,1,.004,0,-PI/2)
  }
  const cucumber=bake(chop);cucumber.position.set(-.159,.039,.05);
  part(unit,skin,-.159,.039,.05,.023,.039,.039);
  bake(chop);
  coin(0,0,0,.039,0);
  const piece=bake(chop),slices=[piece];
  for(let i=1;i<7;i++){const m=piece.clone();slices.push(m);chop.add(m)}
  // Satin steel, bright cutting edge, riveted walnut handle.
  part(block,'#9eafbf',0,.039,-.031,.006,.071,.194);
  part(block,'#ecf5ff',0,.005,-.031,.004,.009,.194);
  part(block,'#dfedf3',0,.072,-.031,.008,.004,.194);
  part(block,'#d7af64',0,.062,.074,.022,.026,.02);
  part(unit,'#5e3627',0,.062,.144,.017,.019,.078);
  for(let j=0;j<2;j++)part(tube,'#f8ce81',0,.062,.118+.05*j,.0036,.033,.0036,0,PI/2);
  const knife=bake(chop);
  // The inside and outside of the ceramic bowl share a continuous profile.
  const rim=[[.072,0],[.076,.011],[.113,.025],[.14,.051],[.161,.086],[.171,.116],[.173,.127],[.17,.132],[.162,.131],[.155,.105],[.107,.05],[0,.034]];
  for(let j=1;j<rim.length;j++){
   const g=new T.LatheGeometry(rim.slice(j-1,j+1).map(a=>new T.Vector2(a[0],a[1])),36);
   part(g,j<2||j===6?'#255e70':j===7?'#f3b24b':j<6?'#65b5b2':'#fff4de',0,0,.031,1,1,1)
  }
  for(let i=0;i<24;i++){
   const a=i*tau/24;
   part(unit,'#fff4de',.156*cos(a),.077,.031+.156*sin(a),.006,.011,.006)
  }
  bake(salad);
  part(unit,skin,0,.098,0,.149,.045,.149);
  for(let j=0;j<21;j++){
   const a=j*2.4,q=Math.sqrt((j+1)/21),x=.124*q*cos(a),z=.124*q*sin(a),y=.147-.016*q;
   for(let i=-1;i<=1;i++)part(unit,[mint,'#acd64a','#5fa636'][j%3],x+.012*i,y,z+.011*i,.04,.012,.019,-a+i*.3,.42);
   if(j%5===1)tomato(x,y+.019,z);
   else if(j%5===2)coin(x,y+.021,z,.032,.31*sin(j));
   else part(unit,j%2?carrot:honey,x,y+.019,z,.026,.009,.009,a,.25)
  }
  const leaves=bake(salad);leaves.position.z=.031;
  part(unit,'#b47940',0,0,0,.041,.052,.012,0,.2);
  part(tube,'#da9854',0,.138,0,.012,.216,.012);
  part(unit,'#e0a356',0,.246,0,.012,.012,.012);
  const spoon=bake(salad);
  tomato(.019,.03,0);
  part(unit,mint,-.012,.024,0,.032,.011,.021,0,.32);
  part(unit,honey,0,.021,-.015,.01,.009,.015);
  const scoop=bake(salad);
  life.prep={group,chop,salad,cucumber,slices,knife,leaves,spoon,scoop}
 }
 const q=life.prep;
 q.group.visible=true;q.chop.visible=life.outing==='chop';q.salad.visible=!q.chop.visible;
 q.saved=Object.values(life.actors).map(({root})=>[root,root.position.clone(),root.quaternion.clone(),root.visible])
}
function endPrep(){
 const q=life.prep;if(!q||!q.group.visible)return;
 q.group.visible=false;
 q.saved.forEach(([o,p,r,v])=>{o.position.copy(p);o.quaternion.copy(r);o.visible=v})
}
function posePrep(t){
 const q=life.prep,{mom,girl,dad}=life.actors,{cos,sin}=Math;
 const ms=lim(t-life.prepStart,0,4000),u=lim((ms-110)/3100,0,1);
 const smooth=x=>x*x*(3-2*x),turn=smooth(lim((ms-3190)/810,0,1)),mixing=q.salad.visible;
 const tool=new V3(),hold=new V3();
 let pulse;
 if(mixing){
  const a=PI*6*(u-.034*sin(2*PI*u)),lift=Math.pow(.5-.5*cos(a),3);
  pulse=sin(a);
  q.leaves.rotation.y=-a*.27;
  q.leaves.position.y=.004*lift;
  q.spoon.position.set(.088*cos(a),.104+.089*lift,.031+.091*sin(a));
  q.spoon.rotation.set(.51+.11*cos(a),.15*sin(a),-.48+.23*cos(a),'ZXY');
  tool.set(0,.191,0).applyQuaternion(q.spoon.quaternion).add(q.spoon.position);
  tool.z+=.048;tool.y+=.004;
  q.scoop.position.copy(q.spoon.position);q.scoop.position.y+=.018*lift;q.scoop.rotation.y=-a;
  hold.set(-.154,.116,.146)
 }else{
  const phase=u*6.68,n=Math.min(6,Math.floor(phase+.28));
  const lift=(.5+.5*cos(2*PI*(Math.min(phase,6.22)-.22)))*(1-smooth(lim((ms-3000)/240,0,1)));
  pulse=1-lift;
  const shift=Math.min(5,Math.floor(phase)+smooth(lim((phase%1-.79)/.21,0,1)));
  q.knife.position.set(.139-.018*shift,.001+.112*lift,.05+.013*lift);
  q.knife.rotation.x=-.13*lift;
  tool.set(0,.066,.19).applyQuaternion(q.knife.quaternion).add(q.knife.position);
  hold.set(-.091,.099,.111);
  q.cucumber.scale.x=.316-.018*n;
  q.slices.forEach((m,i)=>{
   m.visible=i<=n;if(!m.visible)return;
   const h=lim((phase-i-.72)/.96,0,1),b=smooth(h);
   m.rotation.z=-PI/2+b*.93;
   m.rotation.y=.12*sin(i*5)*b;
   m.position.set(.148-.018*i+b*(.12-.01*i),.039-.009*b+.012*sin(h*PI),.05+b*(-.073+.016*i))
  })
 }
 life.shadow.visible=false;
 const hp=FAMILY_HOME.dad;
 dad.root.visible=true;dad.root.position.set(hp[0],hp[1],hp[2]);dad.root.rotation.set(0,hp[3],0);
 dad.pose({sit:1,book:1,time:0,still:true});
 girl.root.visible=true;girl.root.position.set(9.39,0,1.015);girl.root.rotation.set(0,2.48,0);
 girl.pose({time:ms*.001,still:ms===4000});
 girl.root.getObjectByName('spine').rotation.x=.086+.012*pulse;
 girl.root.getObjectByName('head').rotation.set(-.02-.54*turn+.039*pulse,-.156-.59*turn,.096*turn);
 mom.root.visible=true;mom.root.position.set(9.966,0,.946);mom.root.rotation.set(0,PI,0);
 mom.pose({time:ms*.001+.62,still:ms===4000});
 const body=mom.limbs[0].hand.parent;
 body.rotation.set(.179+.018*pulse-.055*turn,.117*turn,.017*pulse);
 mom.root.getObjectByName('head').rotation.set(.395-.133*turn,-.058+.90*turn,-.098*turn);
 body.updateWorldMatrix(true,false);
 const inv=body.matrixWorld.clone().invert(),down=new V3(0,-1,0);
 // Two-link arms keep the wrist on the handle throughout each stroke.
 for(const {s,hand,upper,lower,start} of mom.limbs){
  hand.position.copy(s<0?tool:hold).add(q.group.position).applyMatrix4(inv);
  hand.rotation.set(s<0?(mixing?-.04:-.16):.022,-s*(mixing?.42:.126),s<0?-.76:mixing?.75:.08,'YXZ');
  const a=.277,b=.246,dir=hand.position.clone().sub(start),d=Math.min(dir.length(),a+b-.0001);
  dir.normalize();hand.position.copy(start).addScaledVector(dir,d);
  const pole=new V3(s*.81,-1,-.49);
  pole.addScaledVector(dir,-pole.dot(dir)).normalize();
  const base=(a*a-b*b+d*d)/(2*d);
  lower.position.copy(start).addScaledVector(dir,base).addScaledVector(pole,Math.sqrt(Math.max(0,a*a-base*base)));
  upper.quaternion.setFromUnitVectors(down,lower.position.clone().sub(start).normalize());
  lower.quaternion.setFromUnitVectors(down,hand.position.clone().sub(lower.position).normalize())
 }
 if(ms<4000)draw()
}
function prepCamera(){
 const a=lim(life.angle||0,-.24,.24)-.335;
 cam.position.set(9.796+1.43*Math.sin(a),1.68,.728-1.43*Math.cos(a));
 cam.lookAt(9.796,1.22,.728);
 cam.fov=lim(2*Math.atan(Math.max(.51,.49/cam.aspect))/rad*(fov/89),27,119)
}

;// Assemble each rigid part into a single vertex-coloured mesh. The shelf
// desserts cost one draw call, even with the berries and wafer decorations.
function dessertMesh(make){
 const points=[],normals=[],colors=[],indices=[],hues=new Map();
 const sphere=new T.SphereGeometry(1,12,8),cube=new T.BoxGeometry();
 const cyl=new Map(),up=new V3(0,1,0),v=new V3(),m=new T.Matrix4(),normal=new T.Matrix3();
 function add(geo,c,x,y,z,w,h,d,q=new T.Quaternion()){
  if(!hues.has(c))hues.set(c,new T.Color(c));
  const color=hues.get(c),base=points.length/3;
  m.compose(new V3(x,y,z),q,new V3(w,h,d));normal.getNormalMatrix(m);
  const p=geo.attributes.position,n=geo.attributes.normal;
  for(let i=0;i<p.count;i++){
   v.fromBufferAttribute(p,i).applyMatrix4(m);points.push(v.x,v.y,v.z);
   v.fromBufferAttribute(n,i).applyNormalMatrix(normal);normals.push(v.x,v.y,v.z);
   colors.push(color.r,color.g,color.b)
  }
  for(const i of geo.index.array)indices.push(base+i)
 }
 function oval(c,x,y,z,w,h=w,d=w,a=0){
  add(sphere,c,x,y,z,w,h,d,new T.Quaternion().setFromAxisAngle(new V3(0,0,1),a))
 }
 function disk(c,x,y,z,r,h,r0=r){
  const k=r0/r;
  if(!cyl.has(k))cyl.set(k,new T.CylinderGeometry(1,k,1,28));
  add(cyl.get(k),c,x,y,z,r,h,r)
 }
 function stick(c,a,b,w,d=w){
  const v=new V3(...a),dir=new V3(...b).sub(v);v.addScaledVector(dir,.5);
  add(cube,c,v.x,v.y,v.z,w,dir.length(),d,new T.Quaternion().setFromUnitVectors(up,dir.normalize()))
 }
 const cream='#fff5d6',pink='#f68297',jam='#bf2541',crumb='#e4a260',mint='#71ccc1',gold='#ffbd52';
 function berry(x,y,z,r){
  oval('#e73749',x,y,z,r,r*1.22,r);
  for(let s of [-1,1])oval('#67a24c',x+s*r*.46,y+r*1.01,z,.69*r,.24*r,.42*r,s*.38);
  for(let s of [-1,0,1])oval(cream,x+s*r*.45,y+(s===0?-.3:.26)*r,z+r*(s===0?.97:.87),.088*r)
 }
 function scoop(x,y,z,r,hue){
  oval(hue,x,y,z,r);
  for(let i=0;i<9;i++){
   const a=i*2*PI/9;
   oval(hue,x+Math.sin(a)*r*.784,y-r*.4,z+Math.cos(a)*r*.784,r*.256,r*.23,r*.26)
  }
  for(let i=0;i<11;i++){
   const a=i*2.4,d=.7*(i%3+1)/3;
   oval([cream,jam,gold][i%3],x+r*Math.sin(a)*d,y+r*Math.sqrt(1-d*d),z+r*Math.cos(a)*d,r*.14,r*.052,r*.071,a)
  }
 }
 function cone(x,y,z,k){
  const disc=(c,h,r,w,b=r)=>disk(c,x,y+h*k,z,r*k,w*k,b*k);
  disc(crumb,-.059,.065,.17,.012);
  disc('#fbc983',.024,.069,.018);
  disc('#ba663c',.011,.066,.006);
  disc(mint,-.086,.039,.087,.013);
  disc(cream,-.045,.04,.009);
  oval(cream,x,y-.08*k,z+.03*k,.014*k,.014*k,.003*k);
  for(let i=0;i<12;i++){
   const a=PI*i/6;
   for(const s of [-1,1])stick('#ffe09c',
    [x+.037*k*Math.sin(a),y-.045*k,z+.037*k*Math.cos(a)],
    [x+.065*k*Math.sin(a+.61*s),y+.015*k,z+.065*k*Math.cos(a+.61*s)],.004*k)
  }
  scoop(x+.012*k,y+.054*k,z,.061*k,cream);
  scoop(x-.011*k,y+.113*k,z,.055*k,pink)
 }
 function plate(x,y,z,r){
  disk('#69b1b6',x,y+r*.04,z,r,.08*r,.785*r);
  disk('#fff8ef',x,y+r*.087,z,r*.936,.026*r)
 }
 function cake(x,y,z,r){
  for(const [c,h,d] of [[crumb,.115,.23],[cream,.3,.14],[jam,.402,.064],[crumb,.55,.232],[pink,.727,.13],[cream,.857,.13]]){
   disk(c,x,y+h*r,z,r,d*r)
  }
  for(let i=0;i<16;i++){
   const a=i*PI/8,dx=Math.sin(a),dz=Math.cos(a);
   oval(cream,x+dx*r*.943,y+.815*r,z+dz*r*.943,.108*r,(.16+.11*(i%2))*r,.108*r);
   if(i%2)berry(x+dx*.744*r,y+1.105*r,z+dz*.744*r,.165*r);
   else oval(cream,x+dx*.744*r,y+1.038*r,z+dz*.744*r,.174*r,.192*r,.174*r)
  }
  berry(x,y+r*1.117,z,r*.213)
 }
 make({oval,disk,stick,berry,cone,cake,scoop,plate,cream,jam,pink,crumb,mint,gold});
 const mesh=new T.BufferGeometry();
 for(const [name,a] of [['position',points],['normal',normals],['color',colors]])mesh.setAttribute(name,new T.Float32BufferAttribute(a,3));
 mesh.setIndex(indices);
 return new T.Mesh(mesh,new T.MeshLambertMaterial({vertexColors:true}))
}
function startTreats(){
 if(life.treats)return;
 const tray=life.treats=dessertMesh(({cone,cake,plate,disk,oval,scoop,mint,cream,gold})=>{
  plate(-.14,0,0,.094);cake(-.14,.0094,0,.08);
  // A little stand supports the cone. The mint sundae sits beside it.
  disk(mint,.089,.005,0,.051,.01);
  disk(mint,.089,.026,0,.014,.044);
  disk(cream,.089,.059,0,.029,.034,.013);
  cone(.089,.11,0,.722);
  disk(gold,.214,.005,0,.043,.01);
  disk(cream,.214,.029,0,.016,.04);
  disk('#f6939a',.214,.066,0,.054,.059,.024);
  disk(cream,.214,.094,0,.056,.009);
  scoop(.214,.122,0,.052,mint);
  oval('#c33f47',.214,.18,0,.014)
 });
 tray.position.set(11.058,1.398,2.355);tray.rotation.y=-PI/2;scene.add(tray)
}
function startSnack(){
 endSnack();startTreats();
 const girl=life.actors.girl,spine=girl.root.getObjectByName('spine'),head=girl.root.getObjectByName('head');
 const pastry=life.outing==='cake',props=new T.Group();
 spine.add(props);
 let plate,bite;
 if(pastry){
  plate=dessertMesh(({plate,cake})=>{plate(0,0,0,.114);cake(.012,.0114,0,.067)});
  bite=dessertMesh(({oval,cream,pink,crumb})=>{
   oval(crumb,0,.011,0,.024,.013,.018);
   oval(cream,0,.022,0,.023,.006,.017);
   oval(pink,.004,.03,0,.013,.007,.011)
  });
  props.add(plate)
 }
 const snack=pastry?dessertMesh(({oval,stick,mint,gold})=>{
  oval(gold,0,0,0,.034,.005,.023);
  stick(gold,[-.023,0,0],[-.206,0,0],.008,.012);
  oval(mint,-.166,0,0,.076,.013,.014)
 }):dessertMesh(({cone})=>cone(0,0,0,1));
 if(bite)snack.add(bite);
 props.add(snack);
 life.snack={spine,head,props,plate,bite,snack};
 for(const role of ['dad','mom']){
  const p=life.actors[role],home=FAMILY_HOME[role];
  p.root.visible=true;p.root.position.set(...home);p.root.rotation.y=home[3];
  p.pose({sit:1,close:1,book:role==='dad'?1:0,still:true})
 }
}
function endSnack(){
 if(!life.snack)return;
 const props=life.snack.props;
 props.removeFromParent();
 props.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});
 life.snack=null
}
function poseSnack(t){
 const girl=life.actors.girl,{head,plate,bite,snack}=life.snack;
 const sec=lim((t-life.snackStart)/1000,0,3.25);
 const step=(a,b)=>{const f=lim((sec-a)/(b-a),0,1);return f*f*(3-2*f)};
 const scoop=step(.06,.53)-step(.53,.92),eat=step(.58,1.31)-step(1.55,2.23);
 const enjoy=step(1.42,1.89)-step(2.48,3.15),happy=Math.sin(12*sec)*enjoy;
 const rt=girl.root;
 rt.visible=true;rt.position.set(9.925,.011,1.89);rt.rotation.y=-PI/2-.206;
 life.shadow.visible=true;life.shadow.position.set(9.925,.012,1.89);
 girl.pose({time:sec,still:sec>=3.25,sleep:enjoy});
 head.rotation.set(.068+.135*scoop-.08*enjoy+.032*happy,-.085-.07*eat+.096*scoop,.055+.123*enjoy+.037*happy);
 head.updateMatrix();
 const lip=new V3(0,.034,.091).applyMatrix4(head.matrix);
 if(plate){
  plate.position.set(.129,.197+.017*eat,.298);
  snack.rotation.set(0,.438+.245*eat,-.155+.396*eat,'YXZ');
  snack.position.set(-.081,.347,.29).lerp(new V3(.067,.276,.304),scoop)
    .lerp(lip.add(new V3(0,-.013,.018)),eat);
  bite.scale.setScalar(Math.max(.001,step(.462,.61)-step(1.29,1.5)));
  bite.visible=bite.scale.x>.01
 }else{
  snack.rotation.set(-.16-.114*eat,0,-.109-.105*eat);
  const touch=new V3(-.012,.132,-.047).applyQuaternion(snack.quaternion);
  snack.position.set(-.154,.29+.023*enjoy,.258).lerp(lip.sub(touch),eat)
 }
 snack.updateMatrix();
 const dir=new V3(),pole=new V3(),down=new V3(0,-1,0),v=new V3();
 for(const {s,upper,lower,hand,start} of girl.limbs){
  if(s<0){
   const grasp=plate?new V3(-.162,0,0):new V3(-.021,-.067,-.006);
   hand.rotation.set(-.332,.519,.158,'YXZ');
   hand.position.copy(grasp.applyMatrix4(snack.matrix)).sub(v.set(0,0,.064).applyQuaternion(hand.quaternion))
  }else if(plate){
   hand.rotation.set(-.046,-.282,PI,'YXZ');
   hand.position.copy(plate.position).add(v.set(.019,-.031,-.062))
  }else{
   hand.rotation.set(-.38-.43*enjoy,-.49,.036,'YXZ');
   hand.position.set(.194,.084,.127).lerp(v.set(.159,.38,.139),enjoy)
  }
  dir.subVectors(hand.position,start);
  const d=lim(dir.length(),.021,.41399),base=(.217**2-.197**2+d*d)/(2*d);
  dir.normalize();hand.position.copy(start).addScaledVector(dir,d);
  pole.set(s*.664,-.913,-.315);
  pole.addScaledVector(dir,-pole.dot(dir)).normalize();
  lower.position.copy(start).addScaledVector(dir,base).addScaledVector(pole,Math.sqrt(Math.max(0,.217**2-base*base)));
  upper.quaternion.setFromUnitVectors(down,v.subVectors(lower.position,start).normalize());
  lower.quaternion.setFromUnitVectors(down,v.subVectors(hand.position,lower.position).normalize())
 }
 if(sec<3.25)draw()
}
function snackCamera(){
 cam.position.set(8.938,1.065,1.702);
 cam.lookAt(9.87,.865,1.885);
 cam.fov=lim(2*Math.atan(Math.max(.474,.36/Math.max(.34,cam.aspect)))/rad*(fov/89),24,101)
}

;// Coordinates relative to the drain cover, directly under the aerator.
function startSink(){
 if(!life.sinkScene){
  const group=new T.Group(),{cos,sin}=Math,tau=PI*2;
  group.position.set(8.64,.917,.399);group.name='给小番茄洗澡';scene.add(group);
  const basic=(color,opacity=1)=>new T.MeshBasicMaterial({color,opacity,transparent:opacity<1,depthWrite:opacity===1});
  function put(o,g,m,x=0,y=0,z=0){
   const mesh=new T.Mesh(g,m);mesh.position.set(x,y,z);o.add(mesh);return mesh
  }
  // A slotted enamel strainer with rolled edges and a pair of loop handles.
  // Combine all the produce and the strainer into one draw call.
  const p=[],n=[],c=[],ix=[],pt=new V3(),m=new T.Matrix4(),normal=new T.Matrix3(),rgb=new T.Color();
  const unit=new T.SphereGeometry(1,12,8),ring=new T.TorusGeometry(1,.037,6,36);
  function part(g,color,x,y,z,w,h,d,ry=0,rz=0,rx=0){
   const k=p.length/3;
   m.compose(pt.set(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),new V3(w,h,d));
   normal.getNormalMatrix(m);rgb.set(color);
   const a=g.attributes;
   for(let i=0;i<a.position.count;i++){
    pt.fromBufferAttribute(a.position,i).applyMatrix4(m);p.push(pt.x,pt.y,pt.z);
    pt.fromBufferAttribute(a.normal,i).applyNormalMatrix(normal);n.push(pt.x,pt.y,pt.z);
    c.push(rgb.r,rgb.g,rgb.b)
   }
   for(const j of g.index.array)ix.push(j+k)
  }
  const mint='#5bbbb2',gold='#ecb057',cream='#fff4d6';
  const shell=[[.068,-.003],[.075,.008],[.105,.028],[.119,.053],[.124,.076],[.12,.08],[.115,.055],[.085,.024],[0,.014]];
  part(new T.LatheGeometry(shell.map(([r,y])=>new T.Vector2(r,y)),36),mint,0,0,0,1,1,1);
  part(ring,cream,0,.078,0,.125,.125,.125,0,0,PI/2);
  part(ring,gold,0,.066,0,.122,.122,.048,0,0,PI/2);
  for(let s of [-1,1]){
   part(ring,mint,.122*s,.074,0,.035,.043,.143,0,0,PI/2);
   part(unit,cream,.155*s,.074,0,.007,.006,.022)
  }
  for(let j=0;j<34;j++){
   const a=j*tau/34;
   part(unit,'#287873',.113*cos(a),.043,.113*sin(a),.002,.013,.003,-a,-.48);
   part(unit,'#318b83',.094*cos(a),.02,.094*sin(a),.003,.004,.003,-a,-.91)
  }
  const leaves=['#8cc834','#5fa525','#acd842','#64b52c'];
  part(unit,'#438f2f',0,.058,0,.11,.029,.11);
  for(let j=0;j<15;j++){
   const a=j*2.4,x=.082*cos(a),z=.082*sin(a),y=.078+.007*sin(j);
   for(let k=-1;k<=1;k++)part(unit,leaves[j%4],x-.013*k*sin(a),y,z+.013*k*cos(a),.038,.009,.018,-a,.42+.11*k);
   part(unit,'#cde775',x,y+.008,z,.029,.002,.003,-a,.4)
  }
  // Glossy tomatoes nestled in the leaves.
  for(let j=0;j<6;j++){
   const a=j*tau/5,r=j===5?0:.066,x=r*cos(a),z=r*sin(a),y=j===5?.1:.086;
   part(unit,j===3?'#ffad21':j===5?'#f93c1d':'#e5301f',x,y,z,.033,.031,.033);
   part(unit,'#ffb498',x-.015,y+.023,z+.015,.006,.003,.004,.21,.53);
   for(let k=0;k<5;k++){
    const b=k*tau/5+j;
    part(unit,'#33732e',x+.01*cos(b),y+.03,z+.01*sin(b),.012,.002,.004,-b,-.32)
   }
   part(unit,'#56982c',x,y+.034,z,.002,.007,.002,0,-.35)
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));
  g.setAttribute('normal',new T.Float32BufferAttribute(n,3));
  g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);
  const basket=put(group,g,new T.MeshLambertMaterial({vertexColors:true}));basket.receiveShadow=true;
  const shadow=put(group,unit,basic('#20455a',.24));shadow.scale.set(.104,.0011,.098);
  const pool=put(group,unit,basic('#57bdda',.27),0,-.0038,.023);
  pool.scale.set(.319,.004,.134);
  // Thin outer layer, bright inner thread and reflected stripe.
  const jet=new T.Group();group.add(jet);jet.position.y=.167;
  put(jet,new T.CylinderGeometry(.013,.008,1,14),basic('#70d8ff',.59),0,-.5,0);
  put(jet,new T.CylinderGeometry(.007,.003,1,8),basic('#d6f8ff',.72),0,-.5,0);
  put(jet,new T.CylinderGeometry(.0019,.0011,1,6),basic('#fcffff',.82),-.006,-.5,.006);
  const waves=[];
  for(let i=0;i<3;i++){
   const w=put(group,ring,basic('#bbf3ff',.6),0,.001+i*.0002,0);
   w.rotation.x=PI/2;waves.push(w)
  }
  const spray=new T.InstancedMesh(new T.SphereGeometry(1,6,4),basic('#c9fbff',.87),37);
  spray.frustumCulled=false;spray.instanceMatrix.setUsage(T.DynamicDrawUsage);group.add(spray);
  life.sinkScene={group,jet,pool,basket,shadow,waves,spray,matrix:new T.Matrix4()}
 }
 const q=life.sinkScene;
 q.group.visible=true;
 q.saved=Object.values(life.actors).map(({root})=>[root,root.visible]);
 q.saved.forEach(([o])=>{o.visible=false});life.shadow.visible=false
}
function endSink(){
 const q=life.sinkScene;if(!q||!q.group.visible)return;
 q.group.visible=false;q.saved.forEach(([o,visible])=>{o.visible=visible})
}
function poseSink(t){
 const {jet,pool,basket,shadow,waves,spray,matrix}=life.sinkScene,{sin,cos}=Math;
 const secs=Math.max(0,(t-life.sinkStart)*.001),w=(t-life.washStart)*.001;
 const smooth=x=>{x=lim(x,0,1);return x*x*(3-2*x)};
 const flow=smooth(secs/.18),wash=smooth(Math.min(w,4-w)/.8);
 const phase=(w-.8)*PI*2/1.2;
 const x=.194*(1-wash)+.047*cos(phase)*wash,z=.032*(1-wash)+.038*sin(phase)*wash;
 const d=Math.sqrt(x*x+z*z),over=smooth((.143-d)/.047),impact=over*(.105+.021*cos(phase*2));
 basket.position.set(x,.002+.006*wash,z);
 basket.rotation.set(.051*cos(phase)*wash,.25*sin(phase)*wash,-.053*sin(phase)*wash);
 shadow.position.set(x,-.004,z);
 jet.scale.set(flow,(.167-impact)*flow,flow);
 pool.visible=secs>.16;
 const hit=smooth((secs-.16)/.1);
 waves.forEach((m,i)=>{
  const u=(secs*1.34+i/3)%1,r=.013+.108*u;
  m.scale.set(r*1.18,r*.88,.027);m.material.opacity=(1-u)*.77*hit*(1-.72*over)
 });
 function drop(i,x,y,z,r,h){
  matrix.makeScale(r,h,r);matrix.setPosition(x,y,z);spray.setMatrixAt(i,matrix)
 }
 // Falling highlights accelerate. The smaller droplets rebound at a lower
 // speed in a short arc and fall back into the basin.
 for(let i=0;i<37;i++){
  const a=i*2.4,u=(secs*(2.1+.46*sin(i))+i*.618)%1;
  if(i<7){
   const r=.009-.003*u;
   drop(i,r*cos(a),.167-jet.scale.y*u*u,r*sin(a),.0017*flow,.008*flow)
  }else{
   const r=.008+u*(.063+.037*sin(i*6)),size=(.0026+.0015*cos(i*3))*hit*(1-u*.62);
   const y=impact*(1-.16*u)+.004+4*u*(1-u)*(.021+.016*cos(i*4));
   drop(i,r*cos(a),y,r*sin(a),size,size*(1+Math.abs(1-2*u)))
  }
 }
 spray.instanceMatrix.needsUpdate=true;draw()
}
function sinkCamera(){
 const a=lim(life.angle||0,-.24,.24)-.37;
 cam.position.set(8.682+.745*Math.sin(a),1.37,.37+.745*Math.cos(a));
 cam.lookAt(8.682,1.013,.37);
 cam.fov=lim(2*Math.atan(Math.max(.34,.447/cam.aspect))/rad*(fov/89),22,116)
}

;// The fixture meshes have been merged in world space. Rotate about the pin
// at the back of the seat, with the free end lifting towards the cistern.
function updateLids(t){
 for(const key of ['lidMain','lidGuest']){
  const z=(key==='lidMain'?4.2:2.9)+.283,y=.442;
  const a=-1.435*trackValue(key,t),c=Math.cos(a),s=Math.sin(a);
  for(const panel of pick(key)){
   panel.rotation.x=a;
   panel.position.set(0,y-y*c+z*s,z-y*s-z*c)
  }
 }
}
function lidCamera(){
 const z=life.shot==='lidMain'?4.2:2.9;
 cam.position.set(11.14,1.084,z+1.076);
 cam.lookAt(10.295,.466,z+.487);
 cam.fov=lim(2*Math.atan(Math.max(.514,.446/Math.max(.34,cam.aspect)))/rad*(fov/89),27,104)
}
function startSeat(){
 endSeat();
 const key=life.brushMain?'lidMain':'lidGuest',lid=life.tracks[key];
 const z=life.brushMain?4.2:2.9;
 const stool=new T.Group();
 const trim=life.brushMain?'#de9f6a':'#75bcb8';
 function part(y,r1,r2,h,color){
  const m=new T.Mesh(new T.CylinderGeometry(r1,r2,h,36),new T.MeshLambertMaterial({color}));
  m.position.y=y;m.scale.z=.575;stool.add(m)
 }
 // A child-sized footrest supports both slippers after sitting.
 part(.009,.223,.224,.018,trim);
 part(.108,.187,.22,.184,'#f7f0e2');
 part(.201,.206,.204,.019,trim);
 part(.215,.193,.196,.011,'#e4e3d3');
 stool.position.set(10.295,0,z+.853);scene.add(stool);
 life.seatRest={stool,z,wait:lid?Math.max(0,lid.since+lid.duration-life.seatStart):0};
}
function endSeat(){
 if(!life.seatRest)return;
 const {stool}=life.seatRest;stool.removeFromParent();
 for(const part of stool.children){part.geometry.dispose();part.material.dispose()}
 life.seatRest=null
}
function poseSeat(t){
 const girl=life.actors.girl,{z,wait}=life.seatRest;
 const u=lim((t-life.seatStart-wait)/1420,0,1),p=u*u*(3-2*u),lean=Math.sin(p*PI);
 girl.root.visible=true;life.shadow.visible=false;
 girl.root.rotation.y=0;
 girl.pose({sit:p,still:true});
 const spine=girl.root.getObjectByName('spine'),head=girl.root.getObjectByName('head');
 spine.rotation.x=.012+.341*lean+.031*p;
 head.rotation.set(.047+.092*lean,.12*p,.014*p);
 // Keep the feet planted while the pelvis moves back and down. The normal
 // seated pose points the slippers down, but this low rest keeps them flat.
 for(const {s,leg,knee,shoe} of girl.limbs){
  leg.rotation.z=s*.021;
  shoe.rotation.x=-leg.rotation.x-knee.rotation.x
 }
 const {leg,knee}=girl.limbs[0],a=leg.rotation.x,b=a+knee.rotation.x;
 const hip=spine.parent,scale=hip.parent.scale.y;
 const y=.2205+scale*(.077+Math.cos(.021)*(.345*Math.cos(a)+.333*Math.cos(b))-hip.position.y);
 const offset=scale*(.345*Math.sin(a)+.333*Math.sin(b));
 girl.root.position.set(10.295,y,z+.802+offset);
 if(u<1)draw()
}
function seatCamera(){
 const z=life.brushMain?4.2:2.9;
 cam.position.set(11.406,1.061,z+1.074);
 cam.lookAt(10.295,.713,z+.719);
 cam.fov=lim(2*Math.atan(Math.max(.805,.443/Math.max(.34,cam.aspect)))/rad*(fov/89),31,107)
}

;// Each little story has a different pattern in the sky. Read aloud only on
// request, with a local Chinese voice when one is installed on the device.
const starTales=[
 {points:[[0,.63],[.15,.32],[.29,.36],[.43,.2],[.6,.77],[.93,.63],[1,0],[.43,.2]],
 lines:[['dad','看，北斗七星连起来，像不像一把小勺子？'],['girl','这么大的勺子，能舀到银河里的牛奶吗？'],['dad','能呀。小熊每晚舀一勺，送给还没睡的小星星。'],['mom','怪不得你杯子里，也藏着一颗小星星。']]},
 {points:[[0,.1],[.24,.85],[.49,.34],[.74,.89],[1,.04]],
 lines:[['dad','那五颗星排成了 W，叫仙后座。'],['girl','爸爸，它也像一顶小皇冠！'],['dad','小公主把皇冠留在天上，好让妈妈夜里也能找到她。'],['mom','妈妈一抬头，就知道我的小公主在笑。']]},
 {points:[[.18,0],[.36,.53],[.5,.46],[.64,.39],[.86,.1],[.64,.39],[.83,.97],[.36,.53],[.19,.91]],
 lines:[['dad','中间排成一行的三颗星，是猎户的腰带。'],['girl','三颗手拉手，像我们一家人！'],['dad','那就约好，出差时爸爸看到它们，就给你们打电话。'],['mom','我和宝贝也在阳台，陪你看同一片天。']]}
];
function localReader(){
 try{
  if(window.speechSynthesis&&window.SpeechSynthesisUtterance)
   return window.speechSynthesis.getVoices().find(v=>v.localService&&/^zh([-_](CN|Hans)|$)/i.test(v.lang))
 }catch(e){}
 return null
}
function stopNarration(){
 if(life.utterance){
  try{window.speechSynthesis.cancel()}catch(e){}
  life.utterance=null
 }
}
function tellStars(){
 const [role,line]=starTales[life.storyIndex||0].lines[life.storyStep];
 life.speaker=role;life.starStart=performance.now();
 say(({dad:'爸爸',girl:'女儿',mom:'妈妈'})[role],line);
 stopNarration();
 const voice=life.readAloud&&localReader();
 if(voice)try{
  const u=new window.SpeechSynthesisUtterance(line);
  u.voice=voice;u.lang=voice.lang;u.rate=.92;u.pitch=role==='girl'?1.24:role==='dad'?.87:1.03;
  u.onend=u.onerror=()=>{if(life.utterance===u)life.utterance=null};
  life.utterance=u;window.speechSynthesis.speak(u)
 }catch(e){life.readAloud=false}
}
function newSkyArt(){
 const group=new T.Group();scene.add(group);
 const plane=(c,order)=>{
  const map=new T.CanvasTexture(c);
  map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=false;map.minFilter=T.LinearFilter;
  const mesh=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false}));
  mesh.renderOrder=order;group.add(mesh);return mesh
 };
 const sheet=document.createElement('canvas'),sky=plane(sheet,-82);
 const trail=document.createElement('canvas');trail.width=320;trail.height=26;
 const c=trail.getContext('2d');
 const tail=c.createLinearGradient(0,0,300,0);
 tail.addColorStop(0,'rgba(178,214,255,0)');tail.addColorStop(.88,'#ffeac188');tail.addColorStop(1,'#fff7e5');
 c.fillStyle=tail;c.beginPath();c.moveTo(0,13);c.lineTo(302,10);c.lineTo(302,16);c.fill();
 c.shadowColor='#ffd99f';c.shadowBlur=9;c.fillStyle='white';c.beginPath();c.arc(302,13,5.5,0,PI*2);c.fill();
 const comet=plane(trail,-81);comet.visible=false;
 return {group,sky,sheet,comet}
}
function paintStars(q,w,h,idx){
 const sheet=q.sheet;
 if(q.key&&sheet.width!==w||sheet.height!==h)q.sky.material.map.dispose();
 sheet.width=w;sheet.height=h;
 const c=sheet.getContext('2d'),m=Math.min(w,h);
 let seed=375;const rnd=()=>{seed=seed*16807%2147483647;return seed/2147483647};
 const g=c.createLinearGradient(0,0,0,h*.615);
 g.addColorStop(0,'#050e2a');g.addColorStop(.38,'#152b51');g.addColorStop(.69,'rgba(46,66,111,.79)');g.addColorStop(1,'rgba(85,74,122,0)');
 c.fillStyle=g;c.fillRect(0,0,w,h);
 const halo=(x,y,r,color)=>{
  const glow=c.createRadialGradient(x,y,0,x,y,r);
  glow.addColorStop(0,color);glow.addColorStop(1,'rgba(79,134,233,0)');
  c.fillStyle=glow;c.fillRect(x-r,y-r,2*r,2*r)
 };
 for(let i=0;i<46;i++){
  const x=rnd();halo(x*w,h*(.44-.35*x+.13*(rnd()-.5)),m*(.065+rnd()*.23),i%2?'#849adb12':'#d0aeff0c')
 }
 const star=(x,y,r,lit)=>{
  if(lit)halo(x,y,7*r,'#ffce827f');
  c.beginPath();c.arc(x,y,r,0,2*PI);c.fillStyle=lit?'#fff6cb':rnd()>.77?'#ffedcb':'#e2efff';c.fill();
  if(lit){
   c.beginPath();c.moveTo(x,y-r*3.1);c.lineTo(x+.49*r,y-.48*r);c.lineTo(x+2.6*r,y);c.lineTo(x+.49*r,y+.48*r);
   c.lineTo(x,y+r*3.1);c.lineTo(x-.49*r,y+.48*r);c.lineTo(x-2.6*r,y);c.lineTo(x-.49*r,y-.48*r);c.fill()
  }
 };
 for(let i=0;i<Math.ceil(w*h/2380);i++){
  const x=rnd()*w,y=rnd()*h*.51;
  c.globalAlpha=(.25+.75*rnd())*lim((.51-y/h)*8,0,1);
  star(x,y,.45+rnd()**4*1.34,false)
 }
 c.globalAlpha=1;
 const portrait=w/h<.88;
 const moonX=w*(portrait?.163:.294),moonY=h*(portrait?.281:.087),moonR=m*.04;
 halo(moonX,moonY,m*.176,'#f9d69464');
 c.fillStyle='#fff1c5';c.beginPath();c.arc(moonX,moonY,moonR,.14*PI,1.4*PI);
 c.bezierCurveTo(moonX-.29*moonR,moonY-.02*moonR,moonX+.39*moonR,moonY+.59*moonR,moonX+.906*moonR,moonY+.426*moonR);c.fill();
 const span=portrait?w*.383:m*.313;
 const pts=starTales[idx].points.map(([x,y])=>[w*(portrait?.704:.843)+(x-.5)*span,h*(portrait?.29:.164)+(y-.5)*span*.477]);
 c.lineWidth=Math.max(1,m*.00145);c.strokeStyle='rgba(255,223,165,.73)';c.beginPath();
 pts.forEach(([x,y],i)=>{if(!i||idx===2&&i===7)c.moveTo(x,y);else c.lineTo(x,y)});c.stroke();
 for(const [x,y] of pts)star(x,y,Math.max(2.68,m*.00399),true);
 q.sky.material.map.needsUpdate=true
}
function renderStarMap(t){
 const q=life.skyArt||(life.skyArt=newSkyArt()),d=9,hh=2*d*Math.tan(cam.fov*rad*.5),ww=hh*cam.aspect;
 const h=Math.min(1536,Math.round(1960/cam.aspect)),w=Math.round(h*cam.aspect),idx=life.storyIndex||0;
 const key=w+'_'+h+'_'+idx;
 if(q.key!==key){q.key=key;paintStars(q,w,h,idx)}
 q.group.visible=true;q.group.quaternion.copy(cam.quaternion);
 q.group.position.set(0,0,-d).applyQuaternion(cam.quaternion).add(cam.position);
 q.sky.scale.set(ww*1.075,hh,1);q.sky.position.x=life.angle*.14*ww;
 const u=(t-life.wishStart)/2100;
 q.comet.visible=u>=0&&u<=1;
 if(q.comet.visible){
  q.comet.position.set(ww*(.46-.99*u),hh*((cam.aspect<.9?.326:.44)-.178*u),.012);
  q.comet.scale.set(.304*ww,.025*ww,1);
  q.comet.rotation.z=PI+Math.atan2(.178*hh,.99*ww);
  q.comet.material.opacity=lim(5*Math.min(u,1-u),0,1);
  draw()
 }
}

;// Temporary family activities share the walker's room, exit and navigation controls.
const terraceMask=['frames','living','curtains3.65','curtains-0.75','library','high','low'];
const onTerrace=()=>life.outing==='watch'||life.outing==='tea';
const isPrep=()=>life.outing==='chop'||life.outing==='salad';
const isChef=()=>life.outing==='fry'||life.outing==='soup';
const isSnack=()=>life.outing==='ice'||life.outing==='cake';
const chefScene={enter:startChef,exit:endChef,pose:poseChef,camera:chefCamera};
const prepScene={enter:startPrep,exit:endPrep,pose:posePrep,camera:prepCamera};
const snackScene={enter:startSnack,exit:endSnack,pose:poseSnack,camera:snackCamera};
const outingModules={
 watch:{pose:poseNightwatch,camera:nightwatchCamera},
 tea:{enter:startTea,exit:endTea,pose:poseTea,camera:teaCamera},
 brush:{enter:startBrush,exit:endBrush,pose:poseBrush,camera:brushCamera},
 seat:{enter:startSeat,exit:endSeat,pose:poseSeat,camera:seatCamera},
 sink:{enter:startSink,exit:endSink,pose:poseSink,camera:sinkCamera},
 fry:chefScene,soup:chefScene,chop:prepScene,salad:prepScene,cake:snackScene,ice:snackScene
};
const kitchenWords={
 fry:['爸爸','听，青椒和胡萝卜在锅里跳舞呢。'],
 soup:['爸爸','玉米汤慢慢煲，等会儿给你盛一小碗。'],
 chop:['妈妈','小手放好，看妈妈把黄瓜切成小圆片。'],
 salad:['妈妈','红的、黄的、绿的，拌一碗彩虹沙拉！'],
 ice:['女儿','第一口是草莓味的！妈妈也尝一口。'],
 cake:['女儿','最上面的草莓，我们三个一起分！'],
 sink:['妈妈','把蔬菜洗干净，再一起做沙拉吧。']
};
function updateFixtures(t){
 updateLids(t);
 for(const o of pick('oldTea'))o.visible=life.outing!=='tea';
 for(const o of pick('oldBread'))o.visible=!isPrep();
 for(const o of pick('oldPan'))o.visible=!isChef()
}
function toggleLid(){
 const main=activeRoom==='主卫',id=main?'lidMain':'lidGuest';
 const move=()=>{
  life.follow=true;life.shot=id;
  tween(id,!life[id],740);familyActions();draw()
 };
 if(life.wet)approach(...Walk.baths[activeRoom].dry,move);else move()
}
function visitOuting(id){
 if(life.outing)leaveScene();
 // A shortcut from the sofa takes the same visitor to the balcony.
 if((id==='watch'||id==='tea')&&activeRoom!=='阳台'){
  const q=Walk.spots[3];pos.set(q[1],camHeight,q[2]);setRoom(true);arrived(3)
 }
 if((id==='brush'||id==='seat')&&life.wet){
  approach(...Walk.baths[activeRoom].dry,()=>startScene(id));return
 }
 startScene(id)
}
function startOuting(id){
 const time=performance.now();
 Object.assign(life,{outing:id,angle:0,brushMain:activeRoom==='主卫',seatStart:time,brushStart:time,rinseStart:-10000,
  sinkStart:time,washStart:-10000,prepStart:time,chefStart:time,snackStart:time,
  speaker:'dad',starStart:time,peekStart:time,peeking:false,sipStart:-10000,looking:false,wishStart:-10000});
 const {dad,mom,girl}=life.actors;
 dad.root.visible=mom.root.visible=false;girl.root.visible=true;life.shadow.visible=false;
 body.classList.add('details');body.classList.toggle('outside',onTerrace());
 if(onTerrace()){
  night=true;
  if(id==='watch'){life.storyStep=0;tellStars()}
  else say('妈妈','茶泡好啦。小星星，这杯热牛奶是你的。')
 }else if(id==='brush')say('女儿','小牙刷，转小圈，上上下下都刷到。');
 else if(kitchenWords[id]){
  if(isSnack()&&!life.treats)startTreats();
  // Keep the hot pan clear of the refrigerator and turn the hob off on exit.
  if(isChef()||life.hob){life.hob=isChef();delete life.tracks.hob}
  life.fridge=isSnack();delete life.tracks.fridge;
  say(...kitchenWords[id])
 }
 const module=outingModules[id];if(module.enter)module.enter()
}
function endOuting(){
 const module=outingModules[life.outing];
 if(module.exit)module.exit();
 if(isChef()){life.hob=false;delete life.tracks.hob}
 if(life.skyArt)life.skyArt.group.visible=false;
 clearTimeout(life.actionTimer);stopNarration();
 for(const [id,a] of Object.entries(life.actors)){
  a.root.visible=true;a.root.rotation.set(0,id==='girl'?life.facing:FAMILY_HOME[id][3],0);
  if(id!=='girl')a.root.position.set(...FAMILY_HOME[id])
 }
 life.outing='';body.classList.remove('outside');body.classList.remove('details')
}
function outingReturn(){
 if(onTerrace())return 'balcony';
 if(life.outing==='seat')return life.brushMain?'lidMain':'lidGuest';
 if(life.outing==='brush')return life.brushMain?'ensuite':'guestbath';
 return isSnack()?'fridge':'kitchen'
}
function outingHint(){
 const id=life.outing;
 if(id==='watch')return '点爸爸听故事　·　点望远镜看星星';
 if(id==='tea')return '点茶桌喝一口　·　拖动换角度';
 if(id==='brush')return '刷好牙，再用小杯子漱口';
 if(id==='seat')return '点起身，再合上马桶盖';
 if(id==='sink')return '点水池冲洗蔬菜';
 if(isSnack())return '点甜点再尝一口';
 return '点画面再做一次　·　拖动换角度'
}
function outingActions(add){
 const id=life.outing;
 let exit='回厨房';
 if(id==='watch'){
  add('tell',life.storyStep===3?'换个故事':'继续讲 '+(life.storyStep+1)+'/4','book');
  add('peek',life.peeking?'抬头看星星':'看望远镜','');
  add('wish','许个愿','');add('sky','找星座','');add('tea','坐下喝茶','');
  if(localReader())add('voice',life.readAloud?'关闭朗读':'朗读','');
  add('photo','合照','');exit='回阳台'
 }else if(id==='tea'){
  add('sip','喝一口','');add('gaze',life.looking?'聊聊天':'一起看星星','');
  add('wish','许个愿','');add('watch','爸爸讲星座','');add('photo','合照','');exit='起身'
 }else if(id==='brush'){
  if(life.rinseStart<0)add('rinse','漱口','');
  else if(performance.now()-life.rinseStart>=4100)add('againBrush','再刷一次','');
  exit='刷好了'
 }else if(id==='seat')exit='起身';
 else if(id==='sink'){add('wash','洗菜','');add('chop','切菜','');exit='关水龙头'}
 else if(isSnack()){
  add('repeat','吃一口','');
  if(id==='ice')add('cake','尝尝蛋糕','');else add('ice','吃冰淇淋','');
  exit='吃好了'
 }else{
  add('repeat',({fry:'翻炒一下',soup:'搅一搅',chop:'再切一次',salad:'再拌一拌'})[id],'');
  for(const [action,label] of [['chop','切菜'],['salad','妈妈拌沙拉'],['fry','爸爸炒菜'],['soup','煲汤']]){
   if(id!==action)add(action,label,'')
  }
 }
 add('finish',exit,'')
}
function outingAction(id){
 const t=performance.now();
 if(id==='rinse'){
  if(life.rinseStart>=0)return;
  life.rinseStart=t;
  say('女儿','咕噜咕噜……');
  life.actionTimer=setTimeout(()=>{if(life.outing==='brush'){say('女儿','刷好啦，牙齿亮晶晶！');familyActions()}},4160)
 }else if(id==='againBrush'){
  life.brushStart=t;life.rinseStart=-10000
 }else if(id==='tell'){
  if(++life.storyStep>3){life.storyStep=0;life.storyIndex=((life.storyIndex||0)+1)%starTales.length}
  tellStars()
 }else if(id==='voice'){
  life.readAloud=!life.readAloud;tellStars()
 }else if(id==='peek'){
  stopNarration();life.peeking=!life.peeking;life.starStart=life.peekStart=t;life.speaker='girl';
  say('女儿',life.peeking?'爸爸，我看见啦！小星星就在眼前。':'妈妈，快看那一闪一闪的星星！')
 }else if(id==='wish'){
  stopNarration();life.wishStart=life.starStart=t;life.speaker='girl';life.looking=true;life.peeking=false;
  say('女儿','我希望明年、后年，我们都能一起看星星。')
 }else if(id==='sip'){
  life.sipStart=t;life.looking=false;say('女儿','我的牛奶暖暖的，爸爸的茶好香呀。')
 }else if(id==='gaze'){
  life.looking=!life.looking;
  if(life.looking)say('爸爸','抬头看，天上也有一盏一盏小灯。');
  else say('妈妈','今天最开心的事，是我们仨坐在一起。')
 }else if(id==='wash'){life.washStart=t;say('妈妈','小番茄和生菜洗好啦，一起做沙拉吧。')}
 else if(id==='repeat'){
  if(isSnack())life.snackStart=t;
  if(isChef())life.chefStart=t;
  if(isPrep())life.prepStart=t
 }
 familyActions();draw()
}
function outingHit(ray){
 if(life.outing==='watch'){
  const hits=ray.intersectObjects(Object.values(life.actors).map(a=>a.root),true);
  let o=hits.length?hits[0].object:null;while(o&&!o.userData.role)o=o.parent;
  const who=o&&o.userData.role;
  if(who==='mom'){
   stopNarration();life.speaker='mom';life.starStart=performance.now();
   say('妈妈','再往爸爸怀里靠一点，妈妈帮你找最亮的那颗。');draw()
  }else if(who)doAction(who==='dad'?'tell':'wish');
  else if(ray.ray.intersectsBox(new T.Box3(new V3(5.768,.145,8.3),new V3(6.872,2.13,9.311))))doAction(life.peeking?'sky':'peek');
  else doAction('tell')
 }else if(life.outing==='tea')doAction('sip');
 else if(life.outing==='sink')doAction('wash');
 else if(isChef()||isPrep()||isSnack())doAction('repeat');
 else if(life.outing==='brush'&&life.rinseStart<0)doAction('rinse');
 return true
}

function init(){
 renderer=new T.WebGLRenderer({antialias:!mobile,alpha:true,powerPreference:'high-performance'});
 renderer.shadowMap.enabled=!mobile;renderer.shadowMap.type=T.PCFSoftShadowMap;
 renderer.shadowMap.autoUpdate=false;
 renderer.domElement.addEventListener('webglcontextlost',()=>recover('手机暂停了 3D 显示。可关掉其他标签页后重试。'));
 if(boot&&renderer.debug)renderer.debug.onShaderError=()=>recover('当前浏览器无法绘制 3D，请用系统浏览器打开。');
 canvas.append(renderer.domElement);
 scene=new T.Scene(); model=makeHome(T);scene.add(model);
 moveCamera=new T.PerspectiveCamera(60,1,.028,65);
 ortho=new T.OrthographicCamera(-8,8,6,-6,.05,75);
 const fake=document.createElement('canvas');fake.width=fake.height=128;
 const ctx=fake.getContext('2d'),pixels=ctx.createImageData(128,128);
 for(let i=0;i<16384;i++){
 let d=Math.pow(Math.pow((i%128-63.5)/64,4)+Math.pow((Math.floor(i/128)-63.5)/64,4),.25);
 pixels.data[i*4+3]=Math.floor(255*lim((1-d)*2.1,0,1)**1.55)
 }
 ctx.putImageData(pixels,0,0);
 const mask=new T.CanvasTexture(fake);
 const matte=new Map();
 for(let obj of model.children){
 const layer=obj.userData.layer;
 if(layer==='ao'){
   let s=obj.userData.s;
   if(!shadows.has(s))shadows.set(s,new T.MeshBasicMaterial({map:mask,transparent:true,opacity:s,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));
   obj.material=shadows.get(s); continue
 }
 const name=obj.material.name;
 if(mobile&&name==='paint'&&obj.material.roughness>.6&&obj.material.metalness===0){
  const original=obj.material;
  if(!matte.has(original))matte.set(original,new T.MeshLambertMaterial({vertexColors:true,side:original.side,name:'paint'}));
  obj.material=matte.get(original)
 }
 if(!/^door(Main|Guest)/.test(layer)&&!['fridgeDoor','closetPanel','carouselTop','carouselBottom','storybook','tableDecor','oldTea','oldBread','oldPan','lidMain','lidGuest','hobOn','bathWater','bathFlow','rainMain','rainGuest','caps','ceiling','lintel'].includes(layer)){
  obj.updateMatrix();obj.matrixAutoUpdate=false;
  obj.geometry.computeBoundingBox();cullBoxes.push({object:obj,box:obj.geometry.boundingBox})
 }
 obj.castShadow=name!=='glass'&&name!=='warm'&&layer!=='ceiling'&&layer!=='lintel';
 obj.receiveShadow=name!=='glass';mats.add(obj.material)
 }
 ambient=new T.HemisphereLight(0xfffbf0,0xe0c7b3,1.85);scene.add(ambient);
 keyLight=new T.DirectionalLight(0xffedd6,1.8);keyLight.position.set(.25,11.2,9.83);keyLight.target.position.set(5.8,0,4.7);scene.add(keyLight,keyLight.target);keyLight.castShadow=true;
 Object.assign(keyLight.shadow.camera,{left:-8.2,right:8.2,top:8.2,bottom:-8.2,near:.4,far:28});keyLight.shadow.camera.updateProjectionMatrix();
 keyLight.shadow.mapSize.set(2048,2048);keyLight.shadow.normalBias=.011;keyLight.shadow.bias=-.00036;
 accentLight=new T.DirectionalLight(0xcbe1ff,.73);accentLight.position.set(7.3,4,-4.1);scene.add(accentLight);
 let pool=new T.PlaneGeometry(160,160);
 ground=new T.Mesh(pool,new T.ShadowMaterial({color:0x583b2a,opacity:.138}));ground.position.y=-.258;ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
 for(let i=0;i<6;i++){let item=new T.PointLight(0xffd49e,1,3.6,1.78);points.push(item);scene.add(item)}
 let skyMat=new T.MeshBasicMaterial({side:T.DoubleSide,depthWrite:false});
 for(let i=0;i<4;i++){
 const a=i*Math.PI/2,geo=new T.PlaneGeometry(42.2,14.067,1,24),p=geo.attributes.position;
 for(let j=0;j<p.count;j++){let y=p.getY(j);if(y<-2.42)p.setY(j,y-(y+2.42)**2*.38);if(y>3)p.setY(j,y+(y-3)**2)}
 const sky=new T.Mesh(geo,skyMat);
 sky.position.set(5.8+21*Math.sin(a),2.28,4.8+21*Math.cos(a));sky.rotation.y=a+Math.PI;
 sky.renderOrder=-100;scene.add(sky);outside.push(sky)
 }
 initFamily();
 const stars=[],colors=[];
 for(let j=1;j<=218;j++){
  const x=-.8+3.8*((j*.6180339887)%1),z=4.65+3.14*((j*.41421356)%1);
  if(j%3===0)stars.push(x,2.45+.285*Math.sin(j*7.37),4.45);
  else stars.push(x,2.727,z);
  colors.push(...(j%4?[.63,.79,1]:[1,.74,.32]))
 }
 const starGeo=new T.BufferGeometry();
 starGeo.setAttribute('position',new T.Float32BufferAttribute(stars,3));
 starGeo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 life.starGlow=new T.Points(starGeo,new T.PointsMaterial({size:.021,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
 life.starGlow.visible=false;scene.add(life.starGlow);
}
// Keep lighting usable if the city JPEG arrives late or cannot be retrieved.
function skyTexture(isNight){
 const existing=isNight?nightTexture:dayTexture;
 if(existing)return existing;
 const tex=new T.TextureLoader().load(isNight?NIGHT:DAY,()=>{
  if(inside&&night===isNight){updateSky();draw()}
 },undefined,()=>{if(isNight)nightTexture=null;else dayTexture=null});
 tex.colorSpace=T.SRGBColorSpace;
 if(isNight)nightTexture=tex;else dayTexture=tex;
 return tex
}
function updateSky(){
 outside.forEach(o=>{o.visible=inside});
 if(!inside)return;
 const mat=outside[0].material,tex=skyTexture(night),texture=tex.image?tex:null;
 if(mat.map!==texture){mat.map=texture;mat.needsUpdate=true}
 mat.color.set(texture?0xffffff:night?0x273752:0xe6f2fb)
}
function lights(){
 const n=night,shade=n?0xcbd9f4:0xfffdf6;
 ambient.color.set(shade);ambient.groundColor.set(n?0x8e7669:0xd1b8a5);ambient.intensity=inside?(n?1.33:1.78):(n?1.12:1.76);
 keyLight.color.set(n?0x9cbcff:0xffedd3);keyLight.intensity=inside?(n?.46:1.55):(n?1.02:2.01);
 accentLight.intensity=inside?(n?.24:.39):(n?.39:.82);
 ground.visible=!inside;
 for(let mat of mats)if(mat.name==='warm'||mat.name==='led')mat.emissiveIntensity=n?1.2:.2;
 const deskLights=[[4.21,1.47,6.01,1.13],[4.928,1.294,7.078,.615],[5.71,1.921,4.688,2.43],[5.56,2.152,7.745,.815,0x9dbbff],[3.959,1.929,5.57,.335,0xaed2ff],[6.521,2.11,8.29,.644,0xe9ecff]];
 let use=inside?deskLights:[[5.56,2.469,5.45,3.51],[6.06,1.63,1.58,2.61],[9.84,1.996,7.15,2.55],[1.54,2.277,6.236,2.266],[8.655,2.25,1.72,1.634],[6.61,2.026,8.429,.622,0xc9dafa]];
 if(current===5)use=[[.14,1.94,4.57,.585],[2.03,1.126,4.827,.575],[1.811,2.416,6.31,1.95],[1.6,1.958,7.695,.818,0x9bbdff],[3.97,1.48,6.14,.66],[1.894,1.63,5.54,.515]];
 life.starGlow.visible=life.stars&&inside&&night;
 if(life.starGlow.visible&&current===5){
  ambient.color.set(0x9bbaff);ambient.intensity=.83;keyLight.intensity=.27;
  use=[[.17,1.935,4.72,.48,0xffbd62],[2.54,2.1,5.34,.87,0x777bff],[1.14,2.48,6.12,2.26,0x6394ff],[-.39,1.56,5.6,.71,0x66cdff],[2.57,2.2,7.23,1.5,0xb88cff],[.01,2.19,7.45,.9,0x739aff]]
 }
 if(life.bedtime)use[4]=[.866,1.186,5.548,.54,0xffcb92];
 if(life.workshop){
  use[4]=[1.288,1.804,6.987,1.62,0xffdbb2];use[5]=[1.494,1.127,7.645,1.36,0xffe7ca]
 }
 if(current===6)use=[[11.18,1.13,5.91,.608],[11.15,1.123,8.068,.681],[8.92,1.176,8.813,.621],[9.84,2.265,7.473,1.933],[9.62,1.74,9.181,1.014,0xa9ceff]];
 if(current>=7)use=[[6.06,1.667,1.58,1.503],[8.6,2.38,1.513,1.997],[4.058,1.359,3.86,.68],[5.768,2.18,3.9,1.644],[10.642,2.286,2.06,1.45],[9.592,2.194,4.711,1.475]];
 if(current===9)use=[[1.765,2.46,3.267,2.17],[.733,2.254,3.175,.809],[.811,.977,3.184,.432],[1.90,2.27,2.541,1.312],[2.572,1.318,3.678,.247,0xf6d5bb]];
 if(current===10||current===11||current===13){
  const guest=current===10,z=guest?3.55:4.85,wet=guest?2.8:5.60;
  use=[[9.72,2.123,z,1.48],[11.16,2.22,z,1.52],[13.60,2.312,wet,2.12],[12.434,2.06,wet+.52,1.36],[12.85,2.287,wet-.74,1.51,0xe4edff],guest?[9.72,2.25,1.46,1.34]:[9.652,2.397,6.948,2.24]]
 }
 if(onTerrace()){
  const x=life.outing==='tea'?2.32:5.54;
  use=[[x+.55,2.41,7.35,2.17,0xffdcaf],[x-1.29,1.64,7.763,.79,0xffc495],[x+.36,2.19,9.68,1.71,0x85baff],[x+.39,.45,7.376,.32,0xffe9cc]]
 }
 if(isPrep())use.push([9.96,2.08,.18,.72,0xffefd5]);
 points.forEach((p,i)=>{const q=use[i];p.intensity=q?q[3]*(n?1:.51):0;if(!q)return;p.position.set(...q.slice(0,3));p.color.set(q[4]||0xffc183)});
 updateSky();
 for(let o of model.children){
  const cls=o.userData.layer;o.visible=cls==='ceiling'||cls==='lintel'?inside&&!onTerrace():cls!=='caps';
 }
 renderer.shadowMap.needsUpdate=true;
}
function markPlan(w,h){
 const panel=$('planLabels');panel.hidden=inside||gallery||current!==1;
 if(panel.hidden)return;
 const labels=[['主卧',6,9.76,7.35],['主卧内卫',11,10.65,4.876],['公卫',10,10.65,3.55],['厨房',8,9.654,1.42],['餐厅',7,6.136,1.386],['客厅',2,5.533,5.036],['星空儿童房',5,1.171,6.203],['衣帽间',9,1.36,3.03],['阳台',4,3.202,8.683]];
 if(!panel.children.length)labels.forEach(([name,i])=>{
  const b=document.createElement('button');b.textContent=name;b.title='查看'+name;
  if(i===11||i===6)b.setAttribute('data-suite','true');
  b.onclick=()=>{night=i>=2&&i<=5;switchTo(i)};panel.append(b)
 });
 cam.updateMatrixWorld();
 labels.forEach(([name,i,x,z],j)=>{
  const v=new T.Vector3(x,.12,z).project(cam),b=panel.children[j];
  b.style.left=(v.x+1)*w/2+'px';b.style.top=(1-v.y)*h/2+'px';
  b.hidden=v.y>.83||v.y<-.78||pitch<1.05||zoom<.89
 })
}
function recover(message,e){
 if(unavailable)return;
 if(e)console.warn(e);
 unavailable=true;
 walkFrame=0;
 if(raf)cancelAnimationFrame(raf);
 walking=false;gallery=true;body.classList.remove('walking');
 $('walk').hidden=true;$('live').hidden=true;
 if(boot){boot.fail(message);return}
 mode(true)
}
function draw(){
 if(raf||gallery||unavailable||!renderer||!cam)return;raf=requestAnimationFrame(t=>{
  raf=0;if(gallery||unavailable)return;
  try{
 if(walking&&walkFrame)step(t);
  const w=viewWidth,h=viewHeight,aspect=w/h;if(!w||!h)return;
  frameBudget(t);sizeSurface();
  if(inside){
   cam.aspect=aspect;
   cam.fov=lim(2*Math.atan(Math.tan(fov*rad/2)/Math.max(.88,aspect))*180/Math.PI,26,96);cam.position.copy(pos);
   cam.rotation.order='YXZ';cam.rotation.set(pitch,yaw,0,'YXZ');
  }else{
   const radius=31,d=Math.cos(pitch);
   cam.position.set(radius*d*Math.sin(yaw),radius*Math.sin(pitch),radius*d*Math.cos(yaw)).add(target);cam.lookAt(target);
   const span=Math.max(current===1?17.1:19.9,(current===1?12.88:15.95)*aspect)/(zoom*2);
   cam.left=-span;cam.right=span;cam.top=span/aspect;cam.bottom=-span/aspect
  }
  familyFrame();visibility();cam.updateProjectionMatrix();markPlan(w,h);renderer.render(scene,cam);
  if(life.snapshot)familyPrint();
  if(!ready&&!unavailable){
   if(renderer.getContext&&renderer.getContext().isContextLost())return recover('3D 显示已暂停，请重试。');
   ready=true;$('busy').hidden=true;if(boot)boot.ready()
  }
  }catch(e){recover('3D 画面未能显示，可重试或浏览效果图。',e)}
 })
}
function interfaceState(){
 body.classList.toggle('dark',inside||night||gallery);body.classList.toggle('inside',inside&&!gallery);body.classList.toggle('gallery',gallery);
 $('moon').toggleAttribute('hidden',night);$('sun').toggleAttribute('hidden',!night);
 $('live').setAttribute('aria-pressed',!gallery&&!walking);$('still').setAttribute('aria-pressed',gallery);
 $('light').title=night?'切换到白天':'切换到夜晚';
 $('tips').textContent=gallery?(unavailable?'当前设备未启用 WebGL，可浏览下方效果图':''):(inside?'拖动环视　·　滚轮拉近　·　方向键移动':'拖动旋转　·　滚轮缩放　·　右键平移');
 if(walking&&life.outing){$('tips').textContent=outingHint();return}
 if(walking&&life.workshop){$('tips').textContent='点积木拼装　·　拖动换角度　·　点家人合照';return}
 if(walking&&(life.meal||life.bedtime)){
  $('tips').textContent=life.meal?'拖动换角度　·　点菜夹一口　·　点家人碰杯':'点家人说晚安　·　点绘本听故事';return
 }
 if(walking){$('tips').textContent=window.innerWidth<700?'摇杆移动 · 拖动转头 · 点房间自动走过去':'WASD 行走　·　拖动环视　·　点人物互动　·　点地面或房间名自动前往';return}
 if('ontouchstart' in window&&!gallery)$('tips').textContent=inside?'滑动环视　·　双指缩放':'滑动旋转　·　双指缩放';
}
function switchTo(idx){
 if(gallery){
  $('planLabels').hidden=true;photo=idx;
  if(boot){
   const retry=$('retryImage');retry.hidden=true;
   $('large').onerror=()=>{retry.hidden=false};
   $('large').onload=()=>{retry.hidden=true};
   retry.onclick=()=>{retry.hidden=true;$('large').src=photos[idx][1]+'?retry='+Date.now()}
  }
  $('large').src=photos[idx][1];$('large').alt=photos[idx][0];$('busy').hidden=true
 }else{
  current=idx;inside=idx>1;cam=inside?moveCamera:ortho;
  if(inside){
   let [,a,b,c]=perspectives[idx];pos.set(...a);let v=new T.Vector3(...b).sub(pos).normalize();
   pitch=Math.asin(v.y);yaw=Math.atan2(-v.x,-v.z);fov=c;
  }else{
   pitch=current===0?Math.PI*.337:Math.PI/2-.00001;yaw=current===0?.329:0;zoom=1;
   target.set(6.59,current===0?.69:0,current===0?5.05:5.02)
  }
  lights();draw()
 }
 interfaceState();
 [...nav.children].forEach((b,i)=>{b.setAttribute('aria-pressed',i===idx);if(i===idx&&nav.scrollWidth>nav.clientWidth)nav.scrollLeft=b.offsetLeft-nav.clientWidth/2+b.clientWidth/2})
}
function mode(stills){
 const fromFamily=stills&&(unavailable||walking&&['sit','hug'].includes(life.pose));
 const inArms=life.pose==='hug';
 if(walking){if(!stills){current=0;night=false}leaveWalk()}else if(gallery&&!stills){current=[0,1,2,3,4,5,6,2,5,7,8,9,2,13,2,2,2,11,10][photo]||0;night=[2,3,4,5,8,12,15,16].includes(photo)}
 gallery=stills||unavailable;clearPanel(nav);
 let targets=gallery?photos:perspectives;
 targets.forEach(([text],i)=>{let b=document.createElement('button');b.textContent=text;b.onclick=()=>{if(!gallery&&i!==current){if([2,3,4,5].includes(i))night=true;else night=false}switchTo(i)};nav.append(b)});
 if(gallery){photo=[0,1,2,3,4,5,6,9,10,11,18,17,0,13][current]||0;if(current===2&&!night)photo=7;if(fromFamily)photo=photos.findIndex(([k])=>k===(inArms?'爸爸抱抱':'沙发近景'));if(photo<0)photo=0}
 switchTo(gallery?Math.min(photo,photos.length-1):current);resize()
}
function resize(){
 if(gallery||!renderer||!canvas.clientWidth||!canvas.clientHeight)return;
 viewWidth=canvas.clientWidth;viewHeight=canvas.clientHeight;
 const dpr=window.devicePixelRatio||1;
 const cap=boot&&boot.lite?1.65:mobile?2.75:2;
 sharpRatio=Math.min(cap,Math.max(mobile?1.6:1,dpr),Math.max(1,Math.sqrt((mobile?2700000:5000000)/(viewWidth*viewHeight))));
 appliedRatio=0;pixelCap=Infinity;frameStamp=0;sizeSurface();draw()
}
function magnify(f){if(inside)fov=lim(fov/f,30,106);else zoom=lim(zoom*f,.64,4.5);draw()}
function adjust(dx,dy,pan){
 if(walking&&life.outing){
  life.angle=lim(life.angle+dx*.0025,-.24,.24);draw();return
 }
 if(walking&&life.workshop){
  life.rocket.angle=lim(life.rocket.angle+dx*.0026,-.72,.56);
  life.rocket.eye=lim(life.rocket.eye-dy*.002,.91,2.128);
  draw();return
 }
 if(walking&&life.bedtime)return;
 if(walking&&life.meal){
  life.diningAngle=lim(life.diningAngle+dx*.0035,-.61,.46);
  life.diningHeight=lim(life.diningHeight-dy*.003,1.268,1.99);
  draw();return
 }
 if(inside){yaw+=dx*.0043;pitch=lim(pitch+dy*.0043,-1.3,1.24);if(walking){
  if(route.length||finalTurn||afterWalk){stopAuto();interfaceState()}
  releaseCamera();if(mapOpen)mapPaint()
 }}
 else if(pan){
  let k=(ortho.right-ortho.left)/canvas.clientWidth;
  target.x=lim(target.x-k*(dx*Math.cos(yaw)+dy*Math.sin(yaw)*Math.sin(pitch)),-1,13);
  target.z=lim(target.z+k*(dx*Math.sin(yaw)-dy*Math.cos(yaw)*Math.sin(pitch)),-1,11)
 }else{yaw-=dx*.006;pitch=lim(pitch+dy*.0055,.158,Math.PI*.49999)}
 draw()
}
let tap=null,down=new Map(),two=()=>{let [a,b]=Array.from(down.values());return Math.hypot(a.x-b.x,a.y-b.y)};
canvas.addEventListener('pointerdown',e=>{tap=walking&&!down.size&&e.button===0?[e.clientX,e.clientY]:null;canvas.setPointerCapture(e.pointerId);down.set(e.pointerId,{x:e.clientX,y:e.clientY})});
canvas.addEventListener('pointermove',e=>{
 if(!down.has(e.pointerId))return;if(tap&&Math.hypot(e.clientX-tap[0],e.clientY-tap[1])>5)tap=null;
 let d=down.get(e.pointerId),x=e.clientX-d.x,y=e.clientY-d.y,r=down.size===2?two():0;d.x=e.clientX;d.y=e.clientY;
 if(r>0)magnify(two()/r);else if(!tap)adjust(x,y,e.buttons===2||e.shiftKey)
});
canvas.addEventListener('pointerup',e=>{if(walking&&tap&&down.size===1)floorTap(...tap);tap=null});
for(let type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,e=>down.delete(e.pointerId));
canvas.oncontextmenu=e=>e.preventDefault();canvas.addEventListener('wheel',e=>{e.preventDefault();magnify(Math.exp(-lim(e.deltaY,-160,160)*.0012))},{passive:false});
$('in').onclick=()=>magnify(1.21);$('out').onclick=()=>magnify(1/1.21);$('reset').onclick=()=>walking?beginWalk(true):switchTo(current);
$('light').onclick=()=>{night=!night;lights();interfaceState();draw()};
$('live').onclick=()=>mode(false);$('still').onclick=()=>mode(true);
if(document.fullscreenEnabled)$('full').onclick=async()=>{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()};else $('full').hidden=true;
window.addEventListener('resize',resize);
window.addEventListener('keydown',e=>{
 if(onMoveKey(e)){e.preventDefault();return}
 if(gallery){if(e.key==='ArrowRight'||e.key==='ArrowLeft')switchTo((photo+(e.key==='ArrowRight'?1:-1)+photos.length)%photos.length);return}
 if(e.key==='='||e.key==='+')magnify(1.15);if(e.key==='-')magnify(.87);
 const vec={ArrowUp:[0,1],w:[0,1],ArrowDown:[0,-1],s:[0,-1],ArrowRight:[1,0],d:[1,0],ArrowLeft:[-1,0],a:[-1,0]}[e.key];if(!vec)return;
 e.preventDefault();let [h,v]=vec;
 if(inside){
  let u=new T.Vector3(-Math.sin(yaw)*v+Math.cos(yaw)*h,0,-Math.cos(yaw)*v-Math.sin(yaw)*h);
  let base=perspectives[current][1],q=pos.clone().addScaledVector(u,.092);
  const bounds={2:[5.27,7.06,2.87,4.62],3:[4.06,6.91,7.31,7.73],4:[4.12,7.23,6.66,7.68],5:[.46,2.75,5.52,7.931],6:[7.77,10.52,5.61,8.64],7:[4.97,7.27,2.45,4.07],8:[7.78,10.52,.95,2.39],9:[1.401,3.23,2.42,3.81],10:[9.10,11.3,3.69,4.01],11:[9.18,11.89,5.13,5.35],12:[4.938,7.13,.93,3.72],13:[8.26,10.74,6.41,8.56]}[current];
  if(bounds){q.x=lim(q.x,bounds[0],bounds[1]);q.z=lim(q.z,bounds[2],bounds[3])}pos.copy(q);draw()
 }else adjust(h*9,v*9,e.shiftKey)
});
function startHome(){
 if(boot&&boot.stopped)return;
 try{
  init();
  if(location.hash==='#plan'){mode(false);return}
  beginWalk(true);
  const link=/[?&]scene=(dinner|sleep|bath|guest|rocket)(?:&|$)/.exec(location.search||'');
  if(link){
   const i={dinner:6,sleep:4,bath:10,guest:9,rocket:4}[link[1]],spot=Walk.spots[i];
   const where=i===10?[12.95,5.56]:i===9?Walk.baths['公卫'].wet:[spot[1],spot[2]];
   pos.set(where[0],camHeight,where[1]);life.pose='';
   setRoom(true);arrived(i);
   if(i===9)life.shot='guestWet';else doAction(i===10?'water':link[1])
  }
 }
 catch(e){recover(!renderer?'浏览器未能开启 WebGL，请换用系统浏览器或 Chrome。':'小屋启动失败，可重试或浏览效果图。',e)}
}
if(boot)boot.start(startHome);else startHome()
})();
