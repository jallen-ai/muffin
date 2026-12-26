(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var on=1e3,sn=1001,cn=1002,ln=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=35902,b=1021,x=1022,S=1023,C=1024,w=1025,ee=1027,T=1028,E=1029,D=1030,O=1031,k=1033,te=33776,ne=33777,A=33778,re=33779,ie=35840,ae=35841,oe=35842,se=35843,ce=36196,le=37492,ue=37496,de=37808,fe=37809,pe=37810,me=37811,he=37812,ge=37813,_e=37814,ve=37815,ye=37816,j=37817,be=37818,M=37819,xe=37820,Se=37821,Ce=36492,we=36494,Te=36495,Ee=36283,et=36284,tt=36285,nt=36286,rt=2300,it=2301,at=2302,ot=2400,st=2401,ct=2402,lt=`srgb`,ut=`srgb-linear`,dt=`linear`,ft=`srgb`,pt=7680,mt=35044,N=2e3,ht=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let e=n.indexOf(t);e!==-1&&n.splice(e,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let t=0,r=n.length;t<r;t++)n[t].call(this,e);e.target=null}}},gt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),_t=Math.PI/180,vt=180/Math.PI;function yt(){let e=0xffffffff*Math.random()|0,t=0xffffffff*Math.random()|0,n=0xffffffff*Math.random()|0,r=0xffffffff*Math.random()|0;return(gt[255&e]+gt[e>>8&255]+gt[e>>16&255]+gt[e>>24&255]+`-`+gt[255&t]+gt[t>>8&255]+`-`+gt[t>>16&15|64]+gt[t>>24&255]+`-`+gt[63&n|128]+gt[n>>8&255]+`-`+gt[n>>16&255]+gt[n>>24&255]+gt[255&r]+gt[r>>8&255]+gt[r>>16&255]+gt[r>>24&255]).toLowerCase()}function bt(e,t,n){return Math.max(t,Math.min(n,e))}function xt(e,t,n){return(1-n)*e+n*t}function St(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function Ct(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(0xffffffff*e);case Uint16Array:return Math.round(65535*e);case Uint8Array:return Math.round(255*e);case Int32Array:return Math.round(0x7fffffff*e);case Int16Array:return Math.round(32767*e);case Int8Array:return Math.round(127*e);default:throw Error(`Invalid component type.`)}}var P=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},F=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(wt.makeScale(e,t)),this}rotate(e){return this.premultiply(wt.makeRotation(-e)),this}translate(e,t){return this.premultiply(wt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wt=new F;function Tt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Et(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var en={};function tn(e){e in en||(en[e]=!0,console.warn(e))}var nn={enabled:!0,workingColorSpace:ut,spaces:{},convert:function(e,t,n){return!1!==this.enabled&&t!==n&&t&&n&&(this.spaces[t].transfer===`srgb`&&(e.r=rn(e.r),e.g=rn(e.g),e.b=rn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=an(e.r),e.g=an(e.g),e.b=an(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?dt:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function rn(e){return e<.04045?.0773993808*e:(.9478672986*e+.0521327014)**2.4}function an(e){return e<.0031308?12.92*e:1.055*e**.41666-.055}var e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329],r=new F().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),un=new F().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),dn;nn.define({[ut]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:r,fromXYZ:un,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:lt},outputColorSpaceConfig:{drawingBufferColorSpace:lt}},[lt]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:r,fromXYZ:un,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:lt}}});var fn=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{dn===void 0&&(dn=Et(`canvas`)),dn.width=e.width,dn.height=e.height;let n=dn.getContext(`2d`);e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=dn}return t.width>2048||t.height>2048?(console.warn(`THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons`,e),t.toDataURL(`image/jpeg`,.6)):t.toDataURL(`image/png`)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Et(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=255*rn(i[e]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(255*rn(t[e]/255)):t[e]=rn(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},pn=0,mn=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pn++}),this.uuid=yt(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){!0===e&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(hn(r[t].image)):e.push(hn(r[t]))}else e=hn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function hn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?fn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var gn=0,_n=class e extends ht{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=1001,i=1001,a=1006,o=1008,s=1023,c=1009,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gn++}),this.uuid=yt(),this.name=``,this.source=new mn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new P(0,0),this.repeat=new P(1,1),this.center=new P(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new F,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case on:e.x-=Math.floor(e.x);break;case sn:e.x=e.x<0?0:1;break;case cn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case on:e.y-=Math.floor(e.y);break;case sn:e.y=e.y<0?0:1;break;case cn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){!0===e&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){!0===e&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null,_n.DEFAULT_MAPPING=300,_n.DEFAULT_ANISOTROPY=1;var vn=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yn=class extends ht{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new vn(0,0,e,t),this.scissorTest=!1,this.viewport=new vn(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let i=new _n(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);i.flipY=!1,i.generateMipmaps=n.generateMipmaps,i.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let e=0;e<a;e++)this.textures[e]=i.clone(),this.textures[e].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++)this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new mn(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},bn=class extends yn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xn=class extends _n{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Sn=class extends _n{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)return e[t+0]=s,e[t+1]=c,e[t+2]=l,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=f,e[t+2]=p,void(e[t+3]=m);if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return!0===t&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<2**-52?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wn.copy(this).projectOnVector(e),this.sub(wn)}reflect(e){return this.sub(wn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wn=new I,Tn=new Cn,En=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=tr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(!0===t&&r!==void 0&&!0!==e.isInstancedMesh)for(let t=0,n=r.count;t<n;t++)!0===e.isMesh?e.getVertexPosition(t,tr):tr.fromBufferAttribute(r,t),tr.applyMatrix4(e.matrixWorld),this.expandByPoint(tr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),nr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),nr.copy(e.boundingBox)),nr.applyMatrix4(e.matrixWorld),this.union(nr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,tr),tr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lr),ur.subVectors(this.max,lr),rr.subVectors(e.a,lr),ir.subVectors(e.b,lr),ar.subVectors(e.c,lr),or.subVectors(ir,rr),sr.subVectors(ar,ir),cr.subVectors(rr,ar);let t=[0,-or.z,or.y,0,-sr.z,sr.y,0,-cr.z,cr.y,or.z,0,-or.x,sr.z,0,-sr.x,cr.z,0,-cr.x,-or.y,or.x,0,-sr.y,sr.x,0,-cr.y,cr.x,0];return!!pr(t,rr,ir,ar,ur)&&(t=[1,0,0,0,1,0,0,0,1],!!pr(t,rr,ir,ar,ur)&&(dr.crossVectors(or,sr),t=[dr.x,dr.y,dr.z],pr(t,rr,ir,ar,ur)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(tr).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},er=[new I,new I,new I,new I,new I,new I,new I,new I],tr=new I,nr=new En,rr=new I,ir=new I,ar=new I,or=new I,sr=new I,cr=new I,lr=new I,ur=new I,dr=new I,fr=new I;function pr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){fr.fromArray(e,a);let o=i.x*Math.abs(fr.x)+i.y*Math.abs(fr.y)+i.z*Math.abs(fr.z),s=t.dot(fr),c=n.dot(fr),l=r.dot(fr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var mr=new En,hr=new I,gr=new I,_r=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?mr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);let t=hr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=.5*(e-this.radius);this.center.addScaledVector(hr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):!0===this.center.equals(e.center)?this.radius=Math.max(this.radius,e.radius):(gr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(gr)),this.expandByPoint(hr.copy(e.center).sub(gr)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},vr=new I,yr=new I,br=new I,xr=new I,Sr=new I,Cr=new I,wr=new I,Tr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vr.copy(this.origin).addScaledVector(this.direction,t),vr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){yr.copy(e).add(t).multiplyScalar(.5),br.copy(t).sub(e).normalize(),xr.copy(this.origin).sub(yr);let i=.5*e.distanceTo(t),a=-this.direction.dot(br),o=xr.dot(this.direction),s=-xr.dot(br),c=xr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(yr).addScaledVector(br,d),f}intersectSphere(e,t){vr.subVectors(e.center,this.origin);let n=vr.dot(this.direction),r=vr.dot(vr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r?null:((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r?null:((o>n||n!=n)&&(n=o),(s<r||r!=r)&&(r=s),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,vr)!==null}intersectTriangle(e,t,n,r,i){Sr.subVectors(t,e),Cr.subVectors(n,e),wr.crossVectors(Sr,Cr);let a,o=this.direction.dot(wr);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}xr.subVectors(this.origin,e);let s=a*this.direction.dot(Cr.crossVectors(xr,Cr));if(s<0)return null;let c=a*this.direction.dot(Sr.cross(xr));if(c<0||s+c>o)return null;let l=-a*xr.dot(wr);return l<0?null:this.at(l/o,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},L=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Er.setFromMatrixColumn(e,0).length(),i=1/Er.setFromMatrixColumn(e,1).length(),a=1/Er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ti,e,ni)}lookAt(e,t,n){let r=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),ri.crossVectors(n,ai),ri.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),ri.crossVectors(n,ai)),ri.normalize(),ii.crossVectors(ai,ri),r[0]=ri.x,r[4]=ii.x,r[8]=ai.x,r[1]=ri.y,r[5]=ii.y,r[9]=ai.y,r[2]=ri.z,r[6]=ii.z,r[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],ee=r[1],T=r[5],E=r[9],D=r[13],O=r[2],k=r[6],te=r[10],ne=r[14],A=r[3],re=r[7],ie=r[11],ae=r[15];return i[0]=a*x+o*ee+s*O+c*A,i[4]=a*S+o*T+s*k+c*re,i[8]=a*C+o*E+s*te+c*ie,i[12]=a*w+o*D+s*ne+c*ae,i[1]=l*x+u*ee+d*O+f*A,i[5]=l*S+u*T+d*k+f*re,i[9]=l*C+u*E+d*te+f*ie,i[13]=l*w+u*D+d*ne+f*ae,i[2]=p*x+m*ee+h*O+g*A,i[6]=p*S+m*T+h*k+g*re,i[10]=p*C+m*E+h*te+g*ie,i[14]=p*w+m*D+h*ne+g*ae,i[3]=_*x+v*ee+y*O+b*A,i[7]=_*S+v*T+y*k+b*re,i[11]=_*C+v*E+y*te+b*ie,i[15]=_*w+v*D+y*ne+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14];return e[3]*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+e[7]*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+e[11]*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+e[15]*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=Er.set(r[0],r[1],r[2]).length(),a=Er.set(r[4],r[5],r[6]).length(),o=Er.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],ei.copy(this);let s=1/i,c=1/a,l=1/o;return ei.elements[0]*=s,ei.elements[1]*=s,ei.elements[2]*=s,ei.elements[4]*=c,ei.elements[5]*=c,ei.elements[6]*=c,ei.elements[8]*=l,ei.elements[9]*=l,ei.elements[10]*=l,t.setFromRotationMatrix(ei),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=2e3){let s=this.elements,c=2*i/(t-e),l=2*i/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),f,p;if(o===2e3)f=-(a+i)/(a-i),p=-2*a*i/(a-i);else{if(o!==2001)throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);f=-a/(a-i),p=-a*i/(a-i)}return s[0]=c,s[4]=0,s[8]=u,s[12]=0,s[1]=0,s[5]=l,s[9]=d,s[13]=0,s[2]=0,s[6]=0,s[10]=f,s[14]=p,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=2e3){let s=this.elements,c=1/(t-e),l=1/(n-r),u=1/(a-i),d=(t+e)*c,f=(n+r)*l,p,m;if(o===2e3)p=(a+i)*u,m=-2*u;else{if(o!==2001)throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);p=i*u,m=-1*u}return s[0]=2*c,s[4]=0,s[8]=0,s[12]=-d,s[1]=0,s[5]=2*l,s[9]=0,s[13]=-f,s[2]=0,s[6]=0,s[10]=m,s[14]=-p,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Er=new I,ei=new L,ti=new I(0,0,0),ni=new I(1,1,1),ri=new I,ii=new I,ai=new I,oi=new L,si=new Cn,ci=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-bt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(bt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(bt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,!0===n&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return oi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return si.setFromEuler(this),this.setFromQuaternion(si,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER=`XYZ`;var li=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},ui=0,di=new I,fi=new Cn,pi=new L,mi=new I,hi=new I,gi=new I,_i=new Cn,vi=new I(1,0,0),yi=new I(0,1,0),bi=new I(0,0,1),xi={type:`added`},Si={type:`removed`},Ci={type:`childadded`,child:null},wi={type:`childremoved`,child:null},Ti=class e extends ht{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ui++}),this.uuid=yt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new I,n=new ci,r=new Cn,i=new I(1,1,1);n._onChange((function(){r.setFromEuler(n,!1)})),r._onChange((function(){n.setFromQuaternion(r,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new L},normalMatrix:{value:new F}}),this.matrix=new L,this.matrixWorld=new L,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new li,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fi.setFromAxisAngle(e,t),this.quaternion.multiply(fi),this}rotateOnWorldAxis(e,t){return fi.setFromAxisAngle(e,t),this.quaternion.premultiply(fi),this}rotateX(e){return this.rotateOnAxis(vi,e)}rotateY(e){return this.rotateOnAxis(yi,e)}rotateZ(e){return this.rotateOnAxis(bi,e)}translateOnAxis(e,t){return di.copy(e).applyQuaternion(this.quaternion),this.position.add(di.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vi,e)}translateY(e){return this.translateOnAxis(yi,e)}translateZ(e){return this.translateOnAxis(bi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mi.copy(e):mi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),hi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(hi,mi,this.up):pi.lookAt(mi,hi,this.up),this.quaternion.setFromRotationMatrix(pi),r&&(pi.extractRotation(r.matrixWorld),fi.setFromRotationMatrix(pi),this.quaternion.premultiply(fi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xi),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Si),wi.child=e,this.dispatchEvent(wi),wi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xi),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hi,e,gi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hi,_i,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(!1===this.visible)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(!0===this.matrixWorldAutoUpdate&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(!0===e&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),!0===this.matrixWorldAutoUpdate&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),!0===t){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:`Object`,generator:`Object3D.toJSON`});let r={};function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),!0===this.castShadow&&(r.castShadow=!0),!0===this.receiveShadow&&(r.receiveShadow=!0),!1===this.visible&&(r.visible=!1),!1===this.frustumCulled&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),!1===this.matrixAutoUpdate&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((e=>({boxInitialized:e.boxInitialized,boxMin:e.box.min.toArray(),boxMax:e.box.max.toArray(),sphereInitialized:e.sphereInitialized,sphereRadius:e.sphere.radius,sphereCenter:e.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&!0!==this.environment.isRenderTargetTexture&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),!0===t)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Ti.DEFAULT_UP=new I(0,1,0),Ti.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ti.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ei=new I,ea=new I,ta=new I,na=new I,ra=new I,ia=new I,aa=new I,oa=new I,sa=new I,ca=new I,la=new vn,ua=new vn,da=new vn,fa=class e{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ei.subVectors(e,t),r.cross(Ei);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ei.subVectors(r,t),ea.subVectors(n,t),ta.subVectors(e,t);let a=Ei.dot(Ei),o=Ei.dot(ea),s=Ei.dot(ta),c=ea.dot(ea),l=ea.dot(ta),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,na)!==null&&na.x>=0&&na.y>=0&&na.x+na.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,na)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,na.x),s.addScaledVector(a,na.y),s.addScaledVector(o,na.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return la.setScalar(0),ua.setScalar(0),da.setScalar(0),la.fromBufferAttribute(e,t),ua.fromBufferAttribute(e,n),da.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(la,i.x),a.addScaledVector(ua,i.y),a.addScaledVector(da,i.z),a}static isFrontFacing(e,t,n,r){return Ei.subVectors(n,t),ea.subVectors(e,t),Ei.cross(ea).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ea.subVectors(this.a,this.b),.5*Ei.cross(ea).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ra.subVectors(r,n),ia.subVectors(i,n),oa.subVectors(e,n);let s=ra.dot(oa),c=ia.dot(oa);if(s<=0&&c<=0)return t.copy(n);sa.subVectors(e,r);let l=ra.dot(sa),u=ia.dot(sa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(ra,a);ca.subVectors(e,i);let f=ra.dot(ca),p=ia.dot(ca);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ia,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return aa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(aa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ra,a).addScaledVector(ia,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pa={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ma={h:0,s:0,l:0},ha={h:0,s:0,l:0};function ga(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+6*(t-e)*n:n<.5?t:n<2/3?e+6*(t-e)*(2/3-n):e}var R=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,nn.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=nn.workingColorSpace){return this.r=e,this.g=t,this.b=n,nn.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=nn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=bt(t,0,1),n=bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ga(i,r,e+1/3),this.g=ga(i,r,e),this.b=ga(i,r,e-1/3)}return nn.toWorkingColorSpace(this,r),this}setStyle(e,t=lt){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=lt){let n=pa[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rn(e.r),this.g=rn(e.g),this.b=rn(e.b),this}copyLinearToSRGB(e){return this.r=an(e.r),this.g=an(e.g),this.b=an(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=lt){return nn.fromWorkingColorSpace(_a.copy(this),e),65536*Math.round(bt(255*_a.r,0,255))+256*Math.round(bt(255*_a.g,0,255))+Math.round(bt(255*_a.b,0,255))}getHexString(e=lt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nn.workingColorSpace){nn.fromWorkingColorSpace(_a.copy(this),t);let n=_a.r,r=_a.g,i=_a.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=nn.workingColorSpace){return nn.fromWorkingColorSpace(_a.copy(this),t),e.r=_a.r,e.g=_a.g,e.b=_a.b,e}getStyle(e=lt){nn.fromWorkingColorSpace(_a.copy(this),e);let t=_a.r,n=_a.g,r=_a.b;return e===`srgb`?`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ma),this.setHSL(ma.h+e,ma.s+t,ma.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ma),e.getHSL(ha);let n=xt(ma.h,ha.h,t),r=xt(ma.s,ha.s,t),i=xt(ma.l,ha.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_a=new R;R.NAMES=pa;var va=0,ya=class extends ht{static get type(){return`Material`}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:va++}),this.uuid=yt(),this.name=``,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new R(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pt,this.stencilZFail=pt,this.stencilZPass=pt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:`Material`,generator:`Material.toJSON`}};function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),!0===this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),!0===this.transparent&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),!1===this.depthTest&&(n.depthTest=this.depthTest),!1===this.depthWrite&&(n.depthWrite=this.depthWrite),!1===this.colorWrite&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),!0===this.stencilWrite&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),!0===this.polygonOffset&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),!0===this.dithering&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),!0===this.alphaHash&&(n.alphaHash=!0),!0===this.alphaToCoverage&&(n.alphaToCoverage=!0),!0===this.premultipliedAlpha&&(n.premultipliedAlpha=!0),!0===this.forceSinglePass&&(n.forceSinglePass=!0),!0===this.wireframe&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),!0===this.flatShading&&(n.flatShading=!0),!1===this.visible&&(n.visible=!1),!1===this.toneMapped&&(n.toneMapped=!1),!1===this.fog&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){!0===e&&this.version++}onBuild(){console.warn(`Material: onBuild() has been removed.`)}},ba=class extends ya{static get type(){return`MeshBasicMaterial`}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new R(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};{let e=new ArrayBuffer(4);new Float32Array(e),new Uint32Array(e);let t=new Uint32Array(512),n=new Uint32Array(512);for(let e=0;e<256;++e){let r=e-127;r<-27?(t[e]=0,t[256|e]=32768,n[e]=24,n[256|e]=24):r<-14?(t[e]=1024>>-r-14,t[256|e]=1024>>-r-14|32768,n[e]=-r-1,n[256|e]=-r-1):r<=15?(t[e]=r+15<<10,t[256|e]=r+15<<10|32768,n[e]=13,n[256|e]=13):r<128?(t[e]=31744,t[256|e]=64512,n[e]=24,n[256|e]=24):(t[e]=31744,t[256|e]=64512,n[e]=13,n[256|e]=13)}let r=new Uint32Array(2048),i=new Uint32Array(64),a=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(8388608&t);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,r[e]=t|n}for(let e=1024;e<2048;++e)r[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)i[e]=e<<23;i[31]=0x47800000,i[32]=0x80000000;for(let e=33;e<63;++e)i[e]=0x80000000+(e-32<<23);i[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(a[e]=1024)}var xa=new I,Sa=new P,Ca=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=mt,this.updateRanges=[],this.gpuType=h,this.version=0}onUploadCallback(){}set needsUpdate(e){!0===e&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix4(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyNormalMatrix(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.transformDirection(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=St(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=St(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=St(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=St(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=St(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),r=Ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),r=Ct(r,this.array),i=Ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},wa=class extends Ca{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ta=class extends Ca{constructor(e,t,n){super(new Uint32Array(e),t,n)}},z=class extends Ca{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ea=0,eo=new L,to=new Ti,no=new I,ro=new En,io=new En,ao=new I,oo=class e extends ht{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ea++}),this.uuid=yt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Tt(e)?Ta:wa)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new F().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return eo.makeRotationFromQuaternion(e),this.applyMatrix4(eo),this}rotateX(e){return eo.makeRotationX(e),this.applyMatrix4(eo),this}rotateY(e){return eo.makeRotationY(e),this.applyMatrix4(eo),this}rotateZ(e){return eo.makeRotationZ(e),this.applyMatrix4(eo),this}translate(e,t,n){return eo.makeTranslation(e,t,n),this.applyMatrix4(eo),this}scale(e,t,n){return eo.makeScale(e,t,n),this.applyMatrix4(eo),this}lookAt(e){return to.lookAt(e),to.updateMatrix(),this.applyMatrix4(to.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(no).negate(),this.translate(no.x,no.y,no.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new z(t,3))}else{for(let n=0,r=t.count;n<r;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),void this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ro.setFromBufferAttribute(n),this.morphTargetsRelative?(ao.addVectors(this.boundingBox.min,ro.min),this.boundingBox.expandByPoint(ao),ao.addVectors(this.boundingBox.max,ro.max),this.boundingBox.expandByPoint(ao)):(this.boundingBox.expandByPoint(ro.min),this.boundingBox.expandByPoint(ro.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _r);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),void this.boundingSphere.set(new I,1/0);if(e){let n=this.boundingSphere.center;if(ro.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];io.setFromBufferAttribute(n),this.morphTargetsRelative?(ao.addVectors(ro.min,io.min),ro.expandByPoint(ao),ao.addVectors(ro.max,io.max),ro.expandByPoint(ao)):(ro.expandByPoint(io.min),ro.expandByPoint(io.max))}ro.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ao.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ao));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ao.fromBufferAttribute(a,t),o&&(no.fromBufferAttribute(e,t),ao.add(no)),r=Math.max(r,n.distanceToSquared(ao))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);let n=t.position,r=t.normal,i=t.uv;!1===this.hasAttribute(`tangent`)&&this.setAttribute(`tangent`,new Ca(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new I,s[e]=new I;let c=new I,l=new I,u=new I,d=new P,f=new P,p=new P,m=new I,h=new I;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start;for(let t=r,i=r+n.count;t<i;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new I,y=new I,b=new I,x=new I;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start;for(let t=r,i=r+n.count;t<i;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new Ca(new Float32Array(3*t.count),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new I,i=new I,a=new I,o=new I,s=new I,c=new I,l=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ao.fromBufferAttribute(e,t),ao.normalize(),e.setXYZ(t,ao.x,ao.y,ao.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ca(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},so=new L,co=new Tr,lo=new _r,uo=new I,fo=new I,po=new I,mo=new I,ho=new I,go=new I,_o=new I,vo=new I,yo=class extends Ti{constructor(e=new oo,t=new ba){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){go.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ho.fromBufferAttribute(s,e),a?go.addScaledVector(ho,r):go.addScaledVector(ho.sub(t),r))}t.add(go)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(i),co.copy(e.ray).recast(e.near),!1===lo.containsPoint(co.origin)&&(co.intersectSphere(lo,uo)===null||co.origin.distanceToSquared(uo)>(e.far-e.near)**2))return;so.copy(i).invert(),co.copy(e.ray).applyMatrix4(so),n.boundingBox!==null&&!1===co.intersectsBox(n.boundingBox)||this._computeIntersections(e,t,co)}}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex];for(let i=Math.max(s.start,f.start),a=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));i<a;i+=3)(r=bo(this,p,e,n,c,l,u,o.getX(i),o.getX(i+1),o.getX(i+2)))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}else for(let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);i<s;i+=3)(r=bo(this,a,e,n,c,l,u,o.getX(i),o.getX(i+1),o.getX(i+2)))&&(r.faceIndex=Math.floor(i/3),t.push(r))}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex];for(let i=Math.max(o.start,f.start),a=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));i<a;i+=3)(r=bo(this,p,e,n,c,l,u,i,i+1,i+2))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}else for(let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);i<o;i+=3)(r=bo(this,a,e,n,c,l,u,i,i+1,i+2))&&(r.faceIndex=Math.floor(i/3),t.push(r))}}};function bo(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,fo),e.getVertexPosition(c,po),e.getVertexPosition(l,mo);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;vo.copy(s),vo.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(vo);return c<n.near||c>n.far?null:{distance:c,point:vo.clone(),object:e}}(e,t,n,r,fo,po,mo,_o);if(u){let e=new I;fa.getBarycoord(_o,fo,po,mo,e),i&&(u.uv=fa.getInterpolatedAttribute(i,s,c,l,e,new P)),a&&(u.uv1=fa.getInterpolatedAttribute(a,s,c,l,e,new P)),o&&(u.normal=fa.getInterpolatedAttribute(o,s,c,l,e,new I),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new I,materialIndex:0};fa.getNormal(fo,po,mo,t.normal),u.face=t,u.barycoord=e}return u}var xo=class e extends oo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,ee=0,T=0,E=new I;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)E[e]=(s*v-b)*r,E[t]=o*i,E[n]=S,c.push(E.x,E.y,E.z),E[e]=0,E[t]=0,E[n]=m>0?1:-1,l.push(E.x,E.y,E.z),u.push(s/h),u.push(1-a/g),ee+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),T+=6}o.addGroup(f,T,_),f+=T,d+=ee}p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new z(c,3)),this.setAttribute(`normal`,new z(l,3)),this.setAttribute(`uv`,new z(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function So(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function Co(e){let t={};for(let n=0;n<e.length;n++){let r=So(e[n]);for(let e in r)t[e]=r[e]}return t}function wo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:!0===t.isXRRenderTarget?t.texture.colorSpace:nn.workingColorSpace}var To={clone:So,merge:Co},Eo=class extends ya{static get type(){return`ShaderMaterial`}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=So(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)!0===this.extensions[e]&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},es=class extends Ti{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new L,this.projectionMatrix=new L,this.projectionMatrixInverse=new L,this.coordinateSystem=N}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ts=new I,ns=new P,rs=new P,is=class extends es{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*vt*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*_t*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*vt*Math.atan(Math.tan(.5*_t*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ts.x,ts.y).multiplyScalar(-e/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-e/ts.z)}getViewSize(e,t){return this.getViewBounds(e,ns,rs),t.subVectors(rs,ns)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*_t*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},as=-90,os=class extends Ti{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new is(as,1,e,t);r.layers=this.layers,this.add(r);let i=new is(as,1,e,t);i.layers=this.layers,this.add(i);let a=new is(as,1,e,t);a.layers=this.layers,this.add(a);let o=new is(as,1,e,t);o.layers=this.layers,this.add(o);let s=new is(as,1,e,t);s.layers=this.layers,this.add(s);let c=new is(as,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else{if(e!==2001)throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1)}for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ss=class extends _n{constructor(e,t,n,r,i,a,o,s,c,l){super(e=e===void 0?[]:e,t=t===void 0?301:t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cs=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ss(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter===void 0?o:t.minFilter}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xo(5,5,5),i=new Eo({name:`CubemapFromEquirect`,uniforms:So(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new yo(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new os(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ls=new I,us=new I,ds=new F,fs=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ls.subVectors(n,t).cross(us.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ls),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ds.getNormalMatrix(e),r=this.coplanarPoint(ls).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new _r,ms=new I,hs=class{constructor(e=new fs,t=new fs,n=new fs,r=new fs,i=new fs,a=new fs){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,r=e.elements,i=r[0],a=r[1],o=r[2],s=r[3],c=r[4],l=r[5],u=r[6],d=r[7],f=r[8],p=r[9],m=r[10],h=r[11],g=r[12],_=r[13],v=r[14],y=r[15];if(n[0].setComponents(s-i,d-c,h-f,y-g).normalize(),n[1].setComponents(s+i,d+c,h+f,y+g).normalize(),n[2].setComponents(s+a,d+l,h+p,y+_).normalize(),n[3].setComponents(s-a,d-l,h-p,y-_).normalize(),n[4].setComponents(s-o,d-u,h-m,y-v).normalize(),t===2e3)n[5].setComponents(s+o,d+u,h+m,y+v).normalize();else{if(t!==2001)throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);n[5].setComponents(o,u,m,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){return ps.center.set(0,0,0),ps.radius=.7071067811865476,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ms.x=r.normal.x>0?e.max.x:e.min.x,ms.y=r.normal.y>0?e.max.y:e.min.y,ms.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ms)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function gs(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){!0!==t&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function _s(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else{if(!(r instanceof Uint8ClampedArray))throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);s=e.UNSIGNED_BYTE}return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort(((e,t)=>e.start-t.start));let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var vs=class e extends oo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new z(p,3)),this.setAttribute(`normal`,new z(m,3)),this.setAttribute(`uv`,new z(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},B={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},V={common:{diffuse:{value:new R(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new F},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new F}},envmap:{envMap:{value:null},envMapRotation:{value:new F},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new F}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new F}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new F},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new F},normalScale:{value:new P(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new F},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new F}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new F}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new F}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new R(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new R(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0},uvTransform:{value:new F}},sprite:{diffuse:{value:new R(0xffffff)},opacity:{value:1},center:{value:new P(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new F},alphaMap:{value:null},alphaMapTransform:{value:new F},alphaTest:{value:0}}},ys={basic:{uniforms:Co([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.fog]),vertexShader:B.meshbasic_vert,fragmentShader:B.meshbasic_frag},lambert:{uniforms:Co([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new R(0)}}]),vertexShader:B.meshlambert_vert,fragmentShader:B.meshlambert_frag},phong:{uniforms:Co([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new R(0)},specular:{value:new R(1118481)},shininess:{value:30}}]),vertexShader:B.meshphong_vert,fragmentShader:B.meshphong_frag},standard:{uniforms:Co([V.common,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.roughnessmap,V.metalnessmap,V.fog,V.lights,{emissive:{value:new R(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:B.meshphysical_vert,fragmentShader:B.meshphysical_frag},toon:{uniforms:Co([V.common,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.gradientmap,V.fog,V.lights,{emissive:{value:new R(0)}}]),vertexShader:B.meshtoon_vert,fragmentShader:B.meshtoon_frag},matcap:{uniforms:Co([V.common,V.bumpmap,V.normalmap,V.displacementmap,V.fog,{matcap:{value:null}}]),vertexShader:B.meshmatcap_vert,fragmentShader:B.meshmatcap_frag},points:{uniforms:Co([V.points,V.fog]),vertexShader:B.points_vert,fragmentShader:B.points_frag},dashed:{uniforms:Co([V.common,V.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:B.linedashed_vert,fragmentShader:B.linedashed_frag},depth:{uniforms:Co([V.common,V.displacementmap]),vertexShader:B.depth_vert,fragmentShader:B.depth_frag},normal:{uniforms:Co([V.common,V.bumpmap,V.normalmap,V.displacementmap,{opacity:{value:1}}]),vertexShader:B.meshnormal_vert,fragmentShader:B.meshnormal_frag},sprite:{uniforms:Co([V.sprite,V.fog]),vertexShader:B.sprite_vert,fragmentShader:B.sprite_frag},background:{uniforms:{uvTransform:{value:new F},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:B.background_vert,fragmentShader:B.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new F}},vertexShader:B.backgroundCube_vert,fragmentShader:B.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:B.cube_vert,fragmentShader:B.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:B.equirect_vert,fragmentShader:B.equirect_frag},distanceRGBA:{uniforms:Co([V.common,V.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:B.distanceRGBA_vert,fragmentShader:B.distanceRGBA_frag},shadow:{uniforms:Co([V.lights,V.fog,{color:{value:new R(0)},opacity:{value:1}}]),vertexShader:B.shadow_vert,fragmentShader:B.shadow_frag}};ys.physical={uniforms:Co([ys.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new F},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new F},clearcoatNormalScale:{value:new P(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new F},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new F},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new F},sheen:{value:0},sheenColor:{value:new R(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new F},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new F},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new F},transmissionSamplerSize:{value:new P},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new F},attenuationDistance:{value:0},attenuationColor:{value:new R(0)},specularColor:{value:new R(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new F},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new F},anisotropyVector:{value:new P},anisotropyMap:{value:null},anisotropyMapTransform:{value:new F}}]),vertexShader:B.meshphysical_vert,fragmentShader:B.meshphysical_frag};var bs={r:0,b:0,g:0},xs=new ci,Ss=new L;function Cs(e,t,n,r,i,a,o){let s=new R(0),c,l,u=!0===a?0:1,d=null,f=0,p=null;function m(e){let r=!0===e.isScene?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t,n){t.getRGB(bs,wo(e)),r.buffers.color.setClear(bs.r,bs.g,bs.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),u=t,h(s,u)},getClearAlpha:function(){return u},setClearAlpha:function(e){u=e,h(s,u)},render:function(t){let n=!1,i=m(t);i===null?h(s,u):i&&i.isColor&&(h(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(l===void 0&&(l=new yo(new xo(1,1,1),new Eo({name:`BackgroundCubeMaterial`,uniforms:So(ys.backgroundCube.uniforms),vertexShader:ys.backgroundCube.vertexShader,fragmentShader:ys.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),xs.copy(n.backgroundRotation),xs.x*=-1,xs.y*=-1,xs.z*=-1,r.isCubeTexture&&!1===r.isRenderTargetTexture&&(xs.y*=-1,xs.z*=-1),l.material.uniforms.envMap.value=r,l.material.uniforms.flipEnvMap.value=r.isCubeTexture&&!1===r.isRenderTargetTexture?-1:1,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ss.makeRotationFromEuler(xs)),l.material.toneMapped=nn.getTransfer(r.colorSpace)!==ft,d===r&&f===r.version&&p===e.toneMapping||(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):r&&r.isTexture&&(c===void 0&&(c=new yo(new vs(2,2),new Eo({name:`BackgroundMaterial`,uniforms:So(ys.background.uniforms),vertexShader:ys.background.vertexShader,fragmentShader:ys.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=r,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=nn.getTransfer(r.colorSpace)!==`srgb`,!0===r.matrixAutoUpdate&&r.updateMatrix(),c.material.uniforms.uvTransform.value.copy(r.matrix),d===r&&f===r.version&&p===e.toneMapping||(c.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}}}function ws(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){!0===s?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i){let a=!0===i.wireframe,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=o[n.id];s===void 0&&(s={},o[n.id]=s);let c=s[a];return c===void 0&&(c=l(e.createVertexArray()),s[a]=c),c}(h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,g=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);!0!==n.isInstancedMesh&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);!0!==n.isInstancedMesh&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e.id]},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)c(i[e].object),delete i[e];delete n[e.id]}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function Ts(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function Es(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(console.warn(`THREE.WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=!0===n.logarithmicDepthBuffer,l=!0===n.reverseDepthBuffer&&t.has(`EXT_clip_control`),u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(!0===t.has(`EXT_texture_filter_anisotropic`)){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)},precision:o,logarithmicDepthBuffer:c,reverseDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxCubemapSize:e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:e.getParameter(e.MAX_VERTEX_ATTRIBS),maxVertexUniforms:e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:e.getParameter(e.MAX_VARYING_VECTORS),maxFragmentUniforms:e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:e.getParameter(e.MAX_SAMPLES)}}function ec(e){let t=this,n=null,r=0,i=!1,a=!1,o=new fs,s=new F,c={value:null,needsUpdate:!1};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,!0!==i||l===null){let t=r+4*a,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=4*e,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}}}function tc(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping;if(a===303||a===304){if(t.has(i))return n(t.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new cs(a.height);return o.fromEquirectangularTexture(e,i),t.set(i,o),i.addEventListener(`dispose`,r),n(o.texture,i.mapping)}return null}}}return i},dispose:function(){t=new WeakMap}}}var nc=class extends es{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rc=[.125,.215,.35,.446,.526,.582],ic=20,ac=new nc,oc=new R,sc=null,cc=0,lc=0,uc=!1,dc=(1+Math.sqrt(5))/2,fc=1/dc,pc=[new I(-dc,fc,0),new I(dc,fc,0),new I(-fc,0,dc),new I(fc,0,dc),new I(0,dc,-fc),new I(0,dc,fc),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],mc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){sc=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let i=this._allocateTargets();return i.depthBuffer=!0,this._sceneToCubeUV(e,n,r,i),t>0&&this._blur(i,0,0,t),this._applyPMREM(i),this._cleanup(i),i}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_c(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sc,cc,lc),this._renderer.xr.enabled=uc,e.scissorTest=!1,gc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sc=this._renderer.getRenderTarget(),cc=this._renderer.getActiveCubeFace(),lc=this._renderer.getActiveMipmapLevel(),uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:o,minFilter:o,generateMipmaps:!1,type:g,format:S,colorSpace:ut,depthBuffer:!1},r=hc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(e){let t=[],n=[],r=[],i=e,a=e-4+1+rc.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-4?s=rc[o-e+4-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new oo;h.setAttribute(`position`,new Ca(f,3)),h.setAttribute(`uv`,new Ca(p,2)),h.setAttribute(`faceIndex`,new Ca(m,1)),t.push(h),i>4&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}(r)),this._blurMaterial=function(e,t,n){let r=new Float32Array(ic),i=new I(0,1,0);return new Eo({name:`SphericalGaussianBlur`,defines:{n:ic,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:yc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return r}_compileMaterial(e){let t=new yo(this._lodPlanes[0],e);this._renderer.compile(t,ac)}_sceneToCubeUV(e,t,n,r){let i=new is(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],s=this._renderer,c=s.autoClear,l=s.toneMapping;s.getClearColor(oc),s.toneMapping=0,s.autoClear=!1;let u=new ba({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),d=new yo(new xo,u),f=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,f=!0):(u.color.copy(oc),f=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(i.up.set(0,a[t],0),i.lookAt(o[t],0,0)):n===1?(i.up.set(0,0,a[t]),i.lookAt(0,o[t],0)):(i.up.set(0,a[t],0),i.lookAt(0,0,o[t]));let c=this._cubeSize;gc(r,n*c,t>2?c:0,c,c),s.setRenderTarget(r),f&&s.render(d,i),s.render(e,i)}d.geometry.dispose(),d.material.dispose(),s.toneMapping=l,s.autoClear=c,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=vc()),this._cubemapMaterial.uniforms.flipEnvMap.value=!1===e.isRenderTargetTexture?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_c());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new yo(this._lodPlanes[0],i);i.uniforms.envMap.value=e;let o=this._cubeSize;gc(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,ac)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=pc[(r-t-1)%pc.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new yo(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):ic;m>ic&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to 20`);let h=[],g=0;for(let e=0;e<ic;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];gc(t,3*v*(r>_-4?r-_+4:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,ac)}};function hc(e,t,n){let r=new bn(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function gc(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function _c(){return new Eo({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:yc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function vc(){return new Eo({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function yc(){return`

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
	`}function bc(e){let t=new WeakMap,n=null;function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping,o=a===303||a===304,s=a===301||a===302;if(o||s){let a=t.get(i),c=a===void 0?0:a.texture.pmremVersion;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return n===null&&(n=new mc(e)),a=o?n.fromEquirectangular(i,a):n.fromCubemap(i,a),a.texture.pmremVersion=i.pmremVersion,t.set(i,a),a.texture;if(a!==void 0)return a.texture;{let c=i.image;return o&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(n===null&&(n=new mc(e)),a=o?n.fromEquirectangular(i):n.fromCubemap(i),a.texture.pmremVersion=i.pmremVersion,t.set(i,a),i.addEventListener(`dispose`,r),a.texture):null}}}return i},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function xc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&tn(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function Sc(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);for(let e in s.morphAttributes){let n=s.morphAttributes[e];for(let e=0,r=n.length;e<r;e++)t.remove(n[e])}s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),!0===s.isInstancedBufferGeometry&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{if(i===void 0)return;{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}}let s=new(Tt(n)?Ta:wa)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return!0===i[t.id]||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER);let i=n.morphAttributes;for(let n in i){let r=i[n];for(let n=0,i=r.length;n<i;n++)t.update(r[n],e.ARRAY_BUFFER)}},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function Cc(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function wc(e){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(n,r,i){switch(t.calls++,r){case e.TRIANGLES:t.triangles+=n/3*i;break;case e.LINES:t.lines+=n/2*i;break;case e.LINE_STRIP:t.lines+=i*(n-1);break;case e.LINE_LOOP:t.lines+=i*n;break;case e.POINTS:t.points+=i*n;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}}}function Tc(e,t,n){let r=new WeakMap,i=new vn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;!0===e&&(f=1),!0===n&&(f=2),!0===a&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new xn(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=4*f;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;!0===e&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),!0===n&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),!0===a&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new P(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(!0===a.isInstancedMesh&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Ec(e,t,n,r){let i=new WeakMap;function a(e){let t=e.target;t.removeEventListener(`dispose`,a),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(o){let s=r.render.frame,c=o.geometry,l=t.get(o,c);if(i.get(l)!==s&&(t.update(l),i.set(l,s)),o.isInstancedMesh&&(!1===o.hasEventListener(`dispose`,a)&&o.addEventListener(`dispose`,a),i.get(o)!==s&&(n.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&n.update(o.instanceColor,e.ARRAY_BUFFER),i.set(o,s))),o.isSkinnedMesh){let e=o.skeleton;i.get(e)!==s&&(e.update(),i.set(e,s))}return l},dispose:function(){i=new WeakMap}}}var el=class extends _n{constructor(e,t,n,r,i,a,o,s,c,l=1026){if(l!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);n===void 0&&l===1026&&(n=1014),n===void 0&&l===1027&&(n=1020),super(null,r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o===void 0?ln:o,this.minFilter=s===void 0?ln:s,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},tl=new _n,nl=new el(1,1),rl=new xn,il=new Sn,al=new ss,ol=[],sl=[],cl=new Float32Array(16),ll=new Float32Array(9),ul=new Float32Array(4);function dl(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ol[i];if(a===void 0&&(a=new Float32Array(i),ol[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function fl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function pl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ml(e,t){let n=sl[t];n===void 0&&(n=new Int32Array(t),sl[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function hl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function gl(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fl(n,t))return;e.uniform2fv(this.addr,t),pl(n,t)}}function _l(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)n[0]===t.r&&n[1]===t.g&&n[2]===t.b||(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(fl(n,t))return;e.uniform3fv(this.addr,t),pl(n,t)}}function vl(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fl(n,t))return;e.uniform4fv(this.addr,t),pl(n,t)}}function yl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),pl(n,t)}else{if(fl(n,r))return;ul.set(r),e.uniformMatrix2fv(this.addr,!1,ul),pl(n,r)}}function bl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),pl(n,t)}else{if(fl(n,r))return;ll.set(r),e.uniformMatrix3fv(this.addr,!1,ll),pl(n,r)}}function xl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),pl(n,t)}else{if(fl(n,r))return;cl.set(r),e.uniformMatrix4fv(this.addr,!1,cl),pl(n,r)}}function Sl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Cl(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fl(n,t))return;e.uniform2iv(this.addr,t),pl(n,t)}}function wl(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fl(n,t))return;e.uniform3iv(this.addr,t),pl(n,t)}}function Tl(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fl(n,t))return;e.uniform4iv(this.addr,t),pl(n,t)}}function El(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function eu(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fl(n,t))return;e.uniform2uiv(this.addr,t),pl(n,t)}}function tu(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fl(n,t))return;e.uniform3uiv(this.addr,t),pl(n,t)}}function nu(e,t){let n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fl(n,t))return;e.uniform4uiv(this.addr,t),pl(n,t)}}function ru(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(nl.compareFunction=515,a=nl):a=tl,n.setTexture2D(t||a,i)}function iu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||il,i)}function au(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||al,i)}function ou(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||rl,i)}function su(e,t){e.uniform1fv(this.addr,t)}function cu(e,t){let n=dl(t,this.size,2);e.uniform2fv(this.addr,n)}function lu(e,t){let n=dl(t,this.size,3);e.uniform3fv(this.addr,n)}function uu(e,t){let n=dl(t,this.size,4);e.uniform4fv(this.addr,n)}function du(e,t){let n=dl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function fu(e,t){let n=dl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function pu(e,t){let n=dl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function mu(e,t){e.uniform1iv(this.addr,t)}function hu(e,t){e.uniform2iv(this.addr,t)}function gu(e,t){e.uniform3iv(this.addr,t)}function _u(e,t){e.uniform4iv(this.addr,t)}function vu(e,t){e.uniform1uiv(this.addr,t)}function yu(e,t){e.uniform2uiv(this.addr,t)}function bu(e,t){e.uniform3uiv(this.addr,t)}function xu(e,t){e.uniform4uiv(this.addr,t)}function Su(e,t,n){let r=this.cache,i=t.length,a=ml(n,i);fl(r,a)||(e.uniform1iv(this.addr,a),pl(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||tl,a[e])}function Cu(e,t,n){let r=this.cache,i=t.length,a=ml(n,i);fl(r,a)||(e.uniform1iv(this.addr,a),pl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||il,a[e])}function wu(e,t,n){let r=this.cache,i=t.length,a=ml(n,i);fl(r,a)||(e.uniform1iv(this.addr,a),pl(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||al,a[e])}function Tu(e,t,n){let r=this.cache,i=t.length,a=ml(n,i);fl(r,a)||(e.uniform1iv(this.addr,a),pl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||rl,a[e])}var Eu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return hl;case 35664:return gl;case 35665:return _l;case 35666:return vl;case 35674:return yl;case 35675:return bl;case 35676:return xl;case 5124:case 35670:return Sl;case 35667:case 35671:return Cl;case 35668:case 35672:return wl;case 35669:case 35673:return Tl;case 5125:return El;case 36294:return eu;case 36295:return tu;case 36296:return nu;case 35678:case 36198:case 36298:case 36306:case 35682:return ru;case 35679:case 36299:case 36307:return iu;case 35680:case 36300:case 36308:case 36293:return au;case 36289:case 36303:case 36311:case 36292:return ou}}(t.type)}},ed=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return su;case 35664:return cu;case 35665:return lu;case 35666:return uu;case 35674:return du;case 35675:return fu;case 35676:return pu;case 5124:case 35670:return mu;case 35667:case 35671:return hu;case 35668:case 35672:return gu;case 35669:case 35673:return _u;case 5125:return vu;case 36294:return yu;case 36295:return bu;case 36296:return xu;case 35678:case 36198:case 36298:case 36306:case 35682:return Su;case 35679:case 36299:case 36307:return Cu;case 35680:case 36300:case 36308:case 36293:return wu;case 36289:case 36303:case 36311:case 36292:return Tu}}(t.type)}},td=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},nd=/(\w+)(\])?(\[|\.)?/g;function rd(e,t){e.seq.push(t),e.map[t.id]=t}function id(e,t,n){let r=e.name,i=r.length;for(nd.lastIndex=0;;){let a=nd.exec(r),o=nd.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){rd(n,l===void 0?new Eu(s,e,t):new ed(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new td(s),rd(n,e)),n=e}}}var ad=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);id(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];!1!==o.needsUpdate&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function od(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var sd=0,cd=new F;function ld(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=e.getShaderInfoLog(t).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var ud=new I;function dd(e){return e!==``}function fd(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var md=/^[ \t]*#include +<([\w\d./]+)>/gm;function hd(e){return e.replace(md,_d)}var gd=new Map;function _d(e,t){let n=B[t];if(n===void 0){let e=gd.get(t);if(e===void 0)throw Error(`Can not resolve #include <`+t+`>`);n=B[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e)}return hd(n)}var vd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yd(e){return e.replace(vd,bd)}function bd(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function xd(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function Sd(e,t,n,r){var i,a;let o=e.getContext(),s=n.defines,c=n.vertexShader,l=n.fragmentShader,u=(i=`SHADOWMAP_TYPE_BASIC`,n.shadowMapType===1?i=`SHADOWMAP_TYPE_PCF`:n.shadowMapType===2?i=`SHADOWMAP_TYPE_PCF_SOFT`:n.shadowMapType===3&&(i=`SHADOWMAP_TYPE_VSM`),i),d=function(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}(n),f=(a=`ENVMAP_MODE_REFLECTION`,n.envMap&&n.envMapMode===302&&(a=`ENVMAP_MODE_REFRACTION`),a),p=function(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}(n),m=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),h=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(dd).join(`
`),g=function(e){let t=[];for(let n in e){let r=e[n];!1!==r&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(s),_=o.createProgram(),v,y,b=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,g].filter(dd).join(`
`)).length>0&&(v+=`
`),(y=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,g].filter(dd).join(`
`)).length>0&&(y+=`
`)):(v=[xd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,g,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+f:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&!1===n.flatShading?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&!1===n.flatShading?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+u:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.reverseDepthBuffer?`#define USE_REVERSEDEPTHBUF`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(dd).join(`
`),y=[xd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,g,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,n.envMap?`#define `+p:``,m?`#define CUBEUV_TEXEL_WIDTH `+m.texelWidth:``,m?`#define CUBEUV_TEXEL_HEIGHT `+m.texelHeight:``,m?`#define CUBEUV_MAX_MIP `+m.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&!1===n.flatShading?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+u:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.reverseDepthBuffer?`#define USE_REVERSEDEPTHBUF`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:B.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,B.colorspace_pars_fragment,function(e,t){let n=function(e){nn._getMatrix(cd,nn.workingColorSpace,e);let t=`mat3( ${cd.elements.map((e=>e.toFixed(4)))} )`;switch(nn.getTransfer(e)){case dt:return[t,`LinearTransferOETF`];case ft:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(nn.getLuminanceCoefficients(ud),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ud.x.toFixed(4)}, ${ud.y.toFixed(4)}, ${ud.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(dd).join(`
`)),c=hd(c),c=fd(c,n),c=pd(c,n),l=hd(l),l=fd(l,n),l=pd(l,n),c=yd(c),l=yd(l),!0!==n.isRawShaderMaterial&&(b=`#version 300 es
`,v=[h,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+v,y=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+y);let x=b+v+c,S=b+y+l,C=od(o,o.VERTEX_SHADER,x),w=od(o,o.FRAGMENT_SHADER,S);function ee(t){if(e.debug.checkShaderErrors){let n=o.getProgramInfoLog(_).trim(),r=o.getShaderInfoLog(C).trim(),i=o.getShaderInfoLog(w).trim(),a=!0,s=!0;if(!1===o.getProgramParameter(_,o.LINK_STATUS)){if(a=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(o,_,C,w);else{let e=ld(o,C,`vertex`),r=ld(o,w,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+o.getError()+` - VALIDATE_STATUS `+o.getProgramParameter(_,o.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+n+`
`+e+`
`+r)}}else n===``?r!==``&&i!==``||(s=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,n);s&&(t.diagnostics={runnable:a,programLog:n,vertexShader:{log:r,prefix:v},fragmentShader:{log:i,prefix:y}})}o.deleteShader(C),o.deleteShader(w),T=new ad(o,_),E=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(o,_)}let T,E;o.attachShader(_,C),o.attachShader(_,w),n.index0AttributeName===void 0?!0===n.morphTargets&&o.bindAttribLocation(_,0,`position`):o.bindAttribLocation(_,0,n.index0AttributeName),o.linkProgram(_),this.getUniforms=function(){return T===void 0&&ee(this),T},this.getAttributes=function(){return E===void 0&&ee(this),E};let D=!1===n.rendererExtensionParallelShaderCompile;return this.isReady=function(){return!1===D&&(D=o.getProgramParameter(_,37297)),D},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=sd++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=w,this}var Cd=0,wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return!1===a.has(r)&&(a.add(r),r.usedTimes++),!1===a.has(i)&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Td(e),t.set(e,n)),n}},Td=class{constructor(e){this.id=Cd++,this.code=e,this.usedTimes=0}};function Ed(e,t,n,r,i,a,o){let s=new li,c=new wd,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision))!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`);let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,ee=w===void 0?0:w.length,T,E,D,O,k=0;if(y.morphAttributes.position!==void 0&&(k=1),y.morphAttributes.normal!==void 0&&(k=2),y.morphAttributes.color!==void 0&&(k=3),C){let e=ys[C];T=e.vertexShader,E=e.fragmentShader}else T=a.vertexShader,E=a.fragmentShader,c.update(a),D=c.getVertexShaderID(a),O=c.getFragmentShaderID(a);let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),A=!0===_.isInstancedMesh,re=!0===_.isBatchedMesh,ie=!!a.map,ae=!!a.matcap,oe=!!x,se=!!a.aoMap,ce=!!a.lightMap,le=!!a.bumpMap,ue=!!a.normalMap,de=!!a.displacementMap,fe=!!a.emissiveMap,pe=!!a.metalnessMap,me=!!a.roughnessMap,he=a.anisotropy>0,ge=a.clearcoat>0,_e=a.dispersion>0,ve=a.iridescence>0,ye=a.sheen>0,j=a.transmission>0,be=he&&!!a.anisotropyMap,M=ge&&!!a.clearcoatMap,xe=ge&&!!a.clearcoatNormalMap,Se=ge&&!!a.clearcoatRoughnessMap,Ce=ve&&!!a.iridescenceMap,we=ve&&!!a.iridescenceThicknessMap,Te=ye&&!!a.sheenColorMap,Ee=ye&&!!a.sheenRoughnessMap,et=!!a.specularMap,tt=!!a.specularColorMap,nt=!!a.specularIntensityMap,rt=j&&!!a.transmissionMap,it=j&&!!a.thicknessMap,at=!!a.gradientMap,ot=!!a.alphaMap,st=a.alphaTest>0,ct=!!a.alphaHash,lt=!!a.extensions,dt=0;a.toneMapped&&(te!==null&&!0!==te.isXRRenderTarget||(dt=e.toneMapping));let ft={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:T,fragmentShader:E,defines:a.defines,customVertexShaderID:D,customFragmentShaderID:O,isRawShaderMaterial:!0===a.isRawShaderMaterial,glslVersion:a.glslVersion,precision:p,batching:re,batchingColor:re&&_._colorsTexture!==null,instancing:A,instancingColor:A&&_.instanceColor!==null,instancingMorph:A&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?e.outputColorSpace:!0===te.isXRRenderTarget?te.texture.colorSpace:ut,alphaToCoverage:!!a.alphaToCoverage,map:ie,matcap:ae,envMap:oe,envMapMode:oe&&x.mapping,envMapCubeUVHeight:S,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:f&&de,emissiveMap:fe,normalMapObjectSpace:ue&&a.normalMapType===1,normalMapTangentSpace:ue&&a.normalMapType===0,metalnessMap:pe,roughnessMap:me,anisotropy:he,anisotropyMap:be,clearcoat:ge,clearcoatMap:M,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,dispersion:_e,iridescence:ve,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ye,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:j,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:!1===a.transparent&&a.blending===1&&!1===a.alphaToCoverage,alphaMap:ot,alphaTest:st,alphaHash:ct,combine:a.combine,mapUv:ie&&h(a.map.channel),aoMapUv:se&&h(a.aoMap.channel),lightMapUv:ce&&h(a.lightMap.channel),bumpMapUv:le&&h(a.bumpMap.channel),normalMapUv:ue&&h(a.normalMap.channel),displacementMapUv:de&&h(a.displacementMap.channel),emissiveMapUv:fe&&h(a.emissiveMap.channel),metalnessMapUv:pe&&h(a.metalnessMap.channel),roughnessMapUv:me&&h(a.roughnessMap.channel),anisotropyMapUv:be&&h(a.anisotropyMap.channel),clearcoatMapUv:M&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:xe&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:we&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&h(a.sheenRoughnessMap.channel),specularMapUv:et&&h(a.specularMap.channel),specularColorMapUv:tt&&h(a.specularColorMap.channel),specularIntensityMapUv:nt&&h(a.specularIntensityMap.channel),transmissionMapUv:rt&&h(a.transmissionMap.channel),thicknessMapUv:it&&h(a.thicknessMap.channel),alphaMapUv:ot&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ue||he),vertexColors:a.vertexColors,vertexAlphas:!0===a.vertexColors&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:!0===_.isPoints&&!!y.attributes.uv&&(ie||ot),fog:!!v,useFog:!0===a.fog,fogExp2:!!v&&v.isFogExp2,flatShading:!0===a.flatShading,sizeAttenuation:!0===a.sizeAttenuation,logarithmicDepthBuffer:d,reverseDepthBuffer:ne,skinning:!0===_.isSkinnedMesh,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:k,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:ie&&!0===a.map.isVideoTexture&&nn.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&!0===a.emissiveMap.isVideoTexture&&nn.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:lt&&!0===a.extensions.clipCullDistance&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(lt&&!0===a.extensions.multiDraw||re)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return!1===t.isRawShaderMaterial&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapCubeUVHeight),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.morphAttributeCount),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),n.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reverseDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),n.push(s.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=m[e.type],n;if(t){let e=ys[t];n=To.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new Sd(e,n,t,a),u.push(r)),r},releaseProgram:function(e){if(--e.usedTimes==0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function ef(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function tf(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function nf(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function rf(){let e=[],t=0,n=[],r=[],i=[];function a(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.push(u):!0===o.transparent?i.push(u):n.push(u)},unshift:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.unshift(u):!0===o.transparent?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||tf),r.length>1&&r.sort(t||nf),i.length>1&&i.sort(t||nf)}}}function af(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new rf,e.set(t,[i])):n>=r.length?(i=new rf,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function of(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new I,color:new R};break;case`SpotLight`:n={position:new I,direction:new I,color:new R,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new I,color:new R,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new I,skyColor:new R,groundColor:new R};break;case`RectAreaLight`:n={color:new R,position:new I,halfWidth:new I,halfHeight:new I}}return e[t.id]=n,n}}}var sf=0;function cf(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function lf(e){let t=new of,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new I);let i=new I,a=new L,o=new L;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(cf);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(.5*y.width,0,0),e.halfHeight.set(0,.5*y.height,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(!0===e.has(`OES_texture_float_linear`)?(r.rectAreaLTC1=V.LTC_FLOAT_1,r.rectAreaLTC2=V.LTC_FLOAT_2):(r.rectAreaLTC1=V.LTC_HALF_1,r.rectAreaLTC2=V.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;y.directionalLength===c&&y.pointLength===l&&y.spotLength===u&&y.rectAreaLength===d&&y.hemiLength===f&&y.numDirectionalShadows===p&&y.numPointShadows===m&&y.numSpotShadows===h&&y.numSpotMaps===g&&y.numLightProbes===v||(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=sf++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(.5*f.width,0,0),e.halfHeight.set(0,.5*f.height,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function uf(e){let t=new lf(e),n=[],r=[],i={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(e){i.camera=e,n.length=0,r.length=0},state:i,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)}}}function df(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new uf(e),t.set(n,[a])):r>=i.length?(a=new uf(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var ff=class extends ya{static get type(){return`MeshDepthMaterial`}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pf=class extends ya{static get type(){return`MeshDistanceMaterial`}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mf(e,t,n){let r=new hs,i=new P,a=new P,o=new vn,s=new ff({depthPacking:3201}),c=new pf,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Eo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new P},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new oo;m.setAttribute(`position`,new Ca(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new yo(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new bn(i.x,i.y)),f.uniforms.shadow_pass.value=n.map.texture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=!0===r.isPointLight?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=!0===r.isPointLight?c:s,e.localClippingEnabled&&!0===n.clipShadows&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}return a.visible=n.visible,a.wireframe=n.wireframe,a.side=i===3?n.shadowSide===null?n.side:n.shadowSide:n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,!0===r.isPointLight&&!0===a.isMeshDistanceMaterial&&(e.properties.get(a).light=r),a}function b(n,i,a,o,s){if(!1===n.visible)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}this.render=function(t,n,s){if(!1===g.enabled||!1===g.autoUpdate&&!1===g.needsUpdate||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==3&&this.type===3,m=_===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){console.warn(`THREE.WebGLShadowMap:`,l,`has no shadow.`);continue}if(!1===d.autoUpdate&&!1===d.needsUpdate)continue;i.copy(d.mapSize);let h=d.getFrameExtents();if(i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y)),d.map===null||!0===p||!0===m){let e=this.type===3?{}:{minFilter:ln,magFilter:ln};d.map!==null&&d.map.dispose(),d.map=new bn(i.x,i.y,e),d.map.texture.name=l.name+`.shadowMap`,d.camera.updateProjectionMatrix()}e.setRenderTarget(d.map),e.clear();let g=d.getViewportCount();for(let e=0;e<g;e++){let t=d.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),f.viewport(o),d.updateMatrices(l,e),r=d.getFrustum(),b(n,s,d.camera,l,this.type)}!0!==d.isPointLightShadow&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)}}var hf={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function gf(e,t){let n=new function(){let t=!1,n=new vn,r=null,i=new vn(0,0,0,0);return{setMask:function(n){r===n||t||(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){!0===s&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),!1===i.equals(n)&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let e=t.get(`EXT_clip_control`);r?e.clipControlEXT(e.LOWER_LEFT_EXT,e.ZERO_TO_ONE_EXT):e.clipControlEXT(e.LOWER_LEFT_EXT,e.NEGATIVE_ONE_TO_ONE_EXT);let n=o;o=null,this.setClear(n)}r=e},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i===t||n||(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=hf[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:default:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n===r||t||(e.stencilMask(r),n=r)},setFunc:function(t,n,o){r===t&&i===n&&a===o||(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){o===t&&s===n&&c===r||(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new R(0,0,0),x=0,S=!1,C=null,w=null,ee=null,T=null,E=null,D=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,k=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),O=k>=2):(k=parseFloat(/^WebGL (\d)/.exec(te)[1]),O=k>=1);let ne=null,A={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new vn().fromArray(re),oe=new vn().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};function le(t){!0!==s[t]&&(e.enable(t),s[t]=!0)}function ue(t){!1!==s[t]&&(e.disable(t),s[t]=!1)}ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),le(e.DEPTH_TEST),r.setFunc(3),me(!1),he(1),le(e.CULL_FACE),pe(0);let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t!==0){if(!1===f&&(le(e.BLEND),f=!0),t===5)a||=n,o||=r,s||=i,n===m&&a===_||(e.blendEquationSeparate(de[n],de[a]),m=n,_=a),r===h&&i===g&&o===v&&s===y||(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),h=r,g=i,v=o,y=s),!1!==c.equals(b)&&l===x||(e.blendColor(c.r,c.g,c.b,l),b.copy(c),x=l),p=t,S=!1;else if(t!==p||u!==S){if(m===100&&_===100||(e.blendEquation(e.FUNC_ADD),m=100,_=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}h=null,g=null,v=null,y=null,b.set(0,0,0),x=0,p=t,S=u}}else!0===f&&(ue(e.BLEND),f=!1)}function me(t){C!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),C=t)}function he(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==w&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),w=t}function ge(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),T===n&&E===r||(e.polygonOffset(n,r),T=n,E=r)):ue(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:le,disable:ue,bindFramebuffer:function(t,n){return c[t]!==n&&(e.bindFramebuffer(t,n),c[t]=n,t===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=u,i=!1;if(t){(r=l.get(n))===void 0&&(r=[],l.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return d!==t&&(e.useProgram(t),d=t,!0)},setBlending:pe,setMaterial:function(t,a){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let o=t.side===1;a&&(o=!o),me(o),t.blending===1&&!1===t.transparent?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),!0===t.alphaToCoverage?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:me,setCullFace:he,setLineWidth:function(t){t!==ee&&(O&&e.lineWidth(t),ee=t)},setPolygonOffset:ge,setScissorTest:function(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+D-1),ne!==t&&(e.activeTexture(t),ne=t)},bindTexture:function(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+D-1:ne);let i=A[r];i===void 0&&(i={type:void 0,texture:void 0},A[r]=i),i.type===t&&i.texture===n||(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=A[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},scissor:function(t){!1===ae.equals(t)&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){!1===oe.equals(t)&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),s={},ne=null,A={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new R(0,0,0),x=0,S=!1,C=null,w=null,ee=null,T=null,E=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function _f(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case y:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}(r);switch(n){case b:case C:return e*t;case w:return e*t*2;case T:case E:return e*t/i.components*i.byteLength;case D:case O:return e*t*2/i.components*i.byteLength;case x:return e*t*3/i.components*i.byteLength;case S:case k:return e*t*4/i.components*i.byteLength;case te:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case A:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ae:case se:return Math.max(e,16)*Math.max(t,8)/4;case ie:case oe:return Math.max(e,8)*Math.max(t,8)/2;case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case j:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case M:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ce:case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*8;case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function vf(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator<`u`&&/OculusBrowser/g.test(navigator.userAgent),m=new P,h=new WeakMap,g,_=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return v?new OffscreenCanvas(e,t):Et(`canvas`)}function b(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);g===void 0&&(g=y(n,a));let o=t?y(n,a):g;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function x(e){return e.generateMipmaps}function S(t){e.generateMipmap(t)}function C(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(n,r,i,a,o=!1){if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),r===e.RGBA){let t=o?dt:nn.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return s!==e.R16F&&s!==e.R32F&&s!==e.RG16F&&s!==e.RG32F&&s!==e.RGBA16F&&s!==e.RGBA32F||t.get(`EXT_color_buffer_float`),s}function T(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function E(e,t){return!0===x(e)||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function D(e){let t=e.target;t.removeEventListener(`dispose`,D),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=_.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&k(e),Object.keys(i).length===0&&_.delete(n)}r.remove(e)}(t),t.isVideoTexture&&h.delete(t)}function O(t){let n=t.target;n.removeEventListener(`dispose`,O),function(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(i[t])}r.remove(t)}(n)}function k(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source;delete _.get(i)[n.__cacheKey],d.memory.textures--}let te=0;function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),!1===t.isRenderTargetTexture&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else{if(!1!==e.complete)return void se(a,t,i);console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`)}}n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let A={[on]:e.REPEAT,[sn]:e.CLAMP_TO_EDGE,[cn]:e.MIRRORED_REPEAT},re={[ln]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,i){if(i.type!==1015||!1!==t.has(`OES_texture_float_linear`)||i.magFilter!==1006&&i.magFilter!==1007&&i.magFilter!==1005&&i.magFilter!==1008&&i.minFilter!==1006&&i.minFilter!==1007&&i.minFilter!==1005&&i.minFilter!==1008||console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,A[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,A[i.wrapT]),n!==e.TEXTURE_3D&&n!==e.TEXTURE_2D_ARRAY||e.texParameteri(n,e.TEXTURE_WRAP_R,A[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[i.compareFunction])),!0===t.has(`EXT_texture_filter_anisotropic`)){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&!1===t.has(`OES_texture_float_linear`))return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,l.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D));let i=n.source,a=_.get(i);a===void 0&&(a={},_.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&k(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function se(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=oe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||!0===s){n.activeTexture(e.TEXTURE0+a);let t=nn.getPrimaries(nn.workingColorSpace),r=i.colorSpace===``?null:nn.getPrimaries(i.colorSpace),f=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=b(i.image,!1,l.maxTextureSize);p=he(i,p);let m=u.convert(i.format,i.colorSpace),h=u.convert(i.type),g,_=w(i.internalFormat,m,h,i.colorSpace,i.isVideoTexture);ae(o,i);let v=i.mipmaps,y=!0!==i.isVideoTexture,C=d.__version===void 0||!0===s,D=c.dataReady,O=E(i,p);if(i.isDepthTexture)_=T(i.format===ee,i.type),C&&(y?n.texStorage2D(e.TEXTURE_2D,1,_,p.width,p.height):n.texImage2D(e.TEXTURE_2D,0,_,p.width,p.height,0,m,h,null));else if(i.isDataTexture){if(v.length>0){y&&C&&n.texStorage2D(e.TEXTURE_2D,O,_,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)g=v[t],y?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,m,h,g.data):n.texImage2D(e.TEXTURE_2D,t,_,g.width,g.height,0,m,h,g.data);i.generateMipmaps=!1}else y?(C&&n.texStorage2D(e.TEXTURE_2D,O,_,p.width,p.height),D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p.width,p.height,m,h,p.data)):n.texImage2D(e.TEXTURE_2D,0,_,p.width,p.height,0,m,h,p.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){y&&C&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,_,v[0].width,v[0].height,p.depth);for(let t=0,r=v.length;t<r;t++)if(g=v[t],i.format!==1023){if(m!==null){if(y){if(D){if(i.layerUpdates.size>0){let r=_f(g.width,g.height,i.format,i.type);for(let a of i.layerUpdates){let i=g.data.subarray(a*r/g.data.BYTES_PER_ELEMENT,(a+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,g.width,g.height,1,m,i)}i.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,p.depth,m,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,_,g.width,g.height,p.depth,0,g.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?D&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,p.depth,m,h,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,_,g.width,g.height,p.depth,0,m,h,g.data)}else{y&&C&&n.texStorage2D(e.TEXTURE_2D,O,_,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)g=v[t],i.format===1023?y?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,m,h,g.data):n.texImage2D(e.TEXTURE_2D,t,_,g.width,g.height,0,m,h,g.data):m===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?D&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,m,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,_,g.width,g.height,0,g.data)}}else if(i.isDataArrayTexture){if(y){if(C&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,_,p.width,p.height,p.depth),D){if(i.layerUpdates.size>0){let t=_f(p.width,p.height,i.format,i.type);for(let r of i.layerUpdates){let i=p.data.subarray(r*t/p.data.BYTES_PER_ELEMENT,(r+1)*t/p.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,p.width,p.height,1,m,h,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,p.width,p.height,p.depth,m,h,p.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,_,p.width,p.height,p.depth,0,m,h,p.data)}else if(i.isData3DTexture)y?(C&&n.texStorage3D(e.TEXTURE_3D,O,_,p.width,p.height,p.depth),D&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,p.width,p.height,p.depth,m,h,p.data)):n.texImage3D(e.TEXTURE_3D,0,_,p.width,p.height,p.depth,0,m,h,p.data);else if(i.isFramebufferTexture){if(C){if(y)n.texStorage2D(e.TEXTURE_2D,O,_,p.width,p.height);else{let t=p.width,r=p.height;for(let i=0;i<O;i++)n.texImage2D(e.TEXTURE_2D,i,_,t,r,0,m,h,null),t>>=1,r>>=1}}}else if(v.length>0){if(y&&C){let t=ge(v[0]);n.texStorage2D(e.TEXTURE_2D,O,_,t.width,t.height)}for(let t=0,r=v.length;t<r;t++)g=v[t],y?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,h,g):n.texImage2D(e.TEXTURE_2D,t,_,m,h,g);i.generateMipmaps=!1}else if(y){if(C){let t=ge(p);n.texStorage2D(e.TEXTURE_2D,O,_,t.width,t.height)}D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,h,p)}else n.texImage2D(e.TEXTURE_2D,0,_,m,h,p);x(i)&&S(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ce(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=w(a.internalFormat,l,d,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),me(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,pe(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=T(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=pe(n);me(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,c,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,c,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=w(a.internalFormat,o,s,a.colorSpace),l=pe(n);r&&!1===me(n)?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,n.width,n.height):me(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t){let i=r.get(t),a=!0===t.isWebGLCubeRenderTarget;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);{let a=i.__webglFramebuffer;if(t&&t.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,a),!t.depthTexture||!t.depthTexture.isDepthTexture)throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let o=r.get(t.depthTexture);o.__renderTarget=t,o.__webglTexture&&t.depthTexture.image.width===t.width&&t.depthTexture.image.height===t.height||(t.depthTexture.image.width=t.width,t.depthTexture.image.height=t.height,t.depthTexture.needsUpdate=!0),ne(t.depthTexture,0);let s=o.__webglTexture,c=pe(t);if(t.depthTexture.format===1026)me(t)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,s,0);else{if(t.depthTexture.format!==1027)throw Error(`Unknown depthTexture format`);me(t)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,s,0)}}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let de=[],fe=[];function pe(e){return Math.min(l.maxSamples,e.samples)}function me(e){let n=r.get(e);return e.samples>0&&!0===t.has(`WEBGL_multisampled_render_to_texture`)&&!1!==n.__useRenderToTexture}function he(e,t){let n=e.colorSpace,r=e.format,i=e.type;return!0===e.isCompressedTexture||!0===e.isVideoTexture||n!==`srgb-linear`&&n!==``&&(nn.getTransfer(n)===`srgb`?r===1023&&i===1009||console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=te;return e>=l.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+l.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)},this.setTexture3D=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=oe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||!0===o){n.activeTexture(e.TEXTURE0+a);let t=nn.getPrimaries(nn.workingColorSpace),r=i.colorSpace===``?null:nn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)m[e]=f||p?p?i.image[e].image:i.image[e]:b(i.image[e],!0,l.maxCubemapSize),m[e]=he(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=w(i.internalFormat,g,_,i.colorSpace),y=!0!==i.isVideoTexture,C=c.__version===void 0||!0===o,ee=s.dataReady,T,D=E(i,h);if(ae(e.TEXTURE_CUBE_MAP,i),f){y&&C&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,v,h.width,h.height);for(let t=0;t<6;t++){T=m[t].mipmaps;for(let r=0;r<T.length;r++){let a=T[r];i.format===1023?y?ee&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?ee&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(T=i.mipmaps,y&&C){T.length>0&&D++;let t=ge(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?ee&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<T.length;r++){let i=T[r].image[t].image;y?ee&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?ee&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<T.length;r++){let i=T[r];y?ee&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}x(i)&&S(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ue(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,O);let s=t.textures,c=!0===t.isWebGLCubeRenderTarget,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&!1===me(t)){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=w(r.internalFormat,i,o,r.colorSpace,!0===t.isXRRenderTarget),l=pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),le(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ce(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ce(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);x(i)&&S(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o);n.bindTexture(e.TEXTURE_2D,c.__webglTexture),ae(e.TEXTURE_2D,o),ce(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,e.TEXTURE_2D,0),x(o)&&S(e.TEXTURE_2D)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ae(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ce(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ce(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);x(i)&&S(r),n.unbindTexture()}t.depthBuffer&&ue(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(x(a)){let t=C(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),S(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(!1===me(t)){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),!0===p&&(de.length=0,fe.length=0,de.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&!1===t.resolveDepthBuffer&&(de.push(c),fe.push(c),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,fe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,de))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&!1===t.resolveDepthBuffer&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=me}function yf(e,t){return{convert:function(n,r=``){let i,a=nn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1024)return e.LUMINANCE;if(n===1025)return e.LUMINANCE_ALPHA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))===null)return null;if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if((i=t.get(`WEBGL_compressed_texture_s3tc`))===null)return null;if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))===null)return null;if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===36196||n===37492||n===37496){if((i=t.get(`WEBGL_compressed_texture_etc`))===null)return null;if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))===null)return null;if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))===null)return null;if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))===null)return null;if(n===36492)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var bf=class extends is{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},xf=class extends Ti{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Sf={type:`move`},Cf=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xf,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xf,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xf,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1);o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sf)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xf;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new _n;e.properties.get(r).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Eo({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yo(new vs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tf=class extends ht{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,m=null,h=new wf,g=t.getContextAttributes(),_=null,v=null,y=[],b=[],x=new P,C=null,w=new is;w.viewport=new vn;let ee=new is;ee.viewport=new vn;let T=[w,ee],E=new bf,D=null,O=null;function k(e){let t=b.indexOf(e.inputSource);if(t===-1)return;let n=y[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,k),r.removeEventListener(`selectstart`,k),r.removeEventListener(`selectend`,k),r.removeEventListener(`squeeze`,k),r.removeEventListener(`squeezestart`,k),r.removeEventListener(`squeezeend`,k),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<y.length;e++){let t=b[e];t!==null&&(b[e]=null,y[e].disconnect(t))}D=null,O=null,h.reset(),e.setRenderTarget(_),p=null,f=null,d=null,r=null,v=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(x.width,x.height,!1),n.dispatchEvent({type:`sessionend`})}function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=b.indexOf(n);r>=0&&(b[r]=null,y[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=b.indexOf(n);if(r===-1){for(let e=0;e<y.length;e++){if(e>=b.length){b.push(n),r=e;break}if(b[e]===null){b[e]=n,r=e;break}}if(r===-1)break}let i=y[r];i&&i.connect(n)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=y[e];return t===void 0&&(t=new Cf,y[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=y[e];return t===void 0&&(t=new Cf,y[e]=t),t.getGripSpace()},this.getHand=function(e){let t=y[e];return t===void 0&&(t=new Cf,y[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,!0===n.isPresenting&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,!0===n.isPresenting&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(_=e.getRenderTarget(),r.addEventListener(`select`,k),r.addEventListener(`selectstart`,k),r.addEventListener(`selectend`,k),r.addEventListener(`squeeze`,k),r.addEventListener(`squeezestart`,k),r.addEventListener(`squeezeend`,k),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,ne),!0!==g.xrCompatible&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(x),r.renderState.layers===void 0){let n={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new bn(p.framebufferWidth,p.framebufferHeight,{format:S,type:l,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let n=null,a=null,o=null;g.depth&&(o=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=g.stencil?1027:1026,a=g.stencil?1020:1014);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=new XRWebGLBinding(r,t),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new bn(f.textureWidth,f.textureHeight,{format:S,type:l,depthTexture:new el(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:!1===f.ignoreDepthValues})}v.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};let A=new I,re=new I;function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),E.near=ee.near=w.near=t,E.far=ee.far=w.far=n,D===E.near&&O===E.far||(r.updateRenderState({depthNear:E.near,depthFar:E.far}),D=E.near,O=E.far),w.layers.mask=2|e.layers.mask,ee.layers.mask=4|e.layers.mask,E.layers.mask=w.layers.mask|ee.layers.mask;let i=e.parent,a=E.cameras;ie(E,i);for(let e=0;e<a.length;e++)ie(a[e],i);a.length===2?function(e,t,n){A.setFromMatrixPosition(t.matrixWorld),re.setFromMatrixPosition(n.matrixWorld);let r=A.distanceTo(re),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}(E,w,ee):E.projectionMatrix.copy(w.projectionMatrix),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=2*vt*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,E,i)},this.getCamera=function(){return E},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(E)};let ae=null,oe=new gs;oe.setAnimationLoop((function(t,i){if(u=i.getViewerPose(c||a),m=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let n=!1;t.length!==E.cameras.length&&(E.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(p!==null)a=p.getViewport(i);else{let t=d.getViewSubImage(f,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(v,t.colorTexture,f.ignoreDepthValues?void 0:t.depthStencilTexture),e.setRenderTarget(v))}let o=T[r];o===void 0&&(o=new is,o.layers.enable(r),o.viewport=new vn,T[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(E.matrix.copy(o.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),!0===n&&E.cameras.push(o)}let i=r.enabledFeatures;if(i&&i.includes(`depth-sensing`)){let n=d.getDepthInformation(t[0]);n&&n.isValid&&n.texture&&h.init(e,n,r.renderState)}}for(let e=0;e<y.length;e++){let t=b[e],n=y[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null})),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},Ef=new ci,ep=new L;function tp(e,t){function n(e,t){!0===e.matrixAutoUpdate&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,Ef.copy(o),Ef.x*=-1,Ef.y*=-1,Ef.z*=-1,a.isCubeTexture&&!1===a.isRenderTargetTexture&&(Ef.y*=-1,Ef.z*=-1),e.envMapRotation.value.setFromMatrix4(ep.makeRotationFromEuler(Ef)),e.flipEnvMap.value=a.isCubeTexture&&!1===a.isRenderTargetTexture?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,wo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isMeshBasicMaterial||i.isMeshLambertMaterial?r(e,i):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=.5*i,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function np(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(!1===e.equals(i))return e.copy(i),!0}return!1}function l(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function u(t){let n=t.target;n.removeEventListener(`dispose`,u);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(n,d){let f=i[n.id];f===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=l(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;r>0&&(n+=16-r),e.__size=n,e.__cache={}}(n),f=function(t){let n=function(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}(n),i[n.id]=f,n.addEventListener(`dispose`,u));let p=d.program;r.updateUBOMapping(n,p);let m=t.render.frame;a[n.id]!==m&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(!0===c(i,t,r,a)){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=l(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=m)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var rp=class{constructor(e={}){let{canvas:t=function(){let e=Et(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,f;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),m=new Int32Array(4),h=null,g=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=lt,this.toneMapping=0,this.toneMappingExposure=1;let y=this,b=!1,x=0,S=0,C=null,w=-1,ee=null,T=new vn,E=new vn,D=null,O=new R(0),k=0,te=t.width,ne=t.height,A=1,re=null,ie=null,ae=new vn(0,0,te,ne),oe=new vn(0,0,te,ne),se=!1,ce=new hs,le=!1,ue=!1,de=new L,fe=new L,pe=new I,me=new vn,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function _e(){return C===null?A:1}let ve,ye,j,be,M,xe,Se,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,dt,ft,pt,mt,N=n;function ht(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r170`),t.addEventListener(`webglcontextlost`,vt,!1),t.addEventListener(`webglcontextrestored`,yt,!1),t.addEventListener(`webglcontextcreationerror`,bt,!1),N===null){let t=`webgl2`;if((N=ht(t,e))===null)throw ht(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}function gt(){ve=new xc(N),ve.init(),ft=new yf(N,ve),ye=new Es(N,ve,e,ft),j=new gf(N,ve),ye.reverseDepthBuffer&&d&&j.buffers.depth.setReversed(!0),be=new wc(N),M=new ef,xe=new vf(N,ve,j,M,ye,ft,be),Se=new tc(y),Ce=new bc(y),we=new _s(N),pt=new ws(N,we),Te=new Sc(N,we,be,pt),Ee=new Ec(N,Te,we,be),st=new Tc(N,ye,xe),it=new ec(M),et=new Ed(y,Se,Ce,ve,ye,pt,it),tt=new tp(y,M),nt=new af,rt=new df(ve),ot=new Cs(y,Se,Ce,j,Ee,f,s),at=new mf(y,Ee,ye),mt=new np(N,be,ye,j),ct=new Ts(N,ve,be),dt=new Cc(N,ve,be),be.programs=et.programs,y.capabilities=ye,y.extensions=ve,y.properties=M,y.renderLists=nt,y.shadowMap=at,y.state=j,y.info=be}gt();let _t=new Tf(y,N);function vt(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),b=!0}function yt(){console.log(`THREE.WebGLRenderer: Context Restored.`),b=!1;let e=be.autoReset,t=at.enabled,n=at.autoUpdate,r=at.needsUpdate,i=at.type;gt(),be.autoReset=e,at.enabled=t,at.autoUpdate=n,at.needsUpdate=r,at.type=i}function bt(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function xt(e){let t=e.target;t.removeEventListener(`dispose`,xt),function(e){(function(e){let t=M.get(e).programs;t!==void 0&&(t.forEach((function(e){et.releaseProgram(e)})),e.isShaderMaterial&&et.releaseShaderCache(e))})(e),M.remove(e)}(t)}function St(e,t,n){!0===e.transparent&&e.side===2&&!1===e.forceSinglePass?(e.side=1,e.needsUpdate=!0,sn(e,t,n),e.side=0,e.needsUpdate=!0,sn(e,t,n),e.side=2):sn(e,t,n)}this.xr=_t,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=ve.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ve.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(e){e!==void 0&&(A=e,this.setSize(te,ne,!1))},this.getSize=function(e){return e.set(te,ne)},this.setSize=function(e,n,r=!0){_t.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(te=e,ne=n,t.width=Math.floor(e*A),t.height=Math.floor(n*A),!0===r&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(te*A,ne*A).floor()},this.setDrawingBufferSize=function(e,n,r){te=e,ne=n,A=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(T)},this.getViewport=function(e){return e.copy(ae)},this.setViewport=function(e,t,n,r){e.isVector4?ae.set(e.x,e.y,e.z,e.w):ae.set(e,t,n,r),j.viewport(T.copy(ae).multiplyScalar(A).round())},this.getScissor=function(e){return e.copy(oe)},this.setScissor=function(e,t,n,r){e.isVector4?oe.set(e.x,e.y,e.z,e.w):oe.set(e,t,n,r),j.scissor(E.copy(oe).multiplyScalar(A).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(e){j.setScissorTest(se=e)},this.setOpaqueSort=function(e){re=e},this.setTransparentSort=function(e){ie=e},this.getClearColor=function(e){return e.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor.apply(ot,arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha.apply(ot,arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(C!==null){let t=C.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=C.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=ot.getClearColor(),r=ot.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(p[0]=i,p[1]=a,p[2]=o,p[3]=r,N.clearBufferuiv(N.COLOR,0,p)):(m[0]=i,m[1]=a,m[2]=o,m[3]=r,N.clearBufferiv(N.COLOR,0,m))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,vt,!1),t.removeEventListener(`webglcontextrestored`,yt,!1),t.removeEventListener(`webglcontextcreationerror`,bt,!1),nt.dispose(),rt.dispose(),M.dispose(),Se.dispose(),Ce.dispose(),Ee.dispose(),pt.dispose(),mt.dispose(),et.dispose(),_t.dispose(),_t.removeEventListener(`sessionstart`,P),_t.removeEventListener(`sessionend`,F),wt.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=he);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=function(e,t,n,r,i){!0!==t.isScene&&(t=he),xe.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=C===null?y.outputColorSpace:!0===C.isXRRenderTarget?C.texture.colorSpace:ut,c=(r.isMeshStandardMaterial?Ce:Se).get(r.envMap||o),l=!0===r.vertexColors&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(C!==null&&!0!==C.isXRRenderTarget||(m=y.toneMapping));let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=h===void 0?0:h.length,v=M.get(r),b=g.state.lights;if(!0===le&&(!0===ue||e!==ee)){let t=e===ee&&r.id===w;it.setState(r,e,t)}let x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||v.outputColorSpace!==s||i.isBatchedMesh&&!1===v.batching?x=!0:i.isBatchedMesh||!0!==v.batching?i.isBatchedMesh&&!0===v.batchingColor&&i.colorTexture===null||i.isBatchedMesh&&!1===v.batchingColor&&i.colorTexture!==null||i.isInstancedMesh&&!1===v.instancing?x=!0:i.isInstancedMesh||!0!==v.instancing?i.isSkinnedMesh&&!1===v.skinning?x=!0:i.isSkinnedMesh||!0!==v.skinning?i.isInstancedMesh&&!0===v.instancingColor&&i.instanceColor===null||i.isInstancedMesh&&!1===v.instancingColor&&i.instanceColor!==null||i.isInstancedMesh&&!0===v.instancingMorph&&i.morphTexture===null||i.isInstancedMesh&&!1===v.instancingMorph&&i.morphTexture!==null||v.envMap!==c||!0===r.fog&&v.fog!==a?x=!0:v.numClippingPlanes===void 0||v.numClippingPlanes===it.numPlanes&&v.numIntersection===it.numIntersection?(v.vertexAlphas!==l||v.vertexTangents!==u||v.morphTargets!==d||v.morphNormals!==f||v.morphColors!==p||v.toneMapping!==m||v.morphTargetsCount!==_)&&(x=!0):x=!0:x=!0:x=!0:x=!0:(x=!0,v.__version=r.version);let S=v.currentProgram;!0===x&&(S=sn(r,t,i));let T=!1,E=!1,D=!1,O=S.getUniforms(),k=v.uniforms;if(j.useProgram(S.program)&&(D=E=T=!0),r.id!==w&&(w=r.id,E=!0),T||ee!==e){j.buffers.depth.getReversed()?(de.copy(e.projectionMatrix),function(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}(de),function(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=1-t[14])}(de),O.setValue(N,`projectionMatrix`,de)):O.setValue(N,`projectionMatrix`,e.projectionMatrix),O.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(N,pe.setFromMatrixPosition(e.matrixWorld)),ye.logarithmicDepthBuffer&&O.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(N,`isOrthographic`,!0===e.isOrthographicCamera),ee!==e&&(ee=e,D=E=!0)}if(i.isSkinnedMesh){O.setOptional(N,i,`bindMatrix`),O.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(N,`boneTexture`,e.boneTexture,xe))}i.isBatchedMesh&&(O.setOptional(N,i,`batchingTexture`),O.setValue(N,`batchingTexture`,i._matricesTexture,xe),O.setOptional(N,i,`batchingIdTexture`),O.setValue(N,`batchingIdTexture`,i._indirectTexture,xe),O.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(N,`batchingColorTexture`,i._colorsTexture,xe));let te=n.morphAttributes;te.position===void 0&&te.normal===void 0&&te.color===void 0||st.update(i,n,S),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(N,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(k.envMap.value=c,k.flipEnvMap.value=c.isCubeTexture&&!1===c.isRenderTargetTexture?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),E&&(O.setValue(N,`toneMappingExposure`,y.toneMappingExposure),v.needsLights&&(ie=D,(re=k).ambientLightColor.needsUpdate=ie,re.lightProbe.needsUpdate=ie,re.directionalLights.needsUpdate=ie,re.directionalLightShadows.needsUpdate=ie,re.pointLights.needsUpdate=ie,re.pointLightShadows.needsUpdate=ie,re.spotLights.needsUpdate=ie,re.spotLightShadows.needsUpdate=ie,re.rectAreaLights.needsUpdate=ie,re.hemisphereLights.needsUpdate=ie),a&&!0===r.fog&&tt.refreshFogUniforms(k,a),tt.refreshMaterialUniforms(k,r,A,ne,g.state.transmissionRenderTarget[e.id]),ad.upload(N,cn(v),k,xe));var re,ie;if(r.isShaderMaterial&&!0===r.uniformsNeedUpdate&&(ad.upload(N,cn(v),k,xe),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(N,`center`,i.center),O.setValue(N,`modelViewMatrix`,i.modelViewMatrix),O.setValue(N,`normalMatrix`,i.normalMatrix),O.setValue(N,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];mt.update(n,S),mt.bind(n,S)}}return S}(e,t,n,r,i);j.setMaterial(r,o);let c=n.index,l=1;if(!0===r.wireframe){if((c=Te.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f,h;if(m<0||m===1/0)return;pt.setup(i,r,s,n,c);let _=ct;if(c!==null&&(h=we.get(c),(_=dt).setIndex(h)),i.isMesh)!0===r.wireframe?(j.setLineWidth(r.wireframeLinewidth*_e()),_.setMode(N.LINES)):_.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),j.setLineWidth(e*_e()),i.isLineSegments?_.setMode(N.LINES):i.isLineLoop?_.setMode(N.LINE_LOOP):_.setMode(N.LINE_STRIP)}else i.isPoints?_.setMode(N.POINTS):i.isSprite&&_.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)_.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(ve.get(`WEBGL_multi_draw`))_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?we.get(c).bytesPerElement:1,o=M.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),_.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)_.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(f,m,t)}else _.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),g=rt.get(n),g.init(t),v.push(g),n.traverseVisible((function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))})),e!==n&&e.traverseVisible((function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))})),g.setupLights();let r=new Set;return e.traverse((function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];St(a,n,e),r.add(a)}else St(t,n,e),r.add(t)}})),v.pop(),g=null,r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise((t=>{function n(){r.forEach((function(e){M.get(e).currentProgram.isReady()&&r.delete(e)})),r.size===0?t(e):setTimeout(n,10)}ve.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()}))};let Ct=null;function P(){wt.stop()}function F(){wt.start()}let wt=new gs;function Tt(e,t,n,r){if(!1===e.visible)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)!0===e.autoUpdate&&e.update(t);else if(e.isLight)g.pushLight(e),e.castShadow&&g.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||ce.intersectsSprite(e)){r&&me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(fe);let t=Ee.update(e),i=e.material;i.visible&&h.push(e,t,i,n,me.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||ce.intersectsObject(e))){let t=Ee.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),me.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),me.copy(e.boundingSphere.center)),me.applyMatrix4(e.matrixWorld).applyMatrix4(fe)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&h.push(e,t,s,n,me.z,o)}}else i.visible&&h.push(e,t,i,n,me.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Tt(i[e],t,n,r)}function en(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;g.setupLightsView(n),!0===le&&it.setGlobalState(y.clippingPlanes,n),r&&j.viewport(T.copy(r)),i.length>0&&an(i,t,n),a.length>0&&an(a,t,n),o.length>0&&an(o,t,n),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function rn(e,t,n,r){if((!0===n.isScene?n.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[r.id]===void 0&&(g.state.transmissionRenderTarget[r.id]=new bn(1,1,{generateMipmaps:!0,type:ve.has(`EXT_color_buffer_half_float`)||ve.has(`EXT_color_buffer_float`)?1016:1009,minFilter:1008,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nn.workingColorSpace}));let a=g.state.transmissionRenderTarget[r.id],o=r.viewport||T;a.setSize(o.z,o.w);let s=y.getRenderTarget();y.setRenderTarget(a),y.getClearColor(O),(k=y.getClearAlpha())<1&&y.setClearColor(0xffffff,.5),y.clear(),ge&&ot.render(n);let c=y.toneMapping;y.toneMapping=0;let l=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),g.setupLightsView(r),!0===le&&it.setGlobalState(y.clippingPlanes,r),an(e,n,r),xe.updateMultisampleRenderTarget(a),xe.updateRenderTargetMipmap(a),!1===ve.has(`WEBGL_multisampled_render_to_texture`)){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,on(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}!0===e&&(xe.updateMultisampleRenderTarget(a),xe.updateRenderTargetMipmap(a))}y.setRenderTarget(s),y.setClearColor(O,k),l!==void 0&&(r.viewport=l),y.toneMapping=c}function an(e,t,n){let r=!0===t.isScene?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=r===null?a.material:r,l=a.group;o.layers.test(n.layers)&&on(o,t,n,s,c,l)}}function on(e,t,n,r,i,a){e.onBeforeRender(y,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(y,t,n,r,e,a),!0===i.transparent&&i.side===2&&!1===i.forceSinglePass?(i.side=1,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=2):y.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(y,t,n,r,i,a)}function sn(e,t,n){!0!==t.isScene&&(t=he);let r=M.get(e),i=g.state.lights,a=g.state.shadowsArray,o=i.state.version,s=et.getParameters(e,i.state,a,t,n),c=et.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?Ce:Se).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,xt),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return ln(e,s),u}else s.uniforms=et.getUniforms(e),e.onBeforeCompile(s,y),u=et.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(e.isShaderMaterial||e.isRawShaderMaterial)&&!0!==e.clipping||(d.clippingPlanes=it.uniform),ln(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&!0===e.lights,r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ad.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ln(e,t){let n=M.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}wt.setAnimationLoop((function(e){Ct&&Ct(e)})),typeof self<`u`&&wt.setContext(self),this.setAnimationLoop=function(e){Ct=e,_t.setAnimationLoop(e),e===null?wt.stop():wt.start()},_t.addEventListener(`sessionstart`,P),_t.addEventListener(`sessionend`,F),this.render=function(e,t){if(t!==void 0&&!0!==t.isCamera)return void console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);if(!0===b)return;if(!0===e.matrixWorldAutoUpdate&&e.updateMatrixWorld(),t.parent===null&&!0===t.matrixWorldAutoUpdate&&t.updateMatrixWorld(),!0===_t.enabled&&!0===_t.isPresenting&&(!0===_t.cameraAutoUpdate&&_t.updateCamera(t),t=_t.getCamera()),!0===e.isScene&&e.onBeforeRender(y,e,t,C),g=rt.get(e,v.length),g.init(t),v.push(g),fe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ce.setFromProjectionMatrix(fe),ue=this.localClippingEnabled,le=it.init(this.clippingPlanes,ue),h=nt.get(e,_.length),h.init(),_.push(h),!0===_t.enabled&&!0===_t.isPresenting){let e=y.xr.getDepthSensingMesh();e!==null&&Tt(e,t,-1/0,y.sortObjects)}Tt(e,t,0,y.sortObjects),h.finish(),!0===y.sortObjects&&h.sort(re,ie),(ge=!1===_t.enabled||!1===_t.isPresenting||!1===_t.hasDepthSensing())&&ot.addToRenderList(h,e),this.info.render.frame++,!0===le&&it.beginShadows();let n=g.state.shadowsArray;at.render(n,e,t),!0===le&&it.endShadows(),!0===this.info.autoReset&&this.info.reset();let r=h.opaque,i=h.transmissive;if(g.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)rn(r,i,e,n[t]);ge&&ot.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];en(h,e,r,r.viewport)}}else i.length>0&&rn(r,i,e,t),ge&&ot.render(e),en(h,e,t);C!==null&&(xe.updateMultisampleRenderTarget(C),xe.updateRenderTargetMipmap(C)),!0===e.isScene&&e.onAfterRender(y,e,t),pt.resetDefaultState(),w=-1,ee=null,v.pop(),v.length>0?(g=v[v.length-1],!0===le&&it.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),h=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(e,t,n){M.get(e.texture).__webglTexture=t,M.get(e.depthTexture).__webglTexture=n;let r=M.get(e);r.__hasExternalTextures=!0,r.__autoAllocateDepthBuffer=n===void 0,r.__autoAllocateDepthBuffer||!0===ve.has(`WEBGL_multisampled_render_to_texture`)&&(console.warn(`THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided`),r.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(e,t){let n=M.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){C=e,x=t,S=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=M.get(e);if(s.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(N.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)xe.setupRenderTarget(e);else if(s.__hasExternalTextures)xe.rebindTextures(e,M.get(e.texture).__webglTexture,M.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&M.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);xe.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=M.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&!1===xe.useMultisampledRTT(e)?M.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,T.copy(e.viewport),E.copy(e.scissor),D=e.scissorTest}else T.copy(ae).multiplyScalar(A).floor(),E.copy(oe).multiplyScalar(A).floor(),D=se;if(j.bindFramebuffer(N.FRAMEBUFFER,i)&&r&&j.drawBuffers(e,i),j.viewport(T),j.scissor(E),j.setScissorTest(D),a){let r=M.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=M.get(e.texture),i=t||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,n||0,i)}w=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o){if(!e||!e.isWebGLRenderTarget)return void console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let s=M.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){j.bindFramebuffer(N.FRAMEBUFFER,s);try{let o=e.texture,s=o.format,c=o.type;if(!ye.textureFormatReadable(s))return void console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);if(!ye.textureTypeReadable(c))return void console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,ft.convert(s),ft.convert(c),a)}finally{let e=C===null?null:M.get(C).__webglFramebuffer;j.bindFramebuffer(N.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o){if(!e||!e.isWebGLRenderTarget)throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let s=M.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){let o=e.texture,c=o.format,l=o.type;if(!ye.textureFormatReadable(c))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!ye.textureTypeReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){j.bindFramebuffer(N.FRAMEBUFFER,s);let e=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,e),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,ft.convert(c),ft.convert(l),0);let o=C===null?null:M.get(C).__webglFramebuffer;j.bindFramebuffer(N.FRAMEBUFFER,o);let u=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await function(e,t,n){return new Promise((function(r,i){setTimeout((function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}),n)}))}(N,u,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,e),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.deleteBuffer(e),N.deleteSync(u),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){!0!==e.isTexture&&(tn(`WebGLRenderer: copyFramebufferToTexture function signature has changed.`),t=arguments[0]||null,e=arguments[1]);let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;xe.setTexture2D(e,0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),j.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0){let a,o,s,c,l,u,d,f,p;!0!==e.isTexture&&(tn(`WebGLRenderer: copyTextureToTexture function signature has changed.`),r=arguments[0]||null,e=arguments[1],t=arguments[2],i=arguments[3]||0,n=null);let m=e.isCompressedTexture?e.mipmaps[i]:e.image;n===null?(a=m.width,o=m.height,s=m.depth||1,u=l=c=0):(a=n.max.x-n.min.x,o=n.max.y-n.min.y,s=n.isBox3?n.max.z-n.min.z:1,c=n.min.x,l=n.min.y,u=n.isBox3?n.min.z:0),r===null?p=f=d=0:(d=r.x,f=r.y,p=r.z);let h=ft.convert(t.format),g=ft.convert(t.type),_;t.isData3DTexture?(xe.setTexture3D(t,0),_=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(xe.setTexture2DArray(t,0),_=N.TEXTURE_2D_ARRAY):(xe.setTexture2D(t,0),_=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let v=N.getParameter(N.UNPACK_ROW_LENGTH),y=N.getParameter(N.UNPACK_IMAGE_HEIGHT),b=N.getParameter(N.UNPACK_SKIP_PIXELS),x=N.getParameter(N.UNPACK_SKIP_ROWS),S=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,m.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,m.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,c),N.pixelStorei(N.UNPACK_SKIP_ROWS,l),N.pixelStorei(N.UNPACK_SKIP_IMAGES,u);let C=e.isDataArrayTexture||e.isData3DTexture,w=t.isDataArrayTexture||t.isData3DTexture;if(e.isRenderTargetTexture||e.isDepthTexture){let n=M.get(e),r=M.get(t),m=M.get(n.__renderTarget),h=M.get(r.__renderTarget);j.bindFramebuffer(N.READ_FRAMEBUFFER,m.__webglFramebuffer),j.bindFramebuffer(N.DRAW_FRAMEBUFFER,h.__webglFramebuffer);for(let n=0;n<s;n++)C&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,M.get(e).__webglTexture,i,u+n),e.isDepthTexture?(w&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,M.get(t).__webglTexture,i,p+n),N.blitFramebuffer(c,l,a,o,d,f,a,o,N.DEPTH_BUFFER_BIT,N.NEAREST)):w?N.copyTexSubImage3D(_,i,d,f,p+n,c,l,a,o):N.copyTexSubImage2D(_,i,d,f,p+n,c,l,a,o);j.bindFramebuffer(N.READ_FRAMEBUFFER,null),j.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else w?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(_,i,d,f,p,a,o,s,h,g,m.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(_,i,d,f,p,a,o,s,h,m.data):N.texSubImage3D(_,i,d,f,p,a,o,s,h,g,m):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,i,d,f,a,o,h,g,m.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,i,d,f,m.width,m.height,h,m.data):N.texSubImage2D(N.TEXTURE_2D,i,d,f,a,o,h,g,m);N.pixelStorei(N.UNPACK_ROW_LENGTH,v),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,y),N.pixelStorei(N.UNPACK_SKIP_PIXELS,b),N.pixelStorei(N.UNPACK_SKIP_ROWS,x),N.pixelStorei(N.UNPACK_SKIP_IMAGES,S),i===0&&t.generateMipmaps&&N.generateMipmap(_),j.unbindTexture()},this.copyTextureToTexture3D=function(e,t,n=null,r=null,i=0){return!0!==e.isTexture&&(tn(`WebGLRenderer: copyTextureToTexture3D function signature has changed.`),n=arguments[0]||null,r=arguments[1]||null,e=arguments[2],t=arguments[3],i=arguments[4]||0),tn(`WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.`),this.copyTextureToTexture(e,t,n,r,i)},this.initRenderTarget=function(e){M.get(e).__webglFramebuffer===void 0&&xe.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?xe.setTextureCube(e,0):e.isData3DTexture?xe.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?xe.setTexture2DArray(e,0):xe.setTexture2D(e,0),j.unbindTexture()},this.resetState=function(){x=0,S=0,C=null,j.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return N}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=nn._getDrawingBufferColorSpace(e),t.unpackColorSpace=nn._getUnpackColorSpace()}},ip=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new R(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ap=class extends Ti{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};new I,new I,new I,new I,new P,new P,new L,new I,new I,new I,new P,new P,new P,new I,new I,new I,new vn,new vn,new I,new L,new I,new _r,new L,new Tr;var op=class extends _n{constructor(e=null,t=1,n=1,r,i,a,o,s,c=1003,l=1003,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};new L,new L;var sp=class extends Ca{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cp=new L,lp=new L,up=[],dp=new En,fp=new L,pp=new yo,mp=new _r,hp=class extends yo{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sp(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,fp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new En),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cp),dp.copy(e.boundingBox).applyMatrix4(cp),this.boundingBox.union(dp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _r),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cp),mp.copy(e.boundingSphere).applyMatrix4(cp),this.boundingSphere.union(mp)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(pp.geometry=this.geometry,pp.material=this.material,pp.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mp.copy(this.boundingSphere),mp.applyMatrix4(n),!1!==e.ray.intersectsSphere(mp)))for(let i=0;i<r;i++){this.getMatrixAt(i,cp),lp.multiplyMatrices(n,cp),pp.matrixWorld=lp,pp.raycast(e,up);for(let e=0,n=up.length;e<n;e++){let n=up[e];n.instanceId=i,n.object=this,t.push(n)}up.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new sp(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new op(new Float32Array(r*this.count),r,this.count,1028,1015));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},gp=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){let i=this.pool,a=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1,index:-1});let o=i[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=r}reset(){this.list.length=0,this.index=0}};new L,new R(1,1,1),new hs,new En,new _r,new I,new I,new I,new gp,new yo,new I,new I,new L,new Tr,new _r,new I,new I,new I,new I;var _p=class extends ya{static get type(){return`PointsMaterial`}constructor(e){super(),this.isPointsMaterial=!0,this.color=new R(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vp=new L,yp=new Tr,bp=new _r,xp=new I,Sp=class extends Ti{constructor(e=new oo,t=new _p){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bp.copy(n.boundingSphere),bp.applyMatrix4(r),bp.radius+=i,!1===e.ray.intersectsSphere(bp))return;vp.copy(r).invert(),yp.copy(e.ray).applyMatrix4(vp);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null)for(let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);n<i;n++){let i=c.getX(n);xp.fromBufferAttribute(l,i),Cp(xp,i,s,r,e,t,this)}else for(let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);n<i;n++)xp.fromBufferAttribute(l,n),Cp(xp,n,s,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Cp(e,t,n,r,i,a,o){let s=yp.distanceSqToPoint(e);if(s<n){let n=new I;yp.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var wp=class extends _n{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tp=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200}getPoint(){return console.warn(`THREE.Curve: .getPoint() not implemented.`),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o,s=0,c=i-1;for(;s<=c;)if(r=Math.floor(s+(c-s)/2),(o=n[r]-a)<0)s=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===a)return r/(i-1);let l=n[r];return(r+(a-l)/(n[r+1]-l))/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new P:new I);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,r=[],i=[],a=[],o=new I,s=new L;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new I)}i[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(bt(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(!0===t){let t=Math.acos(bt(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ep=class extends Tp{constructor(e=0,t=0,n=1,r=1,i=0,a=2*Math.PI,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new P){let n=2*Math.PI,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),!0!==this.aClockwise||i||(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},em=class extends Ep{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function tm(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i;return e+t*i+n*a+a*i*r}}}var nm=new I,rm=new tm,im=new tm,am=new tm,om=class extends Tp{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new I){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a,o,s=Math.floor(i),c=i-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/r)+1)*r:c===0&&s===r-1&&(s=r-2,c=1),this.closed||s>0?a=n[(s-1)%r]:(nm.subVectors(n[0],n[1]).add(n[0]),a=nm);let l=n[s%r],u=n[(s+1)%r];if(this.closed||s+2<r?o=n[(s+2)%r]:(nm.subVectors(n[r-1],n[r-2]).add(n[r-1]),o=nm),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=a.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(o)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),rm.initNonuniformCatmullRom(a.x,l.x,u.x,o.x,t,n,r),im.initNonuniformCatmullRom(a.y,l.y,u.y,o.y,t,n,r),am.initNonuniformCatmullRom(a.z,l.z,u.z,o.z,t,n,r)}else this.curveType===`catmullrom`&&(rm.initCatmullRom(a.x,l.x,u.x,o.x,this.tension),im.initCatmullRom(a.y,l.y,u.y,o.y,this.tension),am.initCatmullRom(a.z,l.z,u.z,o.z,this.tension));return t.set(rm.calc(c),im.calc(c),am.calc(c)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new I().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sm(e,t,n,r,i){let a=.5*(r-t),o=.5*(i-n),s=e*e;return(2*n-2*r+a+o)*(e*s)+(-3*n+3*r-2*a-o)*s+a*e+n}function cm(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function lm(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var um=class extends Tp{constructor(e=new P,t=new P,n=new P,r=new P){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new P){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(lm(e,n.x,r.x,i.x,a.x),lm(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dm=class extends Tp{constructor(e=new I,t=new I,n=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new I){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(lm(e,n.x,r.x,i.x,a.x),lm(e,n.y,r.y,i.y,a.y),lm(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fm=class extends Tp{constructor(e=new P,t=new P){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new P){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pm=class extends Tp{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new I){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mm=class extends Tp{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=this.v0,r=this.v1,i=this.v2;return t.set(cm(e,n.x,r.x,i.x),cm(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hm=class extends Tp{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=this.v0,r=this.v1,i=this.v2;return t.set(cm(e,n.x,r.x,i.x),cm(e,n.y,r.y,i.y),cm(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gm=class extends Tp{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new P){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(sm(a,o.x,s.x,c.x,l.x),sm(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new P().fromArray(n))}return this}},_m=Object.freeze({__proto__:null,ArcCurve:em,CatmullRomCurve3:om,CubicBezierCurve:um,CubicBezierCurve3:dm,EllipseCurve:Ep,LineCurve:fm,LineCurve3:pm,QuadraticBezierCurve:mm,QuadraticBezierCurve3:hm,SplineCurve:gm}),vm=class extends Tp{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=!0===e.isVector2?`LineCurve`:`LineCurve3`;this.curves.push(new _m[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new _m[n.type]().fromJSON(n))}return this}},ym=class extends vm{constructor(e){super(),this.type=`Path`,this.currentPoint=new P,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fm(this.currentPoint.clone(),new P(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new mm(this.currentPoint.clone(),new P(e,t),new P(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new um(this.currentPoint.clone(),new P(e,t),new P(n,r),new P(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new gm([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Ep(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},bm=class e extends oo{constructor(e=[new P(0,-.5),new P(.5,0),new P(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=bt(r,0,2*Math.PI);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new I,d=new P,f=new I,p=new I,m=new I,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=0*g,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=0*g,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new z(a,3)),this.setAttribute(`uv`,new z(o,2)),this.setAttribute(`normal`,new z(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},xm=class e extends bm{constructor(e=1,t=1,n=4,r=8){let i=new ym;i.absarc(0,-t/2,e,1.5*Math.PI,0),i.absarc(0,t/2,e,0,.5*Math.PI),super(i.getPoints(n),r),this.type=`CapsuleGeometry`,this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(t){return new e(t.radius,t.length,t.capSegments,t.radialSegments)}},Sm=class e extends oo{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new I,l=new P;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new z(a,3)),this.setAttribute(`normal`,new z(o,3)),this.setAttribute(`uv`,new z(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cm=class e extends oo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=2*Math.PI){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;function _(n){let i=p,a=new P,m=new I,_=0,v=!0===n?e:t,y=!0===n?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=.5*n+.5,a.y=.5*i*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;!0===n?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,!0===n?1:2),g+=_}(function(){let a=new I,_=new I,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),!1===a&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new z(u,3)),this.setAttribute(`normal`,new z(d,3)),this.setAttribute(`uv`,new z(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wm=class e extends Cm{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=2*Math.PI){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tm=class e extends oo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)a[r][e]=e===0&&r===i?o:o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=3*t;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}(function(e){let n=new I,r=new I,i=new I;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new I;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new I;for(let n=0;n<i.length;n+=3){e.x=i[n+0],e.y=i[n+1],e.z=i[n+2];let r=u(e)/2/Math.PI+.5,o=(t=e,Math.atan2(-t.y,Math.sqrt(t.x*t.x+t.z*t.z))/Math.PI+.5);a.push(r,1-o)}var t;(function(){let e=new I,t=new I,n=new I,r=new I,o=new P,s=new P,c=new P;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new z(i,3)),this.setAttribute(`normal`,new z(i.slice(),3)),this.setAttribute(`uv`,new z(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},Em=class e extends Tm{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},eh=new I,th=new I,nh=new I,rh=new fa,ih=class extends oo{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.cos(_t*t),r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=[0,0,0],s=[`a`,`b`,`c`],c=[,,,],l={},u=[];for(let e=0;e<a;e+=3){r?(o[0]=r.getX(e),o[1]=r.getX(e+1),o[2]=r.getX(e+2)):(o[0]=e,o[1]=e+1,o[2]=e+2);let{a:t,b:a,c:d}=rh;if(t.fromBufferAttribute(i,o[0]),a.fromBufferAttribute(i,o[1]),d.fromBufferAttribute(i,o[2]),rh.getNormal(nh),c[0]=`${Math.round(t.x*1e4)},${Math.round(t.y*1e4)},${Math.round(t.z*1e4)}`,c[1]=`${Math.round(a.x*1e4)},${Math.round(a.y*1e4)},${Math.round(a.z*1e4)}`,c[2]=`${Math.round(d.x*1e4)},${Math.round(d.y*1e4)},${Math.round(d.z*1e4)}`,c[0]!==c[1]&&c[1]!==c[2]&&c[2]!==c[0])for(let e=0;e<3;e++){let t=(e+1)%3,r=c[e],i=c[t],a=rh[s[e]],d=rh[s[t]],f=`${r}_${i}`,p=`${i}_${r}`;p in l&&l[p]?(nh.dot(l[p].normal)<=n&&(u.push(a.x,a.y,a.z),u.push(d.x,d.y,d.z)),l[p]=null):f in l||(l[f]={index0:o[e],index1:o[t],normal:nh.clone()})}}for(let e in l)if(l[e]){let{index0:t,index1:n}=l[e];eh.fromBufferAttribute(i,t),th.fromBufferAttribute(i,n),u.push(eh.x,eh.y,eh.z),u.push(th.x,th.y,th.z)}this.setAttribute(`position`,new z(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ah=class extends ym{constructor(e){super(e),this.uuid=yt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ym().fromJSON(n))}return this}},oh=function(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=sh(e,0,i,n,!0),o=[],s,c,l,u,d,f,p;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[],a,o,s,c,l;for(a=0,o=t.length;a<o;a++)s=t[a]*r,c=a<o-1?t[a+1]*r:e.length,(l=sh(e,s,c,r,!1))===l.next&&(l.steiner=!0),i.push(vh(l));for(i.sort(mh),a=0;a<i.length;a++)n=hh(i[a],n);return n}(e,t,a,n)),e.length>80*n){s=l=e[0],c=u=e[1];for(let t=n;t<i;t+=n)d=e[t],f=e[t+1],d<s&&(s=d),f<c&&(c=f),d>l&&(l=d),f>u&&(u=f);p=Math.max(l-s,u-c),p=p===0?0:32767/p}return lh(a,o,n,s,c,p,0),o};function sh(e,t,n,r,i){let a,o;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(a=t;a<n;a+=r)o=tg(a,e[a],e[a+1],o);else for(a=n-r;a>=t;a-=r)o=tg(a,e[a],e[a+1],o);return o&&Sh(o,o.next)&&(ng(o),o=o.next),o}function ch(e,t){if(!e)return e;t||=e;let n,r=e;do if(n=!1,r.steiner||!Sh(r,r.next)&&xh(r.prev,r,r.next)!==0)r=r.next;else{if(ng(r),(r=t=r.prev)===r.next)break;n=!0}while(n||r!==t);return t}function lh(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=_h(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n,r,i,a,o,s,c,l=1;do{for(n=e,a=e=null,o=0;n;){for(o++,r=n,t=s=0;t<l&&(s++,r=r.nextZ);t++);for(c=l;s>0||c>0&&r;)s!==0&&(c===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,s--):(i=r,r=r.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;n=r}a.nextZ=null,l*=2}while(o>1)}(i)}(e,r,i,a);let s,c,l=e;for(;e.prev!==e.next;)if(s=e.prev,c=e.next,a?dh(e,r,i,a):uh(e))t.push(s.i/n|0),t.push(e.i/n|0),t.push(c.i/n|0),ng(e),e=c.next,l=c.next;else if((e=c)===l){o?o===1?lh(e=fh(ch(e),t,n),t,n,r,i,a,2):o===2&&ph(e,t,n,r,i,a):lh(ch(e),t,n,r,i,a,1);break}}function uh(e){let t=e.prev,n=e.next;if(xh(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=r<i?r<a?r:a:i<a?i:a,u=o<s?o<c?o:c:s<c?s:c,d=r>i?r>a?r:a:i>a?i:a,f=o>s?o>c?o:c:s>c?s:c,p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&yh(r,o,i,s,a,c,p.x,p.y)&&xh(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function dh(e,t,n,r){let i=e.prev,a=e.next;if(xh(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=o<s?o<c?o:c:s<c?s:c,p=l<u?l<d?l:d:u<d?u:d,m=o>s?o>c?o:c:s>c?s:c,h=l>u?l>d?l:d:u>d?u:d,g=_h(f,p,t,n,r),_=_h(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&yh(o,l,s,u,c,d,v.x,v.y)&&xh(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&yh(o,l,s,u,c,d,y.x,y.y)&&xh(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&yh(o,l,s,u,c,d,v.x,v.y)&&xh(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&yh(o,l,s,u,c,d,y.x,y.y)&&xh(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function fh(e,t,n){let r=e;do{let i=r.prev,a=r.next.next;!Sh(i,a)&&Ch(i,r,r.next,a)&&Eh(i,a)&&Eh(a,i)&&(t.push(i.i/n|0),t.push(r.i/n|0),t.push(a.i/n|0),ng(r),ng(r.next),r=e=a),r=r.next}while(r!==e);return ch(r)}function ph(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&bh(o,e)){let s=eg(o,e);o=ch(o,o.next),s=ch(s,s.next),lh(o,t,n,r,i,a,0),lh(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function mh(e,t){return e.x-t.x}function hh(e,t){let n=function(e,t){let n,r=t,i=-1/0,a=e.x,o=e.y;do{if(o<=r.y&&o>=r.next.y&&r.next.y!==r.y){let e=r.x+(o-r.y)*(r.next.x-r.x)/(r.next.y-r.y);if(e<=a&&e>i&&(i=e,n=r.x<r.next.x?r:r.next,e===a))return n}r=r.next}while(r!==t);if(!n)return null;let s=n,c=n.x,l=n.y,u,d=1/0;r=n;do a>=r.x&&r.x>=c&&a!==r.x&&yh(o<l?a:i,o,c,l,o<l?i:a,o,r.x,r.y)&&(u=Math.abs(o-r.y)/(a-r.x),Eh(r,e)&&(u<d||u===d&&(r.x>n.x||r.x===n.x&&gh(n,r)))&&(n=r,d=u)),r=r.next;while(r!==s);return n}(e,t);if(!n)return t;let r=eg(n,e);return ch(r,r.next),ch(n,n.next)}function gh(e,t){return xh(e.prev,e,t.prev)<0&&xh(t.next,e,e.next)<0}function _h(e,t,n,r,i){return(e=0x55555555&((e=858993459&((e=0xf0f0f0f&((e=0xff00ff&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))|(t=0x55555555&((t=858993459&((t=0xf0f0f0f&((t=0xff00ff&((t=(t-r)*i|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function vh(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function yh(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function bh(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ch(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(Eh(e,t)&&Eh(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(xh(e.prev,e,t.prev)||xh(e,t.prev,t))||Sh(e,t)&&xh(e.prev,e,e.next)>0&&xh(t.prev,t,t.next)>0)}function xh(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Sh(e,t){return e.x===t.x&&e.y===t.y}function Ch(e,t,n,r){let i=Th(xh(e,t,n)),a=Th(xh(e,t,r)),o=Th(xh(n,r,e)),s=Th(xh(n,r,t));return i!==a&&o!==s||!(i!==0||!wh(e,n,t))||!(a!==0||!wh(e,r,t))||!(o!==0||!wh(n,e,r))||!(s!==0||!wh(n,t,r))}function wh(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Th(e){return e>0?1:e<0?-1:0}function Eh(e,t){return xh(e.prev,e,e.next)<0?xh(e,t,e.next)>=0&&xh(e,e.prev,t)>=0:xh(e,t,e.prev)<0||xh(e,e.next,t)<0}function eg(e,t){let n=new rg(e.i,e.x,e.y),r=new rg(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function tg(e,t,n,r){let i=new rg(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ng(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function rg(e,t,n){this.i=e,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var ig=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return .5*n}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ag(e),og(n,e);let a=e.length;t.forEach(ag);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,og(n,t[e]);let o=oh(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ag(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function og(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var sg=class e extends oo{constructor(e=new ah([new P(.5,.5),new P(-.5,.5),new P(-.5,-.5),new P(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?cg:t.UVGenerator,g,_,v,y,b,x=!1;m&&(g=m.getSpacedPoints(s),x=!0,l=!1,_=m.computeFrenetFrames(s,!1),v=new I,y=new I,b=new I),l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!ig.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];ig.isClockWise(t)&&(w[e]=t.reverse())}}let ee=ig.triangulateShape(C,w),T=C;for(let e=0,t=w.length;e<t;e++){let t=w[e];C=C.concat(t)}function E(e,t,n){return t||console.error(`THREE.ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let D=C.length,O=ee.length;function k(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=((n.x-l/f-p)*l-(n.y+c/f-m)*c)/(o*l-s*c);r=p+o*h-e.x,i=m+s*h-e.y;let g=r*r+i*i;if(g<=2)return new P(r,i);a=Math.sqrt(g/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new P(r/a,i/a)}let te=[];for(let e=0,t=T.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),te[e]=k(T[e],T[n],T[r]);let ne=[],A,re=te.concat();for(let e=0,t=w.length;e<t;e++){let t=w[e];A=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),A[e]=k(t[e],t[r],t[i]);ne.push(A),re=re.concat(A)}for(let e=0;e<p;e++){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=T.length;e<t;e++){let t=E(T[e],te[e],r);oe(t.x,t.y,-n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];A=ne[e];for(let e=0,i=t.length;e<i;e++){let i=E(t[e],A[e],r);oe(i.x,i.y,-n)}}}let ie=d+f;for(let e=0;e<D;e++){let t=l?E(C[e],re[e],ie):C[e];x?(y.copy(_.normals[0]).multiplyScalar(t.x),v.copy(_.binormals[0]).multiplyScalar(t.y),b.copy(g[0]).add(y).add(v),oe(b.x,b.y,b.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<D;t++){let n=l?E(C[t],re[t],ie):C[t];x?(y.copy(_.normals[e]).multiplyScalar(n.x),v.copy(_.binormals[e]).multiplyScalar(n.y),b.copy(g[e]).add(y).add(v),oe(b.x,b.y,b.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=T.length;e<t;e++){let t=E(T[e],te[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];A=ne[e];for(let e=0,i=t.length;e<i;e++){let i=E(t[e],A[e],r);x?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+2*p;e<n;e++){let n=D*e,a=D*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){le(e),le(t),le(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function ce(e,t,i,a){le(e),le(t),le(a),le(t),le(i),le(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function le(e){r.push(a[3*e+0]),r.push(a[3*e+1]),r.push(a[3*e+2])}function ue(e){i.push(e.x),i.push(e.y)}(function(){let e=r.length/3;if(l){let e=0,t=D*e;for(let e=0;e<O;e++){let n=ee[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+2*p,t=D*e;for(let e=0;e<O;e++){let n=ee[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<O;e++){let t=ee[e];se(t[2],t[1],t[0])}for(let e=0;e<O;e++){let t=ee[e];se(t[0]+D*s,t[1]+D*s,t[2]+D*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ae(T,t),t+=T.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}()}this.setAttribute(`position`,new z(r,3)),this.setAttribute(`uv`,new z(i,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new _m[i.type]().fromJSON(i)),new e(r,t.options)}},cg={generateTopUV:function(e,t,n,r,i){let a=t[3*n],o=t[3*n+1],s=t[3*r],c=t[3*r+1],l=t[3*i],u=t[3*i+1];return[new P(a,o),new P(s,c),new P(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[3*n],s=t[3*n+1],c=t[3*n+2],l=t[3*r],u=t[3*r+1],d=t[3*r+2],f=t[3*i],p=t[3*i+1],m=t[3*i+2],h=t[3*a],g=t[3*a+1],_=t[3*a+2];return Math.abs(s-u)<Math.abs(o-l)?[new P(o,1-c),new P(l,1-d),new P(f,1-m),new P(h,1-_)]:[new P(s,1-c),new P(u,1-d),new P(p,1-m),new P(g,1-_)]}},lg=class e extends Tm{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ug=class e extends Tm{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},dg=class e extends oo{constructor(e=.5,t=1,n=32,r=1,i=0,a=2*Math.PI){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/(r=Math.max(1,r)),f=new I,p=new P;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new z(s,3)),this.setAttribute(`normal`,new z(c,3)),this.setAttribute(`uv`,new z(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},fg=class e extends oo{constructor(e=new ah([new P(0,.5),new P(-.5,-.5),new P(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(!1===Array.isArray(e))c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;!1===ig.isClockWise(l)&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];!0===ig.isClockWise(t)&&(u[e]=t.reverse())}let d=ig.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}this.setIndex(n),this.setAttribute(`position`,new z(r,3)),this.setAttribute(`normal`,new z(i,3)),this.setAttribute(`uv`,new z(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},pg=class e extends oo{constructor(e=1,t=32,n=16,r=0,i=2*Math.PI,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new I,d=new I,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new z(p,3)),this.setAttribute(`normal`,new z(m,3)),this.setAttribute(`uv`,new z(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},mg=class e extends Tm{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},hg=class e extends oo{constructor(e=1,t=.4,n=12,r=48,i=2*Math.PI){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new I,u=new I,d=new I;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new z(o,3)),this.setAttribute(`normal`,new z(s,3)),this.setAttribute(`uv`,new z(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};function gg(e,t,n){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return!0!==n.has(r)&&!0!==n.has(i)&&(n.add(r),n.add(i),!0)}Object.freeze({__proto__:null,BoxGeometry:xo,CapsuleGeometry:xm,CircleGeometry:Sm,ConeGeometry:wm,CylinderGeometry:Cm,DodecahedronGeometry:Em,EdgesGeometry:ih,ExtrudeGeometry:sg,IcosahedronGeometry:lg,LatheGeometry:bm,OctahedronGeometry:ug,PlaneGeometry:vs,PolyhedronGeometry:Tm,RingGeometry:dg,ShapeGeometry:fg,SphereGeometry:pg,TetrahedronGeometry:mg,TorusGeometry:hg,TorusKnotGeometry:class e extends oo{constructor(e=1,t=.4,n=64,r=8,i=2,a=3){super(),this.type=`TorusKnotGeometry`,this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:i,q:a},n=Math.floor(n),r=Math.floor(r);let o=[],s=[],c=[],l=[],u=new I,d=new I,f=new I,p=new I,m=new I,h=new I,g=new I;for(let o=0;o<=n;++o){let v=o/n*i*Math.PI*2;_(v,i,a,e,f),_(v+.01,i,a,e,p),h.subVectors(p,f),g.addVectors(p,f),m.crossVectors(h,g),g.crossVectors(m,h),m.normalize(),g.normalize();for(let e=0;e<=r;++e){let i=e/r*Math.PI*2,a=-t*Math.cos(i),p=t*Math.sin(i);u.x=f.x+(a*g.x+p*m.x),u.y=f.y+(a*g.y+p*m.y),u.z=f.z+(a*g.z+p*m.z),s.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),l.push(o/n),l.push(e/r)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,s=(r+1)*(e-1)+t;o.push(n,i,s),o.push(i,a,s)}function _(e,t,n,r,i){let a=Math.cos(e),o=Math.sin(e),s=n/t*e,c=Math.cos(s);i.x=r*(2+c)*.5*a,i.y=r*(2+c)*o*.5,i.z=r*Math.sin(s)*.5}this.setIndex(o),this.setAttribute(`position`,new z(s,3)),this.setAttribute(`normal`,new z(c,3)),this.setAttribute(`uv`,new z(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},TubeGeometry:class e extends oo{constructor(e=new hm(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,s=new I,c=new P,l=new I,u=[],d=[],f=[],p=[];function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}(function(){for(let e=0;e<t;e++)m(e);m(!1===i?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new z(u,3)),this.setAttribute(`normal`,new z(d,3)),this.setAttribute(`uv`,new z(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new _m[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},WireframeGeometry:class extends oo{constructor(e=null){if(super(),this.type=`WireframeGeometry`,this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new I,i=new I;if(e.index!==null){let a=e.attributes.position,o=e.index,s=e.groups;s.length===0&&(s=[{start:0,count:o.count,materialIndex:0}]);for(let e=0,c=s.length;e<c;++e){let c=s[e],l=c.start;for(let e=l,s=l+c.count;e<s;e+=3)for(let s=0;s<3;s++){let c=o.getX(e+s),l=o.getX(e+(s+1)%3);r.fromBufferAttribute(a,c),i.fromBufferAttribute(a,l),!0===gg(r,i,n)&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}}else{let a=e.attributes.position;for(let e=0,o=a.count/3;e<o;e++)for(let o=0;o<3;o++){let s=3*e+o,c=3*e+(o+1)%3;r.fromBufferAttribute(a,s),i.fromBufferAttribute(a,c),!0===gg(r,i,n)&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}this.setAttribute(`position`,new z(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}});var _g=class extends ya{static get type(){return`MeshLambertMaterial`}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new R(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new R(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function vg(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var yg=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(e>=i)break e;{let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0}}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},bg=class extends yg{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ot,endingEnd:ot}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case st:i=e,o=2*t-n;break;case ct:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case st:a=e,s=2*n-t;break;case ct:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=.5*(n-t),l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},xg=class extends yg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Sg=class extends yg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Cg=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=vg(t,this.TimeBufferType),this.values=vg(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vg(e.times,Array),values:vg(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bg(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case rt:t=this.InterpolantFactoryMethodDiscrete;break;case it:t=this.InterpolantFactoryMethodLinear;break;case at:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw Error(t);this.setInterpolation(this.DefaultInterpolation)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rt;case this.InterpolantFactoryMethodLinear:return it;case this.InterpolantFactoryMethodSmooth:return at}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===at,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Cg.prototype.TimeBufferType=Float32Array,Cg.prototype.ValueBufferType=Float32Array,Cg.prototype.DefaultInterpolation=it;var wg=class extends Cg{constructor(e,t,n){super(e,t,n)}};wg.prototype.ValueTypeName=`bool`,wg.prototype.ValueBufferType=Array,wg.prototype.DefaultInterpolation=rt,wg.prototype.InterpolantFactoryMethodLinear=void 0,wg.prototype.InterpolantFactoryMethodSmooth=void 0;var Tg=class extends Cg{};Tg.prototype.ValueTypeName=`color`;var Eg=class extends Cg{};Eg.prototype.ValueTypeName=`number`;var e_=class extends yg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Cn.slerpFlat(i,0,a,c-o,a,c,s);return i}},t_=class extends Cg{InterpolantFactoryMethodLinear(e){return new e_(this.times,this.values,this.getValueSize(),e)}};t_.prototype.ValueTypeName=`quaternion`,t_.prototype.InterpolantFactoryMethodSmooth=void 0;var n_=class extends Cg{constructor(e,t,n){super(e,t,n)}};n_.prototype.ValueTypeName=`string`,n_.prototype.ValueBufferType=Array,n_.prototype.DefaultInterpolation=rt,n_.prototype.InterpolantFactoryMethodLinear=void 0,n_.prototype.InterpolantFactoryMethodSmooth=void 0;var r_=class extends Cg{};r_.prototype.ValueTypeName=`vector`,new class{constructor(e,t,n){let r=this,i,a=!1,o=0,s=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(e){s++,!1===a&&r.onStart!==void 0&&r.onStart(e,o,s),a=!0},this.itemEnd=function(e){o++,r.onProgress!==void 0&&r.onProgress(e,o,s),o===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return i?i(e):e},this.setURLModifier=function(e){return i=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null}}};var i_=class extends Ti{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new R(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},a_=class extends i_{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Ti.DEFAULT_UP),this.updateMatrix(),this.groundColor=new R(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},o_=new L,s_=new I,c_=new I,l_=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new P(512,512),this.map=null,this.mapPass=null,this.matrix=new L,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new P(1,1),this._viewportCount=1,this._viewports=[new vn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;s_.setFromMatrixPosition(e.matrixWorld),t.position.copy(s_),c_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(c_),t.updateMatrixWorld(),o_.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(o_),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(o_)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};new L,new I,new I;var u_=class extends l_{constructor(){super(new nc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},d_=class extends i_{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Ti.DEFAULT_UP),this.updateMatrix(),this.target=new Ti,this.shadow=new u_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};new L,new L,new L,new I,new Cn,new I,new I,new I,new Cn,new I,new I;var f_=`\\[\\]\\.:\\/`,p_=RegExp(`[`+f_+`]`,`g`),m_=`[^`+f_+`]`,h_=`[^`+f_.replace(`\\.`,``)+`]`,g_=RegExp(`^`+`((?:WC+[\\/:])*)`.replace(`WC`,m_)+`(WCOD+)?`.replace(`WCOD`,h_)+`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,m_)+`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,m_)+`$`),__=[`material`,`materials`,`bones`,`map`],v_=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(p_,``)}static parseTrackName(e){let t=g_.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);__.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material)return void console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);if(!t.material.materials)return void console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);t=t.material.materials;break;case`bones`:if(!t.skeleton)return void console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material)return void console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);if(!t.material.map)return void console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);t=t.material.map;break;default:if(t[r]===void 0)return void console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);t=t[r]}if(e!==void 0){if(t[e]===void 0)return void console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.needsUpdate===void 0?t.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate):s=this.Versioning.NeedsUpdate;let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry)return void console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);if(!t.geometry.morphAttributes)return void console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};v_.Composite=class{constructor(e,t,n){let r=n||v_.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},v_.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},v_.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},v_.prototype.GetterByBindingType=[v_.prototype._getValue_direct,v_.prototype._getValue_array,v_.prototype._getValue_arrayElement,v_.prototype._getValue_toArray],v_.prototype.SetterByBindingTypeAndVersioning=[[v_.prototype._setValue_direct,v_.prototype._setValue_direct_setNeedsUpdate,v_.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[v_.prototype._setValue_array,v_.prototype._setValue_array_setNeedsUpdate,v_.prototype._setValue_array_setMatrixWorldNeedsUpdate],[v_.prototype._setValue_arrayElement,v_.prototype._setValue_arrayElement_setNeedsUpdate,v_.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[v_.prototype._setValue_fromArray,v_.prototype._setValue_fromArray_setNeedsUpdate,v_.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],new L,new P,new I,new I,new I,new I,new L,new L,new I,new R,new R,new I,new I,new I,new I,new es,new En,new I,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`170`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`170`);var y_=new Map;function H(e,t={}){let n=e+`|`+(t.map?t.map.uuid:``)+`|`+(t.rim??.3)+`|`+(t.glow||0)+`|`+ +!!t.vc+`|`+(t.side||0)+`|`+(t.alpha??1)+`|`+(t.cut||0);if(y_.has(n))return y_.get(n);let r=new _g({color:e,map:t.map||null,vertexColors:!!t.vc,side:t.side||0});t.glow&&(r.emissive=new R(e),r.emissiveIntensity=t.glow,t.map&&(r.emissiveMap=t.map)),t.alpha!==void 0&&t.alpha<1&&(r.transparent=!0,r.opacity=t.alpha),t.cut&&(r.alphaTest=t.cut);let i=t.rim??.3;return i&&(r.onBeforeCompile=e=>{e.uniforms.rimK={value:i},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float rimK;`).replace(`#include <opaque_fragment>`,`float rimF = 1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0);
outgoingLight += (diffuseColor.rgb * 0.6 + 0.4) * rimF * rimF * rimF * rimK * (0.4 + 0.6 * max(normal.y, 0.0));
#include <opaque_fragment>`)},r.customProgramCacheKey=()=>`rim`),y_.set(n,r),r}var b_=new Map,x_=(e,t)=>(b_.has(e)||b_.set(e,t()),b_.get(e)),U={ball:(e=1,t=20)=>x_(`b${e}|${t}`,()=>new pg(e,t,Math.round(t*.7))),cyl:(e,t,n,r=16,i=!1)=>x_(`c${e}|${t}|${n}|${r}|${i}`,()=>new Cm(e,t,n,r,1,i)),cone:(e,t,n=14)=>x_(`k${e}|${t}|${n}`,()=>new wm(e,t,n)),cap:(e,t)=>x_(`p${e}|${t}`,()=>new xm(e,t,6,14)),torus:(e,t,n=6.2832,r=28)=>x_(`t${e}|${t}|${n}|${r}`,()=>new hg(e,t,10,r,n)),box:(e,t,n)=>x_(`x${e}|${t}|${n}`,()=>new xo(e,t,n)),soft:(e,t,n,r=.08)=>x_(`s${e}|${t}|${n}|${r}`,()=>function(e,t,n,r){r=Math.min(r,e/2.05,t/2.05,n/2.05);let i=new ah,a=e/2-r,o=t/2-r;i.moveTo(-a,-o),i.lineTo(a,-o),i.lineTo(a,o),i.lineTo(-a,o);let s=new sg(i,{depth:n-2*r,bevelEnabled:!0,bevelSize:r,bevelThickness:r,bevelSegments:3,steps:1});return s.translate(0,0,-(n-2*r)/2),s}(e,t,n,r)),lathe:(e,t,n=24)=>x_(`l${e}`,()=>new bm(t.map(e=>new P(e[0],e[1])),n).rotateY(Math.PI)),star:(e=1,t=.3)=>x_(`st${e}|${t}`,()=>S_(function(e){let t=new ah;for(let n=0;n<10;n++){let r=n/10*6.2832+Math.PI/2,i=n%2?e*.5:e;t[n?`lineTo`:`moveTo`](Math.cos(r)*i,Math.sin(r)*i)}return t.closePath(),t}(e),t)),heart:(e=1,t=.3)=>x_(`h${e}|${t}`,()=>{var n,r;return S_((n=e,(r=new ah).moveTo(0,-n*.9),r.bezierCurveTo(-n*1.5,n*.05,-n*.8,n*1.15,0,n*.42),r.bezierCurveTo(n*.8,n*1.15,n*1.5,n*.05,0,-n*.9),r),t)})};function S_(e,t){let n=new sg(e,{depth:t,bevelEnabled:!0,bevelSize:t*.3,bevelThickness:t*.3,bevelSegments:2,curveSegments:10});return n.translate(0,0,-t/2),n}function W(e,t,n,r=0,i=0,a=0,o=1,s=o,c=o,l=!1){let u=new yo(t,n);return u.position.set(r,i,a),u.scale.set(o,s,c),u.castShadow=l,e.add(u),u}function C_(e,t,n,r={}){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`),e,t);let a=new wp(i);return a.colorSpace=lt,a.anisotropy=r.aniso||4,r.repeat&&(a.wrapS=a.wrapT=on,a.repeat.set(...r.repeat)),a}var w_=e=>{let t=parseInt(e.slice(1),16);return[t>>16,t>>8&255,t&255]},T_=(e,t,n)=>{let r=w_(e),i=w_(t);return`#`+r.map((e,t)=>Math.round(e+(i[t]-e)*n).toString(16).padStart(2,`0`)).join(``)},E_=(e,t=.25)=>T_(e,`#2a1a24`,t),e1=(e,t=.3)=>T_(e,`#ffffff`,t),t1=class{constructor(){this.p=[],this.n=[],this.c=[]}add(e,t,n=0,r=0,i=0,a={}){let o=e.index?e.toNonIndexed():e,s=new L;s.compose(new I(n,r,i),new Cn().setFromEuler(new ci(a.rx||0,a.ry||0,a.rz||0)),new I(a.sx??a.s??1,a.sy??a.s??1,a.sz??a.s??1)),a.in&&s.premultiply(a.in);let c=new F().getNormalMatrix(s),l=o.attributes.position,u=o.attributes.normal,d=new I,f=new R(t);for(let e=0;e<l.count;e++)d.fromBufferAttribute(l,e).applyMatrix4(s),this.p.push(d.x,d.y,d.z),d.fromBufferAttribute(u,e).applyMatrix3(c).normalize(),this.n.push(d.x,d.y,d.z),this.c.push(f.r,f.g,f.b);return this}geometry(){let e=new oo;return e.setAttribute(`position`,new z(this.p,3)),e.setAttribute(`normal`,new z(this.n,3)),e.setAttribute(`color`,new z(this.c,3)),e}mesh(e={}){let t=new yo(this.geometry(),e.basic?new ba({vertexColors:!0,fog:e.fog!==!1}):H(`#ffffff`,{vc:!0,rim:e.rim??.12}));return t.receiveShadow=!!e.receive,t.castShadow=!!e.cast,t}};function n1(e,t,n,r=0,i=1){return new L().compose(new I(e,t,n),new Cn().setFromEuler(new ci(0,r,0)),new I(i,i,i))}var G={HX:11.4,HZ:5.7,RIM_X:9.9,RIM_Y:2.75,RIM_R:.46,BOARD_X:10.5,THREE:5.7,BALL_R:.21},r1={gravity:14,halfSeconds:{short:45,regular:70,long:110},modes:{kitten:{name:`Kitten`,note:`Relaxed`,from:.06,to:.42,window:.34,meter:1.05},cat:{name:`Cat`,note:`Tricky`,from:.36,to:.68,window:.23,meter:.92},lion:{name:`Lion`,note:`Hard`,from:.62,to:1,window:.16,meter:.82}},green:.72,zoomSeconds:7,purr:{basket:17,three:24,dunk:17,pass:8,steal:13,block:15,mate:14,rebound:5},warmUpMisses:2,itemEvery:[11,17],laserSeconds:4.2,boxSeconds:4.5,giantSeconds:9,adaptLose:.09,adaptWin:.035},i1=[{id:`muffin`,name:`Muffin`,line:`Short legs, big shot`,coat:`#f5a65b`,mark:`#fff6e4`,belly:`#fff6e4`,eyes:`#4f9d93`,pattern:`tuxedo`,blaze:1,wear:{body:`bowtie`},body:`munchkin`,fluff:1,voice:1.25,skills:{speed:3,shot:4,jump:2,paws:3}},{id:`pickles`,name:`Pickles`,line:`Never sits still`,coat:`#9aa3a8`,mark:`#5e686e`,belly:`#e9edee`,eyes:`#8bc34a`,pattern:`stripes`,body:`normal`,fluff:0,voice:1,skills:{speed:4,shot:2,jump:3,paws:3}},{id:`domino`,name:`Domino`,line:`Always dressed up`,coat:`#3a3742`,mark:`#ffffff`,belly:`#ffffff`,eyes:`#f4c542`,pattern:`tuxedo`,body:`normal`,fluff:0,voice:.9,skills:{speed:3,shot:3,jump:3,paws:3}},{id:`waffles`,name:`Waffles`,line:`Naps, then dunks`,coat:`#f39a3f`,mark:`#cf6f1e`,belly:`#ffe3bd`,eyes:`#7a9e2f`,pattern:`stripes`,body:`chonk`,fluff:0,voice:.72,skills:{speed:2,shot:2,jump:5,paws:3}},{id:`coco`,name:`Coco`,line:`Quick on the sand`,coat:`#f3e4cf`,mark:`#6b4a3c`,belly:`#fbf3e6`,eyes:`#3f8fe0`,pattern:`points`,body:`normal`,fluff:0,voice:1.3,skills:{speed:5,shot:3,jump:2,paws:3}},{id:`shadow`,name:`Shadow`,line:`Steals the ball, and snacks`,coat:`#2b2838`,mark:`#3d3950`,belly:`#3d3950`,eyes:`#ffd23f`,pattern:`solid`,body:`normal`,fluff:0,voice:.82,skills:{speed:4,shot:2,jump:3,paws:5}},{id:`snowball`,name:`Snowball`,line:`Cool from far away`,coat:`#ffffff`,mark:`#e3eef5`,belly:`#ffffff`,eyes:`#4aa8e8`,pattern:`solid`,body:`normal`,fluff:1,voice:1.12,skills:{speed:2,shot:5,jump:3,paws:3}},{id:`sprinkles`,name:`Sprinkles`,line:`Sweet moves`,coat:`#fffaf2`,mark:`#e98a3c`,mark2:`#4a3a38`,belly:`#ffffff`,eyes:`#58b368`,pattern:`calico`,body:`munchkin`,fluff:0,voice:1.4,skills:{speed:4,shot:4,jump:3,paws:3}},{id:`cleo`,name:`Queen Cleo`,line:`Best cat in the league`,coat:`#e2b66b`,mark:`#8a5a2b`,belly:`#f7e3bb`,eyes:`#35b27d`,pattern:`spots`,body:`normal`,fluff:0,voice:.95,skills:{speed:4,shot:4,jump:4,paws:4}}],a1={id:`own`,name:`My cat`,line:`Made by you`,coat:`#c9b3ea`,mark:`#8f6fc9`,belly:`#f3ecfb`,eyes:`#ff7f9f`,pattern:`stripes`,body:`normal`,fluff:0,voice:1.1,skills:{speed:3,shot:3,jump:3,paws:3}},o1=[`#fff1d8`,`#ffffff`,`#f39a3f`,`#e2b66b`,`#9aa3a8`,`#3a3742`,`#8a5f45`,`#c9b3ea`,`#ffb3c7`,`#9fdcd3`,`#a9d1f5`,`#ffe07a`],s1=[`#f0a85c`,`#cf6f1e`,`#6b4a3c`,`#5e686e`,`#2b2838`,`#ffffff`,`#8f6fc9`,`#ff6f91`,`#2f9c95`,`#3f7fd0`,`#e8b400`,`#7cc04b`],c1=[`#3fa7a0`,`#8bc34a`,`#f4c542`,`#3f8fe0`,`#ff7f9f`,`#9b6be0`,`#e8742c`],l1=[[`solid`,`Plain`],[`stripes`,`Stripes`],[`patches`,`Patches`],[`tuxedo`,`Tuxedo`],[`points`,`Mask`],[`spots`,`Spots`],[`calico`,`Mix`]],u1=[[`normal`,`Regular`],[`munchkin`,`Short legs`],[`chonk`,`Round`]],d1=[[`speed`,`Speed`],[`shot`,`Shooting`],[`jump`,`Jump`],[`paws`,`Pounce`]],f1=[{id:`yard`,court:`yard`,place:`Backyard`,team:`The Nappers`,colour:`#5aa469`,trim:`#fff3c9`,cats:[`waffles`,`nap2`],joins:`waffles`,goals:[`pass3`,`dunk1`],tune:`yard`,hello:`Yawn. Is it game time already?`},{id:`beach`,court:`beach`,place:`Beach`,team:`Sandy Paws`,colour:`#2a9fd6`,trim:`#fff0b8`,cats:[`coco`,`sand2`],joins:`coco`,goals:[`three1`,`steal1`],tune:`beach`,hello:`Last one to the hoop is a soggy cat!`},{id:`roof`,court:`roof`,place:`Rooftop`,team:`Night Prowlers`,colour:`#5b4bb5`,trim:`#ffd23f`,cats:[`shadow`,`roof2`],joins:`shadow`,goals:[`steal2`,`zoom1`],tune:`roof`,hello:`Watch the ball. I know I am.`},{id:`snow`,court:`snow`,place:`Snow park`,team:`Snow Mittens`,colour:`#3f86c9`,trim:`#ffffff`,cats:[`snowball`,`snow2`],joins:`snowball`,goals:[`three2`,`block1`],tune:`snow`,hello:`Brr. My shot is always cold.`},{id:`bakery`,court:`bakery`,place:`Bakery`,team:`Sugar Whiskers`,colour:`#e85d92`,trim:`#fff6d8`,cats:[`sprinkles`,`cake2`],joins:`sprinkles`,goals:[`assist3`,`item2`],tune:`bakery`,hello:`Winner gets the big cupcake!`},{id:`arena`,court:`arena`,place:`Grand Arena`,team:`Royal Meows`,colour:`#7a2e8e`,trim:`#ffcf4a`,cats:[`cleo`,`king2`],joins:`cleo`,goals:[`dunk3`,`win5`],tune:`arena`,hello:`Nobody has ever beaten us. Purr.`}],p1={nap2:{id:`nap2`,name:`Snooze`,coat:`#cbb8a4`,mark:`#8d7663`,belly:`#efe5da`,eyes:`#6f9c3d`,pattern:`patches`,body:`normal`,voice:.8,skills:{speed:2,shot:2,jump:2,paws:2}},sand2:{id:`sand2`,name:`Pebble`,coat:`#e6d2a8`,mark:`#b18c55`,belly:`#fbf2da`,eyes:`#3f8fe0`,pattern:`spots`,body:`munchkin`,voice:1.3,skills:{speed:4,shot:2,jump:2,paws:2}},roof2:{id:`roof2`,name:`Soot`,coat:`#6b6877`,mark:`#403d4d`,belly:`#8f8c9c`,eyes:`#9be15d`,pattern:`stripes`,body:`normal`,voice:.9,skills:{speed:3,shot:3,jump:3,paws:4}},snow2:{id:`snow2`,name:`Mitten`,coat:`#b9c7d3`,mark:`#ffffff`,belly:`#ffffff`,eyes:`#f4c542`,pattern:`tuxedo`,body:`normal`,fluff:1,voice:1,skills:{speed:3,shot:4,jump:3,paws:3}},cake2:{id:`cake2`,name:`Eclair`,coat:`#8a5f45`,mark:`#5b3b29`,belly:`#f1ddc8`,eyes:`#f4c542`,pattern:`points`,body:`chonk`,voice:.8,skills:{speed:3,shot:3,jump:5,paws:3}},king2:{id:`king2`,name:`Sir Paws`,coat:`#5d5a66`,mark:`#ffffff`,belly:`#ffffff`,eyes:`#ffb03a`,pattern:`tuxedo`,body:`normal`,voice:.7,skills:{speed:4,shot:4,jump:4,paws:4}}},m1={waffles:{head:`nightcap`},nap2:{head:`headband`},coco:{face:`shades`},sand2:{head:`flower`},shadow:{body:`scarf`},roof2:{head:`cap`},snowball:{head:`beanie`},snow2:{body:`scarf`},sprinkles:{head:`cupcake`,body:`tutu`},cake2:{head:`chef`},cleo:{head:`crown`,body:`cape`},king2:{body:`bowtie`,face:`shades`}},h1={pass3:{text:`Make 3 passes`,stat:`passes`,n:3},dunk1:{text:`Do a dunk`,stat:`dunks`,n:1},dunk3:{text:`Do 3 dunks`,stat:`dunks`,n:3},three1:{text:`Make a long shot`,stat:`threes`,n:1},three2:{text:`Make 2 long shots`,stat:`threes`,n:2},steal1:{text:`Pounce and get the ball`,stat:`steals`,n:1},steal2:{text:`Pounce and get the ball twice`,stat:`steals`,n:2},zoom1:{text:`Use Zoomies`,stat:`zooms`,n:1},block1:{text:`Block a shot`,stat:`blocks`,n:1},assist3:{text:`Pass, then your friend scores, 3 times`,stat:`assists`,n:3},item2:{text:`Pop 2 bubbles`,stat:`items`,n:2},win5:{text:`Win by 5`,stat:`margin`,n:5}},g1={head:[{id:`headband`,name:`Headband`,price:0},{id:`bow`,name:`Bow`,price:30},{id:`flower`,name:`Daisies`,price:30},{id:`cap`,name:`Cap`,price:40},{id:`beanie`,name:`Beanie`,price:40},{id:`headphones`,name:`Headphones`,price:60},{id:`party`,name:`Party hat`,price:50},{id:`bunny`,name:`Bunny ears`,price:70},{id:`cupcake`,name:`Cupcake`,price:80},{id:`unicorn`,name:`Unicorn horn`,price:90},{id:`crown`,name:`Crown`,win:`Win the Cup`}],face:[{id:`shades`,name:`Shades`,price:40},{id:`hearts`,name:`Heart glasses`,price:50},{id:`stars`,name:`Star glasses`,price:60},{id:`goggles`,name:`Goggles`,price:40}],body:[{id:`bowtie`,name:`Bow tie`,price:0},{id:`scarf`,name:`Scarf`,price:40},{id:`tutu`,name:`Tutu`,price:60},{id:`cape`,name:`Cape`,price:70},{id:`wings`,name:`Fairy wings`,price:100}],shoes:[{id:`white`,name:`White`,price:0,c:[`#ffffff`,`#f58a76`]},{id:`coral`,name:`Coral`,price:20,c:[`#f2654d`,`#ffffff`]},{id:`teal`,name:`Teal`,price:20,c:[`#2f9c95`,`#ffd166`]},{id:`violet`,name:`Violet`,price:20,c:[`#8c64c4`,`#ffffff`]},{id:`pink`,name:`Pink`,price:20,c:[`#ff8fb3`,`#fff6d8`]},{id:`gold`,name:`Gold`,price:80,c:[`#ffc93c`,`#ffffff`],shine:1},{id:`rainbow`,name:`Rainbow`,price:90,c:[`#ff6f91`,`#4fc3f7`],rainbow:1}],ball:[{id:`classic`,name:`Basketball`,price:0},{id:`yarn`,name:`Yarn ball`,price:40},{id:`beach`,name:`Beach ball`,price:40},{id:`melon`,name:`Watermelon`,price:50},{id:`moon`,name:`Moon`,price:60},{id:`planet`,name:`Planet`,price:70},{id:`disco`,name:`Disco ball`,price:90}],dance:[{id:`wave`,name:`Paw wave`,price:0},{id:`spin`,name:`Tail spin`,price:30},{id:`disco`,name:`Disco paws`,price:50},{id:`robot`,name:`Robot cat`,price:60},{id:`roll`,name:`Belly roll`,price:60},{id:`bounce`,name:`Happy hop`,price:40}],print:[{id:`plain`,name:`Plain`,price:0},{id:`stripes`,name:`Stripes`,price:30},{id:`paws`,name:`Paws`,price:40},{id:`hearts`,name:`Hearts`,price:40},{id:`stars`,name:`Stars`,price:40},{id:`tiedye`,name:`Tie-dye`,price:70}]},_1=[[`head`,`Hats`],[`face`,`Glasses`],[`body`,`Extras`],[`shoes`,`Shoes`],[`dance`,`Dances`],[`ball`,`Balls`],[`print`,`Shirts`]],v1=[`ball`,`print`],y1=[`#f2654d`,`#2f9c95`,`#ffc93c`,`#8c64c4`,`#ff8fb3`,`#3f8fe0`,`#7cc04b`,`#4a2f27`],b1=[`Mighty`,`Fluffy`,`Turbo`,`Golden`,`Rainbow`,`Sneaky`,`Super`,`Cosmic`],x1=[`Muffins`,`Whiskers`,`Paws`,`Comets`,`Kittens`,`Zoomers`,`Tigers`,`Biscuits`],S1=[{id:`b-win`,name:`First win`,stat:`wins`,n:1,pay:20},{id:`b-win10`,name:`10 wins`,stat:`wins`,n:10,pay:60},{id:`b-dunk`,name:`10 dunks`,stat:`dunks`,n:10,pay:30},{id:`b-dunk50`,name:`50 dunks`,stat:`dunks`,n:50,pay:80},{id:`b-three`,name:`10 long shots`,stat:`threes`,n:10,pay:40},{id:`b-pass`,name:`50 passes`,stat:`passes`,n:50,pay:50},{id:`b-steal`,name:`20 pounces`,stat:`steals`,n:20,pay:40},{id:`b-block`,name:`10 blocks`,stat:`blocks`,n:10,pay:40},{id:`b-zoom`,name:`10 Zoomies`,stat:`zooms`,n:10,pay:40},{id:`b-item`,name:`25 bubbles`,stat:`items`,n:25,pay:40},{id:`b-green`,name:`40 perfect shots`,stat:`greens`,n:40,pay:60},{id:`b-cup`,name:`Cup champion`,stat:`cups`,n:1,pay:100}],C1={dunk:[`Paw-some dunk!`,`Slam-meow!`,`Cat-astrophic!`,`Claw-some!`],three:[`Three points!`,`From way back!`,`Meow-nificent!`,`Long shot!`],two:[`Nice shot!`,`Swish!`,`Purr-fect!`,`You got it!`],mate:[`Great teamwork!`,`Nice pass!`,`Best friends!`],steal:[`Pounce!`,`Got it!`,`Mine now!`],block:[`Blocked!`,`No way!`,`Not today!`],rival:[`They scored`,`Our ball now`,`Shake it off`]},w1=(e,t,n)=>e<t?t:e>n?n:e,T1=(e,t,n)=>e+(t-e)*n,E1=Math.hypot,e0=e=>Math.atan2(Math.sin(e),Math.cos(e)),t0=class{constructor(e){this.o=e,this.rng=e.rng||Math.random,this.mode=r1.modes[e.mode||`kitten`],this.level=w1(e.level??.2,0,1.1),this.lesson=!!e.lesson,this.half=1,this.halfLen=e.half||r1.halfSeconds.regular,this.clock=this.halfLen,this.score=[0,0],this.phase=`live`,this.pt=0,this.time=0,this.golden=!1,this.purr=0,this.zoomT=0,this.laser=null,this.item=null,this.itemIn=this.r(6,10),this.itemsOn=e.items!==!1,this.events=[],this.ctrl=0,this.last=null,this.stats={points:0,passes:0,dunks:0,threes:0,steals:0,blocks:0,zooms:0,assists:0,items:0,greens:0,rebounds:0,margin:0},this.cats=[...e.home,...e.away].map((e,t)=>({i:t,def:e,team:t<2?0:1,sk:e.skills,x:0,z:0,y:0,vx:0,vz:0,vy:0,yaw:0,speed:0,act:null,t:0,d:{},cd:0,lock:0,safe:0,giant:0,off:!1,poss:0,ai:{think:0,tx:0,tz:0,lagx:0,lagz:0,poke:3,react:0,plan:null}})),this.ball={mode:`held`,holder:0,x:0,y:1,z:0,vx:0,vy:0,vz:0,s:null,p:null,free:0},this.place(0),this.settle(),this.phase=`ready`,this.pt=e.lesson?.01:2.6}r(e,t){return e+(t-e)*this.rng()}emit(e,t={}){this.events.push({type:e,...t})}dir(e){return e===0?1:-1}rim(e){return{x:this.dir(e)*G.RIM_X,z:0}}mate(e){return this.cats[e.i^1]}foes(e){return this.cats.filter(t=>t.team!==e.team&&!t.off)}get holder(){return this.ball.mode===`held`?this.cats[this.ball.holder]:null}get me(){return this.cats[this.ctrl]}get offense(){let e=this.holder;return e?e.team===0:this.ball.mode===`pass`&&this.ball.p.team===0}dist(e,t){return E1(e.x-t.x,e.z-t.z)}toRim(e){let t=this.rim(e.team);return E1(t.x-e.x,t.z-e.z)}nearFoe(e){let t=99;for(let n of this.foes(e))n.act!==`box`&&n.act!==`laser`&&(t=Math.min(t,this.dist(e,n)));return t}contest(e){return e.giant>0?0:w1((2.3-this.nearFoe(e))/1.4,0,1)}get lv(){let e=this.score[0]-this.score[1];return w1(this.level+(e<-2?Math.max(-.3,(e+2)*.05):0)+(e>3?Math.min(.55,(e-3)*.06):0),0,1)}place(e){let t=this.dir(e),[n,r]=e===0?[this.cats[0],this.cats[1]]:[this.cats[2],this.cats[3]],[i,a]=e===0?[this.cats[2],this.cats[3]]:[this.cats[0],this.cats[1]],o=e===0&&this.ctrl===1?[r,n]:[n,r];o[0].home={x:-t*8.2,z:.8},o[1].home={x:-t*3.2,z:-2.6},i.home={x:t*1.6,z:1.2},a.home={x:t*4.6,z:-2},this.inbound=o[0].i}settle(){for(let e of this.cats)e.home&&(e.x=e.home.x,e.z=e.home.z),e.vx=e.vz=e.y=e.vy=0,e.act=null,e.yaw=this.dir(e.team)*Math.PI/2;this.give(this.cats[this.inbound],!0)}give(e,t){let n=this.ball,r=this.team;n.mode=`held`,n.holder=e.i,n.s=n.p=null,n.x=e.x,n.z=e.z,n.y=1,e.poss=0,e.safe=e.team===1?1.6:.9,e.ai.plan=null,e.ai.think=.2,this.team=e.team,e.team===0&&this.ctrl!==e.i&&(this.ctrl=e.i,this.emit(`switch`,{cat:e.i})),r!==e.team&&(this.possT=0,this.last=null,t||this.emit(`turnover`,{team:e.team})),e.act===`jump`||e.act}drop(e,t=2){let n=this.r(0,6.28),r=this.ball;r.mode=`loose`,r.free=.35,r.x=e.x,r.z=e.z,r.y=1.1,r.vx=Math.cos(n)*t,r.vz=Math.sin(n)*t,r.vy=3,e.lock=.5}step(e,t){this.time+=e,this.pt-=e;let n=this.phase===`live`;for(let t of this.cats)t.t+=e,t.cd-=e,t.safe-=e,t.lock-=e,t.giant>0&&(t.giant-=e),this.holder===t&&(t.poss+=e);if(this.possT=(this.possT||0)+e,this.zoomT>0&&n&&(this.zoomT-=e,this.zoomT<=0&&this.emit(`zoomEnd`)),this.phase===`ready`)this.pt<=0&&(this.phase=`live`,this.emit(`whistle`));else if(this.phase===`score`){if(this.pt<=0){this.phase=`reset`,this.pt=1.25,this.place(1-this.scored);for(let e of this.cats)e.act=null}}else this.phase===`reset`?(this.stroll(e),this.pt<=0&&(this.settle(),this.phase=`live`)):this.phase;if(n){if(!this.lesson&&!this.golden){let t=this.clock;if(this.clock=Math.max(0,this.clock-e),t>10&&this.clock<=10&&this.emit(`ten`),this.clock<=0&&!this.pending()){this.endHalf();return}}this.bubbles(e),this.player(t||{},e),this.brains(e)}this.acts(e),this.move(e),this.flight(e)}pending(){return this.ball.mode===`shot`||this.holder&&(this.holder.act===`dunk`||this.holder.act===`shoot`)}endHalf(){this.emit(`buzzer`),this.stats.margin=this.score[0]-this.score[1],this.half===1?(this.phase=`half`,this.emit(`half`)):this.score[0]===this.score[1]?(this.golden=!0,this.emit(`golden`),this.phase=`ready`,this.pt=2.2,this.place(0),this.settle()):(this.phase=`over`,this.emit(`over`,{won:this.score[0]>this.score[1]}))}secondHalf(){this.half=2,this.clock=this.halfLen,this.item=null,this.laser=null,this.place(1),this.settle(),this.phase=`ready`,this.pt=1.6}stroll(e){for(let e of this.cats){if(e.off||!e.home)continue;let t=e.home.x-e.x,n=e.home.z-e.z,r=E1(t,n),i=Math.min(r/Math.max(.12,this.pt-.1),15);r>.08?(e.vx=t/r*i,e.vz=n/r*i):e.vx=e.vz=0}}speedOf(e){let t=4.7+.36*e.sk.speed;return e.team===1?t*=T1(.78,1.04,this.lv):this.zoomT>0&&(t*=1.42),this.holder===e&&(t*=.95),t}steer(e,t,n,r,i=1){let a=E1(t,n),o=this.speedOf(e)*i,s=1-Math.exp(-(a>.05?11:15)*r);a>1&&(t/=a,n/=a),e.vx+=(t*o-e.vx)*s,e.vz+=(n*o-e.vz)*s,a>.12&&(e.yaw+=e0(Math.atan2(t,n)-e.yaw)*(1-Math.exp(-13*r)))}busy(e){return e.act===`dunk`||e.act===`box`||e.act===`laser`||e.act===`tumble`}player(e,t){let n=this.me;if(e.zoom&&this.purr>=100&&this.zoomT<=0&&(this.purr=0,this.zoomT=r1.zoomSeconds,this.stats.zooms++,this.emit(`zoom`)),this.busy(n))return;let r=n.act===`shoot`?.22:n.act===`pounce`?.3:n.act===`jump`?.75:1;if(this.steer(n,e.x||0,e.z||0,t,r),this.holder===n){if(n.act===`shoot`){if(!e.a&&n.d.auto===void 0){let e=n.t/this.mode.meter;e<.24?n.d.auto=r1.green+(this.rng()-.5)*this.window(n)*1.7:this.release(n,e)}else n.d.auto!==void 0&&n.t/this.mode.meter>=n.d.auto?this.release(n,n.d.auto):n.t>=this.mode.meter&&this.release(n,1)}else e.aDown?this.shoot(n):e.bDown&&this.pass(n)}else n.act!==`jump`&&n.act!==`pounce`&&(e.aDown?this.jump(n):e.bDown&&n.cd<=0&&this.pounce(n))}window(e){if(this.zoomT>0&&e.team===0)return .6;let t=this.toRim(e),n=t<4?1:t<9?T1(1,.5,(t-4)/5):T1(.5,.2,w1((t-9)/8,0,1));return this.mode.window*(.76+.09*e.sk.shot)*n*(1-.5*this.contest(e))}shoot(e){let t=this.toRim(e),n=2.7+.22*e.sk.jump+(e.giant>0?1.6:0)+ +(this.zoomT>0&&e.team===0);if(e.t=0,e.d={},t<n&&Math.abs(e.x)<G.RIM_X+.3){e.act=`dunk`;let n=this.rim(e.team),r=this.dir(e.team);e.d={x0:e.x,z0:e.z,x1:n.x-r*.62,z1:w1(e.z*.12,-.3,.3),T:.5+t*.075,style:Math.floor(this.rng()*4),crowd:e.giant>0||e.team===0&&this.zoomT>0?0:this.contest(e)*(e.team===0?T1(.12,.62,this.lv):.45)*(1.25-.09*e.sk.jump),top:e.giant>0?.9:1.5},this.emit(`leap`,{cat:e.i})}else e.act=`shoot`,this.emit(`gather`,{cat:e.i})}release(e,t){let n=this.window(e),r=Math.abs(t-r1.green),i=1-this.contest(e),a,o;r<=n/2?(a=1,o=`green`):r<=n*1.05?(a=.5+.04*e.sk.shot,o=`ok`):(a=.2,o=t<r1.green?`early`:`late`),this.toRim(e)>13&&o!==`green`&&(a*=.3),o===`green`&&this.stats.greens++,this.fire(e,this.rng()<a,o,i)}fire(e,t,n){let r=this.ball,i=this.rim(e.team),a=this.dir(e.team),o=this.toRim(e),s={x:Math.sin(e.yaw),z:Math.cos(e.yaw)};r.x=e.x+s.x*.2,r.z=e.z+s.z*.2,r.y=1.85+e.y*1,r.mode=`shot`;let c=i.x,l=i.z,u=`in`,d=!1;if(t)d=n!==`green`&&this.rng()<.45;else{u=this.rng()<.12&&o>6?`air`:this.rng()<.5?`back`:`front`;let e=u===`air`?1:.46;c+=(u===`back`?a:-a)*e,l+=this.r(-.35,.35)}let f=.74+o*.046,p=r1.gravity;r.vx=(c-r.x)/f,r.vz=(l-r.z)/f,r.vy=(G.RIM_Y+.1-r.y+.5*p*f*f)/f,r.s={by:e.i,team:e.team,t:0,T:f,good:t,kind:u,rattle:d,three:o>G.THREE,grade:n,tx:c,tz:l,block:!1},e.act=`follow`,e.t=0,e.d={},e.lock=.6,this.emit(`shot`,{cat:e.i,grade:n,three:o>G.THREE})}pass(e){let t=this.mate(e);if(t.off||this.busy(t))return;let n=this.dist(e,t),r=this.ball;e.act=`pass`,e.t=0,e.yaw=Math.atan2(t.x-e.x,t.z-e.z),r.mode=`pass`,r.p={from:e.i,to:t.i,team:e.team,t:0,T:w1(n/13,.18,.95),x0:e.x,z0:e.z,y0:1.05+e.y,tried:{}},e.lock=.3,this.emit(`pass`,{cat:e.i})}jump(e){e.act=`jump`,e.t=0,e.d={},e.vy=4.9+.28*e.sk.jump,this.emit(`jump`,{cat:e.i})}pounce(e){e.act=`pounce`,e.t=0,e.cd=e.team===0?.62:1.1,e.d={hit:!1};let t=this.holder,n=t&&t.team!==e.team?t:this.ball.mode===`loose`?this.ball:null;n&&this.dist(e,n)<3&&(e.yaw=Math.atan2(n.x-e.x,n.z-e.z));let r=e.team===0?9:5.5;e.vx=Math.sin(e.yaw)*r,e.vz=Math.cos(e.yaw)*r,e.y<=0&&(e.vy=2.1),this.emit(`pounce`,{cat:e.i})}acts(e){for(let t of this.cats){if(t.off)continue;let n=this.holder;if(t.act===`shoot`){let n=t.t/(t.team===0?this.mode.meter:.75);t.y=.6*Math.sin(Math.PI*w1((n-.3)/.7,0,1)),t.vy=0;let r=this.rim(t.team);t.yaw+=e0(Math.atan2(r.x-t.x,r.z-t.z)-t.yaw)*(1-Math.exp(-16*e)),t.team===1&&(t.vx*=.86,t.vz*=.86,n>=.72&&this.rivalFire(t))}else if(t.act===`dunk`)this.dunking(t);else if(t.act===`jump`){t.y<=0&&t.t>.15&&(t.act=null);let e=this.ball.s;if(this.ball.mode===`shot`&&e.team!==t.team&&!e.block&&e.t<.34&&t.y>.25){let n=this.ball;E1(n.x-t.x,n.z-t.z)<(t.team===0?1.35:.9)&&n.y<t.y+2.9&&!(e.grade===`green`&&t.team===1&&this.rng()>.25)&&this.block(t)}}else if(t.act===`pounce`){if(!t.d.hit&&n&&n.team!==t.team&&t.t>.05&&t.t<.4&&n.act!==`dunk`){let e=t.team===0?1.3:1;this.dist(t,n)<e&&(t.d.hit=!0,this.trySteal(t,n))}t.t>.42&&(t.act=null)}else t.act===`follow`?(t.vx*=.8,t.vz*=.8,t.t>.45&&(t.act=null)):t.act===`pass`?t.t>.22&&(t.act=null):t.act===`tumble`?(t.vx*=.9,t.vz*=.9,t.t>.7&&(t.act=null)):t.act===`box`?(t.vx=t.vz=0,t.t>r1.boxSeconds&&(t.act=null,this.emit(`boxEnd`,{cat:t.i}))):t.act===`laser`&&(this.laser||(t.act=null))}}trySteal(e,t){let n;n=this.sure&&e.team===0?1:t.giant>0||t.team===0&&this.zoomT>0||t.safe>0?0:e.team===0?.24+.05*e.sk.paws-.2*this.lv:T1(.2,.58,this.lv)-.03*t.sk.paws,this.rng()<n?(t.act=`tumble`,t.t=0,t.lock=.7,this.give(e),e.team===0&&(this.stats.steals++,this.addPurr(r1.purr.steal)),this.emit(`steal`,{cat:e.i,from:t.i})):(t.safe=e.team===0?1.4:.6,e.team===0&&(e.cd=1),this.emit(`almost`,{cat:e.i}))}block(e){let t=this.ball,n=-this.dir(t.s.team);t.s.block=!0,t.mode=`loose`,t.free=.2,t.vx=n*this.r(2,4.5),t.vz=this.r(-2,2),t.vy=this.r(2,4),e.team===0&&(this.stats.blocks++,this.addPurr(r1.purr.block)),this.cats[t.s.by].lock=.8,t.s=null,this.emit(`block`,{cat:e.i})}dunking(e){let t=e.d,n=w1(e.t/t.T,0,1),r=n*n*(3-2*n);e.x=T1(t.x0,t.x1,r),e.z=T1(t.z0,t.z1,r),e.vx=e.vz=0,e.y=t.top*Math.sin(Math.min(1,n*1.12)*Math.PI/2);let i=this.rim(e.team);if(e.yaw=Math.atan2(i.x-e.x,i.z-e.z)||this.dir(e.team)*1.57,!t.checked&&n>.45){t.checked=!0;for(let t of this.foes(e))if(t.act===`jump`&&t.y>.2&&this.dist(t,e)<1.5&&e.giant<=0&&!(e.team===0&&this.zoomT>0)&&this.rng()<(t.team===0?.85:T1(.05,.4,this.lv))){this.ball.x=e.x,this.ball.z=e.z,this.ball.y=2.4,this.ball.s={team:e.team,by:e.i},this.block(t),e.act=`tumble`,e.t=0,e.vy=0;return}}if(n>=1&&t.crowd&&this.rng()<t.crowd){let t=this.ball,n=-this.dir(e.team);t.mode=`loose`,t.s=null,t.free=.25,t.x=i.x+n*.3,t.z=i.z,t.y=G.RIM_Y+.3,t.vx=n*this.r(2,4),t.vz=this.r(-2.5,2.5),t.vy=this.r(3,5),e.act=`hang`,e.t=0,e.lock=.6,e.vy=0,this.emit(`rim`,{}),this.emit(`clank`,{cat:e.i,team:e.team})}else if(n>=1){let t=this.ball;t.mode=`shot`,t.x=i.x,t.z=i.z,t.y=G.RIM_Y+.15,t.vx=t.vz=0,t.vy=-5,t.s={by:e.i,team:e.team,dunk:!0,good:!0,three:!1},e.act=`hang`,e.t=0,e.lock=.8,e.vy=0,this.basket()}}addPurr(e){if(this.zoomT>0)return;let t=this.purr;this.purr=Math.min(100,this.purr+e),t<100&&this.purr>=100&&this.emit(`purrFull`)}basket(){let e=this.ball,t=e.s,n=t.three?3:2,r=this.cats[t.by];if(t.done)return;t.done=!0,this.score[t.team]+=n,this.scored=t.team;let i=!1;if(t.team===0&&(this.stats.points+=n,t.dunk&&this.stats.dunks++,t.three&&this.stats.threes++,this.last&&this.last.to===t.by&&this.time-this.last.at<5&&(i=!0,this.stats.assists++),this.addPurr(t.dunk?r1.purr.dunk:t.three?r1.purr.three:r1.purr.basket),i&&this.addPurr(r1.purr.mate)),this.stats.margin=this.score[0]-this.score[1],this.emit(`basket`,{cat:t.by,team:t.team,pts:n,dunk:!!t.dunk,three:t.three,assist:i,grade:t.grade}),this.lesson)this.phase=`live`,e.mode=`loose`,e.free=.9,e.vx=e.vz=0,e.vy=-2;else{this.phase=`score`,this.pt=t.team===0?2.5:1.7;for(let e of this.cats)e.act!==`hang`&&e.act!==`box`&&(e.act=e.team===t.team?e===r?`dance`:`cheer`:`sad`,e.t=0,e.vx=e.vz=0);this.item=null,this.golden&&(this.pt=99,this.phase=`over`,this.emit(`over`,{won:t.team===0}))}}flight(e){let t=this.ball,n=r1.gravity;if(t.free-=e,t.mode===`held`){let e=this.cats[t.holder];t.x=e.x,t.z=e.z,t.y=1+e.y;return}if(t.mode===`pass`){let n=t.p,r=this.cats[n.to];n.t+=e;let i=w1(n.t/n.T,0,1);t.x=T1(n.x0,r.x,i),t.z=T1(n.z0,r.z,i),t.y=n.y0+Math.sin(i*Math.PI)*.35;for(let e of this.cats)if(e.team!==n.team&&!e.off&&!n.tried[e.i]&&i>.15&&i<.88&&!this.busy(e)&&E1(e.x-t.x,e.z-t.z)<(e.i===this.ctrl?.95:.62)){n.tried[e.i]=1;let t=e.team===1?T1(.03,.42,this.lv):e.i===this.ctrl?.8:.3;if(this.rng()<t){this.give(e),e.team===0&&(this.stats.steals++,this.addPurr(r1.purr.steal)),this.emit(`steal`,{cat:e.i,from:n.from,pass:!0});return}}i>=1&&(this.give(r,!0),this.last={from:n.from,to:n.to,at:this.time},n.team===0&&(this.stats.passes++,this.addPurr(r1.purr.pass)),this.emit(`catch`,{cat:r.i}));return}if(t.vy-=n*e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.mode===`shot`&&t.s&&!t.s.done){let n=t.s;if(n.t+=e,n.t>=n.T){if(n.good&&n.rattle)n.rattle=!1,n.T=n.t+.42,t.x=n.tx-this.dir(n.team)*.18,t.y=G.RIM_Y+.16,t.vy=2.9,t.vx=this.dir(n.team)*.18/.42,t.vz=0,this.emit(`rim`,{soft:!0});else if(n.good)t.x=n.tx,t.z=n.tz,t.vx=t.vz=0,t.vy=Math.max(t.vy,-4.2),this.basket();else if(n.kind===`air`)t.mode=`loose`,t.s=null,t.free=0,this.emit(`miss`,{team:n.team,by:n.by});else{let e=-this.dir(n.team),r=this.r(-1.1,1.1),i=this.r(1.8,4.2);t.mode=`loose`,t.s=null,t.free=.15,t.y=G.RIM_Y+.25,t.vx=e*Math.cos(r)*i*(n.kind===`back`?1.1:.9),t.vz=Math.sin(r)*i,t.vy=this.r(2.6,4.8),this.emit(`rim`,{}),this.emit(`miss`,{team:n.team,by:n.by})}}}t.y<G.BALL_R&&(t.y=G.BALL_R,t.vy<-1.2&&this.emit(`bounce`,{v:Math.min(1,-t.vy/8)}),t.vy=-t.vy*.66,t.vx*=.78,t.vz*=.78,Math.abs(t.vy)<.7&&(t.vy=0));let r=G.HX+.5,i=G.HZ+.4;if(Math.abs(t.x)>r&&(t.x=Math.sign(t.x)*r,t.vx*=-.6),Math.abs(t.z)>i&&(t.z=Math.sign(t.z)*i,t.vz*=-.6),t.mode===`loose`&&t.free<=0&&this.phase===`live`){let e=null,n=99;for(let r of this.cats){if(r.off||r.lock>0||this.busy(r))continue;let i=E1(r.x-t.x,r.z-t.z),a=r.i===this.ctrl?.92:r.team===0?.7:.62;i<a&&t.y<1.75+r.y&&i/a<n&&(e=r,n=i/a)}if(e){let t=this.lastMiss&&this.time-this.lastMiss<4;this.give(e),e.team===0&&(this.stats.rebounds++,this.addPurr(r1.purr.rebound)),this.emit(`grab`,{cat:e.i,reb:t})}}}move(e){for(let t of this.cats)t.off||(t.act!==`dunk`&&(t.x+=t.vx*e,t.z+=t.vz*e),t.act!==`dunk`&&t.act!==`shoot`&&(t.act===`hang`&&t.t<.35?t.vy=0:(t.vy-=r1.gravity*e,t.y+=t.vy*e,t.y<=0&&(t.y=0,t.vy<-3&&this.emit(`land`,{cat:t.i}),t.vy=0,t.act===`hang`&&(t.act=this.phase===`score`||this.phase===`over`?`dance`:null,t.t=0)))),t.x=w1(t.x,-G.HX,G.HX),t.z=w1(t.z,-G.HZ,G.HZ),t.speed=E1(t.vx,t.vz));if(this.phase===`live`)for(let e=0;e<4;e++)for(let t=e+1;t<4;t++){let n=this.cats[e],r=this.cats[t];if(n.off||r.off||n.act===`dunk`||r.act===`dunk`||n.y>.7||r.y>.7)continue;let i=r.x-n.x,a=r.z-n.z,o=E1(i,a)||.01,s=n.giant>0||r.giant>0?1.15:.82;if(o<s){let e=s-o,t=n.giant>0?0:r.giant>0?1:n.team===r.team?.5:n.i===this.ctrl?.42:r.i===this.ctrl?.58:.5;n.x-=i/o*e*t,n.z-=a/o*e*t,r.x+=i/o*e*(1-t),r.z+=a/o*e*(1-t)}}}go(e,t,n,r,i=1){let a=t-e.x,o=n-e.z,s=E1(a,o);if(s<.18)this.steer(e,0,0,r);else{let t=Math.min(1,s/.9);this.steer(e,a/s*t,o/s*t,r,i)}return s}brains(e){if(this.laser){let t=this.laser;t.t+=e,t.x=t.cx+Math.sin(t.t*2.3)*3.2,t.z=t.cz+Math.sin(t.t*3.4+1)*2.4,t.t>r1.laserSeconds&&(this.laser=null,this.emit(`laserEnd`))}let t=this.holder,n=this.ball,r={};if(n.mode===`loose`||n.mode===`shot`&&n.s&&n.s.t>.3)for(let e of[0,1]){let t=null,i=99,a=n.mode===`loose`?n.x+n.vx*.35:this.rim(n.s.team).x-this.dir(n.s.team)*1.6,o=n.mode===`loose`?n.z+n.vz*.35:0;for(let n of this.cats)if(n.team===e&&!n.off&&!this.busy(n)){let e=E1(n.x-a,n.z-o);e<i&&(i=e,t=n)}t&&(r[t.i]={x:a,z:o})}for(let i of this.cats){if(i.off||i.i===this.ctrl||this.busy(i)||i.act===`shoot`||i.act===`follow`){i.act===`laser`&&this.laser&&this.go(i,this.laser.x,this.laser.z,e,1.15);continue}let a=i.team===0?.6:this.lv,o=i.ai;o.think-=e,o.react-=e,i.act!==`pounce`&&(r[i.i]?n.mode===`loose`?(o.react<-1&&(o.react=i.team===0?.1:T1(.75,.08,a)),o.react<=0?(this.go(i,r[i.i].x,r[i.i].z,e),o.react=0):this.steer(i,0,0,e)):this.go(i,r[i.i].x,r[i.i].z,e,.8):(o.react=-2,t===i?this.carry(i,e):t&&t.team===i.team||n.mode===`pass`&&n.p.team===i.team||n.mode===`shot`&&n.s&&n.s.team===i.team?this.getOpen(i,e):this.guard(i,e,a)))}}carry(e,t){if(this.still){this.steer(e,0,0,t);return}let n=this.lv,r=e.ai,i=this.rim(e.team),a=this.dir(e.team),o=this.toRim(e),s=this.nearFoe(e);if(!r.plan){let t=this.rng(),o=.08+.05*e.sk.shot*n+.02*e.sk.shot,s=.34+.06*e.sk.jump;r.plan=t<s?{kind:`rim`,x:i.x-a*1.4,z:this.r(-.8,.8)}:t<s+o?{kind:`three`,x:a*this.r(3.2,4.6),z:this.r(-3.6,3.6)}:{kind:`mid`,x:a*this.r(5.8,7.4),z:this.r(-2.8,2.8)},r.wait=T1(1.1,.15,n)}if(e.poss<r.wait){this.steer(e,0,0,t);return}let c=r.plan.x,l=r.plan.z,u=E1(c-e.x,l-e.z);for(let t of this.foes(e)){let r=t.x-e.x,i=t.z-e.z,a=E1(r,i);if(a<2.4&&r*(c-e.x)+i*(l-e.z)>0){let t=Math.sign((c-e.x)*i-(l-e.z)*r)||1,o=(2.4-a)*T1(.7,1.7,n);c+=t*(l-e.z)/(u||1)*o,l-=t*(c-e.x)/(u||1)*o}}if(this.go(e,w1(c,-G.HX,G.HX),w1(l,-G.HZ,G.HZ),t,T1(.86,1,n)),r.think>0)return;r.think=.22;let d=this.mate(e),f=e.poss>T1(8,4.6,n);!d.off&&!this.busy(d)&&this.nearFoe(d)>1.7&&e.x*a>-5&&e.poss>.9&&this.rng()<(s<1.5?.1+.25*n:.03+.05*n)?this.pass(e):(u<.9||f&&o<8.5||s>2.6&&o<6&&this.rng()<.1+.2*n)&&(o<2.1+.12*e.sk.jump?this.shoot(e):o<9?(e.act=`shoot`,e.t=0,e.d={},this.emit(`gather`,{cat:e.i})):r.plan=null)}rivalFire(e){let t=this.lv,n=this.toRim(e),r=this.contest(e),i=T1(.4,.68,t)+.035*(e.sk.shot-3)+(n<4?.14:n>G.THREE?-.1:0)-.32*r;this.fire(e,this.rng()<w1(i,.06,.85),`rival`)}getOpen(e,t){let n=e.ai,r=this.holder,i=this.dir(e.team);if(n.think<=0){n.think=this.r(.9,1.5);let t=-99,a=r||this.ball,o=a.x*i<-2.5?[[1,-3],[1,3],[4,-3.4],[4,3.4]]:[[8.9,-3.9],[8.9,3.9],[5.2,-3.6],[5.2,3.6],[3.4,0],[8.1,-1.5],[8.1,1.5]];for(let[r,s]of o){let o=r*i,c=s,l=9;for(let t of this.foes(e))l=Math.min(l,E1(t.x-o,t.z-c));let u=E1(a.x-o,a.z-c),d=Math.min(l,3.6)*1.1-Math.abs(u-5)*.45-E1(e.x-o,e.z-c)*.12+this.rng()*.9+(r>8&&Math.abs(s)<2?.5:0);d>t&&(t=d,n.tx=o,n.tz=c)}}this.go(e,n.tx,n.tz,t,e.team===0?.98:T1(.8,1,this.lv))<.4&&r&&(e.yaw+=e0(Math.atan2(r.x-e.x,r.z-e.z)-e.yaw)*(1-Math.exp(-8*t))),e.open=e.team===0&&r&&r.team===0&&this.nearFoe(e)>2.1&&e.x>2.5}guard(e,t,n){let r=e.ai,i=this.foes(e),a=this.holder;if(e.open=!1,!i.length){this.steer(e,0,0,t);return}let o=i[0];if(i.length>1){let t=this.mate(e);if(t.off||this.busy(t))o=a&&a.team!==e.team?a:i[0];else{let n=this.dist(e,i[0])+this.dist(t,i[1]),a=this.dist(e,i[1])+this.dist(t,i[0]);o=n+(r.man===i[0].i?-.8:.8)<a?i[0]:i[1]}}if(r.man=o.i,this.still){this.steer(e,0,0,t);return}let s=1-Math.exp(-T1(1.9,7.5,n)*t);r.lagx+=(o.x-r.lagx)*s,r.lagz+=(o.z-r.lagz)*s;let c=this.rim(1-e.team),l=c.x-r.lagx,u=c.z-r.lagz,d=E1(l,u)||1,f=o===a,p=Math.min(d*.8,f?T1(1.7,.95,n):T1(2.6,1.7,n));if(this.go(e,r.lagx+l/d*p,r.lagz+u/d*p,t,T1(.92,1.12,n)),!f)return;e.yaw+=e0(Math.atan2(o.x-e.x,o.z-e.z)-e.yaw)*(1-Math.exp(-10*t));let m=this.dist(e,o);(o.act===`shoot`||o.act===`dunk`)&&m<2&&!r.leapt&&(r.leapt=!0,this.rng()<T1(.16,.85,n)&&this.jump(e)),o.act!==`shoot`&&o.act!==`dunk`&&(r.leapt=!1),m<1.35&&!e.act&&(r.poke-=t,r.poke<=0&&(r.poke=this.r(.7,1.3)*T1(5.5,1.7,n),this.emit(`poke`,{cat:e.i}),this.pounce(e)))}bubbles(e){if(!this.itemsOn||this.lesson&&!this.item)return;if(!this.item){if(this.itemIn-=e,this.itemIn<=0){let e=[`laser`,`box`,`giant`,`fish`].filter(e=>e!==this.lastItem),t=e[Math.floor(this.rng()*e.length)];this.lastItem=t,this.item={kind:t,x:this.r(-6,8),z:this.r(-3.8,3.8),t:0},this.emit(`item`,{kind:t})}return}let t=this.item;if(t.t+=e,t.t>13)this.item=null,this.itemIn=this.r(...r1.itemEvery);else for(let e of this.cats)if(e.team===0&&!e.off&&E1(e.x-t.x,e.z-t.z)<.95){this.use(t.kind,e),this.item=null,this.itemIn=this.r(...r1.itemEvery);return}}use(e,t){if(this.stats.items++,this.emit(`pop`,{kind:e,cat:t.i}),e===`fish`&&this.addPurr(60),e===`giant`&&(this.me.giant=r1.giantSeconds),e===`laser`){this.laser={t:0,cx:w1(t.x-4,-6,5),cz:0,x:t.x,z:t.z};for(let e of this.foes(t))e.act!==`dunk`&&e.act!==`box`&&(this.holder===e&&this.drop(e),e.act=`laser`,e.t=0,e.y=0)}if(e===`box`){let e=null,n=99;for(let r of this.foes(t)){let i=this.dist(t,r)-(this.holder===r?4:0);i<n&&r.act!==`dunk`&&(n=i,e=r)}e&&(this.holder===e&&this.drop(e),e.act=`box`,e.t=0,e.y=0,e.vy=0,this.emit(`boxed`,{cat:e.i}))}}},n0=Math.PI,r0=()=>new xf,i0={headband(e){let t=r0(),n=W(t,U.torus(.452,.05,6.2832,40),H(e.team),0,.2,0,1.03,.94,1.5);return n.rotation.x=n0/2-.16,W(t,U.star(.06,.03),H(`#fffaf0`),0,.3,.42).rotation.x=-.3,t},bow(){let e=r0(),t=H(`#ff6f91`),n=H(`#e24f76`);for(let n of[-1,1]){let r=W(e,U.cone(.13,.24),t,n*.13,0,0,1,1,.6);r.rotation.z=n*n0/2,W(e,U.ball(.1),t,n*.22,0,0,.8,1.15,.55)}return W(e,U.ball(.065),n,0,0,.03),e.position.set(-.27,.42,.14),e.rotation.set(-.25,0,.42),e},flower(){let e=r0();for(let t=0;t<5;t++){let n=-.95+t*.475,r=r0();r.position.set(Math.sin(n)*.38,.33+Math.cos(n)*.06,.24-Math.abs(n)*.12),r.rotation.x=-.5;for(let e=0;e<6;e++)W(r,U.ball(.042,10),H(`#ffffff`),Math.cos(e*1.047)*.055,Math.sin(e*1.047)*.055,0,1,1,.5);W(r,U.ball(.036,10),H(`#ffc93c`),0,0,.02),e.add(r)}let t=W(e,U.torus(.41,.018,6.2832,32),H(`#6fae5a`),0,.25,0,1.1,1,1);return t.rotation.x=n0/2-.12,e},cap(e){let t=r0(),n=H(e.team),r=W(t,new pg(.36,24,12,0,6.2832,0,n0/2),n,0,.2,-.02,1.06,.86,1.05);r.castShadow=!0;let i=W(t,U.cyl(.24,.26,.035,24),H(E_(e.team,.2)),0,.24,.34,1,1,1.1);return i.rotation.x=.12,W(t,U.ball(.04),H(`#fffaf0`),0,.52,-.02),W(t,U.star(.075,.03),H(`#fffaf0`),0,.36,.33).rotation.x=-.5,t},beanie(){let e=r0(),t=H(`#2f9c95`),n=H(`#fffaf0`);W(e,new pg(.4,24,14,0,6.2832,0,n0/2),t,0,.16,-.03,1.06,.98,1.02);let r=W(e,U.torus(.41,.062,6.2832,32),n,0,.19,-.02,1.05,1,1.1);return r.rotation.x=n0/2-.12,W(e,U.ball(.11),H(`#f58a76`),0,.6,-.04),e},headphones(){let e=r0(),t=H(`#4a2f57`),n=H(`#ff8fb3`);W(e,U.torus(.5,.035,n0,28),t,0,.04,.02,1.02,1,1.4);for(let r of[-1,1]){let i=W(e,U.cyl(.14,.14,.1,22),t,r*.51,.02,.02);i.rotation.z=n0/2;let a=W(e,U.cyl(.1,.1,.13,22),n,r*.52,.02,.02);a.rotation.z=n0/2}return e},party(){let e=r0(),t=C_(128,64,e=>{e.fillStyle=`#ff8fb3`,e.fillRect(0,0,128,64),e.fillStyle=`#fffaf0`;for(let t=-4;t<10;t++)e.beginPath(),e.moveTo(t*24,64),e.lineTo(t*24+12,64),e.lineTo(t*24+44,0),e.lineTo(t*24+32,0),e.fill()});return W(e,U.cone(.19,.46,24),H(`#ffffff`,{map:t}),0,.6,.02).rotation.x=-.05,W(e,U.ball(.07),H(`#ffc93c`),0,.84,.01),e},bunny(){let e=r0();for(let t of[-1,1]){let n=W(e,U.cap(.075,.36),H(`#ffffff`),t*.12,.7,0,1,1,.55);n.rotation.z=-t*.16;let r=W(e,U.cap(.04,.3),H(`#ffb3c7`),t*.12,.7,.035,1,1,.4);r.rotation.z=-t*.16}let t=W(e,U.torus(.43,.025,n0,28),H(`#ffffff`),0,.02,0,1.06,1,1.4);return t.position.y=0,e},cupcake(){let e=r0();W(e,U.cyl(.21,.155,.17,16),H(`#f2a65a`),0,.48,0);let t=H(`#ffb3d1`);W(e,U.ball(.23),t,0,.6,0,1,.55,1),W(e,U.ball(.165),t,0,.7,0,1,.6,1),W(e,U.ball(.1),t,0,.79,0,1,.7,1),W(e,U.ball(.055),H(`#e0364c`),0,.88,0);let n=[`#ffc93c`,`#4fc3f7`,`#7cc04b`,`#8c64c4`];for(let t=0;t<12;t++){let r=t*2.4,i=.13+t%3*.035;W(e,U.cap(.011,.035),H(n[t%4]),Math.cos(r)*i,.735-t%3*.035,Math.sin(r)*i).rotation.set(r,r,1)}return e},unicorn(){let e=r0(),t=C_(64,128,e=>{let t=e.createLinearGradient(0,0,0,128);[`#fff3b0`,`#ffb3d1`,`#b7a3f0`,`#9fdcf5`].forEach((e,n)=>t.addColorStop(n/3,e)),e.fillStyle=t,e.fillRect(0,0,64,128),e.strokeStyle=`rgba(255,255,255,.85)`,e.lineWidth=7;for(let t=-1;t<8;t++)e.beginPath(),e.moveTo(0,t*22+22),e.lineTo(64,t*22),e.stroke()}),n=W(e,U.cone(.085,.42,18),H(`#ffffff`,{map:t,glow:.25}),0,.58,.2);n.rotation.x=.28;let r=[`#ff8fb3`,`#ffc93c`,`#7fd1ae`,`#8fb8ff`,`#b79af0`];for(let t=0;t<6;t++)W(e,U.ball(.1),H(r[t%5]),Math.sin(t*2)*.03,.42-t*.12,-.12-Math.sqrt(Math.max(0,t))*.14,.75,1.1,1);return e},crown(){let e=r0(),t=H(`#ffc93c`,{glow:.12});W(e,U.cyl(.235,.22,.12,24,!0),H(`#ffc93c`,{glow:.12,side:2}),0,.46,0);for(let n=0;n<6;n++){let r=n*1.047;W(e,U.cone(.06,.16,10),t,Math.sin(r)*.22,.58,Math.cos(r)*.22),W(e,U.ball(.034),H(n%2?`#e0364c`:`#4fc3f7`),Math.sin(r)*.225,.675,Math.cos(r)*.225),W(e,U.ball(.03),H(`#ffffff`),Math.sin(r+.52)*.235,.46,Math.cos(r+.52)*.235)}return e},nightcap(){let e=r0(),t=H(`#6fa8dc`),n=H(`#fffaf0`),r=W(e,U.torus(.33,.06,6.2832,28),n,0,.32,-.02);return r.rotation.x=n0/2-.1,W(e,U.cone(.33,.5,22),t,0,.55,-.05).rotation.x=-.25,W(e,U.cone(.13,.4,16),t,.17,.72,-.2).rotation.set(-.5,0,-2),W(e,U.ball(.09),n,.38,.6,-.26),e},chef(){let e=r0(),t=H(`#ffffff`);W(e,U.cyl(.25,.23,.2,22),t,0,.46,0);for(let n=0;n<6;n++)W(e,U.ball(.15),t,Math.cos(n*1.047)*.17,.66,Math.sin(n*1.047)*.17);return W(e,U.ball(.2),t,0,.73,0),e}},a0=(e,t,n,r,i=1)=>{for(let a of[-1,1]){let o=W(e,t,n,a*.185,.035,.425,i);o.rotation.y=a*.36;let s=W(e,t,r,a*.19,.035,.44,i*.8);s.rotation.y=a*.36}let a=W(e,U.cap(.018,.08),n,0,.06,.462);a.rotation.z=n0/2},o0={shades(){let e=r0();return a0(e,U.cyl(.15,.15,.05,24).clone().rotateX(n0/2),H(`#2b2838`),H(`#54496b`,{rim:.9})),e},hearts(){let e=r0();return a0(e,U.heart(.165,.04),H(`#ff4f7b`),H(`#ff9dbb`,{rim:.8})),e},stars(){let e=r0();return a0(e,U.star(.2,.04),H(`#ffb400`),H(`#ffe27a`,{rim:.8})),e},goggles(){let e=r0();for(let t of[-1,1]){let n=W(e,U.torus(.135,.035),H(`#2f9c95`),t*.18,.04,.42);n.rotation.y=t*.36;let r=W(e,U.ball(.13),H(`#bfeaf5`,{alpha:.5,rim:1}),t*.18,.04,.4,1,1,.45);r.rotation.y=t*.36}let t=W(e,U.torus(.47,.03,6.2832,36),H(`#f58a76`),0,.05,-.02,1.03,.92,1.4);return t.rotation.x=n0/2,e}},s0={bowtie(){let e=r0(),t=H(`#23857d`);for(let n of[-1,1])W(e,U.ball(.105,18),t,n*.115,-.045,.31,1.15,.72,.42).rotation.set(0,n*.32,n*.16);return W(e,U.ball(.062,16),H(`#ffc02e`,{rim:.7}),0,-.055,.345),e},scarf(){let e=r0(),t=H(`#ffffff`,{map:C_(64,32,e=>{e.fillStyle=`#e8604c`,e.fillRect(0,0,64,32),e.fillStyle=`#fff1cf`;for(let t=0;t<4;t++)e.fillRect(t*16,0,7,32)},{repeat:[3,1]})}),n=W(e,U.torus(.22,.075,6.2832,28),t,0,-.02,0);return n.rotation.x=n0/2,W(e,U.soft(.13,.36,.05,.02),H(`#e8604c`),.13,-.2,.25).rotation.set(-.12,0,.16),W(e,U.soft(.135,.07,.055,.02),H(`#fff1cf`),.155,-.35,.265).rotation.z=.16,e},tutu(){let e=r0(),t=[`#ffb3d1`,`#ff8fb3`,`#ffd6e6`];for(let n=0;n<3;n++)for(let r=0;r<14;r++){let i=r/14*6.2832+n*.15,a=W(e,U.ball(.12,10),H(t[n]),Math.sin(i)*(.32+n*.05),-.5+n*.035,Math.cos(i)*(.32+n*.05),.9,.28,1.35);a.rotation.y=i,a.rotation.x=.22,a.rotation.order=`YXZ`}return e},cape(){let e=r0(),t=new vs(.5,.8,8,8),n=t.attributes.position;for(let e=0;e<n.count;e++){let t=n.getX(e),r=.4-n.getY(e);n.setXYZ(e,t*(1+r*1.1),-r,-.2-r*.28+Math.cos(t*9)*.03*r-t*t*-.35)}t.computeVertexNormals();let r=W(e,t,H(`#7a3fb0`,{side:2}),0,.02,0,1,1,1,!0);r.name=`cape`;let i=W(e,U.torus(.21,.045,6.2832,24),H(`#ffc93c`),0,-.01,0);return i.rotation.x=n0/2,e},wings(){let e=r0(),t=H(`#d9f3ff`,{alpha:.8,side:2,rim:1,glow:.15}),n=H(`#ffc4e1`,{alpha:.85,side:2,rim:1,glow:.15});for(let r of[-1,1]){let i=r0();i.name=`wing`,i.userData.s=r,i.position.set(r*.08,-.16,-.24);let a=W(i,U.ball(.3,16),t,r*.27,.16,0,1,.72,.08);a.rotation.z=r*.6;let o=W(i,U.ball(.21,16),n,r*.2,-.12,.01,1,.75,.08);o.rotation.z=-r*.5,e.add(i)}return e}},c0=(e,t,n)=>{e.strokeStyle=t,e.lineWidth=n},l0={classic:e=>{e.fillStyle=`#f0843c`,e.fillRect(0,0,256,128),e.fillStyle=`rgba(180,80,20,.16)`;for(let t=0;t<900;t++)e.fillRect(t*73%256,(t*37+(t>>3))%128,1.6,1.6);c0(e,`#4a2f27`,4),e.beginPath(),e.moveTo(0,64),e.lineTo(256,64);for(let t of[0,128,256])e.moveTo(t,0),e.lineTo(t,128);e.stroke();for(let t of[64,192])e.beginPath(),e.ellipse(t,64,32,52,0,0,7),e.stroke()},yarn:e=>{e.fillStyle=`#e8629a`,e.fillRect(0,0,256,128),e.lineWidth=3;for(let t=0;t<70;t++){e.strokeStyle=[`#f48ab5`,`#d14a82`,`#ffb0cf`][t%3];let n=t*47%256;e.beginPath(),e.moveTo(n-60,t%2?0:128),e.bezierCurveTo(n,30,n+30,98,n+90,t%2?128:0),e.stroke()}},beach:e=>{[`#f2654d`,`#ffffff`,`#ffc93c`,`#ffffff`,`#3f9fe0`,`#ffffff`].forEach((t,n)=>{e.fillStyle=t,e.fillRect(n*256/6,0,43.5,128)}),e.fillStyle=`#ffffff`,e.fillRect(0,0,256,9),e.fillRect(0,119,256,9)},melon:e=>{e.fillStyle=`#7fc25a`,e.fillRect(0,0,256,128),e.strokeStyle=`#2f7d3a`,e.lineWidth=11;for(let t=0;t<8;t++){e.beginPath();for(let n=0;n<=128;n+=8)e.lineTo(16+t*32+Math.sin(n*.24+t)*5,n);e.stroke()}},moon:e=>{e.fillStyle=`#f5ecc8`,e.fillRect(0,0,256,128);for(let t=0;t<16;t++)e.fillStyle=`#dccf9f`,e.beginPath(),e.ellipse(t*61%256,18+t*37%92,5+t%4*4,4+t%4*3.4,0,0,7),e.fill()},planet:e=>{[`#5b4bb5`,`#7a63d6`,`#9d83ea`,`#6f5acb`,`#c39bf0`,`#7a63d6`,`#5b4bb5`,`#8b72e0`].forEach((t,n)=>{e.fillStyle=t,e.fillRect(0,n*16,256,17)}),e.fillStyle=`#ffd1f0`,e.beginPath(),e.ellipse(90,84,20,9,0,0,7),e.fill()},disco:e=>{for(let t=0;t<24;t++)for(let n=0;n<12;n++)e.fillStyle=[`#e8f4ff`,`#b9d3ea`,`#ffd1ec`,`#cfc3ff`,`#ffffff`,`#a9e6e0`][(t*7+n*5+t*n%3)%6],e.fillRect(t*10.67,n*10.67,9.6,9.6)}};function u0(e,t=.21){let n=r0(),r=C_(256,128,t=>{t.fillStyle=`#8f8aa0`,t.fillRect(0,0,256,128),(l0[e]||l0.classic)(t)});if(W(n,U.ball(t,28),H(`#ffffff`,{map:r,rim:e===`disco`?.9:.4,glow:e===`moon`||e===`disco`?.25:0}),0,0,0,1,1,1,!0),e===`planet`){let e=W(n,U.torus(t*1.5,t*.16,6.2832,32),H(`#ffd98a`),0,0,0,1,1,.3);e.rotation.x=1.25}if(e===`yarn`){let e=W(n,U.torus(t*.5,.012,4),H(`#e8629a`),t*.7,-t*.6,0);e.rotation.x=1.2}return n}function d0(e,t,n,r,i,a,o){e.fillStyle=r,e.fillRect(0,0,t,n);let s=e1(r,.32),c=e=>Math.sin(e*127.1)*43758.5%1;if(e.fillStyle=s,e.strokeStyle=s,a===`stripes`)for(let r=0;r<16;r+=2)e.fillRect(r*t/16,0,t/16,n);else if(a===`tiedye`)for(let r of[t*.5,0,t])[`#ff8fb3`,`#ffc93c`,`#7fd1ae`,`#6fb7f0`,`#b79af0`,`#ff8fb3`,`#ffc93c`].forEach((i,a)=>{e.strokeStyle=i,e.lineWidth=t*.05,e.beginPath();for(let i=0;i<=6.4;i+=.2){let o=t*(.025+a*.045)*(1+Math.sin(i*7)*.12);e.lineTo(r+Math.cos(i)*o,n*.5+Math.sin(i)*o)}e.stroke()});else if(a&&a!==`plain`)for(let r=0;r<26;r++){let i=r*.382%1*t,o=(.12+Math.abs(c(r))*.8)*n,s=n*.055;if(a===`paws`){e.beginPath(),e.ellipse(i,o+s*.4,s*.75,s*.6,0,0,7),e.fill();for(let t=-1.5;t<=1.5;t++)e.beginPath(),e.arc(i+t*s*.5,o-s*.45+Math.abs(t)*s*.16,s*.24,0,7),e.fill()}if(a===`stars`){e.beginPath();for(let t=0;t<10;t++){let n=t*.628-1.57,r=t%2?s*.45:s;e.lineTo(i+Math.cos(n)*r,o+Math.sin(n)*r)}e.fill()}a===`hearts`&&(e.beginPath(),e.moveTo(i,o+s),e.bezierCurveTo(i-s*1.6,o-s*.1,i-s*.8,o-s*1.2,i,o-s*.35),e.bezierCurveTo(i+s*.8,o-s*1.2,i+s*1.6,o-s*.1,i,o+s),e.fill())}e.fillStyle=i,e.fillRect(0,0,t,n*.075),e.fillRect(0,n*.93,t,n*.07),e.font=`900 ${n*.52}px "Arial Rounded MT Bold", ui-rounded, system-ui, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`;for(let a of[t/2,0,t])e.strokeStyle=E_(r,.55),e.lineWidth=n*.06,e.strokeText(o,a,n*.52),e.fillStyle=i,e.fillText(o,a,n*.52)}var f0=Math.PI,K=Math.sin,p0=Math.cos,m0=(e,t,n)=>e<t?t:e>n?n:e,h0=(e,t,n)=>(n=m0((n-e)/(t-e),0,1))*n*(3-2*n),g0=1.15,_0=.98,v0=1,y0=.43,b0=[...Array(26)].map((e,t)=>{let n=1-(t+.5)/13,r=Math.sqrt(1-n*n),i=t*2.39996;return[r*p0(i),n,r*K(i),.13+t*7%5*.02]});function x0(e,t,n,r){let i=K(t*7+n*5)*.05+K(n*9-r*6)*.05,a=1-h0(.36,.46,Math.hypot(t*.95,(n+.36)*1.25,r>0?0:9)+i*.4),o=0,s=0,c=e.pattern===`solid`?0:a;if(e.pattern===`stripes`)n>.28&&r>-.3&&(o=Math.max(o,h0(.55,.75,p0(t*17+K(n*6)*.3))*h0(.3,.42,n)*(1-h0(.42,.52,Math.abs(t))))),Math.abs(t)>.55&&(o=Math.max(o,h0(.45,.7,K(n*15+r*3+1.2))*h0(.6,.74,Math.abs(t)))),r<0&&(o=Math.max(o,h0(.35,.6,K(n*14+i*8))*h0(0,.25,-r)));else if(e.pattern===`patches`)o=Math.max(1-h0(.42,.5,Math.hypot(t-.62,n-.55,r-.42)+i),1-h0(.52,.6,Math.hypot(t+.8,n-.35,r+.35)+i),1-h0(.4,.48,Math.hypot(t-.2,n-.1,r+.95)+i));else if(e.pattern===`tuxedo`)return c=Math.max(c,r>0?(1-h0(.05,.09,Math.abs(t)-(e.blaze?.13+Math.max(0,n)*.07:(.55-n)*.2)))*(e.blaze?1:1-h0(.45,.62,n)):0),[0,0,c,e.mark];else if(e.pattern===`points`)o=1-h0(.3,.72,Math.hypot(t*.95,n+.12,r>0?0:9)),c=0,o=Math.max(o,h0(.55,.9,n)*h0(.2,.5,Math.abs(t))*.9);else if(e.pattern===`spots`){for(let e of b0)e[2]>.55&&e[1]<.35||(o=Math.max(o,1-h0(e[3],e[3]+.05,Math.hypot(t-e[0],n-e[1],r-e[2])+i*.5)));r>0&&(o=Math.max(o,h0(.75,.9,p0(t*15))*h0(.45,.6,n)*(1-h0(.3,.4,Math.abs(t)))))}else e.pattern===`calico`&&(o=Math.max(1-h0(.5,.58,Math.hypot(t-.65,n-.5,r-.4)+i),1-h0(.5,.58,Math.hypot(t+.3,n-.1,r+.95)+i)),s=Math.max(1-h0(.44,.52,Math.hypot(t+.68,n-.55,r-.35)+i),1-h0(.4,.48,Math.hypot(t-.7,n+.3,r+.6)+i)));return[o,s,c,e.belly]}var S0=new Map,C0=new Map;function w0(e,t){let n=e.eyes+e.pattern+e.coat+t;if(C0.has(n))return C0.get(n);let r=w_(e.pattern===`points`?e.mark:e.coat).reduce((e,t)=>e+t,0)<330,i=`#3b2430`,a=r?`#fff3e0`:i,o=C_(512,400,n=>{n.lineCap=n.lineJoin=`round`;let o=o=>{let s=256+o*104,c=(e,t=13)=>{n.strokeStyle=a,n.lineWidth=t,n.beginPath(),e?n.arc(s,180,40,f0*1.13,f0*1.87):n.arc(s,140,40,f0*.15,f0*.85),n.stroke()};if(t===`happy`)return c(!0,15);if(t===`blink`)return c(!1);let l=t===`wow`?53:48,u=t===`wow`?64:t===`focus`?48:57;n.save(),n.beginPath(),n.ellipse(s,158,l+7,u+7,0,0,7),n.fillStyle=r?`#fff8ea`:i,n.fill(),n.beginPath(),n.ellipse(s,158,l,u,0,0,7),n.clip();let d=n.createLinearGradient(0,158-u,0,158+u);d.addColorStop(0,E_(e.eyes,.35)),d.addColorStop(.55,e.eyes),d.addColorStop(1,T_(e.eyes,`#ffffff`,.55)),n.fillStyle=d,n.fillRect(s-80,78,160,160),n.fillStyle=`#1d1220`,n.beginPath(),n.ellipse(s-o*5,157,t===`wow`?24:29,t===`wow`?33:42,0,0,7),n.fill(),n.fillStyle=`#ffffff`,n.beginPath(),n.ellipse(s+15,135,14,17,0,0,7),n.fill(),n.beginPath(),n.arc(s-16,180,7,0,7),n.fill(),n.restore(),t===`focus`?(n.strokeStyle=a,n.lineWidth=13,n.beginPath(),n.moveTo(s-o*48,112),n.lineTo(s+o*50,84)):t===`sad`?(n.strokeStyle=a,n.lineWidth=11,n.beginPath(),n.moveTo(s-o*40,70),n.lineTo(s+o*42,90)):(n.strokeStyle=r?`#fff8ea`:i,n.lineWidth=7,n.beginPath(),n.moveTo(s+o*45,124),n.lineTo(s+o*66,108),n.moveTo(s+o*53,142),n.lineTo(s+o*74,134)),n.stroke()};o(-1),o(1);for(let e of[-1,1]){let t=n.createRadialGradient(256+e*172,236,4,256+e*172,236,40);t.addColorStop(0,`rgba(255,120,130,.55)`),t.addColorStop(1,`rgba(255,120,130,0)`),n.fillStyle=t,n.fillRect(256+e*172-42,194,84,84)}n.strokeStyle=r&&e.pattern!==`tuxedo`?`#fff3e0`:i,n.lineWidth=8,t===`happy`||t===`wow`?(n.fillStyle=`#8c2f45`,n.beginPath(),t===`wow`?n.ellipse(256,288,19,24,0,0,7):(n.moveTo(216,264),n.quadraticCurveTo(256,282,296,264),n.quadraticCurveTo(290,320,256,322),n.quadraticCurveTo(222,320,216,264)),n.fill(),n.save(),n.clip(),n.fillStyle=`#ff8f9f`,n.beginPath(),n.ellipse(256,318,26,20,0,0,7),n.fill(),n.restore()):t===`sad`?(n.beginPath(),n.arc(256,302,22,f0*1.15,f0*1.85)):(n.beginPath(),n.moveTo(256,250),n.lineTo(256,264),n.moveTo(212,264),n.quadraticCurveTo(222,288,256,266),n.quadraticCurveTo(290,288,300,264)),n.stroke()});return C0.set(n,o),o}var T0=new pg(y0*1.012,28,20,f0/2-.98,1.96,.86,1.42),E0=U.lathe(`ear`,[[.001,.33],[.022,.322],[.05,.28],[.09,.2],[.13,.1],[.15,0]],18),ev={normal:{leg:.3,w:1,h:.56},munchkin:{leg:.17,w:1.03,h:.56},chonk:{leg:.22,w:1.28,h:.58}},tv=class{constructor(e,t={}){this.def=e,this.B=ev[e.body]||ev.normal,this.root=new xf,this.phase=Math.random()*6,this.time=Math.random()*9,this.mood=`normal`,this.moodT=0,this.blinkAt=2+Math.random()*3,this.phaseD=0,this.pose={},this.scale=1,this.build(),this.dress(t)}build(){let e=this.def,t=this.B,n=H(e.coat,{rim:.5}),r=H(e.pattern===`tuxedo`||e.pattern===`points`?e.mark:e.pattern===`solid`?e.coat:e.belly,{rim:.5}),i=H(e.pattern===`tuxedo`?e.coat:e.mark,{rim:.5});this.pivot=new xf,this.pivot.position.y=.8,this.pivot.rotation.order=`YXZ`,this.root.add(this.pivot);let a=new xf;a.position.y=-.8,this.pivot.add(a);let o=this.hips=new xf;o.position.y=t.leg,a.add(o);let s=this.body=new xf;o.add(s),this.torso=W(s,U.lathe(`torso`,[[.001,0],[.16,.005],[.235,.05],[.265,.14],[.26,.26],[.23,.4],[.19,.5],[.13,.56]]),n,0,0,0,t.w,t.h/.56,t.w,!0),this.shirt=W(s,U.lathe(`shirt`,[[.215,.06],[.272,.07],[.281,.15],[.277,.26],[.249,.39],[.207,.5],[.165,.535]],28),n,0,0,0,t.w,t.h/.56,t.w),this.pants=W(s,U.lathe(`pants`,[[.001,-.02],[.18,-.015],[.262,.04],[.288,.1],[.285,.125]],28),n,0,0,0,t.w,1,t.w);let c=this.head=new xf;c.position.y=t.h+.3,s.add(c),this.skull=W(c,U.ball(y0,36),H(`#ffffff`,{map:function(e){let t=[e.coat,e.mark,e.mark2,e.belly,e.pattern,e.blaze].join();if(S0.has(t))return S0.get(t);let n=w_(e.coat),r=w_(e.mark),i=w_(e.mark2||`#4a3a38`),a=C_(256,128,t=>{let a=t.createImageData(256,128);for(let t=0;t<128;t++)for(let o=0;o<256;o++){let s=(o+.5)/256*2*f0,c=(t+.5)/128*f0,[l,u,d,f]=x0(e,-p0(s)*K(c),p0(c),K(s)*K(c)),p=w_(f),m=(t*256+o)*4;for(let e=0;e<3;e++){let t=n[e]+(r[e]-n[e])*l;t+=(i[e]-t)*u,t+=(p[e]-t)*d,a.data[m+e]=t}a.data[m+3]=255}t.putImageData(a,0,0)});return a.wrapS=on,S0.set(t,a),a}(e),rim:.5}),0,0,0,g0,_0,v0,!0),this.faceM=new ba({map:w0(e,`normal`),transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2}),this.face=W(c,T0,this.faceM,0,0,0,g0,_0,v0),this.face.renderOrder=2,W(c,U.ball(.042,14),H(`#f2788a`,{rim:.7}),0,-.075,.432,1.25,.85,.7),this.ears=[-1,1].map(t=>{let r=new xf;return r.position.set(t*.29,.28,0),r.rotation.set(0,0,-t*.34),W(r,E0,e.pattern===`points`||e.pattern===`patches`&&t>0||e.pattern===`calico`&&t>0?i:e.pattern===`calico`?H(e.mark2||e.mark):n,0,0,0,1.12,1,.62,!0),W(r,E0,H(`#ffb0b8`),0,.012,.034,.75,.8,.5),c.add(r),r});let l=H(w_(e.coat).reduce((e,t)=>e+t)<330?`#fff6e6`:`#8a7a78`,{rim:0});for(let e of[-1,1])for(let t of[-1,0,1])W(c,U.cyl(.006,.003,.21,5),l,e*.45,-.12-t*.045,.27).rotation.set(0,e*.35,e*(f0/2+t*.17));if(e.fluff){let n=H(e.coat,{rim:.6}),r=H(e.belly,{rim:.6}),i=U.lathe(`tuft`,[[.001,.2],[.035,.17],[.075,.1],[.09,.03],[.075,-.04],[.001,-.08]],14);for(let e of[-1,1])for(let t=0;t<3;t++)W(c,i,t===1?r:n,e*(.43-t*.075),-.13-t*.075,.08+t*.02,.95,.85,.8).rotation.set(.1,0,e*(-1.75-t*.3));for(let e=0;e<3;e++)W(c,i,n,(e-1)*.06,.4,.15,.62,.75,.55).rotation.set(.55,0,-(e-1)*.6);for(let e=0;e<11;e++){let a=e/11*6.283,o=W(s,i,e%2?n:r,K(a)*.16,t.h-.06,p0(a)*.16,1,.8,.7);o.rotation.order=`YXZ`,o.rotation.set(2.3,a,0)}}this.arms=[-1,1].map(e=>{let i=new xf;return i.position.set(e*.215*t.w,t.h-.12,0),W(i,U.cap(.07,.24),n,0,-.15,0,1,1,1,!0),W(i,U.ball(.098,16),r,0,-.32,.01,1,.95,1.08,!0),s.add(i),i}),this.legs=[-1,1].map(e=>{let r=new xf;r.position.set(e*.13*t.w,t.leg+.03,0),a.add(r);let i=W(r,U.cyl(.118,.135,.15,16),n,0,-.045,0);W(r,U.cap(.075,Math.max(.02,t.leg-.12)),n,0,-t.leg/2+.01,0);let o=new xf;return o.position.y=-t.leg-.03,r.add(o),r.userData={cuff:i,shoe:o},r}),this.tail=[];let u=s,d=e.fluff?1.75:1;for(let a=0;a<7;a++){let o=new xf;o.position.set(0,a?.105:.12,a?0:-.22*t.w);let s=e.pattern===`tuxedo`?a>4?r:n:e.pattern===`points`||a>(e.fluff?3:4)&&e.pattern!==`solid`||e.pattern===`stripes`&&a%2||e.pattern===`spots`&&a%2?i:n;W(o,U.cap(.052,.09),s,0,.05,0,d*(1+(e.fluff?K(a/7*f0)*.5:0)),e.fluff?1.45:1.1,d*(1+(e.fluff?K(a/7*f0)*.5:0)),a>1),u.add(o),u=o,this.tail.push(o)}this.wearH=new xf,c.add(this.wearH),this.wearB=new xf,this.wearB.position.y=t.h-.02,s.add(this.wearB)}dress(e){this.look={team:`#f2654d`,trim:`#fffaf0`,print:`plain`,num:7,shoes:`white`,...e};let t=this.look;this.shirtTex?.dispose(),this.shirtTex=C_(512,256,(e,n,r)=>d0(e,n,r,t.team,t.trim,t.print,t.num)),this.shirtM?.dispose(),this.shirtM=new _g({map:this.shirtTex,side:2}),this.shirt.material=this.shirtM,this.shirt.visible=!t.bare,this.pants.visible=!t.bare;let n=H(E_(t.team,.16));this.pants.material=n;let r=g1.shoes.find(e=>e.id===t.shoes)||g1.shoes[0];this.legs.forEach((e,i)=>{e.userData.cuff.material=n,e.userData.cuff.visible=!t.bare;let a=e.userData.shoe;a.clear();let o=r.rainbow?i?`#4fc3f7`:`#ff6f91`:r.c[0],s=r.rainbow?`#ffd23f`:r.c[1];W(a,U.ball(.12,18),H(o,{rim:r.shine||r.rainbow?.9:.35,glow:r.rainbow?.2:0}),0,.085,.05,.98,.78,1.36,!0),W(a,U.ball(.125,18),H(`#ffffff`),0,.035,.05,1.02,.3,1.38),W(a,U.torus(.082,.028),H(s),0,.165,0).rotation.x=f0/2;for(let e of[0,1])W(a,U.cap(.013,.08),H(s),0,.165-e*.028,.115+e*.04).rotation.z=f0/2}),this.wearH.clear(),this.wearB.clear();let i={team:t.team};i0[t.head]&&this.wearH.add(i0[t.head](i)),o0[t.face]&&this.wearH.add(o0[t.face](i)),s0[t.body]&&this.wearB.add(s0[t.body](i)),this.B.w>1.1&&this.wearB.scale.set(1.18,1,1.18);let a=[`cap`,`beanie`,`nightcap`].includes(t.head);this.ears.forEach((e,t)=>{e.position.x=(t?1:-1)*(a?.35:.29),e.rotation.z=(t?-1:1)*(a?.62:.34)})}feel(e,t=1){this.want=e,this.moodT=t}update(e,t){this.time+=e;let n=this.time,r=t.speed||0,i=m0(r/5,0,1.35);this.phase+=e*(4+r*1.75)*(r>.25),this.phaseD+=e*(r>1?10.5:8.5);let a=K(this.phase),o=t.act,s=t.t||0,c={y:0,lean:i*.2,roll:0,spin:0,tip:0,sq:1+K(n*2.6)*.012,hx:-i*.12+K(n*1.1)*.03,hy:K(n*.7)*.12*(1-i)+(t.look||0),hz:0,a0:a*1.15*i,a1:-a*1.15*i,o0:-.32-i*.1,o1:.32+i*.1,l0:-a*1.05*i,l1:a*1.05*i,s0:0,tail:.5,k:16};c.y=Math.abs(p0(this.phase))*.085*i,t.ball&&(!o||o===`pass`)&&(c.a0=-.5-Math.abs(K(this.phaseD))*.55,c.o0=-.62,c.y-=.03,c.lean+=.1),t.guard&&!o&&r<3&&(c.o0=-1.25-K(n*7)*.12,c.o1=1.25+K(n*7)*.12,c.a0=c.a1=-.35,c.y-=.05,c.lean=.14),t.y>.12&&!o&&(c.l0=-.5,c.l1=.4);let l=!1;if(o===`shoot`){let e=m0(s*1.5,0,1);c.a0=-.9-e*1.9,c.a1=-.9-e*1.9,c.o0=-.05+e*.12,c.o1=.05-e*.12,c.lean=-.06,c.hx=-.25,c.l0=c.l1=.12*e,c.sq=1-.13*K(m0(s*3.4,0,1)*f0),l=!0}else if(o===`follow`)c.a0=-2.75,c.a1=-2.2,c.o0=.1,c.hx=-.28,c.sq=1.05;else if(o===`dunk`){let e=m0(s/(t.T||.7),0,1),n=h0(0,.35,e);c.a0=-.6-n*2.3,c.a1=-.6-n*2.1,c.o0=-.1,c.o1=.1,c.l0=-.9*n,c.l1=.7*n,c.hx=-.35,c.sq=1.07,l=!0,t.style===1&&(c.spin=e*f0*2),t.style===2&&(c.tip=-K(e*f0)*.7),t.style===3&&(c.l0=K(s*26)*.9,c.l1=-c.l0),t.style===0&&(c.a1=.4,c.o1=1.3),t.flip&&(c.tip=-h0(.05,.9,e)*f0*2)}else if(o===`hang`)c.a0=c.a1=-2.95,c.o0=.12,c.o1=-.12,c.l0=K(s*11)*.5,c.l1=K(s*11+.6)*.5,c.hx=-.2;else if(o===`jump`)c.a0=c.a1=-2.8,c.o0=-.2,c.o1=.2,c.l0=.35,c.l1=-.3,c.sq=1.07,c.hx=-.25;else if(o===`pounce`)c.a0=c.a1=-1.65,c.o0=-.05,c.o1=.05,c.lean=.95,c.hx=-.75,c.l0=.7,c.l1=.95,c.y+=.03,l=!0;else if(o===`pass`)c.a0=c.a1=-1.5,c.lean=.25,l=!0;else if(o===`tumble`)c.a0=-2+K(s*24)*.7,c.a1=-2-K(s*24)*.7,c.o0=-.9,c.o1=.9,c.lean=-.35,c.hz=K(s*16)*.25,c.spin=h0(0,.6,s)*f0*2;else if(o===`laser`)c.a0=-1.5+K(n*19)*.6,c.a1=-1.5-K(n*19)*.6,c.lean=.5,c.hx=.25,c.tail=1.4;else if(o===`box`)c.y=.1,c.a0=c.a1=-1.1,c.l0=c.l1=-1.5,c.hz=K(n*2.2)*.13,c.hx=-.08;else if(o===`sad`)c.hx=.38,c.lean=.16,c.a0=c.a1=.1,c.o0=-.12,c.o1=.12,c.tail=-.25;else if(o===`cheer`){let e=Math.abs(K(n*7.5));c.y=e*.2,c.a0=c.a1=-2.75,c.o0=-.3,c.o1=.3,c.sq=.95+e*.1}else o===`dance`?(iv[t.dance]||iv.wave)(c,s,n):o===`sit`?(c.y=-this.B.leg*.75,c.l0=c.l1=-1.5,c.a0=c.a1=-.2,c.o0=-.1,c.o1=.1):o===`show`?(c.a0=-1.5,c.o0=-.6,c.a1=-.1,c.o1=.75,c.hz=.08):o===`twirl`&&(c.a0=-2.55,c.o0=-.28,c.a1=0,c.o1=.85,c.hx=-.16,c.hz=.08);let u=this.pose,d=1-Math.exp(-(l?26:15)*e);for(let e in c)u[e]=u[e]===void 0||e===`spin`||e===`tip`?c[e]:u[e]+(c[e]-u[e])*d;let f=this.root,p=this.scale;this.hips.position.y=this.B.leg+u.y,this.body.rotation.set(u.lean,0,u.roll),this.body.scale.set(1/Math.sqrt(u.sq),u.sq,1/Math.sqrt(u.sq)),this.head.rotation.set(u.hx-u.lean*.55,u.hy,u.hz),this.arms[0].rotation.set(u.a0,0,u.o0),this.arms[1].rotation.set(u.a1,0,u.o1),this.legs[0].rotation.x=u.l0,this.legs[1].rotation.x=u.l1;for(let e of this.legs)e.position.y=this.B.leg+.03+u.y*.9;f.scale.setScalar(p),this.pivot.rotation.set(u.tip,u.spin,0),this.tail.forEach((e,t)=>{e.rotation.x=t?(t<3?.42:-.3)*u.tail*rv(t)+K(n*3-t*.6)*.07:-1.15+u.tail*.45-i*.25,e.rotation.z=K(n*(2.4+i*3)-t*.55)*(.1+i*.06)*(t?1:1.4)}),this.ears.forEach((e,t)=>{e.rotation.x=-i*.25+(K(n*1.7+t*2)>.985?.3:0)+(o===`sad`?-.5:0)});for(let e of this.wearB.children)for(let r of e.children)r.name===`wing`&&(r.rotation.y=r.userData.s*(-.25+K(n*(6+i*12))*.4)),r.name===`cape`&&(r.rotation.x=.1+i*.75+K(n*9)*.07*(.3+i)+m0((t.y||0)*.3,0,.6));this.moodT-=e,this.blinkAt-=e;let m=this.moodT>0?this.want:o===`shoot`||o===`pounce`||o===`jump`||o===`dunk`?`focus`:o===`dance`||o===`cheer`||o===`hang`?`happy`:o===`sad`?`sad`:o===`laser`||o===`tumble`?`wow`:o===`box`?`happy`:`normal`;m===`normal`&&this.blinkAt<0&&(m=`blink`,this.blinkAt<-.13&&(this.blinkAt=1.8+Math.random()*3.5)),m!==this.mood&&(this.mood=m,this.faceM.map=w0(this.def,m))}hold(e,t){let n=this.scale;if(e.act===`shoot`){let n=m0(e.t*1.5,0,1);t.set(0,1+n*.92,.42-n*.2)}else if(e.act===`dunk`){let n=h0(0,.35,e.t/(e.T||.7));t.set(e.style===0?-.2:0,.95+n*1,.42-n*.14)}else if(e.act===`pass`)t.set(0,.95,.5);else if(e.act===`dance`||e.act===`twirl`)t.set(-.34,1.78,.12);else{let n=Math.abs(K(this.phaseD));t.set(-.44*this.B.w,.21+n*.55,.26+(e.speed||0)*.03)}return t.multiplyScalar(n),t.applyAxisAngle(nv,this.root.rotation.y),t.x+=this.root.position.x,t.y+=Math.max(0,e.y||0),t.z+=this.root.position.z,t}dispose(){this.shirtTex?.dispose(),this.shirtM?.dispose(),this.faceM.dispose(),this.root.removeFromParent()}},nv=new I(0,1,0),rv=e=>e<3?1:.9,iv={wave(e,t,n){e.a0=-2.7,e.o0=-.35+K(t*11)*.45,e.o1=.7,e.a1=0,e.hz=K(t*5.5)*.14,e.y=Math.abs(K(t*5.5))*.07,e.roll=K(t*5.5)*.07},spin(e,t){e.spin=t*8.5,e.a0=e.a1=-1.2,e.o0=-1.35,e.o1=1.35,e.y=Math.abs(K(t*8.5))*.1,e.tail=1.3},disco(e,t){let n=K(t*7)>0;e.a0=n?-2.8:-.3,e.o0=n?-.6:.35,e.a1=n?-.1:-2.8,e.o1=n?.7:.6,e.roll=K(t*7)*.16,e.hz=-K(t*7)*.2,e.hy=K(t*3.5)*.4,e.y=Math.abs(K(t*7))*.05,e.l0=n?-.25:0,e.l1=n?0:-.25},robot(e,t){let n=Math.floor(t*4)%4;e.a0=[-1.5,-2.8,-1.5,0][n],e.a1=[0,-1.5,-2.8,-1.5][n],e.o0=-.15,e.o1=.15,e.hy=[.6,0,-.6,0][n],e.spin=[0,.5,0,-.5][n],e.y=-.03},roll(e,t){e.tip=-t*7,e.y=.2+Math.abs(K(t*3.5))*.25,e.a0=e.a1=-1.6,e.l0=e.l1=-1.3},bounce(e,t){let n=Math.abs(K(t*6));e.y=n*.42,e.sq=.84+n*.26,e.a0=e.a1=-1.4-n*1.4,e.o0=-.7,e.o1=.7,e.l0=-n*.7,e.l1=-n*.7}},av=Math.PI,ov=Math.sin,sv=Math.cos,cv=1,lv=()=>(cv=cv*16807%0x7fffffff)/0x7fffffff,uv=(e,t)=>e+(t-e)*lv(),dv=e=>e[Math.floor(lv()*e.length)],fv=(e,t,n=26)=>(r,i,a)=>{for(let o=0;o<n;o++)for(let s=-1;s<9;s++)r.fillStyle=T_(e,t,lv()),r.fillRect(s*i/8+o*97%256,o*a/n,i/8-1.5,a/n-1.5)},pv=(e,t=0)=>(n,r,i)=>{n.fillStyle=e,n.fillRect(0,0,r,i);for(let e=0;e<t;e++)n.fillStyle=e%2?`rgba(255,255,255,.05)`:`rgba(40,20,60,.05)`,n.beginPath(),n.arc(lv()*r,lv()*i,uv(4,26),0,7),n.fill()},mv=(e,t,n=1.3)=>(r,i,a,o)=>{let s=o*n;for(let n=-1;n*s<i;n++)for(let i=-1;i*s<a;i++)r.fillStyle=(n+i)%2?e:t,r.fillRect(n*s,i*s,s+1,s+1)};function hv(e,t){let n=new xf;n.position.x=e*G.RIM_X;let r=H(t.pole);W(n,U.cyl(.11,.13,3.1,14),r,e*1.75,1.55,0,1,1,1,!0),W(n,U.cyl(.32,.38,.9,18),H(t.pad),e*1.75,.5,0,1,1,1,!0);let i=W(n,U.cyl(.07,.07,1.25,10),r,e*1.18,3.1,0);i.rotation.z=av/2;let a=new xf;a.position.set(e*(G.BOARD_X-G.RIM_X),3.28,0),a.rotation.y=-e*av/2,n.add(a);let o=C_(256,176,e=>{e.fillStyle=`#ffffff`,e.fillRect(0,0,256,176),e.strokeStyle=t.trim,e.lineWidth=16,e.strokeRect(8,8,240,160),e.lineWidth=9,e.strokeRect(88,74,80,62)});W(a,U.soft(1.95,1.3,.1,.05),H(t.trim),0,0,-.02,1,1,1,!0),W(a,new vs(1.86,1.22),H(`#ffffff`,{map:o,rim:0}),0,0,.045);for(let e of[-1,1]){let n=W(a,U.cone(.26,.42,4),H(t.trim),e*.66,.82,-.02,1,1,.35);n.rotation.y=0;let r=W(a,U.cone(.15,.26,4),H(`#ffb0b8`),e*.66,.78,.045,1,1,.3);r.rotation.y=0}let s=W(n,U.torus(G.RIM_R,.045,6.2832,36),H(`#f2552c`,{glow:.25}),0,G.RIM_Y,0,1,1,1,!0);s.rotation.x=av/2,W(n,U.box(.22,.05,.16),H(`#f2552c`),e*.54,G.RIM_Y,0);let c=new ba({map:C_(256,128,e=>{e.clearRect(0,0,256,128),e.strokeStyle=`#ffffff`,e.lineWidth=6;for(let t=-6;t<14;t++)e.beginPath(),e.moveTo(t*25.6,0),e.lineTo(t*25.6+128,128),e.moveTo(t*25.6+128,0),e.lineTo(t*25.6,128),e.stroke()}),transparent:!0,side:2,depthWrite:!1});return n.userData={net:W(n,U.cyl(G.RIM_R,G.RIM_R*.62,.6,20,!0),c,0,G.RIM_Y-.3,0),rim:s,kick:0,shake:0},n}var gv=null,_v=class{constructor(e){gv||=function(){let e=new t1,t=`#ffffff`;e.add(U.ball(.3,14),t,0,.82,0,{sx:1.15}).add(U.ball(.29,12),t,0,.34,0,{sy:1.2,sx:1.08}).add(U.ball(.13,10),t,-.17,.09,.16,{sy:.7,sz:1.3}).add(U.ball(.13,10),t,.17,.09,.16,{sy:.7,sz:1.3});for(let n of[-1,1])e.add(U.cone(.11,.24,8),t,n*.2,1.1,0,{rz:-n*.35,sz:.6}).add(U.cone(.065,.15,6),`#ffa9b4`,n*.2,1.09,.045,{rz:-n*.35,sz:.5}).add(U.ball(.05,8),`#2b1a26`,n*.13,.84,.28,{sy:1.35}).add(U.ball(.017,6),`#fffef8`,n*.13+.015,.87,.325).add(U.ball(.08,8),t,n*.27,.5,.12);return e.add(U.ball(.03,6),`#f2788a`,0,.77,.3),e.geometry()}(),this.spots=e,this.m=new hp(gv,H(`#ffffff`,{vc:!0,rim:.25}),e.length),this.m.frustumCulled=!1;let t=[`#fff1d8`,`#f39a3f`,`#9aa3a8`,`#4a4654`,`#e2b66b`,`#ffffff`,`#b98a63`,`#d9c3f2`,`#ffd1dc`];e.forEach((e,n)=>{e.k=lv()*6.3,e.f=uv(.8,1.2),this.m.setColorAt(n,new R(dv(t)))}),this.o=new Ti,this.hype=.2,this.t=0,this.update(0)}update(e){this.t+=e,this.hype+=((this.base||.16)-this.hype)*Math.min(1,e*.7),this.spots.forEach((e,t)=>{let n=Math.abs(ov(this.t*(4+this.hype*5)*e.f+e.k));this.o.position.set(e.x,e.y+n*.34*this.hype*this.hype,e.z),this.o.rotation.set(0,e.r||0,ov(this.t*3*e.f+e.k)*.09),this.o.scale.setScalar(e.s||1),this.o.updateMatrix(),this.m.setMatrixAt(t,this.o.matrix)}),this.m.instanceMatrix.needsUpdate=!0}};function vv(e,t,n=3,r=-9.5,i=9.5,a=-7.8){let o=[],s=i-r;for(let c=0;c<n;c++){e.add(U.soft(s,.16,.95,.05),c%2?t.b:t.a,(r+i)/2,.42+c*.55,a-+c),e.add(U.box(s,.42+c*.55,.1),E_(t.a,.25),(r+i)/2,(.42+c*.55)/2,a-+c-.38);for(let e=r+.6;e<i-.3;e+=uv(.92,1.5))lv()>.1&&o.push({x:e,y:.5+c*.55,z:a-+c,r:-e*.03,s:uv(.95,1.15)})}return o}var yv=(e,t,n,r,i=`#5fae5b`,a=`#7cc46a`,o=`#8a5f45`)=>{let s=n1(t,0,n,uv(0,6),r);e.add(U.cyl(.2,.3,1.8,8),o,0,.9,0,{in:s});for(let[t,n,r,o]of[[0,2.6,0,1.15],[.8,2.2,.2,.8],[-.8,2.15,.1,.85],[.1,3.4,0,.8],[.3,2.3,.8,.7]])e.add(U.ball(1,12),lv()>.5?i:a,t,n,r,{s:o,in:s})},bv=(e,t,n,r,i,a=`#ffffff`,o=1)=>{let s=new t1;for(let[e,t,n]of[[0,0,1],[1.1,-.15,.75],[-1.15,-.1,.8],[.45,.45,.75],[-.5,.4,.7]])s.add(U.ball(1,14),a,e,t,0,{s:n,sy:n*.72});let c=s.mesh({basic:!0,fog:!1});return c.position.set(t,n,r),c.scale.setScalar(i),e.add(c),c},xv=(e,t)=>{let n=new pg(70,24,14),r=n.attributes.position,i=[],a=new R(e),o=new R(t),s=new R;for(let e=0;e<r.count;e++)s.copy(o).lerp(a,Math.min(1,Math.max(0,(r.getY(e)-2)/34))),i.push(s.r,s.g,s.b);return n.setAttribute(`color`,new z(i,3)),new yo(n,new ba({vertexColors:!0,side:1,fog:!1,depthWrite:!1}))},Sv=(e,t,n=60)=>{let r=W(e,new Sm(n,40),H(t,{rim:0}),0,-.07,0);return r.rotation.x=-av/2,r.receiveShadow=!0,r},Cv=(e,t,n,r,i,a,o=.8)=>{let s=Math.round((n-t)/.62);for(let c=0;c<=s;c++){let l=c/s,u=t+(n-t)*l,d=r-ov(l*3%1*av)*o;e.add(U.cone(.2,.42,3),a[c%a.length],u,d-.2,i,{rz:av,sz:.15}),e.add(U.ball(.035,5),`#fffaf0`,u,d,i)}},wv=(e,t,n,r,i,a,o,s)=>{let c=new t1,l=Math.round((n-t)/.8);for(let e=0;e<=l;e++){let s=e/l;c.add(U.ball(.11,8),o[e%o.length],t+(n-t)*s,r-ov(s*3%1*av)*a,i)}let u=c.mesh({basic:!0,fog:!1});return e.add(u),u},Tv={yard(e,t,n){e.add(xv(`#5fbdf0`,`#dff4ff`)),Sv(e,`#8fcf6e`);for(let e=0;e<36;e++){let n=-21+e*1.2;t.add(U.soft(1.05,1.9+e%2*.08,.12,.05),e%2?`#ffffff`:`#f6efe2`,n,.95,-12.6),t.add(U.cone(.53,.35,4),`#ffffff`,n,2.05,-12.6,{ry:av/4,sz:.16})}[[-14,`#ffd9a0`,`#e8604c`],[-3.5,`#bfe3f2`,`#5b6fb5`],[8.5,`#ffc4cf`,`#2f9c95`],[19,`#fff1cf`,`#e08a3c`]].forEach(([e,n,r])=>{t.add(U.soft(7,4.6,5,.12),n,e,2.3,-20),t.add(U.cone(5.2,2.8,4),r,e,6,-20,{ry:av/4,sz:.8});for(let n of[-1.8,1.8])t.add(U.soft(1.5,1.6,.2,.05),`#ffffff`,e+n,3,-17.45),t.add(U.soft(1.2,1.3,.2,.05),`#8fd3ea`,e+n,3,-17.38);t.add(U.soft(.9,1.6,.9,.05),`#b5614a`,e+2,6.15,-19.2)}),yv(t,-10.5,-14.5,1.25),yv(t,3,-15,1.35),yv(t,13.8,-14.4,1.2),yv(t,-16.5,-7,1.15),yv(t,17,-7,1.2,`#f7a8b8`,`#ffc4d0`);let r=vv(t,{a:`#e8604c`,b:`#fff1cf`},2,-8.6,8.6,-8.2);for(let e=0;e<90;e++){let e=lv()*6.28,n=uv(14.5,22),r=sv(e)*n,i=ov(e)*n*.75;i>-11&&t.add(U.ball(.1,6),dv([`#ffffff`,`#ffd23f`,`#ff8fb3`,`#c39bf0`]),r,.12,i).add(U.cyl(.02,.02,.2,4),`#5b9e4a`,r,0,i)}t.add(U.soft(1.3,1.1,1.2,.08),`#e8604c`,13.6,.55,-3.6).add(U.cone(1.15,.8,4),`#fffaf0`,13.6,1.45,-3.6,{ry:av/4}).add(U.ball(.36,12),`#3b2430`,13.55,.52,-2.98,{sz:.15,sy:1.2}),t.add(U.cyl(.9,.7,.35,18),`#4fb6d8`,-14,.18,-3).add(U.cyl(.78,.78,.06,18),`#bfeaf5`,-14,.35,-3),Cv(t,-12,12,4.3,-10.4,[`#f2654d`,`#ffc93c`,`#2f9c95`,`#ffffff`]);for(let e of[-12,-4,4,12])t.add(U.cyl(.07,.07,4.4,8),`#fffaf0`,e,2.2,-10.4);let i=[bv(e,-20,13,-42,2.6),bv(e,6,15,-46,3.2),bv(e,26,12,-40,2.2)];return n.push((e,t)=>i.forEach((e,n)=>{e.position.x+=t*(.25+n*.08),e.position.x>40&&(e.position.x=-40)})),{spots:r,floor:{base:pv(`#e9b98a`,240),line:`#fffaf0`,home:`#2f9c95`,away:`#e8604c`},hoop:{pole:`#fffaf0`,pad:`#ffc93c`,trim:`#e8604c`},light:[`#fff3da`,`#d7e8c4`,2,`#fff0cf`,2.4],edge:`#d79c69`}},beach(e,t,n){e.add(xv(`#2fb0e6`,`#fdf1d0`)),Sv(e,`#f8dfa8`);let r=W(e,new vs(130,40,40,10),H(`#25b5cf`,{rim:0}),0,-.02,-36);r.rotation.x=-av/2;let i=W(e,new vs(130,1),H(`#ffffff`,{rim:0,alpha:.85}),0,0,-15.8);i.rotation.x=-av/2,n.push(e=>{i.position.z=-15.6+ov(e*.9)*.45,i.scale.y=.8+ov(e*.9+1)*.35});let a=new t1;for(let e=0;e<40;e++)a.add(U.box(uv(1.5,4),.03,.16),`#8fe3ea`,uv(-45,45),.02,uv(-48,-18));let o=a.mesh();e.add(o),n.push(e=>{o.position.x=ov(e*.4)*1.5});let s=(e,n,r,i)=>{let a=n1(e,0,n,0,r),o=0;for(let e=0;e<9;e++)o+=i*.045*e,t.add(U.cyl(.17-e*.008,.21-e*.008,.62,9),e%2?`#b98350`:`#a87342`,o,.3+e*.56,0,{rz:-i*.03*e,in:a});for(let e=0;e<8;e++){let n=e*.785,r=a.clone().multiply(n1(o,5.2,0,-n));t.add(U.ball(1,12),e%2?`#3f9e58`:`#57b768`,.75,.12,0,{sx:.95,sy:.09,sz:.34,rz:-.12,in:r}).add(U.ball(1,12),e%2?`#379050`:`#4cab5e`,1.95,-.32,0,{sx:.85,sy:.08,sz:.25,rz:-.62,in:r})}for(let e=0;e<3;e++)t.add(U.ball(.18,10),`#7a4e2d`,o+sv(e*2)*.22,4.95,ov(e*2)*.22,{in:a})};s(-13.4,-9.5,1.15,1),s(13.6,-9.5,1.15,-1),s(-17,-4,1.05,1.2),s(17.4,-3,1.05,-1.2),s(-5,-13.3,.95,-.8),s(6.4,-13.4,1,.8);let c=(e,n,r)=>{t.add(U.cyl(.05,.05,2.5,8),`#ffffff`,e,1.25,n);for(let i=0;i<8;i++)t.add(new pg(1.5,5,6,i*av/4,av/4,0,av/2.3),i%2?`#ffffff`:r,e,1.35,n,{sy:.8});t.add(U.soft(.9,.08,1.9,.03),r,e+1.3,.05,n+.3)};c(-11.2,-12.2,`#f2654d`),c(.6,-13.4,`#ffc93c`),c(11,-12.4,`#8c64c4`);let l=new t1;l.add(U.ball(1.6,14),`#ffffff`,0,.2,0,{sy:.4,sz:.5}).add(U.cyl(.06,.06,4,6),`#8a5f45`,0,2.3,0).add(U.cone(1.5,3.2,3),`#f2654d`,.75,2.4,0,{sz:.06});let u=l.mesh();u.position.set(-14,0,-34),e.add(u),n.push((e,t)=>{u.position.x+=t*.5,u.position.x>34&&(u.position.x=-34),u.rotation.z=ov(e)*.05}),W(e,U.ball(3.2,24),new ba({color:`#fff3b0`,fog:!1}),13,10.5,-58),t.add(U.ball(1.1,14),`#f0cf8c`,-14.6,.1,2,{sy:.7}).add(U.cyl(.5,.62,.8,12),`#f3d79a`,-14.6,.9,2).add(U.cone(.6,.6,12),`#f2654d`,-14.6,1.55,2);for(let e=0;e<24;e++)t.add(e%3?U.ball(.13,7):U.star(.2,.06),dv([`#ffffff`,`#ffb3a0`,`#ffd98a`,`#d9b8f0`]),uv(-18,18),.03,e%2?uv(-13,-10):uv(7.8,9.4),{rx:-av/2,ry:0,rz:lv()*6});let d=vv(t,{a:`#2a9fd6`,b:`#ffffff`},2,-7.6,7.6,-8.2);Cv(t,-8,8,3.6,-10.2,[`#2a9fd6`,`#ffc93c`,`#ff8fb3`]);for(let e of[-8,8])t.add(U.cyl(.07,.07,3.7,8),`#ffffff`,e,1.85,-10.2);return{spots:d,floor:{base:fv(`#e9c48e`,`#d9ac72`,24),line:`#ffffff`,home:`#2f9c95`,away:`#2a86c9`,mid:`#ff8f70`},hoop:{pole:`#ffffff`,pad:`#f2654d`,trim:`#2a9fd6`},light:[`#fffaf0`,`#f0d6a8`,2.1,`#fff0cf`,2.4],edge:`#b98350`}},roof(e,t,n){e.add(xv(`#231a52`,`#8a4f9e`)),Sv(e,`#3a2f63`,60).position.y=-6,t.add(U.box(34,6,24),`#54467f`,0,-3.12,-2),t.add(U.box(34,.85,.4),`#6d5ca3`,0,.42,-12.6).add(U.box(34,.16,.6),`#9a86d0`,0,.9,-12.6);let r=new t1;for(let e=0;e<26;e++){let n=-40+e*3.2+uv(-.6,.6),i=uv(5,11.5),a=uv(2.4,3.6),o=-uv(24,38),s=dv([`#3b2f73`,`#46387f`,`#33285f`,`#4f3f8c`]);if(t.add(U.box(a,i+6,a),s,n,i/2-6,o),lv()>.6)for(let e of[-1,1])t.add(U.cone(a*.24,1.1,4),s,n+e*a*.3,i-2.55,o,{ry:av/4});for(let e=0;e<a/.75-1;e++)for(let t=0;t<i/1.05-1;t++)lv()>.42&&r.add(U.box(.34,.46,.05),dv([`#ffd98a`,`#ffe9b0`,`#ffc36b`,`#9fe3f0`]),n-a/2+.55+e*.75,i-4-t*1.05,o+a/2+.03)}e.add(r.mesh({basic:!0}));let i=W(e,U.ball(3.4,28),new ba({color:`#fff3c4`,fog:!1}),-12,13,-56);for(let t of[-1,1]){let n=W(e,U.cone(1.1,2,4),i.material,-12+t*2.1,16.2,-56,1,1,.3);n.rotation.z=-t*.4}let a=new t1;for(let e=0;e<90;e++)a.add(U.ball(uv(.08,.2),5),`#fff8dc`,uv(-55,55),uv(9,34),-60);e.add(a.mesh({basic:!0,fog:!1})),t.add(U.cyl(1.5,1.5,2.2,18),`#a0653f`,13.5,3.2,-10.5).add(U.cone(1.75,1.1,18),`#7a4e6e`,13.5,4.85,-10.5);for(let[e,n]of[[-1,-1],[1,-1],[-1,1],[1,1]])t.add(U.cyl(.09,.09,2.2,6),`#5d3b4f`,13.5+e,1.1,-10.5+n);for(let e of[2.5,3.8])t.add(U.torus(1.52,.05),`#5d3b4f`,13.5,e,-10.5,{rx:av/2});t.add(U.box(2.6,2.4,2),`#6d5ca3`,-13.4,1.2,-10.2).add(U.box(1,1.7,.1),`#ffc93c`,-13.4,.85,-9.16),t.add(U.soft(1.7,1.1,1.3,.08),`#8f86a8`,-15.4,.55,-3).add(U.cyl(.4,.4,.08,14),`#5b5078`,-15.4,1.12,-3);let o=vv(t,{a:`#7a63d6`,b:`#ff8fb3`},2,-8.6,8.6,-8.2),s=[`#ffe08a`,`#ff9dbb`,`#9fe3f0`];wv(e,-14,14,5.6,-10.8,1.1,s),wv(e,-14,14,6.4,-8,1.3,s);for(let e of[-14,14])t.add(U.cyl(.08,.08,6.4,8),`#4a3d74`,e,3.2,-10.8);return{spots:o,floor:{base:pv(`#5a4b93`,200),line:`#fff3c4`,home:`#23a59b`,away:`#c2477f`,arcAlpha:.55},hoop:{pole:`#c7b8f0`,pad:`#ff8fb3`,trim:`#ffc93c`},light:[`#e6dcff`,`#8a5fb0`,1.9,`#ffe6c4`,2],edge:`#453878`,fog:[`#7a4a95`,30,90]}},snow(e,t,n){e.add(xv(`#6fb3e8`,`#f3f9ff`)),Sv(e,`#f4f9ff`);let r=(e,n,r)=>{let i=n1(e,0,n,0,r);t.add(U.cyl(.18,.22,.8,8),`#7a5a48`,0,.4,0,{in:i});for(let e=0;e<4;e++)t.add(U.cone(1.35-e*.28,1.25,12),e%2?`#3d8f78`:`#358069`,0,1.2+e*.75,0,{in:i}),t.add(U.cone(1-e*.22,.62,12),`#ffffff`,0,1.56+e*.75,0,{in:i})};for(let e=0;e<22;e++)r(-22+e*2.1+uv(-.5,.5),-uv(13.5,21),uv(1,1.6));r(-15.5,-5,1.2),r(16,-5.5,1.3),r(18,0,1.1),r(-18,1,1.1);for(let e=0;e<6;e++)t.add(U.cone(uv(8,13),uv(9,15),7),e%2?`#c5dcf2`:`#b3cfea`,-34+e*14,4,-48,{ry:e}).add(U.cone(3.6,3.6,7),`#ffffff`,-34+e*14,9,-47.6,{ry:e});t.add(new pg(1.9,18,10,0,6.3,0,av/2),`#e2f0fb`,-13.6,0,-9.4);for(let e=0;e<4;e++)t.add(U.torus(1.9*sv(e*.38)+.01,.03),`#b5d2ea`,-13.6,1.9*ov(e*.38),-9.4,{rx:av/2});t.add(U.ball(.75,14),`#4f7fa8`,-13.6,.35,-7.75,{sz:.3}),t.add(U.ball(1,18),`#ffffff`,13.8,.8,-8.6).add(U.ball(.72,18),`#ffffff`,13.8,2.15,-8.6,{sx:1.12});for(let e of[-1,1])t.add(U.cone(.25,.5,8),`#ffffff`,13.8+e*.48,2.85,-8.6,{rz:-e*.3}).add(U.ball(.08,8),`#2b2838`,13.8+e*.25,2.25,-7.93);t.add(U.ball(.09,8),`#f2654d`,13.8,2.08,-7.86).add(U.torus(.62,.15),`#e8604c`,13.8,1.6,-8.6,{rx:av/2});for(let e=0;e<26;e++)t.add(U.ball(1,10),`#ffffff`,uv(-20,20),-.1,e%2?uv(-12.5,-11):uv(8.4,10.5),{sx:uv(.8,2),sy:.42,sz:.8});let i=vv(t,{a:`#a86f4c`,b:`#c98a5e`},2,-8.6,8.6,-8.2);wv(e,-12,12,4.4,-10.4,.9,[`#ff6f61`,`#ffd23f`,`#5fd08a`,`#5fb8ff`]);for(let e of[-12,-4,4,12])t.add(U.cyl(.08,.08,4.4,8),`#8a5f45`,e,2.2,-10.4);let a=new Float32Array(780);for(let e=0;e<260;e++)a[e*3]=uv(-18,18),a[e*3+1]=uv(0,11),a[e*3+2]=uv(-14,9);let o=new oo;o.setAttribute(`position`,new Ca(a,3));let s=new Sp(o,new _p({size:.13,map:C_(32,32,e=>{e.fillStyle=`#fff`,e.beginPath(),e.arc(16,16,13,0,7),e.fill()}),transparent:!0,depthWrite:!1,opacity:.9}));return s.frustumCulled=!1,e.add(s),n.push((e,t)=>{for(let n=0;n<260;n++)a[n*3+1]-=t*(.8+n%5*.14),a[n*3]+=ov(e+n)*t*.35,a[n*3+1]<0&&(a[n*3+1]=11);o.attributes.position.needsUpdate=!0}),{spots:i,floor:{base:pv(`#a9d6ef`,260),line:`#ffffff`,home:`#2f8fa8`,away:`#5a7fd0`,mid:`#e8604c`},hoop:{pole:`#e8604c`,pad:`#ffffff`,trim:`#3f86c9`},light:[`#ffffff`,`#c3d8f0`,2.15,`#fff3dc`,2],edge:`#7fb6dc`}},bakery(e,t,n){e.add(xv(`#ffc1d6`,`#fff3dc`)),Sv(e,`#ffe3c4`);let r=(e,n,r,i,a)=>{let o=n1(e,0,n,lv()*6,r);for(let e=0;e<18;e++){let n=e/18*6.283;t.add(U.cyl(.2,.15,1.4,6),e%2?a:e1(a,.35),sv(n)*1.18,.7,ov(n)*1.18,{rz:-sv(n)*.17,rx:ov(n)*.17,in:o})}t.add(U.cyl(1.2,.95,1.35,18),a,0,.7,0,{in:o}),[[1.5,1.55,.55],[1.18,2.1,.5],[.8,2.6,.46],[.42,3.02,.42]].forEach(([e,n,r],a)=>t.add(U.ball(1,18),a%2?e1(i,.25):i,0,n,0,{sx:e,sz:e,sy:r,in:o})),t.add(U.ball(.28,12),`#e0364c`,0,3.5,0,{in:o});for(let e=0;e<26;e++){let n=e*2.4,r=1.65+e/26*1.2,i=1.42-(r-1.65)*.72;t.add(U.cap(.045,.16),dv([`#ffc93c`,`#4fc3f7`,`#7cc04b`,`#8c64c4`,`#ffffff`]),sv(n)*i,r+.16,ov(n)*i,{rx:n,rz:n*2,in:o})}};r(-10.6,-13.4,1.35,`#ff9dbb`,`#8c64c4`),r(0,-15.2,1.6,`#fff6e6`,`#f2654d`),r(10.8,-13.4,1.35,`#9fdcd3`,`#ffb400`);let i=(e,n,r,i,a,o=.3,s=0)=>{let c=new L().compose(new I(e,n,r),new Cn().setFromEuler(new ci(s,o,0)),new I(i,i,i));t.add(U.torus(1,.46,6.2832,30),`#e8ad66`,0,0,0,{in:c}).add(U.torus(1,.47,6.2832,30),a,0,0,.08,{in:c});for(let e=0;e<22;e++){let n=e*.8976*2.2;t.add(U.cap(.035,.13),dv([`#ffffff`,`#ffc93c`,`#4fc3f7`,`#7cc04b`]),sv(n)*(1+(e%3-1)*.2),ov(n)*(1+(e%3-1)*.2),.54,{rx:av/2,rz:n*3,in:c})}};i(-15.6,1.35,-7.5,1.05,`#ff8fb3`,.7),i(15.8,1.35,-7.5,1.05,`#8a5a3c`,-.7),i(-5.4,1.6,-13.8,1.15,`#8a5a3c`,.15),i(5.6,1.6,-13.8,1.15,`#ffc93c`,-.15);let a=(e,n,r,i=3.4)=>{t.add(U.cyl(.08,.08,i,8),`#ffffff`,e,i/2,n).add(U.cyl(.85,.85,.24,26),r,e,i+.6,n,{rx:av/2});for(let r=0;r<3;r++)t.add(U.torus(.22+r*.22,.05),`#ffffff`,e,i+.6,n+.12)};a(-13.4,-11,`#e8604c`),a(13.4,-11,`#8c64c4`),a(-18.4,-4,`#2f9c95`,2.8),a(18.4,-4,`#ff8fb3`,2.8);for(let e=0;e<14;e++){let n=-26+e*4;t.add(U.soft(3.7,8,1.5,.3),e%2?`#fff1cf`:`#ffd0dc`,n,3.6,-22).add(U.ball(1.95,16),e%2?`#ff9dbb`:`#ffffff`,n,7.7,-22,{sy:.5,sz:.5})}for(let e=0;e<10;e++)for(let n=0;n<2;n++)t.add(U.soft(1.4,.5,.8,.2),`#e2a55c`,-11+e*2.45+n*.6,.18+n*.42,8.7+n*.1);let o=vv(t,{a:`#a8693f`,b:`#fff1dc`},2,-8.6,8.6,-8.2);Cv(t,-12,12,4.6,-10.6,[`#ff8fb3`,`#ffffff`,`#ffc93c`,`#9fdcd3`]);for(let e of[-12,12])t.add(U.cyl(.1,.1,4.7,10),`#ff8fb3`,e,2.35,-10.6);return{spots:o,floor:{base:mv(`#fff4df`,`#ffdfe6`),line:`#c2487c`,home:`#5cc0b2`,away:`#f58ab0`,mid:`#ffc93c`,arcAlpha:.38},hoop:{pole:`#ffffff`,pad:`#8a5a3c`,trim:`#e85d92`},light:[`#fffaf0`,`#ffcfd8`,2.05,`#fff0cf`,2.2],edge:`#c98a54`}},arena(e,t,n){e.add(xv(`#1c1038`,`#4a2470`)),Sv(e,`#2f1a52`);let r=vv(t,{a:`#7a2e8e`,b:`#5a2175`},6,-15.5,15.5,-8.2);for(let e of[-1,1])for(let n=0;n<4;n++){t.add(U.box(1,.16,11),n%2?`#5a2175`:`#7a2e8e`,e*(14.6+n),.42+n*.55,-1.5);for(let t=-6;t<4;t+=uv(.95,1.4))r.push({x:e*(14.6+n),y:.5+n*.55,z:t,r:-e*1.2,s:1})}t.add(U.box(60,14,1),`#3a1c5e`,0,7,-17.5);for(let e=0;e<9;e++){let n=-20+e*5;t.add(U.soft(2.1,3.4,.12,.05),dv([`#e8604c`,`#2f9c95`,`#ffc93c`,`#3f8fe0`,`#ff8fb3`]),n,6.9,-16.7).add(U.star(.62,.05),`#fffaf0`,n,7.1,-16.6)}let i=new t1;for(let e=0;e<11;e++)i.add(U.ball(.34,10),`#fff6d0`,-20+e*4,11.3,-15.5).add(U.box(1.1,.5,.4),`#8a78a8`,-20+e*4,11.8,-15.9);e.add(i.mesh({basic:!0,fog:!1}));let a=new ba({color:`#ffe9b8`,transparent:!0,opacity:.1,depthWrite:!1,side:2,blending:2,fog:!1}),o=[-9,-3,3,9].map(t=>{let n=new xf;return n.position.set(t,11.5,-14),W(n,U.cone(2.2,15,20),a,0,-7.5,0),e.add(n),n});n.push(e=>o.forEach((t,n)=>{t.rotation.z=ov(e*.8+n*1.4)*.28,t.rotation.x=.55+ov(e*.5+n)*.12,t.rotation.x*=-1}));let s=C_(1024,64,e=>{e.fillStyle=`#2a1147`,e.fillRect(0,0,1024,64),e.fillStyle=`#ffcf4a`,e.font=`900 44px ui-rounded, "Arial Rounded MT Bold", sans-serif`,e.textBaseline=`middle`,e.fillText(`GO CATS GO   *   WHISKER CUP   *   MEOW   *`,10,34)},{repeat:[2,1]});return s.wrapS=on,W(e,new vs(27,.8),new ba({map:s}),0,.42,-7.2),n.push(e=>{s.offset.x=e*.03}),t.add(U.box(27.4,.86,.12),`#ffcf4a`,0,.42,-7.28),{spots:r,floor:{base:fv(`#eab876`,`#dba25b`,30),line:`#ffffff`,home:`#23958d`,away:`#7a2e8e`,arcAlpha:.75,mid:`#7a2e8e`},hoop:{pole:`#ffcf4a`,pad:`#7a2e8e`,trim:`#ffb400`},light:[`#fff1ff`,`#8a5fa8`,1.75,`#fff1d6`,2.6],edge:`#5a2f7a`,fog:[`#3a1c5e`,30,80]}}},Ev=(e,t,n)=>e<t?t:e>n?n:e,ey=e=>Math.atan2(Math.sin(e),Math.cos(e)),ty=(e,t,n)=>new I(e,t,n),ny=class{constructor(e,t,n,r){this.n=n,this.m=new hp(t,r?new ba({color:`#ffffff`,fog:!1}):new _g({color:`#ffffff`,side:2}),n),this.m.frustumCulled=!1,this.p=[...Array(n)].map(()=>({life:0})),this.o=new Ti,this.i=0;let i=new R(`#fff`);for(let e=0;e<n;e++)this.m.setColorAt(e,i);this.c=i,e.add(this.m),this.live=1,this.update(0)}add(e,t,n,r,i,a,o,s,c,l=5){let u=this.i=(this.i+1)%this.n;Object.assign(this.p[u],{x:e,y:t,z:n,vx:r,vy:i,vz:a,size:s,life:c,max:c,grav:l,r:Math.random()*6,w:(Math.random()-.5)*12}),this.m.setColorAt(u,this.c.set(o)),this.m.instanceColor.needsUpdate=!0,this.live=2}update(e){if(this.live<=0)return;let t=!1;for(let n=0;n<this.n;n++){let r=this.p[n],i=this.o;r.life>0?(t=!0,r.life-=e,r.vy-=r.grav*e,r.vx*=.985,r.vz*=.985,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,r.y<.03&&(r.y=.03,r.vy=0,r.vx=r.vz=0),r.r+=r.w*e,i.position.set(r.x,r.y,r.z),i.rotation.set(r.r,r.r*.7,r.r*1.3),i.scale.setScalar(Math.max(0,r.size*Math.min(1,r.life/(r.max*.35))))):i.scale.setScalar(0),i.updateMatrix(),this.m.setMatrixAt(n,i.matrix)}this.m.instanceMatrix.needsUpdate=!0,this.live=t?2:this.live-1}},ry=[`#f2654d`,`#ffc93c`,`#2f9c95`,`#ff8fb3`,`#8c64c4`,`#4fc3f7`,`#7cc04b`];function iy(e){let t=new xf;if(e===`fish`){let e=H(`#ffb52e`,{glow:.25});W(t,U.ball(.2,18),e,.03,0,0,1.35,.85,.5);let n=W(t,U.cone(.16,.22,3),e,-.3,0,0,1,1,.35);n.rotation.z=-Math.PI/2,W(t,U.ball(.032,8),H(`#3b2430`),.17,.05,.09),W(t,U.cone(.08,.13,3),e,0,.19,0,1,1,.4)}if(e===`box`&&t.add(ay(.42)),e===`laser`){let e=W(t,U.cap(.075,.3),H(`#4a4654`),.06,.06,0);e.rotation.z=-.8,W(t,U.ball(.05),H(`#ffc93c`),.1,.13,.06),W(t,U.ball(.085),H(`#ff2f45`,{glow:.9}),-.15,-.14,.05)}if(e===`giant`){let e=H(`#ffffff`);W(t,U.cyl(.15,.15,.32,18),e,0,-.08,0),W(t,U.cone(.15,.14,18),e,0,.14,0),W(t,U.cyl(.075,.075,.12,14),e,0,.2,0),W(t,U.cyl(.09,.09,.05,14),H(`#3f8fe0`),0,.27,0),W(t,U.cyl(.154,.154,.13,18),H(`#7cc6f2`),0,-.08,0)}return t}function ay(e=1){let t=new xf,n=H(`#d3a267`,{rim:.15}),r=H(`#b98650`,{rim:.1});for(let[e,i,a]of[[0,.5,0],[0,-.5,0],[.5,0,1.571],[-.5,0,1.571]]){let o=W(t,U.box(1,.62,.05),n,e,.31,i,1,1,1,!0);o.rotation.y=a;let s=W(t,U.box(.94,.3,.035),r,e*1.22,.66,i*1.22,1,1,1);s.rotation.order=`YXZ`,s.rotation.set(i?Math.sign(i)*1.05:1.05*Math.sign(e||1),e?1.571:0,0)}if(t.scale.setScalar(e),e<1){let e=new xf;return t.position.y=-.14,t.rotation.y=.6,e.add(t),e}return t}var oy=class{constructor(e){this.R=new rp({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.R.shadowMap.enabled=!0,this.R.shadowMap.type=2,this.scene=new ap,this.cam=new is(36,1,.1,160),this.hemi=new a_(`#fff`,`#ccc`,2),this.sun=new d_(`#fff`,2.3),this.sun.position.set(4,13,8),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.02,Object.assign(this.sun.shadow.camera,{left:-14.5,right:14.5,top:11,bottom:-10,near:1,far:34}),this.scene.add(this.hemi,this.sun,this.sun.target),this.conf=new ny(this.scene,new vs(.16,.11),220),this.stars=new ny(this.scene,U.star(.12,.04),160,!0),this.ratio=Math.min(window.devicePixelRatio||1,2),this.slow=0,this.frames=0,this.pos=ty(0,4,12),this.look=ty(0,1.4,0),this.shift=[0,0],this.want=null,this.cats=[],this.shakeT=0,this.resize()}resize(){this.w=innerWidth,this.h=innerHeight,this.R.setPixelRatio(this.ratio),this.R.setSize(this.w,this.h,!1),this.aspect=this.w/this.h,this.cam.aspect=this.aspect,this.cam.updateProjectionMatrix()}court(e){if(this.ct?.id===e)return this.ct;this.ct?.dispose(),this.ct=function(e){cv=e.length*7919+e.charCodeAt(0)*31;let t=new xf,n=new t1,r=[],i=Tv[e](t,n,r),a=W(t,new vs(G.HX*2+2.6,(G.HX*2+2.6)*1108/2048),H(`#ffffff`,{map:function(e){let t=2048,n=t/(G.HX*2+2.6),r=e=>t/2+e*n,i=e=>554+e*n;return C_(t,1108,a=>{e.base(a,t,1108,n);let o=e.line,s=n*.09;a.strokeStyle=o,a.lineWidth=s,a.lineJoin=`round`;for(let t of[-1,1]){let o=t>0?e.home:e.away,s=r(t*G.RIM_X);a.save(),a.beginPath(),a.rect(r(-G.HX),i(-G.HZ),G.HX*2*n,G.HZ*2*n),a.clip(),a.globalAlpha=e.arcAlpha??.5,a.fillStyle=o,a.beginPath(),a.arc(s,i(0),G.THREE*n,0,7),a.fill(),a.globalAlpha=1,a.beginPath(),a.arc(s,i(0),G.THREE*n,0,7),a.stroke(),a.fillStyle=o;let c=r(t*G.HX),l=r(t*(G.HX-4.3));a.fillRect(Math.min(c,l),i(-1.7),Math.abs(l-c),3.4*n),a.strokeRect(Math.min(c,l),i(-1.7),Math.abs(l-c),3.4*n),a.beginPath(),a.arc(l,i(0),1.25*n,0,7),a.stroke(),a.restore()}a.beginPath(),a.moveTo(r(0),i(-G.HZ)),a.lineTo(r(0),i(G.HZ)),a.stroke(),a.fillStyle=e.mid||e.home,a.beginPath(),a.arc(r(0),i(0),1.75*n,0,7),a.fill(),a.stroke(),a.fillStyle=o;let c=n*.62;a.beginPath(),a.moveTo(r(0)-c,i(0)+c*.75),a.bezierCurveTo(r(0)-c*1.25,i(0)+c*1.45,r(0)-c*.3,i(0)+c*1.25,r(0),i(0)+c*1.15),a.bezierCurveTo(r(0)+c*.3,i(0)+c*1.25,r(0)+c*1.25,i(0)+c*1.45,r(0)+c,i(0)+c*.75),a.bezierCurveTo(r(0)+c*.75,i(0)-c*.1,r(0)-c*.75,i(0)-c*.1,r(0)-c,i(0)+c*.75),a.fill();for(let[e,t,n]of[[-1.25,-.25,.36],[-.48,-.95,.42],[.48,-.95,.42],[1.25,-.25,.36]])a.beginPath(),a.ellipse(r(0)+e*c,i(0)+t*c,n*c,n*c*1.25,e*.25,0,7),a.fill();a.lineWidth=s*1.2,a.strokeRect(r(-G.HX),i(-G.HZ),G.HX*2*n,G.HZ*2*n)},{aniso:8})}(i.floor),rim:0}),0,.001,0);a.rotation.x=-av/2,a.receiveShadow=!0,n.add(U.soft(G.HX*2+3,.3,(G.HX*2+2.6)*1108/2048+.4,.06),i.edge,0,-.16,0);let o=n.mesh({receive:!0});t.add(o);let s=new _v(i.spots);t.add(s.m),e===`arena`&&(s.base=.3);let c=[-1,1].map(e=>{let n=hv(e,i.hoop);return t.add(n),n}),l=0;return{id:e,group:t,light:i.light,fog:i.fog,crowd:s,hoops:c,swish(e,t){let n=c[+(e>0)].userData;n.kick=t?1.5:1,t&&(n.shake=1)},rattle(e){c[+(e>0)].userData.shake=.6},update(e){l+=e;for(let t of r)t(l,e);s.update(e);for(let t of c){let n=t.userData;n.kick*=Math.exp(-3.4*e),n.shake*=Math.exp(-5*e),n.net.scale.set(1+ov(l*24)*.16*n.kick,1+ov(l*19)*.4*n.kick,1+ov(l*24)*.16*n.kick),n.net.position.y=G.RIM_Y-.3*n.net.scale.y,n.rim.rotation.x=av/2+ov(l*40)*.09*n.shake}},dispose(){t.traverse(e=>{e.isMesh&&!e.isInstancedMesh&&e.geometry&&e.geometry.attributes.color&&e.geometry.dispose()}),t.removeFromParent()}}}(e),this.scene.add(this.ct.group);let t=this.ct.light;return this.hemi.color.set(t[0]),this.hemi.groundColor.set(t[1]),this.hemi.intensity=t[2],this.sun.color.set(t[3]),this.sun.intensity=t[4],this.scene.fog=this.ct.fog?new ip(...this.ct.fog):null,this.ct}pace(e){this.frames++,this.frames<90||e>.2||(this.slow=this.slow*.97+(e>.0215)*.03,this.slow>.6&&this.ratio>1&&(this.ratio=Math.max(1,this.ratio-.25),this.slow=0,this.frames=0,this.ratio<1.5&&(this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),this.resize()))}clear(){for(let e of this.cats)e.dispose();this.cats=[],this.lob=null,this.ballM?.removeFromParent(),this.ballM=null,this.view?.dispose(),this.view=null}lobby(e,t,n=[0,0],r){this.view?.dispose(),this.view=null;for(let e of this.cats)e.dispose();this.cats=[],this.ballM?.removeFromParent(),this.ballM=null,this.lob=e.map(e=>{let t=new tv(e.def,e.look);return t.root.position.set(e.x,0,e.z),t.root.rotation.y=e.r||0,t.scale=e.s||1,this.scene.add(t.root),this.cats.push(t),{...e,c:t,t:0}}),r&&(this.ballM=u0(r),this.scene.add(this.ballM)),this.aim(t,n);for(let e of this.lob)e.c.update(.3,{act:e.act,t:0,dance:e.dance})}aim(e,t=[0,0],n){this.want={p:ty(e[0],e[1],e[2]),l:ty(e[3],e[4],e[5]),s:t},(n||!this.had)&&(this.had=!0,this.pos.copy(this.want.p),this.look.copy(this.want.l),this.shift=[...t])}lobbyStep(e){for(let t of this.lob)t.t+=e,t.until&&t.t>t.until&&(t.act=t.rest,t.until=0,t.t=0),t.c.update(e,{act:t.act,t:t.t,dance:t.dance,speed:t.speed||0,ball:t.ball,T:.8}),t.spin&&(t.c.root.rotation.y=t.r+Math.sin(t.c.time*.7)*.45),t.ball&&this.ballM&&(t.c.hold({act:t.act,t:t.t,speed:0},this.ballM.position),this.ballM.rotation.y+=e*9);let t=this.want,n=1-Math.exp(-5*e);this.pos.lerp(t.p,n),this.look.lerp(t.l,n),this.shift[0]+=(t.s[0]-this.shift[0])*n,this.shift[1]+=(t.s[1]-this.shift[1])*n}react(e,t,n,r){let i=this.lob?.[e];i&&(i.until||(i.rest=i.act),i.act=t,i.dance=r||i.dance,i.t=0,i.until=n)}party(e,t,n,r=60,i=5){for(let a=0;a<r;a++){let r=Math.random()*6.28,o=Math.random()*i;this.conf.add(e,t,n,Math.cos(r)*o*.6,2+Math.random()*i,Math.sin(r)*o*.6,ry[a%7],.8+Math.random()*.7,1.6+Math.random()*1.4,6)}}rain(e=3){for(let t=0;t<e;t++)this.conf.add(this.look.x+(Math.random()-.5)*13,7.5,this.look.z+(Math.random()-.5)*7,Math.random()-.5,-1,0,ry[Math.floor(Math.random()*7)],1.2,4,1.2)}spark(e,t,n,r,i,a=2.5,o=1,s=3){for(let c=0;c<r;c++){let r=Math.random()*6.28,l=Math.random()*3.14-.6;this.stars.add(e,t,n,Math.cos(r)*Math.cos(l)*a,Math.sin(l)*a,Math.sin(r)*Math.cos(l)*a,i[c%i.length],o*(.6+Math.random()*.8),.45+Math.random()*.5,s)}}render(e){this.ct?.update(e),this.conf.update(e),this.stars.update(e),this.shakeT=Math.max(0,this.shakeT-e);let t=this.shakeT*.22,n=this.cam;n.position.copy(this.pos),t&&(n.position.x+=(Math.random()-.5)*t,n.position.y+=(Math.random()-.5)*t),n.lookAt(this.look),Math.abs(this.shift[0])+Math.abs(this.shift[1])>.001?n.setViewOffset(this.w,this.h,this.shift[0]*this.w,this.shift[1]*this.h,this.w,this.h):n.view&&n.clearViewOffset(),this.R.render(this.scene,n)}screen(e,t,n){let r=ty(e,t,n).project(this.cam);return{x:(r.x+1)/2*this.w,y:(1-r.y)/2*this.h,off:r.z>1}}},sy=class{constructor(e,t,n,r){this.s=e,this.m=t,this.o=r,e.clear(),e.view=this,this.g=new xf,e.scene.add(this.g),this.cats=t.cats.map((e,t)=>{let r=new tv(e.def,n[t]);return this.g.add(r.root),r}),this.ball=u0(r.ball),this.g.add(this.ball),this.bv=ty(0,1,0),this.off=ty(0,0,0),this.was=`held`,this.tmp=ty(0,0,0),this.ring=new xf;let i=new ba({map:C_(256,256,e=>{e.strokeStyle=`#ffffff`,e.lineWidth=20,e.beginPath(),e.arc(128,128,100,0,7),e.stroke(),e.lineWidth=7,e.strokeStyle=`#4a2f27`;for(let t of[114,86])e.beginPath(),e.arc(128,128,t,0,7),e.stroke()}),transparent:!0,depthWrite:!1}),a=W(this.ring,new vs(1.5,1.5),i,0,.02,0);a.rotation.x=-Math.PI/2,this.g.add(this.ring),this.arrow=W(this.g,U.cone(.21,.32,4),H(`#ffd23f`,{glow:.6}),0,2.5,0,1,1,.6),this.arrow.rotation.x=Math.PI,this.dot=W(this.g,new Sm(.2,20),new ba({color:`#ff1f3d`,transparent:!0,opacity:.95}),0,.03,0),this.dot.rotation.x=-Math.PI/2,this.halo=W(this.g,new Sm(.45,20),new ba({color:`#ff5f75`,transparent:!0,opacity:.35,depthWrite:!1}),0,.025,0),this.halo.rotation.x=-Math.PI/2,this.bub=new xf,W(this.bub,U.ball(.55,24),H(`#d9f6ff`,{alpha:.38,rim:1.4})),this.bubIcon=new xf,this.bub.add(this.bubIcon),this.g.add(this.bub),this.boxes=t.cats.map(()=>{let e=ay(1.12);return e.visible=!1,this.g.add(e),e}),this.fish=[],this.x=null,this.t=0,this.zoomIn=0,this.camSet=!1}cat(e){return this.cats[e]}marker(e,t){let n=iy(`fish`);return n.scale.setScalar(1.7),n.position.set(e,.8,t),this.g.add(n),this.fish.push(n),n}unmark(e){e.removeFromParent(),this.fish=this.fish.filter(t=>t!==e)}update(e){let t=this.m,n=this.s,r=t.holder;this.t+=e,t.cats.forEach((i,a)=>{let o=this.cats[a];if(o.root.visible=!i.off,i.off)return;let s=i.giant>0?1.62:1;o.scale+=(s-o.scale)*(1-Math.exp(-7*e)),o.root.position.set(i.x,i.y*(i.act===`dunk`||i.act,1),i.z);let c=o.root.rotation.y,l=i.act===`dance`||i.act===`cheer`||i.act===`sad`?0:i.yaw;o.root.rotation.y=c+ey(l-c)*(1-Math.exp(-14*e));let u=ey(Math.atan2(n.pos.x-i.x,n.pos.z-i.z)-o.root.rotation.y),d=this.st={speed:i.speed,act:i.act,t:i.t,y:i.y,ball:r===i,dance:a<2?this.o.dance:`bounce`,T:i.d.T,style:i.d.style,flip:i.act===`dunk`&&a<2&&t.zoomT>0,guard:r?r.team!==i.team&&!i.act&&t.dist(i,r)<3:!1,look:Ev(u,-.75,.75)*.62};if(i.act===`dunk`&&t.zoomT>0&&(d.style=2),o.update(e,d),r===i&&o.hold(d,this.tmp),this.boxes[a].visible=i.act===`box`,i.act===`box`&&(this.boxes[a].position.set(i.x,0,i.z),this.boxes[a].rotation.y=.25+Math.sin(this.t*14)*(i.t<.4?.12:0)),i.team===0&&t.zoomT>0&&i.speed>2&&t.phase===`live`)for(let e=0;e<2;e++)n.stars.add(i.x-i.vx*.05,.25+Math.random()*1.1,i.z-i.vz*.05,-i.vx*.12,.3,-i.vz*.12,ry[Math.floor(this.t*20+e*3)%7],1.15,.55,0)});let i=t.ball,a=this.ball.position;i.mode===`held`?(this.was!==`held`&&this.off.copy(a).sub(this.tmp),this.off.multiplyScalar(Math.exp(-16*e)),a.copy(this.tmp).add(this.off),this.ball.rotation.z-=e*5):(this.was===`held`&&this.off.copy(a).sub(this.bv.set(i.x,i.y,i.z)),this.off.multiplyScalar(Math.exp(-13*e)),a.set(i.x,i.y,i.z).add(this.off),this.ball.rotation.z+=e*7,this.ball.rotation.x+=e*3),this.was=i.mode,i.mode===`shot`&&i.s&&!i.s.done&&i.s.grade===`green`&&n.stars.add(a.x,a.y,a.z,0,.2,0,t.zoomT>0?ry[Math.floor(this.t*24)%7]:`#ffe27a`,1.1,.5,.5);let o=t.me;if(this.ring.visible=t.phase!==`over`,this.ring.position.set(o.x,0,o.z),this.ring.scale.setScalar((o.giant>0?1.7:1)*(1+Math.sin(this.t*5)*.04)),this.arrow.visible=t.phase===`live`||t.phase===`ready`||t.phase===`reset`,this.arrow.position.set(o.x,(this.cats[t.ctrl].B.leg+1.62)*(o.giant>0?1.55:1)+o.y+Math.sin(this.t*5)*.07+(this.cats[t.ctrl].look.head?.22:0),o.z),this.arrow.rotation.y+=e*3,this.dot.visible=this.halo.visible=!!t.laser,t.laser&&(this.dot.position.set(t.laser.x,.03,t.laser.z),this.halo.position.set(t.laser.x,.025,t.laser.z),this.halo.scale.setScalar(1+Math.sin(this.t*20)*.2)),this.bub.visible=!!t.item,t.item){let e=t.item;this.bk!==e&&(this.bk=e,this.bubIcon.clear(),this.bubIcon.add(iy(e.kind))),this.bub.position.set(e.x,.85+Math.sin(this.t*2.4)*.14,e.z),this.bub.scale.setScalar(Math.min(1,e.t*3)*(e.t>10.5?.9+Math.sin(this.t*16)*.12:1)),this.bubIcon.rotation.y=Math.sin(this.t*1.5)*.7}for(let t of this.fish)t.rotation.y+=e*2,t.position.y=.85+Math.sin(this.t*3+t.position.x)*.12;this.camera(e)}camera(e){let t=this.m,n=this.s,r=t.me,i=t.ball,a=t.phase===`score`&&t.scored===0||t.phase===`over`&&this.hero!==void 0,o,s=1.55,c=-.7,l,u=n.aspect<1;if(a&&!t.lesson){let e=t.cats[this.hero??t.ball.s?.by??0];o=e.x*.93,s=1.35+e.y*.5,c=e.z,l=u?3:4.3}else{let e=this.focus||{x:i.x*.62+r.x*.38,z:0},n=t.mate(r),a=Math.abs(n.off?0:n.x-r.x);o=Ev(e.x+(t.offense?.8:-.4),-7.4,7.4);let s=Math.abs(i.x-r.x);l=(u?5:6.7)+Math.max(Ev(a-6,0,5)*.2,Ev(s-7,0,7)*.3);let c=l-(u?1.1:1.7);o=Ev(o,r.x-c,r.x+c)}let d=Math.max(a?6.5:11.5,l/(Math.tan(18*Math.PI/180)*n.aspect)),f=1-Math.exp(-(a?3.4:4.2)*e),p=ty(o,a?s+d*.2:.9+d*.335,c+d*.96),m=ty(o,s+(u?-.5:a?0:.25),c);this.camSet||(this.camSet=!0,n.pos.copy(p),n.look.copy(m)),n.pos.lerp(p,f),n.look.lerp(m,f),n.shift[0]*=.9,n.shift[1]*=.9,n.cam.position.copy(n.pos),n.cam.lookAt(n.look),n.cam.updateMatrixWorld()}dispose(){for(let e of this.cats)e.dispose();this.g.removeFromParent()}},cy=null,ly=new Map;function uy(e,t){cy||((cy=new rp({canvas:document.createElement(`canvas`),alpha:!0,antialias:!0,preserveDrawingBuffer:!0})).setSize(224,224,!1),cy.setClearColor(0,0));let n=new ap;n.add(new a_(`#fff8ec`,`#dcb9c4`,2.3));let r=new d_(`#fff3dc`,2.2);return r.position.set(2,4,5),n.add(r,e),cy.render(n,t),cy.domElement.toDataURL(`image/png`)}function dy(e,t={}){let n=JSON.stringify([e.id,e.coat,e.mark,e.belly,e.eyes,e.pattern,e.fluff,e.body,t]);if(ly.has(n))return ly.get(n);let r=new tv(e,t);r.update(.4,{}),r.root.rotation.y=.14;let i=r.B.leg+r.B.h+.34,a=new is(20,1,.1,20);a.position.set(0,i+.1,4),a.lookAt(0,i+(t.head?.08:0),0);let o=uy(r.root,a);return r.dispose(),ly.size>90&&ly.clear(),ly.set(n,o),o}function fy(e,t,n){let r=e+t+n;if(ly.has(r))return ly.get(r);let i=new xf,a;if(e===`head`)a=i0[t]({team:n});else if(e===`face`)a=o0[t]({team:n});else if(e===`body`)a=s0[t]({team:n});else if(e===`ball`)(a=u0(t,.4)).rotation.set(.3,.6,0);else if(e===`shoes`){let e=new tv({id:`x`,coat:`#fff1d8`,mark:`#fff`,belly:`#fff`,eyes:`#000000`,pattern:`solid`,body:`normal`},{shoes:t});a=new xf,e.legs.forEach((e,t)=>{let n=e.userData.shoe;n.position.set(t?.17:-.17,0,t?.08:-.05),n.rotation.y=.55,a.add(n)})}else a=iy(t);i.add(a),i.rotation.y=e===`body`?.25:.3,(t===`wings`||t===`cape`)&&(i.rotation.y=2.7),t===`unicorn`&&(i.rotation.y=1.25);let o=new En().setFromObject(i,!0),s=o.getCenter(ty()),c=o.getSize(ty()),l=Math.max(c.x,c.y,.16)*.6,u=new is(20,1,.1,30),d=l/Math.tan(10*Math.PI/180);u.position.set(s.x,s.y+d*.22,s.z+d),u.lookAt(s);let f=uy(i,u);return ly.set(r,f),f}var py=-4.4,my=[0,1.15,4.6],hy=13,gy=class{constructor(e,t){this.s=e,this.o=t,e.clear(),e.view=this,this.g=new xf,e.scene.add(this.g),this.score=0,this.streak=0,this.made=0,this.shots=0,this.clock=t.secs||60,this.run=!1,this.t=0,this.balls=[],this.x=0,this.over=!1;for(let t of e.ct.hoops)t.visible=!1;this.pivot=new xf,this.pivot.position.set(0,0,py),this.hoop=hv(1,{pole:`#fffaf0`,pad:`#ffc93c`,trim:`#f2654d`}),this.hoop.position.set(0,0,0),this.pivot.rotation.y=Math.PI/2,this.pivot.add(this.hoop),this.g.add(this.pivot),this.cat=new tv(t.def,t.look),this.cat.root.position.set(-1.75,0,4),this.cat.root.rotation.y=.75,this.g.add(this.cat.root),this.act=null,this.actT=0,this.next()}next(){let e=(this.shots+1)%5==0,t=u0(e?`moon`:this.o.ball,.24);t.position.set(...my),this.g.add(t),this.cur={m:t,gold:e,x:my[0],y:my[1],z:my[2],vx:0,vy:0,vz:0,live:!1,t:0,pop:0},this.balls.push(this.cur)}flick(e,t,n){let r=this.cur;if(!r||r.live||this.over||!this.run)return!1;let i=t.x-e.x,a=e.y-t.y,o=this.s.h;if(a<o*.035)return!1;let s=this.at(this.t+.95),c=this.s.screen(this.x,G.RIM_Y,py),l=this.s.screen(...my),u=this.s.screen(this.x+1,G.RIM_Y,py).x-c.x,d=(l.x+i/a*(l.y-c.y)-c.x)/u,f=a/o/Math.max(.03,n),p=Math.abs(d)<.5?d*.16:d*.62,m=0;return f<.55?m=(.55-f)*2.6:f>6.5&&(m=-Math.min(1.1,(f-6.5)*.18)),Math.abs(d)>=.5&&Math.abs(d)<.85&&(p=Math.sign(d)*.3),r.vx=(s+p-r.x)/.95,r.vz=(py+m-r.z)/.95,r.vy=(G.RIM_Y+.05-r.y+.5*hy*.95*.95)/.95,r.live=!0,r.t=0,r.hit=0,this.shots++,this.cur=null,this.wait=.42,this.act=`follow`,this.actT=0,this.o.on(`throw`),!0}at(e){let t=this.made;if(t<5)return 0;let n=Math.min(2.6,.9+(t-5)*.14),r=Math.min(1.5,.75+(t-5)*.035);return Math.sin((e-(this.t0??=e))*r)*n}update(e){let t=this.s;if(this.t+=e,this.actT+=e,this.run&&!this.over){let t=this.clock;this.clock=Math.max(0,this.clock-e),Math.ceil(t)!==Math.ceil(this.clock)&&this.clock<5&&this.clock>0&&this.o.on(`tick`),this.clock<=0&&!this.balls.some(e=>e.live&&e.y>1)&&(this.over=!0,this.act=`dance`,this.actT=0,this.o.on(`over`))}this.x=this.at(this.t),this.pivot.position.x=this.x;let n=this.hoop.userData;n.kick*=Math.exp(-3.4*e),n.shake*=Math.exp(-5*e),n.net.scale.set(1+Math.sin(this.t*24)*.16*n.kick,1+Math.sin(this.t*19)*.4*n.kick,1),n.net.position.y=G.RIM_Y-.3*n.net.scale.y,n.rim.rotation.x=Math.PI/2+Math.sin(this.t*40)*.09*n.shake,!this.cur&&!this.over&&this.clock>0&&(this.wait-=e,this.wait<=0&&this.next());for(let n of this.balls)if(n.t+=e,!n.live)n.pop=Math.min(1,n.pop+e*6),n.m.scale.setScalar(n.pop),n.m.position.y=my[1]+Math.sin(this.t*4)*.05,n.m.rotation.y+=e;else{for(let t=0;t<3;t++)this.fly(n,e/3);n.m.position.set(n.x,n.y,n.z),n.m.rotation.x-=e*9,n.t<1.1&&(n.gold||this.streak>=3)&&t.stars.add(n.x,n.y,n.z,0,0,0,n.gold?`#ffe27a`:ry[Math.floor(this.t*24)%7],1.2,.45,0)}this.balls=this.balls.filter(e=>e.live&&e.t>3.2?(e.m.removeFromParent(),!1):!0),this.act===`follow`&&this.actT>.5&&(this.act=null),this.act===`cheer`&&this.actT>1&&(this.act=null),this.act===`sad`&&this.actT>.7&&(this.act=null),this.cat.update(e,{act:this.act,t:this.actT,dance:this.o.dance,speed:0}),this.cat.root.rotation.y+=((this.act===`follow`?2.7:.75)-this.cat.root.rotation.y)*(1-Math.exp(-9*e));let r=t.aspect<1,i=r?14.5:11.6,a=1-Math.exp(-4*e);t.pos.lerp(new I(this.x*.12,r?4:3.5,i),this.set?a:1),t.look.lerp(new I(this.x*.12,r?1.9:1.75,-1),this.set?a:1),this.set=!0,t.shift[0]*=.9,t.shift[1]*=.9}fly(e,t){e.vy-=hy*t;let n=e.y;e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.z-.22<-4.95&&e.z>-5.45&&Math.abs(e.x-this.x)<.98&&e.y>2.63&&e.y<3.95&&e.vz<0&&(e.z=-4.73,e.vz*=-.5,this.o.on(`rim`));let r=e.x-this.x,i=e.z-py,a=Math.hypot(r,i)||.001,o=r/a*G.RIM_R,s=i/a*G.RIM_R,c=r-o,l=e.y-G.RIM_Y,u=i-s,d=Math.hypot(c,l,u);if(!e.in&&d<.18839999999999998&&d>0){let t=c/d,n=l/d,r=u/d,i=e.vx*t+e.vy*n+e.vz*r;i<0&&(e.vx-=1.55*i*t,e.vy-=1.55*i*n,e.vz-=1.55*i*r,this.hoop.userData.shake=.6,e.hit||this.o.on(`rim`),e.hit=1)}if(!e.in&&n>=G.RIM_Y&&e.y<G.RIM_Y&&a<G.RIM_R*.86&&e.vy<0){e.in=!0,e.vx*=.15,e.vz*=.15,e.vy*=.6,this.made++,this.streak++;let t=this.streak>=3,n=(e.gold?2:1)*(t?2:1);this.score+=n,this.hoop.userData.kick=1.2,this.act=`cheer`,this.actT=0,this.cat.feel(`happy`,1.2),this.s.spark(this.x,G.RIM_Y-.4,-4.1000000000000005,t?22:12,t?ry:[`#ffe27a`,`#ffffff`],3,1.2),this.o.on(`make`,{pts:n,hot:t,gold:e.gold,clean:!e.hit})}!e.in&&!e.lost&&e.y<2&&e.t>.7&&(e.lost=!0,this.streak=0,this.o.on(`miss`)),e.y<.22&&(e.y=.22,e.vy=Math.abs(e.vy)*.6,e.vx*=.8,e.vz*=.8,e.vy>1&&this.o.on(`bounce`,{v:e.vy/8}))}dispose(){this.cat.dispose(),this.g.removeFromParent();for(let e of this.s.ct?.hoops||[])e.visible=!0}},_y=`muffin-hoops-v1`,vy=()=>({rev:0,seen:!1,fish:0,mode:`kitten`,length:`regular`,music:!0,sound:!0,bubbles:!0,team:[`muffin`,`pickles`],name:[`Mighty`,`Muffins`],colour:`#f2654d`,print:`plain`,ball:`classic`,dance:`wave`,cats:{muffin:{},pickles:{},domino:{}},own:null,items:[`headband`,`white`,`classic`,`wave`,`plain`],cup:{},cups:0,badges:[],life:{games:0,wins:0,points:0,dunks:0,threes:0,passes:0,steals:0,blocks:0,zooms:0,items:0,greens:0,cups:0},best:0,adapt:{kitten:0,cat:0,lion:0}}),yy=e=>{let t=vy(),n={...t,...e};return n.life={...t.life,...e.life||{}},n.adapt={...t.adapt,...e.adapt||{}},n.cats={...t.cats,...e.cats||{}},(!Array.isArray(n.team)||n.team.some(e=>!n.cats[e]))&&(n.team=[`muffin`,`pickles`]),n},q=vy();try{let e=localStorage.getItem(_y);e&&(q=yy(JSON.parse(e)))}catch{}function by(){q.rev++;try{localStorage.setItem(_y,JSON.stringify(q))}catch{}}function xy(e){let t=e===`own`?{...a1,...q.own||{}}:i1.find(t=>t.id===e),n=q.cats[e]?.up||{};return{...t,id:e,skills:Object.fromEntries(Object.entries(t.skills).map(([e,t])=>[e,Math.min(5,t+(n[e]||0))]))}}var Sy=e=>q.cats[e]?.wear||i1.find(t=>t.id===e)?.wear||{},Cy={muffin:1,pickles:12,domino:8,waffles:24,coco:5,shadow:13,snowball:32,sprinkles:22,cleo:9,own:7},wy=e=>({team:q.colour,trim:q.colour===`#ffc93c`?`#7a2e2a`:`#fffaf0`,print:q.print,num:q.cats[e]?.num??Cy[e]??7,...Sy(e)}),Ty=()=>q.name.join(` `),Ey=null,e2,t2,n2,r2,i2={music:!0,sound:!0},a2=()=>Ey.currentTime;function o2(){try{if(!Ey){Ey=new(window.AudioContext||window.webkitAudioContext),e2=Ey.createDynamicsCompressor(),e2.threshold.value=-16,e2.connect(Ey.destination),t2=Ey.createGain(),t2.gain.value=i2.music?.34:0,t2.connect(e2),n2=Ey.createGain(),n2.gain.value=i2.sound?.9:0,n2.connect(e2),r2=Ey.createBuffer(1,Ey.sampleRate,Ey.sampleRate);let e=r2.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}Ey.state!==`running`&&Ey.resume()}catch{Ey=null}}function s2(){Ey&&Ey.suspend()}function c2(e,t){i2[e]=t,Ey&&(e===`music`?t2.gain.setTargetAtTime(t?.34:0,a2(),.05):n2.gain.setTargetAtTime(t?.9:0,a2(),.02))}function J(e,t={}){if(!Ey)return;let n=t.at??a2()+(t.wait||0),r=t.d||.2,i=Ey.createOscillator(),a=Ey.createGain();i.type=t.w||`sine`,i.frequency.setValueAtTime(e,n),t.to&&i.frequency.exponentialRampToValueAtTime(t.to,n+(t.glide||r)),a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(t.v||.2,n+(t.a||.006)),a.gain.exponentialRampToValueAtTime(8e-4,n+r);let o=i;if(t.lp){let e=Ey.createBiquadFilter();e.type=`lowpass`,e.frequency.value=t.lp,i.connect(e),o=e}o.connect(a),a.connect(t.bus||n2),i.start(n),i.stop(n+r+.03)}function l2(e={}){if(!Ey)return;let t=e.at??a2()+(e.wait||0),n=e.d||.2,r=Ey.createBufferSource(),i=Ey.createBiquadFilter(),a=Ey.createGain();r.buffer=r2,r.loop=!0,i.type=e.type||`bandpass`,i.frequency.setValueAtTime(e.f||2e3,t),e.to&&i.frequency.exponentialRampToValueAtTime(e.to,t+n),i.Q.value=e.q||.8,a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(e.v||.2,t+(e.a||.01)),a.gain.exponentialRampToValueAtTime(8e-4,t+n),r.connect(i),i.connect(a),a.connect(e.bus||n2),r.start(t,Math.random()*.5),r.stop(t+n+.03)}function u2(e=1,t=`meow`){if(!Ey)return;let n=a2(),r={meow:[430,700,470,.5],yay:[520,960,880,.55],sad:[480,420,270,.7],mrr:[330,520,610,.26],wow:[420,1050,620,.6]}[t]||[430,700,470,.5],i=r[3],a=Ey.createOscillator(),o=Ey.createGain();a.type=`sawtooth`,a.frequency.setValueAtTime(r[0]*e,n),a.frequency.linearRampToValueAtTime(r[1]*e,n+i*.35),a.frequency.linearRampToValueAtTime(r[2]*e,n+i);let s=Ey.createOscillator(),c=Ey.createGain();s.frequency.value=t===`mrr`?26:7,c.gain.value=(t===`mrr`?40:12)*e,s.connect(c),c.connect(a.frequency),s.start(n),s.stop(n+i),o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(.3,n+.05),o.gain.setValueAtTime(.3,n+i*.6),o.gain.exponentialRampToValueAtTime(.001,n+i);for(let[e,t,r,s]of[[480,1150,650,1],[2200,1750,1e3,.5]]){let c=Ey.createBiquadFilter(),l=Ey.createGain();c.type=`bandpass`,c.Q.value=4.5,c.frequency.setValueAtTime(e,n),c.frequency.linearRampToValueAtTime(t,n+i*.4),c.frequency.linearRampToValueAtTime(r,n+i),l.gain.value=s,a.connect(c),c.connect(l),l.connect(o)}o.connect(n2),a.start(n),a.stop(n+i+.02)}var Y={tap(){J(520,{d:.09,v:.14,w:`triangle`,to:700})},back(){J(480,{d:.1,v:.12,w:`triangle`,to:340})},no(){J(210,{d:.18,v:.16,w:`triangle`,to:160})},bounce(e=.6){J(150,{d:.12,v:.42*e,to:62}),l2({f:420,d:.045,v:.12*e})},squeak(){J(1700+Math.random()*500,{d:.07,v:.035,to:2500,w:`triangle`})},swish(){l2({f:2600,to:900,d:.34,v:.36,q:.7}),l2({f:5200,d:.12,v:.12})},rim(){J(620,{d:.35,v:.13,w:`triangle`}),J(934,{d:.25,v:.08}),J(1480,{d:.16,v:.05})},slam(){J(110,{d:.35,v:.6,to:42}),l2({f:900,d:.16,v:.34}),Y.rim()},pass(){l2({f:900,to:1900,d:.13,v:.16})},grab(){J(240,{d:.07,v:.22,to:180}),l2({f:1200,d:.04,v:.1})},jump(){J(300,{d:.15,v:.09,w:`triangle`,to:620})},pounce(){l2({f:600,to:2400,d:.18,v:.18}),J(420,{d:.13,v:.08,w:`triangle`,to:760})},steal(){[660,880,1175].forEach((e,t)=>J(e,{wait:t*.055,d:.14,v:.16,w:`triangle`}))},block(){J(170,{d:.2,v:.5,to:70}),l2({f:1500,d:.1,v:.3})},good(){[523,659,784,1047].forEach((e,t)=>J(e,{wait:t*.07,d:.24,v:.15,w:`triangle`}))},green(){J(1318,{d:.18,v:.13}),J(1976,{wait:.06,d:.26,v:.11})},fish(){J(988,{d:.09,v:.13,w:`triangle`}),J(1318,{wait:.075,d:.24,v:.13,w:`triangle`})},buy(){[784,988,1318,1568].forEach((e,t)=>J(e,{wait:t*.06,d:.2,v:.13,w:`triangle`}))},star(e=0){let t=[784,988,1175][e]||1175;J(t,{d:.4,v:.2,w:`triangle`}),J(t*1.5,{wait:.05,d:.5,v:.12}),J(t*2,{wait:.1,d:.5,v:.07})},pop(){J(420,{d:.09,v:.3,to:1300}),l2({f:3e3,d:.07,v:.16})},zoom(){[440,554,659,880,1109,1318].forEach((e,t)=>J(e,{wait:t*.045,d:.3,v:.13,w:`sawtooth`,lp:2600})),l2({f:500,to:5e3,d:.7,v:.2})},ready(){J(880,{d:.14,v:.13,w:`triangle`}),J(1175,{wait:.1,d:.25,v:.13,w:`triangle`})},whistle(){for(let e of[0,.17])J(2350,{wait:e,d:.13,v:.1,w:`square`,lp:4200}),J(2420,{wait:e,d:.13,v:.08})},buzzer(){for(let e of[196,247,294])J(e,{d:.85,v:.13,w:`sawtooth`,lp:1500,a:.02})},tick(){J(1100,{d:.05,v:.12,w:`square`,lp:3e3})},crowd(e=1){l2({f:900,to:1500,d:1.5*e,v:.24*e,a:.18,q:.5}),l2({f:2400,d:1.1*e,v:.09*e,a:.12});for(let t=0;t<4*e;t++)J(500+Math.random()*500,{wait:.05+Math.random()*.5,d:.35,v:.022,w:`sawtooth`,to:800+Math.random()*500,lp:1900})},aww(){l2({f:700,to:380,d:.8,v:.13,a:.12,q:.8})},win(){[523,523,523,659,784,659,784,1047].forEach((e,t)=>{let n=[0,.13,.26,.39,.6,.79,.92,1.05][t],r=t===7?1:.2;J(e,{wait:n,d:r,v:.17,w:`square`,lp:2600}),J(e/2,{wait:n,d:r,v:.13,w:`triangle`})})},lose(){[392,370,349,330].forEach((e,t)=>J(e,{wait:t*.2,d:t===3?.7:.22,v:.14,w:`triangle`}))}},d2=e=>440*2**((e-69)/12),X=null,f2={lobby:{bpm:104,key:60,ch:[[0,4,7,11],[9,12,16,19],[5,9,12,16],[7,11,14,17]],lead:[[7,X,X,9,X,X,7,X,4,X,X,2,4,X,X,X],[4,X,X,7,X,X,9,X,12,X,X,9,7,X,X,X],[9,X,X,12,X,X,9,X,5,X,X,4,5,X,9,X],[7,X,5,X,4,X,2,X,7,X,X,X,X,X,X,X]],w:`triangle`,swing:.16},day:{bpm:122,key:60,ch:[[0,4,7],[5,9,12],[0,4,7],[7,11,14]],lead:[[4,X,7,X,12,X,7,X,9,X,7,X,4,X,X,X],[5,X,9,X,12,X,9,X,14,X,12,X,9,X,X,X],[16,X,14,X,12,X,7,X,9,X,12,X,7,X,X,X],[11,X,7,X,11,X,14,X,12,X,11,X,7,X,X,X]],w:`square`,swing:0},night:{bpm:108,key:57,ch:[[0,3,7,10],[0,3,7,10],[5,8,12,15],[7,10,14,17]],lead:[[12,X,X,10,X,X,7,X,X,5,7,X,X,X,X,X],[3,X,5,X,7,X,X,10,X,X,7,X,X,X,X,X],[12,X,X,15,X,X,12,X,X,10,8,X,X,X,X,X],[7,X,10,X,14,X,12,X,10,X,7,X,X,X,X,X]],w:`square`,swing:.22},snow:{bpm:112,key:65,ch:[[0,4,7],[9,12,16],[2,5,9],[7,11,14]],lead:[[12,X,11,12,7,X,X,X,4,X,7,X,12,X,X,X],[16,X,14,16,12,X,X,X,9,X,12,X,16,X,X,X],[14,X,12,14,9,X,X,X,5,X,9,X,14,X,X,X],[11,X,14,X,11,X,7,X,12,X,X,X,X,X,X,X]],w:`sine`,bell:1,swing:0}},p2={lobby:[`lobby`,0,1],yard:[`day`,0,1],beach:[`day`,5,.94],roof:[`night`,0,1],snow:[`snow`,0,1],bakery:[`lobby`,5,1.17],arena:[`night`,3,1.14],shoot:[`day`,2,1.1]},m2=null,h2=0,g2=0;function _2(e){m2!==e&&(m2=e,g2=h2=0)}setInterval(()=>{if(!Ey||Ey.state!==`running`||!m2)return;let[e,t,n]=p2[m2],r=f2[e],i=60/(r.bpm*n)/4;for(g2<a2()&&(g2=a2()+.06);g2<a2()+.2;){let n=h2%16,a=Math.floor(h2/16),o=r.ch[a%4],s=g2+(n%2?i*r.swing:0),c=r.key+t,l={at:s,bus:t2},u=Math.floor(a/4)%4;[0,6,8,14].includes(n)&&J(d2(c-24+o[n===6?2:+(n===14)]),{...l,d:i*3,v:.5,w:`triangle`}),(n%4==2||e===`night`&&n===7)&&o.forEach(e=>J(d2(c+e),{...l,d:.16,v:.07,w:`square`,lp:1500}));let d=r.lead[a%4][n];d!==X&&u!==3&&(r.bell?(J(d2(c+12+d),{...l,d:.7,v:.15}),J(d2(c+24+d),{...l,d:.35,v:.05})):J(d2(c+(u===2?12:0)+d),{...l,d:i*2.6,v:r.w===`square`?.095:.22,w:r.w,lp:2300})),n%8==0&&J(130,{...l,d:.16,v:.6,to:45}),n%8==4&&l2({...l,f:1800,d:.12,v:.2}),n%2==0&&l2({...l,f:8e3,type:`highpass`,d:.035,v:n%4==2?.13:.06}),g2+=i,h2++}},60);var Z=e=>document.getElementById(e),v2=Z(`ui`),y2=e=>e[Math.floor(Math.random()*e.length)],b2=e=>String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),Q=new oy(Z(`view`));window.HOOPS={stage:Q,S:()=>q};var x2=(e,t=``)=>`<svg viewBox="0 0 24 24" class="${e?`y`:``} ${t}" aria-hidden="true"><path d="M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.3 7.1L12 17.7l-6.3 3.5L7 14.100 1.800 9.200l7.100-.9z"/></svg>`,S2={back:`<svg viewBox="0 0 24 24"><path d="M14.500 5.500L8 12l6.500 6.500"/></svg>`,gear:`<svg viewBox="0 0 24 24"><path d="M4 7h9M18 7h2M4 17h3M12 17h8"/><circle cx="15.500" cy="7" r="2.400"/><circle cx="9.500" cy="17" r="2.400"/></svg>`,lock:`<svg class="key" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2.500"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`,no:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M6.500 17.500l11-11"/></svg>`},C2=``,w2=e=>`<span class="fish"><img src="${C2}" alt="fish">${e}</span>`,T2=e=>e===`own`?q.own?.name||`My cat`:i1.find(t=>t.id===e).name,E2=e=>i1.find(t=>t.id===e)||p1[e],e4=()=>Q.aspect>1,t4=(e,t=``)=>`<div class="top">${e?`<button class="round" data-do="${e}" aria-label="Back">${S2.back}</button>`:``}${t}<span class="sp"></span><span class="pill">${w2(q.fish)}</span></div>`,n4=``,$=null,r4=null,i4=!1,a4=0;function o4(e){v2.innerHTML=e}function s4(e,t=3){e&&(Z(`tip`).textContent=e),Z(`tip`).classList.toggle(`on`,!!e),a4=e?t:0}function c4(e,t){let n=Z(`cheer`);n.textContent=e,n.className=``,n.offsetWidth,n.className=`on`+(t?` gold`:``)}function l4(e){Z(`wipe`).classList.add(`on`),setTimeout(()=>{e(),requestAnimationFrame(()=>requestAnimationFrame(()=>Z(`wipe`).classList.remove(`on`)))},330)}function u4(e){q.fish+=e}var d4=(e=0,t=1,n=6.2)=>[[e,t+.55,n+.6,e,t,0],e4()?[.27,0]:[0,.24]];function f4(e=`home`){Q.court(`yard`);let[t,n]=q.team,r=[{def:xy(t),look:wy(t),x:-.62,z:.2,r:.16,act:`twirl`,ball:!0},{def:xy(n),look:wy(n),x:.72,z:-.1,r:-.2,act:`show`}];e===`title`?Q.lobby(r,e4()?[0,1.75,7.2,0,1.5,0]:[0,1.7,9.5,0,1.4,0],[0,0],q.ball):Q.lobby(r,...d4(0,1.05,e4()?7.6:11),q.ball)}function p4(e,t,n={}){Q.lobby([{def:e,look:t,x:0,z:0,r:.1,act:n.act||`show`,dance:n.dance,spin:!0,ball:!!n.ball}],...d4(0,1,e4()?5.6:8.6),n.ball||null)}var m4={title(){f4(`title`),_2(`lobby`),o4(`<div class="title"><h1>Muffin<br>Hoops</h1><button class="btn go" data-do="start">Play</button></div>`)},home(){E4(),f4(),_2(`lobby`);let e=f1.find((e,t)=>!q.cup[e.id]?.won),t=Object.keys(q.cats).reduce((e,t)=>e+(q.cats[t].pts||0),0);o4(`${t4(``,`<button class="round" data-do="settings" aria-label="Settings">${S2.gear}</button><button class="btn soft" data-do="games">All games</button>`)}
    <div class="team"><h2>${b2(Ty())}</h2><p>${b2(T2(q.team[0]))} and ${b2(T2(q.team[1]))}</p></div>
    <div class="home"><button class="card" style="--c:#f2654d;--d:#b63d2b" data-do="cup"><img src="${dy(E2((e||f1[5]).cats[0]),{...m1[(e||f1[5]).cats[0]],bare:1})}" alt=""><b>Whisker<br>Cup</b><span>${e?`Next: `+e.place:`You are the champion!`}</span></button>
    <button class="card" style="--c:#27918a;--d:#1a6661" data-do="shootout"><img src="${fy(`ball`,q.ball)}" alt=""><b>Shootout</b><span>${q.best?`Best score `+q.best:`Flick and shoot`}</span></button>
    <div class="row"><button class="card ink" style="--c:#ffc93c;--d:#cf9212" data-do="closet"><img src="${fy(`head`,`bow`)}" alt=""><b>Closet</b></button><button class="card" style="--c:#7d57b8;--d:#573a87" data-do="cats"><img src="${dy(xy(q.team[0]),{...Sy(q.team[0]),bare:1})}" alt=""><b>My cats</b>${t?`<i class="dot" style="font-style:normal">+${t}</i>`:``}</button><button class="card ink" style="--c:#ffb3c7;--d:#d97f99" data-do="badges"><img src="${fy(`head`,`crown`)}" alt=""><b>Badges</b></button></div></div>`),!e4()&&!g4&&(g4=!0,s4(`Turn your iPad sideways for a bigger court`,4))},cup(e){E4();let t=e=>e===0||q.cup[f1[e-1].id]?.won,n=f1.findIndex(t=>t.id===e);n<0&&(n=f1.findIndex(e=>!q.cup[e.id]?.won))<0&&(n=5);let r=f1[n],i=(q.cup[r.id]||{}).stars||[0,0,0];_4=r.id,Q.court(r.court),_2(r.tune),Q.lobby(r.cats.map((e,t)=>({def:E2(e),look:{team:r.colour,trim:r.trim,num:t?4:10,...m1[e]},x:t?.8:-.7,z:t?-.2:.15,r:t?-.15:.2,act:t?null:`show`})),...e4()?[[0,1.75,8.8,0,1,0],[.2,.05]]:[[0,1.8,12,0,1,0],[0,.26]]),o4(`${t4(`home`)}<div class="vs"><h2>${r.team}</h2><p>${r.hello}</p><ul>${[`Win the game`,...r.goals.map(e=>h1[e].text)].map((e,t)=>`<li class="${i[t]?`y`:``}">${x2(i[t])}${e}</li>`).join(``)}</ul>
    <div class="modes">${Object.entries(r1.modes).map(([e,t])=>`<button class="${q.mode===e?`on`:``}" data-do="mode:${e}">${t.name}<small>${t.note}</small></button>`).join(``)}</div><button class="btn go" data-do="match:${r.id}">Play</button></div>
    <div class="places">${f1.map((e,n)=>{let i=q.cup[e.id]?.stars||[0,0,0];return`<button class="${e.id===r.id?`on`:``} ${t(n)?``:`lock`}" data-do="${t(n)?`cup:`+e.id:`locked:`+n}">${e.place}${t(n)?`<span class="st">${i.map(e=>x2(e)).join(``)}</span>`:S2.lock}</button>`}).join(``)}</div>`)},cats(e){Q.court(`yard`),_2(`lobby`),v4=e=e&&q.cats[e]?e:q.team[0];let t=xy(e),n=q.cats[e],r=q.team.indexOf(e);p4(t,wy(e),{dance:q.dance});let i=[`own`,...i1.map(e=>e.id)].map(t=>{let n=q.cats[t];if(t===`own`&&!n)return`<button class="item cat" data-do="maker"><img src="${dy({...a1},{bare:1})}" alt="">Make a cat</button>`;let r=q.team.indexOf(t);return n?`<button class="item cat ${t===e?`on`:``}" data-do="cats:${t}">${r>=0?`<i class="tag" style="font-style:normal">Team</i>`:``}${n.pts?`<i class="tag r" style="font-style:normal">+${n.pts}</i>`:``}<img src="${dy(xy(t),{...Sy(t),bare:1})}" alt="">${b2(T2(t))}</button>`:`<button class="item cat lock" data-do="nocat:${t}"><img src="${dy(i1.find(e=>e.id===t),{bare:1})}" alt="">???</button>`}).join(``);o4(`${t4(`home`)}<div class="side"><div><h2>${b2(T2(e))}</h2><p>${t.line}</p></div><div class="skills">${d1.map(([e,r])=>`<span>${r}</span><span class="bar">${[1,2,3,4,5].map(n=>`<i class="${n<=t.skills[e]?`on`:``}"></i>`).join(``)}</span>${n.pts&&t.skills[e]<5?`<button data-do="train:${e}" aria-label="Train ${r}">+</button>`:`<em></em>`}`).join(``)}</div>
    <div class="acts"><button class="btn" data-do="join:${e}" ${r>=0?`disabled`:``}>${r>=0?`On your team`:`Put on team`}</button>${e===`own`?`<button class="btn soft" data-do="maker">Change fur</button>`:``}<button class="btn soft" data-do="closet:head:${e}">Dress up</button></div><div class="scroll"><div class="grid">${i}</div></div></div>`)},closet(e,t){Q.court(`yard`),_2(`lobby`),e||=`head`,v4=t=t&&q.cats[t]?t:v4&&q.cats[v4]?v4:q.team[0],y4=e,h4&&(h4.slot!==e||h4.cat!==t)&&(h4=null);let n=h4?.id,r=v1.includes(e)||e===`dance`,i=Sy(t),a;if(p4(xy(t),{...wy(t),...n&&![`ball`,`dance`].includes(e)?{[e]:n}:{}},e===`ball`?{act:`twirl`,ball:n||q.ball}:e===`dance`?{act:`dance`,dance:n||q.dance}:{}),e===`team`)a=`<div class="lab">Team name</div><div class="name"><button data-do="nm:0:-1" aria-label="Previous first word">&#8249;</button><span class="big">${q.name[0]}</span><button data-do="nm:0:1" aria-label="Next first word">&#8250;</button></div><div class="name" style="margin-top:10px"><button data-do="nm:1:-1" aria-label="Previous second word">&#8249;</button><span class="big">${q.name[1]}</span><button data-do="nm:1:1" aria-label="Next second word">&#8250;</button></div><div class="lab">Team colour</div><div class="swatch">${y1.map(e=>`<button class="${q.colour===e?`on`:``}" style="background:${e}" data-do="col:${e}" aria-label="Team colour"></button>`).join(``)}</div><div class="lab">${b2(T2(t))}'s number</div><div class="name"><button data-do="num:-1" aria-label="Lower number">&#8249;</button><span class="big">${wy(t).num}</span><button data-do="num:1" aria-label="Higher number">&#8250;</button></div>`;else{let r=e===`ball`?q.ball:e===`print`?q.print:e===`dance`?q.dance:i[e]||(e===`shoes`?`white`:``);a=`<div class="grid">${[`head`,`face`,`body`].includes(e)?`<button class="item ${r?``:`on`}" data-do="wear:${e}:"><span style="color:#8d7a86;width:58px;margin-bottom:12px">${S2.no}</span>Nothing</button>`:``}${g1[e].map(a=>{let o=q.items.includes(a.id)||a.price===0,s=e===`print`?function(e){let t=e+q.colour;if(w4.has(t))return w4.get(t);let n=document.createElement(`canvas`);n.width=n.height=160;let r=n.getContext(`2d`);r.beginPath(),r.moveTo(38,14),r.quadraticCurveTo(80,44,122,14),r.lineTo(142,34),r.quadraticCurveTo(126,60,134,146),r.lineTo(26,146),r.quadraticCurveTo(34,60,18,34),r.closePath(),r.clip();let i=document.createElement(`canvas`);i.width=512,i.height=256,d0(i.getContext(`2d`),512,256,q.colour,wy(`muffin`).trim,e,7),r.drawImage(i,146,0,220,256,0,0,160,160);let a=n.toDataURL();return w4.set(t,a),a}(a.id):e===`dance`?dy(xy(t),{...i,bare:1}):fy(e,a.id,q.colour);return`<button class="item ${r===a.id&&!n?`on`:``} ${n===a.id?`try`:``} ${!o&&a.win?`lock`:``} ${!o&&!a.win&&q.fish<a.price?`poor`:``}" data-do="${o?`wear`:`buy`}:${e}:${a.id}"><img src="${s}" alt="">${a.name}${o?``:a.win?`<small>${a.win}</small>`:n===a.id&&q.fish>=a.price?`<span class="get">Buy ${w2(a.price)}</span>`:w2(a.price)}</button>`}).join(``)}</div>`}let o=v2.querySelector(`.side .scroll`),s=o&&n4===`closet`&&b4===e?o.scrollTop:0,c=v2.querySelector(`.tabs`)?.scrollLeft||0;b4=e,o4(`${t4(`home`)}<div class="side">${r?``:`<div class="faces">${Object.keys(q.cats).map(n=>`<button class="${n===t?`on`:``}" data-do="closet:${e}:${n}" aria-label="${b2(T2(n))}"><img src="${dy(xy(n),{...Sy(n),bare:1})}" alt=""></button>`).join(``)}</div>`}<div class="tabs">${[..._1,[`team`,`Team`]].map(([n,r])=>`<button class="${n===e?`on`:``}" data-do="closet:${n}:${t}">${r}</button>`).join(``)}</div><div class="scroll">${a}</div></div>`),v2.querySelector(`.side .scroll`).scrollTop=s,v2.querySelector(`.tabs`).scrollLeft=c,n4!==`closet`&&v2.querySelector(`.tabs .on`)?.scrollIntoView({inline:`center`,block:`nearest`})},maker(e){Q.court(`yard`),x4||={...a1,...q.own||{}},S4=e||=`coat`,p4(x4,{...wy(`own`)});let t=(e,t)=>`<div class="swatch">${t.map(t=>`<button class="${x4[e]===t?`on`:``}" style="background:${t}" data-do="mk:${e}:${t}" aria-label="Colour"></button>`).join(``)}</div>`,n=(e,t)=>`<div class="grid">${t.map(([t,n])=>`<button class="item cat ${String(x4[e])===String(t)?`on`:``}" data-do="mk:${e}:${t}"><img src="${dy({...x4,[e]:e===`fluff`?+t:t},{bare:1})}" alt="">${n}</button>`).join(``)}</div>`,r=v2.querySelector(`.side .scroll`)?.scrollTop||0;o4(`${t4(`leavemaker`)}<div class="side"><h2>Make your cat</h2><input type="text" id="catname" maxlength="10" autocomplete="off" placeholder="Name your cat" aria-label="Cat name" value="${b2(x4.name===`My cat`?``:x4.name)}"><div class="scroll"><div class="lab">Fur</div>${t(`coat`,o1)}<div class="lab">Markings</div>${t(`mark`,s1)}<div class="lab">Eyes</div>${t(`eyes`,c1)}<div class="lab">Pattern</div>${n(`pattern`,l1)}<div class="lab">Fluff</div>${n(`fluff`,[[0,`Smooth`],[1,`Fluffy`]])}<div class="lab">Shape</div>${n(`body`,u1)}</div><button class="btn go" data-do="savecat">Done</button></div>`),v2.querySelector(`.side .scroll`).scrollTop=r},badges(){f4(),o4(`${t4(`home`)}<div class="side"><h2>Badges</h2><p>Every badge pays fish.</p><div class="scroll"><div class="grid" style="grid-template-columns:repeat(3,1fr)">${S1.map(e=>{let t=q.badges.includes(e.id),n=Math.min(e.n,q.life[e.stat]||0);return`<div class="badge ${t?`y`:``}"><svg viewBox="0 0 48 48" stroke-width="3"><path d="M24 4l5 5 7-1 2 7 6 4-3 6 3 6-6 4-2 7-7-1-5 5-5-5-7 1-2-7-6-4 3-6-3-6 6-4 2-7 7 1z"/><path fill="none" d="M17 25l5 5 9-10"/></svg>${e.name}<small>${t?`Done`:n+` of `+e.n}</small></div>`}).join(``)}</div></div></div>`)},settings(){let e=(e,t)=>`<span class="seg">${t.map(([t,n])=>`<button class="${String(q[e])===String(t)?`on`:``}" data-do="set:${e}:${t}">${n}</button>`).join(``)}</span>`,t=[[!0,`On`],[!1,`Off`]];o4(`<div class="veil"><div class="sheet"><h2>Settings</h2><div class="set"><div>Music ${e(`music`,t)}</div><div>Sounds ${e(`sound`,t)}</div><div>Silly bubbles ${e(`bubbles`,t)}</div><div>Game length ${e(`length`,[[`short`,`Short`],[`regular`,`Regular`],[`long`,`Long`]])}</div></div><button class="btn soft wide" data-do="lesson">Play the warm-up again</button>
    <details><summary>For grown-ups</summary><p>No ads, chat, accounts or real money. Fish are earned by playing. Progress saves on this device only. The code below moves it to another one by hand.</p><textarea id="code" rows="2" aria-label="Save code" spellcheck="false"></textarea><div class="acts" style="margin-top:10px"><button class="btn soft" data-do="copycode">Copy save code</button><button class="btn soft" data-do="loadcode">Load pasted code</button></div><button class="btn soft" data-do="erase">Start over from zero</button></details><button class="btn go" data-do="home">Done</button></div></div>`)},shootout(){E4(),f4(),o4(`${t4(`home`)}<div class="veil"><div class="sheet"><h2>Shootout</h2><p>Flick the ball at the hoop. 60 seconds!</p><p>Every 5th ball is a moon ball. It counts double. So do shots after 3 in a row.</p><p class="big" style="font-size:26px">${q.best?`Best score: `+q.best:``}</p><button class="btn go wide" data-do="shoot:1">Play by myself</button><button class="btn wide" data-do="shoot:2">2 players, take turns</button></div></div>`)}},h4=null,g4=!1,_4=`yard`,v4=null,y4=`head`,b4=``,x4=null,S4=``,C4=!1,w4=new Map;function T4(e,...t){($||r4)&&E4(),s4(``),e!==`closet`&&(h4=null),m4[e](...t),n4=e}function E4(){r4=$=null,i4=!1,Z(`hud`).hidden=!0,Z(`hud`).className=``,Q.view&&Q.clear(),Z(`meter`).className=``,Z(`here`).className=Z(`way`).className=``}var e3={games(){by(),s2(),location.href=`../`},start(){q.seen?l4(()=>T4(`home`)):l4(()=>{w3()})},home(){$||r4?l4(()=>T4(`home`)):T4(`home`)},cup(e){T4(`cup`,e)},cats(e){T4(`cats`,e),e&&(u2(xy(e).voice,`mrr`),Q.react(0,`cheer`,.8))},closet(e,t){T4(`closet`,e,t)},badges(){T4(`badges`)},settings(){T4(`settings`)},shootout(){T4(`shootout`)},maker(e){T4(`maker`,e)},locked(e){Y.no(),s4(`Win at the ${f1[e-1].place} first`,2.2)},nocat(e){Y.no(),s4(`Win at the ${f1.find(t=>t.joins===e).place} to meet this cat`,2.5)},mode(e){q.mode=e,by(),T4(`cup`,_4)},train(e){let t=q.cats[v4];t.pts&&(t.pts--,t.up={...t.up||{},[e]:(t.up?.[e]||0)+1},by(),Y.good(),T4(`cats`,v4),Q.react(0,`dance`,1.4,`bounce`),Q.spark(0,1.6,.6,20,[`#ffe27a`,`#ffffff`],3))},join(e){q.team=[q.team[0],e],by(),Y.good(),T4(`cats`,e),Q.react(0,`cheer`,1.2),u2(xy(e).voice,`yay`),s4(`${T2(e)} plays with ${T2(q.team[0])}`,2.5)},buy(e,t){let n=g1[e].find(e=>e.id===t);if(n.win){Y.no(),s4(n.win+` to get this`,2);return}let r=h4?.id!==t||h4.slot!==e;r&&(h4={slot:e,id:t,cat:v4},Y.tap(),T4(`closet`,e,v4),e!==`dance`&&e!==`ball`&&Q.react(0,`cheer`,.9)),q.fish<n.price?(r||Y.no(),s4(`${n.price-q.fish} more fish to buy it. Play a game!`,2.6)):r||(h4=null,q.fish-=n.price,q.items.push(t),Y.buy(),e3.wear(e,t,!0),Q.party(0,1.6,.4,34,4))},wear(e,t,n){h4=null,e===`ball`?q.ball=t:e===`print`?q.print=t:e===`dance`?q.dance=t:q.cats[v4].wear={...Sy(v4),[e]:t||void 0},by(),T4(`closet`,e,v4),e!==`dance`&&e!==`ball`&&(Q.react(0,`cheer`,.9),u2(xy(v4).voice,n?`yay`:`mrr`))},nm(e,t){let n=+e?x1:b1;q.name[e]=n[(n.indexOf(q.name[e])+ +t+n.length)%n.length],by(),T4(`closet`,`team`,v4)},col(e){q.colour=e,by(),T4(`closet`,`team`,v4),Q.react(0,`cheer`,.8)},num(e){q.cats[v4].num=(wy(v4).num+ +e+100)%100,by(),T4(`closet`,`team`,v4)},mk(e,t){x4[e]=e===`fluff`?+t:t,e===`coat`&&(x4.belly=`#fffaf0`),T4(`maker`),Q.react(0,`cheer`,.5)},leavemaker(){x4=null,T4(`cats`,q.cats.own?`own`:q.team[0])},savecat(){x4.name=(x4.name||``).trim()||`My cat`,q.own={name:x4.name,coat:x4.coat,mark:x4.mark,belly:x4.belly,eyes:x4.eyes,pattern:x4.pattern,fluff:x4.fluff,body:x4.body};let e=!q.cats.own;q.cats.own=q.cats.own||{},x4=null,by(),T4(`cats`,`own`),Y.good(),e&&(Q.party(0,1.8,.4,60,5),c4(`Hello, ${q.own.name}!`)),Q.react(0,`dance`,2,`spin`)},set(e,t){q[e]=t===`true`||t!==`false`&&t,(e===`music`||e===`sound`)&&c2(e,q[e]),by();let n=v2.querySelector(`details`)?.open;T4(`settings`),n&&(v2.querySelector(`details`).open=!0)},copycode(){let e=Z(`code`);e.value=btoa(unescape(encodeURIComponent(JSON.stringify(q)))),e.select(),navigator.clipboard?.writeText(e.value).then(()=>s4(`Copied`,1.5),()=>s4(`Select the code and copy it`,2.5))},loadcode(){(function(e){try{let t=JSON.parse(decodeURIComponent(escape(atob(e.trim()))));if(!t||!t.cats||!t.life)return!1;let n=Math.max(q.rev,t.rev||0);return q=yy(t),q.rev=n,by(),!0}catch{return!1}})(Z(`code`).value)?(s4(`Loaded`,1.5),T4(`home`)):(Y.no(),s4(`That code does not work. Paste the whole thing.`,3))},erase(){C4?(C4=!1,function(){let e=q.rev;q=vy(),q.rev=e,by()}(),T4(`title`)):(C4=!0,s4(`Tap again to erase everything`,3),setTimeout(()=>{C4=!1},3e3))},lesson(){l4(w3)},skip(){t6(!0)},match(e){l4(()=>d3(e))},again(){l4(()=>d3(_4))},second(){o4(``),i4=!1,$.m.secondHalf(),s4(`Second half!`,1.4)},resume(){i4=!1,o4(``)},quit(){l4(()=>T4($?.lesson?`home`:$?`cup`:`home`,_4))},shoot(e){l4(()=>function(e){E4(),o4(``),C3=!1;let t=f1.filter((e,t)=>t===0||q.cup[f1[t-1].id]?.won);Q.court(y2(t).court),_2(`shoot`),r4={players:e,turn:0,scores:[],g:null},Z(`hud`).hidden=!1;for(let e of[`bA`,`bB`,`bZ`,`goals`])Z(e).hidden=!0;Z(`board`).hidden=Z(`pause`).hidden=!1,m3={},n6(0)}(+e))},nextshooter(){o4(``),n6(1)},after(){{let e=y3.shift();if(!e)l4(()=>{let e=f1.findIndex(e=>e.id===_4),t=q.cup[_4]?.won&&f1[e+1]?f1[e+1].id:_4;T4(C3?`home`:`cup`,t),C3=!1});else{if(e[0]===`join`){let t=i1.find(t=>t.id===e[1]);E4(),Q.court(f1.find(t=>t.joins===e[1]).court),Q.lobby([{def:t,look:wy(t.id),x:0,z:.3,r:0,act:`dance`,dance:`bounce`}],[0,1.8,6.2,0,.95,0]),Q.aim([0,1.7,6.6,0,.78,0],[0,.03],!0),Q.party(0,2,.5,90,6),Y.good(),u2(t.voice,`yay`),o4(`<div class="veil clear"><div class="sheet"><h2>${t.name} joins your team!</h2><p>${t.line}. Find ${t.name} in My cats.</p><button class="btn go wide" data-do="after">Yay!</button></div></div>`)}if(e[0]===`trophy`){E4(),Q.court(`arena`),Q.ct.crowd.base=1;let[e,t]=q.team;Q.lobby([{def:xy(e),look:{...wy(e),head:`crown`},x:-1.35,z:.2,r:.2,act:`dance`,dance:q.dance},{def:xy(t),look:{...wy(t),head:`crown`},x:1.35,z:.2,r:-.2,act:`cheer`}],[0,2.2,8,0,1,0]),Q.aim([0,2.1,8,0,.95,0],[0,.06],!0),x3=function(){let e=new xf,t=H(`#ffc93c`,{glow:.18,rim:.9});W(e,U.soft(.9,.34,.9,.06),H(`#7a2e8e`),0,.17,0,1,1,1,!0),W(e,U.cyl(.13,.26,.42,20),t,0,.52,0),W(e,U.lathe(`cup`,[[.001,0],[.16,.02],[.36,.2],[.46,.5],[.48,.8],[.42,.8],[.4,.5],[.001,.2]],28),t,0,.7,0,1,1,1,!0);for(let n of[-1,1]){W(e,U.torus(.2,.05),t,n*.52,1.18,0);let r=W(e,U.cone(.13,.26,4),t,n*.28,1.6,0,1,1,.5);r.rotation.z=-n*.2}return W(e,U.star(.2,.05),H(`#fffaf0`),0,1.16,.46),e}(),Q.scene.add(x3),S3=!0,Y.win(),Y.crowd(2),o4(`<div class="veil clear"><div class="sheet"><h2>Whisker Cup champions!</h2><p>You beat all six teams. The crown is in your closet. Try Cat or Lion next for a bigger challenge.</p><button class="btn go wide" data-do="after">Hooray!</button></div></div>`)}if(e[0]===`badge`){let t=e[1];Y.star(2),o4(`<div class="veil"><div class="sheet"><h2>New ${t.length>1?`badges`:`badge`}!</h2><div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center">${t.map(e=>`<div class="badge y" style="width:160px;font-size:20px"><svg style="width:88px;height:88px" viewBox="0 0 48 48" stroke-width="3"><path d="M24 4l5 5 7-1 2 7 6 4-3 6 3 6-6 4-2 7-7-1-5 5-5-5-7 1-2-7-6-4 3-6-3-6 6-4 2-7 7 1z"/><path fill="none" d="M17 25l5 5 9-10"/></svg>${e.name}</div>`).join(``)}</div><p style="font-size:22px">${w2(`+`+t.reduce((e,t)=>e+t.pay,0))}</p><button class="btn go wide" data-do="after">Next</button></div></div>`)}}}},tomap(){l4(()=>T4(`cup`))}};document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-do]`);if(!t||t.disabled)return;o2();let[n,...r]=t.dataset.do.split(`:`);[`locked`,`buy`,`nocat`].includes(n)||(n===`home`||n===`quit`?Y.back:Y.tap)(),e3[n](...r)}),document.addEventListener(`input`,e=>{e.target.id===`catname`&&x4&&(x4.name=e.target.value)}),Z(`pause`).addEventListener(`click`,()=>{o2(),t3()});function t3(){!$&&!r4||i4||v2.innerHTML||(i4=!0,Y.tap(),o4(`<div class="veil"><div class="sheet"><h2>Paused</h2><button class="btn go wide" data-do="resume">Keep playing</button>${$&&!$.lesson?`<button class="btn soft wide" data-do="again">Start this game over</button>`:``}<button class="btn soft wide" data-do="${$?.lesson?`skip`:`quit`}">Leave</button></div></div>`))}var n3={x:0,z:0,a:!1,aDown:!1,bDown:!1,zoom:!1},r3=new Map,i3={},a3=null,o3=()=>[[`bA`,`a`],[`bB`,`b`],[`bZ`,`z`]].map(([e,t])=>{let n=Z(e).getBoundingClientRect();return{id:e,k:t,x:n.left+n.width/2,y:n.top+n.height/2,r:n.width/2}});function s3(e,t){e===`a`&&(t&&!n3.a&&(n3.aDown=!0),n3.a=t,Z(`bA`).classList.toggle(`on`,t)),e===`b`&&(t&&(n3.bDown=!0),Z(`bB`).classList.toggle(`on`,t)),e===`z`&&(t&&(n3.zoom=!0),Z(`bZ`).classList.toggle(`on`,t))}var c3=Z(`touch`);function l3(e){if(a3&&e.pointerId===a3.id){let t=performance.now(),n=a3.pts.filter(e=>t-e[2]<190)[0]||[a3.x,a3.y,a3.t];r4?.g&&e.type===`pointerup`&&r4.g.flick({x:n[0],y:n[1]},{x:e.clientX,y:e.clientY},(t-n[2])/1e3),a3=null;return}let t=r3.get(e.pointerId);t&&(r3.delete(e.pointerId),t.stick?(n3.x=n3.z=0,Z(`ring`).classList.remove(`on`)):s3(t.k,!1))}c3.addEventListener(`pointerdown`,e=>{if(o2(),i4)return;if(r4){a3={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),pts:[[e.clientX,e.clientY,performance.now()]]};return}if(!$)return;e.preventDefault();let t=null,n=1e9;for(let r of o3()){let i=Math.hypot(e.clientX-r.x,e.clientY-r.y)/r.r;i<n&&(n=i,t=r)}if(t&&n<1.55)r3.set(e.pointerId,{k:t.k}),s3(t.k,!0);else if(e.clientX<innerWidth*.62){if([...r3.values()].some(e=>e.stick))return;r3.set(e.pointerId,{stick:!0,x:e.clientX,y:e.clientY});let t=Z(`ring`);t.style.left=e.clientX+`px`,t.style.top=e.clientY+`px`,t.classList.add(`on`),t.firstElementChild.style.transform=``}else t&&n<2.6&&(r3.set(e.pointerId,{k:t.k}),s3(t.k,!0))}),addEventListener(`pointermove`,e=>{if(a3&&e.pointerId===a3.id){a3.pts.push([e.clientX,e.clientY,performance.now()]);return}let t=r3.get(e.pointerId);if(!t||!t.stick)return;let n=e.clientX-t.x,r=e.clientY-t.y,i=Math.hypot(n,r);i>93&&(t.x+=n/i*(i-93),t.y+=r/i*(i-93),n=e.clientX-t.x,r=e.clientY-t.y,Z(`ring`).style.left=t.x+`px`,Z(`ring`).style.top=t.y+`px`);let a=Math.hypot(n,r),o=Math.min(1,a/62);a<7?n3.x=n3.z=0:(n3.x=n/a*o,n3.z=r/a*o);let s=Math.min(44.64,a)/(a||1);Z(`ring`).firstElementChild.style.transform=`translate(${n*s}px,${r*s}px)`}),addEventListener(`pointerup`,l3),addEventListener(`pointercancel`,l3);function u3(){r3.clear(),a3=null;for(let e in i3)i3[e]=!1;n3.x=n3.z=0,s3(`a`,!1),s3(`b`,!1),s3(`z`,!1),n3.aDown=n3.bDown=n3.zoom=!1,Z(`ring`).classList.remove(`on`)}for(let e of[`touchstart`,`touchmove`])document.addEventListener(e,t=>{!t.target.closest(`.scroll,.side,.sheet,.vs,.tabs,.faces,input,textarea`)&&t.cancelable&&(t.target===c3||e===`touchmove`)&&t.preventDefault()},{passive:!1});for(let e of[`gesturestart`,`contextmenu`,`dblclick`])document.addEventListener(e,e=>e.preventDefault());document.addEventListener(`touchend`,o2,{passive:!0}),addEventListener(`keydown`,e=>{e.target.matches?.(`input,textarea`)||e.repeat||(i3[e.code]=!0,o2(),e.code===`Escape`&&t3(),$&&!i4&&(e.code===`Space`&&(s3(`a`,!0),e.preventDefault()),(e.code===`KeyX`||e.code===`KeyE`)&&s3(`b`,!0),e.code===`KeyZ`||e.code===`KeyQ`)&&s3(`z`,!0))}),addEventListener(`keyup`,e=>{i3[e.code]=!1,e.code===`Space`&&s3(`a`,!1),(e.code===`KeyX`||e.code===`KeyE`)&&s3(`b`,!1),(e.code===`KeyZ`||e.code===`KeyQ`)&&s3(`z`,!1)});function d3(e){E4(),u3(),o4(``),_4=e;let t=f1.findIndex(t=>t.id===e),n=f1[t],r=r1.modes[q.mode];Q.court(n.court),_2(n.tune);let i=new t0({home:q.team.map(xy),away:n.cats.map(E2),mode:q.mode,level:r.from+(r.to-r.from)*t/5+q.adapt[q.mode],half:r1.halfSeconds[q.length],items:q.bubbles});f3(i,n,[...q.team.map(wy),...n.cats.map((e,t)=>({team:n.colour,trim:n.trim,num:t?4:10,...m1[e]}))]),Z(`nA`).textContent=Ty(),Z(`nB`).textContent=n.team,Z(`nA`).style.background=q.colour===`#ffc93c`?`#a86b00`:q.colour===`#ff8fb3`?`#c4406d`:q.colour===`#7cc04b`?`#4c8424`:q.colour,Z(`nB`).style.background=n.colour,p3(),c4(`Ready?`),u2(i.cats[0].def.voice,`yay`)}function f3(e,t,n){$={m:e,c:t,v:new sy(Q,e,n,{ball:q.ball,dance:q.dance}),acc:0,slow:0,lesson:null,end:0,hurry:0},Q.shift=[0,0],Z(`hud`).hidden=!1,Z(`board`).hidden=Z(`goals`).hidden=Z(`pause`).hidden=!1;for(let e of[`bA`,`bB`,`bZ`])Z(e).hidden=!1;window.HOOPS.game=$,m3={}}function p3(){let e=$;e.c&&!e.lesson&&(Z(`goals`).innerHTML=e.c.goals.map(t=>{let n=h1[t],r=Math.max(0,Math.min(n.n,e.m.stats[n.stat])),i=r>=n.n;return`<li class="${i?`got`:``}">${x2(i)}${n.text}${n.n>1&&!i&&n.stat!==`margin`?` ${r}/${n.n}`:``}</li>`}).join(``))}var m3={},h3=(e,t)=>{m3[e]!==t&&(m3[e]=t,Z(e).textContent=t)},g3=(e,t)=>{m3[`c`+e]!==t&&(m3[`c`+e]=t,Z(e).className=t)};function _3(e){let t=$,n=t.m,r=t.v,i=e=>r.cat(e),a=e=>n.cats[e].def.voice||1;for(let o of e){let e=o.team===0;switch(o.type){case`whistle`:Y.whistle(),t.lesson||c4(n.golden?`Next basket wins!`:`Go!`);break;case`bounce`:Y.bounce(o.v);break;case`pass`:Y.pass();break;case`catch`:Y.grab(),o.cat<2&&(i(o.cat).feel(`happy`,.7),p3());break;case`jump`:Y.jump();break;case`pounce`:Y.pounce();break;case`poke`:i(o.cat).feel(`focus`,.6);break;case`gather`:Y.squeak();break;case`leap`:Y.jump(),o.cat<2&&(t.slow=.55);break;case`rim`:Y.rim(),Q.ct.rattle(n.ball.x);break;case`almost`:i(o.cat).feel(`wow`,.5);break;case`clank`:o.team===0&&c4(`Too crowded!`);break;case`shot`:o.cat<2&&(o.grade===`green`?Y.green():o.grade===`early`?s4(`A bit early`,.9):o.grade===`late`&&s4(`A bit late`,.9));break;case`grab`:Y.grab(),o.cat<2&&i(o.cat).feel(`happy`,.5);break;case`steal`:{let e=o.cat<2;if((e?Y.steal:Y.grab)(),e){c4(y2(C1.steal)),u2(a(o.cat),`yay`),i(o.from).feel(`wow`,.9),p3();let e=n.cats[o.cat];Q.spark(e.x,1.2,e.z,14,[`#ffe27a`,`#ffffff`,`#ff8fb3`])}break}case`block`:Y.block(),o.cat<2&&(c4(y2(C1.block)),u2(a(o.cat),`yay`),p3(),Q.ct.crowd.hype=1),Q.shakeT=.25;break;case`basket`:{let n=e?1:-1,i=n*G.RIM_X;(o.dunk?Y.slam:Y.swish)(),Q.ct.swish(n,o.dunk),o.dunk&&(Q.shakeT=.4),t.slow=0,r.hero=void 0,e?(Y.crowd(o.dunk||o.three?1.3:1),Q.ct.crowd.hype=1,u2(a(o.cat),`yay`),c4(o.assist&&!o.dunk?y2(C1.mate):y2(C1[o.dunk?`dunk`:o.three?`three`:`two`]),o.dunk||o.three),Q.party(i-.4,2.7,0,o.dunk||o.three?80:40,5),Q.spark(i,2.4,0,16,[`#ffe27a`,`#ffffff`],3.4,1.3),Z(`sA`).className=``,Z(`sA`).offsetWidth,Z(`sA`).className=`pop`,p3()):(Y.aww(),t.lesson||s4(y2(C1.rival),1.3),Z(`sB`).className=``,Z(`sB`).offsetWidth,Z(`sB`).className=`pop`);break}case`purrFull`:Y.ready(),!t.lesson&&!t.told&&(t.told=!0,s4(`Zoomies ready! Tap it!`,2));break;case`zoom`:Y.zoom(),c4(`Zoomies!`,!0);for(let e of[0,1])u2(a(e),`yay`),i(e).feel(`happy`,1.2);p3();break;case`item`:Y.ready();break;case`pop`:{Y.pop();let e=n.cats[o.cat];Q.spark(e.x,1,e.z,20,[`#bfeefb`,`#ffffff`,`#ffe27a`],3),p3(),c4({laser:`Laser dot!`,box:`If I fits, I sits!`,giant:`Mega milk!`,fish:`Yum!`}[o.kind]),o.kind===`giant`&&u2(.55,`meow`),o.kind===`laser`&&(u2(a(2),`wow`),u2(a(3),`wow`));break}case`boxed`:u2(a(o.cat),`mrr`);break;case`ten`:s4(`10 seconds!`,1.4),Y.tick();break;case`buzzer`:Y.buzzer();break;case`golden`:c4(`Tie game!`);break;case`half`:t.end=1.3,t.what=`half`;break;case`over`:t.end=2.9,t.what=`over`,v3(o.won)}t.lesson&&e6(o)}}function v3(e){let t=$,n=t.m;n.cats.forEach((t,n)=>{t.act!==`hang`&&(t.act=t.team===0===e?t.team===0?`dance`:`cheer`:`sad`,t.t=0,t.vx=t.vz=0,t.y=0)}),t.v.hero=0,e&&(n.cats[1].x=n.cats[0].x+(n.cats[0].x>0?-1.5:1.5),n.cats[1].z=n.cats[0].z),c4(e?`You win!`:`Good game!`,e),(e?Y.win:Y.lose)(),e&&(Y.crowd(1.6),Q.ct.crowd.base=.9,t.rain=3)}var y3=[];function b3(){let e=[];for(let t of S1)!q.badges.includes(t.id)&&(q.life[t.stat]||0)>=t.n&&(q.badges.push(t.id),u4(t.pay),e.push(t));return e.length?[[`badge`,e]]:[]}var x3=null,S3=!1,C3=!1;function w3(){E4(),u3(),o4(``),_4=`yard`,Q.court(`yard`),_2(`yard`);let e=f1[0],t=new t0({home:q.team.map(xy),away:e.cats.map(E2),mode:`kitten`,level:0,lesson:!0,items:!1});f3(t,e,[...q.team.map(wy),...e.cats.map((t,n)=>({team:e.colour,trim:e.trim,num:n?4:10,...m1[t]}))]),$.lesson={step:-1,n:0,fish:[]},Z(`board`).hidden=Z(`goals`).hidden=Z(`pause`).hidden=!0,t.still=!0;for(let e of[1,2,3])t.cats[e].off=!0;o4(`<div class="top"><span class="sp"></span><button class="btn soft" data-do="skip">Skip</button></div>`),T3()}function T3(){let e=$,t=e.lesson,n=e.m,r=n.cats[0];t.step++,t.n=0,t.wait=0;for(let e of[`bA`,`bB`])Z(e).classList.remove(`hint`);Z(`ghost`).classList.remove(`on`),Z(`bA`).hidden=t.step<1,Z(`bB`).hidden=t.step<3,Z(`bZ`).hidden=t.step<5;let i=e=>s4(e,999),a=(e,t,n)=>{e.x=t,e.z=n,e.vx=e.vz=e.y=e.vy=0,e.act=null,e.off=!1,e.lock=0};if(t.step===0){a(r,-3,.5),n.give(r,!0),i(`Slide your left thumb to run. Get the fish!`),Z(`ghost`).classList.add(`on`);for(let[n,r]of[[0,-2],[2.6,2],[5,-1]])t.fish.push(e.v.marker(n,r))}t.step===1&&(a(r,5.2,1.2),n.give(r,!0),i(`Hold Shoot. Let go when it turns green!`),Z(`bA`).classList.add(`hint`)),t.step===2&&(a(r,3,0),n.give(r,!0),i(`Run to the hoop, then tap Dunk!`)),t.step===3&&(a(r,1.5,2),a(n.cats[1],5.5,-2),n.cats[1].open=!0,n.give(r,!0),i(`Tap Pass. ${T2(q.team[1])} is ready!`),Z(`bB`).classList.add(`hint`)),t.step===4&&(a(n.cats[2],5,0),n.ctrl=0,a(n.cats[0],1,1.5),n.give(n.cats[2],!0),i(`Waffles has the ball. Get close and Pounce!`),Z(`bB`).classList.add(`hint`)),t.step===5&&(n.cats[2].off=!0,n.purr=100,(!n.holder||n.holder.team)&&n.give(n.me,!0),i(`Zoomies is full. Tap it! You run fast and never miss.`)),t.step===6&&t6(!1)}function E3(e=`Nice!`){let t=$.lesson;t.wait||(t.wait=1.5,c4(e),Y.good())}function e6(e){let t=$.lesson;t&&!t.wait&&(t.step===1&&e.type===`basket`?E3(`Swish!`):t.step===1&&e.type===`miss`&&(t.n++,t.n>=4?E3(`Good tries!`):s4(`So close. Let go when it is green!`,999)),t.step===2&&e.type===`basket`&&e.dunk&&E3(`Paw-some dunk!`),t.step===3&&e.type===`catch`&&++t.n>=2&&E3(`Great pass!`),t.step===5&&e.type===`basket`&&E3(`You are ready!`),t.step===5&&e.type===`zoom`&&s4(`Now go score!`,999),t.step===4&&e.cat===0&&(e.type===`pounce`&&(t.leapt=.5),e.type===`almost`&&(t.leapt=0,t.n++,$.m.cats[2].safe=0,t.n>=r1.warmUpMisses&&($.m.sure=!0),s4(`So close! Pounce again!`,999))))}function t6(e){let t=!q.seen;q.seen=!0,t&&(q.fish+=40),by(),s4(``),l4(()=>{T4(`home`),t&&(Y.fish(),s4(`Here are 40 fish to spend in the Closet!`,3.6))})}function n6(e){let t=q.team[e%2];r4.turn=e,i4=!1;let n=r4;n.g=new gy(Q,{def:xy(t),look:wy(t),ball:q.ball,dance:q.dance,on:r6}),window.HOOPS.shoot=n,n.count=2.4,Z(`nA`).textContent=n.players>1?`Player `+(e+1):T2(t),Z(`nA`).style.background=`#27918a`,Z(`nB`).textContent=n.players>1?e?`Beat `+n.scores[0]:`Player 1 first`:`Best `+q.best,Z(`nB`).style.background=`#7d57b8`,Z(`sB`).hidden=!0,c4(`Ready?`),s4(`Flick the ball up at the hoop`,3.5)}function r6(e,t={}){let n=r4;e===`throw`&&Y.pass(),e===`rim`&&Y.rim(),e===`tick`&&Y.tick(),e===`bounce`&&Y.bounce(t.v),e===`miss`&&s4(``,0),e===`make`&&(Y.swish(),t.hot?(Y.green(),n.g.streak===3&&(c4(`On a roll! Double!`,!0),Y.crowd(1))):t.gold&&c4(`Moon ball!`,!0),Q.ct.crowd.hype=.9,n.g.made===5&&s4(`Now the hoop moves!`,2),n.g.made%3==1&&u2(n.g.o.def.voice,`yay`),Z(`sA`).className=``,Z(`sA`).offsetWidth,Z(`sA`).className=`pop`),e===`over`&&(Y.buzzer(),c4(`Time!`),n.done=2)}var i6=0,a6=0;function o6(e){requestAnimationFrame(o6);let t=Math.min(.1,(e-i6)/1e3||.016);i6=e,s6(Math.min(t,.05)),Q.pace(t)}function s6(e){if(a4>0&&!i4&&(a4-=e)<=0&&s4(``),$&&!i4){let t=$,n=t.m;if(t.lesson&&function(e){let t=$,n=t.lesson,r=t.m;if(n.wait)n.wait-=e,n.wait<=0&&T3();else{if(n.step===0)for(let e of[...n.fish])Math.hypot(e.position.x-r.me.x,e.position.z-r.me.z)<1&&(t.v.unmark(e),n.fish=n.fish.filter(t=>t!==e),Y.fish(),r.me&&t.v.cat(r.ctrl).feel(`happy`,.8),Q.spark(e.position.x,1,e.position.z,12,[`#ffe27a`,`#ffffff`]),n.fish.length||E3(`Yum!`));n.step===4&&n.leapt>0&&(n.leapt-=e)<=0&&s4(`A bit far away. Get closer, then Pounce!`,999),n.step===4&&r.holder?.team===0&&!n.wait&&(r.sure=!1,E3(`Pounce!`)),r.ball.mode===`loose`&&n.step<4?(n.lost=(n.lost||0)+e,n.lost>1.1&&(n.lost=0,r.give(r.cats[0],!0))):n.lost=0,n.step===1&&r.toRim(r.me)<3.6&&r.holder===r.me&&!r.me.act&&(r.me.x-=e*7)}}(e),!$)return;t.slow=Math.max(0,t.slow-e);let r=t.slow>0&&t.slow<.38?.42:1;t.acc+=e*r;let i=function(){let e=(i3.ArrowRight||i3.KeyD?1:0)-(i3.ArrowLeft||i3.KeyA?1:0),t=(i3.ArrowDown||i3.KeyS?1:0)-(i3.ArrowUp||i3.KeyW?1:0);if(e||t){let n=Math.hypot(e,t);return{...n3,x:e/n,z:t/n}}return{...n3}}();for(;t.acc>=1/60;)if(n.step(1/60,i),n3.aDown=n3.bDown=n3.zoom=!1,i={...i,aDown:!1,bDown:!1,zoom:!1},t.acc-=1/60,n.events.length){let e=n.events;if(n.events=[],_3(e),!$)return}t.rain&&Q.rain(1),t.v.update(e*r),(!t.lesson||t.lesson.step>=0)&&function(){let e=$,t=e.m,n=t.me,r=t.holder===n,i=t.offense;h3(`sA`,String(t.score[0])),h3(`sB`,String(t.score[1]));let a=Math.ceil(t.clock);h3(`clk`,t.golden?`Next!`:`${Math.floor(a/60)}:${String(a%60).padStart(2,`0`)}`),g3(`clk`,!t.golden&&a<=10?`hot`:``);let o=r&&t.toRim(n)<2.7+.22*n.sk.jump+(n.giant>0?1.6:0)+ +(t.zoomT>0),s=i?o?`Dunk`:`Shoot`:`Jump`,c=i?`Pass`:`Pounce`;m3.A!==s&&(m3.A=s,Z(`bA`).firstElementChild.textContent=s,Z(`bA`).classList.toggle(`dunk`,s===`Dunk`),Z(`bA`).classList.toggle(`jump`,s===`Jump`)),m3.B!==c&&(m3.B=c,Z(`bB`).firstElementChild.textContent=c);let l=t.zoomT>0?t.zoomT/r1.zoomSeconds*100:t.purr,u=Math.round(l);m3.z!==u&&(m3.z=u,Z(`bZ`).style.setProperty(`--p`,u+`%`)),Z(`bZ`).classList.toggle(`full`,t.zoomT<=0&&t.purr>=100),Z(`bZ`).classList.toggle(`use`,t.zoomT>0);let d=Z(`meter`);if(r&&n.act===`shoot`){let e=Q.screen(n.x,n.y+2.45*(n.giant>0?1.5:1),n.z);d.style.transform=`translate(${e.x}px,${e.y}px)`;let r=t.window(n);d.style.setProperty(`--g`,r1.green*100+`%`),d.style.setProperty(`--w`,r*100+`%`);let i=Math.min(1,n.t/t.mode.meter);d.lastElementChild.style.left=i*100+`%`,d.className=Math.abs(i-r1.green)<r/2?`on green`:`on`}else d.className&&=``;let f=t.mate(n),p=Z(`here`);if(r&&f.open&&!n.act){let e=Q.screen(f.x,f.y+2.2,f.z),t=Math.max(60,Math.min(Q.w-60,e.x));p.style.transform=`translate(calc(${t}px - 50%),calc(${e.y}px - 100%))`,p.className||=`on`}else p.className&&=``;let m=Z(`way`);if(!e.sawHoop&&(!e.lesson||e.lesson.step===2)){let t=Q.screen(G.RIM_X,G.RIM_Y,0);t.x<Q.w-20&&!t.off?e.sawHoop=!0:(m.style.transform=`translateY(${Math.round(Math.max(Q.h*.3,Math.min(Q.h*.45,t.y)))}px)`,m.className=`on`)}(e.sawHoop||e.lesson&&e.lesson.step!==2)&&(m.className=``)}(),t.end>0&&(t.end-=e,t.end<=0&&(t.what===`half`?function(){i4=!0;let e=$.m,t=e.score[0]-e.score[1],n=e.stats.passes<2;o4(`<div class="veil"><div class="sheet"><h2>Half time</h2><div class="score"><span>${b2(Ty())}</span><span class="big">${e.score[0]}</span><span class="big">${e.score[1]}</span><span>${$.c.team}</span></div><p style="font-size:21px">${t<0?`Still lots of time! `:``}${n?`Try a pass when your friend says "Here!"`:e.stats.steals<1?`Get close and Pounce to take the ball.`:e.stats.zooms<1?`Fill up Zoomies, then tap it. You cannot miss!`:e.stats.dunks<1?`Run all the way to the hoop for a dunk.`:`You are playing great. Keep going!`}</p><button class="btn go wide" data-do="second">Second half</button></div></div>`)}:function(){i4=!0;let e=$,t=e.m,n=e.c,r=t.score[0]>t.score[1],i=t.stats,a=q.cup[n.id]||{stars:[0,0,0]},o=[r,...n.goals.map(e=>i[h1[e].stat]>=h1[e].n&&(h1[e].stat!==`margin`||r))],s=a.stars.map((e,t)=>e||+!!o[t]),c=s.filter((e,t)=>e&&!a.stars[t]).length,l=r&&!a.won,u=(r?30:12)+i.points*1+c*20;y3=[];for(let e of Object.keys(q.life))i[e]&&(q.life[e]+=i[e]);q.life.games++,r&&q.life.wins++;for(let e of q.team){let t=q.cats[e],n=xy(e);Object.values(n.skills).some(e=>e<5)&&(t.pts=(t.pts||0)+1)}q.cup[n.id]={won:a.won||r,stars:s,best:{...a.best||{},...r?{[q.mode]:1}:{}}};let d=q.mode;if(q.adapt[d]=Math.max(-.3,Math.min(.2,q.adapt[d]+(r?t.score[0]-t.score[1]>12?r1.adaptWin:0:-r1.adaptLose))),l&&n.joins&&!q.cats[n.joins]){q.cats[n.joins]={wear:{...m1[n.joins],head:n.joins===`waffles`?void 0:m1[n.joins]?.head}};let e=q.cats[n.joins].wear;for(let t of[`head`,`face`,`body`])e[t]&&g1[t].some(n=>n.id===e[t]&&!n.win)?q.items.includes(e[t])||q.items.push(e[t]):delete e[t];y3.push([`join`,n.joins])}l&&n.id===`arena`&&(q.cups++,q.life.cups++,q.items.push(`crown`),u+=150,y3.push([`trophy`])),y3.push(...b3()),u4(u),by(),o4(`<div class="veil"><div class="sheet"><h2>${r?`You win!`:`Good game!`}</h2><div class="score"><span>${b2(Ty())}</span><span class="big">${t.score[0]}</span><span class="big">${t.score[1]}</span><span>${n.team}</span></div><div class="stars">${[`Win the game`,...n.goals.map(e=>h1[e].text)].map((e,t)=>`<div class="${s[t]?`y`:``}">${x2(s[t]).replace(`<svg`,`<svg style="animation-delay:${.3+t*.35}s"`)}<span>${e}</span></div>`).join(``)}</div><p style="font-size:22px">You earned ${w2(u)}<br>${b2(T2(q.team[0]))} and ${b2(T2(q.team[1]))} each got a training star.</p><div class="acts">${r?``:`<button class="btn soft" data-do="again">Play again</button>`}<button class="btn go" data-do="after">${y3.length?`Next`:`Done`}</button></div></div></div>`),s.forEach((e,t)=>e&&setTimeout(()=>Y.star(t),350+t*350)),setTimeout(()=>Y.fish(),1500)})())}else if(r4?.g&&!i4){let t=r4,n=t.g;t.count>0&&(t.count-=e,t.count<=0&&(n.run=!0,c4(`Go!`),Y.whistle())),n.update(e),h3(`sA`,String(n.score));{let e=Math.ceil(n.clock);h3(`clk`,e>=60?`1:00`:`0:`+String(e).padStart(2,`0`))}g3(`clk`,n.clock<10?`hot`:``),n.clock>=60&&h3(`clk`,`1:00`),t.done>0&&(t.done-=e,t.done<=0&&function(){let e=r4;if(e.scores.push(e.g.score),i4=!0,e.players>1&&e.turn===0){o4(`<div class="veil"><div class="sheet"><h2>Player 1: ${e.scores[0]}</h2><p style="font-size:22px">Pass the iPad to player 2!</p><button class="btn go wide" data-do="nextshooter">Player 2 is ready</button></div></div>`);return}let t=Math.max(...e.scores),n=t>q.best,r=Math.max(5,Math.round(t*.6));n&&(q.best=t),u4(r),y3=b3(),by(),C3=!0;let[i,a]=e.scores,o=e.players>1?i===a?`It is a tie!`:`Player ${i>a?1:2} wins!`:n?`New best score!`:`Nice shooting!`;Y.win(),Q.party(0,2.5,2,80,6),o4(`<div class="veil"><div class="sheet"><h2>${o}</h2>${e.players>1?`<div class="score"><span>Player 1</span><span class="big">${i}</span><span class="big">${a}</span><span>Player 2</span></div>`:`<p class="big" style="font-size:76px;line-height:1">${i}</p>`}<p style="font-size:22px">You earned ${w2(r)}</p><div class="acts"><button class="btn soft" data-do="after">Done</button><button class="btn go" data-do="shoot:${e.players}">Play again</button></div></div></div>`)}())}else Q.lob&&!$&&!r4&&Q.lobbyStep(e);x3&&(x3.rotation.y+=e,n4!==`x`&&!v2.querySelector(`.clear`)&&(x3.removeFromParent(),x3=null,S3=!1)),S3&&Q.rain(1),Q.render(e)}addEventListener(`resize`,()=>{Q.resize(),!$&&!r4&&!v2.querySelector(`.clear`)&&n4&&document.activeElement?.tagName!==`INPUT`&&(clearTimeout(a6),a6=setTimeout(()=>{!$&&!r4&&m4[n4]&&!v2.querySelector(`.clear`)&&(n4===`closet`?T4(`closet`,y4,v4):n4===`cats`?T4(`cats`,v4):n4===`cup`?T4(`cup`,_4):T4(n4))},180))}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(s2(),u3(),($&&!$.end||r4)&&t3()):o2()}),addEventListener(`blur`,u3),Z(`view`).addEventListener(`webglcontextlost`,e=>{e.preventDefault(),location.reload()}),window.HOOPS.tick=s6,window.HOOPS.go=T4,window.HOOPS.acts=e3,window.HOOPS.inp=n3,window.HOOPS.press=s3,window.HOOPS.startMatch=d3,window.HOOPS.now=()=>({game:$,shoot:r4,paused:i4,screen:n4}),c2(`music`,q.music),c2(`sound`,q.sound),C2=fy(`icon`,`fish`),T4(`title`),Q.render(.016),requestAnimationFrame(o6),setTimeout(()=>Z(`load`).classList.add(`off`),60);