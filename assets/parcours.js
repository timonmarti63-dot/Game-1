(()=>{var Tp=Object.defineProperty;var ju=(i,t)=>{for(var e in t)Tp(i,e,{get:t[e],enumerable:!0})};var Iu={};ju(Iu,{INFO:()=>Eu,PR:()=>Ca,bot:()=>Zd,build:()=>Gd,bump:()=>qd,discY:()=>Ru,ground:()=>hs,knock:()=>Ra,mkP:()=>Wd,props:()=>Yd,run:()=>i_,step:()=>Xd,tick:()=>Au});var Ep=0,Qu=1,Ap=2;var ud=1,Cp=2,Fs=3,sr=0,ri=1,Ei=2,nr=0,ha=1,tf=2,ef=3,nf=4,Rp=5,Ar=100,Ip=101,Pp=102,Lp=103,Dp=104,Up=200,Np=201,zp=202,Fp=203,Wl=204,Xl=205,kp=206,Op=207,Bp=208,Vp=209,Hp=210,Gp=211,Wp=212,Xp=213,qp=214,ql=0,Yl=1,Zl=2,pa=3,Kl=4,Jl=5,$l=6,jl=7,fd=0,Yp=1,Zp=2,ir=0,Kp=1,Jp=2,$p=3,po=4,jp=5,Qp=6,tm=7;var dd=300,ma=301,ga=302,Ql=303,th=304,Vc=306,no=1e3,Rr=1001,eh=1002,ki=1003,em=1004;var Ro=1005;var ys=1006,ll=1007;var Ir=1008;var Hs=1009,pd=1010,md=1011,io=1012,pu=1013,Pr=1014,Ms=1015,mo=1016,mu=1017,gu=1018,xa=1020,gd=35902,xd=1021,vd=1022,as=1023,_d=1024,yd=1025,ua=1026,va=1027,xu=1028,vu=1029,Md=1030,_u=1031;var yu=1033,ac=33776,oc=33777,cc=33778,lc=33779,nh=35840,ih=35841,sh=35842,rh=35843,ah=36196,oh=37492,ch=37496,lh=37808,hh=37809,uh=37810,fh=37811,dh=37812,ph=37813,mh=37814,gh=37815,xh=37816,vh=37817,_h=37818,yh=37819,Mh=37820,bh=37821,hc=36492,Sh=36494,wh=36495,bd=36283,Th=36284,Eh=36285,Ah=36286;var uc=2300,Ch=2301,hl=2302,sf=2400,rf=2401,af=2402;var nm=3200,im=3201;var Sd=0,sm=1,tr="",hi="srgb",Ta="srgb-linear",Hc="linear",vn="srgb";var Gr=7680;var of=519,rm=512,am=513,om=514,wd=515,cm=516,lm=517,hm=518,um=519,Rh=35044;var cf="300 es",Os=2e3,fc=2001,rr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},xi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ul=Math.PI/180,Ih=180/Math.PI;function Bs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xi[i&255]+xi[i>>8&255]+xi[i>>16&255]+xi[i>>24&255]+"-"+xi[t&255]+xi[t>>8&255]+"-"+xi[t>>16&15|64]+xi[t>>24&255]+"-"+xi[e&63|128]+xi[e>>8&255]+"-"+xi[e>>16&255]+xi[e>>24&255]+xi[n&255]+xi[n>>8&255]+xi[n>>16&255]+xi[n>>24&255]).toLowerCase()}function _i(i,t,e){return Math.max(t,Math.min(e,i))}function fm(i,t){return(i%t+t)%t}function fl(i,t,e){return(1-e)*i+e*t}function _s(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ae=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_i(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],v=n[8],y=s[0],m=s[3],p=s[6],R=s[1],w=s[4],b=s[7],F=s[2],N=s[5],M=s[8];return r[0]=a*y+o*R+c*F,r[3]=a*m+o*w+c*N,r[6]=a*p+o*b+c*M,r[1]=l*y+u*R+d*F,r[4]=l*m+u*w+d*N,r[7]=l*p+u*b+d*M,r[2]=h*y+f*R+v*F,r[5]=h*m+f*w+v*N,r[8]=h*p+f*b+v*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=u*a-o*l,h=o*c-u*r,f=l*r-a*c,v=e*d+n*h+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return t[0]=d*y,t[1]=(s*l-u*n)*y,t[2]=(o*n-s*a)*y,t[3]=h*y,t[4]=(u*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*c-l*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(dl.makeScale(t,e)),this}rotate(t){return this.premultiply(dl.makeRotation(-t)),this}translate(t,e){return this.premultiply(dl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},dl=new Ze;function Td(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function dc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dm(){let i=dc("canvas");return i.style.display="block",i}var lf={};function Ja(i){i in lf||(lf[i]=!0,console.warn(i))}function pm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function mm(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function gm(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var on={enabled:!0,workingColorSpace:Ta,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===vn&&(i.r=Vs(i.r),i.g=Vs(i.g),i.b=Vs(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===vn&&(i.r=fa(i.r),i.g=fa(i.g),i.b=fa(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===tr?Hc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Vs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hf=[.64,.33,.3,.6,.15,.06],uf=[.2126,.7152,.0722],ff=[.3127,.329],df=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);on.define({[Ta]:{primaries:hf,whitePoint:ff,transfer:Hc,toXYZ:df,fromXYZ:pf,luminanceCoefficients:uf,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:hf,whitePoint:ff,transfer:vn,toXYZ:df,fromXYZ:pf,luminanceCoefficients:uf,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}});var Wr,Ph=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Wr===void 0&&(Wr=dc("canvas")),Wr.width=t.width,Wr.height=t.height;let n=Wr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Wr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=dc("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vs(e[n]/255)*255):e[n]=Vs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xm=0,pc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Bs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pl(s[a].image)):r.push(pl(s[a]))}else r=pl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function pl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ph.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vm=0,Pi=class i extends rr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Rr,s=Rr,r=ys,a=Ir,o=as,c=Hs,l=i.DEFAULT_ANISOTROPY,u=tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Bs(),this.name="",this.source=new pc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case no:t.x=t.x-Math.floor(t.x);break;case Rr:t.x=t.x<0?0:1;break;case eh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case no:t.y=t.y-Math.floor(t.y);break;case Rr:t.y=t.y<0?0:1;break;case eh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pi.DEFAULT_IMAGE=null;Pi.DEFAULT_MAPPING=dd;Pi.DEFAULT_ANISOTROPY=1;var Nn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],v=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(v+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,b=(f+1)/2,F=(p+1)/2,N=(u+h)/4,M=(d+y)/4,D=(v+m)/4;return w>b&&w>F?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=N/n,r=M/n):b>F?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=N/s,r=D/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=M/r,s=D/r),this.set(n,s,r,e),this}let R=Math.sqrt((m-v)*(m-v)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(R)<.001&&(R=1),this.x=(m-v)/R,this.y=(d-y)/R,this.z=(h-u)/R,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lh=class extends rr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Nn(0,0,t,e),this.scissorTest=!1,this.viewport=new Nn(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ys,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Pi(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new pc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gs=class extends Lh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},mc=class extends Pi{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ki,this.minFilter=ki,this.wrapR=Rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dh=class extends Pi{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ki,this.minFilter=ki,this.wrapR=Rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],v=r[a+2],y=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=h,t[e+1]=f,t[e+2]=v,t[e+3]=y;return}if(d!==y||c!==h||l!==f||u!==v){let m=1-o,p=c*h+l*f+u*v+d*y,R=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let F=Math.sqrt(w),N=Math.atan2(F,p*R);m=Math.sin(m*N)/F,o=Math.sin(o*N)/F}let b=o*R;if(c=c*m+h*b,l=l*m+f*b,u=u*m+v*b,d=d*m+y*b,m===1-o){let F=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=F,l*=F,u*=F,d*=F}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],v=r[a+3];return t[e]=o*v+u*d+c*f-l*h,t[e+1]=c*v+u*h+l*d-o*f,t[e+2]=l*v+u*f+o*h-c*d,t[e+3]=u*v-o*d-c*h-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),d=o(r/2),h=c(n/2),f=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=h*u*d+l*f*v,this._y=l*f*d-h*u*v,this._z=l*u*v+h*f*d,this._w=l*u*d-h*f*v;break;case"YXZ":this._x=h*u*d+l*f*v,this._y=l*f*d-h*u*v,this._z=l*u*v-h*f*d,this._w=l*u*d+h*f*v;break;case"ZXY":this._x=h*u*d-l*f*v,this._y=l*f*d+h*u*v,this._z=l*u*v+h*f*d,this._w=l*u*d-h*f*v;break;case"ZYX":this._x=h*u*d-l*f*v,this._y=l*f*d+h*u*v,this._z=l*u*v-h*f*d,this._w=l*u*d+h*f*v;break;case"YZX":this._x=h*u*d+l*f*v,this._y=l*f*d+h*u*v,this._z=l*u*v-h*f*d,this._w=l*u*d-h*f*v;break;case"XZY":this._x=h*u*d-l*f*v,this._y=l*f*d-h*u*v,this._z=l*u*v+h*f*d,this._w=l*u*d+h*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_i(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),d=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ml.copy(this).projectOnVector(t),this.sub(ml)}reflect(t){return this.sub(ml.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_i(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ml=new H,mf=new Fn,Ws=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(is.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(is.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=is.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,is):is.fromBufferAttribute(r,a),is.applyMatrix4(t.matrixWorld),this.expandByPoint(is);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Io.copy(n.boundingBox)),Io.applyMatrix4(t.matrixWorld),this.union(Io)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,is),is.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Va),Po.subVectors(this.max,Va),Xr.subVectors(t.a,Va),qr.subVectors(t.b,Va),Yr.subVectors(t.c,Va),Zs.subVectors(qr,Xr),Ks.subVectors(Yr,qr),yr.subVectors(Xr,Yr);let e=[0,-Zs.z,Zs.y,0,-Ks.z,Ks.y,0,-yr.z,yr.y,Zs.z,0,-Zs.x,Ks.z,0,-Ks.x,yr.z,0,-yr.x,-Zs.y,Zs.x,0,-Ks.y,Ks.x,0,-yr.y,yr.x,0];return!gl(e,Xr,qr,Yr,Po)||(e=[1,0,0,0,1,0,0,0,1],!gl(e,Xr,qr,Yr,Po))?!1:(Lo.crossVectors(Zs,Ks),e=[Lo.x,Lo.y,Lo.z],gl(e,Xr,qr,Yr,Po))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,is).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(is).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ls),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ls=[new H,new H,new H,new H,new H,new H,new H,new H],is=new H,Io=new Ws,Xr=new H,qr=new H,Yr=new H,Zs=new H,Ks=new H,yr=new H,Va=new H,Po=new H,Lo=new H,Mr=new H;function gl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Mr.fromArray(i,r);let o=s.x*Math.abs(Mr.x)+s.y*Math.abs(Mr.y)+s.z*Math.abs(Mr.z),c=t.dot(Mr),l=e.dot(Mr),u=n.dot(Mr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var _m=new Ws,Ha=new H,xl=new H,ar=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_m.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ha.subVectors(t,this.center);let e=Ha.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ha,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ha.copy(t.center).add(xl)),this.expandByPoint(Ha.copy(t.center).sub(xl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ds=new H,vl=new H,Do=new H,Js=new H,_l=new H,Uo=new H,yl=new H,gc=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ds)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ds.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ds.copy(this.origin).addScaledVector(this.direction,e),Ds.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vl.copy(t).add(e).multiplyScalar(.5),Do.copy(e).sub(t).normalize(),Js.copy(this.origin).sub(vl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Do),o=Js.dot(this.direction),c=-Js.dot(Do),l=Js.lengthSq(),u=Math.abs(1-a*a),d,h,f,v;if(u>0)if(d=a*c-o,h=a*o-c,v=r*u,d>=0)if(h>=-v)if(h<=v){let y=1/u;d*=y,h*=y,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-v?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=v?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(vl).addScaledVector(Do,h),f}intersectSphere(t,e){Ds.subVectors(t.center,this.origin);let n=Ds.dot(this.direction),s=Ds.dot(Ds)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,c=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,c=(t.min.z-h.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ds)!==null}intersectTriangle(t,e,n,s,r){_l.subVectors(e,t),Uo.subVectors(n,t),yl.crossVectors(_l,Uo);let a=this.direction.dot(yl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Js.subVectors(this.origin,t);let c=o*this.direction.dot(Uo.crossVectors(Js,Uo));if(c<0)return null;let l=o*this.direction.dot(_l.cross(Js));if(l<0||c+l>a)return null;let u=-o*Js.dot(yl);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pn=class i{constructor(t,e,n,s,r,a,o,c,l,u,d,h,f,v,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,u,d,h,f,v,y,m)}set(t,e,n,s,r,a,o,c,l,u,d,h,f,v,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=v,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Zr.setFromMatrixColumn(t,0).length(),r=1/Zr.setFromMatrixColumn(t,1).length(),a=1/Zr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,f=a*d,v=o*u,y=o*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=f+v*l,e[5]=h-y*l,e[9]=-o*c,e[2]=y-h*l,e[6]=v+f*l,e[10]=a*c}else if(t.order==="YXZ"){let h=c*u,f=c*d,v=l*u,y=l*d;e[0]=h+y*o,e[4]=v*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-v,e[6]=y+h*o,e[10]=a*c}else if(t.order==="ZXY"){let h=c*u,f=c*d,v=l*u,y=l*d;e[0]=h-y*o,e[4]=-a*d,e[8]=v+f*o,e[1]=f+v*o,e[5]=a*u,e[9]=y-h*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let h=a*u,f=a*d,v=o*u,y=o*d;e[0]=c*u,e[4]=v*l-f,e[8]=h*l+y,e[1]=c*d,e[5]=y*l+h,e[9]=f*l-v,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let h=a*c,f=a*l,v=o*c,y=o*l;e[0]=c*u,e[4]=y-h*d,e[8]=v*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=f*d+v,e[10]=h-y*d}else if(t.order==="XZY"){let h=a*c,f=a*l,v=o*c,y=o*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=h*d+y,e[5]=a*u,e[9]=f*d-v,e[2]=v*d-f,e[6]=o*u,e[10]=y*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ym,t,Mm)}lookAt(t,e,n){let s=this.elements;return zi.subVectors(t,e),zi.lengthSq()===0&&(zi.z=1),zi.normalize(),$s.crossVectors(n,zi),$s.lengthSq()===0&&(Math.abs(n.z)===1?zi.x+=1e-4:zi.z+=1e-4,zi.normalize(),$s.crossVectors(n,zi)),$s.normalize(),No.crossVectors(zi,$s),s[0]=$s.x,s[4]=No.x,s[8]=zi.x,s[1]=$s.y,s[5]=No.y,s[9]=zi.y,s[2]=$s.z,s[6]=No.z,s[10]=zi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],v=n[2],y=n[6],m=n[10],p=n[14],R=n[3],w=n[7],b=n[11],F=n[15],N=s[0],M=s[4],D=s[8],C=s[12],T=s[1],k=s[5],tt=s[9],Z=s[13],st=s[2],St=s[6],nt=s[10],zt=s[14],it=s[3],qt=s[7],he=s[11],pe=s[15];return r[0]=a*N+o*T+c*st+l*it,r[4]=a*M+o*k+c*St+l*qt,r[8]=a*D+o*tt+c*nt+l*he,r[12]=a*C+o*Z+c*zt+l*pe,r[1]=u*N+d*T+h*st+f*it,r[5]=u*M+d*k+h*St+f*qt,r[9]=u*D+d*tt+h*nt+f*he,r[13]=u*C+d*Z+h*zt+f*pe,r[2]=v*N+y*T+m*st+p*it,r[6]=v*M+y*k+m*St+p*qt,r[10]=v*D+y*tt+m*nt+p*he,r[14]=v*C+y*Z+m*zt+p*pe,r[3]=R*N+w*T+b*st+F*it,r[7]=R*M+w*k+b*St+F*qt,r[11]=R*D+w*tt+b*nt+F*he,r[15]=R*C+w*Z+b*zt+F*pe,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],d=t[6],h=t[10],f=t[14],v=t[3],y=t[7],m=t[11],p=t[15];return v*(+r*c*d-s*l*d-r*o*h+n*l*h+s*o*f-n*c*f)+y*(+e*c*f-e*l*h+r*a*h-s*a*f+s*l*u-r*c*u)+m*(+e*l*d-e*o*f-r*a*d+n*a*f+r*o*u-n*l*u)+p*(-s*o*u-e*c*d+e*o*h+s*a*d-n*a*h+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=t[9],h=t[10],f=t[11],v=t[12],y=t[13],m=t[14],p=t[15],R=d*m*l-y*h*l+y*c*f-o*m*f-d*c*p+o*h*p,w=v*h*l-u*m*l-v*c*f+a*m*f+u*c*p-a*h*p,b=u*y*l-v*d*l+v*o*f-a*y*f-u*o*p+a*d*p,F=v*d*c-u*y*c-v*o*h+a*y*h+u*o*m-a*d*m,N=e*R+n*w+s*b+r*F;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/N;return t[0]=R*M,t[1]=(y*h*r-d*m*r-y*s*f+n*m*f+d*s*p-n*h*p)*M,t[2]=(o*m*r-y*c*r+y*s*l-n*m*l-o*s*p+n*c*p)*M,t[3]=(d*c*r-o*h*r-d*s*l+n*h*l+o*s*f-n*c*f)*M,t[4]=w*M,t[5]=(u*m*r-v*h*r+v*s*f-e*m*f-u*s*p+e*h*p)*M,t[6]=(v*c*r-a*m*r-v*s*l+e*m*l+a*s*p-e*c*p)*M,t[7]=(a*h*r-u*c*r+u*s*l-e*h*l-a*s*f+e*c*f)*M,t[8]=b*M,t[9]=(v*d*r-u*y*r-v*n*f+e*y*f+u*n*p-e*d*p)*M,t[10]=(a*y*r-v*o*r+v*n*l-e*y*l-a*n*p+e*o*p)*M,t[11]=(u*o*r-a*d*r-u*n*l+e*d*l+a*n*f-e*o*f)*M,t[12]=F*M,t[13]=(u*y*s-v*d*s+v*n*h-e*y*h-u*n*m+e*d*m)*M,t[14]=(v*o*s-a*y*s-v*n*c+e*y*c+a*n*m-e*o*m)*M,t[15]=(a*d*s-u*o*s+u*n*c-e*d*c-a*n*h+e*o*h)*M,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,d=o+o,h=r*l,f=r*u,v=r*d,y=a*u,m=a*d,p=o*d,R=c*l,w=c*u,b=c*d,F=n.x,N=n.y,M=n.z;return s[0]=(1-(y+p))*F,s[1]=(f+b)*F,s[2]=(v-w)*F,s[3]=0,s[4]=(f-b)*N,s[5]=(1-(h+p))*N,s[6]=(m+R)*N,s[7]=0,s[8]=(v+w)*M,s[9]=(m-R)*M,s[10]=(1-(h+y))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Zr.set(s[0],s[1],s[2]).length(),a=Zr.set(s[4],s[5],s[6]).length(),o=Zr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ss.copy(this);let l=1/r,u=1/a,d=1/o;return ss.elements[0]*=l,ss.elements[1]*=l,ss.elements[2]*=l,ss.elements[4]*=u,ss.elements[5]*=u,ss.elements[6]*=u,ss.elements[8]*=d,ss.elements[9]*=d,ss.elements[10]*=d,e.setFromRotationMatrix(ss),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Os){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),h=(n+s)/(n-s),f,v;if(o===Os)f=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===fc)f=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Os){let c=this.elements,l=1/(e-t),u=1/(n-s),d=1/(a-r),h=(e+t)*l,f=(n+s)*u,v,y;if(o===Os)v=(a+r)*d,y=-2*d;else if(o===fc)v=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=y,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Zr=new H,ss=new pn,ym=new H(0,0,0),Mm=new H(1,1,1),$s=new H,No=new H,zi=new H,gf=new pn,xf=new Fn,Oi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(_i(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_i(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(_i(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_i(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(_i(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-_i(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xf.setFromEuler(this),this.setFromQuaternion(xf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var xc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bm=0,vf=new H,Kr=new Fn,Us=new pn,zo=new H,Ga=new H,Sm=new H,wm=new Fn,_f=new H(1,0,0),yf=new H(0,1,0),Mf=new H(0,0,1),bf={type:"added"},Tm={type:"removed"},Jr={type:"childadded",child:null},Ml={type:"childremoved",child:null},Bn=class i extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new Oi,n=new Fn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pn},normalMatrix:{value:new Ze}}),this.matrix=new pn,this.matrixWorld=new pn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Kr.setFromAxisAngle(t,e),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(t,e){return Kr.setFromAxisAngle(t,e),this.quaternion.premultiply(Kr),this}rotateX(t){return this.rotateOnAxis(_f,t)}rotateY(t){return this.rotateOnAxis(yf,t)}rotateZ(t){return this.rotateOnAxis(Mf,t)}translateOnAxis(t,e){return vf.copy(t).applyQuaternion(this.quaternion),this.position.add(vf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_f,t)}translateY(t){return this.translateOnAxis(yf,t)}translateZ(t){return this.translateOnAxis(Mf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Us.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zo.copy(t):zo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Us.lookAt(Ga,zo,this.up):Us.lookAt(zo,Ga,this.up),this.quaternion.setFromRotationMatrix(Us),s&&(Us.extractRotation(s.matrixWorld),Kr.setFromRotationMatrix(Us),this.quaternion.premultiply(Kr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bf),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tm),Ml.child=t,this.dispatchEvent(Ml),Ml.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Us.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Us.multiply(t.parent.matrixWorld)),t.applyMatrix4(Us),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bf),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,t,Sm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,wm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Bn.DEFAULT_UP=new H(0,1,0);Bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rs=new H,Ns=new H,bl=new H,zs=new H,$r=new H,jr=new H,Sf=new H,Sl=new H,wl=new H,Tl=new H,El=new Nn,Al=new Nn,Cl=new Nn,er=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),rs.subVectors(t,e),s.cross(rs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){rs.subVectors(s,e),Ns.subVectors(n,e),bl.subVectors(t,e);let a=rs.dot(rs),o=rs.dot(Ns),c=rs.dot(bl),l=Ns.dot(Ns),u=Ns.dot(bl),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(l*c-o*u)*h,v=(a*u-o*c)*h;return r.set(1-f-v,v,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,zs)===null?!1:zs.x>=0&&zs.y>=0&&zs.x+zs.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,zs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zs.x),c.addScaledVector(a,zs.y),c.addScaledVector(o,zs.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return El.setScalar(0),Al.setScalar(0),Cl.setScalar(0),El.fromBufferAttribute(t,e),Al.fromBufferAttribute(t,n),Cl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(El,r.x),a.addScaledVector(Al,r.y),a.addScaledVector(Cl,r.z),a}static isFrontFacing(t,e,n,s){return rs.subVectors(n,e),Ns.subVectors(t,e),rs.cross(Ns).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rs.subVectors(this.c,this.b),Ns.subVectors(this.a,this.b),rs.cross(Ns).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;$r.subVectors(s,n),jr.subVectors(r,n),Sl.subVectors(t,n);let c=$r.dot(Sl),l=jr.dot(Sl);if(c<=0&&l<=0)return e.copy(n);wl.subVectors(t,s);let u=$r.dot(wl),d=jr.dot(wl);if(u>=0&&d<=u)return e.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector($r,a);Tl.subVectors(t,r);let f=$r.dot(Tl),v=jr.dot(Tl);if(v>=0&&f<=v)return e.copy(r);let y=f*l-c*v;if(y<=0&&l>=0&&v<=0)return o=l/(l-v),e.copy(n).addScaledVector(jr,o);let m=u*v-f*d;if(m<=0&&d-u>=0&&f-v>=0)return Sf.subVectors(r,s),o=(d-u)/(d-u+(f-v)),e.copy(s).addScaledVector(Sf,o);let p=1/(m+y+h);return a=y*p,o=h*p,e.copy(n).addScaledVector($r,a).addScaledVector(jr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},js={h:0,s:0,l:0},Fo={h:0,s:0,l:0};function Rl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,on.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=on.workingColorSpace){return this.r=t,this.g=e,this.b=n,on.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=on.workingColorSpace){if(t=fm(t,1),e=_i(e,0,1),n=_i(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Rl(a,r,t+1/3),this.g=Rl(a,r,t),this.b=Rl(a,r,t-1/3)}return on.toWorkingColorSpace(this,s),this}setStyle(t,e=hi){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hi){let n=Ed[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}copyLinearToSRGB(t){return this.r=fa(t.r),this.g=fa(t.g),this.b=fa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hi){return on.fromWorkingColorSpace(vi.copy(this),t),Math.round(_i(vi.r*255,0,255))*65536+Math.round(_i(vi.g*255,0,255))*256+Math.round(_i(vi.b*255,0,255))}getHexString(t=hi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=on.workingColorSpace){on.fromWorkingColorSpace(vi.copy(this),e);let n=vi.r,s=vi.g,r=vi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=on.workingColorSpace){return on.fromWorkingColorSpace(vi.copy(this),e),t.r=vi.r,t.g=vi.g,t.b=vi.b,t}getStyle(t=hi){on.fromWorkingColorSpace(vi.copy(this),t);let e=vi.r,n=vi.g,s=vi.b;return t!==hi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(js),this.setHSL(js.h+t,js.s+e,js.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(js),t.getHSL(Fo);let n=fl(js.h,Fo.h,e),s=fl(js.s,Fo.s,e),r=fl(js.l,Fo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vi=new Ne;Ne.NAMES=Ed;var Em=0,Xs=class extends rr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Bs(),this.name="",this.blending=ha,this.side=sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wl,this.blendDst=Xl,this.blendEquation=Ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=pa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ha&&(n.blending=this.blending),this.side!==sr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wl&&(n.blendSrc=this.blendSrc),this.blendDst!==Xl&&(n.blendDst=this.blendDst),this.blendEquation!==Ar&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==of&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Li=class extends Xs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Xn=new H,ko=new ae,Tn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rh,this.updateRanges=[],this.gpuType=Ms,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ko.fromBufferAttribute(this,e),ko.applyMatrix3(t),this.setXY(e,ko.x,ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xn.fromBufferAttribute(this,e),Xn.applyMatrix3(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xn.fromBufferAttribute(this,e),Xn.applyMatrix4(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xn.fromBufferAttribute(this,e),Xn.applyNormalMatrix(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xn.fromBufferAttribute(this,e),Xn.transformDirection(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_s(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_n(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_s(e,this.array)),e}setX(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_s(e,this.array)),e}setY(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_s(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_s(e,this.array)),e}setW(t,e){return this.normalized&&(e=_n(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),s=_n(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),s=_n(s,this.array),r=_n(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rh&&(t.usage=this.usage),t}};var vc=class extends Tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _c=class extends Tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var cn=class extends Tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Am=0,Zi=new pn,Il=new Bn,Qr=new H,Fi=new Ws,Wa=new Ws,ii=new H,Pn=class i extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Td(t)?_c:vc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Zi.makeRotationFromQuaternion(t),this.applyMatrix4(Zi),this}rotateX(t){return Zi.makeRotationX(t),this.applyMatrix4(Zi),this}rotateY(t){return Zi.makeRotationY(t),this.applyMatrix4(Zi),this}rotateZ(t){return Zi.makeRotationZ(t),this.applyMatrix4(Zi),this}translate(t,e,n){return Zi.makeTranslation(t,e,n),this.applyMatrix4(Zi),this}scale(t,e,n){return Zi.makeScale(t,e,n),this.applyMatrix4(Zi),this}lookAt(t){return Il.lookAt(t),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new cn(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fi.setFromBufferAttribute(r),this.morphTargetsRelative?(ii.addVectors(this.boundingBox.min,Fi.min),this.boundingBox.expandByPoint(ii),ii.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(ii)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Fi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Wa.setFromBufferAttribute(o),this.morphTargetsRelative?(ii.addVectors(Fi.min,Wa.min),Fi.expandByPoint(ii),ii.addVectors(Fi.max,Wa.max),Fi.expandByPoint(ii)):(Fi.expandByPoint(Wa.min),Fi.expandByPoint(Wa.max))}Fi.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ii.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ii));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)ii.fromBufferAttribute(o,l),c&&(Qr.fromBufferAttribute(t,l),ii.add(Qr)),s=Math.max(s,n.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new H,c[D]=new H;let l=new H,u=new H,d=new H,h=new ae,f=new ae,v=new ae,y=new H,m=new H;function p(D,C,T){l.fromBufferAttribute(n,D),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,T),h.fromBufferAttribute(r,D),f.fromBufferAttribute(r,C),v.fromBufferAttribute(r,T),u.sub(l),d.sub(l),f.sub(h),v.sub(h);let k=1/(f.x*v.y-v.x*f.y);isFinite(k)&&(y.copy(u).multiplyScalar(v.y).addScaledVector(d,-f.y).multiplyScalar(k),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-v.x).multiplyScalar(k),o[D].add(y),o[C].add(y),o[T].add(y),c[D].add(m),c[C].add(m),c[T].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let D=0,C=R.length;D<C;++D){let T=R[D],k=T.start,tt=T.count;for(let Z=k,st=k+tt;Z<st;Z+=3)p(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let w=new H,b=new H,F=new H,N=new H;function M(D){F.fromBufferAttribute(s,D),N.copy(F);let C=o[D];w.copy(C),w.sub(F.multiplyScalar(F.dot(C))).normalize(),b.crossVectors(N,C);let k=b.dot(c[D])<0?-1:1;a.setXYZW(D,w.x,w.y,w.z,k)}for(let D=0,C=R.length;D<C;++D){let T=R[D],k=T.start,tt=T.count;for(let Z=k,st=k+tt;Z<st;Z+=3)M(t.getX(Z+0)),M(t.getX(Z+1)),M(t.getX(Z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new H,r=new H,a=new H,o=new H,c=new H,l=new H,u=new H,d=new H;if(t)for(let h=0,f=t.count;h<f;h+=3){let v=t.getX(h+0),y=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ii.fromBufferAttribute(t,e),ii.normalize(),t.setXYZ(e,ii.x,ii.y,ii.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u),f=0,v=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?f=c[y]*o.data.stride+o.offset:f=c[y]*u;for(let p=0;p<u;p++)h[v++]=l[f++]}return new Tn(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=t(h,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wf=new pn,br=new gc,Oo=new ar,Tf=new H,Bo=new H,Vo=new H,Ho=new H,Pl=new H,Go=new H,Ef=new H,Wo=new H,zn=class extends Bn{constructor(t=new Pn,e=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Go.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(Pl.fromBufferAttribute(d,t),a?Go.addScaledVector(Pl,u):Go.addScaledVector(Pl.sub(e),u))}e.add(Go)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(r),br.copy(t.ray).recast(t.near),!(Oo.containsPoint(br.origin)===!1&&(br.intersectSphere(Oo,Tf)===null||br.origin.distanceToSquared(Tf)>(t.far-t.near)**2))&&(wf.copy(r).invert(),br.copy(t.ray).applyMatrix4(wf),!(n.boundingBox!==null&&br.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,br)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=h.length;v<y;v++){let m=h[v],p=a[m.materialIndex],R=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=R,F=w;b<F;b+=3){let N=o.getX(b),M=o.getX(b+1),D=o.getX(b+2);s=Xo(this,p,t,n,l,u,d,N,M,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=v,p=y;m<p;m+=3){let R=o.getX(m),w=o.getX(m+1),b=o.getX(m+2);s=Xo(this,a,t,n,l,u,d,R,w,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,y=h.length;v<y;v++){let m=h[v],p=a[m.materialIndex],R=Math.max(m.start,f.start),w=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let b=R,F=w;b<F;b+=3){let N=b,M=b+1,D=b+2;s=Xo(this,p,t,n,l,u,d,N,M,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=v,p=y;m<p;m+=3){let R=m,w=m+1,b=m+2;s=Xo(this,a,t,n,l,u,d,R,w,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Cm(i,t,e,n,s,r,a,o){let c;if(t.side===ri?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===sr,o),c===null)return null;Wo.copy(o),Wo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Wo);return l<e.near||l>e.far?null:{distance:l,point:Wo.clone(),object:i}}function Xo(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Bo),i.getVertexPosition(c,Vo),i.getVertexPosition(l,Ho);let u=Cm(i,t,e,n,Bo,Vo,Ho,Ef);if(u){let d=new H;er.getBarycoord(Ef,Bo,Vo,Ho,d),s&&(u.uv=er.getInterpolatedAttribute(s,o,c,l,d,new ae)),r&&(u.uv1=er.getInterpolatedAttribute(r,o,c,l,d,new ae)),a&&(u.normal=er.getInterpolatedAttribute(a,o,c,l,d,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new H,materialIndex:0};er.getNormal(Bo,Vo,Ho,h.normal),u.face=h,u.barycoord=d}return u}var or=class i extends Pn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],h=0,f=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new cn(l,3)),this.setAttribute("normal",new cn(u,3)),this.setAttribute("uv",new cn(d,2));function v(y,m,p,R,w,b,F,N,M,D,C){let T=b/M,k=F/D,tt=b/2,Z=F/2,st=N/2,St=M+1,nt=D+1,zt=0,it=0,qt=new H;for(let he=0;he<nt;he++){let pe=he*k-Z;for(let Le=0;Le<St;Le++){let Be=Le*T-tt;qt[y]=Be*R,qt[m]=pe*w,qt[p]=st,l.push(qt.x,qt.y,qt.z),qt[y]=0,qt[m]=0,qt[p]=N>0?1:-1,u.push(qt.x,qt.y,qt.z),d.push(Le/M),d.push(1-he/D),zt+=1}}for(let he=0;he<D;he++)for(let pe=0;pe<M;pe++){let Le=h+pe+St*he,Be=h+pe+St*(he+1),yt=h+(pe+1)+St*(he+1),Rt=h+(pe+1)+St*he;c.push(Le,Be,Rt),c.push(Be,yt,Rt),it+=6}o.addGroup(f,it,C),f+=it,h+=zt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _a(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ti(i){let t={};for(let e=0;e<i.length;e++){let n=_a(i[e]);for(let s in n)t[s]=n[s]}return t}function Rm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ad(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:on.workingColorSpace}var Im={clone:_a,merge:Ti},Pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Di=class extends Xs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pm,this.fragmentShader=Lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_a(t.uniforms),this.uniformsGroups=Rm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},yc=class extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pn,this.projectionMatrix=new pn,this.projectionMatrixInverse=new pn,this.coordinateSystem=Os}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qs=new H,Af=new ae,Cf=new ae,si=class extends yc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ih*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ul*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ih*2*Math.atan(Math.tan(ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qs.x,Qs.y).multiplyScalar(-t/Qs.z),Qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qs.x,Qs.y).multiplyScalar(-t/Qs.z)}getViewSize(t,e){return this.getViewBounds(t,Af,Cf),e.subVectors(Cf,Af)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ul*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ta=-90,ea=1,Uh=class extends Bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new si(ta,ea,t,e);s.layers=this.layers,this.add(s);let r=new si(ta,ea,t,e);r.layers=this.layers,this.add(r);let a=new si(ta,ea,t,e);a.layers=this.layers,this.add(a);let o=new si(ta,ea,t,e);o.layers=this.layers,this.add(o);let c=new si(ta,ea,t,e);c.layers=this.layers,this.add(c);let l=new si(ta,ea,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Os)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===fc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Mc=class extends Pi{constructor(t,e,n,s,r,a,o,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:ma,super(t,e,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nh=class extends Gs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Mc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ys}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new or(5,5,5),r=new Di({name:"CubemapFromEquirect",uniforms:_a(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ri,blending:nr});r.uniforms.tEquirect.value=e;let a=new zn(s,r),o=e.minFilter;return e.minFilter===Ir&&(e.minFilter=ys),new Uh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ll=new H,Dm=new H,Um=new Ze,ks=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ll.subVectors(n,e).cross(Dm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ll),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Um.getNormalMatrix(t),s=this.coplanarPoint(Ll).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Sr=new ar,qo=new H,so=class{constructor(t=new ks,e=new ks,n=new ks,s=new ks,r=new ks,a=new ks){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Os){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],u=s[5],d=s[6],h=s[7],f=s[8],v=s[9],y=s[10],m=s[11],p=s[12],R=s[13],w=s[14],b=s[15];if(n[0].setComponents(c-r,h-l,m-f,b-p).normalize(),n[1].setComponents(c+r,h+l,m+f,b+p).normalize(),n[2].setComponents(c+a,h+u,m+v,b+R).normalize(),n[3].setComponents(c-a,h-u,m-v,b-R).normalize(),n[4].setComponents(c-o,h-d,m-y,b-w).normalize(),e===Os)n[5].setComponents(c+o,h+d,m+y,b+w).normalize();else if(e===fc)n[5].setComponents(o,d,y,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Sr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Sr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Sr)}intersectsSprite(t){return Sr.center.set(0,0,0),Sr.radius=.7071067811865476,Sr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Sr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(qo.x=s.normal.x>0?t.max.x:t.min.x,qo.y=s.normal.y>0?t.max.y:t.min.y,qo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Cd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Nm(i){let t=new WeakMap;function e(o,c){let l=o.array,u=o.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,u);else{d.sort((f,v)=>f.start-v.start);let h=0;for(let f=1;f<d.length;f++){let v=d[h],y=d[f];y.start<=v.start+v.count+1?v.count=Math.max(v.count,y.start+y.count-v.start):(++h,d[h]=y)}d.length=h+1;for(let f=0,v=d.length;f<v;f++){let y=d[f];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var os=class i extends Pn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,d=t/o,h=e/c,f=[],v=[],y=[],m=[];for(let p=0;p<u;p++){let R=p*h-a;for(let w=0;w<l;w++){let b=w*d-r;v.push(b,-R,0),y.push(0,0,1),m.push(w/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let R=0;R<o;R++){let w=R+l*p,b=R+l*(p+1),F=R+1+l*(p+1),N=R+1+l*p;f.push(w,b,N),f.push(b,F,N)}this.setIndex(f),this.setAttribute("position",new cn(v,3)),this.setAttribute("normal",new cn(y,3)),this.setAttribute("uv",new cn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fm=`#ifdef USE_ALPHAHASH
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
#endif`,km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hm=`#ifdef USE_AOMAP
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
#endif`,Gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wm=`#ifdef USE_BATCHING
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
#endif`,Xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Km=`#ifdef USE_IRIDESCENCE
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
#endif`,Jm=`#ifdef USE_BUMPMAP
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,r0=`#define PI 3.141592653589793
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
} // validated`,a0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,o0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f0="gl_FragColor = linearToOutputTexel( gl_FragColor );",d0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S0=`#ifdef USE_GRADIENTMAP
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
}`,w0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A0=`uniform bool receiveShadow;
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
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,R0=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,P0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D0=`PhysicalMaterial material;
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
#endif`,U0=`struct PhysicalMaterial {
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
}`,N0=`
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X0=`#if defined( USE_POINTS_UV )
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
#endif`,q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,J0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`#ifdef USE_MORPHTARGETS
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
#endif`,j0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sg=`#ifdef USE_NORMALMAP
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
#endif`,rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_g=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yg=`float getShadowMask() {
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
}`,Mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,Sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Ig=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zg=`uniform sampler2D t2D;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`#include <common>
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
}`,Hg=`#if DEPTH_PACKING == 3200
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
}`,Gg=`#define DISTANCE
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
}`,Wg=`#define DISTANCE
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`uniform float scale;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,Jg=`uniform vec3 diffuse;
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
}`,$g=`#define LAMBERT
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
}`,jg=`#define LAMBERT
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
}`,Qg=`#define MATCAP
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
}`,t1=`#define MATCAP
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
}`,e1=`#define NORMAL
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
}`,n1=`#define NORMAL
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
}`,i1=`#define PHONG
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
}`,s1=`#define PHONG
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
}`,r1=`#define STANDARD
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
}`,a1=`#define STANDARD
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
}`,o1=`#define TOON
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
}`,c1=`#define TOON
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
}`,l1=`uniform float size;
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
}`,h1=`uniform vec3 diffuse;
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
}`,u1=`#include <common>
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
}`,f1=`uniform vec3 color;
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
}`,d1=`uniform float rotation;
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
}`,p1=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:zm,alphahash_pars_fragment:Fm,alphamap_fragment:km,alphamap_pars_fragment:Om,alphatest_fragment:Bm,alphatest_pars_fragment:Vm,aomap_fragment:Hm,aomap_pars_fragment:Gm,batching_pars_vertex:Wm,batching_vertex:Xm,begin_vertex:qm,beginnormal_vertex:Ym,bsdfs:Zm,iridescence_fragment:Km,bumpmap_pars_fragment:Jm,clipping_planes_fragment:$m,clipping_planes_pars_fragment:jm,clipping_planes_pars_vertex:Qm,clipping_planes_vertex:t0,color_fragment:e0,color_pars_fragment:n0,color_pars_vertex:i0,color_vertex:s0,common:r0,cube_uv_reflection_fragment:a0,defaultnormal_vertex:o0,displacementmap_pars_vertex:c0,displacementmap_vertex:l0,emissivemap_fragment:h0,emissivemap_pars_fragment:u0,colorspace_fragment:f0,colorspace_pars_fragment:d0,envmap_fragment:p0,envmap_common_pars_fragment:m0,envmap_pars_fragment:g0,envmap_pars_vertex:x0,envmap_physical_pars_fragment:C0,envmap_vertex:v0,fog_vertex:_0,fog_pars_vertex:y0,fog_fragment:M0,fog_pars_fragment:b0,gradientmap_pars_fragment:S0,lightmap_pars_fragment:w0,lights_lambert_fragment:T0,lights_lambert_pars_fragment:E0,lights_pars_begin:A0,lights_toon_fragment:R0,lights_toon_pars_fragment:I0,lights_phong_fragment:P0,lights_phong_pars_fragment:L0,lights_physical_fragment:D0,lights_physical_pars_fragment:U0,lights_fragment_begin:N0,lights_fragment_maps:z0,lights_fragment_end:F0,logdepthbuf_fragment:k0,logdepthbuf_pars_fragment:O0,logdepthbuf_pars_vertex:B0,logdepthbuf_vertex:V0,map_fragment:H0,map_pars_fragment:G0,map_particle_fragment:W0,map_particle_pars_fragment:X0,metalnessmap_fragment:q0,metalnessmap_pars_fragment:Y0,morphinstance_vertex:Z0,morphcolor_vertex:K0,morphnormal_vertex:J0,morphtarget_pars_vertex:$0,morphtarget_vertex:j0,normal_fragment_begin:Q0,normal_fragment_maps:tg,normal_pars_fragment:eg,normal_pars_vertex:ng,normal_vertex:ig,normalmap_pars_fragment:sg,clearcoat_normal_fragment_begin:rg,clearcoat_normal_fragment_maps:ag,clearcoat_pars_fragment:og,iridescence_pars_fragment:cg,opaque_fragment:lg,packing:hg,premultiplied_alpha_fragment:ug,project_vertex:fg,dithering_fragment:dg,dithering_pars_fragment:pg,roughnessmap_fragment:mg,roughnessmap_pars_fragment:gg,shadowmap_pars_fragment:xg,shadowmap_pars_vertex:vg,shadowmap_vertex:_g,shadowmask_pars_fragment:yg,skinbase_vertex:Mg,skinning_pars_vertex:bg,skinning_vertex:Sg,skinnormal_vertex:wg,specularmap_fragment:Tg,specularmap_pars_fragment:Eg,tonemapping_fragment:Ag,tonemapping_pars_fragment:Cg,transmission_fragment:Rg,transmission_pars_fragment:Ig,uv_pars_fragment:Pg,uv_pars_vertex:Lg,uv_vertex:Dg,worldpos_vertex:Ug,background_vert:Ng,background_frag:zg,backgroundCube_vert:Fg,backgroundCube_frag:kg,cube_vert:Og,cube_frag:Bg,depth_vert:Vg,depth_frag:Hg,distanceRGBA_vert:Gg,distanceRGBA_frag:Wg,equirect_vert:Xg,equirect_frag:qg,linedashed_vert:Yg,linedashed_frag:Zg,meshbasic_vert:Kg,meshbasic_frag:Jg,meshlambert_vert:$g,meshlambert_frag:jg,meshmatcap_vert:Qg,meshmatcap_frag:t1,meshnormal_vert:e1,meshnormal_frag:n1,meshphong_vert:i1,meshphong_frag:s1,meshphysical_vert:r1,meshphysical_frag:a1,meshtoon_vert:o1,meshtoon_frag:c1,points_vert:l1,points_frag:h1,shadow_vert:u1,shadow_frag:f1,sprite_vert:d1,sprite_frag:p1},fe={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},vs={basic:{uniforms:Ti([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Ti([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ne(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Ti([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Ti([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Ti([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ne(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Ti([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Ti([fe.points,fe.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Ti([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Ti([fe.common,fe.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Ti([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Ti([fe.sprite,fe.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Ti([fe.common,fe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Ti([fe.lights,fe.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};vs.physical={uniforms:Ti([vs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Yo={r:0,b:0,g:0},wr=new Oi,m1=new pn;function g1(i,t,e,n,s,r,a){let o=new Ne(0),c=r===!0?0:1,l,u,d=null,h=0,f=null;function v(R){let w=R.isScene===!0?R.background:null;return w&&w.isTexture&&(w=(R.backgroundBlurriness>0?e:t).get(w)),w}function y(R){let w=!1,b=v(R);b===null?p(o,c):b&&b.isColor&&(p(b,1),w=!0);let F=i.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,a):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(R,w){let b=v(w);b&&(b.isCubeTexture||b.mapping===Vc)?(u===void 0&&(u=new zn(new or(1,1,1),new Di({name:"BackgroundCubeMaterial",uniforms:_a(vs.backgroundCube.uniforms),vertexShader:vs.backgroundCube.vertexShader,fragmentShader:vs.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(F,N,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),wr.copy(w.backgroundRotation),wr.x*=-1,wr.y*=-1,wr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(m1.makeRotationFromEuler(wr)),u.material.toneMapped=on.getTransfer(b.colorSpace)!==vn,(d!==b||h!==b.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=b,h=b.version,f=i.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new zn(new os(2,2),new Di({name:"BackgroundMaterial",uniforms:_a(vs.background.uniforms),vertexShader:vs.background.vertexShader,fragmentShader:vs.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=on.getTransfer(b.colorSpace)!==vn,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||h!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=b,h=b.version,f=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function p(R,w){R.getRGB(Yo,Ad(i)),n.buffers.color.setClear(Yo.r,Yo.g,Yo.b,w,a)}return{getClearColor:function(){return o},setClearColor:function(R,w=1){o.set(R),c=w,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(R){c=R,p(o,c)},render:y,addToRenderList:m}}function x1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(T,k,tt,Z,st){let St=!1,nt=d(Z,tt,k);r!==nt&&(r=nt,l(r.object)),St=f(T,Z,tt,st),St&&v(T,Z,tt,st),st!==null&&t.update(st,i.ELEMENT_ARRAY_BUFFER),(St||a)&&(a=!1,b(T,k,tt,Z),st!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(st).buffer))}function c(){return i.createVertexArray()}function l(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function d(T,k,tt){let Z=tt.wireframe===!0,st=n[T.id];st===void 0&&(st={},n[T.id]=st);let St=st[k.id];St===void 0&&(St={},st[k.id]=St);let nt=St[Z];return nt===void 0&&(nt=h(c()),St[Z]=nt),nt}function h(T){let k=[],tt=[],Z=[];for(let st=0;st<e;st++)k[st]=0,tt[st]=0,Z[st]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:tt,attributeDivisors:Z,object:T,attributes:{},index:null}}function f(T,k,tt,Z){let st=r.attributes,St=k.attributes,nt=0,zt=tt.getAttributes();for(let it in zt)if(zt[it].location>=0){let he=st[it],pe=St[it];if(pe===void 0&&(it==="instanceMatrix"&&T.instanceMatrix&&(pe=T.instanceMatrix),it==="instanceColor"&&T.instanceColor&&(pe=T.instanceColor)),he===void 0||he.attribute!==pe||pe&&he.data!==pe.data)return!0;nt++}return r.attributesNum!==nt||r.index!==Z}function v(T,k,tt,Z){let st={},St=k.attributes,nt=0,zt=tt.getAttributes();for(let it in zt)if(zt[it].location>=0){let he=St[it];he===void 0&&(it==="instanceMatrix"&&T.instanceMatrix&&(he=T.instanceMatrix),it==="instanceColor"&&T.instanceColor&&(he=T.instanceColor));let pe={};pe.attribute=he,he&&he.data&&(pe.data=he.data),st[it]=pe,nt++}r.attributes=st,r.attributesNum=nt,r.index=Z}function y(){let T=r.newAttributes;for(let k=0,tt=T.length;k<tt;k++)T[k]=0}function m(T){p(T,0)}function p(T,k){let tt=r.newAttributes,Z=r.enabledAttributes,st=r.attributeDivisors;tt[T]=1,Z[T]===0&&(i.enableVertexAttribArray(T),Z[T]=1),st[T]!==k&&(i.vertexAttribDivisor(T,k),st[T]=k)}function R(){let T=r.newAttributes,k=r.enabledAttributes;for(let tt=0,Z=k.length;tt<Z;tt++)k[tt]!==T[tt]&&(i.disableVertexAttribArray(tt),k[tt]=0)}function w(T,k,tt,Z,st,St,nt){nt===!0?i.vertexAttribIPointer(T,k,tt,st,St):i.vertexAttribPointer(T,k,tt,Z,st,St)}function b(T,k,tt,Z){y();let st=Z.attributes,St=tt.getAttributes(),nt=k.defaultAttributeValues;for(let zt in St){let it=St[zt];if(it.location>=0){let qt=st[zt];if(qt===void 0&&(zt==="instanceMatrix"&&T.instanceMatrix&&(qt=T.instanceMatrix),zt==="instanceColor"&&T.instanceColor&&(qt=T.instanceColor)),qt!==void 0){let he=qt.normalized,pe=qt.itemSize,Le=t.get(qt);if(Le===void 0)continue;let Be=Le.buffer,yt=Le.type,Rt=Le.bytesPerElement,It=yt===i.INT||yt===i.UNSIGNED_INT||qt.gpuType===pu;if(qt.isInterleavedBufferAttribute){let Ct=qt.data,oe=Ct.stride,jt=qt.offset;if(Ct.isInstancedInterleavedBuffer){for(let Pe=0;Pe<it.locationSize;Pe++)p(it.location+Pe,Ct.meshPerAttribute);T.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let Pe=0;Pe<it.locationSize;Pe++)m(it.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,Be);for(let Pe=0;Pe<it.locationSize;Pe++)w(it.location+Pe,pe/it.locationSize,yt,he,oe*Rt,(jt+pe/it.locationSize*Pe)*Rt,It)}else{if(qt.isInstancedBufferAttribute){for(let Ct=0;Ct<it.locationSize;Ct++)p(it.location+Ct,qt.meshPerAttribute);T.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=qt.meshPerAttribute*qt.count)}else for(let Ct=0;Ct<it.locationSize;Ct++)m(it.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,Be);for(let Ct=0;Ct<it.locationSize;Ct++)w(it.location+Ct,pe/it.locationSize,yt,he,pe*Rt,pe/it.locationSize*Ct*Rt,It)}}else if(nt!==void 0){let he=nt[zt];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(it.location,he);break;case 3:i.vertexAttrib3fv(it.location,he);break;case 4:i.vertexAttrib4fv(it.location,he);break;default:i.vertexAttrib1fv(it.location,he)}}}}R()}function F(){D();for(let T in n){let k=n[T];for(let tt in k){let Z=k[tt];for(let st in Z)u(Z[st].object),delete Z[st];delete k[tt]}delete n[T]}}function N(T){if(n[T.id]===void 0)return;let k=n[T.id];for(let tt in k){let Z=k[tt];for(let st in Z)u(Z[st].object),delete Z[st];delete k[tt]}delete n[T.id]}function M(T){for(let k in n){let tt=n[k];if(tt[T.id]===void 0)continue;let Z=tt[T.id];for(let st in Z)u(Z[st].object),delete Z[st];delete tt[T.id]}}function D(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:F,releaseStatesOfGeometry:N,releaseStatesOfProgram:M,initAttributes:y,enableAttribute:m,disableUnusedAttributes:R}}function v1(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function a(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function o(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let f=0;for(let v=0;v<d;v++)f+=u[v];e.update(f,n,1)}function c(l,u,d,h){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<l.length;v++)a(l[v],u[v],h[v]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,d);let v=0;for(let y=0;y<d;y++)v+=u[y]*h[y];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function _1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==as&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let D=M===mo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Hs&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Ms&&!D)}function c(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=v>0,N=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:R,maxVaryings:w,maxFragmentUniforms:b,vertexTextures:F,maxSamples:N}}function y1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ks,o=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let v=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||v===null||v.length===0||r&&!m)r?u(null):l();else{let R=r?0:n,w=R*4,b=p.clippingState||null;c.value=b,b=u(v,h,w,f);for(let F=0;F!==w;++F)b[F]=e[F];p.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=R}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,v){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=c.value,v!==!0||m===null){let p=f+y*4,R=h.matrixWorldInverse;o.getNormalMatrix(R),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,b=f;w!==y;++w,b+=4)a.copy(d[w]).applyMatrix4(R,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function M1(i){let t=new WeakMap;function e(a,o){return o===Ql?a.mapping=ma:o===th&&(a.mapping=ga),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ql||o===th)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Nh(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var bc=class extends yc{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ca=4,Rf=[.125,.215,.35,.446,.526,.582],Cr=20,Dl=new bc,If=new Ne,Ul=null,Nl=0,zl=0,Fl=!1,Er=(1+Math.sqrt(5))/2,na=1/Er,Pf=[new H(-Er,na,0),new H(Er,na,0),new H(-na,0,Er),new H(na,0,Er),new H(0,Er,-na),new H(0,Er,na),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],cr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ul=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),Fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ul,Nl,zl),this._renderer.xr.enabled=Fl,t.scissorTest=!1,Zo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ma||t.mapping===ga?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ul=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),Fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ys,minFilter:ys,generateMipmaps:!1,type:mo,format:as,colorSpace:Ta,depthBuffer:!1},s=Lf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b1(r)),this._blurMaterial=S1(r,t,e)}return s}_compileMaterial(t){let e=new zn(this._lodPlanes[0],t);this._renderer.compile(e,Dl)}_sceneToCubeUV(t,e,n,s){let o=new si(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(If),u.toneMapping=ir,u.autoClear=!1;let f=new Li({name:"PMREM.Background",side:ri,depthWrite:!1,depthTest:!1}),v=new zn(new or,f),y=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,y=!0):(f.color.copy(If),y=!0);for(let p=0;p<6;p++){let R=p%3;R===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):R===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let w=this._cubeSize;Zo(s,R*w,p>2?w:0,w,w),u.setRenderTarget(s),y&&u.render(v,o),u.render(t,o)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=h,u.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ma||t.mapping===ga;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Df());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new zn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Zo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Dl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Pf[(s-r-1)%Pf.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new zn(this._lodPlanes[s],l),h=l.uniforms,f=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Cr-1),y=r/v,m=isFinite(r)?1+Math.floor(u*y):Cr;m>Cr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Cr}`);let p=[],R=0;for(let M=0;M<Cr;++M){let D=M/y,C=Math.exp(-D*D/2);p.push(C),M===0?R+=C:M<m&&(R+=2*C)}for(let M=0;M<p.length;M++)p[M]=p[M]/R;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:w}=this;h.dTheta.value=v,h.mipInt.value=w-n;let b=this._sizeLods[s],F=3*b*(s>w-ca?s-w+ca:0),N=4*(this._cubeSize-b);Zo(e,F,N,3*b,2*b),c.setRenderTarget(e),c.render(d,Dl)}};function b1(i){let t=[],e=[],n=[],s=i,r=i-ca+1+Rf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-ca?c=Rf[a-i+ca-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,v=6,y=3,m=2,p=1,R=new Float32Array(y*v*f),w=new Float32Array(m*v*f),b=new Float32Array(p*v*f);for(let N=0;N<f;N++){let M=N%3*2/3-1,D=N>2?0:-1,C=[M,D,0,M+2/3,D,0,M+2/3,D+1,0,M,D,0,M+2/3,D+1,0,M,D+1,0];R.set(C,y*v*N),w.set(h,m*v*N);let T=[N,N,N,N,N,N];b.set(T,p*v*N)}let F=new Pn;F.setAttribute("position",new Tn(R,y)),F.setAttribute("uv",new Tn(w,m)),F.setAttribute("faceIndex",new Tn(b,p)),t.push(F),s>ca&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Lf(i,t,e){let n=new Gs(i,t,e);return n.texture.mapping=Vc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function S1(i,t,e){let n=new Float32Array(Cr),s=new H(0,1,0);return new Di({name:"SphericalGaussianBlur",defines:{n:Cr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Mu(),fragmentShader:`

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
		`,blending:nr,depthTest:!1,depthWrite:!1})}function Df(){return new Di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mu(),fragmentShader:`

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
		`,blending:nr,depthTest:!1,depthWrite:!1})}function Uf(){return new Di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:nr,depthTest:!1,depthWrite:!1})}function Mu(){return`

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
	`}function w1(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Ql||c===th,u=c===ma||c===ga;if(l||u){let d=t.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new cr(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return l&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new cr(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function T1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ja("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function E1(i,t,e,n){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let v in h.attributes)t.remove(h.attributes[v]);for(let v in h.morphAttributes){let y=h.morphAttributes[v];for(let m=0,p=y.length;m<p;m++)t.remove(y[m])}h.removeEventListener("dispose",a),delete s[h.id];let f=r.get(h);f&&(t.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function c(d){let h=d.attributes;for(let v in h)t.update(h[v],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let v in f){let y=f[v];for(let m=0,p=y.length;m<p;m++)t.update(y[m],i.ARRAY_BUFFER)}}function l(d){let h=[],f=d.index,v=d.attributes.position,y=0;if(f!==null){let R=f.array;y=f.version;for(let w=0,b=R.length;w<b;w+=3){let F=R[w+0],N=R[w+1],M=R[w+2];h.push(F,N,N,M,M,F)}}else if(v!==void 0){let R=v.array;y=v.version;for(let w=0,b=R.length/3-1;w<b;w+=3){let F=w+0,N=w+1,M=w+2;h.push(F,N,N,M,M,F)}}else return;let m=new(Td(h)?_c:vc)(h,1);m.version=y;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function A1(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,f){i.drawElements(n,f,r,h*a),e.update(f,n,1)}function l(h,f,v){v!==0&&(i.drawElementsInstanced(n,f,r,h*a,v),e.update(f,n,v))}function u(h,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,v);let m=0;for(let p=0;p<v;p++)m+=f[p];e.update(m,n,1)}function d(h,f,v,y){if(v===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/a,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,y,0,v);let p=0;for(let R=0;R<v;R++)p+=f[R]*y[R];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function C1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function R1(i,t,e){let n=new WeakMap,s=new Nn;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let C=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],w=0;f===!0&&(w=1),v===!0&&(w=2),y===!0&&(w=3);let b=o.attributes.position.count*w,F=1;b>t.maxTextureSize&&(F=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let N=new Float32Array(b*F*4*d),M=new mc(N,b,F,d);M.type=Ms,M.needsUpdate=!0;let D=w*4;for(let T=0;T<d;T++){let k=m[T],tt=p[T],Z=R[T],st=b*F*4*T;for(let St=0;St<k.count;St++){let nt=St*D;f===!0&&(s.fromBufferAttribute(k,St),N[st+nt+0]=s.x,N[st+nt+1]=s.y,N[st+nt+2]=s.z,N[st+nt+3]=0),v===!0&&(s.fromBufferAttribute(tt,St),N[st+nt+4]=s.x,N[st+nt+5]=s.y,N[st+nt+6]=s.z,N[st+nt+7]=0),y===!0&&(s.fromBufferAttribute(Z,St),N[st+nt+8]=s.x,N[st+nt+9]=s.y,N[st+nt+10]=s.z,N[st+nt+11]=Z.itemSize===4?s.w:1)}}h={count:d,texture:M,size:new ae(b,F)},n.set(o,h),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let v=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function I1(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Sc=class extends Pi{constructor(t,e,n,s,r,a,o,c,l,u=ua){if(u!==ua&&u!==va)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ua&&(n=Pr),n===void 0&&u===va&&(n=xa),super(null,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ki,this.minFilter=c!==void 0?c:ki,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Rd=new Pi,Nf=new Sc(1,1),Id=new mc,Pd=new Dh,Ld=new Mc,zf=[],Ff=[],kf=new Float32Array(16),Of=new Float32Array(9),Bf=new Float32Array(4);function Ea(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zf[s];if(r===void 0&&(r=new Float32Array(s),zf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Jn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Gc(i,t){let e=Ff[t];e===void 0&&(e=new Int32Array(t),Ff[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function P1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Jn(e,t))return;i.uniform2fv(this.addr,t),$n(e,t)}}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Jn(e,t))return;i.uniform3fv(this.addr,t),$n(e,t)}}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Jn(e,t))return;i.uniform4fv(this.addr,t),$n(e,t)}}function N1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Jn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$n(e,t)}else{if(Jn(e,n))return;Bf.set(n),i.uniformMatrix2fv(this.addr,!1,Bf),$n(e,n)}}function z1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Jn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$n(e,t)}else{if(Jn(e,n))return;Of.set(n),i.uniformMatrix3fv(this.addr,!1,Of),$n(e,n)}}function F1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Jn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$n(e,t)}else{if(Jn(e,n))return;kf.set(n),i.uniformMatrix4fv(this.addr,!1,kf),$n(e,n)}}function k1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function O1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Jn(e,t))return;i.uniform2iv(this.addr,t),$n(e,t)}}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Jn(e,t))return;i.uniform3iv(this.addr,t),$n(e,t)}}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Jn(e,t))return;i.uniform4iv(this.addr,t),$n(e,t)}}function H1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Jn(e,t))return;i.uniform2uiv(this.addr,t),$n(e,t)}}function W1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Jn(e,t))return;i.uniform3uiv(this.addr,t),$n(e,t)}}function X1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Jn(e,t))return;i.uniform4uiv(this.addr,t),$n(e,t)}}function q1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Nf.compareFunction=wd,r=Nf):r=Rd,e.setTexture2D(t||r,s)}function Y1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Pd,s)}function Z1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ld,s)}function K1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Id,s)}function J1(i){switch(i){case 5126:return P1;case 35664:return L1;case 35665:return D1;case 35666:return U1;case 35674:return N1;case 35675:return z1;case 35676:return F1;case 5124:case 35670:return k1;case 35667:case 35671:return O1;case 35668:case 35672:return B1;case 35669:case 35673:return V1;case 5125:return H1;case 36294:return G1;case 36295:return W1;case 36296:return X1;case 35678:case 36198:case 36298:case 36306:case 35682:return q1;case 35679:case 36299:case 36307:return Y1;case 35680:case 36300:case 36308:case 36293:return Z1;case 36289:case 36303:case 36311:case 36292:return K1}}function $1(i,t){i.uniform1fv(this.addr,t)}function j1(i,t){let e=Ea(t,this.size,2);i.uniform2fv(this.addr,e)}function Q1(i,t){let e=Ea(t,this.size,3);i.uniform3fv(this.addr,e)}function tx(i,t){let e=Ea(t,this.size,4);i.uniform4fv(this.addr,e)}function ex(i,t){let e=Ea(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function nx(i,t){let e=Ea(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ix(i,t){let e=Ea(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sx(i,t){i.uniform1iv(this.addr,t)}function rx(i,t){i.uniform2iv(this.addr,t)}function ax(i,t){i.uniform3iv(this.addr,t)}function ox(i,t){i.uniform4iv(this.addr,t)}function cx(i,t){i.uniform1uiv(this.addr,t)}function lx(i,t){i.uniform2uiv(this.addr,t)}function hx(i,t){i.uniform3uiv(this.addr,t)}function ux(i,t){i.uniform4uiv(this.addr,t)}function fx(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);Jn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Rd,r[a])}function dx(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);Jn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Pd,r[a])}function px(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);Jn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ld,r[a])}function mx(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);Jn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Id,r[a])}function gx(i){switch(i){case 5126:return $1;case 35664:return j1;case 35665:return Q1;case 35666:return tx;case 35674:return ex;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return sx;case 35667:case 35671:return rx;case 35668:case 35672:return ax;case 35669:case 35673:return ox;case 5125:return cx;case 36294:return lx;case 36295:return hx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return dx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}var zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=J1(e.type)}},Fh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gx(e.type)}},kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},kl=/(\w+)(\])?(\[|\.)?/g;function Vf(i,t){i.seq.push(t),i.map[t.id]=t}function xx(i,t,e){let n=i.name,s=n.length;for(kl.lastIndex=0;;){let r=kl.exec(n),a=kl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Vf(e,l===void 0?new zh(o,i,t):new Fh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new kh(o),Vf(e,d)),e=d}}}var da=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);xx(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Hf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var vx=37297,_x=0;function yx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Gf=new Ze;function Mx(i){on._getMatrix(Gf,on.workingColorSpace,i);let t=`mat3( ${Gf.elements.map(e=>e.toFixed(4))} )`;switch(on.getTransfer(i)){case Hc:return[t,"LinearTransferOETF"];case vn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+yx(i.getShaderSource(t),a)}else return s}function bx(i,t){let e=Mx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Sx(i,t){let e;switch(t){case Kp:e="Linear";break;case Jp:e="Reinhard";break;case $p:e="Cineon";break;case po:e="ACESFilmic";break;case Qp:e="AgX";break;case tm:e="Neutral";break;case jp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ko=new H;function wx(){on.getLuminanceCoefficients(Ko);let i=Ko.x.toFixed(4),t=Ko.y.toFixed(4),e=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function Ex(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ax(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function $a(i){return i!==""}function Xf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(i){return i.replace(Cx,Ix)}var Rx=new Map;function Ix(i,t){let e=je[t];if(e===void 0){let n=Rx.get(t);if(n!==void 0)e=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Oh(e)}var Px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(i){return i.replace(Px,Lx)}function Lx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Dx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ud?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Cp?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fs&&(t="SHADOWMAP_TYPE_VSM"),t}function Ux(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ma:case ga:t="ENVMAP_TYPE_CUBE";break;case Vc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Nx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ga&&(t="ENVMAP_MODE_REFRACTION"),t}function zx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case fd:t="ENVMAP_BLENDING_MULTIPLY";break;case Yp:t="ENVMAP_BLENDING_MIX";break;case Zp:t="ENVMAP_BLENDING_ADD";break}return t}function Fx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function kx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Dx(e),l=Ux(e),u=Nx(e),d=zx(e),h=Fx(e),f=Tx(e),v=Ex(r),y=s.createProgram(),m,p,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter($a).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter($a).join(`
`),p.length>0&&(p+=`
`)):(m=[Zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),p=[Zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ir?"#define TONE_MAPPING":"",e.toneMapping!==ir?je.tonemapping_pars_fragment:"",e.toneMapping!==ir?Sx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,bx("linearToOutputTexel",e.outputColorSpace),wx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($a).join(`
`)),a=Oh(a),a=Xf(a,e),a=qf(a,e),o=Oh(o),o=Xf(o,e),o=qf(o,e),a=Yf(a),o=Yf(o),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=R+m+a,b=R+p+o,F=Hf(s,s.VERTEX_SHADER,w),N=Hf(s,s.FRAGMENT_SHADER,b);s.attachShader(y,F),s.attachShader(y,N),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function M(k){if(i.debug.checkShaderErrors){let tt=s.getProgramInfoLog(y).trim(),Z=s.getShaderInfoLog(F).trim(),st=s.getShaderInfoLog(N).trim(),St=!0,nt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(St=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,F,N);else{let zt=Wf(s,F,"vertex"),it=Wf(s,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+tt+`
`+zt+`
`+it)}else tt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",tt):(Z===""||st==="")&&(nt=!1);nt&&(k.diagnostics={runnable:St,programLog:tt,vertexShader:{log:Z,prefix:m},fragmentShader:{log:st,prefix:p}})}s.deleteShader(F),s.deleteShader(N),D=new da(s,y),C=Ax(s,y)}let D;this.getUniforms=function(){return D===void 0&&M(this),D};let C;this.getAttributes=function(){return C===void 0&&M(this),C};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(y,vx)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_x++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=F,this.fragmentShader=N,this}var Ox=0,Bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vh(t),e.set(t,n)),n}},Vh=class{constructor(t){this.id=Ox++,this.code=t,this.usedTimes=0}};function Bx(i,t,e,n,s,r,a){let o=new xc,c=new Bh,l=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,f=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(C){return l.add(C),C===0?"uv":`uv${C}`}function m(C,T,k,tt,Z){let st=tt.fog,St=Z.geometry,nt=C.isMeshStandardMaterial?tt.environment:null,zt=(C.isMeshStandardMaterial?e:t).get(C.envMap||nt),it=zt&&zt.mapping===Vc?zt.image.height:null,qt=v[C.type];C.precision!==null&&(f=s.getMaxPrecision(C.precision),f!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",f,"instead."));let he=St.morphAttributes.position||St.morphAttributes.normal||St.morphAttributes.color,pe=he!==void 0?he.length:0,Le=0;St.morphAttributes.position!==void 0&&(Le=1),St.morphAttributes.normal!==void 0&&(Le=2),St.morphAttributes.color!==void 0&&(Le=3);let Be,yt,Rt,It;if(qt){let Ce=vs[qt];Be=Ce.vertexShader,yt=Ce.fragmentShader}else Be=C.vertexShader,yt=C.fragmentShader,c.update(C),Rt=c.getVertexShaderID(C),It=c.getFragmentShaderID(C);let Ct=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),jt=Z.isInstancedMesh===!0,Pe=Z.isBatchedMesh===!0,ke=!!C.map,G=!!C.matcap,Xt=!!zt,U=!!C.aoMap,at=!!C.lightMap,et=!!C.bumpMap,q=!!C.normalMap,V=!!C.displacementMap,Ht=!!C.emissiveMap,Pt=!!C.metalnessMap,L=!!C.roughnessMap,E=C.anisotropy>0,K=C.clearcoat>0,ut=C.dispersion>0,At=C.iridescence>0,Mt=C.sheen>0,me=C.transmission>0,Lt=E&&!!C.anisotropyMap,Yt=K&&!!C.clearcoatMap,Te=K&&!!C.clearcoatNormalMap,Dt=K&&!!C.clearcoatRoughnessMap,Qt=At&&!!C.iridescenceMap,Ee=At&&!!C.iridescenceThicknessMap,be=Mt&&!!C.sheenColorMap,ee=Mt&&!!C.sheenRoughnessMap,Ae=!!C.specularMap,We=!!C.specularColorMap,tn=!!C.specularIntensityMap,Y=me&&!!C.transmissionMap,ne=me&&!!C.thicknessMap,xt=!!C.gradientMap,Et=!!C.alphaMap,ce=C.alphaTest>0,le=!!C.alphaHash,Oe=!!C.extensions,hn=ir;C.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(hn=i.toneMapping);let en={shaderID:qt,shaderType:C.type,shaderName:C.name,vertexShader:Be,fragmentShader:yt,defines:C.defines,customVertexShaderID:Rt,customFragmentShaderID:It,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:f,batching:Pe,batchingColor:Pe&&Z._colorsTexture!==null,instancing:jt,instancingColor:jt&&Z.instanceColor!==null,instancingMorph:jt&&Z.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Ta,alphaToCoverage:!!C.alphaToCoverage,map:ke,matcap:G,envMap:Xt,envMapMode:Xt&&zt.mapping,envMapCubeUVHeight:it,aoMap:U,lightMap:at,bumpMap:et,normalMap:q,displacementMap:h&&V,emissiveMap:Ht,normalMapObjectSpace:q&&C.normalMapType===sm,normalMapTangentSpace:q&&C.normalMapType===Sd,metalnessMap:Pt,roughnessMap:L,anisotropy:E,anisotropyMap:Lt,clearcoat:K,clearcoatMap:Yt,clearcoatNormalMap:Te,clearcoatRoughnessMap:Dt,dispersion:ut,iridescence:At,iridescenceMap:Qt,iridescenceThicknessMap:Ee,sheen:Mt,sheenColorMap:be,sheenRoughnessMap:ee,specularMap:Ae,specularColorMap:We,specularIntensityMap:tn,transmission:me,transmissionMap:Y,thicknessMap:ne,gradientMap:xt,opaque:C.transparent===!1&&C.blending===ha&&C.alphaToCoverage===!1,alphaMap:Et,alphaTest:ce,alphaHash:le,combine:C.combine,mapUv:ke&&y(C.map.channel),aoMapUv:U&&y(C.aoMap.channel),lightMapUv:at&&y(C.lightMap.channel),bumpMapUv:et&&y(C.bumpMap.channel),normalMapUv:q&&y(C.normalMap.channel),displacementMapUv:V&&y(C.displacementMap.channel),emissiveMapUv:Ht&&y(C.emissiveMap.channel),metalnessMapUv:Pt&&y(C.metalnessMap.channel),roughnessMapUv:L&&y(C.roughnessMap.channel),anisotropyMapUv:Lt&&y(C.anisotropyMap.channel),clearcoatMapUv:Yt&&y(C.clearcoatMap.channel),clearcoatNormalMapUv:Te&&y(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&y(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Qt&&y(C.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&y(C.iridescenceThicknessMap.channel),sheenColorMapUv:be&&y(C.sheenColorMap.channel),sheenRoughnessMapUv:ee&&y(C.sheenRoughnessMap.channel),specularMapUv:Ae&&y(C.specularMap.channel),specularColorMapUv:We&&y(C.specularColorMap.channel),specularIntensityMapUv:tn&&y(C.specularIntensityMap.channel),transmissionMapUv:Y&&y(C.transmissionMap.channel),thicknessMapUv:ne&&y(C.thicknessMap.channel),alphaMapUv:Et&&y(C.alphaMap.channel),vertexTangents:!!St.attributes.tangent&&(q||E),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!St.attributes.color&&St.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!St.attributes.uv&&(ke||Et),fog:!!st,useFog:C.fog===!0,fogExp2:!!st&&st.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:oe,skinning:Z.isSkinnedMesh===!0,morphTargets:St.morphAttributes.position!==void 0,morphNormals:St.morphAttributes.normal!==void 0,morphColors:St.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Le,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:hn,decodeVideoTexture:ke&&C.map.isVideoTexture===!0&&on.getTransfer(C.map.colorSpace)===vn,decodeVideoTextureEmissive:Ht&&C.emissiveMap.isVideoTexture===!0&&on.getTransfer(C.emissiveMap.colorSpace)===vn,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Ei,flipSided:C.side===ri,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:Oe&&C.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&C.extensions.multiDraw===!0||Pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return en.vertexUv1s=l.has(1),en.vertexUv2s=l.has(2),en.vertexUv3s=l.has(3),l.clear(),en}function p(C){let T=[];if(C.shaderID?T.push(C.shaderID):(T.push(C.customVertexShaderID),T.push(C.customFragmentShaderID)),C.defines!==void 0)for(let k in C.defines)T.push(k),T.push(C.defines[k]);return C.isRawShaderMaterial===!1&&(R(T,C),w(T,C),T.push(i.outputColorSpace)),T.push(C.customProgramCacheKey),T.join()}function R(C,T){C.push(T.precision),C.push(T.outputColorSpace),C.push(T.envMapMode),C.push(T.envMapCubeUVHeight),C.push(T.mapUv),C.push(T.alphaMapUv),C.push(T.lightMapUv),C.push(T.aoMapUv),C.push(T.bumpMapUv),C.push(T.normalMapUv),C.push(T.displacementMapUv),C.push(T.emissiveMapUv),C.push(T.metalnessMapUv),C.push(T.roughnessMapUv),C.push(T.anisotropyMapUv),C.push(T.clearcoatMapUv),C.push(T.clearcoatNormalMapUv),C.push(T.clearcoatRoughnessMapUv),C.push(T.iridescenceMapUv),C.push(T.iridescenceThicknessMapUv),C.push(T.sheenColorMapUv),C.push(T.sheenRoughnessMapUv),C.push(T.specularMapUv),C.push(T.specularColorMapUv),C.push(T.specularIntensityMapUv),C.push(T.transmissionMapUv),C.push(T.thicknessMapUv),C.push(T.combine),C.push(T.fogExp2),C.push(T.sizeAttenuation),C.push(T.morphTargetsCount),C.push(T.morphAttributeCount),C.push(T.numDirLights),C.push(T.numPointLights),C.push(T.numSpotLights),C.push(T.numSpotLightMaps),C.push(T.numHemiLights),C.push(T.numRectAreaLights),C.push(T.numDirLightShadows),C.push(T.numPointLightShadows),C.push(T.numSpotLightShadows),C.push(T.numSpotLightShadowsWithMaps),C.push(T.numLightProbes),C.push(T.shadowMapType),C.push(T.toneMapping),C.push(T.numClippingPlanes),C.push(T.numClipIntersection),C.push(T.depthPacking)}function w(C,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),C.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reverseDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),C.push(o.mask)}function b(C){let T=v[C.type],k;if(T){let tt=vs[T];k=Im.clone(tt.uniforms)}else k=C.uniforms;return k}function F(C,T){let k;for(let tt=0,Z=u.length;tt<Z;tt++){let st=u[tt];if(st.cacheKey===T){k=st,++k.usedTimes;break}}return k===void 0&&(k=new kx(i,T,C,r),u.push(k)),k}function N(C){if(--C.usedTimes===0){let T=u.indexOf(C);u[T]=u[u.length-1],u.pop(),C.destroy()}}function M(C){c.remove(C)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:F,releaseProgram:N,releaseShaderCache:M,programs:u,dispose:D}}function Vx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Hx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Kf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,h,f,v,y,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:v,renderOrder:d.renderOrder,z:y,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=v,p.renderOrder=d.renderOrder,p.z=y,p.group=m),t++,p}function o(d,h,f,v,y,m){let p=a(d,h,f,v,y,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(d,h,f,v,y,m){let p=a(d,h,f,v,y,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,h){e.length>1&&e.sort(d||Hx),n.length>1&&n.sort(h||Kf),s.length>1&&s.sort(h||Kf)}function u(){for(let d=t,h=i.length;d<h;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function Gx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Jf,i.set(n,[a])):s>=r.length?(a=new Jf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Wx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Ne};break;case"SpotLight":e={position:new H,direction:new H,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":e={color:new Ne,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function Xx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var qx=0;function Yx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Zx(i){let t=new Wx,e=Xx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let s=new H,r=new pn,a=new pn;function o(l){let u=0,d=0,h=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let f=0,v=0,y=0,m=0,p=0,R=0,w=0,b=0,F=0,N=0,M=0;l.sort(Yx);for(let C=0,T=l.length;C<T;C++){let k=l[C],tt=k.color,Z=k.intensity,st=k.distance,St=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)u+=tt.r*Z,d+=tt.g*Z,h+=tt.b*Z;else if(k.isLightProbe){for(let nt=0;nt<9;nt++)n.probe[nt].addScaledVector(k.sh.coefficients[nt],Z);M++}else if(k.isDirectionalLight){let nt=t.get(k);if(nt.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let zt=k.shadow,it=e.get(k);it.shadowIntensity=zt.intensity,it.shadowBias=zt.bias,it.shadowNormalBias=zt.normalBias,it.shadowRadius=zt.radius,it.shadowMapSize=zt.mapSize,n.directionalShadow[f]=it,n.directionalShadowMap[f]=St,n.directionalShadowMatrix[f]=k.shadow.matrix,R++}n.directional[f]=nt,f++}else if(k.isSpotLight){let nt=t.get(k);nt.position.setFromMatrixPosition(k.matrixWorld),nt.color.copy(tt).multiplyScalar(Z),nt.distance=st,nt.coneCos=Math.cos(k.angle),nt.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),nt.decay=k.decay,n.spot[y]=nt;let zt=k.shadow;if(k.map&&(n.spotLightMap[F]=k.map,F++,zt.updateMatrices(k),k.castShadow&&N++),n.spotLightMatrix[y]=zt.matrix,k.castShadow){let it=e.get(k);it.shadowIntensity=zt.intensity,it.shadowBias=zt.bias,it.shadowNormalBias=zt.normalBias,it.shadowRadius=zt.radius,it.shadowMapSize=zt.mapSize,n.spotShadow[y]=it,n.spotShadowMap[y]=St,b++}y++}else if(k.isRectAreaLight){let nt=t.get(k);nt.color.copy(tt).multiplyScalar(Z),nt.halfWidth.set(k.width*.5,0,0),nt.halfHeight.set(0,k.height*.5,0),n.rectArea[m]=nt,m++}else if(k.isPointLight){let nt=t.get(k);if(nt.color.copy(k.color).multiplyScalar(k.intensity),nt.distance=k.distance,nt.decay=k.decay,k.castShadow){let zt=k.shadow,it=e.get(k);it.shadowIntensity=zt.intensity,it.shadowBias=zt.bias,it.shadowNormalBias=zt.normalBias,it.shadowRadius=zt.radius,it.shadowMapSize=zt.mapSize,it.shadowCameraNear=zt.camera.near,it.shadowCameraFar=zt.camera.far,n.pointShadow[v]=it,n.pointShadowMap[v]=St,n.pointShadowMatrix[v]=k.shadow.matrix,w++}n.point[v]=nt,v++}else if(k.isHemisphereLight){let nt=t.get(k);nt.skyColor.copy(k.color).multiplyScalar(Z),nt.groundColor.copy(k.groundColor).multiplyScalar(Z),n.hemi[p]=nt,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let D=n.hash;(D.directionalLength!==f||D.pointLength!==v||D.spotLength!==y||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==R||D.numPointShadows!==w||D.numSpotShadows!==b||D.numSpotMaps!==F||D.numLightProbes!==M)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=m,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=b+F-N,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=M,D.directionalLength=f,D.pointLength=v,D.spotLength=y,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=R,D.numPointShadows=w,D.numSpotShadows=b,D.numSpotMaps=F,D.numLightProbes=M,n.version=qx++)}function c(l,u){let d=0,h=0,f=0,v=0,y=0,m=u.matrixWorldInverse;for(let p=0,R=l.length;p<R;p++){let w=l[p];if(w.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(w.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(w.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(w.isPointLight){let b=n.point[h];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),h++}else if(w.isHemisphereLight){let b=n.hemi[y];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(m),y++}}}return{setup:o,setupView:c,state:n}}function $f(i){let t=new Zx(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Kx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new $f(i),t.set(s,[o])):r>=a.length?(o=new $f(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Hh=class extends Xs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gh=class extends Xs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$x=`uniform sampler2D shadow_pass;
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
}`;function jx(i,t,e){let n=new so,s=new ae,r=new ae,a=new Nn,o=new Hh({depthPacking:im}),c=new Gh,l={},u=e.maxTextureSize,d={[sr]:ri,[ri]:sr,[Ei]:Ei},h=new Di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:Jx,fragmentShader:$x}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let v=new Pn;v.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new zn(v,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ud;let p=this.type;this.render=function(N,M,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||N.length===0)return;let C=i.getRenderTarget(),T=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),tt=i.state;tt.setBlending(nr),tt.buffers.color.setClear(1,1,1,1),tt.buffers.depth.setTest(!0),tt.setScissorTest(!1);let Z=p!==Fs&&this.type===Fs,st=p===Fs&&this.type!==Fs;for(let St=0,nt=N.length;St<nt;St++){let zt=N[St],it=zt.shadow;if(it===void 0){console.warn("THREE.WebGLShadowMap:",zt,"has no shadow.");continue}if(it.autoUpdate===!1&&it.needsUpdate===!1)continue;s.copy(it.mapSize);let qt=it.getFrameExtents();if(s.multiply(qt),r.copy(it.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/qt.x),s.x=r.x*qt.x,it.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/qt.y),s.y=r.y*qt.y,it.mapSize.y=r.y)),it.map===null||Z===!0||st===!0){let pe=this.type!==Fs?{minFilter:ki,magFilter:ki}:{};it.map!==null&&it.map.dispose(),it.map=new Gs(s.x,s.y,pe),it.map.texture.name=zt.name+".shadowMap",it.camera.updateProjectionMatrix()}i.setRenderTarget(it.map),i.clear();let he=it.getViewportCount();for(let pe=0;pe<he;pe++){let Le=it.getViewport(pe);a.set(r.x*Le.x,r.y*Le.y,r.x*Le.z,r.y*Le.w),tt.viewport(a),it.updateMatrices(zt,pe),n=it.getFrustum(),b(M,D,it.camera,zt,this.type)}it.isPointLightShadow!==!0&&this.type===Fs&&R(it,D),it.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(C,T,k)};function R(N,M){let D=t.update(y);h.defines.VSM_SAMPLES!==N.blurSamples&&(h.defines.VSM_SAMPLES=N.blurSamples,f.defines.VSM_SAMPLES=N.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new Gs(s.x,s.y)),h.uniforms.shadow_pass.value=N.map.texture,h.uniforms.resolution.value=N.mapSize,h.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(M,null,D,h,y,null),f.uniforms.shadow_pass.value=N.mapPass.texture,f.uniforms.resolution.value=N.mapSize,f.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(M,null,D,f,y,null)}function w(N,M,D,C){let T=null,k=D.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(k!==void 0)T=k;else if(T=D.isPointLight===!0?c:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let tt=T.uuid,Z=M.uuid,st=l[tt];st===void 0&&(st={},l[tt]=st);let St=st[Z];St===void 0&&(St=T.clone(),st[Z]=St,M.addEventListener("dispose",F)),T=St}if(T.visible=M.visible,T.wireframe=M.wireframe,C===Fs?T.side=M.shadowSide!==null?M.shadowSide:M.side:T.side=M.shadowSide!==null?M.shadowSide:d[M.side],T.alphaMap=M.alphaMap,T.alphaTest=M.alphaTest,T.map=M.map,T.clipShadows=M.clipShadows,T.clippingPlanes=M.clippingPlanes,T.clipIntersection=M.clipIntersection,T.displacementMap=M.displacementMap,T.displacementScale=M.displacementScale,T.displacementBias=M.displacementBias,T.wireframeLinewidth=M.wireframeLinewidth,T.linewidth=M.linewidth,D.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let tt=i.properties.get(T);tt.light=D}return T}function b(N,M,D,C,T){if(N.visible===!1)return;if(N.layers.test(M.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&T===Fs)&&(!N.frustumCulled||n.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,N.matrixWorld);let Z=t.update(N),st=N.material;if(Array.isArray(st)){let St=Z.groups;for(let nt=0,zt=St.length;nt<zt;nt++){let it=St[nt],qt=st[it.materialIndex];if(qt&&qt.visible){let he=w(N,qt,C,T);N.onBeforeShadow(i,N,M,D,Z,he,it),i.renderBufferDirect(D,null,Z,he,N,it),N.onAfterShadow(i,N,M,D,Z,he,it)}}}else if(st.visible){let St=w(N,st,C,T);N.onBeforeShadow(i,N,M,D,Z,St,null),i.renderBufferDirect(D,null,Z,St,N,null),N.onAfterShadow(i,N,M,D,Z,St,null)}}let tt=N.children;for(let Z=0,st=tt.length;Z<st;Z++)b(tt[Z],M,D,C,T)}function F(N){N.target.removeEventListener("dispose",F);for(let D in l){let C=l[D],T=N.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}var Qx={[ql]:Yl,[Zl]:$l,[Kl]:jl,[pa]:Jl,[Yl]:ql,[$l]:Zl,[jl]:Kl,[Jl]:pa};function tv(i,t){function e(){let Y=!1,ne=new Nn,xt=null,Et=new Nn(0,0,0,0);return{setMask:function(ce){xt!==ce&&!Y&&(i.colorMask(ce,ce,ce,ce),xt=ce)},setLocked:function(ce){Y=ce},setClear:function(ce,le,Oe,hn,en){en===!0&&(ce*=hn,le*=hn,Oe*=hn),ne.set(ce,le,Oe,hn),Et.equals(ne)===!1&&(i.clearColor(ce,le,Oe,hn),Et.copy(ne))},reset:function(){Y=!1,xt=null,Et.set(-1,0,0,0)}}}function n(){let Y=!1,ne=!1,xt=null,Et=null,ce=null;return{setReversed:function(le){if(ne!==le){let Oe=t.get("EXT_clip_control");ne?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT);let hn=ce;ce=null,this.setClear(hn)}ne=le},getReversed:function(){return ne},setTest:function(le){le?Ct(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(le){xt!==le&&!Y&&(i.depthMask(le),xt=le)},setFunc:function(le){if(ne&&(le=Qx[le]),Et!==le){switch(le){case ql:i.depthFunc(i.NEVER);break;case Yl:i.depthFunc(i.ALWAYS);break;case Zl:i.depthFunc(i.LESS);break;case pa:i.depthFunc(i.LEQUAL);break;case Kl:i.depthFunc(i.EQUAL);break;case Jl:i.depthFunc(i.GEQUAL);break;case $l:i.depthFunc(i.GREATER);break;case jl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=le}},setLocked:function(le){Y=le},setClear:function(le){ce!==le&&(ne&&(le=1-le),i.clearDepth(le),ce=le)},reset:function(){Y=!1,xt=null,Et=null,ce=null,ne=!1}}}function s(){let Y=!1,ne=null,xt=null,Et=null,ce=null,le=null,Oe=null,hn=null,en=null;return{setTest:function(Ce){Y||(Ce?Ct(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(Ce){ne!==Ce&&!Y&&(i.stencilMask(Ce),ne=Ce)},setFunc:function(Ce,En,Ln){(xt!==Ce||Et!==En||ce!==Ln)&&(i.stencilFunc(Ce,En,Ln),xt=Ce,Et=En,ce=Ln)},setOp:function(Ce,En,Ln){(le!==Ce||Oe!==En||hn!==Ln)&&(i.stencilOp(Ce,En,Ln),le=Ce,Oe=En,hn=Ln)},setLocked:function(Ce){Y=Ce},setClear:function(Ce){en!==Ce&&(i.clearStencil(Ce),en=Ce)},reset:function(){Y=!1,ne=null,xt=null,Et=null,ce=null,le=null,Oe=null,hn=null,en=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,u={},d={},h=new WeakMap,f=[],v=null,y=!1,m=null,p=null,R=null,w=null,b=null,F=null,N=null,M=new Ne(0,0,0),D=0,C=!1,T=null,k=null,tt=null,Z=null,st=null,St=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),nt=!1,zt=0,it=i.getParameter(i.VERSION);it.indexOf("WebGL")!==-1?(zt=parseFloat(/^WebGL (\d)/.exec(it)[1]),nt=zt>=1):it.indexOf("OpenGL ES")!==-1&&(zt=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),nt=zt>=2);let qt=null,he={},pe=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),Be=new Nn().fromArray(pe),yt=new Nn().fromArray(Le);function Rt(Y,ne,xt,Et){let ce=new Uint8Array(4),le=i.createTexture();i.bindTexture(Y,le),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<xt;Oe++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(ne+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return le}let It={};It[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ct(i.DEPTH_TEST),a.setFunc(pa),et(!1),q(Qu),Ct(i.CULL_FACE),U(nr);function Ct(Y){u[Y]!==!0&&(i.enable(Y),u[Y]=!0)}function oe(Y){u[Y]!==!1&&(i.disable(Y),u[Y]=!1)}function jt(Y,ne){return d[Y]!==ne?(i.bindFramebuffer(Y,ne),d[Y]=ne,Y===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ne),Y===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function Pe(Y,ne){let xt=f,Et=!1;if(Y){xt=h.get(ne),xt===void 0&&(xt=[],h.set(ne,xt));let ce=Y.textures;if(xt.length!==ce.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Oe=ce.length;le<Oe;le++)xt[le]=i.COLOR_ATTACHMENT0+le;xt.length=ce.length,Et=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,Et=!0);Et&&i.drawBuffers(xt)}function ke(Y){return v!==Y?(i.useProgram(Y),v=Y,!0):!1}let G={[Ar]:i.FUNC_ADD,[Ip]:i.FUNC_SUBTRACT,[Pp]:i.FUNC_REVERSE_SUBTRACT};G[Lp]=i.MIN,G[Dp]=i.MAX;let Xt={[Up]:i.ZERO,[Np]:i.ONE,[zp]:i.SRC_COLOR,[Wl]:i.SRC_ALPHA,[Hp]:i.SRC_ALPHA_SATURATE,[Bp]:i.DST_COLOR,[kp]:i.DST_ALPHA,[Fp]:i.ONE_MINUS_SRC_COLOR,[Xl]:i.ONE_MINUS_SRC_ALPHA,[Vp]:i.ONE_MINUS_DST_COLOR,[Op]:i.ONE_MINUS_DST_ALPHA,[Gp]:i.CONSTANT_COLOR,[Wp]:i.ONE_MINUS_CONSTANT_COLOR,[Xp]:i.CONSTANT_ALPHA,[qp]:i.ONE_MINUS_CONSTANT_ALPHA};function U(Y,ne,xt,Et,ce,le,Oe,hn,en,Ce){if(Y===nr){y===!0&&(oe(i.BLEND),y=!1);return}if(y===!1&&(Ct(i.BLEND),y=!0),Y!==Rp){if(Y!==m||Ce!==C){if((p!==Ar||b!==Ar)&&(i.blendEquation(i.FUNC_ADD),p=Ar,b=Ar),Ce)switch(Y){case ha:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tf:i.blendFunc(i.ONE,i.ONE);break;case ef:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case ha:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tf:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ef:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}R=null,w=null,F=null,N=null,M.set(0,0,0),D=0,m=Y,C=Ce}return}ce=ce||ne,le=le||xt,Oe=Oe||Et,(ne!==p||ce!==b)&&(i.blendEquationSeparate(G[ne],G[ce]),p=ne,b=ce),(xt!==R||Et!==w||le!==F||Oe!==N)&&(i.blendFuncSeparate(Xt[xt],Xt[Et],Xt[le],Xt[Oe]),R=xt,w=Et,F=le,N=Oe),(hn.equals(M)===!1||en!==D)&&(i.blendColor(hn.r,hn.g,hn.b,en),M.copy(hn),D=en),m=Y,C=!1}function at(Y,ne){Y.side===Ei?oe(i.CULL_FACE):Ct(i.CULL_FACE);let xt=Y.side===ri;ne&&(xt=!xt),et(xt),Y.blending===ha&&Y.transparent===!1?U(nr):U(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Et=Y.stencilWrite;o.setTest(Et),Et&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Ht(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Ct(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(Y){T!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),T=Y)}function q(Y){Y!==Ep?(Ct(i.CULL_FACE),Y!==k&&(Y===Qu?i.cullFace(i.BACK):Y===Ap?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),k=Y}function V(Y){Y!==tt&&(nt&&i.lineWidth(Y),tt=Y)}function Ht(Y,ne,xt){Y?(Ct(i.POLYGON_OFFSET_FILL),(Z!==ne||st!==xt)&&(i.polygonOffset(ne,xt),Z=ne,st=xt)):oe(i.POLYGON_OFFSET_FILL)}function Pt(Y){Y?Ct(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function L(Y){Y===void 0&&(Y=i.TEXTURE0+St-1),qt!==Y&&(i.activeTexture(Y),qt=Y)}function E(Y,ne,xt){xt===void 0&&(qt===null?xt=i.TEXTURE0+St-1:xt=qt);let Et=he[xt];Et===void 0&&(Et={type:void 0,texture:void 0},he[xt]=Et),(Et.type!==Y||Et.texture!==ne)&&(qt!==xt&&(i.activeTexture(xt),qt=xt),i.bindTexture(Y,ne||It[Y]),Et.type=Y,Et.texture=ne)}function K(){let Y=he[qt];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function ut(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function At(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Mt(){try{i.texSubImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function me(){try{i.texSubImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Yt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Te(){try{i.texStorage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Dt(){try{i.texStorage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Qt(){try{i.texImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ee(){try{i.texImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function be(Y){Be.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),Be.copy(Y))}function ee(Y){yt.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),yt.copy(Y))}function Ae(Y,ne){let xt=l.get(ne);xt===void 0&&(xt=new WeakMap,l.set(ne,xt));let Et=xt.get(Y);Et===void 0&&(Et=i.getUniformBlockIndex(ne,Y.name),xt.set(Y,Et))}function We(Y,ne){let Et=l.get(ne).get(Y);c.get(ne)!==Et&&(i.uniformBlockBinding(ne,Et,Y.__bindingPointIndex),c.set(ne,Et))}function tn(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},qt=null,he={},d={},h=new WeakMap,f=[],v=null,y=!1,m=null,p=null,R=null,w=null,b=null,F=null,N=null,M=new Ne(0,0,0),D=0,C=!1,T=null,k=null,tt=null,Z=null,st=null,Be.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ct,disable:oe,bindFramebuffer:jt,drawBuffers:Pe,useProgram:ke,setBlending:U,setMaterial:at,setFlipSided:et,setCullFace:q,setLineWidth:V,setPolygonOffset:Ht,setScissorTest:Pt,activeTexture:L,bindTexture:E,unbindTexture:K,compressedTexImage2D:ut,compressedTexImage3D:At,texImage2D:Qt,texImage3D:Ee,updateUBOMapping:Ae,uniformBlockBinding:We,texStorage2D:Te,texStorage3D:Dt,texSubImage2D:Mt,texSubImage3D:me,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Yt,scissor:be,viewport:ee,reset:tn}}function jf(i,t,e,n){let s=ev(n);switch(e){case xd:return i*t;case _d:return i*t;case yd:return i*t*2;case xu:return i*t/s.components*s.byteLength;case vu:return i*t/s.components*s.byteLength;case Md:return i*t*2/s.components*s.byteLength;case _u:return i*t*2/s.components*s.byteLength;case vd:return i*t*3/s.components*s.byteLength;case as:return i*t*4/s.components*s.byteLength;case yu:return i*t*4/s.components*s.byteLength;case ac:case oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cc:case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ih:case rh:return Math.max(i,16)*Math.max(t,8)/4;case nh:case sh:return Math.max(i,8)*Math.max(t,8)/2;case ah:case oh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ch:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case dh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ph:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case mh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case gh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _h:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case hc:case Sh:case wh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case bd:case Th:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Eh:case Ah:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ev(i){switch(i){case Hs:case pd:return{byteLength:1,components:1};case io:case md:case mo:return{byteLength:2,components:1};case mu:case gu:return{byteLength:2,components:4};case Pr:case pu:case Ms:return{byteLength:4,components:1};case gd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function nv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ae,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,E){return f?new OffscreenCanvas(L,E):dc("canvas")}function y(L,E,K){let ut=1,At=Pt(L);if((At.width>K||At.height>K)&&(ut=K/Math.max(At.width,At.height)),ut<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Mt=Math.floor(ut*At.width),me=Math.floor(ut*At.height);d===void 0&&(d=v(Mt,me));let Lt=E?v(Mt,me):d;return Lt.width=Mt,Lt.height=me,Lt.getContext("2d").drawImage(L,0,0,Mt,me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+At.width+"x"+At.height+") to ("+Mt+"x"+me+")."),Lt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+At.width+"x"+At.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function R(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(L,E,K,ut,At=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Mt=E;if(E===i.RED&&(K===i.FLOAT&&(Mt=i.R32F),K===i.HALF_FLOAT&&(Mt=i.R16F),K===i.UNSIGNED_BYTE&&(Mt=i.R8)),E===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(Mt=i.R8UI),K===i.UNSIGNED_SHORT&&(Mt=i.R16UI),K===i.UNSIGNED_INT&&(Mt=i.R32UI),K===i.BYTE&&(Mt=i.R8I),K===i.SHORT&&(Mt=i.R16I),K===i.INT&&(Mt=i.R32I)),E===i.RG&&(K===i.FLOAT&&(Mt=i.RG32F),K===i.HALF_FLOAT&&(Mt=i.RG16F),K===i.UNSIGNED_BYTE&&(Mt=i.RG8)),E===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(Mt=i.RG8UI),K===i.UNSIGNED_SHORT&&(Mt=i.RG16UI),K===i.UNSIGNED_INT&&(Mt=i.RG32UI),K===i.BYTE&&(Mt=i.RG8I),K===i.SHORT&&(Mt=i.RG16I),K===i.INT&&(Mt=i.RG32I)),E===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(Mt=i.RGB8UI),K===i.UNSIGNED_SHORT&&(Mt=i.RGB16UI),K===i.UNSIGNED_INT&&(Mt=i.RGB32UI),K===i.BYTE&&(Mt=i.RGB8I),K===i.SHORT&&(Mt=i.RGB16I),K===i.INT&&(Mt=i.RGB32I)),E===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(Mt=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(Mt=i.RGBA16UI),K===i.UNSIGNED_INT&&(Mt=i.RGBA32UI),K===i.BYTE&&(Mt=i.RGBA8I),K===i.SHORT&&(Mt=i.RGBA16I),K===i.INT&&(Mt=i.RGBA32I)),E===i.RGB&&K===i.UNSIGNED_INT_5_9_9_9_REV&&(Mt=i.RGB9_E5),E===i.RGBA){let me=At?Hc:on.getTransfer(ut);K===i.FLOAT&&(Mt=i.RGBA32F),K===i.HALF_FLOAT&&(Mt=i.RGBA16F),K===i.UNSIGNED_BYTE&&(Mt=me===vn?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(Mt=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(Mt=i.RGB5_A1)}return(Mt===i.R16F||Mt===i.R32F||Mt===i.RG16F||Mt===i.RG32F||Mt===i.RGBA16F||Mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Mt}function b(L,E){let K;return L?E===null||E===Pr||E===xa?K=i.DEPTH24_STENCIL8:E===Ms?K=i.DEPTH32F_STENCIL8:E===io&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Pr||E===xa?K=i.DEPTH_COMPONENT24:E===Ms?K=i.DEPTH_COMPONENT32F:E===io&&(K=i.DEPTH_COMPONENT16),K}function F(L,E){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==ki&&L.minFilter!==ys?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function N(L){let E=L.target;E.removeEventListener("dispose",N),D(E),E.isVideoTexture&&u.delete(E)}function M(L){let E=L.target;E.removeEventListener("dispose",M),T(E)}function D(L){let E=n.get(L);if(E.__webglInit===void 0)return;let K=L.source,ut=h.get(K);if(ut){let At=ut[E.__cacheKey];At.usedTimes--,At.usedTimes===0&&C(L),Object.keys(ut).length===0&&h.delete(K)}n.remove(L)}function C(L){let E=n.get(L);i.deleteTexture(E.__webglTexture);let K=L.source,ut=h.get(K);delete ut[E.__cacheKey],a.memory.textures--}function T(L){let E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(E.__webglFramebuffer[ut]))for(let At=0;At<E.__webglFramebuffer[ut].length;At++)i.deleteFramebuffer(E.__webglFramebuffer[ut][At]);else i.deleteFramebuffer(E.__webglFramebuffer[ut]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ut])}else{if(Array.isArray(E.__webglFramebuffer))for(let ut=0;ut<E.__webglFramebuffer.length;ut++)i.deleteFramebuffer(E.__webglFramebuffer[ut]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ut=0;ut<E.__webglColorRenderbuffer.length;ut++)E.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ut]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let K=L.textures;for(let ut=0,At=K.length;ut<At;ut++){let Mt=n.get(K[ut]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),a.memory.textures--),n.remove(K[ut])}n.remove(L)}let k=0;function tt(){k=0}function Z(){let L=k;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),k+=1,L}function st(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function St(L,E){let K=n.get(L);if(L.isVideoTexture&&V(L),L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){let ut=L.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{yt(K,L,E);return}}e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+E)}function nt(L,E){let K=n.get(L);if(L.version>0&&K.__version!==L.version){yt(K,L,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+E)}function zt(L,E){let K=n.get(L);if(L.version>0&&K.__version!==L.version){yt(K,L,E);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+E)}function it(L,E){let K=n.get(L);if(L.version>0&&K.__version!==L.version){Rt(K,L,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+E)}let qt={[no]:i.REPEAT,[Rr]:i.CLAMP_TO_EDGE,[eh]:i.MIRRORED_REPEAT},he={[ki]:i.NEAREST,[em]:i.NEAREST_MIPMAP_NEAREST,[Ro]:i.NEAREST_MIPMAP_LINEAR,[ys]:i.LINEAR,[ll]:i.LINEAR_MIPMAP_NEAREST,[Ir]:i.LINEAR_MIPMAP_LINEAR},pe={[rm]:i.NEVER,[um]:i.ALWAYS,[am]:i.LESS,[wd]:i.LEQUAL,[om]:i.EQUAL,[hm]:i.GEQUAL,[cm]:i.GREATER,[lm]:i.NOTEQUAL};function Le(L,E){if(E.type===Ms&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===ys||E.magFilter===ll||E.magFilter===Ro||E.magFilter===Ir||E.minFilter===ys||E.minFilter===ll||E.minFilter===Ro||E.minFilter===Ir)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,qt[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,qt[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,qt[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,he[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,he[E.minFilter]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,pe[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ki||E.minFilter!==Ro&&E.minFilter!==Ir||E.type===Ms&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Be(L,E){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",N));let ut=E.source,At=h.get(ut);At===void 0&&(At={},h.set(ut,At));let Mt=st(E);if(Mt!==L.__cacheKey){At[Mt]===void 0&&(At[Mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),At[Mt].usedTimes++;let me=At[L.__cacheKey];me!==void 0&&(At[L.__cacheKey].usedTimes--,me.usedTimes===0&&C(E)),L.__cacheKey=Mt,L.__webglTexture=At[Mt].texture}return K}function yt(L,E,K){let ut=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ut=i.TEXTURE_3D);let At=Be(L,E),Mt=E.source;e.bindTexture(ut,L.__webglTexture,i.TEXTURE0+K);let me=n.get(Mt);if(Mt.version!==me.__version||At===!0){e.activeTexture(i.TEXTURE0+K);let Lt=on.getPrimaries(on.workingColorSpace),Yt=E.colorSpace===tr?null:on.getPrimaries(E.colorSpace),Te=E.colorSpace===tr||Lt===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Dt=y(E.image,!1,s.maxTextureSize);Dt=Ht(E,Dt);let Qt=r.convert(E.format,E.colorSpace),Ee=r.convert(E.type),be=w(E.internalFormat,Qt,Ee,E.colorSpace,E.isVideoTexture);Le(ut,E);let ee,Ae=E.mipmaps,We=E.isVideoTexture!==!0,tn=me.__version===void 0||At===!0,Y=Mt.dataReady,ne=F(E,Dt);if(E.isDepthTexture)be=b(E.format===va,E.type),tn&&(We?e.texStorage2D(i.TEXTURE_2D,1,be,Dt.width,Dt.height):e.texImage2D(i.TEXTURE_2D,0,be,Dt.width,Dt.height,0,Qt,Ee,null));else if(E.isDataTexture)if(Ae.length>0){We&&tn&&e.texStorage2D(i.TEXTURE_2D,ne,be,Ae[0].width,Ae[0].height);for(let xt=0,Et=Ae.length;xt<Et;xt++)ee=Ae[xt],We?Y&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,ee.width,ee.height,Qt,Ee,ee.data):e.texImage2D(i.TEXTURE_2D,xt,be,ee.width,ee.height,0,Qt,Ee,ee.data);E.generateMipmaps=!1}else We?(tn&&e.texStorage2D(i.TEXTURE_2D,ne,be,Dt.width,Dt.height),Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt.width,Dt.height,Qt,Ee,Dt.data)):e.texImage2D(i.TEXTURE_2D,0,be,Dt.width,Dt.height,0,Qt,Ee,Dt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){We&&tn&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,be,Ae[0].width,Ae[0].height,Dt.depth);for(let xt=0,Et=Ae.length;xt<Et;xt++)if(ee=Ae[xt],E.format!==as)if(Qt!==null)if(We){if(Y)if(E.layerUpdates.size>0){let ce=jf(ee.width,ee.height,E.format,E.type);for(let le of E.layerUpdates){let Oe=ee.data.subarray(le*ce/ee.data.BYTES_PER_ELEMENT,(le+1)*ce/ee.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,le,ee.width,ee.height,1,Qt,Oe)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,ee.width,ee.height,Dt.depth,Qt,ee.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,be,ee.width,ee.height,Dt.depth,0,ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?Y&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,ee.width,ee.height,Dt.depth,Qt,Ee,ee.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,be,ee.width,ee.height,Dt.depth,0,Qt,Ee,ee.data)}else{We&&tn&&e.texStorage2D(i.TEXTURE_2D,ne,be,Ae[0].width,Ae[0].height);for(let xt=0,Et=Ae.length;xt<Et;xt++)ee=Ae[xt],E.format!==as?Qt!==null?We?Y&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,ee.width,ee.height,Qt,ee.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,be,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?Y&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,ee.width,ee.height,Qt,Ee,ee.data):e.texImage2D(i.TEXTURE_2D,xt,be,ee.width,ee.height,0,Qt,Ee,ee.data)}else if(E.isDataArrayTexture)if(We){if(tn&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,be,Dt.width,Dt.height,Dt.depth),Y)if(E.layerUpdates.size>0){let xt=jf(Dt.width,Dt.height,E.format,E.type);for(let Et of E.layerUpdates){let ce=Dt.data.subarray(Et*xt/Dt.data.BYTES_PER_ELEMENT,(Et+1)*xt/Dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Et,Dt.width,Dt.height,1,Qt,Ee,ce)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Dt.width,Dt.height,Dt.depth,Qt,Ee,Dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,be,Dt.width,Dt.height,Dt.depth,0,Qt,Ee,Dt.data);else if(E.isData3DTexture)We?(tn&&e.texStorage3D(i.TEXTURE_3D,ne,be,Dt.width,Dt.height,Dt.depth),Y&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Dt.width,Dt.height,Dt.depth,Qt,Ee,Dt.data)):e.texImage3D(i.TEXTURE_3D,0,be,Dt.width,Dt.height,Dt.depth,0,Qt,Ee,Dt.data);else if(E.isFramebufferTexture){if(tn)if(We)e.texStorage2D(i.TEXTURE_2D,ne,be,Dt.width,Dt.height);else{let xt=Dt.width,Et=Dt.height;for(let ce=0;ce<ne;ce++)e.texImage2D(i.TEXTURE_2D,ce,be,xt,Et,0,Qt,Ee,null),xt>>=1,Et>>=1}}else if(Ae.length>0){if(We&&tn){let xt=Pt(Ae[0]);e.texStorage2D(i.TEXTURE_2D,ne,be,xt.width,xt.height)}for(let xt=0,Et=Ae.length;xt<Et;xt++)ee=Ae[xt],We?Y&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Qt,Ee,ee):e.texImage2D(i.TEXTURE_2D,xt,be,Qt,Ee,ee);E.generateMipmaps=!1}else if(We){if(tn){let xt=Pt(Dt);e.texStorage2D(i.TEXTURE_2D,ne,be,xt.width,xt.height)}Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Qt,Ee,Dt)}else e.texImage2D(i.TEXTURE_2D,0,be,Qt,Ee,Dt);m(E)&&p(ut),me.__version=Mt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Rt(L,E,K){if(E.image.length!==6)return;let ut=Be(L,E),At=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+K);let Mt=n.get(At);if(At.version!==Mt.__version||ut===!0){e.activeTexture(i.TEXTURE0+K);let me=on.getPrimaries(on.workingColorSpace),Lt=E.colorSpace===tr?null:on.getPrimaries(E.colorSpace),Yt=E.colorSpace===tr||me===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let Te=E.isCompressedTexture||E.image[0].isCompressedTexture,Dt=E.image[0]&&E.image[0].isDataTexture,Qt=[];for(let Et=0;Et<6;Et++)!Te&&!Dt?Qt[Et]=y(E.image[Et],!0,s.maxCubemapSize):Qt[Et]=Dt?E.image[Et].image:E.image[Et],Qt[Et]=Ht(E,Qt[Et]);let Ee=Qt[0],be=r.convert(E.format,E.colorSpace),ee=r.convert(E.type),Ae=w(E.internalFormat,be,ee,E.colorSpace),We=E.isVideoTexture!==!0,tn=Mt.__version===void 0||ut===!0,Y=At.dataReady,ne=F(E,Ee);Le(i.TEXTURE_CUBE_MAP,E);let xt;if(Te){We&&tn&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Ae,Ee.width,Ee.height);for(let Et=0;Et<6;Et++){xt=Qt[Et].mipmaps;for(let ce=0;ce<xt.length;ce++){let le=xt[ce];E.format!==as?be!==null?We?Y&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce,0,0,le.width,le.height,be,le.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce,Ae,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce,0,0,le.width,le.height,be,ee,le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce,Ae,le.width,le.height,0,be,ee,le.data)}}}else{if(xt=E.mipmaps,We&&tn){xt.length>0&&ne++;let Et=Pt(Qt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Ae,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Dt){We?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,Qt[Et].width,Qt[Et].height,be,ee,Qt[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Ae,Qt[Et].width,Qt[Et].height,0,be,ee,Qt[Et].data);for(let ce=0;ce<xt.length;ce++){let Oe=xt[ce].image[Et].image;We?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce+1,0,0,Oe.width,Oe.height,be,ee,Oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce+1,Ae,Oe.width,Oe.height,0,be,ee,Oe.data)}}else{We?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,be,ee,Qt[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Ae,be,ee,Qt[Et]);for(let ce=0;ce<xt.length;ce++){let le=xt[ce];We?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce+1,0,0,be,ee,le.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce+1,Ae,be,ee,le.image[Et])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),Mt.__version=At.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function It(L,E,K,ut,At,Mt){let me=r.convert(K.format,K.colorSpace),Lt=r.convert(K.type),Yt=w(K.internalFormat,me,Lt,K.colorSpace),Te=n.get(E),Dt=n.get(K);if(Dt.__renderTarget=E,!Te.__hasExternalTextures){let Qt=Math.max(1,E.width>>Mt),Ee=Math.max(1,E.height>>Mt);At===i.TEXTURE_3D||At===i.TEXTURE_2D_ARRAY?e.texImage3D(At,Mt,Yt,Qt,Ee,E.depth,0,me,Lt,null):e.texImage2D(At,Mt,Yt,Qt,Ee,0,me,Lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),q(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,At,Dt.__webglTexture,0,et(E)):(At===i.TEXTURE_2D||At>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&At<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,At,Dt.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(L,E,K){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){let ut=E.depthTexture,At=ut&&ut.isDepthTexture?ut.type:null,Mt=b(E.stencilBuffer,At),me=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=et(E);q(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt,Mt,E.width,E.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,Mt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,L)}else{let ut=E.textures;for(let At=0;At<ut.length;At++){let Mt=ut[At],me=r.convert(Mt.format,Mt.colorSpace),Lt=r.convert(Mt.type),Yt=w(Mt.internalFormat,me,Lt,Mt.colorSpace),Te=et(E);K&&q(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,Yt,E.width,E.height):q(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,Yt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Yt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function oe(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ut=n.get(E.depthTexture);ut.__renderTarget=E,(!ut.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),St(E.depthTexture,0);let At=ut.__webglTexture,Mt=et(E);if(E.depthTexture.format===ua)q(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,At,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,At,0);else if(E.depthTexture.format===va)q(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,At,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,At,0);else throw new Error("Unknown depthTexture format")}function jt(L){let E=n.get(L),K=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let ut=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ut){let At=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ut.removeEventListener("dispose",At)};ut.addEventListener("dispose",At),E.__depthDisposeCallback=At}E.__boundDepthTexture=ut}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");oe(E.__webglFramebuffer,L)}else if(K){E.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ut]),E.__webglDepthbuffer[ut]===void 0)E.__webglDepthbuffer[ut]=i.createRenderbuffer(),Ct(E.__webglDepthbuffer[ut],L,!1);else{let At=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=E.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,Mt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Ct(E.__webglDepthbuffer,L,!1);else{let ut=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,At)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(L,E,K){let ut=n.get(L);E!==void 0&&It(ut.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&jt(L)}function ke(L){let E=L.texture,K=n.get(L),ut=n.get(E);L.addEventListener("dispose",M);let At=L.textures,Mt=L.isWebGLCubeRenderTarget===!0,me=At.length>1;if(me||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=E.version,a.memory.textures++),Mt){K.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(E.mipmaps&&E.mipmaps.length>0){K.__webglFramebuffer[Lt]=[];for(let Yt=0;Yt<E.mipmaps.length;Yt++)K.__webglFramebuffer[Lt][Yt]=i.createFramebuffer()}else K.__webglFramebuffer[Lt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){K.__webglFramebuffer=[];for(let Lt=0;Lt<E.mipmaps.length;Lt++)K.__webglFramebuffer[Lt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(me)for(let Lt=0,Yt=At.length;Lt<Yt;Lt++){let Te=n.get(At[Lt]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&q(L)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Lt=0;Lt<At.length;Lt++){let Yt=At[Lt];K.__webglColorRenderbuffer[Lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Lt]);let Te=r.convert(Yt.format,Yt.colorSpace),Dt=r.convert(Yt.type),Qt=w(Yt.internalFormat,Te,Dt,Yt.colorSpace,L.isXRRenderTarget===!0),Ee=et(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,Qt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,K.__webglColorRenderbuffer[Lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(K.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),Le(i.TEXTURE_CUBE_MAP,E);for(let Lt=0;Lt<6;Lt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Yt=0;Yt<E.mipmaps.length;Yt++)It(K.__webglFramebuffer[Lt][Yt],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Yt);else It(K.__webglFramebuffer[Lt],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);m(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(me){for(let Lt=0,Yt=At.length;Lt<Yt;Lt++){let Te=At[Lt],Dt=n.get(Te);e.bindTexture(i.TEXTURE_2D,Dt.__webglTexture),Le(i.TEXTURE_2D,Te),It(K.__webglFramebuffer,L,Te,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,0),m(Te)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Lt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Lt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Lt,ut.__webglTexture),Le(Lt,E),E.mipmaps&&E.mipmaps.length>0)for(let Yt=0;Yt<E.mipmaps.length;Yt++)It(K.__webglFramebuffer[Yt],L,E,i.COLOR_ATTACHMENT0,Lt,Yt);else It(K.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,Lt,0);m(E)&&p(Lt),e.unbindTexture()}L.depthBuffer&&jt(L)}function G(L){let E=L.textures;for(let K=0,ut=E.length;K<ut;K++){let At=E[K];if(m(At)){let Mt=R(L),me=n.get(At).__webglTexture;e.bindTexture(Mt,me),p(Mt),e.unbindTexture()}}}let Xt=[],U=[];function at(L){if(L.samples>0){if(q(L)===!1){let E=L.textures,K=L.width,ut=L.height,At=i.COLOR_BUFFER_BIT,Mt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(L),Lt=E.length>1;if(Lt)for(let Yt=0;Yt<E.length;Yt++)e.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Yt=0;Yt<E.length;Yt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(At|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(At|=i.STENCIL_BUFFER_BIT)),Lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[Yt]);let Te=n.get(E[Yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Te,0)}i.blitFramebuffer(0,0,K,ut,0,0,K,ut,At,i.NEAREST),c===!0&&(Xt.length=0,U.length=0,Xt.push(i.COLOR_ATTACHMENT0+Yt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Xt.push(Mt),U.push(Mt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Lt)for(let Yt=0;Yt<E.length;Yt++){e.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,me.__webglColorRenderbuffer[Yt]);let Te=n.get(E[Yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,Te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function et(L){return Math.min(s.maxSamples,L.samples)}function q(L){let E=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function V(L){let E=a.render.frame;u.get(L)!==E&&(u.set(L,E),L.update())}function Ht(L,E){let K=L.colorSpace,ut=L.format,At=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||K!==Ta&&K!==tr&&(on.getTransfer(K)===vn?(ut!==as||At!==Hs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),E}function Pt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=Z,this.resetTextureUnits=tt,this.setTexture2D=St,this.setTexture2DArray=nt,this.setTexture3D=zt,this.setTextureCube=it,this.rebindTextures=Pe,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=It,this.useMultisampledRTT=q}function iv(i,t){function e(n,s=tr){let r,a=on.getTransfer(s);if(n===Hs)return i.UNSIGNED_BYTE;if(n===mu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pd)return i.BYTE;if(n===md)return i.SHORT;if(n===io)return i.UNSIGNED_SHORT;if(n===pu)return i.INT;if(n===Pr)return i.UNSIGNED_INT;if(n===Ms)return i.FLOAT;if(n===mo)return i.HALF_FLOAT;if(n===xd)return i.ALPHA;if(n===vd)return i.RGB;if(n===as)return i.RGBA;if(n===_d)return i.LUMINANCE;if(n===yd)return i.LUMINANCE_ALPHA;if(n===ua)return i.DEPTH_COMPONENT;if(n===va)return i.DEPTH_STENCIL;if(n===xu)return i.RED;if(n===vu)return i.RED_INTEGER;if(n===Md)return i.RG;if(n===_u)return i.RG_INTEGER;if(n===yu)return i.RGBA_INTEGER;if(n===ac||n===oc||n===cc||n===lc)if(a===vn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ac)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ac)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nh||n===ih||n===sh||n===rh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ih)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ah||n===oh||n===ch)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ah||n===oh)return a===vn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ch)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lh||n===hh||n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===xh||n===vh||n===_h||n===yh||n===Mh||n===bh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lh)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hh)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uh)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fh)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dh)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ph)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mh)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gh)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xh)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vh)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_h)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yh)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mh)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bh)return a===vn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hc||n===Sh||n===wh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===hc)return a===vn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bd||n===Th||n===Eh||n===Ah)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Eh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Wh=class extends si{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},In=class extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},sv={type:"move"},ja=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,v=.005;l.inputState.pinching&&h>f+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=f-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sv)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new In;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,av=`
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

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Pi,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Di({vertexShader:rv,fragmentShader:av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new zn(new os(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends rr{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,v=null,y=new Xh,m=e.getContextAttributes(),p=null,R=null,w=[],b=[],F=new ae,N=null,M=new si;M.viewport=new Nn;let D=new si;D.viewport=new Nn;let C=[M,D],T=new Wh,k=null,tt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(yt){let Rt=w[yt];return Rt===void 0&&(Rt=new ja,w[yt]=Rt),Rt.getTargetRaySpace()},this.getControllerGrip=function(yt){let Rt=w[yt];return Rt===void 0&&(Rt=new ja,w[yt]=Rt),Rt.getGripSpace()},this.getHand=function(yt){let Rt=w[yt];return Rt===void 0&&(Rt=new ja,w[yt]=Rt),Rt.getHandSpace()};function Z(yt){let Rt=b.indexOf(yt.inputSource);if(Rt===-1)return;let It=w[Rt];It!==void 0&&(It.update(yt.inputSource,yt.frame,l||a),It.dispatchEvent({type:yt.type,data:yt.inputSource}))}function st(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",st),s.removeEventListener("inputsourceschange",St);for(let yt=0;yt<w.length;yt++){let Rt=b[yt];Rt!==null&&(b[yt]=null,w[yt].disconnect(Rt))}k=null,tt=null,y.reset(),t.setRenderTarget(p),f=null,h=null,d=null,s=null,R=null,Be.stop(),n.isPresenting=!1,t.setPixelRatio(N),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(yt){r=yt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(yt){o=yt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(yt){l=yt},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(yt){if(s=yt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",st),s.addEventListener("inputsourceschange",St),m.xrCompatible!==!0&&await e.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(F),s.renderState.layers===void 0){let Rt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),R=new Gs(f.framebufferWidth,f.framebufferHeight,{format:as,type:Hs,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Rt=null,It=null,Ct=null;m.depth&&(Ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=m.stencil?va:ua,It=m.stencil?xa:Pr);let oe={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};d=new XRWebGLBinding(s,e),h=d.createProjectionLayer(oe),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),R=new Gs(h.textureWidth,h.textureHeight,{format:as,type:Hs,depthTexture:new Sc(h.textureWidth,h.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function St(yt){for(let Rt=0;Rt<yt.removed.length;Rt++){let It=yt.removed[Rt],Ct=b.indexOf(It);Ct>=0&&(b[Ct]=null,w[Ct].disconnect(It))}for(let Rt=0;Rt<yt.added.length;Rt++){let It=yt.added[Rt],Ct=b.indexOf(It);if(Ct===-1){for(let jt=0;jt<w.length;jt++)if(jt>=b.length){b.push(It),Ct=jt;break}else if(b[jt]===null){b[jt]=It,Ct=jt;break}if(Ct===-1)break}let oe=w[Ct];oe&&oe.connect(It)}}let nt=new H,zt=new H;function it(yt,Rt,It){nt.setFromMatrixPosition(Rt.matrixWorld),zt.setFromMatrixPosition(It.matrixWorld);let Ct=nt.distanceTo(zt),oe=Rt.projectionMatrix.elements,jt=It.projectionMatrix.elements,Pe=oe[14]/(oe[10]-1),ke=oe[14]/(oe[10]+1),G=(oe[9]+1)/oe[5],Xt=(oe[9]-1)/oe[5],U=(oe[8]-1)/oe[0],at=(jt[8]+1)/jt[0],et=Pe*U,q=Pe*at,V=Ct/(-U+at),Ht=V*-U;if(Rt.matrixWorld.decompose(yt.position,yt.quaternion,yt.scale),yt.translateX(Ht),yt.translateZ(V),yt.matrixWorld.compose(yt.position,yt.quaternion,yt.scale),yt.matrixWorldInverse.copy(yt.matrixWorld).invert(),oe[10]===-1)yt.projectionMatrix.copy(Rt.projectionMatrix),yt.projectionMatrixInverse.copy(Rt.projectionMatrixInverse);else{let Pt=Pe+V,L=ke+V,E=et-Ht,K=q+(Ct-Ht),ut=G*ke/L*Pt,At=Xt*ke/L*Pt;yt.projectionMatrix.makePerspective(E,K,ut,At,Pt,L),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert()}}function qt(yt,Rt){Rt===null?yt.matrixWorld.copy(yt.matrix):yt.matrixWorld.multiplyMatrices(Rt.matrixWorld,yt.matrix),yt.matrixWorldInverse.copy(yt.matrixWorld).invert()}this.updateCamera=function(yt){if(s===null)return;let Rt=yt.near,It=yt.far;y.texture!==null&&(y.depthNear>0&&(Rt=y.depthNear),y.depthFar>0&&(It=y.depthFar)),T.near=D.near=M.near=Rt,T.far=D.far=M.far=It,(k!==T.near||tt!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),k=T.near,tt=T.far),M.layers.mask=yt.layers.mask|2,D.layers.mask=yt.layers.mask|4,T.layers.mask=M.layers.mask|D.layers.mask;let Ct=yt.parent,oe=T.cameras;qt(T,Ct);for(let jt=0;jt<oe.length;jt++)qt(oe[jt],Ct);oe.length===2?it(T,M,D):T.projectionMatrix.copy(M.projectionMatrix),he(yt,T,Ct)};function he(yt,Rt,It){It===null?yt.matrix.copy(Rt.matrixWorld):(yt.matrix.copy(It.matrixWorld),yt.matrix.invert(),yt.matrix.multiply(Rt.matrixWorld)),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.updateMatrixWorld(!0),yt.projectionMatrix.copy(Rt.projectionMatrix),yt.projectionMatrixInverse.copy(Rt.projectionMatrixInverse),yt.isPerspectiveCamera&&(yt.fov=Ih*2*Math.atan(1/yt.projectionMatrix.elements[5]),yt.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(yt){c=yt,h!==null&&(h.fixedFoveation=yt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=yt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(T)};let pe=null;function Le(yt,Rt){if(u=Rt.getViewerPose(l||a),v=Rt,u!==null){let It=u.views;f!==null&&(t.setRenderTargetFramebuffer(R,f.framebuffer),t.setRenderTarget(R));let Ct=!1;It.length!==T.cameras.length&&(T.cameras.length=0,Ct=!0);for(let jt=0;jt<It.length;jt++){let Pe=It[jt],ke=null;if(f!==null)ke=f.getViewport(Pe);else{let Xt=d.getViewSubImage(h,Pe);ke=Xt.viewport,jt===0&&(t.setRenderTargetTextures(R,Xt.colorTexture,h.ignoreDepthValues?void 0:Xt.depthStencilTexture),t.setRenderTarget(R))}let G=C[jt];G===void 0&&(G=new si,G.layers.enable(jt),G.viewport=new Nn,C[jt]=G),G.matrix.fromArray(Pe.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(Pe.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(ke.x,ke.y,ke.width,ke.height),jt===0&&(T.matrix.copy(G.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Ct===!0&&T.cameras.push(G)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")){let jt=d.getDepthInformation(It[0]);jt&&jt.isValid&&jt.texture&&y.init(t,jt,s.renderState)}}for(let It=0;It<w.length;It++){let Ct=b[It],oe=w[It];Ct!==null&&oe!==void 0&&oe.update(Ct,Rt,l||a)}pe&&pe(yt,Rt),Rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Rt}),v=null}let Be=new Cd;Be.setAnimationLoop(Le),this.setAnimationLoop=function(yt){pe=yt},this.dispose=function(){}}},Tr=new Oi,ov=new pn;function cv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ad(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,R,w,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),v(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,R,w):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ri&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ri&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let R=t.get(p),w=R.envMap,b=R.envMapRotation;w&&(m.envMap.value=w,Tr.copy(b),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),m.envMapRotation.value.setFromMatrix4(ov.makeRotationFromEuler(Tr)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,R,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*R,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,R){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ri&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=R.texture,m.transmissionSamplerSize.value.set(R.width,R.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let R=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(R.matrixWorld),m.nearDistance.value=R.shadow.camera.near,m.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lv(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(R,w){let b=w.program;n.uniformBlockBinding(R,b)}function l(R,w){let b=s[R.id];b===void 0&&(v(R),b=u(R),s[R.id]=b,R.addEventListener("dispose",m));let F=w.program;n.updateUBOMapping(R,F);let N=t.render.frame;r[R.id]!==N&&(h(R),r[R.id]=N)}function u(R){let w=d();R.__bindingPointIndex=w;let b=i.createBuffer(),F=R.__size,N=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,F,N),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,b),b}function d(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(R){let w=s[R.id],b=R.uniforms,F=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let N=0,M=b.length;N<M;N++){let D=Array.isArray(b[N])?b[N]:[b[N]];for(let C=0,T=D.length;C<T;C++){let k=D[C];if(f(k,N,C,F)===!0){let tt=k.__offset,Z=Array.isArray(k.value)?k.value:[k.value],st=0;for(let St=0;St<Z.length;St++){let nt=Z[St],zt=y(nt);typeof nt=="number"||typeof nt=="boolean"?(k.__data[0]=nt,i.bufferSubData(i.UNIFORM_BUFFER,tt+st,k.__data)):nt.isMatrix3?(k.__data[0]=nt.elements[0],k.__data[1]=nt.elements[1],k.__data[2]=nt.elements[2],k.__data[3]=0,k.__data[4]=nt.elements[3],k.__data[5]=nt.elements[4],k.__data[6]=nt.elements[5],k.__data[7]=0,k.__data[8]=nt.elements[6],k.__data[9]=nt.elements[7],k.__data[10]=nt.elements[8],k.__data[11]=0):(nt.toArray(k.__data,st),st+=zt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,tt,k.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(R,w,b,F){let N=R.value,M=w+"_"+b;if(F[M]===void 0)return typeof N=="number"||typeof N=="boolean"?F[M]=N:F[M]=N.clone(),!0;{let D=F[M];if(typeof N=="number"||typeof N=="boolean"){if(D!==N)return F[M]=N,!0}else if(D.equals(N)===!1)return D.copy(N),!0}return!1}function v(R){let w=R.uniforms,b=0,F=16;for(let M=0,D=w.length;M<D;M++){let C=Array.isArray(w[M])?w[M]:[w[M]];for(let T=0,k=C.length;T<k;T++){let tt=C[T],Z=Array.isArray(tt.value)?tt.value:[tt.value];for(let st=0,St=Z.length;st<St;st++){let nt=Z[st],zt=y(nt),it=b%F,qt=it%zt.boundary,he=it+qt;b+=qt,he!==0&&F-he<zt.storage&&(b+=F-he),tt.__data=new Float32Array(zt.storage/Float32Array.BYTES_PER_ELEMENT),tt.__offset=b,b+=zt.storage}}}let N=b%F;return N>0&&(b+=F-N),R.__size=b,R.__cache={},this}function y(R){let w={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(w.boundary=4,w.storage=4):R.isVector2?(w.boundary=8,w.storage=8):R.isVector3||R.isColor?(w.boundary=16,w.storage=12):R.isVector4?(w.boundary=16,w.storage=16):R.isMatrix3?(w.boundary=48,w.storage=48):R.isMatrix4?(w.boundary=64,w.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),w}function m(R){let w=R.target;w.removeEventListener("dispose",m);let b=a.indexOf(w.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let R in s)i.deleteBuffer(s[R]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ya=class{constructor(t={}){let{canvas:e=dm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let v=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,R=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hi,this.toneMapping=ir,this.toneMappingExposure=1;let b=this,F=!1,N=0,M=0,D=null,C=-1,T=null,k=new Nn,tt=new Nn,Z=null,st=new Ne(0),St=0,nt=e.width,zt=e.height,it=1,qt=null,he=null,pe=new Nn(0,0,nt,zt),Le=new Nn(0,0,nt,zt),Be=!1,yt=new so,Rt=!1,It=!1,Ct=new pn,oe=new pn,jt=new H,Pe=new Nn,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},G=!1;function Xt(){return D===null?it:1}let U=n;function at(P,X){return e.getContext(P,X)}try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",ce,!1),e.addEventListener("webglcontextcreationerror",le,!1),U===null){let X="webgl2";if(U=at(X,P),U===null)throw at(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let et,q,V,Ht,Pt,L,E,K,ut,At,Mt,me,Lt,Yt,Te,Dt,Qt,Ee,be,ee,Ae,We,tn,Y;function ne(){et=new T1(U),et.init(),We=new iv(U,et),q=new _1(U,et,t,We),V=new tv(U,et),q.reverseDepthBuffer&&h&&V.buffers.depth.setReversed(!0),Ht=new C1(U),Pt=new Vx,L=new nv(U,et,V,Pt,q,We,Ht),E=new M1(b),K=new w1(b),ut=new Nm(U),tn=new x1(U,ut),At=new E1(U,ut,Ht,tn),Mt=new I1(U,At,ut,Ht),be=new R1(U,q,L),Dt=new y1(Pt),me=new Bx(b,E,K,et,q,tn,Dt),Lt=new cv(b,Pt),Yt=new Gx,Te=new Kx(et),Ee=new g1(b,E,K,V,Mt,f,c),Qt=new jx(b,Mt,q),Y=new lv(U,Ht,q,V),ee=new v1(U,et,Ht),Ae=new A1(U,et,Ht),Ht.programs=me.programs,b.capabilities=q,b.extensions=et,b.properties=Pt,b.renderLists=Yt,b.shadowMap=Qt,b.state=V,b.info=Ht}ne();let xt=new qh(b,U);this.xr=xt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let P=et.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=et.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(P){P!==void 0&&(it=P,this.setSize(nt,zt,!1))},this.getSize=function(P){return P.set(nt,zt)},this.setSize=function(P,X,lt=!0){if(xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}nt=P,zt=X,e.width=Math.floor(P*it),e.height=Math.floor(X*it),lt===!0&&(e.style.width=P+"px",e.style.height=X+"px"),this.setViewport(0,0,P,X)},this.getDrawingBufferSize=function(P){return P.set(nt*it,zt*it).floor()},this.setDrawingBufferSize=function(P,X,lt){nt=P,zt=X,it=lt,e.width=Math.floor(P*lt),e.height=Math.floor(X*lt),this.setViewport(0,0,P,X)},this.getCurrentViewport=function(P){return P.copy(k)},this.getViewport=function(P){return P.copy(pe)},this.setViewport=function(P,X,lt,ot){P.isVector4?pe.set(P.x,P.y,P.z,P.w):pe.set(P,X,lt,ot),V.viewport(k.copy(pe).multiplyScalar(it).round())},this.getScissor=function(P){return P.copy(Le)},this.setScissor=function(P,X,lt,ot){P.isVector4?Le.set(P.x,P.y,P.z,P.w):Le.set(P,X,lt,ot),V.scissor(tt.copy(Le).multiplyScalar(it).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(P){V.setScissorTest(Be=P)},this.setOpaqueSort=function(P){qt=P},this.setTransparentSort=function(P){he=P},this.getClearColor=function(P){return P.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor.apply(Ee,arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha.apply(Ee,arguments)},this.clear=function(P=!0,X=!0,lt=!0){let ot=0;if(P){let $=!1;if(D!==null){let Wt=D.texture.format;$=Wt===yu||Wt===_u||Wt===vu}if($){let Wt=D.texture.type,Jt=Wt===Hs||Wt===Pr||Wt===io||Wt===xa||Wt===mu||Wt===gu,we=Ee.getClearColor(),ue=Ee.getClearAlpha(),_e=we.r,ye=we.g,ge=we.b;Jt?(v[0]=_e,v[1]=ye,v[2]=ge,v[3]=ue,U.clearBufferuiv(U.COLOR,0,v)):(y[0]=_e,y[1]=ye,y[2]=ge,y[3]=ue,U.clearBufferiv(U.COLOR,0,y))}else ot|=U.COLOR_BUFFER_BIT}X&&(ot|=U.DEPTH_BUFFER_BIT),lt&&(ot|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",le,!1),Yt.dispose(),Te.dispose(),Pt.dispose(),E.dispose(),K.dispose(),Mt.dispose(),tn.dispose(),Y.dispose(),me.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",fr),xt.removeEventListener("sessionend",bn),pi.stop()};function Et(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let P=Ht.autoReset,X=Qt.enabled,lt=Qt.autoUpdate,ot=Qt.needsUpdate,$=Qt.type;ne(),Ht.autoReset=P,Qt.enabled=X,Qt.autoUpdate=lt,Qt.needsUpdate=ot,Qt.type=$}function le(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Oe(P){let X=P.target;X.removeEventListener("dispose",Oe),hn(X)}function hn(P){en(P),Pt.remove(P)}function en(P){let X=Pt.get(P).programs;X!==void 0&&(X.forEach(function(lt){me.releaseProgram(lt)}),P.isShaderMaterial&&me.releaseShaderCache(P))}this.renderBufferDirect=function(P,X,lt,ot,$,Wt){X===null&&(X=ke);let Jt=$.isMesh&&$.matrixWorld.determinant()<0,we=ds(P,X,lt,ot,$);V.setMaterial(ot,Jt);let ue=lt.index,_e=1;if(ot.wireframe===!0){if(ue=At.getWireframeAttribute(lt),ue===void 0)return;_e=2}let ye=lt.drawRange,ge=lt.attributes.position,$e=ye.start*_e,S=(ye.start+ye.count)*_e;Wt!==null&&($e=Math.max($e,Wt.start*_e),S=Math.min(S,(Wt.start+Wt.count)*_e)),ue!==null?($e=Math.max($e,0),S=Math.min(S,ue.count)):ge!=null&&($e=Math.max($e,0),S=Math.min(S,ge.count));let W=S-$e;if(W<0||W===1/0)return;tn.setup($,ot,we,lt,ue);let ht,mt=ee;if(ue!==null&&(ht=ut.get(ue),mt=Ae,mt.setIndex(ht)),$.isMesh)ot.wireframe===!0?(V.setLineWidth(ot.wireframeLinewidth*Xt()),mt.setMode(U.LINES)):mt.setMode(U.TRIANGLES);else if($.isLine){let pt=ot.linewidth;pt===void 0&&(pt=1),V.setLineWidth(pt*Xt()),$.isLineSegments?mt.setMode(U.LINES):$.isLineLoop?mt.setMode(U.LINE_LOOP):mt.setMode(U.LINE_STRIP)}else $.isPoints?mt.setMode(U.POINTS):$.isSprite&&mt.setMode(U.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)mt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))mt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let pt=$._multiDrawStarts,Nt=$._multiDrawCounts,_t=$._multiDrawCount,Ut=ue?ut.get(ue).bytesPerElement:1,Se=Pt.get(ot).currentProgram.getUniforms();for(let bt=0;bt<_t;bt++)Se.setValue(U,"_gl_DrawID",bt),mt.render(pt[bt]/Ut,Nt[bt])}else if($.isInstancedMesh)mt.renderInstances($e,W,$.count);else if(lt.isInstancedBufferGeometry){let pt=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Nt=Math.min(lt.instanceCount,pt);mt.renderInstances($e,W,Nt)}else mt.render($e,W)};function Ce(P,X,lt){P.transparent===!0&&P.side===Ei&&P.forceSinglePass===!1?(P.side=ri,P.needsUpdate=!0,se(P,X,lt),P.side=sr,P.needsUpdate=!0,se(P,X,lt),P.side=Ei):se(P,X,lt)}this.compile=function(P,X,lt=null){lt===null&&(lt=P),p=Te.get(lt),p.init(X),w.push(p),lt.traverseVisible(function($){$.isLight&&$.layers.test(X.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),P!==lt&&P.traverseVisible(function($){$.isLight&&$.layers.test(X.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights();let ot=new Set;return P.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Wt=$.material;if(Wt)if(Array.isArray(Wt))for(let Jt=0;Jt<Wt.length;Jt++){let we=Wt[Jt];Ce(we,lt,$),ot.add(we)}else Ce(Wt,lt,$),ot.add(Wt)}),w.pop(),p=null,ot},this.compileAsync=function(P,X,lt=null){let ot=this.compile(P,X,lt);return new Promise($=>{function Wt(){if(ot.forEach(function(Jt){Pt.get(Jt).currentProgram.isReady()&&ot.delete(Jt)}),ot.size===0){$(P);return}setTimeout(Wt,10)}et.get("KHR_parallel_shader_compile")!==null?Wt():setTimeout(Wt,10)})};let En=null;function Ln(P){En&&En(P)}function fr(){pi.stop()}function bn(){pi.start()}let pi=new Cd;pi.setAnimationLoop(Ln),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(P){En=P,xt.setAnimationLoop(P),P===null?pi.stop():pi.start()},xt.addEventListener("sessionstart",fr),xt.addEventListener("sessionend",bn),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(X),X=xt.getCamera()),P.isScene===!0&&P.onBeforeRender(b,P,X,D),p=Te.get(P,w.length),p.init(X),w.push(p),oe.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),yt.setFromProjectionMatrix(oe),It=this.localClippingEnabled,Rt=Dt.init(this.clippingPlanes,It),m=Yt.get(P,R.length),m.init(),R.push(m),xt.enabled===!0&&xt.isPresenting===!0){let Wt=b.xr.getDepthSensingMesh();Wt!==null&&Qi(Wt,X,-1/0,b.sortObjects)}Qi(P,X,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(qt,he),G=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,G&&Ee.addToRenderList(m,P),this.info.render.frame++,Rt===!0&&Dt.beginShadows();let lt=p.state.shadowsArray;Qt.render(lt,P,X),Rt===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let ot=m.opaque,$=m.transmissive;if(p.setupLights(),X.isArrayCamera){let Wt=X.cameras;if($.length>0)for(let Jt=0,we=Wt.length;Jt<we;Jt++){let ue=Wt[Jt];Ot(ot,$,P,ue)}G&&Ee.render(P);for(let Jt=0,we=Wt.length;Jt<we;Jt++){let ue=Wt[Jt];dr(m,P,ue,ue.viewport)}}else $.length>0&&Ot(ot,$,P,X),G&&Ee.render(P),dr(m,P,X);D!==null&&(L.updateMultisampleRenderTarget(D),L.updateRenderTargetMipmap(D)),P.isScene===!0&&P.onAfterRender(b,P,X),tn.resetDefaultState(),C=-1,T=null,w.pop(),w.length>0?(p=w[w.length-1],Rt===!0&&Dt.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,R.pop(),R.length>0?m=R[R.length-1]:m=null};function Qi(P,X,lt,ot){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)lt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||yt.intersectsSprite(P)){ot&&Pe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(oe);let Jt=Mt.update(P),we=P.material;we.visible&&m.push(P,Jt,we,lt,Pe.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||yt.intersectsObject(P))){let Jt=Mt.update(P),we=P.material;if(ot&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Pe.copy(P.boundingSphere.center)):(Jt.boundingSphere===null&&Jt.computeBoundingSphere(),Pe.copy(Jt.boundingSphere.center)),Pe.applyMatrix4(P.matrixWorld).applyMatrix4(oe)),Array.isArray(we)){let ue=Jt.groups;for(let _e=0,ye=ue.length;_e<ye;_e++){let ge=ue[_e],$e=we[ge.materialIndex];$e&&$e.visible&&m.push(P,Jt,$e,lt,Pe.z,ge)}}else we.visible&&m.push(P,Jt,we,lt,Pe.z,null)}}let Wt=P.children;for(let Jt=0,we=Wt.length;Jt<we;Jt++)Qi(Wt[Jt],X,lt,ot)}function dr(P,X,lt,ot){let $=P.opaque,Wt=P.transmissive,Jt=P.transparent;p.setupLightsView(lt),Rt===!0&&Dt.setGlobalState(b.clippingPlanes,lt),ot&&V.viewport(k.copy(ot)),$.length>0&&Ie($,X,lt),Wt.length>0&&Ie(Wt,X,lt),Jt.length>0&&Ie(Jt,X,lt),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function Ot(P,X,lt,ot){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ot.id]===void 0&&(p.state.transmissionRenderTarget[ot.id]=new Gs(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?mo:Hs,minFilter:Ir,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:on.workingColorSpace}));let Wt=p.state.transmissionRenderTarget[ot.id],Jt=ot.viewport||k;Wt.setSize(Jt.z,Jt.w);let we=b.getRenderTarget();b.setRenderTarget(Wt),b.getClearColor(st),St=b.getClearAlpha(),St<1&&b.setClearColor(16777215,.5),b.clear(),G&&Ee.render(lt);let ue=b.toneMapping;b.toneMapping=ir;let _e=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),p.setupLightsView(ot),Rt===!0&&Dt.setGlobalState(b.clippingPlanes,ot),Ie(P,lt,ot),L.updateMultisampleRenderTarget(Wt),L.updateRenderTargetMipmap(Wt),et.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let ge=0,$e=X.length;ge<$e;ge++){let S=X[ge],W=S.object,ht=S.geometry,mt=S.material,pt=S.group;if(mt.side===Ei&&W.layers.test(ot.layers)){let Nt=mt.side;mt.side=ri,mt.needsUpdate=!0,Es(W,lt,ot,ht,mt,pt),mt.side=Nt,mt.needsUpdate=!0,ye=!0}}ye===!0&&(L.updateMultisampleRenderTarget(Wt),L.updateRenderTargetMipmap(Wt))}b.setRenderTarget(we),b.setClearColor(st,St),_e!==void 0&&(ot.viewport=_e),b.toneMapping=ue}function Ie(P,X,lt){let ot=X.isScene===!0?X.overrideMaterial:null;for(let $=0,Wt=P.length;$<Wt;$++){let Jt=P[$],we=Jt.object,ue=Jt.geometry,_e=ot===null?Jt.material:ot,ye=Jt.group;we.layers.test(lt.layers)&&Es(we,X,lt,ue,_e,ye)}}function Es(P,X,lt,ot,$,Wt){P.onBeforeRender(b,X,lt,ot,$,Wt),P.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),$.onBeforeRender(b,X,lt,ot,P,Wt),$.transparent===!0&&$.side===Ei&&$.forceSinglePass===!1?($.side=ri,$.needsUpdate=!0,b.renderBufferDirect(lt,X,ot,$,P,Wt),$.side=sr,$.needsUpdate=!0,b.renderBufferDirect(lt,X,ot,$,P,Wt),$.side=Ei):b.renderBufferDirect(lt,X,ot,$,P,Wt),P.onAfterRender(b,X,lt,ot,$,Wt)}function se(P,X,lt){X.isScene!==!0&&(X=ke);let ot=Pt.get(P),$=p.state.lights,Wt=p.state.shadowsArray,Jt=$.state.version,we=me.getParameters(P,$.state,Wt,X,lt),ue=me.getProgramCacheKey(we),_e=ot.programs;ot.environment=P.isMeshStandardMaterial?X.environment:null,ot.fog=X.fog,ot.envMap=(P.isMeshStandardMaterial?K:E).get(P.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&P.envMap===null?X.environmentRotation:P.envMapRotation,_e===void 0&&(P.addEventListener("dispose",Oe),_e=new Map,ot.programs=_e);let ye=_e.get(ue);if(ye!==void 0){if(ot.currentProgram===ye&&ot.lightsStateVersion===Jt)return Hn(P,we),ye}else we.uniforms=me.getUniforms(P),P.onBeforeCompile(we,b),ye=me.acquireProgram(we,ue),_e.set(ue,ye),ot.uniforms=we.uniforms;let ge=ot.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ge.clippingPlanes=Dt.uniform),Hn(P,we),ot.needsLights=As(P),ot.lightsStateVersion=Jt,ot.needsLights&&(ge.ambientLightColor.value=$.state.ambient,ge.lightProbe.value=$.state.probe,ge.directionalLights.value=$.state.directional,ge.directionalLightShadows.value=$.state.directionalShadow,ge.spotLights.value=$.state.spot,ge.spotLightShadows.value=$.state.spotShadow,ge.rectAreaLights.value=$.state.rectArea,ge.ltc_1.value=$.state.rectAreaLTC1,ge.ltc_2.value=$.state.rectAreaLTC2,ge.pointLights.value=$.state.point,ge.pointLightShadows.value=$.state.pointShadow,ge.hemisphereLights.value=$.state.hemi,ge.directionalShadowMap.value=$.state.directionalShadowMap,ge.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ge.spotShadowMap.value=$.state.spotShadowMap,ge.spotLightMatrix.value=$.state.spotLightMatrix,ge.spotLightMap.value=$.state.spotLightMap,ge.pointShadowMap.value=$.state.pointShadowMap,ge.pointShadowMatrix.value=$.state.pointShadowMatrix),ot.currentProgram=ye,ot.uniformsList=null,ye}function J(P){if(P.uniformsList===null){let X=P.currentProgram.getUniforms();P.uniformsList=da.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function Hn(P,X){let lt=Pt.get(P);lt.outputColorSpace=X.outputColorSpace,lt.batching=X.batching,lt.batchingColor=X.batchingColor,lt.instancing=X.instancing,lt.instancingColor=X.instancingColor,lt.instancingMorph=X.instancingMorph,lt.skinning=X.skinning,lt.morphTargets=X.morphTargets,lt.morphNormals=X.morphNormals,lt.morphColors=X.morphColors,lt.morphTargetsCount=X.morphTargetsCount,lt.numClippingPlanes=X.numClippingPlanes,lt.numIntersection=X.numClipIntersection,lt.vertexAlphas=X.vertexAlphas,lt.vertexTangents=X.vertexTangents,lt.toneMapping=X.toneMapping}function ds(P,X,lt,ot,$){X.isScene!==!0&&(X=ke),L.resetTextureUnits();let Wt=X.fog,Jt=ot.isMeshStandardMaterial?X.environment:null,we=D===null?b.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ta,ue=(ot.isMeshStandardMaterial?K:E).get(ot.envMap||Jt),_e=ot.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,ye=!!lt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),ge=!!lt.morphAttributes.position,$e=!!lt.morphAttributes.normal,S=!!lt.morphAttributes.color,W=ir;ot.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(W=b.toneMapping);let ht=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,mt=ht!==void 0?ht.length:0,pt=Pt.get(ot),Nt=p.state.lights;if(Rt===!0&&(It===!0||P!==T)){let ze=P===T&&ot.id===C;Dt.setState(ot,P,ze)}let _t=!1;ot.version===pt.__version?(pt.needsLights&&pt.lightsStateVersion!==Nt.state.version||pt.outputColorSpace!==we||$.isBatchedMesh&&pt.batching===!1||!$.isBatchedMesh&&pt.batching===!0||$.isBatchedMesh&&pt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&pt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&pt.instancing===!1||!$.isInstancedMesh&&pt.instancing===!0||$.isSkinnedMesh&&pt.skinning===!1||!$.isSkinnedMesh&&pt.skinning===!0||$.isInstancedMesh&&pt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&pt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&pt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&pt.instancingMorph===!1&&$.morphTexture!==null||pt.envMap!==ue||ot.fog===!0&&pt.fog!==Wt||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==Dt.numPlanes||pt.numIntersection!==Dt.numIntersection)||pt.vertexAlphas!==_e||pt.vertexTangents!==ye||pt.morphTargets!==ge||pt.morphNormals!==$e||pt.morphColors!==S||pt.toneMapping!==W||pt.morphTargetsCount!==mt)&&(_t=!0):(_t=!0,pt.__version=ot.version);let Ut=pt.currentProgram;_t===!0&&(Ut=se(ot,X,$));let Se=!1,bt=!1,Bt=!1,ie=Ut.getUniforms(),de=pt.uniforms;if(V.useProgram(Ut.program)&&(Se=!0,bt=!0,Bt=!0),ot.id!==C&&(C=ot.id,bt=!0),Se||T!==P){V.buffers.depth.getReversed()?(Ct.copy(P.projectionMatrix),mm(Ct),gm(Ct),ie.setValue(U,"projectionMatrix",Ct)):ie.setValue(U,"projectionMatrix",P.projectionMatrix),ie.setValue(U,"viewMatrix",P.matrixWorldInverse);let Fe=ie.map.cameraPosition;Fe!==void 0&&Fe.setValue(U,jt.setFromMatrixPosition(P.matrixWorld)),q.logarithmicDepthBuffer&&ie.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&ie.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),T!==P&&(T=P,bt=!0,Bt=!0)}if($.isSkinnedMesh){ie.setOptional(U,$,"bindMatrix"),ie.setOptional(U,$,"bindMatrixInverse");let ze=$.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),ie.setValue(U,"boneTexture",ze.boneTexture,L))}$.isBatchedMesh&&(ie.setOptional(U,$,"batchingTexture"),ie.setValue(U,"batchingTexture",$._matricesTexture,L),ie.setOptional(U,$,"batchingIdTexture"),ie.setValue(U,"batchingIdTexture",$._indirectTexture,L),ie.setOptional(U,$,"batchingColorTexture"),$._colorsTexture!==null&&ie.setValue(U,"batchingColorTexture",$._colorsTexture,L));let Ye=lt.morphAttributes;if((Ye.position!==void 0||Ye.normal!==void 0||Ye.color!==void 0)&&be.update($,lt,Ut),(bt||pt.receiveShadow!==$.receiveShadow)&&(pt.receiveShadow=$.receiveShadow,ie.setValue(U,"receiveShadow",$.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(de.envMap.value=ue,de.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&X.environment!==null&&(de.envMapIntensity.value=X.environmentIntensity),bt&&(ie.setValue(U,"toneMappingExposure",b.toneMappingExposure),pt.needsLights&&Gi(de,Bt),Wt&&ot.fog===!0&&Lt.refreshFogUniforms(de,Wt),Lt.refreshMaterialUniforms(de,ot,it,zt,p.state.transmissionRenderTarget[P.id]),da.upload(U,J(pt),de,L)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(da.upload(U,J(pt),de,L),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&ie.setValue(U,"center",$.center),ie.setValue(U,"modelViewMatrix",$.modelViewMatrix),ie.setValue(U,"normalMatrix",$.normalMatrix),ie.setValue(U,"modelMatrix",$.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){let ze=ot.uniformsGroups;for(let Fe=0,fn=ze.length;Fe<fn;Fe++){let Dn=ze[Fe];Y.update(Dn,Ut),Y.bind(Dn,Ut)}}return Ut}function Gi(P,X){P.ambientLightColor.needsUpdate=X,P.lightProbe.needsUpdate=X,P.directionalLights.needsUpdate=X,P.directionalLightShadows.needsUpdate=X,P.pointLights.needsUpdate=X,P.pointLightShadows.needsUpdate=X,P.spotLights.needsUpdate=X,P.spotLightShadows.needsUpdate=X,P.rectAreaLights.needsUpdate=X,P.hemisphereLights.needsUpdate=X}function As(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(P,X,lt){Pt.get(P.texture).__webglTexture=X,Pt.get(P.depthTexture).__webglTexture=lt;let ot=Pt.get(P);ot.__hasExternalTextures=!0,ot.__autoAllocateDepthBuffer=lt===void 0,ot.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,X){let lt=Pt.get(P);lt.__webglFramebuffer=X,lt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(P,X=0,lt=0){D=P,N=X,M=lt;let ot=!0,$=null,Wt=!1,Jt=!1;if(P){let ue=Pt.get(P);if(ue.__useDefaultFramebuffer!==void 0)V.bindFramebuffer(U.FRAMEBUFFER,null),ot=!1;else if(ue.__webglFramebuffer===void 0)L.setupRenderTarget(P);else if(ue.__hasExternalTextures)L.rebindTextures(P,Pt.get(P.texture).__webglTexture,Pt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ge=P.depthTexture;if(ue.__boundDepthTexture!==ge){if(ge!==null&&Pt.has(ge)&&(P.width!==ge.image.width||P.height!==ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(P)}}let _e=P.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(Jt=!0);let ye=Pt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ye[X])?$=ye[X][lt]:$=ye[X],Wt=!0):P.samples>0&&L.useMultisampledRTT(P)===!1?$=Pt.get(P).__webglMultisampledFramebuffer:Array.isArray(ye)?$=ye[lt]:$=ye,k.copy(P.viewport),tt.copy(P.scissor),Z=P.scissorTest}else k.copy(pe).multiplyScalar(it).floor(),tt.copy(Le).multiplyScalar(it).floor(),Z=Be;if(V.bindFramebuffer(U.FRAMEBUFFER,$)&&ot&&V.drawBuffers(P,$),V.viewport(k),V.scissor(tt),V.setScissorTest(Z),Wt){let ue=Pt.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+X,ue.__webglTexture,lt)}else if(Jt){let ue=Pt.get(P.texture),_e=X||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,ue.__webglTexture,lt||0,_e)}C=-1},this.readRenderTargetPixels=function(P,X,lt,ot,$,Wt,Jt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Pt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Jt!==void 0&&(we=we[Jt]),we){V.bindFramebuffer(U.FRAMEBUFFER,we);try{let ue=P.texture,_e=ue.format,ye=ue.type;if(!q.textureFormatReadable(_e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!q.textureTypeReadable(ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=P.width-ot&&lt>=0&&lt<=P.height-$&&U.readPixels(X,lt,ot,$,We.convert(_e),We.convert(ye),Wt)}finally{let ue=D!==null?Pt.get(D).__webglFramebuffer:null;V.bindFramebuffer(U.FRAMEBUFFER,ue)}}},this.readRenderTargetPixelsAsync=async function(P,X,lt,ot,$,Wt,Jt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Pt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Jt!==void 0&&(we=we[Jt]),we){let ue=P.texture,_e=ue.format,ye=ue.type;if(!q.textureFormatReadable(_e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!q.textureTypeReadable(ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=P.width-ot&&lt>=0&&lt<=P.height-$){V.bindFramebuffer(U.FRAMEBUFFER,we);let ge=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ge),U.bufferData(U.PIXEL_PACK_BUFFER,Wt.byteLength,U.STREAM_READ),U.readPixels(X,lt,ot,$,We.convert(_e),We.convert(ye),0);let $e=D!==null?Pt.get(D).__webglFramebuffer:null;V.bindFramebuffer(U.FRAMEBUFFER,$e);let S=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await pm(U,S,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ge),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Wt),U.deleteBuffer(ge),U.deleteSync(S),Wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,X=null,lt=0){P.isTexture!==!0&&(Ja("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,P=arguments[1]);let ot=Math.pow(2,-lt),$=Math.floor(P.image.width*ot),Wt=Math.floor(P.image.height*ot),Jt=X!==null?X.x:0,we=X!==null?X.y:0;L.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,lt,0,0,Jt,we,$,Wt),V.unbindTexture()},this.copyTextureToTexture=function(P,X,lt=null,ot=null,$=0){P.isTexture!==!0&&(Ja("WebGLRenderer: copyTextureToTexture function signature has changed."),ot=arguments[0]||null,P=arguments[1],X=arguments[2],$=arguments[3]||0,lt=null);let Wt,Jt,we,ue,_e,ye,ge,$e,S,W=P.isCompressedTexture?P.mipmaps[$]:P.image;lt!==null?(Wt=lt.max.x-lt.min.x,Jt=lt.max.y-lt.min.y,we=lt.isBox3?lt.max.z-lt.min.z:1,ue=lt.min.x,_e=lt.min.y,ye=lt.isBox3?lt.min.z:0):(Wt=W.width,Jt=W.height,we=W.depth||1,ue=0,_e=0,ye=0),ot!==null?(ge=ot.x,$e=ot.y,S=ot.z):(ge=0,$e=0,S=0);let ht=We.convert(X.format),mt=We.convert(X.type),pt;X.isData3DTexture?(L.setTexture3D(X,0),pt=U.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(L.setTexture2DArray(X,0),pt=U.TEXTURE_2D_ARRAY):(L.setTexture2D(X,0),pt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,X.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,X.unpackAlignment);let Nt=U.getParameter(U.UNPACK_ROW_LENGTH),_t=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ut=U.getParameter(U.UNPACK_SKIP_PIXELS),Se=U.getParameter(U.UNPACK_SKIP_ROWS),bt=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,W.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,W.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ue),U.pixelStorei(U.UNPACK_SKIP_ROWS,_e),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ye);let Bt=P.isDataArrayTexture||P.isData3DTexture,ie=X.isDataArrayTexture||X.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let de=Pt.get(P),Ye=Pt.get(X),ze=Pt.get(de.__renderTarget),Fe=Pt.get(Ye.__renderTarget);V.bindFramebuffer(U.READ_FRAMEBUFFER,ze.__webglFramebuffer),V.bindFramebuffer(U.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let fn=0;fn<we;fn++)Bt&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.get(P).__webglTexture,$,ye+fn),P.isDepthTexture?(ie&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.get(X).__webglTexture,$,S+fn),U.blitFramebuffer(ue,_e,Wt,Jt,ge,$e,Wt,Jt,U.DEPTH_BUFFER_BIT,U.NEAREST)):ie?U.copyTexSubImage3D(pt,$,ge,$e,S+fn,ue,_e,Wt,Jt):U.copyTexSubImage2D(pt,$,ge,$e,S+fn,ue,_e,Wt,Jt);V.bindFramebuffer(U.READ_FRAMEBUFFER,null),V.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ie?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(pt,$,ge,$e,S,Wt,Jt,we,ht,mt,W.data):X.isCompressedArrayTexture?U.compressedTexSubImage3D(pt,$,ge,$e,S,Wt,Jt,we,ht,W.data):U.texSubImage3D(pt,$,ge,$e,S,Wt,Jt,we,ht,mt,W):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,$,ge,$e,Wt,Jt,ht,mt,W.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,$,ge,$e,W.width,W.height,ht,W.data):U.texSubImage2D(U.TEXTURE_2D,$,ge,$e,Wt,Jt,ht,mt,W);U.pixelStorei(U.UNPACK_ROW_LENGTH,Nt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_t),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ut),U.pixelStorei(U.UNPACK_SKIP_ROWS,Se),U.pixelStorei(U.UNPACK_SKIP_IMAGES,bt),$===0&&X.generateMipmaps&&U.generateMipmap(pt),V.unbindTexture()},this.copyTextureToTexture3D=function(P,X,lt=null,ot=null,$=0){return P.isTexture!==!0&&(Ja("WebGLRenderer: copyTextureToTexture3D function signature has changed."),lt=arguments[0]||null,ot=arguments[1]||null,P=arguments[2],X=arguments[3],$=arguments[4]||0),Ja('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,X,lt,ot,$)},this.initRenderTarget=function(P){Pt.get(P).__webglFramebuffer===void 0&&L.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?L.setTextureCube(P,0):P.isData3DTexture?L.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?L.setTexture2DArray(P,0):L.setTexture2D(P,0),V.unbindTexture()},this.resetState=function(){N=0,M=0,D=null,V.reset(),tn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Os}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=on._getDrawingBufferColorSpace(t),e.unpackColorSpace=on._getUnpackColorSpace()}};var wc=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ne(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},lr=class extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Rh,this.updateRanges=[],this.version=0,this.uuid=Bs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},wi=new H,Tc=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)wi.fromBufferAttribute(this,e),wi.applyMatrix4(t),this.setXYZ(e,wi.x,wi.y,wi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wi.fromBufferAttribute(this,e),wi.applyNormalMatrix(t),this.setXYZ(e,wi.x,wi.y,wi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wi.fromBufferAttribute(this,e),wi.transformDirection(t),this.setXYZ(e,wi.x,wi.y,wi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=_s(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=_n(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=_n(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_n(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_n(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_n(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_s(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_s(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_s(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_s(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),s=_n(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=_n(e,this.array),n=_n(n,this.array),s=_n(s,this.array),r=_n(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ro=class extends Xs{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ia,Xa=new H,sa=new H,ra=new H,aa=new ae,qa=new ae,Dd=new pn,Jo=new H,Ya=new H,$o=new H,Qf=new ae,Ol=new ae,td=new ae,Ec=class extends Bn{constructor(t=new ro){if(super(),this.isSprite=!0,this.type="Sprite",ia===void 0){ia=new Pn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Yh(e,5);ia.setIndex([0,1,2,0,2,3]),ia.setAttribute("position",new Tc(n,3,0,!1)),ia.setAttribute("uv",new Tc(n,2,3,!1))}this.geometry=ia,this.material=t,this.center=new ae(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sa.setFromMatrixScale(this.matrixWorld),Dd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ra.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sa.multiplyScalar(-ra.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;jo(Jo.set(-.5,-.5,0),ra,a,sa,s,r),jo(Ya.set(.5,-.5,0),ra,a,sa,s,r),jo($o.set(.5,.5,0),ra,a,sa,s,r),Qf.set(0,0),Ol.set(1,0),td.set(1,1);let o=t.ray.intersectTriangle(Jo,Ya,$o,!1,Xa);if(o===null&&(jo(Ya.set(-.5,.5,0),ra,a,sa,s,r),Ol.set(0,1),o=t.ray.intersectTriangle(Jo,$o,Ya,!1,Xa),o===null))return;let c=t.ray.origin.distanceTo(Xa);c<t.near||c>t.far||e.push({distance:c,point:Xa.clone(),uv:er.getInterpolation(Xa,Jo,Ya,$o,Qf,Ol,td,new ae),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function jo(i,t,e,n,s,r){aa.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(qa.x=r*aa.x-s*aa.y,qa.y=s*aa.x+r*aa.y):qa.copy(aa),i.copy(t),i.x+=qa.x,i.y+=qa.y,i.applyMatrix4(Dd)}var Zh=class extends Pi{constructor(t=null,e=1,n=1,s,r,a,o,c,l=ki,u=ki,d,h){super(null,a,o,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ac=class extends Tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},oa=new pn,ed=new pn,Qo=[],nd=new Ws,hv=new pn,Za=new zn,Ka=new ar,Ma=class extends zn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ac(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ws),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oa),nd.copy(t.boundingBox).applyMatrix4(oa),this.boundingBox.union(nd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ar),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,oa),Ka.copy(t.boundingSphere).applyMatrix4(oa),this.boundingSphere.union(Ka)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Za.geometry=this.geometry,Za.material=this.material,Za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ka.copy(this.boundingSphere),Ka.applyMatrix4(n),t.ray.intersectsSphere(Ka)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,oa),ed.multiplyMatrices(n,oa),Za.matrixWorld=ed,Za.raycast(t,Qo);for(let a=0,o=Qo.length;a<o;a++){let c=Qo[a];c.instanceId=r,c.object=this,e.push(c)}Qo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ac(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zh(new Float32Array(s*this.count),s,this.count,xu,Ms));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ao=class extends Xs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},id=new pn,Kh=new gc,tc=new ar,ec=new H,Cc=class extends Bn{constructor(t=new Pn,e=new ao){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(s),tc.radius+=r,t.ray.intersectsSphere(tc)===!1)return;id.copy(s).invert(),Kh.copy(t.ray).applyMatrix4(id);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let v=h,y=f;v<y;v++){let m=l.getX(v);ec.fromBufferAttribute(d,m),sd(ec,m,c,s,t,e,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let v=h,y=f;v<y;v++)ec.fromBufferAttribute(d,v),sd(ec,v,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function sd(i,t,e,n,s,r,a){let o=Kh.distanceSqToPoint(i);if(o<e){let c=new H;Kh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Lr=class extends Pi{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ki=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ae:new H);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new H,s=[],r=[],a=[],o=new H,c=new pn;for(let f=0;f<=t;f++){let v=f/t;s[f]=this.getTangentAt(v,new H)}r[0]=new H,a[0]=new H;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(_i(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,v))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(_i(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let v=1;v<=t;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],f*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},oo=class extends Ki{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ae){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*u-f*d+this.aX,l=h*d+f*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Jh=class extends oo{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bu(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+d)+(c-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var nc=new H,Bl=new bu,Vl=new bu,Hl=new bu,Dr=class extends Ki{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(nc.subVectors(s[0],s[1]).add(s[0]),l=nc);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(nc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=nc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);y<1e-4&&(y=1),v<1e-4&&(v=y),m<1e-4&&(m=y),Bl.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,v,y,m),Vl.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,v,y,m),Hl.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,v,y,m)}else this.curveType==="catmullrom"&&(Bl.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),Vl.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),Hl.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return n.set(Bl.calc(c),Vl.calc(c),Hl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function rd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function uv(i,t){let e=1-i;return e*e*t}function fv(i,t){return 2*(1-i)*i*t}function dv(i,t){return i*i*t}function Qa(i,t,e,n){return uv(i,t)+fv(i,e)+dv(i,n)}function pv(i,t){let e=1-i;return e*e*e*t}function mv(i,t){let e=1-i;return 3*e*e*i*t}function gv(i,t){return 3*(1-i)*i*i*t}function xv(i,t){return i*i*i*t}function to(i,t,e,n,s){return pv(i,t)+mv(i,e)+gv(i,n)+xv(i,s)}var Rc=class extends Ki{constructor(t=new ae,e=new ae,n=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ae){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(to(t,s.x,r.x,a.x,o.x),to(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$h=class extends Ki{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(to(t,s.x,r.x,a.x,o.x),to(t,s.y,r.y,a.y,o.y),to(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ic=class extends Ki{constructor(t=new ae,e=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ae){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ae){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jh=class extends Ki{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pc=class extends Ki{constructor(t=new ae,e=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ae){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qa(t,s.x,r.x,a.x),Qa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lc=class extends Ki{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qa(t,s.x,r.x,a.x),Qa(t,s.y,r.y,a.y),Qa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dc=class extends Ki{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ae){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(rd(o,c.x,l.x,u.x,d.x),rd(o,c.y,l.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ae().fromArray(s))}return this}},Uc=Object.freeze({__proto__:null,ArcCurve:Jh,CatmullRomCurve3:Dr,CubicBezierCurve:Rc,CubicBezierCurve3:$h,EllipseCurve:oo,LineCurve:Ic,LineCurve3:jh,QuadraticBezierCurve:Pc,QuadraticBezierCurve3:Lc,SplineCurve:Dc}),Qh=class extends Ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Uc[s.type]().fromJSON(s))}return this}},Nc=class extends Qh{constructor(t){super(),this.type="Path",this.currentPoint=new ae,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ic(this.currentPoint.clone(),new ae(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Pc(this.currentPoint.clone(),new ae(t,e),new ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Rc(this.currentPoint.clone(),new ae(t,e),new ae(n,s),new ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Dc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new oo(t,e,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var zc=class i extends Pn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new H,u=new ae;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let f=n+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new cn(a,3)),this.setAttribute("normal",new cn(o,3)),this.setAttribute("uv",new cn(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yi=class i extends Pn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],v=0,y=[],m=n/2,p=0;R(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new cn(d,3)),this.setAttribute("normal",new cn(h,3)),this.setAttribute("uv",new cn(f,2));function R(){let b=new H,F=new H,N=0,M=(e-t)/n;for(let D=0;D<=r;D++){let C=[],T=D/r,k=T*(e-t)+t;for(let tt=0;tt<=s;tt++){let Z=tt/s,st=Z*c+o,St=Math.sin(st),nt=Math.cos(st);F.x=k*St,F.y=-T*n+m,F.z=k*nt,d.push(F.x,F.y,F.z),b.set(St,M,nt).normalize(),h.push(b.x,b.y,b.z),f.push(Z,1-T),C.push(v++)}y.push(C)}for(let D=0;D<s;D++)for(let C=0;C<r;C++){let T=y[C][D],k=y[C+1][D],tt=y[C+1][D+1],Z=y[C][D+1];(t>0||C!==0)&&(u.push(T,k,Z),N+=3),(e>0||C!==r-1)&&(u.push(k,tt,Z),N+=3)}l.addGroup(p,N,0),p+=N}function w(b){let F=v,N=new ae,M=new H,D=0,C=b===!0?t:e,T=b===!0?1:-1;for(let tt=1;tt<=s;tt++)d.push(0,m*T,0),h.push(0,T,0),f.push(.5,.5),v++;let k=v;for(let tt=0;tt<=s;tt++){let st=tt/s*c+o,St=Math.cos(st),nt=Math.sin(st);M.x=C*nt,M.y=m*T,M.z=C*St,d.push(M.x,M.y,M.z),h.push(0,T,0),N.x=St*.5+.5,N.y=nt*.5*T+.5,f.push(N.x,N.y),v++}for(let tt=0;tt<s;tt++){let Z=F+tt,st=k+tt;b===!0?u.push(st,st+1,Z):u.push(st+1,st,Z),D+=3}l.addGroup(p,D,b===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var co=class extends Nc{constructor(t){super(t),this.uuid=Bs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Nc().fromJSON(s))}return this}},vv={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ud(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,u,d,h,f;if(n&&(r=Sv(i,t,r,e)),i.length>80*e){o=l=i[0],c=u=i[1];for(let v=e;v<s;v+=e)d=i[v],h=i[v+1],d<o&&(o=d),h<c&&(c=h),d>l&&(l=d),h>u&&(u=h);f=Math.max(l-o,u-c),f=f!==0?32767/f:0}return lo(r,a,e,o,c,f,0),a}};function Ud(i,t,e,n,s){let r,a;if(s===Uv(i,t,e,n)>0)for(r=t;r<e;r+=n)a=ad(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=ad(r,i[r],i[r+1],a);return a&&Wc(a,a.next)&&(uo(a),a=a.next),a}function Ur(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Wc(e,e.next)||Rn(e.prev,e,e.next)===0)){if(uo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function lo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Cv(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?yv(i,n,s,r):_v(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),uo(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Mv(Ur(i),t,e),lo(i,t,e,n,s,r,2)):a===2&&bv(i,t,e,n,s,r):lo(Ur(i),t,e,n,s,r,1);break}}}function _v(i){let t=i.prev,e=i,n=i.next;if(Rn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,u=s<r?s<a?s:a:r<a?r:a,d=o<c?o<l?o:l:c<l?c:l,h=s>r?s>a?s:a:r>a?r:a,f=o>c?o>l?o:l:c>l?c:l,v=n.next;for(;v!==t;){if(v.x>=u&&v.x<=h&&v.y>=d&&v.y<=f&&la(s,o,r,c,a,l,v.x,v.y)&&Rn(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function yv(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Rn(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,d=r.y,h=a.y,f=o<c?o<l?o:l:c<l?c:l,v=u<d?u<h?u:h:d<h?d:h,y=o>c?o>l?o:l:c>l?c:l,m=u>d?u>h?u:h:d>h?d:h,p=tu(f,v,t,e,n),R=tu(y,m,t,e,n),w=i.prevZ,b=i.nextZ;for(;w&&w.z>=p&&b&&b.z<=R;){if(w.x>=f&&w.x<=y&&w.y>=v&&w.y<=m&&w!==s&&w!==a&&la(o,u,c,d,l,h,w.x,w.y)&&Rn(w.prev,w,w.next)>=0||(w=w.prevZ,b.x>=f&&b.x<=y&&b.y>=v&&b.y<=m&&b!==s&&b!==a&&la(o,u,c,d,l,h,b.x,b.y)&&Rn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;w&&w.z>=p;){if(w.x>=f&&w.x<=y&&w.y>=v&&w.y<=m&&w!==s&&w!==a&&la(o,u,c,d,l,h,w.x,w.y)&&Rn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;b&&b.z<=R;){if(b.x>=f&&b.x<=y&&b.y>=v&&b.y<=m&&b!==s&&b!==a&&la(o,u,c,d,l,h,b.x,b.y)&&Rn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Mv(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Wc(s,r)&&Nd(s,n,n.next,r)&&ho(s,r)&&ho(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),uo(n),uo(n.next),n=i=r),n=n.next}while(n!==i);return Ur(n)}function bv(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Pv(a,o)){let c=zd(a,o);a=Ur(a,a.next),c=Ur(c,c.next),lo(a,t,e,n,s,r,0),lo(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Sv(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Ud(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Iv(l));for(s.sort(wv),r=0;r<s.length;r++)e=Tv(s[r],e);return e}function wv(i,t){return i.x-t.x}function Tv(i,t){let e=Ev(i,t);if(!e)return t;let n=zd(e,i);return Ur(n,n.next),Ur(e,e.next)}function Ev(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let h=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=r&&h>n&&(n=h,s=e.x<e.next.x?e:e.next,h===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,u=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&la(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),ho(e,i)&&(d<u||d===u&&(e.x>s.x||e.x===s.x&&Av(s,e)))&&(s=e,u=d)),e=e.next;while(e!==o);return s}function Av(i,t){return Rn(i.prev,i,t.prev)<0&&Rn(t.next,i,i.next)<0}function Cv(i,t,e,n){let s=i;do s.z===0&&(s.z=tu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Rv(s)}function Rv(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function tu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Iv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function la(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Pv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Lv(i,t)&&(ho(i,t)&&ho(t,i)&&Dv(i,t)&&(Rn(i.prev,i,t.prev)||Rn(i,t.prev,t))||Wc(i,t)&&Rn(i.prev,i,i.next)>0&&Rn(t.prev,t,t.next)>0)}function Rn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Wc(i,t){return i.x===t.x&&i.y===t.y}function Nd(i,t,e,n){let s=sc(Rn(i,t,e)),r=sc(Rn(i,t,n)),a=sc(Rn(e,n,i)),o=sc(Rn(e,n,t));return!!(s!==r&&a!==o||s===0&&ic(i,e,t)||r===0&&ic(i,n,t)||a===0&&ic(e,i,n)||o===0&&ic(e,t,n))}function ic(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function sc(i){return i>0?1:i<0?-1:0}function Lv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Nd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ho(i,t){return Rn(i.prev,i,i.next)<0?Rn(i,t,i.next)>=0&&Rn(i,i.prev,t)>=0:Rn(i,t,i.prev)<0||Rn(i,i.next,t)<0}function Dv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function zd(i,t){let e=new eu(i.i,i.x,i.y),n=new eu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ad(i,t,e,n){let s=new eu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function uo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function eu(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Uv(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var eo=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];od(t),cd(n,t);let a=t.length;e.forEach(od);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,cd(n,e[c]);let o=vv.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function od(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function cd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Fc=class i extends Pn{constructor(t=new co([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new cn(s,3)),this.setAttribute("uv",new cn(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,R=e.UVGenerator!==void 0?e.UVGenerator:Nv,w,b=!1,F,N,M,D;p&&(w=p.getSpacedPoints(u),b=!0,h=!1,F=p.computeFrenetFrames(u,!1),N=new H,M=new H,D=new H),h||(m=0,f=0,v=0,y=0);let C=o.extractPoints(l),T=C.shape,k=C.holes;if(!eo.isClockWise(T)){T=T.reverse();for(let G=0,Xt=k.length;G<Xt;G++){let U=k[G];eo.isClockWise(U)&&(k[G]=U.reverse())}}let Z=eo.triangulateShape(T,k),st=T;for(let G=0,Xt=k.length;G<Xt;G++){let U=k[G];T=T.concat(U)}function St(G,Xt,U){return Xt||console.error("THREE.ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(Xt,U)}let nt=T.length,zt=Z.length;function it(G,Xt,U){let at,et,q,V=G.x-Xt.x,Ht=G.y-Xt.y,Pt=U.x-G.x,L=U.y-G.y,E=V*V+Ht*Ht,K=V*L-Ht*Pt;if(Math.abs(K)>Number.EPSILON){let ut=Math.sqrt(E),At=Math.sqrt(Pt*Pt+L*L),Mt=Xt.x-Ht/ut,me=Xt.y+V/ut,Lt=U.x-L/At,Yt=U.y+Pt/At,Te=((Lt-Mt)*L-(Yt-me)*Pt)/(V*L-Ht*Pt);at=Mt+V*Te-G.x,et=me+Ht*Te-G.y;let Dt=at*at+et*et;if(Dt<=2)return new ae(at,et);q=Math.sqrt(Dt/2)}else{let ut=!1;V>Number.EPSILON?Pt>Number.EPSILON&&(ut=!0):V<-Number.EPSILON?Pt<-Number.EPSILON&&(ut=!0):Math.sign(Ht)===Math.sign(L)&&(ut=!0),ut?(at=-Ht,et=V,q=Math.sqrt(E)):(at=V,et=Ht,q=Math.sqrt(E/2))}return new ae(at/q,et/q)}let qt=[];for(let G=0,Xt=st.length,U=Xt-1,at=G+1;G<Xt;G++,U++,at++)U===Xt&&(U=0),at===Xt&&(at=0),qt[G]=it(st[G],st[U],st[at]);let he=[],pe,Le=qt.concat();for(let G=0,Xt=k.length;G<Xt;G++){let U=k[G];pe=[];for(let at=0,et=U.length,q=et-1,V=at+1;at<et;at++,q++,V++)q===et&&(q=0),V===et&&(V=0),pe[at]=it(U[at],U[q],U[V]);he.push(pe),Le=Le.concat(pe)}for(let G=0;G<m;G++){let Xt=G/m,U=f*Math.cos(Xt*Math.PI/2),at=v*Math.sin(Xt*Math.PI/2)+y;for(let et=0,q=st.length;et<q;et++){let V=St(st[et],qt[et],at);Ct(V.x,V.y,-U)}for(let et=0,q=k.length;et<q;et++){let V=k[et];pe=he[et];for(let Ht=0,Pt=V.length;Ht<Pt;Ht++){let L=St(V[Ht],pe[Ht],at);Ct(L.x,L.y,-U)}}}let Be=v+y;for(let G=0;G<nt;G++){let Xt=h?St(T[G],Le[G],Be):T[G];b?(M.copy(F.normals[0]).multiplyScalar(Xt.x),N.copy(F.binormals[0]).multiplyScalar(Xt.y),D.copy(w[0]).add(M).add(N),Ct(D.x,D.y,D.z)):Ct(Xt.x,Xt.y,0)}for(let G=1;G<=u;G++)for(let Xt=0;Xt<nt;Xt++){let U=h?St(T[Xt],Le[Xt],Be):T[Xt];b?(M.copy(F.normals[G]).multiplyScalar(U.x),N.copy(F.binormals[G]).multiplyScalar(U.y),D.copy(w[G]).add(M).add(N),Ct(D.x,D.y,D.z)):Ct(U.x,U.y,d/u*G)}for(let G=m-1;G>=0;G--){let Xt=G/m,U=f*Math.cos(Xt*Math.PI/2),at=v*Math.sin(Xt*Math.PI/2)+y;for(let et=0,q=st.length;et<q;et++){let V=St(st[et],qt[et],at);Ct(V.x,V.y,d+U)}for(let et=0,q=k.length;et<q;et++){let V=k[et];pe=he[et];for(let Ht=0,Pt=V.length;Ht<Pt;Ht++){let L=St(V[Ht],pe[Ht],at);b?Ct(L.x,L.y+w[u-1].y,w[u-1].x+U):Ct(L.x,L.y,d+U)}}}yt(),Rt();function yt(){let G=s.length/3;if(h){let Xt=0,U=nt*Xt;for(let at=0;at<zt;at++){let et=Z[at];oe(et[2]+U,et[1]+U,et[0]+U)}Xt=u+m*2,U=nt*Xt;for(let at=0;at<zt;at++){let et=Z[at];oe(et[0]+U,et[1]+U,et[2]+U)}}else{for(let Xt=0;Xt<zt;Xt++){let U=Z[Xt];oe(U[2],U[1],U[0])}for(let Xt=0;Xt<zt;Xt++){let U=Z[Xt];oe(U[0]+nt*u,U[1]+nt*u,U[2]+nt*u)}}n.addGroup(G,s.length/3-G,0)}function Rt(){let G=s.length/3,Xt=0;It(st,Xt),Xt+=st.length;for(let U=0,at=k.length;U<at;U++){let et=k[U];It(et,Xt),Xt+=et.length}n.addGroup(G,s.length/3-G,1)}function It(G,Xt){let U=G.length;for(;--U>=0;){let at=U,et=U-1;et<0&&(et=G.length-1);for(let q=0,V=u+m*2;q<V;q++){let Ht=nt*q,Pt=nt*(q+1),L=Xt+at+Ht,E=Xt+et+Ht,K=Xt+et+Pt,ut=Xt+at+Pt;jt(L,E,K,ut)}}}function Ct(G,Xt,U){c.push(G),c.push(Xt),c.push(U)}function oe(G,Xt,U){Pe(G),Pe(Xt),Pe(U);let at=s.length/3,et=R.generateTopUV(n,s,at-3,at-2,at-1);ke(et[0]),ke(et[1]),ke(et[2])}function jt(G,Xt,U,at){Pe(G),Pe(Xt),Pe(at),Pe(Xt),Pe(U),Pe(at);let et=s.length/3,q=R.generateSideWallUV(n,s,et-6,et-3,et-2,et-1);ke(q[0]),ke(q[1]),ke(q[3]),ke(q[1]),ke(q[2]),ke(q[3])}function Pe(G){s.push(c[G*3+0]),s.push(c[G*3+1]),s.push(c[G*3+2])}function ke(G){r.push(G.x),r.push(G.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return zv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Uc[s.type]().fromJSON(s)),new i(n,t.options)}},Nv={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new ae(r,a),new ae(o,c),new ae(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],d=t[n*3+2],h=t[s*3],f=t[s*3+1],v=t[s*3+2],y=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new ae(a,1-c),new ae(l,1-d),new ae(h,1-v),new ae(y,1-p)]:[new ae(o,1-c),new ae(u,1-d),new ae(f,1-v),new ae(m,1-p)]}};function zv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fo=class i extends Pn{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],u=[],d=t,h=(e-t)/s,f=new H,v=new ae;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),v.x=(f.x/e+1)/2,v.y=(f.y/e+1)/2,u.push(v.x,v.y)}d+=h}for(let y=0;y<s;y++){let m=y*(n+1);for(let p=0;p<n;p++){let R=p+m,w=R,b=R+n+1,F=R+n+2,N=R+1;o.push(w,b,N),o.push(b,F,N)}}this.setIndex(o),this.setAttribute("position",new cn(c,3)),this.setAttribute("normal",new cn(l,3)),this.setAttribute("uv",new cn(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var cs=class i extends Pn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new H,h=new H,f=[],v=[],y=[],m=[];for(let p=0;p<=n;p++){let R=[],w=p/n,b=0;p===0&&a===0?b=.5/e:p===n&&c===Math.PI&&(b=-.5/e);for(let F=0;F<=e;F++){let N=F/e;d.x=-t*Math.cos(s+N*r)*Math.sin(a+w*o),d.y=t*Math.cos(a+w*o),d.z=t*Math.sin(s+N*r)*Math.sin(a+w*o),v.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),m.push(N+b,1-w),R.push(l++)}u.push(R)}for(let p=0;p<n;p++)for(let R=0;R<e;R++){let w=u[p][R+1],b=u[p][R],F=u[p+1][R],N=u[p+1][R+1];(p!==0||a>0)&&f.push(w,b,N),(p!==n-1||c<Math.PI)&&f.push(b,F,N)}this.setIndex(f),this.setAttribute("position",new cn(v,3)),this.setAttribute("normal",new cn(y,3)),this.setAttribute("uv",new cn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var hr=class i extends Pn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],u=new H,d=new H,h=new H;for(let f=0;f<=n;f++)for(let v=0;v<=s;v++){let y=v/s*r,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),h.subVectors(d,u).normalize(),c.push(h.x,h.y,h.z),l.push(v/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let v=1;v<=s;v++){let y=(s+1)*f+v-1,m=(s+1)*(f-1)+v-1,p=(s+1)*(f-1)+v,R=(s+1)*f+v;a.push(y,m,R),a.push(m,p,R)}this.setIndex(a),this.setAttribute("position",new cn(o,3)),this.setAttribute("normal",new cn(c,3)),this.setAttribute("uv",new cn(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var kc=class i extends Pn{constructor(t=new Lc(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,c=new H,l=new ae,u=new H,d=[],h=[],f=[],v=[];y(),this.setIndex(v),this.setAttribute("position",new cn(d,3)),this.setAttribute("normal",new cn(h,3)),this.setAttribute("uv",new cn(f,2));function y(){for(let w=0;w<e;w++)m(w);m(r===!1?e:0),R(),p()}function m(w){u=t.getPointAt(w/e,u);let b=a.normals[w],F=a.binormals[w];for(let N=0;N<=s;N++){let M=N/s*Math.PI*2,D=Math.sin(M),C=-Math.cos(M);c.x=C*b.x+D*F.x,c.y=C*b.y+D*F.y,c.z=C*b.z+D*F.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,d.push(o.x,o.y,o.z)}}function p(){for(let w=1;w<=e;w++)for(let b=1;b<=s;b++){let F=(s+1)*(w-1)+(b-1),N=(s+1)*w+(b-1),M=(s+1)*w+b,D=(s+1)*(w-1)+b;v.push(F,N,D),v.push(N,M,D)}}function R(){for(let w=0;w<=e;w++)for(let b=0;b<=s;b++)l.x=w/e,l.y=b/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Uc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var bs=class extends Xs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sd,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function rc(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ba=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nu=class extends ba{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sf,endingEnd:sf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case rf:r=t,o=2*e-n;break;case af:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case rf:a=t,c=2*n-e;break;case af:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,v=(n-e)/(s-e),y=v*v,m=y*v,p=-h*m+2*h*y-h*v,R=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*v+1,w=(-1-f)*m+(1.5+f)*y+.5*v,b=f*m-f*y;for(let F=0;F!==o;++F)r[F]=p*a[u+F]+R*a[l+F]+w*a[c+F]+b*a[d+F];return r}},iu=class extends ba{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*d+a[c+h]*u;return r}},su=class extends ba{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ls=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rc(e,this.TimeBufferType),this.values=rc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:rc(t.times,Array),values:rc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new su(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new iu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case uc:e=this.InterpolantFactoryMethodDiscrete;break;case Ch:e=this.InterpolantFactoryMethodLinear;break;case hl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uc;case this.InterpolantFactoryMethodLinear:return Ch;case this.InterpolantFactoryMethodSmooth:return hl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Fv(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hl,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,h=d-n,f=d+n;for(let v=0;v!==n;++v){let y=e[d+v];if(y!==e[h+v]||y!==e[f+v]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ls.prototype.TimeBufferType=Float32Array;ls.prototype.ValueBufferType=Float32Array;ls.prototype.DefaultInterpolation=Ch;var Nr=class extends ls{constructor(t,e,n){super(t,e,n)}};Nr.prototype.ValueTypeName="bool";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=uc;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var ru=class extends ls{};ru.prototype.ValueTypeName="color";var au=class extends ls{};au.prototype.ValueTypeName="number";var ou=class extends ba{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let u=l+o;l!==u;l+=4)Fn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Oc=class extends ls{InterpolantFactoryMethodLinear(t){return new ou(this.times,this.values,this.getValueSize(),t)}};Oc.prototype.ValueTypeName="quaternion";Oc.prototype.InterpolantFactoryMethodSmooth=void 0;var zr=class extends ls{constructor(t,e,n){super(t,e,n)}};zr.prototype.ValueTypeName="string";zr.prototype.ValueBufferType=Array;zr.prototype.DefaultInterpolation=uc;zr.prototype.InterpolantFactoryMethodLinear=void 0;zr.prototype.InterpolantFactoryMethodSmooth=void 0;var cu=class extends ls{};cu.prototype.ValueTypeName="vector";var lu=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],v=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return v}return null}}},kv=new lu,hu=class{constructor(t){this.manager=t!==void 0?t:kv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};hu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bc=class extends Bn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Sa=class extends Bc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Gl=new pn,ld=new H,hd=new H,uu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new pn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new so,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ld.setFromMatrixPosition(t.matrixWorld),e.position.copy(ld),hd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hd),e.updateMatrixWorld(),Gl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var fu=class extends uu{constructor(){super(new bc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wa=class extends Bc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.target=new Bn,this.shadow=new fu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Su="\\[\\]\\.:\\/",Ov=new RegExp("["+Su+"]","g"),wu="[^"+Su+"]",Bv="[^"+Su.replace("\\.","")+"]",Vv=/((?:WC+[\/:])*)/.source.replace("WC",wu),Hv=/(WCOD+)?/.source.replace("WCOD",Bv),Gv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),Wv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),Xv=new RegExp("^"+Vv+Hv+Gv+Wv+"$"),qv=["material","materials","bones","map"],du=class{constructor(t,e,n){let s=n||wn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},wn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ov,"")}static parseTrackName(t){let e=Xv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wn.Composite=du;wn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wn.prototype.GetterByBindingType=[wn.prototype._getValue_direct,wn.prototype._getValue_array,wn.prototype._getValue_arrayElement,wn.prototype._getValue_toArray];wn.prototype.SetterByBindingTypeAndVersioning=[[wn.prototype._setValue_direct,wn.prototype._setValue_direct_setNeedsUpdate,wn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wn.prototype._setValue_array,wn.prototype._setValue_array_setNeedsUpdate,wn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wn.prototype._setValue_arrayElement,wn.prototype._setValue_arrayElement_setNeedsUpdate,wn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wn.prototype._setValue_fromArray,wn.prototype._setValue_fromArray_setNeedsUpdate,wn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var qc=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Vn="#ff2f9a",$i="#19d3ff",ai="#ffc21e",ws="#ff2a1e",ur="#3dff7a",Yv="#9a4dff",Eu={stolper:["Stolpergasse","Renn ins Ziel. H\xE4mmer, Balken und L\xF6cher sind gegen dich.",90,0],fass:["Fasslawine","Rauf auf den H\xFCgel. Was runterkommt, hat Vorfahrt.",90,0],tuer:["Falsche T\xFCren","Manche T\xFCren sind Karton, manche Beton. Finde den Weg.",90,0],boden:["Wackelboden","Jede Platte bricht unter dir weg. Bleib in Bewegung, bleib oben.",60,1],dreh:["Todes\xADkarussell","Spring \xFCber die Balken und weich den Ambossen aus.",60,1],flut:["Finale: Bierflut","Das Bier steigt. Klettere zum goldenen Humpen, sonst ers\xE4ufst du.",100,0],schub:["Eisrinne","Auf dem Bauch ins Tal. Lenken hilft, bremsen nicht.",90,0],sumo:["Schubsring","Der Ring wird kleiner, die Kugeln nicht. Schubs alle runter und bleib oben.",60,1]};function Gd(i,t){let e=qc(t),n={type:i,seed:t,pl:[],ob:[],mg:[],way:[],limit:Eu[i][2],surv:!!Eu[i][3],fin:null,flood:null,floor:-9,av:[],pr:[]},s=4,r=0,a=(h,f,v,y,m,p={})=>{let R={x:h,y:f,z:v,w:y,d:m,h:p.h||1,ox:0,oy:0,oz:0,dx:0,dz:0,on:!0,...p};return n.pl.push(R),R},o=(h,f,v={})=>{s-=v.gap||0,r+=v.up||0;let y=a(v.x||0,r,s-h/2,f,h,v);return s-=h,v.ramp&&(r+=v.ramp),v.noway||n.way.push(y),y},c=(h,f,v,y=1)=>n.mg.push({x:h,y:f,z:v,v:y,got:!1}),l=(h=7,f=5,v={})=>o(f,h,{cp:!0,c:"#2a2450",e:$i,...v}),u={hammer(h=3){let f=h*6.5+2,v=o(f,6.4,{e:Vn});for(let y=0;y<h;y++){let m=v.z+f/2-4-y*6.5;n.ob.push({k:"ham",x:0,y:r,z:m,len:5.2,A:1.05,w:1.7+e()*.7,ph:e()*6}),y<h-1&&e()<.75&&c((e()-.5)*4.4,r+.9,m-3.2)}},bars(){let f=o(19,8,{e:ai});for(let v of[0,1])n.ob.push({k:"bar",x:0,y:r+.55,z:f.z+4.7-v*9.4,L:3.9,n:2,w:(e()<.5?-1:1)*(1.35+e()*.45),ph:e()*6});c(-3.1,r+.9,f.z+4.7),c(3.1,r+.9,f.z-4.7)},movers(){for(let f=0;f<4;f++)o(3.4,3.6,{gap:f?1.7:1.5,e:$i,mv:{a:1.9,w:.9+e()*.4,ph:e()*6}});let h=n.pl[n.pl.length-2];c(0,r+1.9,h.z,2),s-=1.5},steps(){let h=0;for(let f=0;f<5;f++)h=Math.max(-2.4,Math.min(2.4,h+(e()<.5?-1:1)*(1+e()*1.1))),o(2.7,2.9,{gap:1.7,x:h,e:Yv}),(f===1||f===3)&&c(h,r+.9,s+1.35);s-=1.6},narrow(){for(let f of[-1,1])a(f*1.9,r,s-13/2,1.5,13,{e:f<0?Vn:ai});n.way.push({x:-1.9,y:r,z:s-2,w:1.5,d:3,ox:0,oz:0},{x:-1.9,y:r,z:s-13+1,w:1.5,d:3,ox:0,oz:0}),n.ob.push({k:"ham",x:1.9,y:r,z:s-13/2,len:5.2,A:1.1,w:2,ph:e()*6}),c(1.9,r+.9,s-13/2-2.5,2),s-=13},barrels(h=24,f=5,v=3){let y=o(h,7.6,{ramp:f,e:ai});for(let m=0;m<v;m++)for(let p of[0,.5])n.ob.push({k:"fass",x:(m-(v-1)/2)*(7/v),z0:y.z-h/2-1,z1:y.z+h/2+1,y0:r,y1:r-f,per:7.4+e()*1.4,ph:p*8+e()*2});for(let m=0;m<2;m++){let p=.35+m*.35;c((e()-.5)*5,r-f+f*p+.95,y.z+h/2-h*p)}},doors(h=2){let f=h*8+2,v=o(f,8.4,{e:ur});for(let y=0;y<h;y++){let m=v.z+f/2-5-y*8,p=4,R=new Set([Math.floor(e()*p)]);e()<.45&&R.add(Math.floor(e()*p));for(let w=0;w<p;w++)n.ob.push({k:"tuer",x:(w-1.5)*2.1,y:r,z:m,w:2,h:2.6,soft:R.has(w),open:0});(y<h-1||e()<.5)&&c(([...R][0]-1.5)*-2.1,r+.9,m-3)}},anvils(h=3){let f=h*4+2,v=o(f,6.6,{e:ws});for(let y=0;y<h;y++)n.ob.push({k:"amb",x:(e()-.5)*3.6,y:r,z:v.z+f/2-3-y*4,per:2.6+e(),ph:e()*3,rad:1.35});c(0,r+.9,v.z)}},d=h=>{h=[...h];for(let f=h.length;f>1;){let v=Math.floor(e()*f--);[h[f],h[v]]=[h[v],h[f]]}return h};if(i==="stolper"){l(8,9);for(let h of d(["hammer","bars","movers","steps","narrow","anvils"]))u[h](),l()}if(i==="fass"&&(l(8,9),u.barrels(24,5),l(7.6),u.anvils(3),l(7.6),u.barrels(28,7,3),l(7.6),u.barrels(20,6,3),l(7.6)),i==="tuer"&&(l(8.4,9),u.doors(3),l(8.4),u[e()<.5?"hammer":"bars"](),l(8.4),u.doors(3),l(8.4),u.steps(),l(8.4),u.doors(2),l(8.4)),i==="flut"){l(8,8);let h=(f,v)=>{for(let y=0;y<f;y++){let m=(y%2?-1:1)*(1+e()*.9);o(3,3.2,{gap:1.1,up:v,x:m,e:[Vn,ai,$i][y%3]}),y%2&&c(m,r+.9,s+1.5)}};h(5,1.15),l(7,5,{gap:.9,up:.9}),u.barrels(18,5,3),l(7);for(let f=0;f<4;f++)o(3.2,3.4,{gap:1.5,up:.9,e:$i,mv:{a:1.7,w:1,ph:e()*6}});l(7,5,{gap:1.2,up:.5}),u.hammer(2),l(7,4),h(5,1.2),n.flood={y0:-5,v:.42,d:7}}if(i==="schub"){l(8,9);let h=300+e()*30,f=s,v=3.6+e()*1.6,y=.085+e()*.012,m=1.5+e(),p=.15+e()*.03,R=e()*6,w=e()<.5?-1:1,b=[];for(let M=62+e()*14;M<h-45;M+=66+e()*18)b.push(M);let F=n.rin={ice:1,rin:1,z0:f,L:h,hw:3.7,KI:b,cx:M=>{let D=Math.min(1,M/30,(h-M)/30);return D<=0?0:D*D*(3-2*D)*(w*v*Math.sin(M*y)+m*Math.sin(M*p+R))},by:M=>-(.165*M+.45*Math.sin(M*.09+R)-.45*Math.sin(R)),cy:M=>{let D=F.by(M);for(let C of b)M>C-6&&M<=C&&(D+=1.55*((M-C+6)/6)**2);return D},wall:M=>(M=Math.max(0,Math.abs(M)-.35)/.65,1.5*M*M)},N=(M,D,C,T)=>({x:F.cx(M)+D*F.hw,y:F.cy(M)+F.wall(D)+C,z:f-M,...T});for(let M=34+e()*6;M<h-22;M+=19+e()*9)b.some(D=>M>D-12&&M<D+17)||n.ob.push({k:"pf",...N(M,(e()-.5)*1.15,0)});for(let M=0;M<5;M++)n.ob.push({k:"fass",rin:1,sp:5+e()*1.2,ph:M*h/5+e()*20,sw:e()*6});for(let M of b){let D=N(M+4.5,0,0);n.mg.push({x:D.x,y:D.y+2.5,z:D.z,v:2,got:!1})}for(let M=24;M<h-12;M+=30+e()*8)if(!b.some(D=>Math.abs(M-D-3)<9)){let D=N(M,(e()-.5)*1.3,.85);n.mg.push({x:D.x,y:D.y,z:D.z,v:1,got:!1})}s=f-h,r=F.cy(h),l(9,14)}if(n.surv){if(n.start=[0,0,3],i==="boden")for(let[h,f]of[[0,7],[-5,7],[-10,6]])for(let v=0;v<f;v++)for(let y=0;y<f;y++)a((v-3)*2.3,h,(y-3)*2.3-1,2.2,2.2,{h:.5,tile:0,e:h<-6?ai:h?$i:Vn,c:h<-6?"#4a3410":h?"#15304a":"#3a1640"});else if(i==="sumo"){n.disc={r:8.6,r0:8.6,y:0,x:0,z:-1,sumo:1,tx:0,tz:0,wx:.5+e()*.2,wz:.42+e()*.2,p1:e()*6,p2:e()*6},n.ku=[];let h=6;for(;h<59;)n.ku.push({t:h,a:e()*6.2832,off:(e()-.5)*1.3,v:6.5+h*.05+e()*2,r:.95}),h+=Math.max(1.5,4.4-h*.045)*(.8+e()*.4)}else n.disc={r:9.2,y:0,x:0,z:-1},n.ob.push({k:"bar",x:0,y:.55,z:-1,L:9,n:2,w:1,ph:.4,acc:.028,main:1},{k:"bar",x:0,y:.55,z:-1,L:9,n:1,w:-.62,ph:2,acc:.016,from:16});for(let h=0;h<9;h++){let f=e()*6.28,v=i==="sumo"?e()*Math.max(1.5,6.5-h*.7):2+e()*4.8;n.mg.push({x:Math.cos(f)*v,y:.9,z:-1+Math.sin(f)*v,v:h%4===3?2:1,got:!1,at:3+h*6,end:3+h*6+9})}if(i==="dreh")for(let h=0;h<34;h++){let f=e()*6.28,v=1.5+e()*6.5;n.av.push({x:Math.cos(f)*v,z:-1+Math.sin(f)*v,t:7+h*(1.7-h*.012),y:0,rad:1.3,me:e()<.4})}n.floor=i==="boden"?-17:-8}else n.start=[0,0,2],n.fin=s+3.2,n.end=[0,r,s+2],n.len=2-n.fin;{let h=qc(t^1540483477),f=(v,y,m,p,R=h()*6)=>n.pr.push({k:v,x:y,y:m+Ca[v].h/2,z:p,vx:0,vy:0,vz:0,wx:0,wy:0,wz:0,q:new Fn().setFromAxisAngle(new H(0,1,0),R),on:!0,s:1});if(n.fin!==null){n.pl.filter(y=>y.cp).forEach((y,m)=>{let p=h()<.5?-1:1,R=p*(y.w/2-.75),w=y.z+(m?0:-1.5);m%2===0?(f("kiste",R,y.y,w,.2),f("kiste",R-p*.75,y.y,w+.15,-.15),f("kiste",R-p*.35,y.y+.62,w,.1)):(f("fassl",R,y.y,w),f("fassl",R-p*.8,y.y,w-.5));for(let b=0;b<3;b++)f("flasche",-p*(y.w/2-.6-b*.42),y.y,w+(h()-.5)*1.2)});for(let y of n.pl)if(!y.cp&&!y.mv&&!y.ramp&&y.d>9)for(let m=0;m<4;m++)f(m%2?"flasche":"fassl",(h()<.5?-1:1)*(y.w/2-.45),y.y,y.z+(h()-.5)*(y.d-3))}else if(n.disc)for(let v=0;v<8;v++){let y=v*.785+h()*.3,m=i==="sumo"?7:8;f(["fassl","flasche","kiste"][v%3],Math.cos(y)*m,0,-1+Math.sin(y)*m)}}return n}var Ca={kiste:{h:.62,r:.34,m:.7,e:.25},flasche:{h:.72,r:.13,m:.22,e:.42},fassl:{h:.7,r:.25,m:.45,e:.4}},Ru=(i,t,e)=>i.y+(i.tx||0)*(t-i.x)+(i.tz||0)*(e-i.z),hs=(i,t,e,n)=>{let s=null,r=-1e9;for(let o of i.pl){if(!o.on)continue;let c=t-o.x-o.ox,l=e-o.z-o.oz;if(Math.abs(c)>o.w/2+.22||Math.abs(l)>o.d/2+.22)continue;let u=o.y+o.oy+(o.ramp?o.ramp*Math.max(0,Math.min(1,.5-l/o.d)):0);u<=n&&u>r&&(r=u,s=o)}if(i.disc){let o=Math.hypot(t-i.disc.x,e-i.disc.z),c=Ru(i.disc,t,e);o<i.disc.r+.2&&c<=n&&c>r&&(r=c,s=i.disc)}let a=i.rin;if(a){let o=a.z0-e;if(o>-.2&&o<a.L+.2){let c=(t-a.cx(o))/a.hw;if(Math.abs(c)<1.06){let l=a.cy(o)+a.wall(c);l<=n&&l>r&&(r=l,s=a)}}}return s&&{p:s,y:r}},Wd=(i,t=0)=>({x:i.start[0]+[0,-1.6,1.6,-3,3,-.8,.8][t%7],y:i.start[1],z:i.start[2]+(t>4?1.4:0),vx:0,vy:0,vz:0,yaw:Math.PI,on:!0,co:0,stun:0,stT:0,gu:0,dive:0,slide:0,gv:0,yo:0,inv:0,sq:0,sv:0,sips:0,cp:null,dead:0,out:!1,fin:0,lives:i.surv?2:99,best:0,ev:[]}),xo=i=>{let t=Math.sin(i*127.1)*43758.5453;return t-Math.floor(t)},kd=(i,t)=>{let e=Math.floor(i/2.4),n=i/2.4-e,s=xo(e+Math.floor(t*97));return(s<.35?.05:.12+s*.3)*4*n*(1-n)};function Au(i,t,e){i.t=t;for(let n of i.pl){if(n.mv){let s=Math.sin(t*n.mv.w+n.mv.ph)*n.mv.a;n.dx=e?s-n.ox:0,n.ox=s,n.vx=Math.cos(t*n.mv.w+n.mv.ph)*n.mv.a*n.mv.w}n.tile>0&&(n.tile-=e,n.kx===void 0&&(n.kx=xo(n.x+n.z*3)*1.6-.8,n.kz=xo(n.z-n.x*7)*1.6-.8),n.ti=n.tile<.3?.05+(.3-n.tile)*.85:.05*Math.abs(Math.sin(t*26+n.x)),n.oy=n.tile<.25?-(.25-n.tile)*1.2:Math.sin(t*60+n.x)*.03,n.tile<=0&&(n.on=!1,n.fall=.001)),n.fall&&(n.fall+=e,n.ti+=e*(1.2+n.fall*3.4),n.oy-=e*26*n.fall)}if(i.type==="boden"&&t>8&&(i.dk=(i.dk||0)-e,i.dk<=0)){i.dk=Math.max(.16,.8-t*.011),i.ord=i.ord||(()=>{let s=qc(i.seed+5),r=i.pl.map((a,o)=>o);for(let a=r.length;a>1;){let o=Math.floor(s()*a--);[r[a],r[o]]=[r[o],r[a]]}return r})();let n=i.pl[i.ord.pop()];n&&n.on&&!n.tile&&(n.tile=.9)}for(let n of i.ob){if(n.k==="bar"){let s=!n.from||t>n.from;n.live=s;let r=n.w+Math.sign(n.w)*(n.acc||0)*t;n.cw=r,n.a=(n.a??n.ph)+(s?r*e:0),n.rise=s?Math.min(1,(t-(n.from||-9))/1.2):0}if(n.k==="ham"){let s=t*n.w+n.ph;n.a=Math.sin(s)*n.A,n.da=Math.cos(s);let r=s/Math.PI-.5,a=Math.floor(r),o=(r-a)*Math.PI/n.w;n.lag=(a%2?-1:1)*.3*Math.exp(-2.6*o)*Math.sin(8.5*o)-.1*n.da}if(n.k==="fass"){let s=(t+n.ph)%n.per/n.per;if(n.rin){let r=i.rin,a=(t*n.sp+n.ph)%r.L,o=l=>r.cx(l)+Math.sin(l*.13+n.sw)*1.5,c=o(a);n.cz=r.z0-a,n.vz=-n.sp,n.vx=(o(a+.1)-c)*10*n.sp,n.x=c,n.h=kd(a,n.sw),n.cy=r.cy(a)+r.wall((c-r.cx(a))/r.hw)+.7+n.h,n.sc=Math.min(1,a/4,(r.L-a)/4),n.rl=-a/.7}else{let r=s*(.62+.38*s),a=n.z1-n.z0,o=Math.abs(a)*r;n.cz=n.z0+a*r,n.vz=a*(.62+.76*s)/n.per,n.vx=0,n.h=kd(o,n.ph),n.cy=n.y0+(n.y1-n.y0)*r+.7+n.h,n.sc=Math.min(1,s*14,(1-s)*14),n.rl=o/.7}(n.kh||n.kv)&&(n.kv-=25*e,n.kh=Math.max(0,(n.kh||0)+n.kv*e),n.kh||(n.kv=n.kv<-2?-n.kv*.4:0))}n.k==="amb"&&(n.f=Od((t+n.ph)%n.per/n.per)),n.k==="tuer"&&(n.sh&&(n.sh=Math.max(0,n.sh-e*2.5)),n.open&&(n.open+=e,n.ha===void 0&&(n.ha=0,n.hv=n.hv||12),n.hv+=(-9*(n.ha-1.45)-1.5*n.hv)*e,n.ha+=n.hv*e,n.ha>2.5&&(n.ha=2.5,n.hv*=-.45)))}if(i.disc&&i.disc.sumo){let n=i.disc,s=Math.min(1,t/20)*(.05+t*.0011);n.tx=Math.sin(t*n.wx+n.p1)*s,n.tz=Math.sin(t*n.wz+n.p2)*s,n.sh=0,n.r=n.r0;for(let[r,a]of[11,22,33,44].entries())if(t>a)n.r=n.r0-(r+1)*1.35;else if(t>a-2.6){n.sh=1-(a-t)/2.6;break}for(let r of i.ku){let a=t-r.t;if(r.on=a>-1.5&&a<5,!r.on)continue;let o=Math.cos(r.a),c=Math.sin(r.a),l=(a-0)*r.v-11,u=r.off*n.r*.75;r.dx=o,r.dz=c,r.x=n.x+o*l-c*u,r.z=n.z+c*l+o*u;let d=Math.hypot(r.x-n.x,r.z-n.z),h=Ru(n,r.x,r.z)+r.r;d<n.r+.3&&!r.fa?r.y=h:l>0?(r.fa=(r.fa||0)+e,r.y-=r.fa*25*e):r.y=h+Math.max(0,d-n.r)*.55,r.live=a>0&&!r.fa}}for(let n of i.av)n.f=t<n.t-1.3||t>n.t+1.1?null:Od(.35+(t-(n.t-1.3))/2.4*.65);i.flood&&(i.flood.y=i.flood.y0+Math.max(0,t-i.flood.d)*i.flood.v)}var Od=i=>i<.35?{h:9,w:0}:i<.7?{h:9-(i>.6?(i-.6)*10:0),w:(i-.35)/.35}:i<.77?{h:8*(1-(i-.7)/.07),w:1,hot:1}:{h:0,w:0,rest:i>.95?1-(i-.95)*20:1,hit:i<.83},ui=(i,t,e)=>i<t?t:i>e?e:i,Zv=6.5,Kv=9.5,Ra=(i,t,e,n,s)=>{i.vx=t,i.vy=e,i.vz=n,i.y+=.05,i.on=!1,i.stun=s?.85:.55,i.stT=0,i.gu=i.dive=i.slide=0,i.inv=1.3,i.spin=1,i.kn=(i.kn||0)+1},Xc=(i,t,e,n,s,r,a,o=0,c=0)=>{let l=n-(i.vx*t+i.vz*e);if(l<=0)return 0;let u=ui((1+r)*l*s/(1+s),5.5,15);return{r:l,vx:i.vx*.35+t*u+o,vz:i.vz*.35+e*u+c,vy:ui(a+l*.16,3,7.5)}};function Xd(i,t,e,n){let s=i.t,r=t.ev;if(t.out)return;if(t.inv=Math.max(0,t.inv-n),t.sv+=(-340*t.sq-19*t.sv)*n,t.sq=ui(t.sq+t.sv*n,-.32,.62),t.yo*=Math.pow(1e-6,n),t.dead){if(t.dead+=n,t.dead>.75){if(t.lives<=0||i.flood&&(t.cp?t.cp.y:0)<i.flood.y+.4){t.out=!0,r.push("out");return}let M=t.cp;if(t.x=M?M.x+(Math.random()-.5)*2:0,t.z=M?M.z:i.surv?-1:i.start[2],t.y=(M?M.y:0)+4,i.type==="boden"){let D=i.pl.filter(T=>T.on&&!T.tile&&T.y>-1),C=D[Math.floor(Math.random()*D.length)]||i.pl.find(T=>T.on);C&&(t.x=C.x,t.z=C.z,t.y=C.y+4)}t.vx=t.vz=t.vy=t.dead=t.stun=t.gu=t.dive=t.slide=t.gv=t.sq=t.sv=t.yo=0,t.gd=null,t.inv=1.8,t.on=!1}return}t.fin&&(t.vx*=.9,t.vz*=.9,e={x:0,z:0,j:t.on&&Math.sin(s*3)>.6,d:!1});let a=e.j&&!t.pj;t.pj=e.j;let o=t.on?t.gd:null,c=!!(o&&o.ice),l=o&&o.ramp?o.ramp/o.d:0,u=t.stun>0;t.gu=Math.max(0,t.gu-n);let d=Math.hypot(e.x,e.z),h=d>1?1/d:1,f=e.x*h,v=e.z*h;if(d=Math.min(1,d),u){if(t.stun-=n,t.stT+=n,t.on&&!c){let M=Math.hypot(t.vx,t.vz),D=Math.max(0,M-12*n)/(M||1);t.vx*=D,t.vz*=D}t.stun<=0&&(t.stT<(i.rin?.9:1.5)&&(!t.on||Math.hypot(t.vx,t.vz)>2.6)?t.stun=.02:(t.stun=0,u=!1,t.gu=.32,t.inv=Math.max(t.inv,.75),r.push("up")))}else if(c){t.slide=0,t.vx+=f*17*n,t.vz+=v*(v>0?4:2.6)*n;let M=Math.hypot(t.vx,t.vz),D=1-Math.min(.5,.031*M*n);t.vx*=D,t.vz*=D,t.vx*=1-.5*n}else if(t.slide>0){t.slide-=n;let M=Math.hypot(t.vx,t.vz),D=Math.max(0,M-8*n)/(M||1);t.vx=t.vx*D+f*5*n,t.vz=t.vz*D+v*5*n,(t.slide<=0||M<1.2)&&(t.slide=0,t.gu=.2)}else if(!t.dive||t.on){let M=Zv*(t.gu>0?.35:1)*(1+ui(v*l*.6,-.2,.15)),D=f*M-t.vx,C=v*M-t.vz,T=Math.hypot(D,C),k=Math.hypot(t.vx,t.vz),tt=t.vx*f+t.vz*v<0,Z=o&&o.sumo?.55:1,st=(t.on?d<.12?27:tt?46:k>M+.6?16:31:d<.12?2.5:tt?23:k>M+.6?6:18)*Z,St=T?Math.min(1,st*n/T):0;t.vx+=D*St,t.vz+=C*St}else t.vx+=f*4*n,t.vz+=v*4*n;if(t.on&&o){if(l&&(t.vz+=25*l*(u||t.slide>0?.9:.3)*n),c){let D=(C,T)=>{let k=o.z0-T;return o.by(k)+o.wall((C-o.cx(k))/o.hw)};t.vx-=25*.8*ui((D(t.x+.15,t.z)-D(t.x-.15,t.z))/(2*.15),-1.3,1.3)*n,t.vz-=25*ui((D(t.x,t.z+.15)-D(t.x,t.z-.15))/(2*.15),-.6,.6)*n}o.sumo&&(t.vx-=25*o.tx*n,t.vz-=25*o.tz*n),o.ti&&o.tile>0&&(t.vx-=o.kz*o.ti*24*n,t.vz+=o.kx*o.ti*24*n)}if(!u)if(d>.15&&!t.dive){let M=Math.atan2(c?t.vx+f*4:t.vx*.4+f*4,c?t.vz:t.vz*.4+v*4)-t.yaw;M=Math.atan2(Math.sin(M),Math.cos(M)),t.lean=M,t.yaw+=M*Math.min(1,n*(t.on?15:7))}else t.lean=0;if(t.co=t.on?.12:t.co-n,t.jb=a?.15:(t.jb||0)-n,e.j&&e.d===!1&&(t.jb=.05),t.jb>0&&t.co>0&&!u&&t.gu<.12&&!(t.slide>.38))t.vy=Kv+ui(t.gv,0,4)*.6,o&&o.mv&&(t.vx+=o.vx),t.on=!1,t.co=0,t.jb=0,t.cut=!0,t.slide=t.dive=0,t.sv=-5,r.push("jump");else if(a&&!t.on&&t.co<=0&&!u&&!t.dive&&e.d!==!1){let M=hs(i,t.x+t.vx*.1,t.z+t.vz*.1,t.y+.2);if(!(M&&t.vy<0&&t.y-M.y<.75)){let D=d>.2?Math.atan2(f,v):t.yaw,C=Math.sin(D),T=Math.cos(D),k=Math.min(10.5,Math.max(4.6,t.vx*C+t.vz*T)+3.6);t.vx=C*k,t.vz=T*k,t.vy=Math.max(0,t.vy)*.3+3.5,t.yaw=D,t.dive=1,t.cut=!1,t.jb=0,t.sv=-4,r.push("dive")}}t.cut&&t.vy<=0&&(t.cut=!1),t.cut&&e.h===!1&&t.vy<8.4&&(t.vy*=.45,t.cut=!1),t.vy=Math.max(-26,t.vy-(t.vy>0?25:u?26:30)*n);let y=t.y;t.x+=t.vx*n,t.z+=t.vz*n,t.y+=t.vy*n;for(let M of i.pl){if(!M.on||M.ramp)continue;let D=M.y+M.oy;if(t.y>D-.38||t.y+1.2<D-M.h)continue;let C=t.x-M.x-M.ox,T=t.z-M.z-M.oz,k=!u&&D-t.y<1.05?.44:.3,tt=M.w/2+k-Math.abs(C),Z=M.d/2+k-Math.abs(T);if(tt<=0||Z<=0)continue;let st=tt<Z,St=Math.sign(st?C:T)||1,nt=(st?t.vx:t.vz)*St,zt=(st?f:v)*St;if(!u&&!t.fin&&D-t.y<1.05&&zt<-.25&&t.vy<5&&(t.cl||(r.push("climb"),t.sv=3),t.cl=.12,t.vy=Math.max(t.vy,5.6),t.dive=0),st?t.x+=St*Math.max(0,tt-k+.3):t.z+=St*Math.max(0,Z-k+.3),(st?tt:Z)>k-.3&&nt<0){let it=u?-.5:t.dive&&nt<-6?-.35:0;it&&nt<-4&&r.push("thud"),st?t.vx*=it:t.vz*=it,t.dive&&nt<-6&&(Ra(t,t.vx,2.5,t.vz),u=!0)}}t.cl=Math.max(0,(t.cl||0)-n);let m=hs(i,t.x,t.z,Math.max(y,t.y)+.38),p=t.on,R=p&&t.vy<=.01&&t.vy>-3?o&&o.rin?.07:.3:0;if(t.on=!1,m&&t.vy<=Math.max(0,(o===m.p,0))&&t.y<=m.y+R){let M=m.p,D=t.vy;if(p&&M===o){let C=(m.y-t.gy)/n;Math.abs(m.y-t.gy)<.3&&(t.gv+=(C-t.gv)*.5)}else t.gv=0;if(u&&D<-3.5&&!p?(t.y=m.y,t.vy=-D*.4,t.vx*=.72,t.vz*=.72,t.sv=-D*.25,r.push("thud")):((p||D>-12)&&(t.yo=ui(t.yo-(m.y-t.y>.12?m.y-t.y:0),-.5,0)),p||(D<-4&&(t.sv+=ui(-D*.55,2,9),r.push(D<-15?"landh":"land"),D<-15&&!u&&(t.vx*=.6,t.vz*=.6)),M.mv&&(t.vx-=M.vx),t.dive&&!u&&(t.dive=0,t.slide=.55,r.push("slide"))),t.y=m.y,t.vy=0,t.on=!0,M.mv&&(t.x+=M.dx)),t.gy=m.y,t.gd=M,M.tile===0&&(M.tile=.55,M.kx=ui((t.z-M.z)/1.1,-1,1),M.kz=-ui((t.x-M.x)/1.1,-1,1),r.push("tile")),M.cp&&(!t.cp||M.z<t.cp.z-1)&&(t.cp={x:M.x,y:M.y,z:M.z},!i.surv&&M!==i.pl[0]&&r.push("cp")),M.rin){let C=Math.floor((M.z0-t.z)/40);if(C>0&&C>(t.cn||0)){t.cn=C;let T=M.KI.some(k=>C*40>k-9&&C*40<k+9)?C*40+12:C*40;t.cp={x:M.cx(T),y:M.cy(T),z:M.z0-T},r.push("cp")}}}else p&&o&&(o.mv&&t.vy<=0&&(t.vx+=o.vx),t.vy<=.01&&(t.vy=ui(t.gv,-7,8.5)),t.gd=null);let w=()=>!(t.inv>0||t.stun>0),b=(M,D,C)=>{Ra(t,M.vx,M.vy,M.vz,D),C&&(C.kick=1),r.push(D?"squash":"hit")};for(let M of i.ob){if(M.k==="bar"&&M.live&&M.rise>=1)for(let D=0;D<M.n;D++){let C=M.a+D*6.2832/M.n,T=Math.cos(C),k=-Math.sin(C),tt=t.x-M.x,Z=t.z-M.z,st=ui(tt*T+Z*k,.4,M.L);if(Math.hypot(tt-T*st,Z-k*st)<.62&&t.y<M.y+.2&&t.y+1.3>M.y-.3&&w()){let St=M.cw*st,nt=Math.sign(M.cw),zt=Xc(t,-Math.sin(C)*nt,-Math.cos(C)*nt,Math.abs(St),2,.3,3.8,-T*1.2,-k*1.2);zt&&b(zt);break}}if(M.k==="ham"&&Math.abs(t.z-M.z)<1.5){let D=M.a+(M.lag||0)*.35,C=M.x+Math.sin(D)*M.len,T=M.y+1.05+M.len*(1-Math.cos(D)),k=t.x-C,tt=(t.y+.7-T)*.9,Z=t.z-M.z,st=Math.hypot(k,tt,Z);if(st<1.42){let St=M.A*M.w*M.da*M.len,nt=Math.sign(St)||1,zt=Math.abs(St)>2.6&&k*nt>-.9&&w()&&Xc(t,nt,0,Math.abs(St),5,.35,4,0,Z*2.5);if(zt)b(zt,0,M);else if(t.stun<=0&&st>.01){let it=Math.hypot(k,Z)||1;t.x+=k/it*(1.42-st)*.6,t.z+=Z/it*(1.42-st)*.6}}}if(M.k==="fass"&&M.sc>.6&&Math.abs(t.x-M.x)<.96&&Math.abs(t.z-M.cz)<.8&&t.y<M.cy+.22&&t.y>M.cy-1.6-M.h&&w()){let D=t.x-M.x,C=t.z-M.cz,T=Math.hypot(D*.6,C)||1,k=D*.6/T,tt=C/T,Z=Xc(t,k,tt,M.vx*k+M.vz*tt,1.7,.5,4);Z&&(Z.r<3.2?(t.x+=k*.1,t.z+=tt*.1,t.vx+=k*3,t.vz+=tt*3):(b(Z),M.kv=3.5+Z.r*.2,M.kh=.01))}if(M.k==="pf"){let D=t.x-M.x,C=t.z-M.z,T=Math.hypot(D,C);if(T<.82&&T>.01&&t.y<M.y+1.25&&t.y>M.y-1.6){let k=D/T,tt=C/T,Z=t.vx*k+t.vz*tt;t.x+=k*(.82-T),t.z+=tt*(.82-T),Z<0&&(M.kick=1,Z<-6.5&&w()?b({vx:ui(t.vx-k*Z*1.4,-4.5,4.5),vz:(t.vz-tt*Z*1.4)*.6,vy:3.6}):(t.vx-=k*Z*1.4,t.vz-=tt*Z*1.4))}}if(M.k==="amb"){let D=Math.hypot(t.x-M.x,t.z-M.z);M.f.hot&&M.f.h<1.6&&D<M.rad&&t.y<M.y+1.6?w()&&b({vx:(t.x-M.x)*4,vy:3,vz:(t.z-M.z)*4+2},1):!M.f.hot&&M.f.h===0&&D<1.05&&t.y<M.y+.9&&D>.01&&(t.x+=(t.x-M.x)/D*(1.05-D),t.z+=(t.z-M.z)/D*(1.05-D))}if(M.k==="tuer"&&!M.open&&Math.abs(t.z-M.z)<.5&&Math.abs(t.x-M.x)<1.05&&t.y<M.y+2.4)if(M.soft)M.open=.001,M.hv=5+Math.abs(t.vz)*1.5,t.vz*=t.dive||t.slide>0?.92:.72,r.push("door");else{let D=t.z>M.z?1:-1,C=t.vz*D;t.z=M.z+D*.5,C<-3?(M.sh=1,t.stun<=0?(Ra(t,t.vx*.4,2.6,-C*.62),t.stun=.3,t.inv=.4,r.push("bonk")):t.vz*=-.5):C<0&&(t.vz=0)}}for(let M of i.av)M.f&&M.f.hot&&M.f.h<1.6&&Math.hypot(t.x-M.x,t.z-M.z)<M.rad&&t.y<1.6&&w()&&b({vx:(t.x-M.x)*4,vy:3,vz:(t.z-M.z)*4},1);if(i.ku){for(let M of i.ku)if(M.on&&M.live){let D=t.x-M.x,C=t.z-M.z,T=Math.hypot(D,C);if(T<M.r+.42&&T>.01&&t.y<M.y+.55&&t.y>M.y-1.9){let k=D/T,tt=C/T,Z=w()&&Xc(t,k,tt,M.v*(M.dx*k+M.dz*tt),4,.45,3.6);Z&&Z.r>2?b(Z):(t.x+=k*(M.r+.42-T),t.z+=tt*(M.r+.42-T))}}}if(!t.bot)for(let M of i.mg)!M.got&&(M.at===void 0||s>M.at&&s<M.end)&&Math.hypot(t.x-M.x,(t.y+.7-M.y)*.8,t.z-M.z)<1.15&&(M.got=M.mine=!0,t.sips+=M.v,r.push(M.v>1?"mug2":"mug"));i.fin!==null&&(t.best=Math.max(t.best,(2-t.z)/i.len),!t.fin&&t.z<i.fin&&t.y>i.end[1]-1&&(t.fin=s,r.push("fin")));let F=i.rin?i.rin.z0-t.z:0,N=i.rin?(F>0?i.rin.by(Math.min(F,i.rin.L)):0)-5:(t.cp&&!i.surv?t.cp.y:0)+i.floor;(i.flood&&t.y<i.flood.y-.5||t.y<N)&&(t.dead=.001,t.lives--,t.cl=0,r.push(i.flood&&t.y<i.flood.y?"sink":"fall"))}function qd(i,t,e){let n=t.x-e.x,s=t.z-e.z,r=Math.hypot(n,s),a=t.y-e.y;if(r>=.86||r<.01||Math.abs(a)>=1.35)return 0;let o=n/r,c=s/r;if(a>.75&&t.vy<0&&t.stun<=0)return t.vy=7.2,t.on=!1,t.cut=!1,t.dive=0,t.vx+=o*1.5,t.vz+=c*1.5,t.sv=-4,t.ev.push("boing"),0;t.x+=o*(.86-r)*.6,t.z+=c*(.86-r)*.6;let l=(e.vx-t.vx)*o+(e.vz-t.vz)*c;if(l<=0)return 0;if((e.dive&&!t.dive&&l>4.5||l>11)&&!(t.inv>0)&&t.stun<=0)return Ra(t,t.vx*.3+o*l*.95,4.2,t.vz*.3+c*l*.95),t.ev.push("hit"),l;let d=l*.5*1.45;return t.vx+=o*d,t.vz+=c*d,t.sq=Math.max(-.25,t.sq-l*.012),l}var Bi=new H,Ji=new H,Ss=new Fn,Jv=new H(0,1,0),$v=[new H(1,0,0),new H(0,1,0),new H(0,0,1)];function Yd(i,t,e){let n=t[0];for(let s of i.pr){if(!s.on)continue;let r=Ca[s.k];if(Math.abs(s.z-n.z)<30)for(let d of t){if(d.out||d.dead)continue;let h=s.x-d.x,f=s.z-d.z,v=Math.hypot(h,f),y=r.r+.4;if(v<y&&v>.001&&s.y>d.y-.3&&s.y<d.y+1.5){let m=h/v,p=f/v,R=(d.vx-s.vx)*m+(d.vz-s.vz)*p;if(s.s=0,s.x+=m*(y-v)*.7,s.z+=p*(y-v)*.7,R>0){let w=R*1.4/(1+r.m);s.vx+=m*w,s.vz+=p*w,s.vy+=Math.min(4.5,R*.42),s.wx+=p*R*1.7,s.wz-=m*R*1.7,s.wy+=(d.vx*p-d.vz*m)*.8,d===n&&(d.vx-=m*w*r.m*.3,d.vz-=p*w*r.m*.3,R>3&&d.ev.push("klirr"));for(let b of i.pr)b!==s&&b.s&&Math.hypot(b.x-s.x,b.y-s.y,b.z-s.z)<1.05&&(b.s=0,b.vx+=m*w*.35,b.vz+=p*w*.35,b.vy+=.6)}}}if(i.disc&&i.disc.sumo&&i.t>1&&(s.s=0),s.s)continue;for(let d of i.ob)if(d.k==="ham"&&Math.abs(s.z-d.z)<1.2){let h=d.x+Math.sin(d.a)*d.len,f=d.y+1.05+d.len*(1-Math.cos(d.a));if(Math.hypot(s.x-h,s.y-f)<1.2){let v=d.A*d.w*d.da*d.len;s.vx=v*1.2,s.vy=5,s.wz=-v}}s.vy-=25*e;let a=1-.25*e;s.vx*=a,s.vz*=a,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e;let o=Math.hypot(s.wx,s.wy,s.wz);o>.01&&(Ss.setFromAxisAngle(Bi.set(s.wx/o,s.wy/o,s.wz/o),o*e),s.q.premultiply(Ss).normalize()),Ji.set(0,1,0).applyQuaternion(s.q);let c=s.k==="kiste",l=c?r.h/2*(1+.35*(1-Math.max(Math.abs(Ji.y),Math.abs(Bi.set(1,0,0).applyQuaternion(s.q).y),Math.abs(Bi.set(0,0,1).applyQuaternion(s.q).y)))):r.r+(r.h/2-r.r)*Math.abs(Ji.y),u=hs(i,s.x,s.z,s.y+.1);if(u&&s.y-l<u.y){s.y=u.y+l;let d=s.vy;s.vy=d<-1.4?-d*r.e:0;let h=u.p,f=!c&&Math.abs(Ji.y)<.5,v=Math.pow(f?.45:.02,e);s.vx*=v,s.vz*=v,h.ramp&&(s.vz+=16*h.ramp/h.d*e*(f?1:.3)),h.mv&&(s.x+=h.dx),h.sumo&&(s.vx-=16*h.tx*e,s.vz-=16*h.tz*e),h.ice&&(s.vz-=3*e);let y=1-Math.exp(-e*(f?14:9));if(s.wx+=(s.vz/r.r*(c?.25:1)-s.wx)*y,s.wz+=(-s.vx/r.r*(c?.25:1)-s.wz)*y,s.wy*=1-y*.4,!s.vy){let m=Jv,p=-1;if(c)for(let w of $v)Bi.copy(w).applyQuaternion(s.q),Math.abs(Bi.y)>p&&(p=Math.abs(Bi.y),Ji.copy(Bi),m=Bi.y<0?-1:1);c?Ss.setFromUnitVectors(Ji,Bi.set(0,m,0)):Math.abs(Ji.y)>.82?Ss.setFromUnitVectors(Ji,Bi.set(0,Math.sign(Ji.y),0)):Ss.setFromUnitVectors(Ji,Bi.set(Ji.x,0,Ji.z).normalize()),Bi.set(Ss.x,Ss.y,Ss.z);let R=Math.min(1,e*9);Ss.slerp(jv,1-R),s.q.premultiply(Ss).normalize(),Math.hypot(s.vx,s.vz)<.12&&Bi.length()<.02&&!h.mv&&!h.sumo&&(s.s=1,s.vx=s.vz=s.vy=s.wx=s.wy=s.wz=0)}}s.y<(i.rin?i.rin.by(ui(i.rin.z0-s.z,0,i.rin.L)):n.y)-40&&(s.on=!1)}for(let s=0;s<i.pr.length;s++){let r=i.pr[s];if(!(!r.on||r.s))for(let a of i.pr){if(r===a||!a.on)continue;let o=a.x-r.x,c=a.y-r.y,l=a.z-r.z,u=Ca[r.k].r+Ca[a.k].r,d=Math.hypot(o,c,l);if(d<u&&d>.01){let h=o/d,f=l/d,v=(u-d)*.5;r.x-=h*v,r.z-=f*v,a.x+=h*v,a.z+=f*v;let y=(r.vx-a.vx)*h+(r.vz-a.vz)*f;y>.3&&(r.vx-=h*y*.6,r.vz-=f*y*.6,a.vx+=h*y*.6,a.vz+=f*y*.6,a.wx+=f*y,a.wz-=h*y,a.s=0)}}}}var jv=new Fn;function Zd(i,t,e){e.n=e.n||0;let n=i.way,s=i.t;if(i.surv){let y=i.disc||{x:0,z:-1,r:7},m=Math.hypot(t.x-y.x,t.z-y.z),p=0,R=0,w=!1;m>(i.ku?1.2:4)&&(p=-(t.x-y.x)/m,R=-(t.z-y.z)/m);for(let b of i.ob)if(b.k==="bar"&&b.live)for(let F=0;F<b.n;F++){let N=b.a+F*6.2832/b.n,D=(Math.atan2(-(t.z-b.z),t.x-b.x)-N)*Math.sign(b.cw);D=Math.atan2(Math.sin(D),Math.cos(D)),D>0&&D/Math.abs(b.cw)<.26&&(w=!0)}for(let b of i.av)if(b.f&&(b.f.w>0||b.f.hot)){let F=Math.hypot(t.x-b.x,t.z-b.z);F<2&&(p=(t.x-b.x)/(F||1),R=(t.z-b.z)/(F||1),m>7&&(p-=(t.x-y.x)/m,R-=(t.z-y.z)/m))}if(i.ku){for(let b of i.ku)if(b.on&&!b.fa){let F=t.x-b.x,N=t.z-b.z,M=F*b.dx+N*b.dz,D=-F*b.dz+N*b.dx;if(M>-.5&&M<6.5&&Math.abs(D)<1.9){let C=D<0?-1:1,T=t.x-y.x-b.dz*C*1.8,k=t.z-y.z+b.dx*C*1.8;Math.hypot(T,k)>y.r-.6&&(C=-C),p=-b.dz*C,R=b.dx*C,M<2.1&&Math.abs(D)<1.4&&(w=!0)}}}if(i.type==="boden"){let b=e.T;if(!b||!b.on||b.tile||Math.hypot(t.x-b.x,t.z-b.z)<.5){let N=null,M=1e9;for(let D of i.pl){if(!D.on||D.tile||Math.abs(D.y-t.y)>1.6)continue;let C=Math.hypot(D.x-t.x,D.z-t.z);if(C<.6||C>5.2)continue;let T=0;for(let tt of i.pl)tt.on&&!tt.tile&&tt.y===D.y&&Math.hypot(tt.x-D.x,tt.z-D.z)<3.4&&T++;let k=C*1.4-T*.45+Math.hypot(D.x,D.z+1)*.1;k<M&&(M=k,N=D)}e.T=N}let F=e.T;if(F){let N=Math.hypot(F.x-t.x,F.z-t.z)||1;p=(F.x-t.x)/N,R=(F.z-t.z)/N;let M=hs(i,t.x+p*.55,t.z+R*.55,t.y+.3);w=t.on&&(!M||M.y<t.y-1||M.p.tile>0&&N>2.6),N<1.6&&!t.on&&(p*=N/1.6,R*=N/1.6),t.on&&N<2.4&&Bd(i,t)&&!Bd(i,t).tile&&(p=R=0)}}return{x:p,z:R,j:w,d:!1}}if(i.rin&&t.z<i.rin.z0&&t.z>i.rin.z0-i.rin.L){let y=i.rin,m=y.z0-t.z,p=Math.max(4,-t.vz),R=(e.s||0)*.15;for(let b of i.ob){let F=b.k==="fass"?b.cz:b.z,N=t.z-F,M=N/(b.k==="fass"?Math.max(1,p+b.vz):p);if(N>-.5&&M<1.25&&(b.k==="pf"||b.sc>.5)){let D=b.k==="fass"?y.z0-F+-b.vz*M:y.z0-F,C=(b.x-y.cx(y.z0-F))/y.hw,T=(t.x-y.cx(m))/y.hw;Math.abs(C-T)<.5&&(R=C>0?C-.62:C+.62)}}let w=y.cx(Math.min(y.L,m+p*.32))+R*y.hw;return{x:ui((w-t.x)*.9-(t.vx-(y.cx(m+1)-y.cx(m))*p)*.16,-1,1),z:-1,j:!1,d:!1}}let r=n.findIndex(y=>y.z+y.oz-y.d/2+.35<t.z);r<0&&(r=n.length-1);let a=n[r],o=n[r+1]||a,c=a.x+a.ox+(a.w>4?(e.s||0)*1.6:0),l=t.z-(a.z-a.d/2)<1.5;l&&(c=o.x+o.ox);for(let y of i.ob)if(y.k==="tuer"&&t.z-y.z<6&&t.z>y.z){let m=i.ob.filter(p=>p.k==="tuer"&&Math.abs(p.z-y.z)<.1&&p.soft)[0];m&&(c=m.x)}let u=-1,d=!1,h=hs(i,t.x,t.z-.75,t.y+.4),f=o.y+(o.oy||0)>t.y+.3&&l;if(t.on&&(!h||f)&&(f&&Math.abs(t.x-c)>1&&o.mv&&(u=0),d=!0,!h&&Math.abs(o.x+o.ox-t.x)>(o.mv?1.9:2.7)&&(d=!1,u=t.vz<-1?.6:0)),t.on)e.tg=d?l?o:a:null;else if(e.tg&&e.tg.d<4&&t.vy>-9){let y=e.tg;c=y.x+y.ox,u=t.z<y.z-.5?.8:t.z<y.z+.4?0:-1}let v=i.ob.filter(y=>y.k==="fass"&&y.sc>.6&&t.z-y.cz<9&&t.z-y.cz>-1);v.length&&(c=[-2.33,0,2.33].map(m=>[m,Math.min(9,...v.filter(p=>Math.abs(p.x-m)<1).map(p=>t.z-p.cz))]).sort((m,p)=>p[1]-m[1]||Math.abs(m[0]-t.x)-Math.abs(p[0]-t.x))[0][0],v.some(m=>Math.abs(m.x-t.x)<1.15&&t.z-m.cz>0&&t.z-m.cz<(-m.vz+4)*.36)&&(d=!0));for(let y of i.ob){let m=t.z-y.z;if(y.k==="ham"&&m>1.3&&m<2.9&&Math.abs(t.x-y.x)<3.4){let p=y.a*Math.sign(y.da||1);p>.05&&p<.8||(u=t.vz<-2?.7:0)}if(y.k==="bar"&&Math.hypot(t.x-y.x,m)<y.L+.3)for(let p=0;p<y.n;p++){let R=y.a+p*6.2832/y.n,b=(Math.atan2(-(t.z-y.z),t.x-y.x)-R)*Math.sign(y.cw);b=Math.atan2(Math.sin(b),Math.cos(b)),b>0&&b/Math.abs(y.cw)<.26&&(d=!0)}y.k==="amb"&&Math.hypot(t.x-y.x,m)<3&&m>0&&(c=y.x>0?y.x-2.6:y.x+2.6)}return{x:ui((c-t.x)*1.4-t.vx*.08,-1,1),z:u,j:d,d:!1}}var Bd=(i,t)=>{let e=hs(i,t.x,t.z,t.y+.4);return e&&e.p},go=null,Tu=null,Cu=null,Vd={},Hd=async(i,t)=>Vd[t]||(Vd[t]=(async()=>{let e=await(await fetch(i+t+".bin")).arrayBuffer(),n=new DataView(e),s=n.getUint32(4,!0),r=n.getUint32(8,!0),a=[12,16,20].map(w=>n.getFloat32(w,!0)),o=n.getFloat32(24,!0),c=28,l=new Uint16Array(e,c,s*4);c+=s*8;let u=new Int8Array(e,c,s*4);c+=s*4;let d=new Uint8Array(e,c,s*4);c+=s*4;let h=new Uint16Array(e.slice(c,c+r*2)),f=new Float32Array(s*3),v=new Float32Array(s*3),y=new Float32Array(s*3),m=new Float32Array(s),p=new Ne;for(let w=0;w<s;w++){for(let b=0;b<3;b++)f[w*3+b]=l[w*4+b]/65535*o+a[b],v[w*3+b]=u[w*4+b]/127;p.setRGB(d[w*4]/255,d[w*4+1]/255,d[w*4+2]/255,hi),p.toArray(y,w*3),m[w]=d[w*4+3]}let R=new Pn;return R.setAttribute("position",new Tn(f,3)),R.setAttribute("normal",new Tn(v,3)),R.setAttribute("color",new Tn(y,3)),R.setAttribute("kd",new Tn(m,1)),R.setIndex(new Tn(h,1)),R.userData.lo=a[1],R})()),Qv=`attribute float kd;varying float vk;
`,t_=`attribute float wb;attribute vec2 gl;uniform float uG,uL,uP,uR,uA,uT,uB,uS;uniform vec3 uW;
`,e_=`
{float h=position.y-uL,s=smoothstep(-.12,.12,position.x)*2.-1.,ax=abs(position.x);
float lg=1.-smoothstep(.25,.95,h),am=smoothstep(.5,.85,ax)*smoothstep(.45,.8,h)*(1.-smoothstep(1.2,1.55,h)),sw=s*sin(uP),cw=s*cos(uP);lg=mix(lg,gl.x,uG);am=mix(am,gl.y,uG);
transformed.z+=lg*uR*sw*.62-am*uR*sw*.6;transformed.y+=lg*(uR*max(0.,cw)*.42+uA*.16*(.6+.4*s))+am*(uA*.6+uR*abs(sw)*.14);transformed.x+=am*uA*s*.16;
transformed+=uT*vec3(0.,am*sin(uP*2.3+s*1.7)*.5+lg*sin(uP*2.9+s)*.2,am*cos(uP*2.1+s)*.5+lg*sin(uP*2.7+s*2.)*.38);
float u=max(0.,h-.7);transformed.z+=uB*u*u*.13;transformed.x+=uS*u*u*.13;transformed+=uW*wb;}`,Kd=i=>{let t=new bs({vertexColors:!0,roughness:.34,metalness:0,envMapIntensity:.9});return t.customProgramCacheKey=()=>i?"fig":"ding",t.onBeforeCompile=e=>{i&&Object.assign(e.uniforms,i),e.vertexShader=Qv+(i?t_:"")+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vk=kd;`+(i?e_:"")),e.fragmentShader=`varying float vk;
`+e.fragmentShader.replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=(vk>.5&&vk<1.5)?.85:0.;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(vk>1.5)totalEmissiveRadiance+=vColor.rgb*1.6;`)},t},Aa=()=>Cu||(Cu=Kd(null)),n_=(i,t)=>{let e=document.createElement("canvas");e.width=256,e.height=64;let n=e.getContext("2d");n.font='400 40px "Lilita One",sans-serif',n.textAlign="center",n.lineWidth=9,n.lineJoin="round",n.strokeStyle="#0c0816",n.strokeText(i,128,46),n.fillStyle=t,n.fillText(i,128,46);let s=new Ec(new ro({map:new Lr(e),transparent:!0,depthWrite:!1}));return s.scale.set(2.2,.55,1),s};async function i_(i,t){let e=Gd(t.type,t.seed),n=t.base||"assets/",s=matchMedia("(prefers-reduced-motion:reduce)").matches,r=!1;t.onStop&&t.onStop(()=>{r=!0,_e()}),i.innerHTML='<canvas></canvas><div class="rc-h"><span class="rc-m"></span><span class="rc-t"></span><span class="rc-p"></span></div><div class="rc-b"></div><div class="rc-x"></div><div class="rc-j"><i></i></div><button class="rc-k">Sprung</button><button class="rc-s">Schubs</button><div class="rc-w"></div>';let a=S=>i.querySelector(S),o=a("canvas");(!go||go.getContext().isContextLost())&&(go=new ya({antialias:!0,powerPreference:"high-performance"})),o.replaceWith(go.domElement);let c=go;c.toneMapping=po,c.toneMappingExposure=1.12;let l=Math.min(1.75,devicePixelRatio||1),u=new lr,d=new Ne("#220a30");u.background=d,u.fog=new wc(d,30,95);let h=new si(66,1,.1,200);if(!Tu){let S=new lr;S.background=new Ne("#1a1230");let W=(mt,pt,Nt,_t,Ut,Se,bt)=>{let Bt=new zn(new os(Se,bt),new Li({color:new Ne(mt).multiplyScalar(pt),side:Ei}));Bt.position.set(Nt,_t,Ut),Bt.lookAt(0,0,0),S.add(Bt)};W("#ffffff",6,0,9,3,7,5),W(Vn,2.4,9,2,0,5,8),W($i,2,-9,2,0,5,8),W("#ffd9a0",2.5,0,2,10,8,3),Tu=new cr(c).fromScene(S,.03).texture}u.environment=Tu,u.add(new Sa("#b9a8ff","#3a1230",1.1));let f=new wa("#fff0e0",2.2);f.position.set(5,14,8),u.add(f);let v={},y=new Set,m=async(S,W)=>{if(W&&typeof t.geo=="function")try{let ht=await t.geo(W);if(ht&&ht.attributes&&ht.attributes.position)return ht.userData.lo===void 0&&(ht.computeBoundingBox(),ht.userData.lo=ht.boundingBox.min.y),ht}catch{}return Hd(n,"c"+S)},p;if(await Promise.all([m(t.a,t.f).then(S=>p=S),...["g_mug","g_anvil","g_fass","g_bottle"].map(async S=>{v[S]=await Hd(n,S),y.add(v[S])})]),r)return{sips:0,t:0,fin:!1,best:0};let R=(S,W={})=>new bs({color:S,roughness:.62,metalness:.05,...W}),w=S=>new Li({color:S,fog:!0,toneMapped:!1}),b={},F=S=>b[S]||(b[S]=w(S)),N=new or(1,1,1),M=(S,W,ht=u)=>{let mt=new zn(S,W);return ht.add(mt),mt},D=(()=>{let S=document.createElement("canvas");S.width=S.height=64;let W=S.getContext("2d");W.fillStyle="#fff",W.fillRect(0,0,64,64),W.fillStyle="#dcd6ee",W.fillRect(0,0,32,32),W.fillRect(32,32,32,32);let ht=new Lr(S);return ht.wrapS=ht.wrapT=no,ht.colorSpace=hi,ht})(),C=["#5a3f9e","#8a2f6e","#2f5a9e","#9e5a2a","#3a7a5a"],T=0,k=[];for(let S of e.pl){let W=new In;u.add(W);let ht=S.ramp?Math.hypot(S.d,S.ramp):S.d,mt=S.c||C[T++%5],pt=M(N,R("#1d1633"),W);pt.scale.set(S.w,S.h,ht),pt.position.y=-S.h/2-.08;let Nt=D.clone();Nt.repeat.set(S.w/2,ht/2),Nt.needsUpdate=!0;let _t=M(N,R(mt,{map:Nt}),W);_t.scale.set(S.w,.16,ht),_t.position.y=-.08;let Ut=F(S.e||Vn);if(S.tile===void 0)for(let Se of[-1,1]){let bt=M(N,Ut,W);bt.scale.set(.11,.12,ht+.1),bt.position.set(Se*S.w/2,-.06,0);let Bt=M(N,Ut,W);Bt.scale.set(S.w+.1,.12,.11),Bt.position.set(0,-.06,Se*ht/2)}else pt.material.color.set(S.e).multiplyScalar(.4);S.ramp&&(W.rotation.x=Math.atan2(S.ramp,S.d)),S.m=W,S.tm=_t.material,k.push(S)}if(e.disc&&e.disc.sumo){let S=e.disc,W=S.m=new In;W.position.set(S.x,S.y,S.z),u.add(W),S.rg=[];let ht=["#8a2f6e","#5a3f9e","#2f5a9e","#8a2f6e"],mt=(Ut,Se,bt,Bt)=>{let ie=new co;ie.absarc(0,0,Se,bt,Bt,!1),ie.absarc(0,0,Ut,Bt,bt,!0);let de=new Fc(ie,{depth:.8,bevelEnabled:!1,curveSegments:8});de.rotateX(-Math.PI/2);let Ye=(bt+Bt)/2,ze=(Ut+Se)/2,Fe=Math.cos(Ye)*ze,fn=-Math.sin(Ye)*ze;return de.translate(-Fe,-.8,-fn),[de,Fe,fn]};for(let Ut=0;Ut<4;Ut++){let Se=S.r0-Ut*1.35,bt=Se-1.35,Bt=R(ht[Ut]),ie=M(new hr(Se,.09,8,90),F([Vn,ai,$i,Vn][Ut]),W),de=[];ie.rotation.x=Math.PI/2;for(let Ye=0;Ye<12;Ye++){let[ze,Fe,fn]=mt(bt+.03,Se,Ye*.5236+.005,(Ye+1)*.5236-.005),Dn=M(ze,Bt,W);Dn.position.set(Fe,0,fn),Dn.u=[Fe,fn,xo(Ye+Ut*13),xo(Ye*3+Ut)],de.push(Dn)}S.rg.push({mt:Bt,ed:ie,ps:de,t:[11,22,33,44][Ut]})}let pt=S.r0-5.4,Nt=M(new yi(pt,pt-.5,1.3,48),R("#1d1633"),W);Nt.position.y=-.67;for(let[Ut,Se,bt]of[[0,1.1,Vn],[1.16,2.1,"#2f5a9e"],[2.16,pt,"#5a3f9e"]]){let Bt=M(new fo(Ut,Se,48),bt===Vn?F(Vn):R(bt),W);Bt.rotation.x=-Math.PI/2,Bt.position.y=.012}let _t=M(new hr(pt,.09,8,80),F(ws),W);_t.rotation.x=Math.PI/2;for(let Ut of e.ku){let Se=Ut.m=new In;u.add(Se),M(new cs(Ut.r,28,20),R("#20222c",{metalness:.85,roughness:.22}),Se);for(let Bt of[0,1]){let ie=M(new hr(Ut.r*.99,.06,8,40),F(Bt?ai:ws),Se);ie.rotation.y=Bt*Math.PI/2}Se.visible=!1;let bt=Ut.w=M(new os(1,1),new Li({color:"#ff1a10",transparent:!0,opacity:0,depthWrite:!1}),W);bt.rotation.set(-Math.PI/2,0,-Ut.a),bt.position.set(-Math.sin(Ut.a)*Ut.off*S.r0*.6,.03,Math.cos(Ut.a)*Ut.off*S.r0*.6),bt.visible=!1,Ut.sd=null}}else if(e.disc){let S=new In;S.position.set(e.disc.x,e.disc.y,e.disc.z),u.add(S);let W=M(new yi(e.disc.r,e.disc.r-.8,1.4,64),R("#1d1633"),S);W.position.y=-.75;for(let pt=0;pt<6;pt++){let Nt=M(new fo(pt?pt*1.55:0,(pt+1)*1.55-.06,64),R(["#8a2f6e","#5a3f9e"][pt%2]),S);Nt.rotation.x=-Math.PI/2,Nt.position.y=.01}let ht=M(new hr(e.disc.r,.1,10,90),F(Vn),S);ht.rotation.x=Math.PI/2;let mt=M(new yi(.55,.75,1.1,24),R("#c7cedd",{metalness:.9,roughness:.2}),S);mt.position.y=.55}if(e.rin){let S=e.rin,W=[];for(let de=0;de<=S.L;de+=1.25)W.push(de);for(let de of S.KI)W.push(de-6,de,de+.001);W.sort((de,Ye)=>de-Ye);let ht=17,mt=[],pt=[],Nt=[],_t=new Ne,Ut=new Ne("#2b6fae"),Se=new Ne("#123a70"),bt=new Ne("#c98a10"),Bt=new Ne("#5fc4ff");W.forEach((de,Ye)=>{let ze=S.KI.some(Fe=>de>=Fe-6&&de<=Fe);for(let Fe=0;Fe<ht;Fe++){let fn=(Fe/(ht-1)*2-1)*1.06,Dn=S.cx(de)+fn*S.hw;if(mt.push(Dn,S.cy(de)+S.wall(fn),S.z0-de),_t.copy(ze?bt:Math.floor(de/5)%2?Ut:Se),ze||_t.lerp(Bt,Math.abs(fn)**3*.5),pt.push(_t.r,_t.g,_t.b),Ye&&Fe){let gn=Ye*ht+Fe;Nt.push(gn-ht-1,gn-ht,gn-1,gn-1,gn-ht,gn)}}});let ie=new Pn;ie.setAttribute("position",new cn(mt,3)),ie.setAttribute("color",new cn(pt,3)),ie.setIndex(Nt),ie.computeVertexNormals(),M(ie,new bs({vertexColors:!0,roughness:.62,metalness:0,envMapIntensity:.35,side:Ei}));for(let de of[-1,1]){let Ye=[];for(let ze=0;ze<=S.L;ze+=2.5)Ye.push(new H(S.cx(ze)+de*1.06*S.hw,S.by(ze)+S.wall(1.06),S.z0-ze));M(new kc(new Dr(Ye),Ye.length*2,.09,6),F(de<0?Vn:$i))}for(let de of S.KI)for(let Ye=0;Ye<3;Ye++){let ze=de-4.6+Ye*1.7,Fe=M(N,F("#fff"));Fe.scale.set(1.5-Ye*.25,.03,.28),Fe.position.set(S.cx(ze),S.cy(ze)+.05,S.z0-ze),Fe.rotation.x=Math.atan((S.cy(ze+.2)-S.cy(ze-.2))/.4)}for(let de=6;de<S.L;de+=26)for(let Ye of[-1,1])M(new yi(.16,.22,16,8),R("#2a2148")).position.set(S.cx(de)+Ye*S.hw,S.by(de)-7,S.z0-de)}let tt=R("#aab2c6",{metalness:.9,roughness:.24}),Z=R("#d11a2e",{roughness:.3}),st=R("#7a4420"),St=new Li({color:"#000",transparent:!0,opacity:.42,depthWrite:!1}),nt=new zc(1,28),zt=()=>{let S=M(nt,St.clone());return S.rotation.x=-Math.PI/2,S},it=()=>{let S=M(nt,new Li({color:"#ff1a10",transparent:!0,opacity:0,depthWrite:!1}));return S.rotation.x=-Math.PI/2,S};for(let S of e.ob){let W=S.m=new In;if(u.add(W),S.k==="bar"){W.position.set(S.x,S.y,S.z);for(let ht=0;ht<S.n;ht++){let mt=new In;mt.rotation.y=ht*6.2832/S.n,W.add(mt);let pt=M(new yi(.27,.27,S.L,16),Z,mt);pt.rotation.z=Math.PI/2,pt.position.x=S.L/2;for(let _t=.8;_t<S.L;_t+=1.3){let Ut=M(new yi(.285,.285,.42,16),R("#fff"),mt);Ut.rotation.z=Math.PI/2,Ut.position.x=_t}let Nt=M(new cs(.4,18,12),F(ai),mt);Nt.position.x=S.L}if(S.L<8){let ht=M(new yi(.4,.55,.9,20),tt,W);ht.position.y=-.1}}if(S.k==="ham"){W.position.set(S.x,S.y+1.05+S.len,S.z);let ht=M(new yi(.11,.11,S.len,10),st,W);ht.position.y=-S.len/2;let mt=S.hd=new In;mt.position.y=-S.len,W.add(mt);let pt=M(new yi(.82,.82,1.9,28),tt,mt);pt.rotation.z=Math.PI/2;for(let _t of[-1,1]){let Ut=M(new yi(.92,.92,.3,28),Z,mt);Ut.rotation.z=Math.PI/2,Ut.position.set(_t*.85,0,0)}S.ex=[];let Nt=M(N,tt);S.ex.push(Nt),Nt.scale.set(8,.22,.22),Nt.position.set(S.x,S.y+1.05+S.len,S.z);for(let _t of[-1,1]){let Ut=M(N,R("#2a2148"));Ut.scale.set(.3,S.len+3,.3),Ut.position.set(S.x+_t*4,S.y+S.len/2-.4,S.z);let Se=M(N,F(Vn));Se.scale.set(.1,S.len+1,.1),Se.position.set(S.x+_t*4,S.y+S.len/2+.4,S.z+.2),S.ex.push(Ut,Se)}}if(S.k==="fass"){let ht=M(v.g_fass,Aa(),W);ht.rotation.z=Math.PI/2,S.sd=zt()}if(S.k==="pf"){W.position.set(S.x,S.y,S.z);let ht=M(new yi(.34,.4,1.5,18),Z,W);ht.position.y=.6;for(let pt of[.35,.85]){let Nt=M(new yi(.385,.395,.2,18),R("#fff"),W);Nt.position.y=pt}let mt=M(new cs(.3,16,12),F(ai),W);mt.position.y=1.4}if(S.k==="amb"){let ht=M(v.g_anvil,Aa(),W);ht.scale.setScalar(.72),ht.position.y=.72,S.w=it(),S.w.position.set(S.x,S.y+.03,S.z),S.w.scale.setScalar(S.rad)}if(S.k==="tuer"){W.position.set(S.x,S.y,S.z);let ht=S.dm=new In,mt=S.dn=new In;ht.position.x=-S.w/2,mt.position.x=S.w/2,ht.add(mt),W.add(ht),S.pn=[];let pt=M(N,R("#a8322a",{roughness:.5}),mt);pt.scale.set(S.w-.12,S.h,.2),pt.position.y=S.h/2;for(let[Se,bt,Bt,ie]of[[0,1.85,1.3,.9],[0,.75,1.3,.9]]){let de=M(N,R("#7a1d1a"),mt);de.scale.set(Bt,ie,.26),de.position.set(Se,bt,0),S.pn.push(de)}M(new cs(.1,12,8),R(ai,{metalness:.8}),mt).position.set(.72,1.25,.2);let _t=M(N,F(ur),W);_t.scale.set(.1,S.h+.2,.24),_t.position.set(S.w/2+.05,S.h/2,0);let Ut=M(N,F(ur),W);Ut.scale.set(S.w+.1,.1,.24),Ut.position.set(0,S.h+.1,0)}}for(let S of e.av){let W=S.m=new In;u.add(W);let ht=M(v.g_anvil,Aa(),W);ht.scale.setScalar(.72),ht.position.y=.72,W.visible=!1,S.w=it(),S.w.position.set(S.x,.05,S.z),S.w.scale.setScalar(S.rad)}for(let S of e.mg){let W=S.m=new In;u.add(W),M(v.g_mug,Aa(),W).scale.setScalar(S.v>1?.52:.36);let mt=M(new hr(S.v>1?.95:.7,.045,8,40),F(S.v>1?Vn:ai),W);mt.rotation.x=Math.PI/2,S.r=mt}if(e.fin!==null){let S=new In;S.position.set(e.end[0],e.end[1],e.fin),u.add(S);for(let _t of[-1,1])M(new yi(.22,.28,5,14),tt,S).position.set(_t*3.2,2.5,0),M(new cs(.4,16,12),F(ai),S).position.set(_t*3.2,5.1,0);let W=document.createElement("canvas");W.width=512,W.height=96;let ht=W.getContext("2d");for(let _t=0;_t<32;_t++)for(let Ut=0;Ut<6;Ut++)ht.fillStyle=(_t+Ut)%2?"#fff":"#14101f",ht.fillRect(_t*16,Ut*16,16,16);ht.fillStyle="#c2122a",ht.fillRect(110,8,292,80),ht.font='400 64px "Lilita One",sans-serif',ht.textAlign="center",ht.fillStyle="#fff",ht.fillText(e.type==="flut"?"FREIBIER":"ZIEL",256,71);let mt=new Lr(W);mt.colorSpace=hi;let pt=M(new os(6.4,1.2),new Li({map:mt,side:Ei}),S);pt.position.y=4.4;let Nt=M(v.g_mug,Aa(),S);Nt.scale.setScalar(e.type==="flut"?1.1:.8),Nt.position.set(0,1.6,-2.6),e.tr=Nt}let qt=null;if(e.flood){qt=M(new os(260,260,1,1),new bs({color:"#e09010",emissive:"#a85a00",emissiveIntensity:.7,roughness:.12,transparent:!0,opacity:.93})),qt.rotation.x=-Math.PI/2,qt.foam=[];for(let S=0;S<46;S++){let W=M(new cs(1,10,8),R("#fff6e0",{roughness:.8}));W.u=[(Math.random()-.5)*34,Math.random()*-110+14,.3+Math.random()*1.1,Math.random()*6],qt.foam.push(W)}}{let S=new Pn,W=new Float32Array(360),ht=qc(3);for(let Nt=0;Nt<120;Nt++){let _t=ht()*6.28,Ut=ht()*1.2+.05;W.set([Math.cos(_t)*Math.cos(Ut)*150,Math.sin(Ut)*150,Math.sin(_t)*Math.cos(Ut)*150],Nt*3)}S.setAttribute("position",new Tn(W,3));let mt=new Cc(S,new ao({color:"#cfc4ff",size:.8,fog:!1}));u.add(mt),e.sky=mt;let pt=new zn(new cs(170,24,20),new Di({side:ri,depthWrite:!1,vertexShader:"varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float h;void main(){vec3 a=vec3(.02,.008,.045),b=vec3(.24,.015,.17),c=vec3(.012,.006,.035);float u=clamp(h*2.4,0.,1.);vec3 m=mix(b,mix(vec3(.13,.02,.24),c,smoothstep(.25,1.,u)),smoothstep(0.,.42,u));gl_FragColor=vec4(h<0.?mix(b,a,clamp(-h*3.,0.,1.)):m,1.);
#include <colorspace_fragment>
}`}));pt.renderOrder=-2,mt.add(pt)}let he=S=>{let W={uG:{value:S.attributes.gl?1:0},uL:{value:S.userData.lo??-2.36},uP:{value:0},uR:{value:0},uA:{value:0},uT:{value:0},uB:{value:0},uS:{value:0},uW:{value:new H}},ht=Kd(W);return{u:W,m:ht}},pe=.8,Le=new Fn,Be=new Fn,yt=new Fn,Rt=new H,It=new H(1,0,0),Ct=new H(0,1,0),oe=new H(0,0,1),jt=(S,W,ht)=>S<W?W:S>ht?ht:S,Pe=(S,W,ht)=>{let mt=new In,pt=new In,{u:Nt,m:_t}=he(S),Ut=new zn(S,_t);y.add(S),Ut.scale.setScalar(.43),Ut.position.y=-Nt.uL.value*.43-pe,pt.add(Ut),mt.add(pt),u.add(mt);let Se=zt(),bt=null;return W&&(bt=n_(W,ht||"#fff"),bt.position.y=2.15,mt.add(bt)),pt.quaternion.setFromAxisAngle(Ct,Math.PI),{r:mt,t:pt,s:Se,u:Nt,ph:Math.random()*6,w:new H,wv:new H,ac:new H,lv:new H,h:pe,run:0,air:0,fl:0,lay:0}},ke=(S,W,ht)=>{let mt=S.u,pt=S.t,Nt=Math.hypot(W.vx,W.vz),_t=W.stun>0,Ut=e.rin&&W.z<e.rin.z0&&W.z>e.rin.z0-e.rin.L,Se=!_t&&(Ut||W.slide>0),bt=jt(Nt/6,0,1.15),Bt=W.on;if(S.r.visible=!W.out&&!(W.dead>.1)&&!(W.inv>0&&!_t&&!(W.gu>0)&&Math.sin(e.t*34)>.6),S.r.position.set(W.x,W.y+(W.yo||0),W.z),!(ht>0))return;let ie=Math.cos(W.yaw),de=Math.sin(W.yaw),Ye=1/Math.max(ht,.008),ze=jt((W.vx-S.lv.x)*Ye,-120,120),Fe=jt((W.vy-S.lv.y)*Ye,-260,420),fn=jt((W.vz-S.lv.z)*Ye,-120,120);S.lv.set(W.vx,W.vy,W.vz);let Dn=ze*de+fn*ie,gn=ze*ie-fn*de,kn=1-Math.exp(-ht*9);S.ac.x+=(gn-S.ac.x)*kn,S.ac.z+=(Dn-S.ac.z)*kn,S.ph+=ht*(_t?9:Se?6:Bt?Nt*1.95+.6:5);let jn=Math.sin(S.ph),Qn=1-Math.exp(-ht*14);if(S.run+=((Bt&&!_t&&!Se?Math.min(1,Nt/5):0)-S.run)*Qn,S.air+=((!Bt&&!_t?1:Se?.9:0)-S.air)*Qn,S.fl+=((_t?1:Se?.22:0)-S.fl)*Qn,_t){S.rg||(S.rg=1,S.w.set(W.vz,(Math.random()-.5)*5,-W.vx).multiplyScalar(1.15),S.w.length()<5&&S.w.setLength(5)),Bt&&(Nt>1.6?S.w.lerp(Rt.set(W.vz,0,-W.vx).multiplyScalar(2.1),1-Math.exp(-ht*10)):(S.w.multiplyScalar(Math.pow(.001,ht)),Rt.set(0,0,1).applyQuaternion(pt.quaternion),Le.setFromAxisAngle(Ct,W.yaw).multiply(Be.setFromAxisAngle(It,Rt.y<0?1.5:-1.5)),pt.quaternion.slerp(Le,1-Math.exp(-ht*8))));let Ue=S.w.length();Ue>.05&&pt.quaternion.premultiply(Le.setFromAxisAngle(Rt.copy(S.w).divideScalar(Ue),Ue*ht)).normalize(),S.h+=((Bt?.46:.8)-S.h)*(1-Math.exp(-ht*12))}else{S.rg=0;let Ue,mi=0;if(Ut){let Ke=e.rin.z0-W.z,ti=(e.rin.by(Ke+.6)-e.rin.by(Ke-.6))/1.2;Ue=1.42-Math.atan(ti)+(Bt?0:jt(-W.vy*.03,-.25,.35)),mi=jt(-(W.lean||0)*.4-S.ac.x*.015,-.7,.7)}else W.slide>0?Ue=1.5:W.dive?Ue=1.15+jt(-W.vy*.05,-.25,.45):(Ue=Bt?.13*bt+jt(S.ac.z*.011,-.3,.28):jt(-W.vy*.022,-.2,.2)+.05*bt,mi=(Bt?jn*.09*Math.min(1,bt):0)-jt((W.lean||0)*bt*.35+S.ac.x*.006,-.32,.32));Le.setFromAxisAngle(Ct,W.yaw).multiply(Be.setFromAxisAngle(It,Ue)).multiply(yt.setFromAxisAngle(oe,mi)),pt.quaternion.slerp(Le,1-Math.exp(-ht*(W.gu>0?11:20))),S.h+=((Se?.4:W.dive?.7:pe)-S.h)*(1-Math.exp(-ht*(W.gu>0?12:18)))}let B=!Bt&&!_t?jt(Math.abs(W.vy)*.011,0,.16):0,Q=jt(1-W.sq+B,.35,1.35),te=1/Math.sqrt(Q);pt.scale.set(te,Q,te),!_t&&!Se&&!W.dive&&Bt?(Rt.set(0,S.h*Q,0).applyQuaternion(pt.quaternion),pt.position.set(Rt.x*.6,S.h*Q*(.5+.5*Rt.y/(S.h*Q))+Math.abs(jn)*.1*S.run,Rt.z*.6)):(pt.position.x*=1-Qn,pt.position.z*=1-Qn,pt.position.y=S.h*(Se||_t?1:Q)),mt.uP.value=S.ph,mt.uR.value=S.run,mt.uA.value=S.air,mt.uT.value=S.fl,mt.uB.value=jt(S.ac.z*.02+S.run*.25-S.air*.2,-.8,.9),mt.uS.value=jt(-S.ac.x*.018+jn*.12*S.run,-.7,.7);let Un=Fe+Math.sin(S.ph*2)*70*S.run,nn=mt.uW.value,On=ht/3;for(let Ue=0;Ue<3;Ue++)S.wv.x+=(-230*nn.x-6.5*S.wv.x-gn*.8)*On,S.wv.y+=(-260*nn.y-5.5*S.wv.y-Un*.62)*On,S.wv.z+=(-230*nn.z-6*S.wv.z-Dn*1.1)*On,nn.addScaledVector(S.wv,On);nn.x=jt(nn.x,-.35,.35),nn.y=jt(nn.y,-.55,.6),nn.z=jt(nn.z,-.45,.45),Bt&&!_t&&!Se&&Nt>4.5&&Math.sign(jn)!==S.ss&&(S.ss=Math.sign(jn),Math.random()<.6&&L(W.x,W.y+.06,W.z,1,["#b9add8"],1.4));let Mn=hs(e,W.x,W.z,W.y+.4);if(S.s.visible=!!Mn&&S.r.visible,Mn){S.s.position.set(W.x,Mn.y+.04,W.z);let Ue=Math.max(.25,1-(W.y-Mn.y)*.14);S.s.scale.setScalar((Se||_t?.8:.62)*Ue),S.s.material.opacity=.5*Ue}},G=Wd(e,0);G.x=(Math.random()-.5)*5.6,G.z+=(Math.random()-.5)*1.4;let Xt=Pe(p),U=new Map,at=90,et=new Ma(new cs(.13,8,6),new Li({color:"#fff"}),at),q=Array.from({length:at},()=>({l:0,x:0,y:-99,z:0})),V=new Bn;et.frustumCulled=!1;let Ht=0;u.add(et);let Pt=new Ne;for(let S=0;S<at;S++)et.setColorAt(S,Pt);let L=(S,W,ht,mt,pt,Nt=6)=>{let _t=hs(e,S,ht,W+.6),Ut=_t?_t.y:-1e9;for(let Se=0;Se<mt;Se++){let bt=Ht++%at,Bt=Math.random()*6.28,ie=Math.random();Object.assign(q[bt],{x:S,y:W,z:ht,vx:Math.cos(Bt)*Nt*ie,vy:Nt*(.5+Math.random()*.8),vz:Math.sin(Bt)*Nt*ie,l:.6+Math.random()*.8,s:(.5+Math.random())*Math.min(1,.35+Nt/8),f:Ut}),et.setColorAt(bt,Pt.set(pt[Se%pt.length]))}et.instanceColor.needsUpdate=!0},E=54,K=new Ma(N,new bs({color:"#fff",roughness:.7}),E),ut=Array.from({length:E},()=>({l:0,q:new Fn,w:new H}));K.frustumCulled=!1,u.add(K);let At=0;for(let S=0;S<E;S++)K.setColorAt(S,Pt);let Mt=(S,W,ht,mt,pt,Nt,_t,Ut=1)=>{let Se=hs(e,S,ht,W+.6),bt=Se?Se.y:-1e9;for(let Bt=0;Bt<mt;Bt++){let ie=At++%E,de=ut[ie];Object.assign(de,{x:S+(Math.random()-.5)*1.5,y:W+(Math.random()-.4)*1.6,z:ht,vx:pt+(Math.random()-.5)*7,vy:2+Math.random()*5,vz:Nt*(.5+Math.random()*.8)+(Math.random()-.5)*3,l:1.3+Math.random()*.9,f:bt,sx:(.08+Math.random()*.16)*Ut,sy:(.3+Math.random()*.55)*Ut,sz:.07*Ut}),de.q.set(Math.random()-.5,Math.random()-.5,Math.random()-.5,Math.random()).normalize(),de.w.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(26),K.setColorAt(ie,Pt.set(_t[Bt%_t.length]))}K.instanceColor.needsUpdate=!0},me={};{let S=(()=>{let W=document.createElement("canvas");W.width=W.height=64;let ht=W.getContext("2d");ht.fillStyle="#9a6330",ht.fillRect(0,0,64,64),ht.fillStyle="#7a4a20";for(let pt=0;pt<4;pt++)ht.fillRect(0,pt*16+14,64,2);ht.strokeStyle="#5a3414",ht.lineWidth=9,ht.strokeRect(4,4,56,56),ht.lineWidth=7,ht.beginPath(),ht.moveTo(8,56),ht.lineTo(56,8),ht.stroke();let mt=new Lr(W);return mt.colorSpace=hi,mt})();for(let W of Object.keys(Ca)){let ht=e.pr.filter(Nt=>Nt.k===W);if(!ht.length)continue;let mt=W==="kiste"?new or(.62,.62,.62):W==="flasche"?v.g_bottle.clone().translate(0,-.2,0).scale(.275,.275,.275):v.g_fass.clone().scale(.35,.35,.35),pt=new Ma(mt,W==="kiste"?R("#fff",{map:S}):Aa(),ht.length);pt.frustumCulled=!1,u.add(pt),me[W]={m:pt,L:ht}}}let Lt={x:0,z:0,j:!1},Yt={},Te=null,Dt=0,Qt=0,Ee=a(".rc-j"),be=a(".rc-j i"),ee=a(".rc-k"),Ae=a(".rc-s"),We=null,tn=0,Y=0,ne=!1,xt=S=>{if(S.target===ee||S.target===Ae||Te!==null)return;S.preventDefault(),Te=S.pointerId;let W=i.getBoundingClientRect();Dt=S.clientX,Qt=S.clientY,Ee.style.left=Dt-W.left+"px",Ee.style.top=Qt-W.top+"px",Ee.classList.add("on")},Et=S=>{if(S.pointerId!==Te)return;let W=(S.clientX-Dt)/46,ht=(S.clientY-Qt)/46,mt=Math.hypot(W,ht);mt>1&&(W/=mt,ht/=mt),Lt.x=W,Lt.z=ht,be.style.transform=`translate(${W*36}px,${ht*36}px)`},ce=S=>{S.pointerId===Te&&(Te=null,Lt.x=Lt.z=0,be.style.transform="",Ee.classList.remove("on"))};i.addEventListener("pointerdown",xt),addEventListener("pointermove",Et),addEventListener("pointerup",ce),addEventListener("pointercancel",ce);let le=S=>S.preventDefault();i.addEventListener("touchstart",le,{passive:!1}),i.addEventListener("contextmenu",le),ee.onpointerdown=S=>{S.preventDefault(),S.stopPropagation(),Lt.j=Lt.h=!0,ee.classList.add("on")},ee.onpointerup=ee.onpointercancel=ee.onlostpointercapture=()=>{Lt.h=!1,ee.classList.remove("on")};let Oe=()=>{if(Ie<0||Y>0||P||G.stun>0||G.dead||G.out)return;Y=t.type==="sumo"?1.3:2.2,Ae.classList.add("cd");let S=null,W=2.5;for(let[ht,mt]of U)if(mt.on&&!mt.p.out&&!mt.end){let pt=Math.hypot(mt.p.x-G.x,mt.p.z-G.z);pt<W&&Math.abs(mt.p.y-G.y)<1.6&&(W=pt,S=[ht,mt])}if(G.sv=-6,S){let ht=S[1],mt=Math.max(.01,W),pt=(ht.p.x-G.x)/mt,Nt=(ht.p.z-G.z)/mt;We=[S[0],Math.round(pt*100),Math.round(Nt*100),++tn],ne=!0,G.vx+=pt*3,G.vz+=Nt*3,G.yaw=Math.atan2(pt,Nt),en("SCHUBS!",Vn,1),Ce(150,.15),bn=.25,L(ht.p.x,ht.p.y+.8,ht.p.z,14,[Vn,"#fff"],6)}else G.vx+=Math.sin(G.yaw)*4,G.vz+=Math.cos(G.yaw)*4,Ce(260,.08)};Ae.onpointerdown=S=>{S.preventDefault(),S.stopPropagation(),Oe()};let hn=S=>{(S.code==="KeyE"||S.code==="ShiftLeft")&&S.type==="keydown"&&Oe(),Yt[S.code]=S.type==="keydown",S.code==="Space"&&(S.preventDefault(),S.type==="keyup"?Lt.h=!1:S.repeat||(Lt.j=Lt.h=!0)),/Arrow|Key[WASD]/.test(S.code)&&(S.preventDefault(),Lt.x=(Yt.ArrowRight||Yt.KeyD?1:0)-(Yt.ArrowLeft||Yt.KeyA?1:0),Lt.z=(Yt.ArrowDown||Yt.KeyS?1:0)-(Yt.ArrowUp||Yt.KeyW?1:0))};addEventListener("keydown",hn),addEventListener("keyup",hn);let en=(S,W=ai,ht)=>{let mt=document.createElement("b");mt.textContent=S,mt.style.color=W,ht&&(mt.className="big"),a(".rc-x").append(mt),setTimeout(()=>mt.remove(),1e3)},Ce=t.beep||(()=>{}),En=t.buzz||(()=>{}),Ln=S=>S[Math.floor(Math.random()*S.length)],fr=["#c2122a","#ff3b4a","#8a0d1c"],bn=0,pi=0,Qi=0,dr={jump:()=>Ce(420,.07),dive:S=>{Ce(300,.12),L(S.x,S.y+.5,S.z,4,["#fff"],2.5)},slide:S=>{Ce(150,.12),L(S.x,S.y,S.z,9,["#cfc4ff","#8f84b8"],3.5)},thud:S=>{Ce(95,.09),bn=Math.max(bn,.16),L(S.x,S.y,S.z,6,["#cfc4ff"],3)},land:S=>{L(S.x,S.y,S.z,5,["#cfc4ff"],2.5)},landh:S=>{Ce(90,.1),bn=Math.max(bn,.22),L(S.x,S.y,S.z,12,["#cfc4ff","#8f84b8"],4)},climb:()=>Ce(260,.05),boing:S=>{Ce(520,.1),Ce(760,.14),en("BOING!",$i),L(S.x,S.y,S.z,8,[$i,"#fff"],4)},klirr:()=>{let S=performance.now();S-Qi>160&&(Qi=S,Ce(1200+Math.random()*700,.04))},cp:()=>{Ce(780,.12),en("Sicher",$i)},tile:()=>Ce(200,.03),mug:S=>{Ce(980,.1),Ce(1300,.14),en("+1 Schluck"),L(S.x,S.y+1,S.z,12,[ai,"#fff"],5)},mug2:S=>{Ce(980,.1),Ce(1560,.2),en("+2 Schl\xFCcke",Vn,1),L(S.x,S.y+1,S.z,20,[ai,Vn,"#fff"],6)},hit:S=>{Ce(80,.2),bn=.55,pi=.07,En(90),en(Ln(["B\xC4M!","ZACK!","AUA!","KNACK!","WUMMS!"]),ws,1),L(S.x,S.y+.8,S.z,16,[...fr,"#fff"],7)},squash:S=>{Ce(55,.4),bn=.9,pi=.1,En(160),S.sq=.6,S.sv=3,en("PLATT!",ws,1),L(S.x,S.y+.3,S.z,24,fr,7)},bonk:()=>{Ce(130,.12),bn=.25,En(40),en("BETON!","#aab2c6")},door:S=>{Ce(240,.1),bn=.3,pi=.035,En(35),Mt(S.x,S.y+1.2,S.z-.5,16,S.vx*.4,S.vz*1.1-2,["#a8322a","#d98a4a","#7a1d1a","#e0a060"]),L(S.x,S.y+1,S.z-1,8,["#e0a060"],5)},fall:()=>{Ce(300,.4),En(60),en(Ln(["Tsch\xFCss!","Abgest\xFCrzt!","Und weg."]),"#fff")},sink:S=>{Ce(120,.5),En(120),en("Blubb \u2026",ai,1),L(S.x,e.flood.y,S.z,26,["#ffc21e","#fff"],7)},out:()=>{en(e.surv?"Ausgeschieden":"Ersoffen",ws,1)},fin:S=>{[523,659,784,1047].forEach((W,ht)=>setTimeout(()=>Ce(W,.25),ht*110)),en("IM ZIEL!",ur,1),L(S.x,S.y+2,S.z,60,[ai,Vn,$i,ur],10)}},Ot=performance.now(),Ie=-3.3,Es=0,se=4,J=0,Hn=0,ds=0,Gi=0,As,P=0,X="",lt=new Promise(S=>As=S),ot=[G],$=new H(0,7,14),Wt=new H(0,1,0),Jt=new H,we=new H,ue={gy:0,fov:66,ro:0};function _e(){cancelAnimationFrame(Gi),removeEventListener("pointermove",Et),removeEventListener("pointerup",ce),removeEventListener("pointercancel",ce),removeEventListener("keydown",hn),removeEventListener("keyup",hn),u.traverse(S=>{S.isInstancedMesh&&S.dispose(),S.geometry&&!y.has(S.geometry)&&S.geometry!==N&&S.geometry.dispose();let W=S.material;W&&W!==Cu&&(W.map&&W.map.dispose(),W.dispose())}),c.renderLists.dispose()}let ye=0,ge=()=>({sips:G.sips,t:G.fin||ye||Ie,fin:!!G.fin,best:Math.max(0,Math.min(1,G.best)),alive:!G.out});function $e(S){if(r)return;Gi=requestAnimationFrame($e);let W=(S-Ot)/1e3;if(Ot=S,!i.isConnected)return r=!0,_e(),As(ge());let ht=i.clientWidth,mt=i.clientHeight,pt=ht+"x"+mt+"x"+l;pt!==X&&(X=pt,c.setPixelRatio(l),c.setSize(ht,mt,!1),h.aspect=ht/mt,h.updateProjectionMatrix()),Ie>1&&(ds++,Hn+=W,ds===50&&(Hn/ds>.03&&l>1&&(l=Math.max(1,l*.75)),ds=0,Hn=0));let Nt=Math.min(.1,Math.max(0,W));if(Math.abs(Nt-1/60)<.0016&&(Nt=1/60),pi>0&&(pi-=Nt,Nt*=.12),Ie<0){let B=Math.ceil(-Ie);B!==se&&B<4&&B>0&&(se=B,en(String(B),"#fff",1),Ce(440,.12)),Ie+=Nt,Ie>=0&&(en("LOS!",ur,1),Ce(880,.35),En(60)),e.t=0,Au(e,0,0),Lt.j=!1}else for(Es+=Nt;Es>1/60;){Es-=1/60,Ie+=1/60,Au(e,Ie,1/60);let B=t.bot?Zd(e,G,t.bot):Lt;Xd(e,G,B,1/60),Lt.j=!1,ot.length=1;for(let Q of U.values())Q.on&&Q.f&&!Q.p.out&&ot.push(Q.p);Yd(e,ot,1/60)}for(let B of G.ev.splice(0))dr[B]&&dr[B](G);for(let B of k){let Q=B.m;Q.position.set(B.x+B.ox,B.y+(B.ramp?B.ramp/2:0)+B.oy,B.z+B.oz),Q.visible=B.oy>-26,B.ti&&(Q.rotation.set((B.kx||0)*B.ti,0,(B.kz||0)*B.ti),B.tm.color.set(ws))}let _t=e.watch?e.watch.p.z:G.z;for(let B of e.ob){let Q=B.m;if(B.k==="pf"&&(B.kick=(B.kick||0)*Math.pow(.03,Nt),Q.rotation.z=Math.sin(S/26)*B.kick*.3,Q.visible=B.z<_t+7),B.k==="bar"&&(Q.rotation.y=B.a,Q.visible=B.rise>0,Q.position.y=B.y+(1-B.rise)*7),B.k==="ham"){B.kick=(B.kick||0)*Math.pow(.02,Nt),Q.rotation.z=B.a+B.lag*.35,B.hd.rotation.z=B.lag*1.5+Math.sin(S/28)*B.kick*.35;let te=B.z<_t+1.6;Q.visible=te;for(let Je of B.ex)Je.visible=te}if(B.k==="fass"){Q.position.set(B.x,B.cy+(B.kh||0),B.cz),Q.rotation.set(B.rl,0,Math.sin(B.rl*.7)*.06*(B.h>.05?1:.2)),Q.scale.setScalar(Math.max(.01,B.sc));let te=B.cy-.7-B.h;B.sd.position.set(B.x,te+.05,B.cz),B.sd.rotation.x=-Math.PI/2+(B.rin?0:Math.atan2(B.y0-B.y1,B.z1-B.z0)),B.sd.scale.set(.85*B.sc,.62*B.sc,1),B.sd.material.opacity=.42*Math.max(.3,1-B.h)}B.k==="amb"&&(Q.position.set(B.x,B.y+B.f.h,B.z),Q.visible=B.f.rest===void 0||B.f.rest>0,Q.scale.setScalar(B.f.rest??1),B.w.material.opacity=B.f.w*.75,B.f.hit&&!B.hh&&(B.hh=1,Math.abs(B.z-G.z)<9&&(bn=Math.max(bn,.25),Ce(70,.15)),L(B.x,B.y,B.z,8,["#8d96a8"],4)),B.f.hit||(B.hh=0)),B.k==="tuer"&&(Q.visible=B.z<_t+1.5,B.open?(B.dm.rotation.y=B.ha||0,B.dm.rotation.z=-.05*Math.min(1,B.open*3),B.pn[0].visible=!1):B.sh&&(B.dn.position.z=Math.sin(S/16)*B.sh*.07,B.dn.rotation.z=Math.sin(S/21)*B.sh*.035))}if(e.disc&&e.disc.sumo){let B=e.disc;B.m.quaternion.setFromUnitVectors(Ct,Rt.set(-B.tx,1,-B.tz).normalize()),B.rg.forEach((Q,te)=>{let Je=Ie-Q.t,Un=Je<0,nn=Un&&(te===0||Ie>B.rg[te-1].t);if(Q.ed.visible=nn,nn&&B.sh){let On=B.sh;Q.mt.emissive.set(ws).multiplyScalar(.25+.35*Math.sin(S/60)*On)}else Un&&Q.mt.emissive.set(0);for(let On of Q.ps){let[Mn,Ue,mi,Ke]=On.u;if(Un)On.position.set(Mn,nn&&B.sh?Math.sin(S/22+mi*9)*.045*B.sh:0,Ue);else{let ti=Math.max(0,Je-mi*.35);On.position.set(Mn*(1+ti*.12),-13*ti*ti,Ue*(1+ti*.12)),On.rotation.set((mi-.5)*ti*4,0,(Ke-.5)*ti*4),On.visible=ti<1.8}}Je>=0&&!Q.br&&(Q.br=1,bn=Math.max(bn,.45),Ce(60,.35),En(60))});for(let Q of e.ku)Q.m.visible=!!Q.on&&Ie-Q.t>0&&Q.y>-24,Q.w.visible=!!Q.on&&!Q.live&&!Q.fa,Q.w.visible&&(Q.w.scale.set(B.r*2,1.7,1),Q.w.material.opacity=.16+.2*Math.max(0,Math.sin(S/70))),Q.m.visible&&(Q.m.position.set(Q.x,Q.y,Q.z),Q.m.quaternion.premultiply(Le.setFromAxisAngle(Rt.set(Q.dz,0,-Q.dx),Q.v*Nt/Q.r)))}for(let B of e.av)B.m.visible=!!B.f&&(B.f.w>0||B.f.rest>0),B.f?(B.m.position.set(B.x,B.f.h,B.z),B.m.scale.setScalar(B.f.rest??1),B.w.material.opacity=B.f.w*.8,B.f.hit&&!B.hh&&(B.hh=1,bn=Math.max(bn,.3),Ce(70,.15),L(B.x,0,B.z,10,["#8d96a8",ai],5))):B.w.material.opacity=0;for(let B of e.mg){let Q=!B.got&&(B.at===void 0||Ie>B.at&&Ie<B.end);B.m.visible=Q,Q&&(B.m.position.set(B.x,B.y+Math.sin(S/300+B.x)*.14,B.z),B.m.rotation.y=S/600+B.z,B.r.scale.setScalar(1+Math.sin(S/200)*.08),B.end&&B.end-Ie<2&&(B.m.visible=Math.sin(S/60)>0))}if(e.tr&&(e.tr.rotation.y=S/900,e.tr.position.y=1.7+Math.sin(S/400)*.15),qt){qt.position.y=e.flood.y??e.flood.y0;for(let B of qt.foam){let Q=B.u;B.position.set(Q[0]+Math.sin(S/1500+Q[3])*.6,qt.position.y,G.z+((Q[1]-G.z)%62+62)%62-44),B.scale.set(Q[2],Q[2]*.5,Q[2])}}Ie<=0||!G.out?ke(Xt,G,Nt):Xt.r.visible=Xt.s.visible=!1,G.slide>0&&G.on&&Math.random()<Nt*40&&L(G.x,G.y+.05,G.z,1,["#b9add8"],2),e.rin&&G.on&&G.gd===e.rin&&Math.random()<Nt*Math.hypot(G.vx,G.vz)*3&&L(G.x+(Math.random()-.5)*.8,G.y+.1,G.z+.5,1,["#dff4ff","#8fd8ff"],2.2),t.bot&&Math.random()<.02&&Oe();let Ut=t.peers?t.peers():[],Se=new Set;for(let B of Ut){if(!Array.isArray(B.p)||B.p.length<6)continue;Se.add(B.id);let Q=U.get(B.id);Q||(Q={p:{x:B.p[0]/10,y:B.p[1]/10,z:B.p[2]/10,vx:0,vy:0,vz:0,yaw:Math.PI,on:!0,sq:0,sv:0,yo:0,gu:0,dive:0,slide:0,stun:0,inv:0},f:null},U.set(B.id,Q),m(B.a,typeof B.f=="string"?B.f:"").then(An=>{r||(Q.f=Pe(An,B.n,"#19d3ff"))}).catch(()=>{}));let te=Q.p,Je=B.p,Un=Je[0]+","+Je[1]+","+Je[2]+","+Je[5];Un!==Q.sg&&(Q.sg=Un,Q.rt=S);let nn=Je.length>8,On=nn?Math.min(.26,(S-Q.rt)/1e3+.05):0,Mn=Je[5]&1,Ue=1-Math.exp(-Nt*(nn?11:7)),mi=Je[0]/10+(nn?Je[6]/10*On:0),Ke=Je[1]/10+(nn&&Mn?Je[7]/10*On-12*On*On:0),ti=Je[2]/10+(nn?Je[8]/10*On:0),pr=te.x+(mi-te.x)*Ue,Wi=te.z+(ti-te.z)*Ue,bo=te.y;if(Math.hypot(mi-te.x,ti-te.z)>14)te.x=mi,te.z=ti,te.y=Ke;else{let An=1/Math.max(Nt,.001),ci=1-Math.exp(-Nt*12);te.vx+=((nn?Je[6]/10:(pr-te.x)*An)-te.vx)*ci,te.vz+=((nn?Je[8]/10:(Wi-te.z)*An)-te.vz)*ci,te.x=pr,te.z=Wi}te.y+=(Ke-te.y)*Ue;let Na=te.on;te.on=!Mn,nn?te.vy=Mn?Je[7]/10:0:te.vy=Mn?(te.y-bo)/Math.max(Nt,.001):0,te.on&&!Na&&(te.sv+=4),te.sv+=(-340*te.sq-19*te.sv)*Math.min(Nt,.05),te.sq=Math.max(-.3,Math.min(.5,te.sq+te.sv*Math.min(Nt,.05))),te.stun=Je[5]&2?1:0,te.dive=Je[5]&32?1:0,te.slide=Je[5]&64?1:0,te.gu=Je[5]&128?1:0,te.out=!!(Je[5]&4),Q.on=!0,Q.end=!!(B.p[5]&16),Q.n=B.n,Q.at=S;let za=B.p[3]/100-te.yaw;if(te.yaw+=Math.atan2(Math.sin(za),Math.cos(za))*Ue,Q.s=B.p[4],Q.fin=!!(B.p[5]&8),Q.f&&ke(Q.f,te,Nt),!(Ie<0||te.out)){if(te.on&&e.type==="boden"){let An=hs(e,te.x,te.z,te.y+.5);An&&An.p.tile===0&&Math.abs(An.y-te.y)<.6&&(An.p.tile=.5)}for(let An of e.ob)An.k==="tuer"&&An.soft&&!An.open&&Math.abs(te.z-An.z)<.6&&Math.abs(te.x-An.x)<1&&(An.open=.001);if(e.surv&&B.m&&e.mg.forEach((An,ci)=>{B.m>>ci&1&&(An.got=!0)}),!P&&!G.dead&&!G.out&&(qd(e,G,te),Array.isArray(B.s)&&B.s[0]===t.id&&B.s[3]!==Q.sn)){let An=Q.sn===void 0&&B.s[3]>1;if(Q.sn=B.s[3],!An&&!(G.inv>0)){let ci=Math.hypot(+B.s[1]||0,+B.s[2]||0)||1;Ra(G,G.vx*.25+B.s[1]/ci*10.5,5,G.vz*.25+B.s[2]/ci*10.5),G.inv=t.type==="sumo"?.9:1.5,bn=.6,pi=.06,En(100),Ce(80,.2),en(B.n+" schubst dich!",ws),L(G.x,G.y+.8,G.z,14,[Vn,"#fff"],6)}}}}for(let[B,Q]of U)Se.has(B)||(Q.on=!1,Q.f&&(Q.f.r.visible=Q.f.s.visible=!1));if(Y>0&&(Y-=Nt,Y<=0&&Ae.classList.remove("cd")),t.send&&(ne||S-J>170)){J=S,ne=!1;let B=0;e.mg.forEach((Q,te)=>{Q.mine&&te<30&&(B|=1<<te)}),t.send([Math.round(G.x*10),Math.round(G.y*10),Math.round(G.z*10),Math.round(G.yaw*100),G.sips,(G.on?0:1)|(G.stun>0?2:0)|(G.out||G.dead?4:0)|(G.fin?8:0)|(P?16:0)|(G.dive?32:0)|(G.slide>0?64:0)|(G.gu>0?128:0),Math.round(G.vx*10),Math.round(G.vy*10),Math.round(G.vz*10)],We,B)}for(let B in me){let{m:Q,L:te}=me[B];for(let Je=0;Je<te.length;Je++){let Un=te[Je];V.position.set(Un.x,Un.y,Un.z),V.quaternion.copy(Un.q),V.scale.setScalar(Un.on?1:0),V.updateMatrix(),Q.setMatrixAt(Je,V.matrix)}Q.instanceMatrix.needsUpdate=!0}for(let B=0;B<E;B++){let Q=ut[B];if(Q.l>0){Q.l-=Nt,Q.vy-=22*Nt;let te=1-.6*Nt;Q.vx*=te,Q.vz*=te,Q.x+=Q.vx*Nt,Q.y+=Q.vy*Nt,Q.z+=Q.vz*Nt,Q.y<Q.f+.06&&Q.vy<0&&Q.y>Q.f-.7&&(Q.y=Q.f+.06,Q.vy=Q.vy<-2?-Q.vy*.38:0,Q.vx*=.6,Q.vz*=.6,Q.w.multiplyScalar(.5));let Je=Q.w.length();Je>.1&&Q.q.premultiply(Le.setFromAxisAngle(Rt.copy(Q.w).divideScalar(Je),Je*Nt)).normalize(),V.position.set(Q.x,Q.y,Q.z),V.quaternion.copy(Q.q);let Un=Math.min(1,Q.l*3);V.scale.set(Q.sx*Un,Q.sy*Un,Q.sz*Un)}else V.scale.setScalar(0);V.updateMatrix(),K.setMatrixAt(B,V.matrix)}K.instanceMatrix.needsUpdate=!0,V.quaternion.identity();for(let B=0;B<at;B++){let Q=q[B];if(Q.l>0){Q.l-=Nt,Q.vy-=18*Nt;let te=1-1.3*Nt;Q.vx*=te,Q.vz*=te,Q.x+=Q.vx*Nt,Q.y+=Q.vy*Nt,Q.z+=Q.vz*Nt,Q.y<Q.f+.08&&Q.vy<0&&Q.y>Q.f-.6&&(Q.y=Q.f+.08,Q.vy=Q.vy<-1.5?-Q.vy*.45:0,Q.vx*=.65,Q.vz*=.65)}V.position.set(Q.x,Q.y,Q.z),V.scale.setScalar(Q.l>0?Math.min(1,Q.l*3)*(Q.s||1):0),V.updateMatrix(),et.setMatrixAt(B,V.matrix)}et.instanceMatrix.needsUpdate=!0;let bt=[...U.values()].filter(B=>B.on&&!B.end&&B.f),Bt=G;if(P&&S-P>1700&&bt.length){bt.sort((Q,te)=>Q.p.z-te.p.z);let B=bt.find(Q=>Q===e.watch&&!Q.p.out)||bt.find(Q=>!Q.p.out)||bt[0];e.watch!==B&&(ue.gy=B.p.y),e.watch=B,Bt=B.p,i.classList.add("sp"),a(".rc-w").textContent="Live: "+B.n}let ie=e.surv,de=1-Math.exp(-Nt*(Ie<0?1.6:6.5)),Ye=Math.hypot(Bt.vx,Bt.vz),ze=1-Math.exp(-Nt*3.2);(Bt.on||Bt.y<ue.gy-1.2||Bt.y>ue.gy+3)&&(ue.gy=Bt.y);let Fe=Bt===G&&G.dead?Math.max(G.y,(G.cp?G.cp.y:0)-(e.rin?45:1.2)):ue.gy+(Bt.y-ue.gy)*.35,fn=e.rin?e.rin.z0-Bt.z:-1,Dn=fn>-4&&e.rin&&fn<e.rin.L;if(Jt.x+=(jt(Bt.vx,-9,9)-Jt.x)*ze,Jt.z+=(jt(Bt.vz,-16,9)-Jt.z)*ze,Ie<0){let B=Math.max(0,Math.min(1,(-Ie-.4)/2.9));$.set(Math.sin(B*2.4)*7*B,Fe+5+B*2.5,Bt.z+(ie?13:10.5)-B*(ie?0:16))}else Dn?$.lerp(we.set(Bt.x*.9+e.rin.cx(Math.max(0,fn))*.1-Jt.x*.12,Fe+5.4,Bt.z+7.8),1-Math.exp(-Nt*9)):$.lerp(we.set((ie?Bt.x*.55:Bt.x*.62)+Jt.x*.12,Fe+(ie?9.2:5.1),Bt.z+(ie?10.8:9.4)),de);Dn?Wt.lerp(we.set(e.rin.cx(Math.min(e.rin.L,fn+9))*.55+Bt.x*.45,Fe-1.6,Bt.z-7),1-Math.exp(-Nt*7)):Wt.lerp(we.set((ie?Bt.x*.7:Bt.x*.8)+Jt.x*(ie?.1:.22),Fe+(ie?0:.9),Bt.z-(ie?1.6:4.6)+Jt.z*(ie?.08:.16)),Ie<0?1:de);let gn=s?66:jt(64+Math.max(0,Ye-4)*(Dn?1.15:1.5)+(Bt.dive?3:0),64,80);ue.fov+=(gn-ue.fov)*(1-Math.exp(-Nt*4)),Math.abs(h.fov-ue.fov)>.05&&(h.fov=ue.fov,h.updateProjectionMatrix()),bn*=Math.pow(.006,Nt);let kn=s?0:Math.min(1,bn)*.55;h.position.copy($),h.position.x+=(Math.sin(S*.071)+Math.sin(S*.113+1))*.5*kn,h.position.y+=(Math.sin(S*.083+2)+Math.sin(S*.131))*.5*kn-jt(Bt.sq||0,-.2,.4)*.5,h.lookAt(Wt),s||(ue.ro+=(jt(-Jt.x*(Dn?.014:.005),-.12,.12)-ue.ro)*ze,h.rotateZ(ue.ro+Math.sin(S*.05)*.02*kn)),e.sky.position.copy(h.position),f.position.set(G.x+5,G.y+14,Bt.z+8),c.render(u,h);let jn=Math.max(0,Math.ceil(e.limit-Math.max(0,Ie))),Qn=[...U.values()].filter(B=>B.f);if(a(".rc-m").textContent=G.sips,a(".rc-t").textContent=jn+" s",a(".rc-t").classList.toggle("lo",jn<11),a(".rc-p").textContent=ie?"\u2665".repeat(Math.max(0,G.lives)):Math.round(Math.max(0,Math.min(1,G.best))*100)+" %",!ie){let B=a(".rc-b");for(B.me||(B.me=document.createElement("img"),B.me.className="me",B.me.src=t.head||n+"h"+t.a+".webp",B.me.onerror=()=>{B.me.onerror=null,B.me.src=n+"h"+t.a+".webp"},B.ot=[]);B.ot.length<Qn.length;){let te=document.createElement("i");B.ot.push(te),B.append(te)}B.lastChild!==B.me&&B.append(B.me);let Q=te=>Math.max(0,Math.min(1,te))*88+"%";Qn.forEach((te,Je)=>B.ot[Je].style.bottom=Q(te.fin?1:(2-te.p.z)/e.len)),B.me.style.bottom=Q(G.best)}t.type==="sumo"&&!P&&!G.out&&t.count>1&&U.size>=t.count-1&&[...U.values()].every(B=>B.end)&&(e.last=e.last||Ie,Ie-e.last>1.5&&(P=S,ye=Ie,ne=!0,en("LETZTER IM RING!",ur,1))),!P&&(G.fin||G.out||Ie>=e.limit)&&(P=S,ye=Ie,ne=!0,!G.fin&&!G.out&&en(ie?"\xDCBERLEBT!":"Zeit ist um",ie?ur:ws,1)),P&&S-P>(G.fin?2300:1700)&&(!bt.length||Ie>e.limit+1.5)&&(r=!0,_e(),As(ge()))}return Gi=requestAnimationFrame($e),lt}var Vu={};ju(Vu,{_t:()=>p_,editor:()=>d_,geometry:()=>ku,kontur:()=>Bu,material:()=>Ou,portrait:()=>u_,pruefe:()=>zu,spitzname:()=>Du,standard:()=>$c,wabbler:()=>fp,zufall:()=>op});var Da=["#e23b34","#ff7a1a","#ffc21e","#3fae49","#0f8f86","#2b6fe0","#3a2fa0","#8a35c9","#ff3f9c","#f3eee4","#7a4a26","#24222c"],Pu=["Ketchuprot","Aperol","Senfgelb","Wiesengr\xFCn","Bergsee","Blauer Montag","Mitternacht","Gl\xFChwein","Kitschpink","Vereinsweiss","Kakao","Kneipenschwarz"],Yc=["#1d1a22","#4a2a16","#8a5426","#e8b83f","#f4ecd6","#c8431c","#a3a6b0","#ff3f9c","#29c7e8","#4fd14a","#8a35c9","#fff7d0"],Jd=["Rabenschwarz","Kaffeesatz","Haselnuss","Blond","Wasserstoff","Karotte","Grossvater","Kaugummi","Schwimmbad","Giftgr\xFCn","Lila Laune","Senior"],rp=[["K\xE4sebleich","#f6d8c2"],["Rosig","#f2a98a"],["Solarium","#e07a30"],["Oliv","#c08a56"],["Braun","#8d5532"],["Dunkelbraun","#5a3322"],["Sonnenbrand","#ee5a48"],["Sumpfgr\xFCn","#6fb03a"],["Blau gemacht","#4a8fe0"],["Emmentaler","#ffc93c"],["Fell","#8a5530"],["Gold","#ffb52e"],["Granit","#8d94a3"],["Kuhfleck","#f4efe8"],["Aubergine","#8b46b8"],["Zombie","#9db58c"]],s_=["Goldkette","Zigarre","Pflaster","Tattoo","Rucksack-Fass","Fl\xFCgel","Teufelsschwanz","Gipsarm","Schwimmring","Sonnenbrille","Bier in der Hand","Heldenumhang"],$d=["Uni","Leopard","Neon","Bierdeckel","Geh\xE4kelt","Streifen","Punkte","Bl\xFCemli"],r_=["fein","tri","band","balk","retro","suit","shirt","hawaii","dirndl","smok","jack","weste","ringel","latz","ritter","fummel"],a_=["bshort","eng","bhose","jogg","herz","jeans","leder","mini","tutu","kilt","tanga","schlag"],Or=[["kf","Figur","l",["Birne","Fass","Spargel","Muskelberg","Kugel","Wurst","K\xFChlschrank","Humpen","Sanduhr","Kartoffel"]],["gr","Gr\xF6sse","s",["Gartenzwerg","T\xFCrrahmen"]],["sk","Haut","l",rp.map(i=>i[0])],["ba","Bierbauch","s",["Fastenzeit","Drillinge"]],["br","Oberweite","s",["B\xFCgelbrett","Airbags"]],["hi","Hintern","s",["Brettflach","Sofa"]],["mu","Muskeln","s",["Pudding","Beton"]],["al","Arme","s",["T-Rex","Gorilla"]],["bl","Beine","s",["Dackel","Giraffe"]],["ko","Kopf","s",["Erbse","Planet"]],["ha","Hals","s",["Kein Hals","Schwan"]],["kp","Kopfform","l",["Murmel","Ei","Hamster","Klotz","Gurke","K\xFCrbis","Zipfel","Kinnlade"]],["au","Augen","l",["B\xF6ser Blick","Schielend","Veilchen","Zyklop","Glubsch","Laserblick","Schlafzimmer","Stielaugen","Verkatert","K.O.","Augenklappe","Gross und klein"]],["bu","Brauen","l",["Keine","Stinksauer","Monobraue","Urwald","Gezupft","Skeptisch"]],["na","Nase","l",["Stups","Kartoffel","S\xE4ufernase","R\xFCssel","Schweiner\xFCssel","Hexe","Clown","L\xFCgner","Boxer","Schnabel"]],["ng","Nasengr\xF6sse","s",["Pickel","Vorbau"]],["mo","Mund","l",["Fieses Grinsen","Goldzahn","Zahnl\xFCcke","\xDCberbiss","Schlauchboot","Zunge raus","Reissz\xE4hne","Beleidigt","Gebr\xFCll","Goldgrill"]],["oh","Ohren","l",["Normal","Segelohren","Elf","Schwein","Esel","Blumenkohl","Weggebissen"]],["hr","Haare","l",["Glatze","Vokuhila","Irokese","Halbglatze","Dutt","Dauerwelle","Topfschnitt","Z\xF6pfe","Schmalzlocke","Steckdose","Afro","Matte"]],["hc","Haarfarbe","c",Jd,Yc],["bt","Bart","l",["Keiner","Dreitagebart","Schnauz","Vollbart","Vikingerzopf","Ziegenbart","Balken","Koteletten"]],["kb","K\xF6rperhaar","s",["Glatt wie ein Aal","Gorilla"]],["bf","Haarkleid","l",["\xDCberall","Brustteppich","Herz-Frisur","Rasierte Linie","R\xFCckenpelz","Pelzbeine","Achselwald","Bauchlocken"]],["bc","Farbe K\xF6rperhaar","c",Jd,Yc],["hu","Hut","l",["Nichts","Bierhelm","Wikinger","P\xF6mpel","Krone","Verkehrskegel","Fondue-Topf","Sombrero","Zylinder","Unterhose","Klobrille","Ananas"]],["ob","Oberteil","l",["Feinripp","Triangel-Bikini","Bandeau-Bikini","R\xFCschen-Bikini","Retro-Badeanzug","Badeanzug","T-Shirt","Hawaiihemd","Dirndl","Smoking","Lederjacke","Warnweste","Strickpulli","Latzhose","Ritter","Leofummel"]],["om","Muster oben","l",$d],["oc","Farbe oben","c",Pu,Da],["un","Unterteil","l",["Badeshorts","Enge Badehose","Bikinihose","Jogginghose","Herzchen-Boxer","Jeans","Lederhose","Minirock","Tutu","Schottenrock","Tanga \xFCber Leggins","Schlaghose"]],["um","Muster unten","l",$d],["uc","Farbe unten","c",Pu,Da],["sc","Schuhe","l",["Turnschuhe","Gummistiefel","Sandalen mit Socken","High Heels","Clownlatschen","Barfuss","Flossen","Pl\xFCschfinken","Cowboystiefel"]],["sf","Schuhfarbe","c",Pu,Da],["ex","Extras","x",s_]],jd=[["K\xF6rper",["kf","sk"]],["Kurven",["ba","br","hi","mu"]],["Masse",["gr","al","bl","ko","ha"]],["Pelz",["kb","bf","bc"]],["Kopf",["kp","oh"]],["Augen",["au","bu"]],["Nase",["na","ng"]],["Mund",["mo"]],["Haare",["hr","hc"]],["Bart",["bt","hc"]],["Hut",["hu"]],["Oben",["ob","om","oc"]],["Unten",["un","um","uc"]],["Schuhe",["sc","sf"]],["Extras",["ex"]]],Qd=new Set(["kp","oh","au","bu","na","ng","mo","hr","bt","hu"]),kr="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-",tp=Or.length+3,ap=i=>{let t=7;for(let e=0;e<i.length;e++)t=(t*31+i.charCodeAt(e))%4093;return kr[t&63]},yo=i=>{let t="1";for(let e of Or){let n=i[e[0]]|0;t+=e[2]==="x"?kr[n&63]+kr[n>>6&63]:kr[n]}return t+ap(t)},fs=i=>{if(typeof i!="string"||i.length!==tp||i[0]!=="1"||!/^[A-Za-z0-9_-]+$/.test(i)||ap(i.slice(0,-1))!==i[tp-1])return null;let t={},e=1;for(let n of Or)if(n[2]==="x"){let s=kr.indexOf(i[e])+kr.indexOf(i[e+1])*64;if(s>=1<<n[3].length)return null;t[n[0]]=s,e+=2}else{let s=kr.indexOf(i[e++]);if(s>=(n[2]==="s"?21:n[3].length))return null;t[n[0]]=s}return t},zu=i=>fs(i)?i:null,o_={kf:1,gr:10,sk:1,ba:12,br:0,hi:7,mu:6,al:9,bl:6,ko:11,ha:3,kp:0,au:0,bu:1,na:1,ng:9,mo:2,oh:0,hr:3,hc:1,bt:2,kb:8,bf:1,bc:1,hu:0,ob:0,om:0,oc:9,un:0,um:7,uc:5,sc:2,sf:0,ex:0},$c=i=>yo({...o_,...i==="w"?{kf:8,ba:5,br:11,hi:12,mu:4,bl:8,au:6,bu:4,na:0,mo:4,hr:4,hc:5,bt:0,kb:0,bc:5,ob:8,oc:3,un:7,um:0,uc:3,sc:3}:i==="d"?{kf:9,sk:8,ba:8,br:6,hi:9,au:1,bu:5,na:2,mo:5,hr:2,hc:7,bt:0,kb:5,bc:7,ob:7,oc:8,un:1,um:2,uc:4,sc:1,sf:2}:{}}),op=()=>{let i=Math.random,t=r=>Math.floor(i()*r),e={};for(let r of Or)e[r[0]]=r[2]==="x"||r[2]==="s"?0:t(r[3].length);let n=Or.filter(r=>r[2]==="s"&&r[0]!=="kb").map(r=>r[0]);for(let r of n)e[r]=5+t(9);for(let r of["ba","br","hi"])e[r]=t(13);i()<.35&&(e.br=0);for(let r=0,a=2+t(3);r<a;r++){let o=n[t(n.length)];e[o]=i()<.72?16+t(5):t(3)}e.kb=i()<.42?0:5+t(16),i()<.7&&(e.bc=e.hc),i()<.45&&(e.ob=t(6)),i()<.4&&(e.un=t(3)),i()<.4&&(e.om=0),i()<.4&&(e.um=0),e.ob>0&&e.ob<4&&e.un<3&&i()<.7?(e.um=e.om,e.uc=e.oc):e.uc===e.oc&&(e.uc=(e.uc+3+t(6))%12),i()<.5&&(e.sk=t(7)),i()<.35&&(e.hu=0),i()<.4&&(e.bt=0),i()<.4&&(e.hr=1+t(11));let s=0;for(let r=0,a=t(4);r<a;r++)s|=1<<t(12);return s&16&&s&2080&&(s&=-2081),s&32&&(s&=-2049),(e.sk===4||e.sk===5)&&(e.mo===4||e.mo===5)&&(e.mo=1),e.ex=s,yo(e)},ep={A:["Alois","Anni"],B:["Beat","Berta","Bruno"],D:["Dora","D\xF6lf","Dorli"],E:["Edi","Elsi"],F:["Fritz","Frieda"],G:["Gusti","Gerda"],H:["Hansruedi","Heidi","Housi"],I:["Ida","Igor"],J:["Jakob","Jolanda"],K:["Kari","K\xE4thi","K\xF6bi"],L:["Luggi","Lisbeth"],M:["Max","Margrit","Migg"],N:["Noldi","Nelly"],O:["Otto","Olga"],P:["P\xE4uli","Petra","Pius"],R:["Ruedi","R\xF6sli","Rolf"],S:["Sepp","Susi","S\xE4mi"],T:["Toni","Trudi"],U:["Ueli","Ursi"],V:["Vreni","Viktor"],W:["Werni","Walti","Wilma"],Z:["Zita","Zeno"]},Du=i=>{let t=fs(i);if(!t)return"Niemand";let e=0;for(let d of i)e=e*33+d.charCodeAt(0)>>>0;let n=[],s=(d,h)=>n.push([d,h]),r=(d,h,f,v)=>{let y=t[d];y>=15?s(y-9,h):f!==void 0&&y<=f&&s(6-y,v)};r("ba","Bierbauch"),r("br","Airbag"),r("hi","Sofa",0,"Flachland"),r("mu","Beton",1,"Pudding"),r("al","Gorilla",1,"T-Rex"),r("bl","Giraffen",1,"Dackel"),r("ko","Planeten",1,"Erbsen"),r("ha","Schwanen"),r("ng","Zinken"),r("gr","Leuchtturm",1,"Zwergen"),r("kb",["Pelzmantel","Teppich","Herzblatt","Rasierklingen","R\xFCckenpelz","Pelzbein","Achselwald","L\xF6ckli"][t.bf]);let a=(d,h,f)=>{let v=h[t[d]];v&&s(f+(e>>t[d]&3),v)};a("hu",[0,"Bierhelm","Wikinger","P\xF6mpel","Kr\xF6nchen","Kegel","Fondue","Sombrero","Zylinder","Unterhosen","Klobrillen","Ananas"],6),a("ob",[0,"Bikini","Bandeau","R\xFCschen","Badi","Badi",0,"Hawaii","Dirndl","Gala","Rocker","Baustellen",0,0,"Ritter","Leo"],3),a("au",[0,"Schiel","Veilchen","Zyklopen","Glubsch","Laser","Schlummer","Stielaugen","Kater","K.O.","Piraten","Wackel"],4),a("na",[0,"Kartoffel","Schnaps","R\xFCssel","S\xE4uli","Hexen","Clown","L\xFCgen","Boxer","Schnabel"],4),a("hr",[0,"Vokuhila","Iro","Tonsur","Dutt","Dauerwellen","Topf","Z\xF6pfli","Schmalz","Steckdosen","Afro","Matten"],3),a("sk",[0,0,"Solarium",0,0,0,"Sonnenbrand","Sumpf","Blaumacher","Emmentaler","Zottel","Goldbarren","Granit","Milchkuh","Auberginen","Zombie"],5),a("mo",[0,"Goldzahn","Zahnl\xFCcken","Biber","Schlauchboot","Schlabber","Beisser","Schmoll","Br\xFCll","Goldgrill"],3),a("kf",["Birnen","Fass","Spargel","Schrank","Kugel","Wurst","K\xFChlschrank","Humpen","Kurven","H\xE4rd\xF6pfel"],2),n.sort((d,h)=>h[0]-d[0]);let o=n[0][1],c=ep[o[0].replace("\xC4","A").replace("\xD6","O")]||ep.H,l=c[e%c.length],u=["",""," der Dritte"," von Durst"," forte"," brutal"," vom Stammtisch"," im Ruhestand"," XXL"," von Sinnen"," senior"," ohne Plan"," aus der Badi"," mit Folgen"," daselbst"," vom Fach"][(e>>>7)%16];return o+"-"+l+(o.length+l.length<17?u:"")},Qe=Math.PI,yn=i=>i<0?0:i>1?1:i,Me=(i,t,e)=>i+(t-i)*e,Vi=(i,t,e)=>(e=yn((e-i)/(t-i)),e*e*(3-2*e)),Ia=(i,t,e)=>{let n=e-Math.abs(i-t);return n>0?Math.min(i,t)-n*n/(4*e):Math.min(i,t)},dt=i=>{let t=new Ne(i);return[t.r,t.g,t.b]},Ge=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Ve=(i,t,e)=>[Me(i[0],t[0],e),Me(i[1],t[1],e),Me(i[2],t[2],e)],Lu=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},mn=0,Fu=1,np=2,fi=(i,t,e,n)=>{let s=1e3;for(let r=0;r<i.length;r++){let a=i[r],o;if(a[0]===mn){let c=t-a[2],l=e-a[3],u=n-a[4],d=a[5],h=a[6],f=a[7],v=c/d,y=l/h,m=u/f,p=Math.sqrt(v*v+y*y+m*m),R=v/d,w=y/h,b=m/f,F=Math.sqrt(R*R+w*w+b*b);o=F<1e-6?-Math.min(d,h,f):p*(p-1)/F}else if(a[0]===Fu){let c=t-a[2],l=e-a[3],u=n-a[4],d=a[5],h=a[6],f=a[7],v=(c*d+l*h+u*f)*a[10];v=v<0?0:v>1?1:v;let y=c-d*v,m=l-h*v,p=u-f*v;o=Math.sqrt(y*y+m*m+p*p)-a[8]-(a[9]-a[8])*v}else{let c=a[8],l=Math.abs(t-a[2])-a[5]+c,u=Math.abs(e-a[3])-a[6]+c,d=Math.abs(n-a[4])-a[7]+c,h=l>0?l:0,f=u>0?u:0,v=d>0?d:0;o=Math.sqrt(h*h+f*f+v*v)+Math.min(0,Math.max(l,u,d))-c}s=r?Ia(s,o,a[1]):o}return s},ji=(i,t,e,n,s)=>{let r=[e[0]-t[0],e[1]-t[1],e[2]-t[2]];return[Fu,i,t[0],t[1],t[2],r[0],r[1],r[2],n,s,1/Math.max(1e-6,r[0]*r[0]+r[1]*r[1]+r[2]*r[2])]},qn=(i,t,e)=>new H(i,t,e),Zc=()=>new pn,He=(i,t=[0,0,0],e=1)=>Zc().compose(qn(...i),new Fn().setFromEuler(new Oi(...t)),typeof e=="number"?qn(e,e,e):qn(...e)),oi=(i,t,e=1,n=0)=>{let s=new Fn().setFromUnitVectors(qn(0,0,1),qn(...t).normalize());return n&&s.multiply(new Fn().setFromAxisAngle(qn(0,0,1),n)),Zc().compose(qn(...i),s,typeof e=="number"?qn(e,e,e):qn(...e))},Hi=(i,t)=>qn(...t).applyMatrix4(i).toArray(),Ai=i=>{let t=Math.hypot(...i)||1;return i.map(e=>e/t)},us=qn(0,0,0),ip=new Ze,Uu=class{constructor(t){this.p=[],this.n=[],this.c=[],this.k=[],this.w=[],this.i=[],this.q=t}put(t,e,n,s,r=0,a=null,o=0){let c=this.p.length/3;a&&ip.getNormalMatrix(a);let l=a&&a.determinant()<0;for(let u=0;u<t.length;u++){us.set(t[u][0],t[u][1],t[u][2]),a&&us.applyMatrix4(a);let d=us.x,h=us.y,f=us.z;this.p.push(d,h,f),us.set(e[u][0],e[u][1],e[u][2]),a&&us.applyMatrix3(ip),us.normalize(),this.n.push(us.x,us.y,us.z);let v=typeof s=="function"?s(t[u],u):s;this.c.push(v[0],v[1],v[2]),this.k.push(r),this.w.push(typeof o=="function"?o(d,h,f):o)}for(let u=0;u<n.length;u+=3)l?this.i.push(c+n[u],c+n[u+2],c+n[u+1]):this.i.push(c+n[u],c+n[u+1],c+n[u+2])}sph(t,e,n={}){let s=n.s||this.q(12),r=n.r||Math.max(4,Math.round(s*.6)),a=n.ang||Qe,o=n.e||1,c=[],l=[],u=[],d=(h,f)=>Math.sign(h)*Math.pow(Math.abs(h),f);for(let h=0;h<=r;h++)for(let f=0;f<=s;f++){let v=a*h/r,y=f/s*2*Qe,m=Math.sin(v)*Math.cos(y),p=Math.cos(v),R=Math.sin(v)*Math.sin(y);c.push(o<1?[d(m,o),d(p,o),d(R,o)]:[m,p,R]),l.push(o<1?[d(m,2-o),d(p,2-o),d(R,2-o)]:[m,p,R])}for(let h=0;h<r;h++)for(let f=0;f<s;f++){let v=h*(s+1)+f,y=v+s+1;h&&u.push(v,v+1,y),(h<r-1||a<Qe-.01)&&u.push(v+1,y+1,y)}this.put(c,l,u,e,n.kd||0,t,n.wb||0)}ball(t,e,n,s={}){this.sph(He(t,s.rot||[0,0,0],e),n,s)}lathe(t,e,n,s={}){let r=s.s||this.q(18),a=e.length-1,o=[];for(let c=0;c<a;c++){let l=e[c],u=e[c+1],d=Math.hypot(u[0]-l[0],u[1]-l[1])||1;o.push([(u[1]-l[1])/d,-(u[0]-l[0])/d])}for(let c=0;c<a;c++){let l=[],u=[],d=[],h=e[c],f=e[c+1],v=o[c],y=R=>{let w=o[R];return w&&w[0]*v[0]+w[1]*v[1]>.62?[w[0]+v[0],w[1]+v[1]]:v},m=y(c-1),p=y(c+1);for(let R=0;R<=r;R++){let w=R/r*2*Qe,b=Math.sin(w),F=Math.cos(w);if(l.push([h[0]*b,h[1],h[0]*F],[f[0]*b,f[1],f[0]*F]),u.push([m[0]*b,m[1],m[0]*F],[p[0]*b,p[1],p[0]*F]),R<r){let N=R*2;h[0]>1e-4&&d.push(N,N+2,N+1),f[0]>1e-4&&d.push(N+2,N+3,N+1)}}this.put(l,u,d,f[2]||n,f[3]??(s.kd||0),t,s.wb||0)}}tube(t,e,n,s={}){let r=s.n||this.q(Math.max(6,t.length*3)),a=s.s||this.q(8),o=!!s.closed,c=new Dr(t.map(m=>qn(...m)),o,"centripetal"),l=typeof e=="number"?()=>e:m=>{let p=m*(e.length-1),R=Math.min(e.length-2,p|0);return Me(e[R],e[R+1],p-R)},u=[],d=[],h=[],f=null,v=0,y=(m,p,R,w)=>{let b=f?f.clone():Math.abs(p.y)>.9?qn(1,0,0):qn(0,1,0);b.sub(p.clone().multiplyScalar(b.dot(p))).normalize(),f=b.clone();let F=p.clone().cross(b);for(let N=0;N<=a;N++){let M=N/a*2*Qe,D=b.clone().multiplyScalar(Math.cos(M)).add(F.clone().multiplyScalar(Math.sin(M))),C=s.fl?b.clone().multiplyScalar(Math.cos(M)*s.fl).add(F.clone().multiplyScalar(Math.sin(M))):D;u.push(m.clone().addScaledVector(C,R).toArray());let T=D.clone();w&&T.multiplyScalar(.5).addScaledVector(p,w),d.push(T.normalize().toArray())}v++};for(let m=0;m<=r;m++){let p=m/r,R=c.getPoint(p),w=c.getTangent(p),b=l(p);!o&&!m&&b>.004&&(y(R.clone().addScaledVector(w,-b),w,b*.05,-2),y(R.clone().addScaledVector(w,-b*.65),w,b*.72,-.8)),y(R,w,b),!o&&m===r&&b>.004&&(y(R.clone().addScaledVector(w,b*.65),w,b*.72,.8),y(R.clone().addScaledVector(w,b),w,b*.05,2))}for(let m=0;m<v-1;m++)for(let p=0;p<a;p++){let R=m*(a+1)+p,w=R+a+1;h.push(R,R+1,w,R+1,w+1,w)}this.put(u,d,h,s.cf?(m,p)=>s.cf(Math.floor(p/(a+1))/(v-1)):n,s.kd||0,s.m||null,s.wb||0)}torus(t,e,n,s,r={}){this.tube(Array.from({length:8},(a,o)=>[Math.cos(o*Qe/4)*e,0,Math.sin(o*Qe/4)*e]),n,s,{...r,closed:!0,n:r.n||this.q(18),m:t})}tuft(t,e,n,s,r,a,o){let c=Ai([e[1]*n[2]-e[2]*n[1],e[2]*n[0]-e[0]*n[2],e[0]*n[1]-e[1]*n[0]]),l=Ai([c[1]*e[2]-c[2]*e[1],c[2]*e[0]-c[0]*e[2],c[0]*e[1]-c[1]*e[0]]),u=[],d=[],h=[0,1,2].map(y=>t[y]+e[y]*s*.5+n[y]*s*.32),f=[0,1,2].map(y=>t[y]+e[y]*s*.46+n[y]*s*1.05);for(let[y,m]of[[t.map((p,R)=>p-e[R]*.015),r],[h,r*.78]])for(let p=0;p<3;p++){let R=p/3*2*Qe+.5,w=[0,1,2].map(b=>c[b]*Math.cos(R)+l[b]*Math.sin(R));u.push(y.map((b,F)=>b+w[F]*m)),d.push(w.map((b,F)=>b+e[F]*.7))}u.push(f),d.push(n);let v=[];for(let y=0;y<3;y++){let m=(y+1)%3;v.push(y,3+y,m,m,3+y,3+m,3+y,6,3+m)}this.put(u,d,v,(y,m)=>m<3?Ge(a,.75):m<6?a:Ge(a,1.35),.4,null,o)}sheet(t,e,n={}){let s=t.length,r=t[0].length,a=t.flat(),o=a.map(()=>[0,0,0]),c=[];for(let d=0;d<s-1;d++)for(let h=0;h<r-1;h++){let f=d*r+h;c.push(f,f+r,f+1,f+1,f+r,f+r+1)}for(let d=0;d<c.length;d+=3){let h=a[c[d]],f=a[c[d+1]],v=a[c[d+2]],y=f.map((R,w)=>R-h[w]),m=v.map((R,w)=>R-h[w]),p=[y[1]*m[2]-y[2]*m[1],y[2]*m[0]-y[0]*m[2],y[0]*m[1]-y[1]*m[0]];for(let R=0;R<3;R++)for(let w=0;w<3;w++)o[c[d+R]][w]+=p[w]}if(n.wrap)for(let d=0;d<s;d++){let h=o[d*r],f=o[d*r+r-1];for(let v=0;v<3;v++)h[v]=f[v]=h[v]+f[v]}for(let d of o){let h=Math.hypot(...d)||1;d[0]/=h,d[1]/=h,d[2]/=h}let l=a.map(()=>null);if(n.two&&!n.roh)for(let d=0;d<s;d++)for(let h=0;h<r;h++){let f=d*r+h,v=d===s-1?[f,f-r]:!n.wrap&&h===0?[f,f+1]:!n.wrap&&h===r-1?[f,f-1]:null;v&&(l[f]=Ai(a[v[0]].map((y,m)=>y-a[v[1]][m])))}let u=d=>o.map((h,f)=>l[f]?h.map((v,y)=>v*d+l[f][y]*.9):h.map(v=>v*d));this.put(a,u(1),c,e,n.kd||0,null,n.wb||0),n.two&&this.put(a.map((d,h)=>d.map((f,v)=>f-o[h][v]*.012)),u(-1),c.map((d,h)=>h%3===1?c[h+1]:h%3===2?c[h-1]:d),n.two,n.kd||0,null,n.wb||0)}},c_=[[1.1,.36,.29,.47,.39,.62,.46],[1.15,.54,.43,.66,.55,.55,.45],[1.42,.27,.2,.23,.18,.28,.2],[1.28,.7,.4,.46,.32,.4,.3],[1.2,.5,.46,.78,.72,.5,.46],[1.5,.44,.38,.46,.4,.44,.38],[1.35,.62,.4,.62,.4,.62,.4],[1.25,.55,.5,.57,.52,.62,.56],[1.3,.45,.32,.27,.23,.54,.37],[1.2,.5,.4,.6,.46,.48,.42]],sp=12e3,ln=17,kt=.3;function Mo(i,t={}){let e=!!t.kopf,n=g=>i.ex>>g&1,s=g=>i[g]/20,r=c_[i.kf],a=Lu(i.kf*97+i.sk*13+i.na),o=t.h>.11||t.gr>1.3,c=g=>Math.max(3,Math.round(g*(o?.62:t.sp||.86))),l=s("mu"),u=s("ba"),d=s("br"),h=s("hi"),f=r_[i.ob],v=a_[i.un],y=f==="latz"||f==="retro"||f==="suit",m=Me(.3,1.45,s("bl")),p=r[0],R=Me(-.12,.85,s("ha")*s("ha")*.75+s("ha")*.25),w=Me(.62,1.5,s("ko")<.5?s("ko")*.9:Me(.45,1,(s("ko")-.5)*2)),b=m+p*.86,F=m+p,N=[],M=[],D=[],[,C,T,k,tt,Z,st]=r,St=1+l*.18;i.kf===6?N.push([np,.1,0,m+p*.5,0,.62,p*.54,.4,.2]):i.kf===7?N.push(ji(.1,[0,m+.42,0],[0,m+p-.34,0],.58,.54),[mn,.08,0,m+.2,0,.66,.24,.6]):i.kf===4?N.push([mn,.15,0,m+p*.5,0,.78,.7,.72],[mn,.2,0,m+p*.84,0,.42,.24,.36]):(N.push([mn,.2,0,m+p*.76,0,C*St,p*.3,T],[mn,.28,0,m+p*.45,0,k,p*.34,tt],[mn,.24,0,m+p*.17,0,Z,p*.27,st]),i.kf===5&&N.push([mn,.2,0,m+p*.6,0,.45,p*.3,.39]),i.kf===9&&N.push([mn,.15,.3,m+p*.62,.12,.32,.3,.3],[mn,.12,.36,m+p*.24,-.05,.3,.26,.3]));let nt=g=>{let x=0,_=2;for(let A=0;A<14;A++){let I=(x+_)/2;fi(N,0,g,I)<0?x=I:_=I}return x},zt=g=>{let x=0,_=2;for(let A=0;A<14;A++){let I=(x+_)/2;fi(N,I,g,0)<0?x=I:_=I}return x},it=zt(m+p*.74),qt=zt(m+p*.4),he=nt(m+p*.4),pe=nt(m+p*.72),Le=nt(m+p*.17),Be=m+p*.4,yt=Me(0,.78,u),Rt=[0,Be-yt*.12,he-.12+yt*.38];u>.04&&N.push([mn,.22,...Rt,Math.max(qt*.86,yt*1.02)+.02,Math.max(.3,yt*.92),yt*.82+.1]),l>.35&&d<.35&&N.push([mn,.09,it*.42,m+p*.76,pe-.06,it*.42,.17,.1+l*.08]);let It=d<.04?0:Me(.13,.56,d),Ct=[Math.max(It*.82,it*.42),m+p*.74-It*.42,pe-.05+It*.52];It&&N.push([mn,Me(.12,.07,d),...Ct,It,It*1.04,It*.98]);let oe=Me(0,.62,h),jt=[Math.max(oe*.78,.16),m+p*.12+oe*.22,-Le+.1-oe*.45];h>.04&&N.push([mn,.09,...jt,oe+.03,oe+.02,oe+.02]);let Pe=.15+l*.12+w*.03,ke=i.kp,G=.6*w,Xt=[[1,1,.95],[.92,1.14,.93],[1.05,1.02,.95],[.94,.98,.86],[.74,1.32,.78],[1.3,.88,1.02],[.98,1.2,.93],[.97,1.05,.93]][ke],U=G*Xt[0],at=G*Xt[1],et=G*Xt[2],q=F+R+at*.86,V=[0,q,.04+G*.06],Ht=G*.35;ke===1?D.push([mn,Ht,0,q+at*.2,V[2],U,at*.8,et],[mn,Ht,0,q-at*.35,V[2]+.02,U*.74,at*.65,et*.8]):ke===2?D.push([mn,Ht,0,q+at*.35,V[2],U*.74,at*.65,et*.8],[mn,Ht,0,q-at*.35,V[2],U*.92,at*.6,et*.92],[mn,Ht*.5,U*.55,q-at*.42,V[2]+et*.4,U*.44,at*.36,et*.42]):ke===3?D.push([np,.1,0,q,V[2],U,at,et,G*.34]):ke===6?D.push([mn,Ht,0,q-at*.25,V[2],U,at*.75,et],ji(Ht,[0,q,V[2]],[0,q+at*.85,V[2]-et*.12],U*.7,U*.2)):ke===7?D.push([mn,Ht,0,q+at*.18,V[2],U*.92,at*.82,et],[mn,Ht,0,q-at*.58,V[2]+et*.3,U*.78,at*.42,et*.72],[mn,Ht*.3,U*.24,q-at*.7,V[2]+et*.88,U*.22,at*.2,et*.16]):D.push([mn,Ht,0,q,V[2],U,at,et]),N.push(ji(.12,[0,m+p*.84,0],[0,q-at*.55,V[2]*.6],Pe*1.25,Pe)),l>.5&&N.push(ji(.12,[0,F+.05,-.02],[it*.75,b+.02,-.02],.1+l*.08,.1));let Pt=.15+l*.08+Math.min(.09,Z*.12),L=Math.max(Pt+.03,Math.min(Z*.55,.34)),E=L+.05,K=i.sc,ut=K===3?.27:0,At=K===4?.62:K===6?.78:K===7?.42:.36,Mt=K===4?.17:K===6?.13:K===7?.19:.145,me=[E,.16+ut,-.03],Lt=[E+At*.32,Mt*(K===6?.5:.8),-.03+At*.95];M.push(ji(.05,[L,m+.12,0],[Me(L,E,.5),Me(m,.16,.5),.03],Pt*1.3,Pt),ji(.08,[Me(L,E,.5),Me(m,.16,.5),.03],me,Pt,K===1||K===8?Pt*1.05:Pt*.78),ji(.08,me,Lt,Mt*.95,Mt*1.12)),K===4&&M.push([mn,.08,Lt[0],.2,Lt[2]-.02,.24,.21,.26]),K===6&&M.push([mn,.1,Lt[0],.05,Lt[2]+.02,.3,.09,.3]),K===8&&M.push(ji(.06,Lt,[Lt[0]+.05,.09,Lt[2]+.14],Mt*.8,.05));let Yt=n(10),Te=n(7),Dt=Me(.42,1.75,s("al")),Qt=.1+l*.09,Ee=it*.86-.02,be=[Ee,b-.06,-.02],ee=(g,x,_)=>(g=Math.abs(g),Ia(fi(N,g,x,_),fi(M,g,x,_),.14)),Ae=.175+l*.05+(Dt>1.2?.03:0),We=g=>{let x,_;for(let Tt=24;Tt<96;Tt+=6){let Zt=Tt*Qe/180,ft=Tt*.45*Qe/180,wt=Dt*.48,$t=Dt*.52;if(x=[Ee+Math.sin(Zt)*wt,be[1]-Math.cos(Zt)*wt,-.02],g===1?_=[x[0]+$t*.42,x[1]+$t*.62,.02+$t*.6]:g===2?_=[x[0]-$t*.1,x[1]+$t*.12,$t*.95]:_=[x[0]+Math.sin(ft)*$t,x[1]-Math.cos(ft)*$t,.02+$t*.28],_[1]<Ae+.03&&(_[0]+=(Ae+.03-_[1])*.5,_[1]=Ae+.03),x[1]<.3&&(x[1]=.3),ee(..._)>Ae+.05&&ee(...x)>Qt*.8&&ee((x[0]+_[0])/2,(x[1]+_[1])/2,(x[2]+_[2])/2)>Qt+.02)break}let A=Ai([_[0]-x[0],_[1]-x[1],_[2]-x[2]]),I=[0,1,2].map(Tt=>_[Tt]+A[Tt]*Ae*.7),z=[ji(.06,be,x,Qt*1.28,Qt),ji(.05,x,_,Qt*1.02,Qt*.8)];l>.3&&z.push([mn,.05,Me(be[0],x[0],.55),Me(be[1],x[1],.55),.04,.09+l*.13,.1+l*.13,.09+l*.13]),l>.4&&z.push([mn,.08,be[0]+.02,be[1],0,.13+l*.12,.12+l*.1,.13+l*.1]),z.push([mn,.05,...I,Ae*.95,Ae,Ae*.95],ji(.03,[I[0]-.02,I[1]+.02,I[2]+Ae*.5],[I[0]-Ae*.5,I[1]+Ae*.55,I[2]+Ae*.85],Ae*.36,Ae*.33));for(let Tt=-1;Tt<2;Tt++)z.push(ji(.025,I,[I[0]+A[0]*Ae*.75+Ae*.1,I[1]+A[1]*Ae*.75-(g===1?Ae*.3:0),I[2]+A[2]*Ae*.75+Tt*Ae*.55],Ae*.42,Ae*.36));let j=(Tt,Zt)=>Math.hypot(Zt[0]-Tt[0],Zt[1]-Tt[1],Zt[2]-Tt[2]),ct=j(be,x),vt=j(x,_),rt=(Tt,Zt,ft,wt,$t)=>{let Gt=Zt[0]-Tt[0],Kt=Zt[1]-Tt[1],xe=Zt[2]-Tt[2],Xe=((ft-Tt[0])*Gt+(wt-Tt[1])*Kt+($t-Tt[2])*xe)/(Gt*Gt+Kt*Kt+xe*xe),an=yn(Xe);return[Xe,Math.hypot(ft-Tt[0]-Gt*an,wt-Tt[1]-Kt*an,$t-Tt[2]-xe*an)]};return{G:z,E:x,W:_,H:I,ta:(Tt,Zt,ft)=>{let wt=rt(be,x,Tt,Zt,ft),$t=rt(x,_,Tt,Zt,ft);return wt[1]<$t[1]?Math.min(1,wt[0])*ct/(ct+vt):(ct+Math.max(0,$t[0])*vt)/(ct+vt)}}},tn=We(Yt?1:0),Y=We(Te?2:0),ne=(g,x,_)=>g<0?fi(Y.G,-g,x,_):fi(tn.G,g,x,_),xt=(g,x,_)=>fi(D,Math.abs(g),x,_),Et=i.sk,ce=[];if(Et===9){let g=(x,_,A,I)=>ce.push([x,_,A,I]);g(-U*.62,q+at*.62,V[2]+et*.45,G*.2),g(U*.75,q-at*.05,V[2]+et*.62,G*.13),g(U*.35,q+at*.86,V[2]+et*.25,G*.15),g(-U*.9,q-at*.25,V[2]+et*.2,G*.17),g(0,q+at*.3,V[2]-et,G*.25),g(.2,Be,he+yt*.8,.12),g(-.28,Be-.1,he+yt*.6,.09);for(let[x,_]of[[tn,1],[Y,-1]])g(_*x.E[0],x.E[1],Qt,.09),g(_*Me(x.E[0],x.W[0],.6),Me(x.E[1],x.W[1],.6),Me(x.E[2],x.W[2],.6)+Qt,.07);g(L+.02,m*.55,Pt,.09),g(-L-.05,m*.35,Pt,.08)}let le=g=>{let x=[9,9,9],_=[-9,-9,-9],A=(I,z,j,ct,vt,rt)=>[I,z,j].forEach((gt,Tt)=>{let Zt=[ct,vt,rt][Tt];x[Tt]=Math.min(x[Tt],gt-Zt),_[Tt]=Math.max(_[Tt],gt+Zt)});for(let I of g)if(I[0]===Fu){let z=Math.max(I[8],I[9]);A(I[2],I[3],I[4],z,z,z),A(I[2]+I[5],I[3]+I[6],I[4]+I[7],z,z,z)}else A(I[2],I[3],I[4],I[5],I[6],I[7]);return[...x,..._].map((I,z)=>z<3?I-.06:I+.06)},Oe=(g,x,_,A)=>{let I=Math.max(g[0]-x,0,x-g[3]),z=Math.max(g[1]-_,0,_-g[4]),j=Math.max(g[2]-A,0,A-g[5]);return Math.sqrt(I*I+z*z+j*j)},hn=le(N),en=le(M),Ce=le(D),En=[le(Y.G),le(tn.G)];hn[0]=en[0]=Ce[0]=-9;let Ln=(g,x,_)=>{let A=Math.abs(g),I=9,z=Oe(hn,A,x,_),j=Oe(en,A,x,_);(z<.6||z<j+.2)&&(I=fi(N,A,x,_)),j<I+.12&&(I=Ia(I,fi(M,A,x,_),.12)),Oe(En[g<0?0:1],A,x,_)<I+.07&&(I=Ia(I,ne(g,x,_),.07)),Oe(Ce,A,x,_)<I+.09&&(I=Ia(I,fi(D,A,x,_),.09));for(let ct=0;ct<ce.length;ct++){let vt=ce[ct],rt=vt[3]-Math.hypot(g-vt[0],x-vt[1],_-vt[2]);rt>-.1&&(I=-Ia(-I,-rt,.05))}return Et===12&&I<.3&&(I+=.016*Math.sin(g*11+x*5)*Math.sin(x*12-_*4)*Math.sin(_*12+g*3)),I>-x?I:-x},fr=Math.max(tn.H[0],Y.H[0],U*1.05,qt,oe+jt[0],Ct[0]+It,Lt[0]+.2)+Ae*2+.1,bn=e?q-at*1.25-.2:-.12,pi=q+Math.max(at,G)*1.15+.15,Qi=Math.min(-.75,jt[2]-oe-.15,V[2]-et-.15),dr=Math.max(Lt[2]+.4,Rt[2]+yt+.25,Ct[2]+It+.15,V[2]+et*1.4+.1,tn.H[2]+Ae*2.2,Y.H[2]+Ae*2.2),Ot=[],Ie=[],Es=(g,x,_)=>{let A=0,I=Math.abs(g);if(It>.16){let z=Math.hypot(I-Ct[0],x-Ct[1],_-Ct[2])/It;A=Math.max(A,yn(1.5-z)*yn((_-Ct[2]+It*.75)/It)*yn(.35+d*.8))}if(u>.2){let z=Math.hypot(g-Rt[0],x-Rt[1],_-Rt[2])/yt;A=Math.max(A,.62*u*yn(1.55-z)*yn((_-Rt[2]+yt*.6)/yt))}if(h>.2){let z=Math.hypot(I-jt[0],x-jt[1],_-jt[2])/(oe+.02);A=Math.max(A,.9*yn(.2+h)*yn(1.55-z)*yn((jt[2]+oe*.75-_)/oe))}return yn(A)};{let g=ve=>[2*Math.ceil(fr/ve/4)*4,Math.ceil((pi-bn)/ve/4)*4,Math.ceil((dr-Qi)/ve/4)*4],x=ve=>{let[De,qe,Ft]=g(ve),Vt=ve*4*.87*1.3+.02,re=-De/2*ve,Re=[];for(let sn=0;sn<Ft;sn+=4)for(let Sn=0;Sn<qe;Sn+=4)for(let Yn=0;Yn<De;Yn+=4)Math.abs(Ln(re+(Yn+2)*ve,bn+(Sn+2)*ve,Qi+(sn+2)*ve))<Vt&&Re.push(Yn,Sn,sn);return Re},_=t.h;_||(_=Math.max(.06,Math.min(.105,.0077*Math.sqrt(x(.13).length/3)))*(t.gr||1));let[A,I,z]=g(_),j=-A/2*_,ct=A+1,vt=I+1,rt=new Float32Array(ct*vt*(z+1)).fill(NaN),gt=(ve,De,qe)=>ve+ct*(De+vt*qe),Tt=x(_),Zt=new Int32Array(ct*vt*(z+1)).fill(-1),ft=(ve,De,qe)=>{let Ft=gt(ve,De,qe),Vt=rt[Ft];return Vt!==Vt&&(Vt=rt[Ft]=Ln(j+ve*_,bn+De*_,Qi+qe*_)),Vt},wt=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],$t=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],Gt=new Float64Array(8),Kt=[],xe=.012,Xe=(ve,De,qe)=>{let Ft=Ln(ve+xe,De-xe,qe-xe),Vt=Ln(ve-xe,De-xe,qe+xe),re=Ln(ve-xe,De+xe,qe-xe),Re=Ln(ve+xe,De+xe,qe+xe),sn=Ft-Vt-re+Re,Sn=-Ft-Vt+re+Re,Yn=-Ft+Vt-re+Re,Wn=Math.hypot(sn,Sn,Yn)||1;return[sn/Wn,Sn/Wn,Yn/Wn,(Ft+Vt+re+Re)/4]};for(let ve=0;ve<Tt.length;ve+=3)for(let De=Tt[ve+2];De<Tt[ve+2]+4;De++)for(let qe=Tt[ve+1];qe<Tt[ve+1]+4;qe++)for(let Ft=Tt[ve];Ft<Tt[ve]+4;Ft++){let Vt=0;for(let ns=0;ns<8;ns++)(Gt[ns]=ft(Ft+wt[ns][0],qe+wt[ns][1],De+wt[ns][2]))<0&&Vt++;if(!Vt||Vt===8)continue;let re=0,Re=0,sn=0,Sn=0;for(let[ns,Co]of $t){let ol=Gt[ns],$u=Gt[Co];if(ol<0==$u<0)continue;let cl=ol/(ol-$u);re+=Me(wt[ns][0],wt[Co][0],cl),Re+=Me(wt[ns][1],wt[Co][1],cl),sn+=Me(wt[ns][2],wt[Co][2],cl),Sn++}re=j+(Ft+re/Sn)*_,Re=bn+(qe+Re/Sn)*_,sn=Qi+(De+sn/Sn)*_;let Yn=Math.max(-_,Math.min(_,Ln(re,Re,sn))),Wn=Gt[1]+Gt[3]+Gt[5]+Gt[7]-Gt[0]-Gt[2]-Gt[4]-Gt[6],bi=Gt[2]+Gt[3]+Gt[6]+Gt[7]-Gt[0]-Gt[1]-Gt[4]-Gt[5],ni=Gt[4]+Gt[5]+Gt[6]+Gt[7]-Gt[0]-Gt[1]-Gt[2]-Gt[3],Si=Yn/(Math.hypot(Wn,bi,ni)||1);re-=Wn*Si,Re-=bi*Si,sn-=ni*Si;let Cn=Xe(re,Re,sn);Re<.02&&Cn[1]<-.4&&(Re=0);let xs=Math.abs(re),Zn=fi(N,xs,Re,sn),Kn=fi(M,xs,Re,sn),Ii=ne(re,Re,sn),Yi=xt(re,Re,sn),Hr=Re<.03?.5:Me(.42,1,yn(yn(Ln(re+Cn[0]*.24,Re+Cn[1]*.24,sn+Cn[2]*.24)/.2)*yn(Ln(re+Cn[0]*.1,Re+Cn[1]*.1,sn+Cn[2]*.1)/.085)));Zt[gt(Ft,qe,De)]=Ot.length/ln,Kt.push(Ft,qe,De),Ot.push(re,Re,sn,Cn[0],Cn[1],Cn[2],0,1,1,1,0,Math.min(Zn,Kn)-Ii,Math.min(Zn,Ii)-Yi,Zn-Kn,(re<0?Y:tn).ta(xs,Re,sn),Hr,0)}for(let ve=0;ve<Kt.length;ve+=3){let De=Kt[ve],qe=Kt[ve+1],Ft=Kt[ve+2],Vt=ft(De,qe,Ft)<0,re=(Re,sn,Sn,Yn,Wn)=>{let bi=Zt[Re],ni=Zt[sn],Si=Zt[Sn],Cn=Zt[Yn];bi<0||ni<0||Si<0||Cn<0||(Wn?Ie.push(bi,Si,ni,bi,Cn,Si):Ie.push(bi,ni,Si,bi,Si,Cn))};qe&&Ft&&Vt!==ft(De+1,qe,Ft)<0&&re(gt(De,qe,Ft),gt(De,qe-1,Ft),gt(De,qe-1,Ft-1),gt(De,qe,Ft-1),Vt),De&&Ft&&Vt!==ft(De,qe+1,Ft)<0&&re(gt(De,qe,Ft),gt(De,qe,Ft-1),gt(De-1,qe,Ft-1),gt(De-1,qe,Ft),Vt),De&&qe&&Vt!==ft(De,qe,Ft+1)<0&&re(gt(De,qe,Ft),gt(De-1,qe,Ft),gt(De-1,qe-1,Ft),gt(De,qe-1,Ft),Vt)}let an=0;for(let ve=0;ve<Math.min(Ie.length,300);ve+=3){let De=Ie[ve]*ln,qe=Ie[ve+1]*ln,Ft=Ie[ve+2]*ln,Vt=[0,1,2].map(Re=>Ot[qe+Re]-Ot[De+Re]),re=[0,1,2].map(Re=>Ot[Ft+Re]-Ot[De+Re]);an+=(Vt[1]*re[2]-Vt[2]*re[1])*Ot[De+3]+(Vt[2]*re[0]-Vt[0]*re[2])*Ot[De+4]+(Vt[0]*re[1]-Vt[1]*re[0])*Ot[De+5]}if(an<0)for(let ve=0;ve<Ie.length;ve+=3){let De=Ie[ve+1];Ie[ve+1]=Ie[ve+2],Ie[ve+2]=De}}let se=(g,x,_=0,A=0,I=!0)=>{let z=Ot.length/ln,j=new Float64Array(z),ct=new Uint8Array(z),vt=!1;for(let Ft=0;Ft<z;Ft++){let Vt=Ft*ln,re=g(Ot[Vt],Ot[Vt+1],Ot[Vt+2],Ot[Vt+11],Ot[Vt+12],Ot[Vt+14],Ot[Vt+13]);Math.abs(re)<1e-5&&(re=1e-5),j[Ft]=re,re<0&&(vt=!0)}if(!vt)return;let rt=new Float32Array(z).fill(.3),gt=new Int32Array(z).fill(-1),Tt=[0,1,1,2,2,0];for(let Ft=0;Ft<Ie.length;Ft+=3)for(let Vt=0;Vt<6;Vt+=2){let re=Ie[Ft+Tt[Vt]],Re=Ie[Ft+Tt[Vt+1]];if(j[re]<0==j[Re]<0)continue;let sn=j[re]/(j[re]-j[Re]);sn<rt[re]&&!Ot[re*ln+16]&&(rt[re]=sn,gt[re]=Re),1-sn<rt[Re]&&!Ot[Re*ln+16]&&(rt[Re]=1-sn,gt[Re]=re)}let Zt=[];for(let Ft=0;Ft<z;Ft++)if(gt[Ft]>=0){let Vt=gt[Ft];if(gt[Vt]>=0&&(rt[Vt]<rt[Ft]||rt[Vt]===rt[Ft]&&Vt<Ft)){gt[Ft]=-2;continue}let re=[Ft];for(let Re=0;Re<16;Re++)re.push(Re>5&&Re<11?Ot[Ft*ln+Re]:Me(Ot[Ft*ln+Re],Ot[Vt*ln+Re],rt[Ft]));Zt.push(re)}let ft=new Uint8Array(z);for(let Ft of Zt){let Vt=Ft[0]*ln;for(let re=0;re<16;re++)Ot[Vt+re]=Ft[re+1];Ot[Vt+16]=1,ft[Ft[0]]=1}let wt=Ft=>{let Vt=Ot.length/ln;for(let re=0;re<ln;re++)Ot.push(Ot[Ft+re]);return Vt},$t=Ft=>{let Vt=Ft*ln;Ot[Vt+6]+=_;let re=typeof x=="function"?x(Ot[Vt],Ot[Vt+1],Ot[Vt+2]):x;return Ot[Vt+7]=re[0],Ot[Vt+8]=re[1],Ot[Vt+9]=re[2],Ot[Vt+10]=A,Ft},Gt=new Map,Kt=Ft=>{if(ft[Ft]){let Vt=Gt.get(Ft);return Vt===void 0&&Gt.set(Ft,Vt=$t(wt(Ft*ln))),Vt}return ct[Ft]||(ct[Ft]=1,$t(Ft)),Ft},xe=new Map,Xe=(Ft,Vt)=>{let re=Ft<Vt?Ft*1e6+Vt:Vt*1e6+Ft,Re=xe.get(re);if(Re)return Re;Ft>Vt&&([Ft,Vt]=[Vt,Ft]);let sn=j[Ft]/(j[Ft]-j[Vt]),Sn=Ft*ln,Yn=Vt*ln,Wn=Ot.length,bi=j[Ft]>0?Sn:Yn;for(let ni=0;ni<16;ni++)Ot.push(ni>5&&ni<11?Ot[bi+ni]:Me(Ot[Sn+ni],Ot[Yn+ni],sn));return Ot.push(1),xe.set(re,Re=[Wn/ln,$t(wt(Wn))]),Re},an=[],ve=(Ft,Vt)=>{if(!I||_<=.0045)return;let re=[Ft[0],Vt[0],Ft[1],Vt[1]].map(Re=>wt(Re*ln));for(let[Re,sn]of[[0,2],[1,3],[2,2],[3,3]]){let Sn=re[Re]*ln,Yn=(sn===2?Ft[1]:Vt[1])*ln;for(let Wn=7;Wn<10;Wn++)Ot[Sn+Wn]=Ot[Yn+Wn]*.62;Ot[Sn+10]=.34}an.push(re[0],re[1],re[2],re[1],re[3],re[2])},De=new Set,qe=[];for(let Ft=0;Ft<Ie.length;Ft+=3){let Vt=[Ie[Ft],Ie[Ft+1],Ie[Ft+2]],re=Vt.map(Zn=>ft[Zn]?0:j[Zn]<0?-1:1),Re=re.includes(-1),sn=re.includes(1);if(!Re||!sn){let Zn=Re;if(!Re&&!sn){let Kn=Ii=>(Ot[Vt[0]*ln+Ii]+Ot[Vt[1]*ln+Ii]+Ot[Vt[2]*ln+Ii])/3;Zn=g(Kn(0),Kn(1),Kn(2),Kn(11),Kn(12),Kn(14),Kn(13))<0}for(let Kn=0;Kn<3;Kn++){let Ii=Vt[Kn],Yi=Vt[(Kn+1)%3];ft[Ii]&&ft[Yi]&&(Zn?qe.push(Ii,Yi):De.add(Yi*1e6+Ii))}Zn?an.push(Kt(Vt[0]),Kt(Vt[1]),Kt(Vt[2])):an.push(Vt[0],Vt[1],Vt[2]);continue}let Sn=re.indexOf(0);if(Sn>=0){let Zn=Vt[Sn],Kn=Vt[(Sn+1)%3],Ii=Vt[(Sn+2)%3],Yi=Xe(Kn,Ii),Hr=[Zn,Kt(Zn)];re[(Sn+1)%3]<0?(an.push(Hr[1],Kt(Kn),Yi[1],Zn,Yi[0],Ii),ve(Yi,Hr)):(an.push(Zn,Kn,Yi[0],Hr[1],Yi[1],Kt(Ii)),ve(Hr,Yi));continue}let Yn=re.filter(Zn=>Zn<0).length===1,Wn=re.findIndex(Zn=>Zn<0===Yn),bi=Vt[Wn],ni=Vt[(Wn+1)%3],Si=Vt[(Wn+2)%3],Cn=Xe(bi,ni),xs=Xe(bi,Si);Yn?(an.push(Kt(bi),Cn[1],xs[1],Cn[0],ni,Si,Cn[0],Si,xs[0]),ve(Cn,xs)):(an.push(bi,Cn[0],xs[0],Cn[1],Kt(ni),Kt(Si),Cn[1],Kt(Si),xs[1]),ve(xs,Cn))}for(let Ft=0;Ft<qe.length;Ft+=2){let Vt=qe[Ft],re=qe[Ft+1];De.has(Vt*1e6+re)&&ve([Vt,Kt(Vt)],[re,Kt(re)])}Ie=an},J=new Uu(c),Hn=(g,x,_,A,I,z,j,ct=6)=>{let vt=0;for(let rt=0;rt<70;rt++){let gt=g(x+I*vt,_+z*vt,A+j*vt);if(gt<.002)break;if(vt+=gt*.85,vt>ct)return null}return[x+I*vt,_+z*vt,A+j*vt]},ds=(g,x)=>Ai([g(x[0]+.01,x[1],x[2])-g(x[0]-.01,x[1],x[2]),g(x[0],x[1]+.01,x[2])-g(x[0],x[1]-.01,x[2]),g(x[0],x[1],x[2]+.01)-g(x[0],x[1],x[2]-.01)]),Gi=(g,x,_)=>[g[0]+x[0]*_,g[1]+x[1]*_,g[2]+x[2]*_],As=0,P=(g,x,_=0)=>{let A=g*U,I=q+x*at,z=null;for(let ct=0;ct<8&&!z;ct++)z=Hn(xt,A,I,V[2]+et*2.5,0,0,-1,et*2.7),z||(A*=.93,I=q+(I-q)*.95);z=z||[A,I,V[2]];let j=ds(xt,z);return{p:Gi(z,j,_+As),n:j}},X=(g,x,_=.02,A=1)=>{let I=Hn(ee,g,x,3*A,0,0,-A,3.2);if(!I)return null;let z=ds(ee,I);return{p:Gi(I,z,_),n:z,o:I}},lt=(g,x,_)=>fi(N,Math.abs(g),x,_),ot=(g,x,_=.02,A=ee)=>{let I=Hn(A,Math.sin(g)*2.4,x,Math.cos(g)*2.4,-Math.sin(g),0,-Math.cos(g),2.4);return I?Gi(I,[Math.sin(g),0,Math.cos(g)],_):null},$=[],Wt=(g,x,_,A,I=kt,z=ee,j=0)=>$.push(()=>{let ct=c(j?26:42),vt=[];for(let rt of[.5,.4,-.4,-.5])vt.push(Array.from({length:ct+1},(gt,Tt)=>{let Zt=j?(Tt/ct-.5)*3:Tt/ct*2*Qe;return ot(Zt,g(Zt)+rt*x,_+(Math.abs(rt)>.4?-.025:.022),z)||[Math.sin(Zt)*.1,g(Zt),Math.cos(Zt)*.1]}));J.sheet(vt,A,{wrap:!j,kd:I,wb:_e})}),Jt=(g,x,_,A,I=kt)=>$.push(()=>{for(let z of[1,-1]){let j=c(16),ct=[],vt=z*Me(Me(L,E,.5),E,yn((m*.5-g)/Math.max(.1,m*.5-.16))),rt=(gt,Tt,Zt)=>fi(M,gt*z,Tt,Zt);for(let gt of[.5,.4,-.4,-.5])ct.push(Array.from({length:j+1},(Tt,Zt)=>{let ft=Zt/j*2*Qe,wt=Math.sin(ft),$t=Math.cos(ft),Gt=Hn(rt,vt+wt*.7,g+gt*x,$t*.7,-wt,0,-$t,.75)||[vt+wt*.2,g,$t*.2],Kt=_+(Math.abs(gt)>.4?-.03:0);return[Gt[0]+wt*Kt,g+gt*x,Gt[2]+$t*Kt]}));J.sheet(ct,A,{wrap:1,kd:I,wb:0})}}),we=(g,x,_,A,I,z,j=kt)=>$.push(()=>{for(let ct of[1,-1]){let vt=[],rt=b-.12;for(let Tt=0;Tt<=5;Tt++)vt.push([Me(I,rt,Tt/6),1,0,0]);for(let Tt=0;Tt<=6;Tt++){let Zt=Tt/6*Qe;vt.push([rt,Math.cos(Zt),Math.sin(Zt),1])}for(let Tt=1;Tt<=5;Tt++)vt.push([Me(rt,z,Tt/5),-1,0,2]);let gt=[[],[],[]];for(let[Tt,Zt,ft,wt]of vt){let $t=ct*g(Tt,wt),Gt=!0,Kt=[];for(let xe of[-.5,0,.5]){let Xe=$t+xe*x,an=Hn(ee,Xe,Tt+ft*2.4,Zt*2.4,0,-ft,-Zt,2.5);if(!an){Gt=!1;break}let ve=wt===1?[0,ft,Zt]:[0,0,Zt];Kt.push([an[0],an[1]+ve[1]*(_-(xe?.022:0)),an[2]+ve[2]*(_-(xe?.022:0))])}Gt&&Kt.forEach((xe,Xe)=>gt[Xe].push(xe))}gt[0].length>2&&J.sheet(gt[0].map((Tt,Zt)=>[gt[0][Zt],gt[1][Zt],gt[2][Zt]]).reverse(),A,{kd:j,wb:_e})}}),ue=g=>{let x=Math.abs(g[0]),_=fi(N,x,g[1],g[2]),A=fi(M,x,g[1],g[2]),I=ne(...g);return[Math.min(_,A)-I,Math.min(_,I)-xt(...g),(g[0]<0?Y:tn).ta(x,g[1],g[2]),_-A]},_e=Es,ye=(g,x,_,A,I,z={})=>{let j=A(x[0],x[1]);if(!j)return;let ct=[j.p],vt=[j.n],rt=[],gt=g.length,Tt=z.rot||0,Zt=Math.cos(Tt),ft=Math.sin(Tt),wt=_<.09;for(let Kt of wt?[1]:[.5,1])for(let xe of g){let Xe=xe[0]*_*Kt,an=xe[1]*_*Kt*(z.sy||1),ve=A(x[0]+Xe*Zt-an*ft,x[1]+Xe*ft+an*Zt);if(!ve||Math.abs(ve.p[2]-j.p[2])>_*3)return;ct.push(ve.p),vt.push(ve.n)}for(let Kt=0;Kt<gt;Kt++){let xe=(Kt+1)%gt;rt.push(0,1+Kt,1+xe),wt||rt.push(1+Kt,1+gt+Kt,1+xe,1+xe,1+gt+Kt,1+gt+xe)}let $t=ct[1].map((Kt,xe)=>Kt-ct[0][xe]),Gt=ct[2].map((Kt,xe)=>Kt-ct[0][xe]);if(($t[1]*Gt[2]-$t[2]*Gt[1])*j.n[0]+($t[2]*Gt[0]-$t[0]*Gt[2])*j.n[1]+($t[0]*Gt[1]-$t[1]*Gt[0])*j.n[2]<0)for(let Kt=0;Kt<rt.length;Kt+=3){let xe=rt[Kt+1];rt[Kt+1]=rt[Kt+2],rt[Kt+2]=xe}J.put(ct,vt,rt,I,z.kd||0,null,_e)},ge=(g,x)=>Array.from({length:g},(_,A)=>{let I=A/g*2*Qe,z=x?x(I):1;return[Math.cos(I)*z,Math.sin(I)*z]}),$e=ge(c(13)),S=ge(c(20),g=>.62+.38*Math.abs(Math.cos(g*2.5))),W=Array.from({length:18},(g,x)=>{let _=-x/18*2*Qe;return[Math.pow(Math.sin(_),3),(13*Math.cos(_)-5*Math.cos(2*_)-2*Math.cos(3*_)-Math.cos(4*_))/16]}),ht=ge(10,g=>Math.round(g/(Qe/5))%2?.45:1),mt=dt(rp[Et][1]),pt=dt(Yc[i.hc]),Nt=g=>Math.hypot(...[0,1,2].map(_=>Math.sqrt(g[_])-Math.sqrt(mt[_])))>.36?g:mt[0]+mt[1]+mt[2]>1.1?Ve(g,[.03,.02,.06],.86):Ve(g,[1,.95,.85],.68),_t=Nt(dt(Da[i.oc])),Ut=Nt(dt(Da[i.uc])),Se=dt(Da[i.sf]),bt=dt("#f7f3ea"),Bt=dt("#17141d"),ie=dt("#ffb326"),de=dt("#b8c4d6"),Ye=dt("#6b3a1c"),ze=dt("#ffae1a"),Fe=Et===11?1:0,fn=Ge(mt,Fe?.8:.72);se(()=>-1,mt,0,Fe,!1);let Dn=(g,x,_,A)=>Math.sin(g*A+1.3)*Math.sin(x*A*.9+.4)*Math.sin(_*A+2.1)+.5*Math.sin(g*A*1.9+x*A)*Math.sin(_*A*1.7-x*A*.8);if(Et===13&&se((g,x,_)=>.17-Dn(g,x,_,3.4/Math.max(.8,w)),Bt,0,0,!1),Et===15&&(se((g,x,_)=>.42-Dn(g,x,_,4.4),dt("#6d8a4f"),0,0,!1),se((g,x,_)=>.72-Dn(_,g,x,5),dt("#8a3a4a"),0,0,!1)),Et===9)for(let g of ce)se((x,_,A)=>Math.hypot(x-g[0],_-g[1],A-g[2])-g[3]*1.02,dt("#d98a10"),0,0,!1);Et===6&&se((g,x,_,A,I)=>Math.max(-I,-(_-V[2])+et*.2,Math.abs(x-q-at*.14)-at*.27),dt("#f7d3bd"),0,0,!1),Et===10&&se((g,x,_,A,I)=>Math.max(-I,Math.hypot(g/U,(x-q+at*.12)/at)-.74,-(_-V[2])),dt("#d9a874"),0,0,!1),Et===12&&se((g,x,_)=>.4-Dn(g,x,_,4.5),dt("#6f7686"),0,0,!1);let gn=i.hr,kn=i.hu,jn=kn&&kn!==10,Qn=g=>(g-q)/at,B=g=>(g-V[2])/et,Q=.035*w,te={1:[-.42,.1,1.35],3:[-.62,.25,1.25],4:[-.25,.2,.95],5:[-.3,.1,1.2],7:[-.3,.2,1.02],8:[-.3,.2,1],9:[-.15,.2,.95],10:[-.2,.15,1.1],11:[-.6,.15,1.42]}[gn],Je=gn===6?(g,x,_)=>-.12+Vi(-.1,.35,B(_))*.52-Qn(x):te&&((g,x,_)=>Math.max(te[0]+Math.max(0,B(_)+te[1])*te[2]-Qn(x),gn===3?Qn(x)-.42:-9)),Un=(g,x,_)=>Ge(pt,.86+.2*Math.sin(Math.atan2(g,_-V[2])*26+x*4));Je&&se((g,x,_,A,I)=>Math.max(-I,Je(g,x,_)),Un,gn===6?Q*2:Q,kt),gn===2&&se((g,x,_,A,I)=>Math.max(-I,Math.abs(g)-U*.16,.1-Math.max(0,B(_))*-.45-Qn(x),-.2-Qn(x)),Ge(pt,.8),Q*.6,kt);let nn=i.bt,On=(g,x,_)=>{let A=Math.abs(g)/U;return Math.max(Qn(x)+.16-Vi(.35,.9,A)*.32,-B(_)-.02)};nn===1&&se((g,x,_,A,I)=>Math.max(-I,On(g,x,_)),Ve(mt,Bt,.42),0,Fe?1:kt,!1),(nn===3||nn===4)&&se((g,x,_,A,I)=>Math.max(-I,On(g,x,_)),Un,.05*w,kt),nn===7&&se((g,x,_,A,I)=>Math.max(-I,Math.abs(B(_)-.18-Math.max(0,-Qn(x)-.1)*.5)-.2,Qn(x)-.25,-.62-Qn(x)),Un,.06*w,kt);let Mn=s("kb"),Ue=i.bf,mi=dt(Yc[i.bc]),Ke=m+p*(v==="bshort"||v==="herz"||v==="tanga"?.24:v==="bhose"?.2:.3),ti=h>.04?Math.min(F-.12,jt[1]+oe*1.06+.03):0,pr=ti>Ke+.12,Wi=(g,x)=>x>0?Ke-u*.24*Vi(0,.35,x):Math.max(Ke,Me(Ke,ti,Vi(0,-.2,x))),bo=f==="tri"||f==="band"||f==="balk",Na=Ue===2&&bo?Me(Ke,It?Ct[1]-It:m+p*.6,.62):m+p*.72+(It?.06:0),za=bo?Math.max(.2,qt*.5):Math.max(.24,it*.62),An=(g,x,_,A,I,z)=>{if(I>0)return-1;let j=Math.abs(g);if(A>0)return(Ue===0||Ue===3||Ue===5)&&Mn>.2?Math.min(z-.1,.84-z)*(Ue===3?yn(Math.abs(z-.55)*30-1.5)*2-1e-4:1):-1;if(x<m*.96)return Ue===0||Ue===5||Ue===3?Math.min(m*.88-x,x-.2)*(Ue===3&&Math.abs(x-m*.45)<.05?-1:1):-1;let ct=Math.min(x-Wi(g,_)-.05,F-x+.03);if(ct<0)return ct;let vt=-1,rt=.62-Math.hypot(g/it,(x-Na)/(p*.42)),gt=.8-Math.hypot(g/(qt*.95+.01),(x-Be)/(p*.42)),Tt=.09+Mn*.05-j;if(_>-.02?1:0){if(Ue===0&&(vt=Math.max(rt,Tt,Mn>.4?gt:-1)),Ue===1&&(vt=rt+.12),Ue===2){let ft=g/za,wt=(x-Na+.02)/za;vt=(.62-ft*ft-Math.pow(wt*1.12-.62*Math.sqrt(Math.abs(ft)),2))*.6}Ue===3&&(vt=Math.max(rt+.1,Mn>.3?gt:-1),vt=Math.min(vt,Math.abs(g-.09)-.05,Math.abs(x-Na+.13+g*.35)-.045)),Ue===7&&(vt=Math.max(gt+.05,Tt))}else(Ue===4||Ue===0&&Mn>.5||Ue===3&&Mn>.6)&&(vt=.8-Math.hypot(g/it,(x-m-p*.66)/(p*.48))+(Ue===4?.2:0));return Math.min(vt,ct+.02)};Mn&&se((g,x,_,A,I,z)=>-An(g,x,_,A,I,z),Ve(mt,mi,Ue===2?.8:.22+.4*Mn),0,Fe,!1);let ci=g=>(x,_,A,I)=>Math.max(I,_-Wi(x,A),g-_),Ui=g=>m*g,Hu=g=>(x,_,A,I)=>Math.max(I,_-Wi(x,A),Me(m-.06+Math.max(0,Math.abs(x)-L*.5)*g,Math.min(m-.07,jt[1]-oe-.06),Vi(.08,-.1,A))-_),jc=(g,x)=>{let _=1,A=0;for(g++;g;g=g/x|0)_/=x,A+=_*(g%x);return A},Br=(g,x,_,A,I,z,j)=>{let ct=0;for(let vt=0;vt<x*4&&ct<x;vt++){let rt=jc(vt,5)<.62?1:-1,gt=(jc(vt,2)-.5)*2*Math.max(it,Z,qt)*.95,Tt=Me(A,I,jc(vt,3)),Zt=X(gt,Tt,z,rt);if(!Zt||Math.abs(Zt.n[2])<.42)continue;let ft=ue(Zt.o);g(...Zt.o,...ft)>-_||It&&rt>0&&Math.hypot(Math.abs(gt)-Ct[0],Tt-Ct[1])<It*.36||j(gt,Tt,rt,ct++)}},Gu=(g,x)=>{se(g,[dt("#ffb81f"),dt("#ff4fa8"),dt("#25c4bb")].find(_=>Math.hypot(...[0,1,2].map(A=>Math.sqrt(_[A])-Math.sqrt(mt[A])))>.4)||x,.001,kt,!1),se((_,A,I,...z)=>Math.max(g(_,A,I,...z),(.3-Dn(_,A,I,11.5))*.1,It&&I>0?It*.42-Math.hypot(Math.abs(_)-Ct[0],A-Ct[1]):-9),dt("#3a1c0c"),.003,kt,!1)},Xi=(g,x,_,A,I,z)=>{let j=_[0]+_[1]+_[2]>1.5?dt("#e2232e"):bt;if(g===1&&Gu(x,_),g===2){let ct=[dt("#39ff5a"),dt("#ff2fd0"),dt("#eaff1f"),dt("#ff6a1f")],vt=i.oc%4;se(x,Ge(ct[vt],.95),.001,kt,!1),se((rt,gt,Tt,...Zt)=>Math.max(x(rt,gt,Tt,...Zt),(Math.abs((gt*3.2+Math.abs((rt*2.2+9)%1-.5)*.9+9)%1-.5)-.15)*.3),ct[(vt+1)%4],.004,2,!1)}g===3&&(se(x,Nt(dt("#1f7a4c")),.001,kt,!1),Br(x,o?7:10,.05,A,I,0,(ct,vt,rt)=>{let gt=Zt=>(ft,wt)=>X(ft,wt,z+.006+Zt,rt);ye($e,[ct,vt],.105,gt(0),bt,{kd:kt}),ye($e,[ct,vt],.105*.82,gt(.004),_,{kd:kt}),ye([[-.5,-.55],[.32,-.55],[.32,.35],[-.5,.35]],[ct,vt],.105*.75,gt(.008),ze,{kd:kt}),ye(ge(8),[ct-.1*.105,vt+.105*.36],.105*.42,gt(.011),bt,{kd:kt,sy:.55})})),g===4&&(se((ct,vt,rt,...gt)=>Math.max(x(ct,vt,rt,...gt),(.12-Math.sin((ct+vt)*24)*Math.sin((ct-vt)*24+rt*6))*.04),Ge(_,.45),.001,kt,!1),se((ct,vt,rt,...gt)=>Math.max(x(ct,vt,rt,...gt),(Math.abs((vt*4+9)%1-.5)-.1)*.25),Ve(_,bt,.55),.004,kt,!1)),g===5&&se((ct,vt,rt,...gt)=>Math.max(x(ct,vt,rt,...gt),Math.sin(vt*18)*.05),j,.004,kt,!1),g===6&&Br(x,o?14:28,.03,A,I,0,(ct,vt,rt)=>ye(ge(8),[ct,vt],.05,(gt,Tt)=>X(gt,Tt,z+.006,rt),j===bt?bt:dt("#2b6fe0"),{kd:kt})),g===7&&Br(x,o?8:13,.04,A,I,0,(ct,vt,rt,gt)=>{ye(S,[ct,vt],.1,(Tt,Zt)=>X(Tt,Zt,z+.006,rt),[bt,dt("#ffd23e"),dt("#ff6fb0")][gt%3],{kd:kt,rot:gt}),ye(ge(6),[ct,vt],.032,(Tt,Zt)=>X(Tt,Zt,z+.012,rt),dt("#ff7a1a"),{kd:kt})})},gp=g=>Nt(Ve(dt("#2f5f9e"),g,.22));if(!y){let g=v,x=m*.45,_=Math.max(Ke+.05,ti),A=I=>z=>Wi(Math.sin(z)*.4,Math.cos(z)*.4)-I/2+.01;if(g==="bshort"){let I=ci(Ui(.5));se(I,Ut,.06,kt),Xi(i.um,I,Ut,x,_,.06),Jt(Ui(.5)+.035,.07,.085,Ve(Ut,bt,.6)),Wt(A(.1),.1,.08,Ve(Ut,bt,.75),kt,ee,pr)}if(g==="eng"){let I=Hu(.4);se(I,Ut,.028,0),Xi(i.um||(i.uc===10?6:0),I,Ut,m,_,.028),Wt(A(.075),.075,.05,Ve(Ut,Bt,.4),kt,ee,pr)}if(g==="bhose"){let I=Hu(.8);se(I,Ut,.026,0),Xi(i.um||(i.uc===10?6:0),I,Ut,m,_,.026),Wt(A(.06),.06,.045,Ve(Ut,bt,.45),kt,ee,pr)}if(g==="jogg"&&(se(ci(.17+ut),Ut,.05,kt),Jt(.22+ut,.11,.075,Ge(Ut,.6))),g==="herz"&&se(ci(Ui(.45)),bt,.055,kt),g==="jeans"){let I=gp(Ut);se(ci(.2+ut),I,.03,kt),Jt(.25+ut,.1,.055,Ve(I,bt,.45));for(let z of[1,-1])$.push(()=>ye([[-1,-1],[1,-.9],[.9,1],[-.9,.9]],[z*Me(L,E,.5),m*.5],.1,(j,ct)=>X(j,ct,.04),Ve(I,bt,.5),{kd:kt,rot:z*.2}))}if(g==="leder"&&(se(ci(Ui(.42)),Nt(dt("#8a5a2a")),.045,kt),Jt(Ui(.42)+.035,.075,.065,Ut)),(g==="mini"||g==="tutu"||g==="kilt")&&se(ci(Ui(.72)),Ge(Ut,.45),.012,kt),g==="tanga"){se(ci(.12+ut),Ve(Ut,Bt,.55),.014,0);let I=(j,ct,vt,rt)=>Math.max(rt,ct-Wi(j,vt),m+.02+Math.abs(j)*.6-(vt<0?.1:0)-ct),z=i.oc===i.uc?dt("#ff3f9c"):_t;se(I,z,.03,0),Xi(i.um,I,z,m,_,.044)}g==="schlag"&&se(ci(.14+ut),Ut,.03,kt)}let xp=It?Ct[1]-It-.05:9,vp=(g,x,_)=>_<=0?g+.035:Math.min(g,x-_),Wu=(g,x,_)=>{let A=F-.03-_*Vi(-.05,.3,x)*(1-Math.min(1,Math.abs(g)/(it*.75)));return It?A+Vi(-.02,.14,x)*Math.max(0,Ct[1]+It*.74-A):A},So=Math.max(m+p*.8,It?Ct[1]+It*.78:0),Xu=g=>we(()=>it*.45,g,.05,i.om===1?dt("#3a1c0c"):_t,So-.06,m+p*.78),Mi=(g,x,_,A)=>(I,z,j,ct,vt,rt)=>Math.max(vt,z-Wu(I,j,_)-2*yn(ct*9),Math.min(g,xp)-z-2*yn(ct*9),vp(ct,rt,x),A?A(I,z,j):-9),qs=Me(Ke-.04,Be+yt*.12-.12,Vi(.35,.9,u)),_p=(g,x)=>x-So,mr=.03,yp={fein:.3,shirt:.08,hawaii:.32,dirndl:.42,weste:.1,latz:.12,fummel:.4,retro:.34,suit:.4}[f]??0;if(f==="fein"){let g=Mi(qs,0,.3,_p);se(g,_t,mr,kt),Xi(i.om,g,_t,qs,F,mr),Xu(.17)}let li=Math.max(.17,It*1.03),ei=[Ct[0],Ct[1]+It*.02];if(f==="tri"){let g=(x,_,A,I,z)=>{let j=Math.abs(x)-ei[0],ct=_-ei[1];return Math.max(I+.02,z,-A+.02,Math.hypot(j*(1+Math.max(0,ct/li)*.55*yn(1-d*2.2)),ct)-li*1.02)};Wt(()=>ei[1]-li*.8,.06,.045,Ve(_t,bt,.2),0,lt),se(g,_t,.032,0),Xi(i.om||(i.oc===10?6:0),g,_t,ei[1]-li,ei[1]+li,.032)}if(f==="band"){let g=(x,_,A,I,z)=>Math.max(I+.02,z,Math.abs(_-ei[1])-Math.max(.17,It*.82));se(g,_t,.034,kt),Xi(i.om||(i.oc===10?6:0),g,_t,ei[1]-li,ei[1]+li,.034);for(let x of[1,-1])Wt(()=>ei[1]+x*(Math.max(.17,It*.82)-.02),.05,.06,Ve(_t,bt,.55),kt,lt)}if(f==="balk"){let g=(x,_,A,I,z)=>Math.max(I+.02,z,-A+.02,Math.hypot((Math.abs(x)-ei[0])*.92,_-ei[1])-li*1.05);Wt(()=>ei[1]-li*.55,.13,.045,_t,0,lt),se(g,_t,.036,0),Xi(i.om||(i.oc===10?6:0),g,_t,ei[1]-li,ei[1]+li,.036),we((x,_)=>it*.45,.08,.05,Ve(_t,bt,.3),ei[1]+li*.5,ei[1]-li*.55,0)}if(f==="retro"||f==="suit"){let g=f==="retro",x=(_,A,I,z,j,ct)=>{let vt=g?Ui(.5)-A:Me(m-.06+Math.max(0,Math.abs(_)-L*.5)*.55,Math.min(m-.07,jt[1]-oe-.06),Vi(.08,-.1,I))-A;return Math.max(z+.02,j,A-So+(I<0&&!g?Vi(0,-.2,I)*Math.min(.25,So-ti):0),vt)};Xu(g?.17:.12),se(x,_t,.032,g?kt:0),g&&!i.om&&se((_,A,I,...z)=>Math.max(x(_,A,I,...z),Math.sin(A*17)*.05),bt,.004,kt,!1),Xi(i.om,x,_t,m*.6,F,.032),g?Jt(Ui(.5)+.03,.06,.055,Ge(_t,.6)):se((_,A,I,...z)=>{let j=x(_,A,I,...z);return Math.max(j,-.035-j)},Ve(_t,bt,.7),.004,0,!1)}if(f==="shirt"){let g=Mi(qs,.34,.08);se(g,_t,mr,kt),Xi(i.om,g,_t,qs,F,mr)}if(f==="hawaii"&&se(Mi(Ke-.12,.4,.32),_t,.04,kt),f==="dirndl"){se(Mi(Ke-.02,.3,.42),bt,mr,kt);let g=Mi(Ke-.05,0,.4);se((x,_,A,I,z,j)=>Math.max(g(x,_,A,I,z,j),_-(It?Ct[1]+It*.5:m+p*.72)-(Math.abs(x)>it*.5?.3:0)),_t,.03,kt)}if(f==="smok"||f==="jack"){let g=f==="smok",x=Ve(Bt,_t,g&&i.oc<10?.16:.05),_=Mi(Ke-.15,.9,0),A=I=>.3*Vi(Be,F,I)*(1+d*.6);se(Mi(Ke-.13,.93,0),bt,mr,kt),se((I,z,j,...ct)=>Math.max(_(I,z,j,...ct),j>0?(g?.02:.05)+A(z)-Math.abs(I):-1),x,.045,g?kt:0),se((I,z,j,...ct)=>Math.max(_(I,z,j,...ct),j>0?Math.abs(Math.abs(I)-.09-A(z))-.055:9,Be+.12-z),g?Ve(_t,Bt,.15):Ge(x,2.2),.02,0)}if(f==="weste"){let g=Nt(dt("#ff7a12"));se(Mi(Ke-.05,.4,.1),bt,.02,kt);let x=Mi(Ke-.1,.08,.25);se(x,g,.05,kt);for(let _ of[m+p*.36,m+p*.62])Wt(()=>_,.12,.085+It*.07,dt("#e9f0f5"),1,lt);se((_,A,I,...z)=>Math.max(x(_,A,I,...z),Math.abs(_)-.02,-I),Ge(g,.4),.004,kt,!1)}if(f==="ringel"){let g=Mi(Ke-.12,.94,0);se(g,_t,.055,kt),i.om?Xi(i.om,g,_t,Ke,F,.055):se((x,_,A,I,z,j)=>Math.max(g(x,_,A,I,z,j),I>0?Math.sin(j*Dt*17)*.05:Math.sin(_*17)*.05),bt,.004,kt,!1),se((x,_,A,I,z)=>Math.max(z,Math.abs(_-F+.02)-.06,Math.hypot(x,A)-Pe*1.9),Ge(_t,.75),.05,kt)}if(f==="latz"){let g=Nt(Ve(dt("#2f5f9e"),Ut,.24)),x=Mi(Ke-.12,.36,.12);se(x,_t,.02,kt),Xi(i.om,x,_t,Ke,F,.02),se((I,z,j,ct)=>Math.max(ct,z-Math.max(Wi(I,j),j>0?Ke+u*.25:0,Ke+.05),.2+ut-z),g,.04,kt);let _=It?Math.max(F-p*.24,Ct[1]+It*.8):F-p*.24,A=Math.max(it*.62,It?Ct[0]+It*.4:0);se((I,z,j,ct,vt)=>Math.max(ct,vt,-j,Math.abs(I)-A,z-_,Ke-.05-z),g,.045,kt),we(()=>it*.45,.13,.1,Ge(g,.85),_-.08,Ke+.05),Jt(.26+ut,.1,.07,Ve(g,bt,.4));for(let I of[1,-1]){let z=X(I*it*.45,_-.04,.11);z&&J.sph(oi(z.p,z.n,[.055,.055,.03]),ie,{kd:1,s:10,wb:_e})}ye([[-1,.8],[-1,-.4],[-.6,-.9],[.6,-.9],[1,-.4],[1,.8]],[0,Me(Ke,_,.45)],.15,(I,z)=>X(I,z,.112),Ge(g,.72),{kd:kt})}if(f==="ritter"){let g=Mi(Ke-.08,.94,0);se(g,de,.05,1),Wt(x=>Ke+.04,.1,.075,ie,1,lt)}if(f==="fummel"){let g=Mi(qs-.03,.9,.4);se(g,_t,mr,kt),Gu(g,_t)}if(!y&&(v==="jeans"||v==="leder")&&Wt(g=>Wi(Math.sin(g)*.4,Math.cos(g)*.4)-.04,.1,.065,v==="leder"?Ye:Bt,0,ee,pr),v==="leder"&&!y&&f!=="smok"){we(()=>it*.42,.1,.075,dt("#8a5a2a"),Ke,Ke);let g=m+p*.62;$.push(()=>{let x=[[],[]];for(let _=0;_<=6;_++){let A=(_/6*2-1)*it*.42;for(let I of[0,1]){let z=X(A,g+.06-I*.12,.07);z&&x[I].push(z.p)}}x[0].length===7&&x[1].length===7&&J.sheet(x,dt("#8a5a2a"),{kd:kt,wb:_e})})}let ts=g=>(x,_,A,I)=>Math.max(I,_-g);if(K===0){se(ts(.27),bt,.02,kt),se((g,x,_,A)=>Math.max(A,x-.2-Math.max(0,-_)*.1),Se,.035,0),se(ts(.055),bt,.02,0);for(let g of[1,-1])for(let x=0;x<3;x++){let _=.13+x*.08,A=g*Me(E,Lt[0],_/Lt[2]),I=vt=>{let rt=Hn((gt,Tt,Zt)=>fi(M,Math.abs(gt),Tt,Zt),vt,.8,_,0,-1,0,.8);return rt&&[rt[0],rt[1]+.05,rt[2]]},z=I(A-.06),j=I(A),ct=I(A+.06);z&&j&&ct&&J.tube([z,j,ct],.017,bt,{s:5,n:3})}}if(K===1){let g=Math.max(.3,Math.min(.62,m*.62));se(ts(g),Se,.06,0),Jt(g-.02,.08,.09,Ve(Se,bt,.5),0),se(ts(.06),Ge(Se,.35),.02,0)}if(K===2){let g=Math.max(.34,m*.42);se(ts(g),bt,.03,kt),Jt(g-.05,.045,.05,Se),Jt(g-.13,.045,.05,Se),se((x,_,A,I)=>Math.max(I,Math.min(Math.abs(A-.2)-.045,Math.max(Math.abs(_-.2)-.035,A-.1)),.03-_),Ye,.025,0),se(ts(.06),Ye,.03,0)}if(K===3){se((g,x,_,A)=>Math.max(A,x-(.36-Vi(0,.12,_)*.17)),Se,.02,0);for(let g of[1,-1])J.tube([[g*E,.2,-.12],[g*E,.1,-.13],[g*E,.01,-.13]],[.06,.028,.032],Bt,{s:7,n:4})}if(K===4&&(se(ts(.33),Se,.03,0),se((g,x,_,A)=>Math.max(A,x-.5,.42-_),Ve(Se,bt,.85),.015,0),se(ts(.06),Bt,.02,0)),K===5)for(let g of[1,-1])for(let x=0;x<4;x++){let _=(x-1.4)*.34+.25,A=.06-x*.009;J.ball([g*(Lt[0]+Math.sin(_)*.16),A*.95,Lt[2]+Math.cos(_)*.15],[A,A,A*1.25],mt,{s:8,kd:Fe})}if(K===6&&se(ts(.24),Se,.025,0),K===7){se(ts(.3),Se,.05,kt);let g=Ve(Se,bt,.45);for(let x of[1,-1]){let _=[x*Lt[0],.24,Lt[2]-.02];J.ball([_[0],_[1]+.08,_[2]],[.17,.13,.15],g,{kd:kt});for(let A of[1,-1])J.tube([[_[0]+A*.07,_[1]+.12,_[2]],[_[0]+A*.09,_[1]+.3,_[2]-.05]],[.045,.05],g,{s:6,n:3,kd:kt}),J.ball([_[0]+A*.06,_[1]+.13,_[2]+.125],.025,Bt,{s:6})}}if(K===8){let g=Math.max(.32,Math.min(.6,m*.6));se((x,_,A,I)=>Math.max(I,_-g-Math.abs(Math.cos(Math.atan2(A,Math.abs(x)-E)))*.06),Ve(Ye,Se,.25),.045,0),Jt(g-.08,.06,.07,ie,1),se(ts(.05),Bt,.02,0)}if(n(4)&&we(()=>it*.62,.13,.12,Ye,It?Math.min(m+p*.45,Ct[1]-It*.75):m+p*.45,m+p*.5,0),Te&&se((g,x,_,A,I,z)=>Math.max(-A,g,.36-z,z-.93),(g,x,_)=>Ge(bt,.92+.08*Math.sin((g+x+_)*40)),.065,kt),Mn&&!e){let g=Lu(77),x=Ot.length/ln,_=[],A=Me(.1,.24,Mn),I=Ue===2?.085:Me(.2,Ue===0||Ue===3?.115:.095,Mn)*(o?1.35:1),z=o?110:200,j=[],ct=new Uint8Array(x);for(let rt of Ie)if(!ct[rt]){ct[rt]=1;let gt=rt*ln;Ot[gt+6]===0&&An(Ot[gt],Ot[gt+1],Ot[gt+2],Ot[gt+11],Ot[gt+12],Ot[gt+14])>.005&&_.push(rt)}for(let rt=_.length-1;rt>0;rt--){let gt=g()*(rt+1)|0;[_[rt],_[gt]]=[_[gt],_[rt]]}let vt=(rt,gt,Tt,Zt=.9)=>{let ft=(g()-.5)*1.5,wt=Ai([gt[0]*.25+ft*.8,-Zt+gt[1]*.2+Math.abs(ft)*.3,gt[2]*.25+(g()-.5)*.6]);J.tuft(rt,gt,wt,Tt*(.75+g()*.55),Tt*.27,Ge(mi,.75+g()*.5),_e)};for(let rt of _){if(j.length>=z)break;let gt=rt*ln,Tt=Ot[gt],Zt=Ot[gt+1],ft=Ot[gt+2],wt=!0;for(let $t of j)if(($t[0]-Tt)**2+($t[1]-Zt)**2+($t[2]-ft)**2<I*I){wt=!1;break}wt&&(j.push([Tt,Zt,ft]),vt([Tt,Zt,ft],[Ot[gt+3],Ot[gt+4],Ot[gt+5]],A*(Zt<m?.8:1)*(Ue===2?.55:1)))}if((Ue<2||Ue===3)&&Mn>.22&&f!=="tri"&&f!=="band"&&f!=="balk")for(let rt=-3;rt<4;rt++){let gt=rt*.065,Tt=Wu(gt,.4,yp),Zt=X(gt,Math.min(Tt,F-.05)+.015,.03);if(Zt){let ft=Ai([gt*2,1-g()*.7,.9]);J.tuft(Zt.p,Ai([gt,.55,1]),Ai([ft[0]+(g()-.5),ft[1]-.7,.3]),A*1.35,A*.32,Ge(mi,.8+g()*.4),_e)}}if((Ue===0||Ue===6||Ue===3)&&Mn>.15&&["fein","tri","band","balk","retro","suit"].includes(f))for(let[rt,gt]of[[1,tn],[-1,Y]]){let Tt=Ai([gt.E[0]-be[0],gt.E[1]-be[1],0]),Zt=[Tt[1],-Tt[0]],ft=Me(.16,Ue===6?.5:.3,Mn),wt=Ue===6?10:6;for(let $t=0;$t<wt;$t++){let Gt=.1+$t/wt*.16,Kt=$t%5<3?1:-1,xe=[rt*(be[0]+Tt[0]*Gt+Zt[0]*Qt*.7),be[1]+Tt[1]*Gt+Zt[1]*Qt*.7],Xe=Hn(ne,xe[0],xe[1],.9*Kt,0,0,-Kt,1.1);!Xe||ee(...Xe)<.01||J.tuft(Xe,Ai([rt*.2,-.3,Kt]),Ai([rt*(g()-.3)*.7,-1,Kt*.35]),ft*(.7+g()*.5),ft*.2,Ge(mi,.8+g()*.4),.2)}}}if(!e)for(let g of $)g();let wo=(g,x,_,A,I,z,j={})=>{let ct=c(j.n||44),vt=j.rows||6,rt=[],gt=[];for(let ft=0;ft<=ct;ft++){let wt=ft/ct*2*Qe;gt.push(ot(wt,g(wt),.05)||[Math.sin(wt)*Z,g(wt),Math.cos(wt)*st])}let Tt=gt.map(ft=>Math.hypot(ft[0],ft[2]));for(let ft=0;ft<vt;ft++){let wt=ft/(vt-1),$t=[];for(let Gt=0;Gt<=ct;Gt++){let Kt=Gt/ct*2*Qe,xe=Me(g(Kt),x,wt),Xe=ft?ot(Kt,xe,.05):null,an=Math.max(Tt[Gt]+_*Math.pow(wt,.8)/vt*1.6,Xe?Math.hypot(Xe[0],Xe[2]):0);ft&&(Tt[Gt]=an);let ve=an+I*Math.cos(Kt*A)*wt;$t.push([Math.sin(Kt)*ve,xe+(j.up||0)*wt*wt,Math.cos(Kt)*ve])}rt.push($t)}let Zt=(ft,wt,$t)=>Math.max(_e(ft,wt,$t)*.8,.25*yn((g(0)-wt)*2));if(j.col2)for(let ft=0;ft<vt-1;ft++)J.sheet([rt[ft],rt[ft+1]],j.col2(ft),{two:Ge(z,.35),wrap:1,kd:kt,wb:Zt,roh:ft<vt-2});else J.sheet(rt,z,{two:Ge(z,.35),wrap:1,kd:kt,wb:Zt});return rt},Cs=g=>Wi(Math.sin(g)*.4,Math.cos(g)*.4)-.03;if(!e){if(!y){if(v==="mini"){let g=i.um,x=g===1?dt("#e8a23a"):g===2?dt("#39ff5a"):Ut,_=g===2?dt("#ff2fd0"):bt,A=wo(Cs,Math.min(Ui(.62),m-.12),.5,8,.035,x,{rows:5,col2:g===5||g===2||g===4?I=>I%2?_:x:null});if(g===1||g===6||g===7||g===3)for(let I=1;I<5;I++)for(let z=I%2;z<A[0].length-1;z+=o?4:3){let j=A[I][z].map((vt,rt)=>(vt+A[I-1][z][rt])/2),ct=Ai([j[0],.15,j[2]]);J.sph(oi(Gi(j,ct,.008),ct,[.055,.055,.012]),g===1?dt("#3a1c0c"):g===3?ze:bt,{s:7,r:4,kd:kt,wb:.15})}}if(v==="kilt"){let g=Ve(Ut,Bt,.45),x=Ve(Ut,bt,.55);wo(Cs,Ui(.45),.42,14,.03,Ut,{rows:7,n:42,col2:_=>[Ut,g,Ut,x,Ut,g][_%6]})}if(v==="tutu")for(let g=0;g<3;g++)wo(x=>Cs(x)-.02+g*.01,m-.02-g*.09,.8-g*.17,9+g*2,.075,Ve(Ut,bt,.1+g*.25),{rows:4,n:36,up:.1});if(v==="schlag")for(let g of[1,-1]){let x=[],_=c(16);for(let A=0;A<4;A++){let I=A/3,z=Me(Math.max(.42,m*.5),.09,I),j=Me(Pt*1.2+.06,.37,I*I*.6+I*.4),ct=Me(Me(L,E,.6),E,I);x.push(Array.from({length:_+1},(vt,rt)=>{let gt=rt/_*2*Qe;return[g*ct+Math.sin(gt)*j,z,Math.cos(gt)*j*1.05+I*.05]}))}J.sheet(x,Ut,{wrap:1,two:Ge(Ut,.35),kd:kt})}if(v==="herz"&&Br(ci(Ui(.45)),o?8:14,.04,m*.5,Ke,0,(g,x,_,A)=>ye(W,[g,x],.075,(I,z)=>X(I,z,.062,_),Ut,{kd:kt,rot:(A%3-1)*.3})),v==="jeans"||v==="leder"){let g=ot(0,Cs(0)-.02,.06);g&&J.sph(He(g,[0,0,0],[.09,.065,.03]),ie,{kd:1,e:.4,s:12,wb:_e})}if(v==="leder")for(let g of[1,-1])ye(ht,[g*L*1.1,m-.02],.07,(x,_)=>X(x,_,.055),dt("#e8d9b0"),{kd:kt});if(v==="jogg"||v==="bshort"){let g=Cs(0)-.02;for(let x of[1,-1]){let _=ot(0,g,.09);_&&J.tube([[x*.02,_[1],_[2]],[x*.07,_[1]-.07,_[2]+.03],[x*.08,_[1]-.15,_[2]+.03]],.015,bt,{s:5,n:5,wb:.35})}}if(v==="bhose")for(let g of[1,-1]){let x=ot(g*Qe/2,Ke-.02,.05);if(x)for(let[_,A]of[[.16,.1],[.17,-.08],[.07,-.24],[0,-.2]])J.tube([x,[x[0]+g*_*.6,x[1]+A*.7+.02,x[2]+.05],[x[0]+g*_,x[1]+A,x[2]+.03]],[.028,.034,.02],Ve(Ut,bt,.35),{s:5,n:4,wb:.4})}}if(f==="tri"||f==="balk"){if(f==="tri")for(let x of[1,-1]){let _=[];for(let A=0;A<=4;A++){let I=A/4,z=X(x*Me(Ct[0],Pe*.9,I),Me(Ct[1]+li*.85,F-.05,I),.03);z&&_.push(z.p)}_.length>2&&J.tube(_,.026,Ve(_t,bt,.35),{s:6,n:8,wb:_e})}let g=X(0,Ct[1]-li*.3,.05);if(g&&(f==="tri"?J.torus(oi(g.p,[0,0,1]).multiply(He([0,0,0],[Qe/2,0,0])),.05,.018,ie,{kd:1,s:5,n:10,wb:.6}):[1,-1].map(x=>J.sph(He([x*.075,g.p[1],g.p[2]+.03],[0,0,x*.35],[.085,.055,.04]),Ve(_t,bt,.6),{s:8,wb:.6}))),f==="balk"||i.om===4)for(let x of[1,-1])for(let _=0;_<(o?6:10);_++){let A=Qe+(_+.5)/(o?6:10)*Qe,I=x*ei[0]+Math.cos(A)*li*.98,z=ei[1]+Math.sin(A)*li*.98,j=X(I,z,.03);!j||j.n[2]<.1&&j.p[2]<0||(f==="balk"?J.sph(oi(j.p,j.n,[.06,.06,.04]),Ve(_t,bt,.6),{s:7,r:4,kd:kt,wb:_e}):J.tube([j.p,[j.p[0],j.p[1]-.14,j.p[2]+.02]],[.02,.026],Ve(_t,bt,.55),{s:5,n:2,kd:kt,wb:.6}))}}if(f==="suit"){let g=It>.2?m+p*.3:m+p*.6;if(!i.om){let x=_=>(A,I)=>X(A,I,.04+_);ye($e,[0,g],.15,x(0),bt,{kd:kt});for(let _ of[0,Qe/2])ye([[-1,-.28],[1,-.28],[1,.28],[-1,.28]],[0,g],.105,x(.006+_*.002),i.oc===0?Bt:dt("#ff8a12"),{kd:kt,rot:_})}}if(f==="retro")for(let g=0;g<3;g++){let x=X(0,Me(F-.42,Be+.1,g/2),.045);x&&J.sph(oi(x.p,x.n,[.055,.055,.025]),Ve(_t,bt,.75),{s:9,wb:_e})}if(f==="shirt"&&!i.om&&It>.22)Br(Mi(qs,.34,.08),o?6:11,.05,qs,F,0,(g,x,_)=>{let A=z=>(j,ct)=>X(j,ct,.045+z,_);ye([[.2,-.35],[.62,-.35],[.62,.3],[.2,.3]],[g,x],.1,A(0),bt,{kd:kt}),ye([[-.55,-.6],[.35,-.6],[.35,.45],[-.55,.45]],[g,x],.1,A(.005),ze,{kd:kt}),ye(ge(8),[g-.1*.1,x+.1*.45],.1*.55,A(.01),bt,{kd:kt,sy:.5})});else if((f==="shirt"||f==="fein")&&!i.om){let g=It?Ct[1]:m+p*.6,x=_=>(A,I)=>X(A,I,.056+_);if(f==="shirt"){let _=.18+It*.12;ye($e,[0,g],_,x(0),Ve(_t,i.oc===9?Bt:bt,.88),{kd:kt}),ye([[-.55,-.6],[.35,-.6],[.35,.45],[-.55,.45]],[0,g],_*.95,x(.009),ze,{kd:kt}),ye(ge(10),[-.09*_,g+_*.45],_*.5,x(.014),bt,{kd:kt,sy:.5}),ye([[0,-.35],[.32,-.35],[.32,.3],[0,.3]],[_*.33,g-_*.03],_*.95,x(.006),ze,{kd:kt})}else if(It<.1)for(let[_,A,I]of[[.16,.02,.06],[-.1,-.16,.045],[.02,-.28,.05]])ye(ge(9,z=>.8+.25*Math.sin(z*3)),[_,g+A],I,x(0),dt("#b5651d"),{kd:kt})}if(f==="hawaii"){Br(Mi(Ke-.12,.4,.32),o?9:18,.06,Ke-.05,F-.12,0,(g,x,_,A)=>{ye(S,[g,x],.115,(I,z)=>X(I,z,.05,_),[bt,dt("#ffd23e"),Ve(_t,Bt,.55)][A%3],{kd:kt,rot:A}),ye(ge(7),[g,x],.035,(I,z)=>X(I,z,.056,_),dt("#ff7a1a"),{kd:kt})});for(let g=0;g<4;g++){let x=X(0,Me(F-p*.32,Ke,g/3.2),.05);x&&J.sph(oi(x.p,x.n,[.03,.03,.015]),bt,{s:7,wb:_e})}}if(f==="dirndl"){let g=It?Ct[1]-It*.3:m+p*.6;for(let _=0;_<4;_++){let A=Me(g,Ke+.06,_/3.4),I=(rt,gt)=>X(rt,gt,.08),z=I(-.09,A),j=I(.09,A-.07),ct=I(.09,A),vt=I(-.09,A-.07);z&&j&&ct&&vt&&(J.tube([z.p,j.p],.016,bt,{s:5,n:2,wb:_e}),J.tube([ct.p,vt.p],.016,bt,{s:5,n:2,wb:_e}))}v!=="mini"&&v!=="tutu"&&v!=="kilt"&&wo(Cs,Ui(.5),.5,10,.045,Ve(_t,Bt,.15),{rows:5});let x=[];for(let _=0;_<5;_++){let A=_/4,I=[];for(let z=0;z<=8;z++){let j=(z/8-.5)*Me(.5,.85,A)*Math.max(.8,Z*1.7),ct=Me(Cs(0)+.01,Ui(.6),A),vt=ot(Math.atan2(j,.5),ct,.12+.13*A)||[j,ct,.4+A*.2];I.push([vt[0],ct,Math.max(vt[2]+.012*Math.sin(z*2)*A,x[_-1]?x[_-1][z][2]:-9)])}x.push(I)}J.sheet(x,bt,{two:Ge(bt,.7),kd:kt,wb:.25});for(let _ of[-1,1])J.sph(He([_*.1,Cs(0),(ot(0,Cs(0),.12)||[0,0,.5])[2]],[0,0,_*.4],[.1,.055,.04]),bt,{s:8,wb:_e})}if(f==="smok"){let g=X(0,F-.1,.07)||{p:[0,F-.1,.3]};for(let x of[1,-1])J.sph(He([x*.1,g.p[1],g.p[2]+.02],[0,0,x*.15],[.12,.085,.05]),_t,{s:10});J.ball([0,g.p[1],g.p[2]+.04],.045,Ge(_t,.6),{s:8});for(let x=0;x<3;x++){let _=X(0,Me(F-.32,Be+.05,x/2),.045);_&&J.sph(oi(_.p,_.n,[.028,.028,.015]),Bt,{s:7,wb:_e})}}if(f==="jack")for(let g of[1,-1])for(let x=0;x<4;x++){let _=Hn(ee,g*it*(.45+x*.13),F+.4,-.02,0,-1,0,1.2);_&&J.tube([_,[_[0],_[1]+.15,_[2]]],[.05,.004],de,{kd:1,s:6,n:2})}if(f==="ritter")for(let g of[1,-1]){let x=[g*(be[0]+.02),be[1]+.03,0];J.sph(He(x,[0,0,-g*.5],[.27+l*.1,.2+l*.08,.27+l*.1]),de,{kd:1,ang:1.75}),J.torus(He([x[0]+g*.02,x[1]-.02,0],[0,0,-g*.5]),.265+l*.1,.025,ie,{kd:1,s:6,n:16})}if(["fein","tri","band","balk","shirt","fummel"].includes(f)){let g=Be-yt*.3,x=X(0,g,0);x&&g>Wi(0,.5)+.06&&(f==="tri"||f==="band"||f==="balk"||g<qs-.03)&&J.sph(oi(x.p,x.n,[.035,.045,.012]),Ge(mt,.4),{s:8,wb:_e})}if(n(0)){let g=F-.5-d*.1,x=[],_=o?6:10;for(let I=0;I<=_;I++){let z=I/_,j=X(Pe*1.35*(1-z),Me(F-.02,g,Math.pow(z,1.5)),.1);j&&x.push(j.p)}for(let I of[1,-1])x.forEach((z,j)=>{I<0&&j===x.length-1||J.sph(He([I*z[0],z[1],z[2]],[0,0,I*(j%2?.9:-.5)],[.072,.05,.045]),ie,{kd:1,s:7,r:4,wb:_e})});let A=x[x.length-1];A&&(J.sph(He([0,A[1]-.13,A[2]+.03],[-.1,0,0],[.15,.15,.04]),ie,{kd:1,s:14,wb:_e}),J.sph(He([0,A[1]-.13,A[2]+.065],[-.1,0,0],[.06,.085,.025]),dt("#ff2f5a"),{s:8,wb:_e}))}if(n(3)){let g=["fein","tri","band","balk","retro","suit","shirt","weste","latz","dirndl"].includes(f),x=g&&f!=="shirt"&&f!=="weste"&&f!=="dirndl"&&f!=="latz",_=x?[Me(be[0],Y.E[0],.62),Me(be[1],Y.E[1],.62)]:Te?null:[Y.H[0],Y.H[1]];if(_&&!(Te&&!x)){let A=z=>(j,ct)=>{let vt=Hn(ne,-_[0]+j,_[1]+ct,2.6,0,0,-1,2.9);if(!vt)return null;let rt=ds(ne,vt);return{p:Gi(vt,rt,.012+z),n:rt}},I=x?Math.min(.13,Qt*.95):.1;ye(W,[0,0],I,A(0),dt("#d4122e")),ye([[-1,-.18],[1,-.18],[1,.18],[-1,.18]],[0,.1*I],I*.8,A(.007),dt("#ffe9a8"),{rot:.25})}}if(n(4)){let g=-nt(m+p*.6),x=[0,m+p*.62,Math.min(g-.36,jt[1]+oe>m+p*.4?jt[2]-oe*.6:9)],_=dt("#a0602a"),A=He(x,[-.08,0,0],1.12);J.lathe(A,[[0,-.45],[.26,-.45,Ge(_,.8)],[.3,-.34,_],[.315,-.33,de,1],[.345,-.2,de,1],[.335,-.19,_],[.37,0,_],[.335,.19,_],[.345,.2,de,1],[.315,.33,de,1],[.3,.34,_],[.26,.45,_],[0,.45,Ge(_,.7)]],_,{s:c(20)}),J.tube([[x[0]+.12,x[1]-.4,x[2]+.1],[it+.12,x[1]-.3,0],[it*.7,m+p*.5,nt(m+p*.5)+.14]],.03,Bt,{s:6,n:10})}if(n(5)){let g=-nt(m+p*.75)-.02;for(let x of[1,-1])for(let _=0;_<5;_++){let A=.95-_*.36,I=.62-_*.055;J.sph(He([x*(.14+Math.cos(A)*I*.95),m+p*.76+Math.sin(A)*I*.95,g-.1+_*.018],[0,x*.25,x*A],[I*.62,.125,.05]),Ve(bt,dt("#bfe4ff"),_*.13),{s:10,r:7,wb:.35})}}if(n(6)){let g=Math.min(-nt(m+.15),jt[2]-oe*.55),x=m+p*.16,_=[[0,x,g+.05],[-.2,x-.12,g-.3],[-.6,x+.02,g-.42],[-.95,x+.42,g-.3],[-.85,x+.78,g-.2]],A=dt("#c21a2c");J.tube(_,[.075,.065,.055,.045,.035],A,{s:8,n:18,wb:.3}),J.lathe(He([-.83,x+.74,g-.19],[0,0,.25],[1,1,.45]),[[0,-.06],[.17,-.02],[.09,.1],[0,.26]],A,{s:10,wb:.4})}if(n(8)){let g=m+p*.24,x=[],_=c(28);for(let z=0;z<_;z++){let j=z/_*2*Qe;x.push(ot(j,g,.12)||[Math.sin(j)*.5,g,Math.cos(j)*.4])}J.tube(x,.17,bt,{closed:!0,n:_,s:c(9),cf:z=>Math.floor(z*12)%2?dt("#e8202e"):bt,wb:.2});let A=x[0][2]+.08,I=dt("#ffd21e");J.tube([[0,g+.05,A],[0,g+.28,A+.09],[0,g+.38,A+.12]],[.1,.075,.1],I,{s:8,n:7,wb:.25}),J.sph(He([0,g+.37,A+.25],[.2,0,0],[.075,.035,.09]),dt("#ff7a1a"),{s:8,wb:.25});for(let z of[1,-1])J.ball([z*.055,g+.43,A+.2],.026,Bt,{s:6,wb:.25})}if(Yt){let g=tn.H,x=He([g[0]+.02,g[1]+.1,g[2]+.1+Ae*.4],[.1,0,-.12],1.1);J.lathe(x,[[0,-.24],[.2,-.24],[.215,-.2,Ve(ze,bt,.5)],[.19,-.17,ze],[.2,.18,ze],[.215,.2,bt],[.23,.24,bt],[0,.3,bt]],ze,{s:c(16)});for(let _ of[[-.1,.27,.08],[.1,.28,.05],[0,.3,-.09],[.02,.3,.02]])J.sph(x.clone().multiply(He(_,[0,0,0],.11)),bt,{s:8});J.tube([[.19,.13,.02],[.36,.1,.02],[.36,-.12,.02],[.19,-.15,.02]],.035,Ve(ze,bt,.45),{m:x,s:7,n:12}),J.sph(x.clone().multiply(He([.12,.13,.17],[0,0,0],[.035,.1,.03])),bt,{s:7})}if(n(11)){let g=[],_=-nt(m+p*.8)-.04,A=i.oc===i.uc||i.oc===9?dt("#d4122e"):_t,I=Math.max(.12,m*.35);for(let j=0;j<7;j++){let ct=j/6,vt=[];for(let rt=0;rt<=12;rt++){let gt=rt/12*2-1,Tt=-gt*Me(it*.95,it*1.15+.45,ct),Zt=Me(F-.08,I,ct),ft=Hn(ee,Tt,Zt,-2.4,0,0,1,2.4),wt=Math.min(ft?ft[2]-.15-.15*h:9,_-ct*.34-.02+Math.cos(gt*9)*.06*ct+gt*gt*.12*(1-ct));j&&(wt=Math.min(wt,g[j-1][rt][2]+.05)),vt.push([Tt,Zt+gt*gt*.05,wt])}g.push(vt)}J.sheet(g,A,{two:Ge(A,.6),kd:kt,wb:(j,ct)=>.5*yn((F-ct)/(F-I))});let z=[];for(let j=0;j<=8;j++){let ct=ot(-1.9+j/8*3.8,F-.1,.07,lt);ct&&z.push(ct)}z.length>4&&J.tube(z,.055,A,{s:7,n:12,kd:kt})}}let Mp=J.p.length/3,O=G,Gn=i.au,Ni=(g,x={})=>{let _=O*(x.r||.27),A=x.p||P(g*(x.x??.37),x.y??.14),I=x.out??-.25,z=x.c||Gi(A.p,[A.n[0]*.5,A.n[1]*.3,1],_*I),j=x.i||dt("#4a7a2a"),ct=x.dx||0,vt=x.dy??-.05,rt=(...wt)=>new Fn().setFromUnitVectors(qn(0,1,0),qn(...wt).normalize());J.sph(He(z,[0,0,0],_),x.w||dt("#fbf7ef"),{s:c(18),r:c(9),kd:x.kd||0});let gt=(wt,$t,Gt,Kt=0)=>J.sph(Zc().compose(qn(...z),rt(ct,vt,1),qn(_*$t,_*$t,_*$t)),Gt,{ang:wt,s:c(18),r:2,kd:Kt}),Tt=x.ia||.62;x.kd?gt(.42,1.03,dt("#fff2a0"),2):(gt(Tt,1.025,Ge(j,.55)),gt(Tt*.82,1.035,j),gt(Tt*.48,1.05,Bt),J.ball([z[0]+_*(ct*.7+.2),z[1]+_*(vt*.7+.3),z[2]+_*.93],_*.1,[1.2,1.2,1.2],{s:6}));let Zt=(wt,$t,Gt)=>J.sph(Zc().compose(qn(...z),rt(...wt),qn(_*1.1,_*1.1,_*1.1)),Gt,{ang:$t,s:c(18),r:c(6),kd:x.lc?0:Fe}),ft=x.lid??1;return ft&&Zt([-g*(x.til??.38),1,-.1+(ft-1)*.8],1.42,x.lc||fn),x.low&&Zt([0,-1,-.02],1.25,x.lc||fn),{c:z,er:_}};if(Gn===0)for(let g of[1,-1])Ni(g,{i:dt("#c2421a"),til:.55,lid:1.08});if(Gn===1)for(let g of[1,-1])Ni(g,{r:.31,dx:-g*.72,dy:g*.12,i:dt("#2b8fd0"),ia:.45,lid:.85,til:0});if(Gn===2){Ni(-1,{til:.45,i:dt("#3f8f4a")});let g=P(.38,.12,-.05*O);J.sph(oi(g.p,g.n,[O*.36,O*.36,O*.13]),dt("#6a2a8a"),{s:c(14)}),Ni(1,{r:.24,out:.12,til:-.15,lid:1.45,low:1,lc:dt("#8c3fa8"),i:dt("#3f8f4a")})}if(Gn===3&&Ni(1,{x:0,y:.2,r:.42,til:0,i:dt("#d8a01a"),out:-.3}),Gn===4)for(let g of[1,-1])Ni(g,{r:.4,x:.42,y:.2,out:.25,lid:.62,til:0,ia:.36,dx:g*.12,i:dt("#6a4a2a")});if(Gn===5)for(let g of[1,-1])Ni(g,{w:dt("#ff1a24"),kd:2,til:.6,lid:1.15,r:.28});if(Gn===6)for(let g of[1,-1]){let x=Ni(g,{r:.3,til:-.12,lid:1.5,i:dt("#2f6fd0"),lc:dt("#5a48c8"),dx:.15});for(let _=0;_<4;_++){let A=.35+_*.42;J.tube([[x.c[0]+g*Math.cos(A)*x.er*.75,x.c[1]+x.er*.28,x.c[2]+x.er*.95],[x.c[0]+g*Math.cos(A)*x.er*1.25,x.c[1]+x.er*.62,x.c[2]+x.er*1.25]],[.02*w,.006],Bt,{s:4,n:2})}}if(Gn===7)for(let g of[1,-1]){let x=P(g*.34,.3,-.08),_=[x.p[0]+g*O*.22,x.p[1]+O*.78,x.p[2]+O*.35];J.tube([x.p,[x.p[0]+g*O*.02,x.p[1]+O*.3,x.p[2]+O*.4],_],[O*.13,O*.09,O*.1],mt,{kd:Fe,s:9,n:9}),Ni(g,{c:_,r:.27,lid:.8,til:.1*g,dx:g*.2,dy:-.1,i:dt("#8f4fc0"),ia:.5})}if(Gn===8)for(let g of[1,-1]){Ni(g,{r:.29,w:dt("#ff9a94"),til:-.3,lid:1.3,low:1,i:dt("#7a5a3a"),ia:.45});let x=P(g*.4,-.14,-.02);J.sph(oi(x.p,x.n,[O*.24,O*.1,O*.07]),Ve(mt,dt("#7a3a8a"),.5),{s:10})}if(Gn===9)for(let g of[1,-1]){let x=O*.17,_=P(g*.38,.14,.03).p;for(let A of[1,-1])J.tube([[_[0]-x,_[1]-x*A,_[2]],[_[0],_[1],_[2]+.04],[_[0]+x,_[1]+x*A,_[2]]],O*.055,Bt,{s:7,n:5})}if(Gn===10){Ni(-1,{til:.5,i:dt("#2b8fd0")});let g=P(.38,.13,.05);J.sph(oi(g.p,g.n,[O*.3,O*.29,O*.1]),Bt,{s:c(16)});let x=[];for(let _=0;_<16;_++){let A=_/16*2*Qe,I=ot(A,q+at*(.22-.22*Math.sin(A)),.02,xt);I&&x.push(I)}x.length>12&&J.tube(x,.03*w,Bt,{closed:!0,s:5,n:c(26)})}if(Gn===11&&(Ni(-1,{r:.4,lid:.65,til:0,ia:.4,i:dt("#3f9f6a"),x:.36,y:.18}),Ni(1,{r:.19,lid:1.1,til:.4,ia:.7,i:dt("#3f9f6a")})),n(9)){let g=[];for(let x of[1,-1]){let _=P(x*.36,.13,O*(Gn===4||Gn===11?.5:.22)),A=[x*O*.36,_.p[1],Math.max(_.p[2],V[2]+et*1.02)];J.sph(He(A,[0,x*.12,0],[O*.34,O*.21,O*.05]),dt("#0a0a12"),{e:.45,s:c(18)}),J.sph(He([A[0]-O*.1,A[1]+O*.08,A[2]+O*.045],[0,0,-.6],[O*.12,O*.02,O*.012]),[1,1,1],{s:6}),g.push(A),J.tube([[A[0]+x*O*.3,A[1]+O*.08,A[2]-O*.02],[x*U*1.04,A[1]+O*.1,A[2]-O*.35],[x*U*1.04,A[1]+O*.08,V[2]]],O*.035,Bt,{s:5,n:6})}J.tube([g[1],[0,g[0][1]+O*.06,g[0][2]+.02],g[0]],O*.04,Bt,{s:6,n:5})}let gr=i.bu,xr=(g,x,_)=>{let A=Gn===7?-.12:Gn===4||Gn===3||Gn===11&&g<0?.2:0;J.tube(x.map(I=>P(g*I[0],Math.min(.86,I[1]+A),O*.09).p),_.map(I=>I*O),Ge(pt,.75),{s:c(8),n:c(9),kd:kt})};if(gr&&Gn===3&&gr!==2)xr(1,[[-.42,.72],[0,.8],[.42,.72]],[.05,.1,.05]);else if(gr===1)for(let g of[1,-1])xr(g,[[.08,.32],[.36,.47],[.68,.62]],[.095,.1,.03]);else if(gr===2)xr(1,[[-.7,.4],[-.36,.54],[0,.4],[.36,.54],[.7,.4]],[.05,.11,.1,.11,.05]);else if(gr===3)for(let g of[1,-1]){xr(g,[[.12,.42],[.38,.52],[.7,.5]],[.12,.15,.1]);for(let x=0;x<5;x++){let _=P(g*(.2+x*.12),.55,O*.1).p;J.tube([_,[_[0]+g*O*(.02+x*.02),_[1]+O*.16,_[2]+O*.08]],[O*.07,O*.006],Ge(pt,.85),{s:5,n:2,kd:kt})}}else if(gr===4)for(let g of[1,-1])xr(g,[[.14,.52],[.4,.76],[.72,.55]],[.03,.035,.012]);else gr===5&&(xr(-1,[[.12,.36],[.4,.4],[.7,.38]],[.07,.08,.03]),xr(1,[[.12,.55],[.4,.8],[.72,.62]],[.07,.08,.03]));let Ci=i.na,bp=Me(.55,1.75,s("ng")),qu=P(0,Gn===3?-.24:-.13).p,rn=O*.19*bp,ps=Ve(mt,dt("#e0342a"),Fe?0:.28),dn=(g,x,_)=>[g*rn,qu[1]+x*rn,qu[2]+_*rn],ms=(g,x,_)=>[g*rn,x*rn,_*rn],Rs=Fe;if(Ci===0&&J.ball(dn(0,0,.35),ms(.85,.7,.8),ps,{kd:Rs}),Ci===1){J.ball(dn(0,0,.5),ms(1.25,1.05,1.15),ps,{s:c(14),kd:Rs});for(let g of[1,-1])J.ball(dn(g*.95,-.25,.25),rn*.62,ps,{s:10,kd:Rs})}if(Ci===2){let g=dt("#e0203a");J.ball(dn(0,-.1,.6),ms(1.35,1.2,1.25),g,{s:c(14)});for(let[x,_,A,I]of[[.9,-.3,.4,.7],[-.9,-.25,.45,.65],[.5,.6,1.2,.35],[-.45,.2,1.6,.3],[.3,-.7,1.3,.4]])J.ball(dn(x,_,A),I*rn,Ve(g,dt("#8a1a5a"),I<.5?.45:.12),{s:8})}if(Ci===3&&J.tube([dn(0,.3,-.3),dn(0,-3.2*.1,3.2*.5),dn(3.2*.12,-3.2*.62,3.2*.72),dn(3.2*.32,-3.2*.72,3.2*1.05),dn(3.2*.36,-3.2*.38,3.2*1.25)],[rn*1.05,rn*.85,rn*.66,rn*.56,rn*.62],ps,{s:c(12),n:c(20),kd:Rs,wb:.12,cf:x=>Ge(ps,Math.sin(x*70)>.3?.78:1)}),Ci===4){let g=oi(dn(0,0,.2),[0,.12,1]);J.lathe(g.clone().multiply(He([0,0,0],[Qe/2,0,0])),[[rn*1.05,-rn*.6],[rn*1.12,rn*.35],[rn*1.2,rn*.5],[rn*1.1,rn*.68],[0,rn*.62]],Ve(ps,dt("#ff8fa8"),.5),{s:c(16),kd:Rs});for(let x of[1,-1])J.sph(g.clone().multiply(He([x*rn*.42,0,rn*.64],[0,0,0],ms(.2,.36,.08))),dt("#4a1220"),{s:9})}if(Ci===5&&(J.tube([dn(0,.9,-.2),dn(0,.4,1.3),dn(0,-.4,1.9),dn(0,-1.3,1.6)],[rn*.5,rn*.75,rn*.55,rn*.12],ps,{s:c(10),n:c(10),kd:Rs}),J.ball(dn(.45,.35,1.55),rn*.26,dt("#5a7a2a"),{s:8})),Ci===6&&J.ball(dn(0,0,.6),rn*1.35,dt("#ff1428"),{s:c(16)}),Ci===7&&(J.tube([dn(0,0,-.2),dn(0,.4,2.6),dn(.3,.5,4.6)],[rn*.62,rn*.42,rn*.36],ps,{s:c(10),n:c(9),kd:Rs}),J.tube([dn(.3,.6,4.2),dn(.4,1.5,4.3)],rn*.13,dt("#6a4a22"),{s:5,n:3,kd:.4}),J.sph(He(dn(.65,1.6,4.3),[0,0,.5],ms(.75,.16,.45)),dt("#58c83f"),{s:9,kd:.4})),Ci===8&&(J.ball(dn(.12,.4,.2),ms(.5,.9,.6),ps,{kd:Rs,rot:[0,0,.35]}),J.ball(dn(0,-.25,.4),ms(1.45,.62,.7),ps,{kd:Rs,rot:[0,0,-.12]}),J.sph(He(dn(.1,.42,.68),[-.2,0,-.15],ms(1.15,.3,.16)),dt("#f0cfa0"),{e:.5,s:10,kd:kt})),Ci===9){let g=dt("#ff9a1a");J.sph(He(dn(0,.1,.6),[.28,0,0],ms(1.35,.55,1.9)),g,{s:c(14)}),J.sph(He(dn(0,-.35,.4),[.45,0,0],ms(1.1,.35,1.4)),Ge(g,.7),{s:c(12)});for(let x of[1,-1])J.ball(dn(x*.4,.45,1.3),rn*.1,Ge(g,.25),{s:6})}As=nn===3||nn===4?.055*w:0;let gi=i.mo,xn=(ke===7?-.5:-.52)+(Ci===3||Ci===5?-.06:0)-(Ci>0&&s("ng")>.6&&Ci<3?.05:0),Qc=Ve(mt,dt("#a81e34"),Fe?.25:.55),Yu=dt("#2c0610"),un=(g,x,_)=>P(g,x,_*O).p,Fa=(g,x,_,A)=>{let I=c(14),z=rt=>{let gt=Math.sqrt(Math.max(0,1-rt*rt)),Tt=xn+A*rt*rt;return[rt*g,Tt+x*gt,Tt-_*gt]},j=Array.from({length:I+1},(rt,gt)=>z(gt/I*2-1)),ct=[];for(let rt=0;rt<=4;rt++)ct.push(j.map(gt=>P(gt[0],Me(gt[1],gt[2],rt/4),.012).p));J.sheet(ct,Yu);let vt=[];for(let rt=0;rt<=I;rt++)vt.push(P(j[rt][0],j[rt][1],.02).p);for(let rt=I-1;rt>0;rt--)vt.push(P(j[rt][0],j[rt][2],.02).p);return J.tube(vt,O*.045,Qc,{closed:!0,n:c(30),s:c(6)}),z},Vr=(g,x,_,A,I,z=0)=>{let j=P(g,x,O*.025);J.sph(oi(j.p,[j.n[0],j.n[1]*.3,j.n[2]],[O*_,O*A,O*.045]),I,{e:.5,s:8,r:5,kd:z})},vr=dt("#fff6dc"),Zu=(g,x,_,A)=>{let I=P(g,x,O*.03).p;J.tube([I,[I[0],I[1]-_*O*(A?-1:1),I[2]+O*.05]],[O*.06,O*.006],vr,{s:7,n:3})};if(gi<3||gi===9){let g=Fa(.5,.1,.17,.17);for(let x=0;x<6;x++){let _=g((x-2.5)/3.1),A=gi===9||gi===1&&x===3;if(gi===2&&(x===2||x===3))continue;let I=(_[1]+_[2])/2,z=(_[1]-_[2])*.25*(at/O);Vr(_[0],Me(_[1],I,.5),.072,z,A?ie:gi===2&&x===4?dt("#d8c070"):vr,A?1:0),(gi!==2||x===1||x===4)&&Vr(_[0],Me(_[2],I,.5),.068,z*.92,gi===9?ie:vr,gi===9?1:0)}if(gi===9){let x=g(.16);J.sph(oi(un(x[0],x[1]-.05,.08),[0,0,1],O*.03),dt("#7af0ff"),{kd:2,s:6})}}if(gi===3){Fa(.36,.05,.08,.1);for(let g of[1,-1])Vr(g*.105,xn-.1,.095,.17,vr)}if(gi===4){let g=dt("#ff1f4a");J.tube([un(-.4,xn,0),un(0,xn-.02,.02),un(.4,xn,0)],O*.05,Yu,{s:6,n:c(9)}),J.tube([un(-.42,xn+.01,.02),un(-.18,xn+.12,.08),un(0,xn+.07,.09),un(.18,xn+.12,.08),un(.42,xn+.01,.02)],[O*.03,O*.12,O*.1,O*.12,O*.03],g,{s:c(9),n:c(14)}),J.tube([un(-.42,xn,.02),un(-.2,xn-.12,.08),un(0,xn-.15,.1),un(.2,xn-.12,.08),un(.42,xn,.02)],[O*.03,O*.13,O*.15,O*.13,O*.03],g,{s:c(9),n:c(14)})}if(gi===5){let g=Fa(.42,.07,.16,.12);for(let _=0;_<4;_++){let A=g((_-1.5)/2.6);Vr(A[0],A[1]-.05,.075,.06,vr)}let x=P(.08,xn-.08,.02).p;J.tube([[x[0],x[1],x[2]-.05],[x[0]+O*.02,x[1]-O*.08,x[2]+O*.18],[x[0]+O*.06,x[1]-O*.34,x[2]+O*.22],[x[0]+O*.08,x[1]-O*.52,x[2]+O*.17]],[O*.13,O*.15,O*.16,O*.12],dt("#ff5a78"),{s:c(10),n:c(12),fl:.45,wb:(_,A)=>.6*yn((x[1]-A)/(O*.5))})}if(gi===6){let g=Fa(.52,.1,.18,.15);for(let x=0;x<6;x++){let _=g((x-2.5)/3);if(Zu(_[0],_[1]-.01,x===1||x===4?.24:.13),x<5){let A=g((x-2)/3);Zu(A[0],A[2]+.01,.12,1)}}}if(gi===7&&(J.tube([un(-.32,xn-.12,.02),un(-.14,xn,.04),un(.14,xn,.04),un(.32,xn-.12,.02)],[O*.03,O*.055,O*.055,O*.03],Ge(Qc,.55),{s:7,n:c(12)}),J.tube([un(-.2,xn-.1,.03),un(0,xn-.13,.09),un(.2,xn-.1,.03)],[O*.03,O*.08,O*.03],Qc,{s:7,n:c(9)})),gi===8){let g=Fa(.38,.17,.3,0);for(let _=0;_<4;_++){let A=g((_-1.5)/2.7);Vr(A[0],A[1]-.05,.08,.07,vr)}for(let _=0;_<3;_++){let A=g((_-1)/2.7);Vr(A[0],A[2]+.05,.07,.055,vr)}let x=P(0,xn-.16,.01);J.sph(oi(x.p,x.n,[O*.2,O*.09,O*.05]),dt("#ff5a78"),{s:10})}if(As=0,n(1)){let g=un(.24,xn-.02,nn===3||nn===4?.08:0),x=_=>[g[0]+.55*_*O,g[1]-.12*_*O,g[2]+.83*_*O];J.tube([x(0),x(.62)],O*.075,dt("#6a3a1a"),{s:c(9),n:3}),J.tube([x(.2),x(.28)],O*.082,ie,{s:c(9),n:2,kd:1}),J.tube([x(.63),x(.7)],[O*.077,O*.06],dt("#ff6a1a"),{s:c(9),n:2,kd:2});for(let _=0;_<3;_++){let A=x(.76+_*.05);J.ball([A[0]+Math.sin(_*2)*.04,A[1]+O*(.12+_*.16),A[2]],O*(.05+_*.025),dt("#b9b4c8"),{s:7,kd:kt})}}let _r=i.oh,Sp=Ve(mt,dt("#d0506a"),Fe?0:.35);for(let g of[1,-1]){let x=Hn(xt,g*U*1.8,q+at*.05,V[2]-et*.08,-g,0,0,U*2)||[g*U,q,V[2]],_=(A,I,z)=>{let j=[x[0]+g*O*A[0],x[1]+O*A[1],x[2]+O*A[2]];J.sph(He(j,z,I.map(ct=>ct*O)),mt,{kd:Fe,s:c(12)}),J.sph(He([j[0],j[1],j[2]+O*I[2]*.62],z,[I[0]*.62*O,I[1]*.66*O,I[2]*.6*O]),Sp,{kd:Fe,s:c(10)})};if(_r===0&&_([.07,0,0],[.16,.22,.08],[0,-g*.35,-g*.15]),_r===1&&_([.28,.06,0],[.36,.42,.08],[0,-g*.25,-g*.1]),_r===3&&_([.12,.42,0],[.2,.3,.07],[.35,-g*.2,-g*.65]),_r===4&&_([.12,.72,-.05],[.17,.56,.09],[0,-g*.2,-g*.38]),_r===2){let A=[x[0]-g*O*.02,x[1],x[2]],I=[x[0]+g*O*.72,x[1]+O*.34,x[2]-O*.15];J.tube([A,[Me(A[0],I[0],.45),A[1]+O*.06,A[2]],I],[O*.13,O*.17,O*.02],mt,{s:c(9),n:c(8),kd:Fe})}if(_r===5)for(let[A,I,z]of[[.08,.1,.15],[.14,-.02,.14],[.07,-.14,.12],[.17,.12,.1],[.02,0,.16]])J.ball([x[0]+g*O*A,x[1]+O*I,x[2]+O*.02],O*z,Ve(mt,dt("#d0506a"),A),{s:8,kd:Fe});_r===6&&(J.ball([x[0]+g*O*.02,x[1],x[2]],[O*.08,O*.12,O*.09],dt("#b81a2a"),{s:8}),g>0&&J.sph(He([x[0]+O*.05,x[1]+O*.02,x[2]+O*.03],[0,g*.9,.5],[O*.2,O*.065,O*.04]),dt("#f0cfa0"),{e:.5,s:8,kd:kt}))}let ka=(g,x)=>{for(let _=0;_<g;_++)x(_,_/(g-1))},Ri=(g,x,_={})=>J.tube(g,x,pt,{s:c(8),n:c(9),kd:kt,..._,cf:A=>Ge(pt,.72+.4*A)}),To=dt("#ff3f9c");if(gn===1&&(ka(o?6:9,(g,x)=>{let _=(x-.5)*2.5+Qe,A=Math.sin(_),I=Math.cos(_);Ri([[A*U*.92,q-at*.1,V[2]+I*et*.95],[A*U*1.12,q-at*.75,V[2]+I*et*1.15],[A*U*1.02,q-at*1.25-g%2*.06,V[2]+I*et*1.05],[A*U*1.35,q-at*1.55-g%2*.09,V[2]+I*et*1.4]],[O*.12,O*.19,O*.16,O*.006],{wb:.25})}),jn||ka(5,(g,x)=>{let _=(x-.5)*2;Ri([[_*U*.55,q+at*.8,V[2]+et*.1],[_*U*.6,q+at*1.12,V[2]+et*.6],[_*U*.62,q+at*.82,V[2]+et*.98]],[O*.16,O*.2,O*.03])})),gn===2&&!jn&&ka(o?7:9,(g,x)=>{let _=-.75+x*2.5,A=q+Math.cos(_)*at*.92,I=V[2]-Math.sin(_)*et*.92,z=O*(.85-Math.abs(x-.35)*.45);Ri([[0,A,I],[0,A+Math.cos(_)*z*.55,I-Math.sin(_)*z*.6-.03],[0,A+Math.cos(_-.1)*z,I-Math.sin(_+.15)*z]],[O*.2,O*.15,O*.006])}),gn===3&&!jn)for(let g of[-.18,.02,.2])Ri([[g*U,q+at*.93,V[2]],[g*U+O*.05,q+at*1.22,V[2]+et*.1],[g*U+O*.22,q+at*1.2,V[2]+et*.25]],[O*.022,O*.018,O*.008],{s:5,n:6,wb:.2});if(gn===4&&!jn){let g=q+at*1.12,x=V[2]-et*.2;J.ball([0,g+O*.12,x],[O*.42,O*.38,O*.42],pt,{kd:kt,s:c(16)});for(let _=0;_<3;_++)J.torus(He([0,g+O*_*.13,x],[.25*(_-1),0,.2]),O*(.4-_*.03),O*.05,Ge(pt,.75),{s:6,n:c(16),kd:kt});J.torus(He([0,g-O*.17,x]),O*.28,O*.07,To,{s:6,n:c(14)});for(let _ of[1,-1])J.tube([[_*O*.55,g+O*.42,x+.05],[-_*O*.5,g-O*.08,x+.1]],O*.028,dt("#c21a2c"),{s:5,n:2})}if(gn===5||gn===10){let g=gn===10,x=g?o?22:34:o?26:40;for(let _=0;_<x;_++){let A=(_+.5)/x,I=Math.acos(1-A*(g?1.5:1.6)),z=_*2.39996,j=Math.sin(I)*Math.cos(z),ct=Math.cos(I),vt=Math.sin(I)*Math.sin(z);if(vt>.3&&ct<.42+(vt-.3)*.55||jn&&ct>.3)continue;let rt=g?1.34:1.05;J.ball([j*U*rt,q+at*.12+ct*at*rt,V[2]+vt*et*rt-et*.06],O*(g?.42:.23+.05*Math.sin(_*5)),Ge(pt,.8+.22*(_*7%5)/5),{s:g?8:7,r:g?5:4,kd:kt})}!jn&&g&&J.sph(He([U*.75,q+at*1.55,V[2]+et*.35],[0,0,-.6],[O*.03,O*.5,O*.09]),dt("#ff5a1e"),{s:8})}if(gn===7)for(let g of[1,-1]){let x=g*U*1.2,_=V[2]-et*.12;J.torus(He([g*U*1.1,q+at*.1,_],[0,0,g*1.2]),O*.13,O*.06,To,{s:6,n:12});for(let A=0;A<5;A++)J.ball([x+g*O*(.12+.1*A-.02*A*A),q+at*.02-O*A*.27,_+(A%2?.02:-.02)],[O*(.21-A*.012),O*.19,O*.19],Ge(pt,A%2?.8:1),{s:c(10),kd:kt,wb:A*.12});Ri([[x+g*O*.18,q-O*1.3,_],[x+g*O*.3,q-O*1.65,_]],[O*.14,O*.006],{n:3,wb:.6}),J.torus(He([x+g*O*.2,q-O*1.28,_]),O*.12,O*.05,To,{s:6,n:10,wb:.55})}if(gn===8&&!jn){Ri([[-U*.5,q+at*.72,V[2]+et*.45],[-U*.1,q+at*1.12,V[2]+et*.75],[U*.4,q+at*1.15,V[2]+et*.7],[U*.5,q+at*.92,V[2]+et],[U*.2,q+at*.8,V[2]+et*1.12],[U*.12,q+at*.95,V[2]+et*1.1]],[O*.1,O*.24,O*.27,O*.2,O*.12,O*.03],{s:c(10),n:c(20),kd:0});for(let g=0;g<4;g++){let x=(g-1.5)*.4*U;Ri([[x,q+at*.85,V[2]+et*.45],[x*1.05,q+at*1.12,V[2]-et*.1],[x*.9,q+at*.7,V[2]-et*.85]],[O*.13,O*.2,O*.05],{kd:0})}}if(gn===9){let g=o?18:30;for(let x=0;x<g;x++){let _=(x+.5)/g,A=Math.acos(1-_*1.15),I=x*2.39996,z=[Math.sin(A)*Math.cos(I),Math.cos(A),Math.sin(A)*Math.sin(I)];if(z[2]>.35&&z[1]<.4+(z[2]-.3)*.6||jn&&z[1]>.45)continue;let j=1.55+.25*Math.sin(x*4),ct=rt=>[z[0]*U*rt,q+at*.05+z[1]*at*rt,V[2]+z[2]*et*rt],vt=ct(1.25);vt[0]+=Math.sin(x*3)*.05,vt[1]+=Math.cos(x*5)*.05,Ri([ct(.9),vt,ct(j)],[O*.13,O*.1,O*.006],{s:c(6),n:c(5)})}}if(gn===11&&ka(o?9:13,(g,x)=>{let _=(x-.5)*4+Qe,A=Math.sin(_)*U,I=Math.cos(_)*et;Ri([[A*.8,q+at*.45,V[2]+I*.8],[A*1.12,q-at*.25,V[2]+I*1.1],[A*1.1,q-at,V[2]+I*1.12],[A*1.25,q-at*1.95-g%2*.1,V[2]+I*1.25]],[O*.12,O*.2,O*.18,O*.02],{wb:(z,j)=>.4*yn((q-j)/at*.6)})}),nn===2){let g=xn+.2;for(let x of[1,-1]){let _=un(x*.5,g,.1)[2];Ri([un(0,g+.03,.05),un(x*.24,g,.13),un(x*.5,g-.1,.12),[x*O*.85,q+at*(g+.02),_-.02],[x*O*.88,q+at*(g+.24),_]],[O*.09,O*.13,O*.09,O*.05,O*.006],{n:c(14)})}}if(nn===6){let g=xn+.22;Ri([un(-.4,g-.02,.04),un(0,g+.02,.09),un(.4,g-.02,.04)],[O*.1,O*.12,O*.1])}if(nn===3&&ka(o?7:10,(g,x)=>{let _=(x-.5)*2,A=_*1.35,I=Math.sin(A)*U,z=Math.cos(A)*et,j=Math.abs(_);Ri([[I*.92,q-at*(.62-j*.3),V[2]+z*.92],[I*.98,q-at*(1.02-j*.3),V[2]+z*1.05],[I*.6,q-at*(1.62-j*.45),V[2]+z*1.05]],[O*.15,O*.24,O*.006],{wb:.12})}),nn===4)for(let g of[-.45,0,.45]){let x=g*U,_=q-at*.98,A=V[2]+et*(.85-Math.abs(g)*.2);for(let I=0;I<4;I++)J.ball([x+g*O*.08*I,_-O*.2*I,A+O*.06*I],[O*(.18-I*.018),O*.15,O*.16],Ge(pt,I%2?.78:1),{s:c(9),kd:kt,wb:.1*I});J.torus(He([x+g*O*.32,_-O*.74,A+O*.22]),O*.11,O*.04,ie,{kd:1,s:6,n:10,wb:.35}),Ri([[x+g*O*.32,_-O*.76,A+O*.22],[x+g*O*.36,_-O*1.02,A+O*.26]],[O*.12,O*.006],{n:3,wb:.4})}if(nn===5&&Ri([un(0,xn-.26,0),[0,q-at*1.02,V[2]+et*.95],[0,q-at*1.5,V[2]+et*1.1]],[O*.2,O*.17,O*.006],{wb:.15}),n(2)){let g=dt("#f2c896");for(let x of[.7,-.8]){let _=P(-.5,-.2,.03);J.sph(oi(_.p,_.n,[O*.25,O*.075,O*.035],x),g,{e:.5,s:10,kd:kt})}if(!jn){let x=P(.42,.66,.03);J.sph(oi(x.p,x.n,[O*.2,O*.07,O*.03],-.4),g,{e:.5,s:10,kd:kt})}}if(Et===10){let g=Lu(5),x=[],_=new Uint8Array(Ot.length/ln),A=o?130:260;for(let I of Ie)if(!_[I]){_[I]=1;let z=I*ln;Ot[z+6]===0&&Ot[z+7]===mt[0]&&Ot[z+1]>.12&&x.push(z)}for(let I=0;I<A&&x.length;I++){let z=x.splice(g()*x.length|0,1)[0],j=[Ot[z+3],Ot[z+4],Ot[z+5]];J.tuft([Ot[z],Ot[z+1],Ot[z+2]],j,Ai([(g()-.5)*.7+j[0]*.3,-1,j[2]*.3+(g()-.5)*.4]),.15,.05,Ge(mt,.75+.55*g()),_e)}}if(kn){let g=q+at*.42,x=Hn(xt,U*2,g,V[2],-1,0,0,U*2.2)||[U*.8],_=Hn(xt,0,g,V[2]+et*2,0,0,-1,et*2.2)||[0,0,et*.8+V[2]],A=Math.abs(x[0])*1.09+.01,I=(_[2]-V[2])*1.09+.01,z=(A+I)/2,j=(q+at*(ke===6?.98:1)-g)/z,ct=He([0,g,V[2]],[-.1,0,.07],[A,z,I]),vt=(ft,wt=[0,0,0],$t=1)=>ct.clone().multiply(He(ft,wt,$t)),rt=c(22),gt=(ft,wt,$t)=>[[1,0],[1,ft*.25],[.93,ft*.55],[.72,ft*.82],[.4,ft*.96],[0,ft]].map(Gt=>[Gt[0],Gt[1],wt,$t]),Tt=Math.max(.75,j+.08),Zt=(ft,wt=.1,$t=.92)=>He([0,q+at*ft,V[2]],[-.1,0,wt],[A*$t,z,I*$t]);if(kn===1){let ft=dt("#ffd21e");J.lathe(ct,[[1.02,-.06],[1.16,-.05],[1.16,.02],...gt(Tt,ft)],ft,{s:rt}),J.sph(vt([0,.02,1],[.25,0,0],[.7,.06,.38]),ft,{s:c(14)});for(let wt of[1,-1]){let $t=vt([wt*1.28,.28,.1],[0,0,-wt*.06]);J.lathe($t,[[0,-.38],[.21,-.38,de,1],[.25,-.32,de,1],[.25,.28,dt("#e2232e")],[.21,.36,de,1],[0,.36,de,1]],ft,{s:c(14)}),J.torus($t.clone().multiply(He([0,-.02,0])),.255,.05,bt,{s:6,n:c(14)}),J.tube([[wt*1.28,.62,.1],[wt*1.25,.95,.3],[wt*1.18,.3,.95],[wt*.7,-.45,1.2],[wt*.22,-.95,1.22]].map(Gt=>Hi(ct,Gt)),.026*w+.006,Ve(bt,dt("#ff5a8a"),wt>0?.7:0),{s:6,n:c(18)})}}if(kn===2){let ft=dt("#8d99ad");J.lathe(ct,gt(Tt,ft,1),ft,{s:rt,kd:1}),J.torus(vt([0,.05,0]),1.03,.1,ie,{kd:1,s:7,n:c(26)}),J.tube([[0,.08,1.04],[0,Tt*.75,.72],[0,Tt+.02,0],[0,Tt*.75,-.72]].map(wt=>Hi(ct,wt)),.06*w,ie,{kd:1,s:6,n:c(14)});for(let wt of[1,-1])J.tube([[wt*.9,.25,0],[wt*1.5,.32,0],[wt*1.85,.8,.05],[wt*1.7,1.45,.12]].map($t=>Hi(ct,$t)),[z*.24,z*.21,z*.14,z*.01],0,{cf:$t=>Ve(dt("#6a4a2a"),dt("#fff0d0"),yn($t*2)),s:c(10),n:c(14)})}if(kn===3){let ft=dt("#d42a22"),wt=He([0,q+at*(ke===3?.96:.86),V[2]],[-.12,0,.12],z);J.lathe(wt,[[.78,-.12],[.86,-.1],[.8,.1],[.6,.38],[.34,.56],[.26,.62],[.26,.78],[.2,.82],[0,.82]],ft,{s:rt}),J.tube([Hi(wt,[0,.8,0]),Hi(wt,[0,2.25,0])],.1*z,dt("#d9a45a"),{s:c(9),n:3})}if(kn===4){let ft=Zt(.62,.12,.88),wt=[],$t=c(40);for(let Gt=0;Gt<3;Gt++)wt.push(Array.from({length:$t+1},(Kt,xe)=>{let Xe=xe/$t*2*Qe,an=Math.abs(xe/$t*7%1*2-1),ve=Gt===0?0:Gt===1?.32:.38+an*.62,De=1+ve*.16;return Hi(ft,[Math.sin(Xe)*De,ve,Math.cos(Xe)*De])}));J.sheet(wt.reverse(),ie,{kd:1,two:Ge(ie,.55),wrap:1}),J.torus(ft.clone().multiply(He([0,.04,0])),1.02,.07,ie,{kd:1,s:6,n:c(26)});for(let Gt=0;Gt<7;Gt++){let Kt=Gt/7*2*Qe,xe=Kt+.45;J.sph(ft.clone().multiply(He([Math.sin(Kt)*1.17,1.03,Math.cos(Kt)*1.17],[0,0,0],.095)),Gt%2?dt("#ff2f5a"):dt("#2fc8ff"),{s:8}),J.sph(ft.clone().multiply(He([Math.sin(xe)*1.06,.2,Math.cos(xe)*1.06],[0,0,0],.08)),Gt%2?dt("#4fe06a"):dt("#ff2f5a"),{s:7})}J.lathe(ft,[[.98,.1],[.7,.5],[0,.62]],dt("#7a1230"),{s:rt})}if(kn===5){let ft=dt("#ff5a12"),wt=Zt(.52);J.sph(wt.clone().multiply(He([0,.02,0],[0,.2,0],[1.32,.07,1.32])),ft,{e:.35,s:c(20)}),J.lathe(wt,[[1,.08,ft],[.79,.62,ft],[.785,.63,bt],[.6,1.1,bt],[.595,1.11,ft],[.44,1.5,ft],[.435,1.51,bt],[.3,1.85,bt],[.295,1.86,ft],[.2,2.1,ft],[.14,2.14,ft],[0,2.14,ft]],ft,{s:rt})}if(kn===6){let ft=dt("#c21a22"),wt=dt("#ffd45a");J.lathe(ct,[[.8,-.06],[1.02,0],[1.16,.35],[1.14,.72],[1.2,.78],[1.12,.86],[1.02,.8,Ge(ft,.7)],[1,.72,wt],[.6,.79,wt],[0,.8,wt]],ft,{s:rt});for(let $t=0;$t<7;$t++){let Gt=$t*.9+.3,Kt=.25+.3*($t*3%4)/3,xe=Math.sin(Gt),Xe=Math.cos(Gt);J.tube([[xe*1.08,.86,Xe*1.08],[xe*1.24,.74,Xe*1.24],[xe*1.23,.72-Kt,Xe*1.23]].map(an=>Hi(ct,an)),[.1*z,.1*z,.13*z],wt,{s:7,n:6})}J.tube([[-1.15,.45,0],[-1.7,.55,0],[-2.05,.52,0]].map($t=>Hi(ct,$t)),[.13*z,.12*z,.15*z],Ge(ft,.6),{s:c(9),n:6}),J.tube([[.3,.75,.2],[.95,1.75,.4]].map($t=>Hi(ct,$t)),.035*z,de,{kd:1,s:6,n:2}),J.sph(vt([.98,1.8,.4],[0,0,-.5],[.08,.2,.08]),dt("#2f8fe0"),{s:8}),J.sph(vt([.32,.92,.25],[.3,.3,.4],[.2,.17,.18]),dt("#e0a050"),{e:.5,s:8,kd:kt})}if(kn===7){let ft=dt("#e8b85a"),wt=Ge(ft,.7),$t=dt("#d42a4a");J.lathe(ct,[[0,-.02],[1.6,-.06,wt],[2.05,.2,wt],[2.08,.27,$t],[1.98,.27,$t],[1.6,.06,ft],[1.25,0,ft],[1.04,.05,ft],[.98,.3,dt("#0f8f86")],[.8,Tt*.95,ft],[.5,Tt*1.3,ft],[0,Tt*1.42,ft]],ft,{s:c(28),kd:kt});for(let Gt=0;Gt<14;Gt++){let Kt=Gt/14*2*Qe;J.sph(vt([Math.sin(Kt)*2.05,.14,Math.cos(Kt)*2.05],[0,0,0],[.09,.12,.09]),Gt%2?To:dt("#2fc8ff"),{s:7,kd:kt})}}if(kn===8){let ft=dt("#221c30"),wt=dt("#c21a4a");J.lathe(Zt(.55,.14),[[0,-.03],[1.42,.02],[1.5,.1],[1.42,.12],[1,.06],[.95,.12,wt],[.94,.38,wt],[.93,.39,ft],[1.05,1.42,ft],[1,1.5,ft],[0,1.5,ft]],ft,{s:rt})}if(kn===9){let ft=Zt(.36,.06,1),wt=c(30),$t=[],Gt=Kt=>.35*yn(Math.abs(Math.sin(Kt))*1.6-.7);for(let Kt=0;Kt<7;Kt++){let xe=Kt/6;$t.push(Array.from({length:wt+1},(Xe,an)=>{let ve=an/wt*2*Qe,De=Math.sqrt(Math.max(0,1-Math.pow(xe*.985,2.4)))*1.03;return Hi(ft,[Math.sin(ve)*De,-.12+xe*Tt*1.12+Gt(ve)*(1-xe)*1.2,Math.cos(ve)*De])}))}J.sheet($t.reverse(),bt,{two:Ge(bt,.6),wrap:1,kd:kt}),J.tube(Array.from({length:12},(Kt,xe)=>{let Xe=xe/12*2*Qe;return Hi(ft,[Math.sin(Xe)*1.05,-.12+Gt(Xe)*1.2,Math.cos(Xe)*1.05])}),z*.06,dt("#2b6fe0"),{closed:!0,s:6,n:c(36),kd:kt});for(let[Kt,xe]of[[-.42,.4],[.36,.55],[.05,.18],[-.05,.72]])J.sph(oi(Hi(ft,[Kt,xe,Math.sqrt(Math.max(.05,1.09-Kt*Kt-Math.pow(xe+.1,2)*.95))]),[Kt,xe*.6,1],z*.085),dt("#ff3f6a"),{s:8,kd:kt})}if(kn===10){let ft=dt("#f4f1ea"),wt=Math.max(U,at)*1.18;J.torus(He([0,q+at*.05,V[2]-et*.15],[Qe/2-.12,0,0],[1,1,1.12]),wt,O*.22,ft,{s:c(10),n:c(30)}),J.sph(He([0,q+at*.05+wt*1.55,V[2]-et*.4],[-.35,0,0],[wt*.85,wt*.72,O*.08]),ft,{e:.8,s:c(20)}),J.sph(He([0,q+at*.05+wt*2.2,V[2]-et*.5],[-.35,0,0],[O*.3,O*.05,O*.12]),de,{kd:1,e:.6,s:10})}if(kn===11){let ft=dt("#f0a01e"),wt=Zt(.55,.1,.86);J.lathe(wt,[[.85,-.05],[1,.2],[1.02,.6],[.88,1.05],[.6,1.35],[0,1.45]],ft,{s:c(18)});let $t=o?16:26;for(let Gt=0;Gt<$t;Gt++){let Kt=.08+(Gt+.5)/$t*1.12,xe=1.03*Math.sqrt(Math.max(.1,1-Math.pow((Kt-.42)/1.12,2))),Xe=Gt*2.39996;J.sph(wt.clone().multiply(He([Math.sin(Xe)*xe,Kt,Math.cos(Xe)*xe],[0,Xe,0],[.15,.13,.08])),Gt%2?dt("#c8701a"):dt("#e08a1a"),{s:6,r:4})}for(let Gt=0;Gt<11;Gt++){let Kt=Gt*2.39996,xe=.71+Gt*.036,Xe=.55-Gt*.045;J.tube([[0,1.3,0],[Math.sin(Kt)*Xe*.7,1.3+xe*.6,Math.cos(Kt)*Xe*.7],[Math.sin(Kt)*Xe*1.5,1.3+xe,Math.cos(Kt)*Xe*1.5]].map(an=>Hi(wt,an)),[z*.13,z*.12,z*.005],Gt%2?dt("#2f8f3a"):dt("#4fb84a"),{s:6,n:4})}}}let Ku=Ot.length/ln,wp=J.p.length/3,Eo=new Int32Array(Ku).fill(-1),Is=0;for(let g of Ie)Eo[g]<0&&(Eo[g]=Is++);let Ps=Is+wp,es=new Float32Array(Ps*3),tl=new Float32Array(Ps*3),Oa=new Float32Array(Ps*3),el=new Float32Array(Ps),nl=new Float32Array(Ps),il=new Float32Array(Ps*2),Ju=(g,x,_,A,I)=>{if(A>0)return;let z=yn(_*12+.5)*yn(I*2.2);il[g*2+1]=z,il[g*2]=(1-yn(_*12+.5))*Vi(m*1.02,m*.45,x)};for(let g=0;g<Ku;g++){let x=Eo[g];if(x<0)continue;let _=g*ln,A=Ot[_+6];es[x*3]=Ot[_]+Ot[_+3]*A,es[x*3+1]=Math.max(0,Ot[_+1]+Ot[_+4]*A),es[x*3+2]=Ot[_+2]+Ot[_+5]*A;let I=[Ot[_+3],Ot[_+4],Ot[_+5]];Et===12&&A===0&&(I=Ai(I.map(j=>Math.round(j*2.3)/2.3+j*.25))),tl.set(I,x*3);let z=Ot[_+15];Oa[x*3]=Ot[_+7]*Me(z,1,.12),Oa[x*3+1]=Ot[_+8]*z,Oa[x*3+2]=Ot[_+9]*z,el[x]=Ot[_+10],nl[x]=Ot[_+11]>.02||Ot[_+12]>.02?0:Es(Ot[_],Ot[_+1],Ot[_+2]),Ju(x,Ot[_+1],Ot[_+11],Ot[_+12],Ot[_+14])}if(!e)for(let g=0;g<Mp;g++){let x=[J.p[g*3],J.p[g*3+1],J.p[g*3+2]],_=ue(x);Ju(Is+g,x[1],_[0],_[1],_[2])}es.set(J.p,Is*3),tl.set(J.n,Is*3),Oa.set(J.c,Is*3),el.set(J.k,Is),nl.set(J.w,Is);let gs=0,Ao=-9,sl=0;for(let g=0;g<Ps;g++){let x=es[g*3+1];!e&&x<gs&&(gs=x),x>Ao&&(Ao=x)}let qi=Math.min(3.3*Me(.78,1.16,s("gr"))/Math.max(2.2,q+at),4.7/(Ao-gs)),Ys=-1.9;for(let g=0;g<Ps;g++)es[g*3]*=qi,es[g*3+1]=(es[g*3+1]-gs)*qi+Ys,es[g*3+2]*=qi,sl=Math.max(sl,Math.abs(es[g*3]));let rl=Ie.length+J.i.length,al=Ps>65535?new Uint32Array(rl):new Uint16Array(rl);for(let g=0;g<Ie.length;g++)al[g]=Eo[Ie[g]];for(let g=0;g<J.i.length;g++)al[Ie.length+g]=J.i[g]+Is;let Ba=new Pn;for(let[g,x,_]of[["position",es,3],["normal",tl,3],["color",Oa,3],["kd",el,1],["wb",nl,1],["gl",il,2]])Ba.setAttribute(g,new Tn(x,_));return Ba.setIndex(new Tn(al,1)),Ba.userData={lo:Ys,hi:(Ao-gs)*qi+Ys,br:sl,ky:(q-gs)*qi+Ys,kr:Math.max(U,at)*qi,kz:V[2]*qi,yt:(Ke-gs)*qi+Ys,huefte:(m-gs)*qi+Ys,schulter:(be[1]-gs)*qi+Ys,schulterX:be[0]*qi,yn:(F-gs)*qi+Ys,tri:rl/3,koerper:Ie.length/3},Ba.computeBoundingSphere(),Ba}var cp=(i,t={})=>{let e=Mo(i,t),n=1;for(let s=0;s<4&&e.userData.tri>sp;s++)n=Math.min(1.5,n*Math.pow(e.userData.tri/sp,.8)*1.03),e.dispose(),e=Mo(i,{...t,gr:n,sp:Math.max(.55,.86/n)});return e},lp=(i,t,e,n)=>{if(i.has(t)){let r=i.get(t);return i.delete(t),i.set(t,r),r}let s=e();if(i.set(t,s),i.size>n){let r=i.keys().next().value,a=i.get(r);i.delete(r),i===hp&&a.then(o=>o.dispose())}return s},hp=new Map,ku=async i=>{let t=zu(i)||$c("m");return lp(hp,t,()=>cp(fs(t)),40)},l_=`attribute float kd;attribute float wb;uniform vec3 uW;uniform vec3 uX;varying float vk;
`,up="transformed+=wb*(uW+uX*clamp(position.x*6.,-1.,1.));",Ou=()=>{let i={uW:{value:new H},uX:{value:new H}},t=new bs({vertexColors:!0,roughness:.36,metalness:0,envMapIntensity:.9});return t.userData.u=i,t.customProgramCacheKey=()=>"figur1",t.onBeforeCompile=e=>{e.uniforms.uW=i.uW,e.uniforms.uX=i.uX,e.vertexShader=l_+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vk=kd;`+up),e.fragmentShader=`varying float vk;
`+e.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if(vk>.15&&vk<.5)roughnessFactor=.72;if(vk>.5&&vk<1.5)roughnessFactor=.24;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=(vk>.5&&vk<1.5)?.85:0.;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(vk>1.5)totalEmissiveRadiance+=vColor.rgb*1.6;`)},t},Bu=(i,t=.032,e="#0a0612")=>{let n=i?i.userData.u:{uW:{value:new H},uX:{value:new H}};return new Di({side:ri,uniforms:{uW:n.uW,uX:n.uX,uD:{value:t},uC:{value:new Ne(e)}},vertexShader:"attribute float wb;attribute float kd;uniform vec3 uW;uniform vec3 uX;uniform float uD;void main(){vec3 transformed=position+normal*uD*(kd>.32&&kd<.36?0.:kd>.36&&kd<.45?.38:1.);"+up+"gl_Position=projectionMatrix*modelViewMatrix*vec4(transformed,1.);}",fragmentShader:"uniform vec3 uC;void main(){gl_FragColor=linearToOutputTexel(vec4(uC,1.));}"})},fp=(i,t=i.material)=>{let e=t.userData.u,n=()=>new H,s=n(),r=n(),a=n(),o=n(),c=n(),l=n(),u=new Fn,d=[n(),n()],h=[n(),n()],f=!0;return{step(v){if(v>0){v=Math.min(v,.05),i.updateWorldMatrix(!0,!1),i.matrixWorld.decompose(s,u,l),f&&(r.copy(s),f=!1),a.copy(s).sub(r).divideScalar(v),a.length()>40&&a.set(0,0,0),r.copy(s),c.copy(a).sub(o),o.copy(a),c.applyQuaternion(u.invert()).divideScalar(l.x||1);for(let y=0;y<2;y++){h[y].addScaledVector(c,-.55*(y?.75:1));let m=Math.max(1,Math.ceil(v/.012)),p=v/m;for(let R=0;R<m;R++)h[y].addScaledVector(d[y],-(y?150:210)*p).multiplyScalar(Math.exp(-(y?4.2:5)*p)),d[y].addScaledVector(h[y],p);d[y].clampLength(0,.42)}e.uW.value.copy(d[0]).add(d[1]).multiplyScalar(.5),e.uX.value.copy(d[0]).sub(d[1]).multiplyScalar(.5)}},kick(v,y,m){h[0].add(a.set(v,y,m)),h[1].add(a.set(-v*.55,y*.6,m*.55))}}},di=null,Fr=null,dp=null,Ts=null,Pa=null,_o=null,Ua=null,Kc=null,vo=0,La=0,Jc=()=>{if(di&&!di.getContext().isContextLost())return;if(di)try{di.dispose()}catch{}di=new ya({antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0}),di.toneMapping=po,di.toneMappingExposure=1.16,di.setPixelRatio(1),vo=La=0;let i=new lr;i.background=new Ne("#241a38");let t=(r,a,o,c,l,u,d)=>{let h=new zn(new os(u,d),new Li({color:new Ne(r).multiplyScalar(a),side:Ei}));h.position.set(o,c,l),h.lookAt(0,0,0),i.add(h)};t("#ffffff",5.5,-3,8,4,6,4),t("#ff2f9a",3,9,2,-2,4,8),t("#19d3ff",2.6,-9,1,-2,4,8),t("#ffe2b8",2.2,2,2,10,7,3);let e=new cr(di),n=e.fromScene(i,.03).texture;e.dispose(),Fr=new lr,Fr.environment=n,Fr.environmentIntensity=.8;let s=(r,a,o,c,l)=>{let u=new wa(r,a);u.position.set(o,c,l),Fr.add(u)};s("#fff3e2",2.5,-2.4,4,5),s("#ff2f9a",4.4,5,1.2,-3.2),s("#19d3ff",3.6,-5,.8,-3.2),Fr.add(new Sa("#cfc4ff","#3a1a40",.7)),dp=new si(24,1,.1,60),Ua=Ou(),Kc=Bu(Ua),Ts=new In,Pa=new zn(new Pn,Ua),_o=new zn(Pa.geometry,Kc),Pa.frustumCulled=_o.frustumCulled=!1,Ts.add(Pa,_o),Fr.add(Ts)},pp=(i,t,e,n,s,r)=>{(n>vo||s>La)&&(vo=Math.max(vo,n),La=Math.max(La,s),di.setSize(vo,La,!1)),Pa.geometry=_o.geometry=i,Pa.material=t,_o.material=e,di.setScissorTest(!0),di.setViewport(0,0,n,s),di.setScissor(0,0,n,s),di.setClearColor(0,0),di.clear(),di.render(Fr,r)},Nu=(i,t,e)=>{let n=i.getContext("2d");n.clearRect(0,0,i.width,i.height),n.drawImage(di.domElement,0,La-e,t,e,0,0,i.width,i.height)},mp=(i,t,e,n,s=-.3)=>{Jc();let r=i.userData,a=dp,o=Math.tan(a.fov*Qe/360);a.aspect=e/n,Ts.position.set(0,0,0),Ts.scale.set(1,1,1),Ts.rotation.set(0,s,0);let c,l;if(t==="h"){let h=Math.min(r.hi,r.ky+r.kr*2.9),f=r.ky-r.kr*1.55;l=Math.max(h-f,r.kr*2.75/a.aspect)*1.05,c=(h+f)/2}else if(t==="o"||t==="u"||t==="s"){let h=t==="o"?r.yt-.45:r.lo-.05,f=t==="o"?r.yn+.25:t==="u"?r.yt+.35:r.lo+.75;l=Math.max(f-h,t==="s"?1.1:1.5)*1.05,c=(h+f)/2}else l=Math.max(3.6,(r.hi-r.lo)*1.03,Math.min(r.br,2.8)*2/a.aspect)*1.07,c=r.lo+l/2-l*.062;Kc.uniforms.uD.value=l*.0085;let u=l/2/o,d=t==="h"?r.kz:0;a.position.set(0,c+(t==="h"?l*.04:u*.07),u+d),a.lookAt(0,c,d),a.updateProjectionMatrix(),pp(i,Ua,Kc,e,n,a)},h_=new Map,u_=(i,t="h",e=256,n=-.3)=>{let s=zu(i)||$c("m");return lp(h_,s+t+e+"_"+n,()=>ku(s).then(r=>{let a=Math.max(32,Math.min(1024,e|0)),o=document.createElement("canvas"),c=a<=512?2:1;o.width=o.height=a,mp(r,t,a*c,a*c,n),o.getContext("2d").imageSmoothingQuality="high",Nu(o,a*c,a*c);let l=o.toDataURL("image/webp",.9);return l.startsWith("data:image/webp")?l:o.toDataURL("image/png")}),160)},f_=`.fg-w{--a:var(--ac,#ff2f9a);display:flex;flex-direction:column;height:100%;min-height:540px;color:#fff;font:600 14px Figtree,system-ui,sans-serif;background:#0c0816;overflow:hidden;user-select:none;-webkit-user-select:none;text-align:left}
.fg-w *{box-sizing:border-box}.fg-w button{all:unset;box-sizing:border-box;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;border-radius:0}
.fg-w button:focus-visible{outline:2px solid #fff;outline-offset:-2px}
.fg-v{position:relative;flex:1 1 0;min-height:190px;background:radial-gradient(60% 40% at 50% 96%,color-mix(in srgb,var(--a),#0000 66%),#0000),#120b20;touch-action:pan-y;cursor:grab}
.fg-v canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fg-n{position:absolute;left:10px;right:58px;top:8px;font:400 23px/1.05 "Lilita One",Figtree,sans-serif;text-shadow:0 2px 0 #000,0 0 6px #000;pointer-events:none;overflow-wrap:anywhere}
.fg-w .fg-u{position:absolute;right:8px;top:8px;width:44px;height:44px;display:grid;place-content:center;background:#1c1430;border:2px solid #ffffff2e}.fg-u[disabled]{opacity:.3}
.fg-t{display:flex;overflow-x:auto;flex:none;scrollbar-width:none;border-top:2px solid #ffffff1c;border-bottom:2px solid #ffffff1c;background:#120b20;scroll-behavior:smooth}.fg-t::-webkit-scrollbar{display:none}
.fg-w .fg-t button{flex:none;padding:0 13px;height:44px;line-height:44px;color:#b8aecb;white-space:nowrap}.fg-w .fg-t [aria-selected=true]{background:var(--a);color:#12081a;font-weight:800}
.fg-p{flex:none;height:clamp(190px,37vh,300px);overflow-y:auto;overscroll-behavior:contain;padding:10px;background:#0f0a1b;scrollbar-width:thin;scrollbar-color:#4a3a66 #0000}
.fg-h{display:flex;justify-content:space-between;margin:2px 0 6px;font-size:13px;color:#cfc6e0}.fg-h b{color:#fff}
.fg-g{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:12px}
.fg-w .fg-k{position:relative;background:#1a1230;border:2px solid #ffffff1f;height:92px;display:flex;flex-direction:column;overflow:hidden}.fg-k canvas{width:100%;height:60px;flex:none;object-fit:contain}.fg-k span{flex:1;display:grid;place-items:center;font-size:11px;line-height:1.05;text-align:center;padding:0 3px 2px;overflow-wrap:anywhere;hyphens:auto}
.fg-w .fg-k[aria-pressed=true]{border-color:var(--a);background:color-mix(in srgb,var(--a),#1a1230 74%);box-shadow:inset 0 0 0 1px var(--a)}
.fg-c{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-bottom:12px}.fg-w .fg-c button{height:36px;border:2px solid #ffffff2e}.fg-w .fg-c [aria-pressed=true]{border-color:#fff;box-shadow:0 0 0 2px var(--a)}
.fg-s{margin-bottom:9px;display:block}.fg-s div{display:flex;justify-content:space-between;font-size:11.5px;color:#a99fbe}.fg-s .fg-h{margin:0;font-size:14px}
.fg-s input{-webkit-appearance:none;appearance:none;width:100%;height:34px;margin:0;padding:0;border:0;background:none;touch-action:pan-y;display:block}
.fg-s input::-webkit-slider-runnable-track{height:10px;background:linear-gradient(90deg,var(--a) var(--f),#2a2042 var(--f));border:1px solid #ffffff2e}.fg-s input::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:30px;margin-top:-11px;background:#fff;border:3px solid #0c0816;box-shadow:0 0 0 2px var(--a);border-radius:0}
.fg-s input::-moz-range-track{height:10px;background:linear-gradient(90deg,var(--a) var(--f),#2a2042 var(--f))}.fg-s input::-moz-range-thumb{width:20px;height:26px;background:#fff;border:3px solid #0c0816;border-radius:0}
.fg-b{flex:none;display:grid;grid-template-columns:1fr 1.25fr 1.25fr;gap:6px;padding:8px 10px calc(8px + env(safe-area-inset-bottom));background:#120b20;border-top:2px solid #ffffff1c}.fg-w .fg-b button{height:50px;display:flex;gap:8px;align-items:center;justify-content:center;background:#231940;border:2px solid #ffffff2e;font-weight:800;font-size:16px}.fg-w .fg-b .fg-ok{background:var(--a);color:#12081a;border-color:#ffffff66}
.fg-w button:active{transform:translateY(2px)}`;function d_(i,t,e=()=>{}){if(!document.getElementById("fg-css")){let q=document.createElement("style");q.id="fg-css",q.textContent=f_,document.head.append(q)}let n=fs(t);n||(t=$c("m"),n=fs(t));let s=t,r=t,a=0,o=!1,c=[],l=0;i.innerHTML='<div class="fg-w"><div class="fg-v"><canvas></canvas><div class="fg-n" aria-live="polite"></div><button type="button" class="fg-u" aria-label="R\xFCckg\xE4ngig" disabled><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3"><path d="M9 4 3 10l6 6M3 10h11a6 6 0 0 1 0 11h-3"/></svg></button></div><div class="fg-t" role="tablist"></div><div class="fg-p"></div><div class="fg-b"><button type="button" class="fg-zr">Zur\xFCck</button><button type="button" class="fg-zf"><svg width="22" height="22" viewBox="0 0 24 24"><path fill="none" stroke="#fff" stroke-width="2.6" d="M3 3h18v18H3z"/><path fill="#fff" d="M6.5 6.5h3.4v3.4H6.5zM14.1 14.1h3.4v3.4h-3.4zM10.3 10.3h3.4v3.4h-3.4z"/></svg>Zufall</button><button type="button" class="fg-ok">Fertig</button></div></div>';let u=q=>i.querySelector(q),d=u(".fg-v canvas"),h=u(".fg-n"),f=u(".fg-p"),v=u(".fg-t"),y=u(".fg-u");Jc();let m=Ou(),p=Bu(m),R=new si(24,1,.1,60),w=new Bn,b=fp(w,m),F=null,N=null,M=-.35,D=0,C=0,T=0,k=0,tt=0,Z=0,st=0,St=performance.now(),nt=null,zt=0,it=(q,V)=>{N&&N!==q&&N.dispose(),N=V?q:null,F=q},qt=0,he=0,pe=()=>{qt=0,o||it(Mo(n,{h:.125}),!0)},Le=()=>{clearTimeout(he),he=setTimeout(async()=>{let q=r,V=await ku(q);!o&&q===r&&it(V,!1)},170)},Be=()=>{let q=yo(n);q!==r&&(r=q,h.textContent=Du(q),qt||(qt=requestAnimationFrame(pe)),Le(),e(q,"aendern"))},yt=()=>{c[c.length-1]!==r&&(c.push(r),c.length>40&&c.shift()),y.disabled=!1},Rt=null,It=(q=520)=>{try{Rt=Rt||new(window.AudioContext||window.webkitAudioContext),Rt.resume&&Rt.resume();let V=Rt.currentTime,Ht=Rt.createOscillator(),Pt=Rt.createGain();Ht.type="triangle",Ht.frequency.setValueAtTime(q,V),Ht.frequency.exponentialRampToValueAtTime(q*2.3,V+.09),Ht.frequency.exponentialRampToValueAtTime(q*1.1,V+.24),Pt.gain.setValueAtTime(1e-4,V),Pt.gain.exponentialRampToValueAtTime(.12,V+.02),Pt.gain.exponentialRampToValueAtTime(1e-4,V+.27),Ht.connect(Pt).connect(Rt.destination),Ht.start(V),Ht.stop(V+.3)}catch{}},Ct=(q=5.2)=>{T<=.01&&(C=q,tt=-3)},oe=[],jt=new Map,Pe=(q,V,Ht)=>{let Pt={...n,[V]:Ht},L=Qd.has(V);(V==="hr"||V==="kp")&&(Pt.hu=0),V==="bf"&&(Pt.kb=Math.max(Pt.kb,13),Pt.ob=Ht===5?Pt.ob:1,Pt.un=0),V==="om"&&Pt.ob>6&&Pt.ob!==12&&Pt.ob!==13&&(Pt.ob=2),V==="um"&&Pt.un>2&&(Pt.un=0);let E=L?"h":{ob:"o",om:"o",un:"u",um:"u",sc:"s",bf:Ht===5?"u":"o"}[V]||"b",K=V==="ex"&&Ht&2160||V==="bf"&&Ht===4;oe.push(()=>{let ut=yo(Pt)+E,At=jt.get(ut);if(!At){let Mt=Mo(Pt,{h:L?.115:.15,kopf:L});At=document.createElement("canvas"),At.width=168,At.height=132,mp(Mt,E,168,132,K?-2.6:L?-.28:-.35),Nu(At,168,132),Mt.dispose(),jt.set(ut,At),jt.size>220&&jt.delete(jt.keys().next().value)}q.width=168,q.height=132,q.getContext("2d").drawImage(At,0,0)})},ke=q=>{let V=q?f.scrollTop:0;oe=[],f.textContent="";for(let Ht of jd[a][1]){let[,Pt,L,E,K]=Or.find(Yt=>Yt[0]===Ht);if(L==="s"){let Yt=document.createElement("label");Yt.className="fg-s",Yt.innerHTML=`<div class="fg-h"><b>${Pt}</b><span></span></div><input type="range" min="0" max="20" step="1" aria-label="${Pt}"><div><span>${E[0]}</span><span>${E[1]}</span></div>`;let Te=Yt.querySelector("input"),Dt=Yt.querySelector(".fg-h span"),Qt=()=>{Te.style.setProperty("--f",n[Ht]*5+"%"),Dt.textContent=n[Ht]};Te.value=n[Ht],Qt();let Ee=!1;Te.oninput=()=>{Ee||(yt(),Ee=!0);let be=n[Ht];n[Ht]=Math.max(0,Math.min(20,+Te.value|0)),Qt(),tt+=(n[Ht]-be)*.25,b.kick(0,(n[Ht]-be)*.5,.6),Be()},Te.onchange=()=>{Ee=!1},f.append(Yt);continue}let ut=document.createElement("div");ut.className="fg-h",ut.innerHTML=`<b>${Pt}</b><span></span>`;let At=ut.lastChild;f.append(ut);let Mt=document.createElement("div");Mt.className=L==="c"?"fg-c":"fg-g",f.append(Mt);let me=[],Lt=()=>{me.forEach((Yt,Te)=>Yt.setAttribute("aria-pressed",L==="x"?!!(n.ex>>Te&1):n[Ht]===Te)),At.textContent=L==="x"?"mehrere m\xF6glich":E[n[Ht]]};E.forEach((Yt,Te)=>{let Dt=document.createElement("button");if(Dt.type="button",L==="c")Dt.style.background=K[Te],Dt.setAttribute("aria-label",Yt);else{Dt.className="fg-k";let Qt=document.createElement("canvas"),Ee=document.createElement("span");Ee.lang="de",Ee.textContent=Yt,Dt.append(Qt,Ee),Pe(Qt,Ht,L==="x"?1<<Te:Te)}Dt.onclick=()=>{yt(),L==="x"?n.ex^=1<<Te:n[Ht]=Te,Lt(),Ct(3.6),It(420+Te*28),Be()},me.push(Dt),Mt.append(Dt)}),Lt()}f.scrollTop=V};jd.forEach((q,V)=>{let Ht=document.createElement("button");Ht.type="button",Ht.setAttribute("role","tab"),Ht.textContent=q[0],Ht.onclick=()=>{a=V,[...v.children].forEach((Pt,L)=>Pt.setAttribute("aria-selected",L===V)),v.scrollLeft=Ht.offsetLeft-i.clientWidth/2+Ht.offsetWidth/2,st=q[1].some(Pt=>Qd.has(Pt))?1:0,ke()},v.append(Ht)});let G=u(".fg-v");G.onpointerdown=q=>{if(!q.target.closest("button")){nt={x:q.clientX,m:0};try{G.setPointerCapture(q.pointerId)}catch{}}},G.onpointermove=q=>{if(!nt)return;let V=q.clientX-nt.x;nt.x=q.clientX,nt.m+=Math.abs(V),M+=V*.012,D=V*.72,zt=0},G.onpointerup=()=>{nt&&(nt.m<7&&(Ct(),It(),b.kick((Math.random()-.5)*4,2,3)),nt=null,zt=0)},G.onpointercancel=()=>nt=null,y.onclick=()=>{let q=c.pop();q&&(n=fs(q),y.disabled=!c.length,ke(!0),Be())},u(".fg-zf").onclick=()=>{yt(),n=fs(op()),ke(!0),Ct(5.6),D=9,It(330),Be()},u(".fg-ok").onclick=()=>e(r,"fertig"),u(".fg-zr").onclick=()=>{r=s,n=fs(s),e(s,"zurueck")};let Xt=0,U=new Oi,at=q=>{if(o)return;if(l=requestAnimationFrame(at),!i.isConnected){et();return}let V=Math.min(.05,(q-St)/1e3);if(St=q,document.hidden)return;let Ht=G.clientWidth,Pt=G.clientHeight;if(!Ht||!Pt||!F)return;let L=Math.min(2,devicePixelRatio||1),E=Math.round(Ht*L),K=Math.round(Pt*L);(d.width!==E||d.height!==K)&&(d.width=E,d.height=K),nt||(M+=D*V,D*=Math.exp(-3.2*V),zt+=V,zt>2.5&&Math.abs(D)<.05&&(M+=(Math.round((M+.35)/(2*Qe))*2*Qe-.35+Math.sin(q/1400)*.35-M)*Math.min(1,V*1.6))),C-=17*V,T+=C*V,T<0&&(C<-1.5?(tt+=-C*1.4,C=-C*.28):C=0,T=0),tt+=(-k*230-tt*11)*V,k+=tt*V,k=Math.max(-.28,Math.min(.35,k)),Z+=(st-Z)*Math.min(1,V*7),Jc();let ut=F.userData,At=Math.sin(q/620)*.006;Ts.rotation.set(0,M,Math.sin(q/900)*.012),Ts.scale.set(1+k*.5-At,1-k*.75+At,1+k*.5-At),Ts.position.set(0,T+ut.lo*(1-Ts.scale.y),0),w.position.set(Math.sin(M)*.25,T+k*.55,Math.cos(M)*.25),w.quaternion.setFromEuler(U.set(0,M,0)),b.step(V);let Mt=Math.tan(R.fov*Qe/360),me=Ht/Pt,Lt=Math.max(3.75,ut.hi-ut.lo+.1,Math.min(ut.br,2.2)*2/me)*1.17,Yt=Math.min(ut.hi-ut.ky,ut.kr*3),Te=Me(Lt,Math.min(Lt,Math.max(ut.kr*4.6,Yt+ut.kr*2)*1.05),Z),Dt=Me(ut.lo+Lt*.435,ut.ky+(Yt-ut.kr*1.5)/2+Te*.035,Z),Qt=Te/2/Mt;if(R.aspect=me,R.position.set(0,Dt+Qt*.06,Qt),R.lookAt(0,Dt,0),R.updateProjectionMatrix(),p.uniforms.uD.value=Te*.0062,pp(F,m,p,E,K,R),Nu(d,E,K),oe.length&&q-Xt>30&&!nt){let Ee=performance.now();do oe.shift()();while(oe.length&&performance.now()-Ee<9);Xt=performance.now()}};function et(){if(!o&&(o=!0,cancelAnimationFrame(l),cancelAnimationFrame(qt),clearTimeout(he),oe=[],jt.clear(),N&&N.dispose(),m.dispose(),p.dispose(),Rt))try{Rt.close()}catch{}}return h.textContent=Du(r),v.children[0].onclick(),pe(),Le(),l=requestAnimationFrame(at),{stop:et,code:()=>r}}var p_={wackel:(i,t)=>{Jc(),Ua.userData.u.uW.value.set(...i),Ua.userData.u.uX.value.set(...t)},bau:(i,t)=>t?Mo(fs(i),t):cp(fs(i)),enc:yo,dec:fs,F:Or};window.FIGUR=Vu;window.PARC=Iu;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
