(()=>{var Ap=Object.defineProperty;var nf=(i,t)=>{for(var e in t)Ap(i,e,{get:t[e],enumerable:!0})};var Du={};nf(Du,{INFO:()=>Ru,PR:()=>Pa,bot:()=>jd,build:()=>Yd,bump:()=>Jd,discY:()=>Lu,ground:()=>ls,knock:()=>La,mkP:()=>Zd,props:()=>$d,run:()=>r_,step:()=>Kd,tick:()=>Iu});var Cp=0,sf=1,Rp=2;var md=1,Ip=2,ks=3,or=0,ii=1,wi=2,rr=0,da=1,rf=2,af=3,of=4,Pp=5,Rr=100,Lp=101,Dp=102,Up=103,Np=104,zp=200,Fp=201,kp=202,Op=203,Yl=204,Zl=205,Bp=206,Vp=207,Hp=208,Gp=209,Wp=210,Xp=211,qp=212,Yp=213,Zp=214,Kl=0,Jl=1,$l=2,xa=3,jl=4,Ql=5,th=6,eh=7,gd=0,Kp=1,Jp=2,ar=0,$p=1,jp=2,Qp=3,mo=4,tm=5,em=6,nm=7;var xd=300,va=301,_a=302,nh=303,ih=304,Wc=306,io=1e3,Pr=1001,sh=1002,Ni=1003,im=1004;var Lo=1005;var bs=1006,fl=1007;var Lr=1008;var Gs=1009,vd=1010,_d=1011,so=1012,xu=1013,Dr=1014,Ss=1015,go=1016,vu=1017,_u=1018,ya=1020,yd=35902,Md=1021,bd=1022,rs=1023,Sd=1024,wd=1025,pa=1026,Ma=1027,yu=1028,Mu=1029,Td=1030,bu=1031;var Su=1033,lc=33776,hc=33777,uc=33778,fc=33779,rh=35840,ah=35841,oh=35842,ch=35843,lh=36196,hh=37492,uh=37496,fh=37808,dh=37809,ph=37810,mh=37811,gh=37812,xh=37813,vh=37814,_h=37815,yh=37816,Mh=37817,bh=37818,Sh=37819,wh=37820,Th=37821,dc=36492,Eh=36494,Ah=36495,Ed=36283,Ch=36284,Rh=36285,Ih=36286;var pc=2300,Ph=2301,dl=2302,cf=2400,lf=2401,hf=2402;var sm=3200,rm=3201;var Ad=0,am=1,ir="",li="srgb",Ca="srgb-linear",Xc="linear",_n="srgb";var qr=7680;var uf=519,om=512,cm=513,lm=514,Cd=515,hm=516,um=517,fm=518,dm=519,Lh=35044;var ff="300 es",Bs=2e3,mc=2001,cr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pl=Math.PI/180,Dh=180/Math.PI;function Vs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(di[i&255]+di[i>>8&255]+di[i>>16&255]+di[i>>24&255]+"-"+di[t&255]+di[t>>8&255]+"-"+di[t>>16&15|64]+di[t>>24&255]+"-"+di[e&63|128]+di[e>>8&255]+"-"+di[e>>16&255]+di[e>>24&255]+di[n&255]+di[n>>8&255]+di[n>>16&255]+di[n>>24&255]).toLowerCase()}function mi(i,t,e){return Math.max(t,Math.min(e,i))}function pm(i,t){return(i%t+t)%t}function ml(i,t,e){return(1-e)*i+e*t}function Ms(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var oe=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(mi(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],f=n[4],d=n[7],h=n[2],u=n[5],v=n[8],y=s[0],m=s[3],p=s[6],I=s[1],T=s[4],b=s[7],F=s[2],z=s[5],M=s[8];return r[0]=a*y+o*I+c*F,r[3]=a*m+o*T+c*z,r[6]=a*p+o*b+c*M,r[1]=l*y+f*I+d*F,r[4]=l*m+f*T+d*z,r[7]=l*p+f*b+d*M,r[2]=h*y+u*I+v*F,r[5]=h*m+u*T+v*z,r[8]=h*p+u*b+v*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8];return e*a*f-e*o*l-n*r*f+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],d=f*a-o*l,h=o*c-f*r,u=l*r-a*c,v=e*d+n*h+s*u;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return t[0]=d*y,t[1]=(s*l-f*n)*y,t[2]=(o*n-s*a)*y,t[3]=h*y,t[4]=(f*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=u*y,t[7]=(n*c-l*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(gl.makeScale(t,e)),this}rotate(t){return this.premultiply(gl.makeRotation(-t)),this}translate(t,e){return this.premultiply(gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gl=new $e;function Rd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function gc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mm(){let i=gc("canvas");return i.style.display="block",i}var df={};function $a(i){i in df||(df[i]=!0,console.warn(i))}function gm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function xm(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function vm(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var hn={enabled:!0,workingColorSpace:Ca,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_n&&(i.r=Hs(i.r),i.g=Hs(i.g),i.b=Hs(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_n&&(i.r=ma(i.r),i.g=ma(i.g),i.b=ma(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ir?Xc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ma(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pf=[.64,.33,.3,.6,.15,.06],mf=[.2126,.7152,.0722],gf=[.3127,.329],xf=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vf=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);hn.define({[Ca]:{primaries:pf,whitePoint:gf,transfer:Xc,toXYZ:xf,fromXYZ:vf,luminanceCoefficients:mf,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:pf,whitePoint:gf,transfer:_n,toXYZ:xf,fromXYZ:vf,luminanceCoefficients:mf,outputColorSpaceConfig:{drawingBufferColorSpace:li}}});var Yr,Uh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Yr===void 0&&(Yr=gc("canvas")),Yr.width=t.width,Yr.height=t.height;let n=Yr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Yr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=gc("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hs(e[n]/255)*255):e[n]=Hs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_m=0,xc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Vs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xl(s[a].image)):r.push(xl(s[a]))}else r=xl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ym=0,Ii=class i extends cr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Pr,s=Pr,r=bs,a=Lr,o=rs,c=Gs,l=i.DEFAULT_ANISOTROPY,f=ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Vs(),this.name="",this.source=new xc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case io:t.x=t.x-Math.floor(t.x);break;case Pr:t.x=t.x<0?0:1;break;case sh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case io:t.y=t.y-Math.floor(t.y);break;case Pr:t.y=t.y<0?0:1;break;case sh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ii.DEFAULT_IMAGE=null;Ii.DEFAULT_MAPPING=xd;Ii.DEFAULT_ANISOTROPY=1;var zn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],f=c[4],d=c[8],h=c[1],u=c[5],v=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(f-h)<.01&&Math.abs(d-y)<.01&&Math.abs(v-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+y)<.1&&Math.abs(v+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,b=(u+1)/2,F=(p+1)/2,z=(f+h)/4,M=(d+y)/4,D=(v+m)/4;return T>b&&T>F?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=z/n,r=M/n):b>F?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=z/s,r=D/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=M/r,s=D/r),this.set(n,s,r,e),this}let I=Math.sqrt((m-v)*(m-v)+(d-y)*(d-y)+(h-f)*(h-f));return Math.abs(I)<.001&&(I=1),this.x=(m-v)/I,this.y=(d-y)/I,this.z=(h-f)/I,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nh=class extends cr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new zn(0,0,t,e),this.scissorTest=!1,this.viewport=new zn(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bs,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ii(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new xc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ws=class extends Nh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},vc=class extends Ii{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ni,this.minFilter=Ni,this.wrapR=Pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zh=class extends Ii{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ni,this.minFilter=Ni,this.wrapR=Pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],f=n[s+2],d=n[s+3],h=r[a+0],u=r[a+1],v=r[a+2],y=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=d;return}if(o===1){t[e+0]=h,t[e+1]=u,t[e+2]=v,t[e+3]=y;return}if(d!==y||c!==h||l!==u||f!==v){let m=1-o,p=c*h+l*u+f*v+d*y,I=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let F=Math.sqrt(T),z=Math.atan2(F,p*I);m=Math.sin(m*z)/F,o=Math.sin(o*z)/F}let b=o*I;if(c=c*m+h*b,l=l*m+u*b,f=f*m+v*b,d=d*m+y*b,m===1-o){let F=1/Math.sqrt(c*c+l*l+f*f+d*d);c*=F,l*=F,f*=F,d*=F}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],f=n[s+3],d=r[a],h=r[a+1],u=r[a+2],v=r[a+3];return t[e]=o*v+f*d+c*u-l*h,t[e+1]=c*v+f*h+l*d-o*u,t[e+2]=l*v+f*u+o*h-c*d,t[e+3]=f*v-o*d-c*h-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),f=o(s/2),d=o(r/2),h=c(n/2),u=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=h*f*d+l*u*v,this._y=l*u*d-h*f*v,this._z=l*f*v+h*u*d,this._w=l*f*d-h*u*v;break;case"YXZ":this._x=h*f*d+l*u*v,this._y=l*u*d-h*f*v,this._z=l*f*v-h*u*d,this._w=l*f*d+h*u*v;break;case"ZXY":this._x=h*f*d-l*u*v,this._y=l*u*d+h*f*v,this._z=l*f*v+h*u*d,this._w=l*f*d-h*u*v;break;case"ZYX":this._x=h*f*d-l*u*v,this._y=l*u*d+h*f*v,this._z=l*f*v-h*u*d,this._w=l*f*d+h*u*v;break;case"YZX":this._x=h*f*d+l*u*v,this._y=l*u*d+h*f*v,this._z=l*f*v-h*u*d,this._w=l*f*d-h*u*v;break;case"XZY":this._x=h*f*d-l*u*v,this._y=l*u*d-h*f*v,this._z=l*f*v+h*u*d,this._w=l*f*d+h*u*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],f=e[6],d=e[10],h=n+o+d;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(f-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(f-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+f)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(mi(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,f=e._w;return this._x=n*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-n*l,this._z=r*f+a*l+n*c-s*o,this._w=a*f-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,o),d=Math.sin((1-e)*f)/l,h=Math.sin(e*f)/l;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_f.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_f.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),f=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*f,this.y=n+c*f+o*l-r*d,this.z=s+c*d+r*f-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vl.copy(this).projectOnVector(t),this.sub(vl)}reflect(t){return this.sub(vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(mi(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vl=new G,_f=new kn,Xs=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ns.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ns.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ns.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ns):ns.fromBufferAttribute(r,a),ns.applyMatrix4(t.matrixWorld),this.expandByPoint(ns);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Do.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(t.matrixWorld),this.union(Do)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ns),ns.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ha),Uo.subVectors(this.max,Ha),Zr.subVectors(t.a,Ha),Kr.subVectors(t.b,Ha),Jr.subVectors(t.c,Ha),$s.subVectors(Kr,Zr),js.subVectors(Jr,Kr),br.subVectors(Zr,Jr);let e=[0,-$s.z,$s.y,0,-js.z,js.y,0,-br.z,br.y,$s.z,0,-$s.x,js.z,0,-js.x,br.z,0,-br.x,-$s.y,$s.x,0,-js.y,js.x,0,-br.y,br.x,0];return!_l(e,Zr,Kr,Jr,Uo)||(e=[1,0,0,0,1,0,0,0,1],!_l(e,Zr,Kr,Jr,Uo))?!1:(No.crossVectors($s,js),e=[No.x,No.y,No.z],_l(e,Zr,Kr,Jr,Uo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ns).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ns).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ds),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ds=[new G,new G,new G,new G,new G,new G,new G,new G],ns=new G,Do=new Xs,Zr=new G,Kr=new G,Jr=new G,$s=new G,js=new G,br=new G,Ha=new G,Uo=new G,No=new G,Sr=new G;function _l(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Sr.fromArray(i,r);let o=s.x*Math.abs(Sr.x)+s.y*Math.abs(Sr.y)+s.z*Math.abs(Sr.z),c=t.dot(Sr),l=e.dot(Sr),f=n.dot(Sr);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var Mm=new Xs,Ga=new G,yl=new G,lr=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Mm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ga.subVectors(t,this.center);let e=Ga.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ga,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ga.copy(t.center).add(yl)),this.expandByPoint(Ga.copy(t.center).sub(yl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Us=new G,Ml=new G,zo=new G,Qs=new G,bl=new G,Fo=new G,Sl=new G,_c=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Us.copy(this.origin).addScaledVector(this.direction,e),Us.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ml.copy(t).add(e).multiplyScalar(.5),zo.copy(e).sub(t).normalize(),Qs.copy(this.origin).sub(Ml);let r=t.distanceTo(e)*.5,a=-this.direction.dot(zo),o=Qs.dot(this.direction),c=-Qs.dot(zo),l=Qs.lengthSq(),f=Math.abs(1-a*a),d,h,u,v;if(f>0)if(d=a*c-o,h=a*o-c,v=r*f,d>=0)if(h>=-v)if(h<=v){let y=1/f;d*=y,h*=y,u=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*c)+l;else h<=-v?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+h*(h+2*c)+l):h<=v?(d=0,h=Math.min(Math.max(-r,-c),r),u=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ml).addScaledVector(zo,h),u}intersectSphere(t,e){Us.subVectors(t.center,this.origin);let n=Us.dot(this.direction),s=Us.dot(Us)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),f>=0?(r=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,c=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,c=(t.min.z-h.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Us)!==null}intersectTriangle(t,e,n,s,r){bl.subVectors(e,t),Fo.subVectors(n,t),Sl.crossVectors(bl,Fo);let a=this.direction.dot(Sl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qs.subVectors(this.origin,t);let c=o*this.direction.dot(Fo.crossVectors(Qs,Fo));if(c<0)return null;let l=o*this.direction.dot(bl.cross(Qs));if(l<0||c+l>a)return null;let f=-o*Qs.dot(Sl);return f<0?null:this.at(f/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gn=class i{constructor(t,e,n,s,r,a,o,c,l,f,d,h,u,v,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,f,d,h,u,v,y,m)}set(t,e,n,s,r,a,o,c,l,f,d,h,u,v,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=f,p[10]=d,p[14]=h,p[3]=u,p[7]=v,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/$r.setFromMatrixColumn(t,0).length(),r=1/$r.setFromMatrixColumn(t,1).length(),a=1/$r.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*f,u=a*d,v=o*f,y=o*d;e[0]=c*f,e[4]=-c*d,e[8]=l,e[1]=u+v*l,e[5]=h-y*l,e[9]=-o*c,e[2]=y-h*l,e[6]=v+u*l,e[10]=a*c}else if(t.order==="YXZ"){let h=c*f,u=c*d,v=l*f,y=l*d;e[0]=h+y*o,e[4]=v*o-u,e[8]=a*l,e[1]=a*d,e[5]=a*f,e[9]=-o,e[2]=u*o-v,e[6]=y+h*o,e[10]=a*c}else if(t.order==="ZXY"){let h=c*f,u=c*d,v=l*f,y=l*d;e[0]=h-y*o,e[4]=-a*d,e[8]=v+u*o,e[1]=u+v*o,e[5]=a*f,e[9]=y-h*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let h=a*f,u=a*d,v=o*f,y=o*d;e[0]=c*f,e[4]=v*l-u,e[8]=h*l+y,e[1]=c*d,e[5]=y*l+h,e[9]=u*l-v,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let h=a*c,u=a*l,v=o*c,y=o*l;e[0]=c*f,e[4]=y-h*d,e[8]=v*d+u,e[1]=d,e[5]=a*f,e[9]=-o*f,e[2]=-l*f,e[6]=u*d+v,e[10]=h-y*d}else if(t.order==="XZY"){let h=a*c,u=a*l,v=o*c,y=o*l;e[0]=c*f,e[4]=-d,e[8]=l*f,e[1]=h*d+y,e[5]=a*f,e[9]=u*d-v,e[2]=v*d-u,e[6]=o*f,e[10]=y*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bm,t,Sm)}lookAt(t,e,n){let s=this.elements;return Di.subVectors(t,e),Di.lengthSq()===0&&(Di.z=1),Di.normalize(),tr.crossVectors(n,Di),tr.lengthSq()===0&&(Math.abs(n.z)===1?Di.x+=1e-4:Di.z+=1e-4,Di.normalize(),tr.crossVectors(n,Di)),tr.normalize(),ko.crossVectors(Di,tr),s[0]=tr.x,s[4]=ko.x,s[8]=Di.x,s[1]=tr.y,s[5]=ko.y,s[9]=Di.y,s[2]=tr.z,s[6]=ko.z,s[10]=Di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],f=n[1],d=n[5],h=n[9],u=n[13],v=n[2],y=n[6],m=n[10],p=n[14],I=n[3],T=n[7],b=n[11],F=n[15],z=s[0],M=s[4],D=s[8],C=s[12],E=s[1],k=s[5],j=s[9],Z=s[13],it=s[2],wt=s[6],ot=s[10],Dt=s[14],tt=s[3],Wt=s[7],ce=s[11],me=s[15];return r[0]=a*z+o*E+c*it+l*tt,r[4]=a*M+o*k+c*wt+l*Wt,r[8]=a*D+o*j+c*ot+l*ce,r[12]=a*C+o*Z+c*Dt+l*me,r[1]=f*z+d*E+h*it+u*tt,r[5]=f*M+d*k+h*wt+u*Wt,r[9]=f*D+d*j+h*ot+u*ce,r[13]=f*C+d*Z+h*Dt+u*me,r[2]=v*z+y*E+m*it+p*tt,r[6]=v*M+y*k+m*wt+p*Wt,r[10]=v*D+y*j+m*ot+p*ce,r[14]=v*C+y*Z+m*Dt+p*me,r[3]=I*z+T*E+b*it+F*tt,r[7]=I*M+T*k+b*wt+F*Wt,r[11]=I*D+T*j+b*ot+F*ce,r[15]=I*C+T*Z+b*Dt+F*me,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],f=t[2],d=t[6],h=t[10],u=t[14],v=t[3],y=t[7],m=t[11],p=t[15];return v*(+r*c*d-s*l*d-r*o*h+n*l*h+s*o*u-n*c*u)+y*(+e*c*u-e*l*h+r*a*h-s*a*u+s*l*f-r*c*f)+m*(+e*l*d-e*o*u-r*a*d+n*a*u+r*o*f-n*l*f)+p*(-s*o*f-e*c*d+e*o*h+s*a*d-n*a*h+n*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],d=t[9],h=t[10],u=t[11],v=t[12],y=t[13],m=t[14],p=t[15],I=d*m*l-y*h*l+y*c*u-o*m*u-d*c*p+o*h*p,T=v*h*l-f*m*l-v*c*u+a*m*u+f*c*p-a*h*p,b=f*y*l-v*d*l+v*o*u-a*y*u-f*o*p+a*d*p,F=v*d*c-f*y*c-v*o*h+a*y*h+f*o*m-a*d*m,z=e*I+n*T+s*b+r*F;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/z;return t[0]=I*M,t[1]=(y*h*r-d*m*r-y*s*u+n*m*u+d*s*p-n*h*p)*M,t[2]=(o*m*r-y*c*r+y*s*l-n*m*l-o*s*p+n*c*p)*M,t[3]=(d*c*r-o*h*r-d*s*l+n*h*l+o*s*u-n*c*u)*M,t[4]=T*M,t[5]=(f*m*r-v*h*r+v*s*u-e*m*u-f*s*p+e*h*p)*M,t[6]=(v*c*r-a*m*r-v*s*l+e*m*l+a*s*p-e*c*p)*M,t[7]=(a*h*r-f*c*r+f*s*l-e*h*l-a*s*u+e*c*u)*M,t[8]=b*M,t[9]=(v*d*r-f*y*r-v*n*u+e*y*u+f*n*p-e*d*p)*M,t[10]=(a*y*r-v*o*r+v*n*l-e*y*l-a*n*p+e*o*p)*M,t[11]=(f*o*r-a*d*r-f*n*l+e*d*l+a*n*u-e*o*u)*M,t[12]=F*M,t[13]=(f*y*s-v*d*s+v*n*h-e*y*h-f*n*m+e*d*m)*M,t[14]=(v*o*s-a*y*s-v*n*c+e*y*c+a*n*m-e*o*m)*M,t[15]=(a*d*s-f*o*s+f*n*c-e*d*c-a*n*h+e*o*h)*M,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,f=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+n,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,f=a+a,d=o+o,h=r*l,u=r*f,v=r*d,y=a*f,m=a*d,p=o*d,I=c*l,T=c*f,b=c*d,F=n.x,z=n.y,M=n.z;return s[0]=(1-(y+p))*F,s[1]=(u+b)*F,s[2]=(v-T)*F,s[3]=0,s[4]=(u-b)*z,s[5]=(1-(h+p))*z,s[6]=(m+I)*z,s[7]=0,s[8]=(v+T)*M,s[9]=(m-I)*M,s[10]=(1-(h+y))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=$r.set(s[0],s[1],s[2]).length(),a=$r.set(s[4],s[5],s[6]).length(),o=$r.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],is.copy(this);let l=1/r,f=1/a,d=1/o;return is.elements[0]*=l,is.elements[1]*=l,is.elements[2]*=l,is.elements[4]*=f,is.elements[5]*=f,is.elements[6]*=f,is.elements[8]*=d,is.elements[9]*=d,is.elements[10]*=d,e.setFromRotationMatrix(is),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Bs){let c=this.elements,l=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),h=(n+s)/(n-s),u,v;if(o===Bs)u=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===mc)u=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Bs){let c=this.elements,l=1/(e-t),f=1/(n-s),d=1/(a-r),h=(e+t)*l,u=(n+s)*f,v,y;if(o===Bs)v=(a+r)*d,y=-2*d;else if(o===mc)v=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=y,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$r=new G,is=new gn,bm=new G(0,0,0),Sm=new G(1,1,1),tr=new G,ko=new G,Di=new G,yf=new gn,Mf=new kn,zi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],d=s[2],h=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(mi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-mi(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(mi(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-mi(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(mi(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-mi(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mf.setFromEuler(this),this.setFromQuaternion(Mf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";var yc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wm=0,bf=new G,jr=new kn,Ns=new gn,Oo=new G,Wa=new G,Tm=new G,Em=new kn,Sf=new G(1,0,0),wf=new G(0,1,0),Tf=new G(0,0,1),Ef={type:"added"},Am={type:"removed"},Qr={type:"childadded",child:null},wl={type:"childremoved",child:null},Bn=class i extends cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new zi,n=new kn,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gn},normalMatrix:{value:new $e}}),this.matrix=new gn,this.matrixWorld=new gn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return jr.setFromAxisAngle(t,e),this.quaternion.multiply(jr),this}rotateOnWorldAxis(t,e){return jr.setFromAxisAngle(t,e),this.quaternion.premultiply(jr),this}rotateX(t){return this.rotateOnAxis(Sf,t)}rotateY(t){return this.rotateOnAxis(wf,t)}rotateZ(t){return this.rotateOnAxis(Tf,t)}translateOnAxis(t,e){return bf.copy(t).applyQuaternion(this.quaternion),this.position.add(bf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sf,t)}translateY(t){return this.translateOnAxis(wf,t)}translateZ(t){return this.translateOnAxis(Tf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ns.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oo.copy(t):Oo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ns.lookAt(Wa,Oo,this.up):Ns.lookAt(Oo,Wa,this.up),this.quaternion.setFromRotationMatrix(Ns),s&&(Ns.extractRotation(s.matrixWorld),jr.setFromRotationMatrix(Ns),this.quaternion.premultiply(jr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ef),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Am),wl.child=t,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ef),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,t,Tm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,Em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),f=a(t.images),d=a(t.shapes),h=a(t.skeletons),u=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Bn.DEFAULT_UP=new G(0,1,0);Bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ss=new G,zs=new G,Tl=new G,Fs=new G,ta=new G,ea=new G,Af=new G,El=new G,Al=new G,Cl=new G,Rl=new zn,Il=new zn,Pl=new zn,sr=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ss.subVectors(t,e),s.cross(ss);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ss.subVectors(s,e),zs.subVectors(n,e),Tl.subVectors(t,e);let a=ss.dot(ss),o=ss.dot(zs),c=ss.dot(Tl),l=zs.dot(zs),f=zs.dot(Tl),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,u=(l*c-o*f)*h,v=(a*f-o*c)*h;return r.set(1-u-v,v,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fs)===null?!1:Fs.x>=0&&Fs.y>=0&&Fs.x+Fs.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Fs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fs.x),c.addScaledVector(a,Fs.y),c.addScaledVector(o,Fs.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Rl.setScalar(0),Il.setScalar(0),Pl.setScalar(0),Rl.fromBufferAttribute(t,e),Il.fromBufferAttribute(t,n),Pl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Rl,r.x),a.addScaledVector(Il,r.y),a.addScaledVector(Pl,r.z),a}static isFrontFacing(t,e,n,s){return ss.subVectors(n,e),zs.subVectors(t,e),ss.cross(zs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ss.subVectors(this.c,this.b),zs.subVectors(this.a,this.b),ss.cross(zs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ta.subVectors(s,n),ea.subVectors(r,n),El.subVectors(t,n);let c=ta.dot(El),l=ea.dot(El);if(c<=0&&l<=0)return e.copy(n);Al.subVectors(t,s);let f=ta.dot(Al),d=ea.dot(Al);if(f>=0&&d<=f)return e.copy(s);let h=c*d-f*l;if(h<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(n).addScaledVector(ta,a);Cl.subVectors(t,r);let u=ta.dot(Cl),v=ea.dot(Cl);if(v>=0&&u<=v)return e.copy(r);let y=u*l-c*v;if(y<=0&&l>=0&&v<=0)return o=l/(l-v),e.copy(n).addScaledVector(ea,o);let m=f*v-u*d;if(m<=0&&d-f>=0&&u-v>=0)return Af.subVectors(r,s),o=(d-f)/(d-f+(u-v)),e.copy(s).addScaledVector(Af,o);let p=1/(m+y+h);return a=y*p,o=h*p,e.copy(n).addScaledVector(ta,a).addScaledVector(ea,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},er={h:0,s:0,l:0},Bo={h:0,s:0,l:0};function Ll(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=li){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,hn.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=hn.workingColorSpace){return this.r=t,this.g=e,this.b=n,hn.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=hn.workingColorSpace){if(t=pm(t,1),e=mi(e,0,1),n=mi(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ll(a,r,t+1/3),this.g=Ll(a,r,t),this.b=Ll(a,r,t-1/3)}return hn.toWorkingColorSpace(this,s),this}setStyle(t,e=li){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=li){let n=Id[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}copyLinearToSRGB(t){return this.r=ma(t.r),this.g=ma(t.g),this.b=ma(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=li){return hn.fromWorkingColorSpace(pi.copy(this),t),Math.round(mi(pi.r*255,0,255))*65536+Math.round(mi(pi.g*255,0,255))*256+Math.round(mi(pi.b*255,0,255))}getHexString(t=li){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=hn.workingColorSpace){hn.fromWorkingColorSpace(pi.copy(this),e);let n=pi.r,s=pi.g,r=pi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=f<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=hn.workingColorSpace){return hn.fromWorkingColorSpace(pi.copy(this),e),t.r=pi.r,t.g=pi.g,t.b=pi.b,t}getStyle(t=li){hn.fromWorkingColorSpace(pi.copy(this),t);let e=pi.r,n=pi.g,s=pi.b;return t!==li?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(er),this.setHSL(er.h+t,er.s+e,er.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(er),t.getHSL(Bo);let n=ml(er.h,Bo.h,e),s=ml(er.s,Bo.s,e),r=ml(er.l,Bo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pi=new Ne;Ne.NAMES=Id;var Cm=0,qs=class extends cr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Vs(),this.name="",this.blending=da,this.side=or,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=Zl,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qr,this.stencilZFail=qr,this.stencilZPass=qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==da&&(n.blending=this.blending),this.side!==or&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yl&&(n.blendSrc=this.blendSrc),this.blendDst!==Zl&&(n.blendDst=this.blendDst),this.blendEquation!==Rr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Pi=class extends qs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=gd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Gn=new G,Vo=new oe,En=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lh,this.updateRanges=[],this.gpuType=Ss,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vo.fromBufferAttribute(this,e),Vo.applyMatrix3(t),this.setXY(e,Vo.x,Vo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix3(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ms(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=yn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ms(e,this.array)),e}setX(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ms(e,this.array)),e}setY(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ms(e,this.array)),e}setZ(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ms(e,this.array)),e}setW(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),s=yn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),s=yn(s,this.array),r=yn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lh&&(t.usage=this.usage),t}};var Mc=class extends En{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var bc=class extends En{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fn=class extends En{constructor(t,e,n){super(new Float32Array(t),e,n)}},Rm=0,qi=new gn,Dl=new Bn,na=new G,Ui=new Xs,Xa=new Xs,ei=new G,Un=class i extends cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rd(t)?bc:Mc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qi.makeRotationFromQuaternion(t),this.applyMatrix4(qi),this}rotateX(t){return qi.makeRotationX(t),this.applyMatrix4(qi),this}rotateY(t){return qi.makeRotationY(t),this.applyMatrix4(qi),this}rotateZ(t){return qi.makeRotationZ(t),this.applyMatrix4(qi),this}translate(t,e,n){return qi.makeTranslation(t,e,n),this.applyMatrix4(qi),this}scale(t,e,n){return qi.makeScale(t,e,n),this.applyMatrix4(qi),this}lookAt(t){return Dl.lookAt(t),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(na).negate(),this.translate(na.x,na.y,na.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fn(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ui.setFromBufferAttribute(r),this.morphTargetsRelative?(ei.addVectors(this.boundingBox.min,Ui.min),this.boundingBox.expandByPoint(ei),ei.addVectors(this.boundingBox.max,Ui.max),this.boundingBox.expandByPoint(ei)):(this.boundingBox.expandByPoint(Ui.min),this.boundingBox.expandByPoint(Ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Ui.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Xa.setFromBufferAttribute(o),this.morphTargetsRelative?(ei.addVectors(Ui.min,Xa.min),Ui.expandByPoint(ei),ei.addVectors(Ui.max,Xa.max),Ui.expandByPoint(ei)):(Ui.expandByPoint(Xa.min),Ui.expandByPoint(Xa.max))}Ui.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ei.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ei));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)ei.fromBufferAttribute(o,l),c&&(na.fromBufferAttribute(t,l),ei.add(na)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new En(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new G,c[D]=new G;let l=new G,f=new G,d=new G,h=new oe,u=new oe,v=new oe,y=new G,m=new G;function p(D,C,E){l.fromBufferAttribute(n,D),f.fromBufferAttribute(n,C),d.fromBufferAttribute(n,E),h.fromBufferAttribute(r,D),u.fromBufferAttribute(r,C),v.fromBufferAttribute(r,E),f.sub(l),d.sub(l),u.sub(h),v.sub(h);let k=1/(u.x*v.y-v.x*u.y);isFinite(k)&&(y.copy(f).multiplyScalar(v.y).addScaledVector(d,-u.y).multiplyScalar(k),m.copy(d).multiplyScalar(u.x).addScaledVector(f,-v.x).multiplyScalar(k),o[D].add(y),o[C].add(y),o[E].add(y),c[D].add(m),c[C].add(m),c[E].add(m))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let D=0,C=I.length;D<C;++D){let E=I[D],k=E.start,j=E.count;for(let Z=k,it=k+j;Z<it;Z+=3)p(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let T=new G,b=new G,F=new G,z=new G;function M(D){F.fromBufferAttribute(s,D),z.copy(F);let C=o[D];T.copy(C),T.sub(F.multiplyScalar(F.dot(C))).normalize(),b.crossVectors(z,C);let k=b.dot(c[D])<0?-1:1;a.setXYZW(D,T.x,T.y,T.z,k)}for(let D=0,C=I.length;D<C;++D){let E=I[D],k=E.start,j=E.count;for(let Z=k,it=k+j;Z<it;Z+=3)M(t.getX(Z+0)),M(t.getX(Z+1)),M(t.getX(Z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new En(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let s=new G,r=new G,a=new G,o=new G,c=new G,l=new G,f=new G,d=new G;if(t)for(let h=0,u=t.count;h<u;h+=3){let v=t.getX(h+0),y=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(f),c.add(f),l.add(f),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,u=e.count;h<u;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ei.fromBufferAttribute(t,e),ei.normalize(),t.setXYZ(e,ei.x,ei.y,ei.z)}toNonIndexed(){function t(o,c){let l=o.array,f=o.itemSize,d=o.normalized,h=new l.constructor(c.length*f),u=0,v=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?u=c[y]*o.data.stride+o.offset:u=c[y]*f;for(let p=0;p<f;p++)h[v++]=l[u++]}return new En(h,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,d=l.length;f<d;f++){let h=l[f],u=t(h,n);c.push(u)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let d=0,h=l.length;d<h;d++){let u=l[d];f.push(u.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],d=r[l];for(let h=0,u=d.length;h<u;h++)f.push(d[h].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,f=a.length;l<f;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cf=new gn,wr=new _c,Ho=new lr,Rf=new G,Go=new G,Wo=new G,Xo=new G,Ul=new G,qo=new G,If=new G,Yo=new G,Fn=class extends Bn{constructor(t=new Un,e=new Pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){qo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=o[c],d=r[c];f!==0&&(Ul.fromBufferAttribute(d,t),a?qo.addScaledVector(Ul,f):qo.addScaledVector(Ul.sub(e),f))}e.add(qo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(r),wr.copy(t.ray).recast(t.near),!(Ho.containsPoint(wr.origin)===!1&&(wr.intersectSphere(Ho,Rf)===null||wr.origin.distanceToSquared(Rf)>(t.far-t.near)**2))&&(Cf.copy(r).invert(),wr.copy(t.ray).applyMatrix4(Cf),!(n.boundingBox!==null&&wr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,wr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,h=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=h.length;v<y;v++){let m=h[v],p=a[m.materialIndex],I=Math.max(m.start,u.start),T=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let b=I,F=T;b<F;b+=3){let z=o.getX(b),M=o.getX(b+1),D=o.getX(b+2);s=Zo(this,p,t,n,l,f,d,z,M,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let m=v,p=y;m<p;m+=3){let I=o.getX(m),T=o.getX(m+1),b=o.getX(m+2);s=Zo(this,a,t,n,l,f,d,I,T,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,y=h.length;v<y;v++){let m=h[v],p=a[m.materialIndex],I=Math.max(m.start,u.start),T=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let b=I,F=T;b<F;b+=3){let z=b,M=b+1,D=b+2;s=Zo(this,p,t,n,l,f,d,z,M,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,u.start),y=Math.min(c.count,u.start+u.count);for(let m=v,p=y;m<p;m+=3){let I=m,T=m+1,b=m+2;s=Zo(this,a,t,n,l,f,d,I,T,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Im(i,t,e,n,s,r,a,o){let c;if(t.side===ii?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===or,o),c===null)return null;Yo.copy(o),Yo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Yo);return l<e.near||l>e.far?null:{distance:l,point:Yo.clone(),object:i}}function Zo(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Go),i.getVertexPosition(c,Wo),i.getVertexPosition(l,Xo);let f=Im(i,t,e,n,Go,Wo,Xo,If);if(f){let d=new G;sr.getBarycoord(If,Go,Wo,Xo,d),s&&(f.uv=sr.getInterpolatedAttribute(s,o,c,l,d,new oe)),r&&(f.uv1=sr.getInterpolatedAttribute(r,o,c,l,d,new oe)),a&&(f.normal=sr.getInterpolatedAttribute(a,o,c,l,d,new G),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new G,materialIndex:0};sr.getNormal(Go,Wo,Xo,h.normal),f.face=h,f.barycoord=d}return f}var hr=class i extends Un{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],d=[],h=0,u=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new fn(l,3)),this.setAttribute("normal",new fn(f,3)),this.setAttribute("uv",new fn(d,2));function v(y,m,p,I,T,b,F,z,M,D,C){let E=b/M,k=F/D,j=b/2,Z=F/2,it=z/2,wt=M+1,ot=D+1,Dt=0,tt=0,Wt=new G;for(let ce=0;ce<ot;ce++){let me=ce*k-Z;for(let Pe=0;Pe<wt;Pe++){let Ge=Pe*E-j;Wt[y]=Ge*I,Wt[m]=me*T,Wt[p]=it,l.push(Wt.x,Wt.y,Wt.z),Wt[y]=0,Wt[m]=0,Wt[p]=z>0?1:-1,f.push(Wt.x,Wt.y,Wt.z),d.push(Pe/M),d.push(1-ce/D),Dt+=1}}for(let ce=0;ce<D;ce++)for(let me=0;me<M;me++){let Pe=h+me+wt*ce,Ge=h+me+wt*(ce+1),yt=h+(me+1)+wt*(ce+1),Lt=h+(me+1)+wt*ce;c.push(Pe,Ge,Lt),c.push(Ge,yt,Lt),tt+=6}o.addGroup(u,tt,C),u+=tt,h+=Dt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ba(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Si(i){let t={};for(let e=0;e<i.length;e++){let n=ba(i[e]);for(let s in n)t[s]=n[s]}return t}function Pm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Pd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:hn.workingColorSpace}var Lm={clone:ba,merge:Si},Dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Li=class extends qs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dm,this.fragmentShader=Um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ba(t.uniforms),this.uniformsGroups=Pm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Sc=class extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gn,this.projectionMatrix=new gn,this.projectionMatrixInverse=new gn,this.coordinateSystem=Bs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},nr=new G,Pf=new oe,Lf=new oe,ni=class extends Sc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Dh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Dh*2*Math.atan(Math.tan(pl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(nr.x,nr.y).multiplyScalar(-t/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(nr.x,nr.y).multiplyScalar(-t/nr.z)}getViewSize(t,e){return this.getViewBounds(t,Pf,Lf),e.subVectors(Lf,Pf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ia=-90,sa=1,Fh=class extends Bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ni(ia,sa,t,e);s.layers=this.layers,this.add(s);let r=new ni(ia,sa,t,e);r.layers=this.layers,this.add(r);let a=new ni(ia,sa,t,e);a.layers=this.layers,this.add(a);let o=new ni(ia,sa,t,e);o.layers=this.layers,this.add(o);let c=new ni(ia,sa,t,e);c.layers=this.layers,this.add(c);let l=new ni(ia,sa,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Bs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===mc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(d,h,u),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},wc=class extends Ii{constructor(t,e,n,s,r,a,o,c,l,f){t=t!==void 0?t:[],e=e!==void 0?e:va,super(t,e,n,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},kh=class extends Ws{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bs}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hr(5,5,5),r=new Li({name:"CubemapFromEquirect",uniforms:ba(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ii,blending:rr});r.uniforms.tEquirect.value=e;let a=new Fn(s,r),o=e.minFilter;return e.minFilter===Lr&&(e.minFilter=bs),new Fh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Nl=new G,Nm=new G,zm=new $e,Os=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Nl.subVectors(n,e).cross(Nm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Nl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zm.getNormalMatrix(t),s=this.coplanarPoint(Nl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Tr=new lr,Ko=new G,ro=class{constructor(t=new Os,e=new Os,n=new Os,s=new Os,r=new Os,a=new Os){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bs){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],f=s[5],d=s[6],h=s[7],u=s[8],v=s[9],y=s[10],m=s[11],p=s[12],I=s[13],T=s[14],b=s[15];if(n[0].setComponents(c-r,h-l,m-u,b-p).normalize(),n[1].setComponents(c+r,h+l,m+u,b+p).normalize(),n[2].setComponents(c+a,h+f,m+v,b+I).normalize(),n[3].setComponents(c-a,h-f,m-v,b-I).normalize(),n[4].setComponents(c-o,h-d,m-y,b-T).normalize(),e===Bs)n[5].setComponents(c+o,h+d,m+y,b+T).normalize();else if(e===mc)n[5].setComponents(o,d,y,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Tr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(t){return Tr.center.set(0,0,0),Tr.radius=.7071067811865476,Tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ko.x=s.normal.x>0?t.max.x:t.min.x,Ko.y=s.normal.y>0?t.max.y:t.min.y,Ko.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ld(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Fm(i){let t=new WeakMap;function e(o,c){let l=o.array,f=o.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,f),o.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let f=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,f);else{d.sort((u,v)=>u.start-v.start);let h=0;for(let u=1;u<d.length;u++){let v=d[h],y=d[u];y.start<=v.start+v.count+1?v.count=Math.max(v.count,y.start+y.count-v.start):(++h,d[h]=y)}d.length=h+1;for(let u=0,v=d.length;u<v;u++){let y=d[u];i.bufferSubData(l,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var as=class i extends Un{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,f=c+1,d=t/o,h=e/c,u=[],v=[],y=[],m=[];for(let p=0;p<f;p++){let I=p*h-a;for(let T=0;T<l;T++){let b=T*d-r;v.push(b,-I,0),y.push(0,0,1),m.push(T/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let I=0;I<o;I++){let T=I+l*p,b=I+l*(p+1),F=I+1+l*(p+1),z=I+1+l*p;u.push(T,b,z),u.push(b,F,z)}this.setIndex(u),this.setAttribute("position",new fn(v,3)),this.setAttribute("normal",new fn(y,3)),this.setAttribute("uv",new fn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Om=`#ifdef USE_ALPHAHASH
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
#endif`,Bm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wm=`#ifdef USE_AOMAP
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
#endif`,Xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qm=`#ifdef USE_BATCHING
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
#endif`,Ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$m=`#ifdef USE_IRIDESCENCE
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
#endif`,jm=`#ifdef USE_BUMPMAP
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,o0=`#define PI 3.141592653589793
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
} // validated`,c0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p0="gl_FragColor = linearToOutputTexel( gl_FragColor );",m0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g0=`#ifdef USE_ENVMAP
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
	
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S0=`#ifdef USE_FOG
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
#endif`,T0=`#ifdef USE_GRADIENTMAP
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
}`,E0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R0=`uniform bool receiveShadow;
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
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,P0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N0=`PhysicalMaterial material;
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
#endif`,z0=`struct PhysicalMaterial {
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
}`,F0=`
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y0=`#if defined( USE_POINTS_UV )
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
#endif`,Z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,j0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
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
#endif`,tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ag=`#ifdef USE_NORMALMAP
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
#endif`,og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bg=`float getShadowMask() {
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
}`,Sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Eg=`#ifdef USE_SKINNING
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
#endif`,Ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pg=`#ifdef USE_TRANSMISSION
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
#endif`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kg=`uniform sampler2D t2D;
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`#include <common>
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
}`,Wg=`#if DEPTH_PACKING == 3200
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
}`,Xg=`#define DISTANCE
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
}`,qg=`#define DISTANCE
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`uniform float scale;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,jg=`uniform vec3 diffuse;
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
}`,Qg=`#define LAMBERT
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
}`,t1=`#define LAMBERT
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
}`,e1=`#define MATCAP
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
}`,n1=`#define MATCAP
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
}`,i1=`#define NORMAL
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
}`,s1=`#define NORMAL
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
}`,r1=`#define PHONG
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
}`,a1=`#define PHONG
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
}`,o1=`#define STANDARD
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
}`,c1=`#define STANDARD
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
}`,l1=`#define TOON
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
}`,h1=`#define TOON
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
}`,u1=`uniform float size;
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
}`,f1=`uniform vec3 diffuse;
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
}`,d1=`#include <common>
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
}`,p1=`uniform vec3 color;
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
}`,m1=`uniform float rotation;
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
}`,g1=`uniform vec3 diffuse;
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
}`,en={alphahash_fragment:km,alphahash_pars_fragment:Om,alphamap_fragment:Bm,alphamap_pars_fragment:Vm,alphatest_fragment:Hm,alphatest_pars_fragment:Gm,aomap_fragment:Wm,aomap_pars_fragment:Xm,batching_pars_vertex:qm,batching_vertex:Ym,begin_vertex:Zm,beginnormal_vertex:Km,bsdfs:Jm,iridescence_fragment:$m,bumpmap_pars_fragment:jm,clipping_planes_fragment:Qm,clipping_planes_pars_fragment:t0,clipping_planes_pars_vertex:e0,clipping_planes_vertex:n0,color_fragment:i0,color_pars_fragment:s0,color_pars_vertex:r0,color_vertex:a0,common:o0,cube_uv_reflection_fragment:c0,defaultnormal_vertex:l0,displacementmap_pars_vertex:h0,displacementmap_vertex:u0,emissivemap_fragment:f0,emissivemap_pars_fragment:d0,colorspace_fragment:p0,colorspace_pars_fragment:m0,envmap_fragment:g0,envmap_common_pars_fragment:x0,envmap_pars_fragment:v0,envmap_pars_vertex:_0,envmap_physical_pars_fragment:I0,envmap_vertex:y0,fog_vertex:M0,fog_pars_vertex:b0,fog_fragment:S0,fog_pars_fragment:w0,gradientmap_pars_fragment:T0,lightmap_pars_fragment:E0,lights_lambert_fragment:A0,lights_lambert_pars_fragment:C0,lights_pars_begin:R0,lights_toon_fragment:P0,lights_toon_pars_fragment:L0,lights_phong_fragment:D0,lights_phong_pars_fragment:U0,lights_physical_fragment:N0,lights_physical_pars_fragment:z0,lights_fragment_begin:F0,lights_fragment_maps:k0,lights_fragment_end:O0,logdepthbuf_fragment:B0,logdepthbuf_pars_fragment:V0,logdepthbuf_pars_vertex:H0,logdepthbuf_vertex:G0,map_fragment:W0,map_pars_fragment:X0,map_particle_fragment:q0,map_particle_pars_fragment:Y0,metalnessmap_fragment:Z0,metalnessmap_pars_fragment:K0,morphinstance_vertex:J0,morphcolor_vertex:$0,morphnormal_vertex:j0,morphtarget_pars_vertex:Q0,morphtarget_vertex:tg,normal_fragment_begin:eg,normal_fragment_maps:ng,normal_pars_fragment:ig,normal_pars_vertex:sg,normal_vertex:rg,normalmap_pars_fragment:ag,clearcoat_normal_fragment_begin:og,clearcoat_normal_fragment_maps:cg,clearcoat_pars_fragment:lg,iridescence_pars_fragment:hg,opaque_fragment:ug,packing:fg,premultiplied_alpha_fragment:dg,project_vertex:pg,dithering_fragment:mg,dithering_pars_fragment:gg,roughnessmap_fragment:xg,roughnessmap_pars_fragment:vg,shadowmap_pars_fragment:_g,shadowmap_pars_vertex:yg,shadowmap_vertex:Mg,shadowmask_pars_fragment:bg,skinbase_vertex:Sg,skinning_pars_vertex:wg,skinning_vertex:Tg,skinnormal_vertex:Eg,specularmap_fragment:Ag,specularmap_pars_fragment:Cg,tonemapping_fragment:Rg,tonemapping_pars_fragment:Ig,transmission_fragment:Pg,transmission_pars_fragment:Lg,uv_pars_fragment:Dg,uv_pars_vertex:Ug,uv_vertex:Ng,worldpos_vertex:zg,background_vert:Fg,background_frag:kg,backgroundCube_vert:Og,backgroundCube_frag:Bg,cube_vert:Vg,cube_frag:Hg,depth_vert:Gg,depth_frag:Wg,distanceRGBA_vert:Xg,distanceRGBA_frag:qg,equirect_vert:Yg,equirect_frag:Zg,linedashed_vert:Kg,linedashed_frag:Jg,meshbasic_vert:$g,meshbasic_frag:jg,meshlambert_vert:Qg,meshlambert_frag:t1,meshmatcap_vert:e1,meshmatcap_frag:n1,meshnormal_vert:i1,meshnormal_frag:s1,meshphong_vert:r1,meshphong_frag:a1,meshphysical_vert:o1,meshphysical_frag:c1,meshtoon_vert:l1,meshtoon_frag:h1,points_vert:u1,points_frag:f1,shadow_vert:d1,shadow_frag:p1,sprite_vert:m1,sprite_frag:g1},pe={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},ys={basic:{uniforms:Si([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:en.meshbasic_vert,fragmentShader:en.meshbasic_frag},lambert:{uniforms:Si([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ne(0)}}]),vertexShader:en.meshlambert_vert,fragmentShader:en.meshlambert_frag},phong:{uniforms:Si([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:en.meshphong_vert,fragmentShader:en.meshphong_frag},standard:{uniforms:Si([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:en.meshphysical_vert,fragmentShader:en.meshphysical_frag},toon:{uniforms:Si([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Ne(0)}}]),vertexShader:en.meshtoon_vert,fragmentShader:en.meshtoon_frag},matcap:{uniforms:Si([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:en.meshmatcap_vert,fragmentShader:en.meshmatcap_frag},points:{uniforms:Si([pe.points,pe.fog]),vertexShader:en.points_vert,fragmentShader:en.points_frag},dashed:{uniforms:Si([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:en.linedashed_vert,fragmentShader:en.linedashed_frag},depth:{uniforms:Si([pe.common,pe.displacementmap]),vertexShader:en.depth_vert,fragmentShader:en.depth_frag},normal:{uniforms:Si([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:en.meshnormal_vert,fragmentShader:en.meshnormal_frag},sprite:{uniforms:Si([pe.sprite,pe.fog]),vertexShader:en.sprite_vert,fragmentShader:en.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:en.background_vert,fragmentShader:en.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:en.backgroundCube_vert,fragmentShader:en.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:en.cube_vert,fragmentShader:en.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:en.equirect_vert,fragmentShader:en.equirect_frag},distanceRGBA:{uniforms:Si([pe.common,pe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:en.distanceRGBA_vert,fragmentShader:en.distanceRGBA_frag},shadow:{uniforms:Si([pe.lights,pe.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:en.shadow_vert,fragmentShader:en.shadow_frag}};ys.physical={uniforms:Si([ys.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:en.meshphysical_vert,fragmentShader:en.meshphysical_frag};var Jo={r:0,b:0,g:0},Er=new zi,x1=new gn;function v1(i,t,e,n,s,r,a){let o=new Ne(0),c=r===!0?0:1,l,f,d=null,h=0,u=null;function v(I){let T=I.isScene===!0?I.background:null;return T&&T.isTexture&&(T=(I.backgroundBlurriness>0?e:t).get(T)),T}function y(I){let T=!1,b=v(I);b===null?p(o,c):b&&b.isColor&&(p(b,1),T=!0);let F=i.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,a):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(I,T){let b=v(T);b&&(b.isCubeTexture||b.mapping===Wc)?(f===void 0&&(f=new Fn(new hr(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:ba(ys.backgroundCube.uniforms),vertexShader:ys.backgroundCube.vertexShader,fragmentShader:ys.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(F,z,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Er.copy(T.backgroundRotation),Er.x*=-1,Er.y*=-1,Er.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Er.y*=-1,Er.z*=-1),f.material.uniforms.envMap.value=b,f.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(x1.makeRotationFromEuler(Er)),f.material.toneMapped=hn.getTransfer(b.colorSpace)!==_n,(d!==b||h!==b.version||u!==i.toneMapping)&&(f.material.needsUpdate=!0,d=b,h=b.version,u=i.toneMapping),f.layers.enableAll(),I.unshift(f,f.geometry,f.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Fn(new as(2,2),new Li({name:"BackgroundMaterial",uniforms:ba(ys.background.uniforms),vertexShader:ys.background.vertexShader,fragmentShader:ys.background.fragmentShader,side:or,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=hn.getTransfer(b.colorSpace)!==_n,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||h!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=b,h=b.version,u=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function p(I,T){I.getRGB(Jo,Pd(i)),n.buffers.color.setClear(Jo.r,Jo.g,Jo.b,T,a)}return{getClearColor:function(){return o},setClearColor:function(I,T=1){o.set(I),c=T,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(I){c=I,p(o,c)},render:y,addToRenderList:m}}function _1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(E,k,j,Z,it){let wt=!1,ot=d(Z,j,k);r!==ot&&(r=ot,l(r.object)),wt=u(E,Z,j,it),wt&&v(E,Z,j,it),it!==null&&t.update(it,i.ELEMENT_ARRAY_BUFFER),(wt||a)&&(a=!1,b(E,k,j,Z),it!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(it).buffer))}function c(){return i.createVertexArray()}function l(E){return i.bindVertexArray(E)}function f(E){return i.deleteVertexArray(E)}function d(E,k,j){let Z=j.wireframe===!0,it=n[E.id];it===void 0&&(it={},n[E.id]=it);let wt=it[k.id];wt===void 0&&(wt={},it[k.id]=wt);let ot=wt[Z];return ot===void 0&&(ot=h(c()),wt[Z]=ot),ot}function h(E){let k=[],j=[],Z=[];for(let it=0;it<e;it++)k[it]=0,j[it]=0,Z[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:j,attributeDivisors:Z,object:E,attributes:{},index:null}}function u(E,k,j,Z){let it=r.attributes,wt=k.attributes,ot=0,Dt=j.getAttributes();for(let tt in Dt)if(Dt[tt].location>=0){let ce=it[tt],me=wt[tt];if(me===void 0&&(tt==="instanceMatrix"&&E.instanceMatrix&&(me=E.instanceMatrix),tt==="instanceColor"&&E.instanceColor&&(me=E.instanceColor)),ce===void 0||ce.attribute!==me||me&&ce.data!==me.data)return!0;ot++}return r.attributesNum!==ot||r.index!==Z}function v(E,k,j,Z){let it={},wt=k.attributes,ot=0,Dt=j.getAttributes();for(let tt in Dt)if(Dt[tt].location>=0){let ce=wt[tt];ce===void 0&&(tt==="instanceMatrix"&&E.instanceMatrix&&(ce=E.instanceMatrix),tt==="instanceColor"&&E.instanceColor&&(ce=E.instanceColor));let me={};me.attribute=ce,ce&&ce.data&&(me.data=ce.data),it[tt]=me,ot++}r.attributes=it,r.attributesNum=ot,r.index=Z}function y(){let E=r.newAttributes;for(let k=0,j=E.length;k<j;k++)E[k]=0}function m(E){p(E,0)}function p(E,k){let j=r.newAttributes,Z=r.enabledAttributes,it=r.attributeDivisors;j[E]=1,Z[E]===0&&(i.enableVertexAttribArray(E),Z[E]=1),it[E]!==k&&(i.vertexAttribDivisor(E,k),it[E]=k)}function I(){let E=r.newAttributes,k=r.enabledAttributes;for(let j=0,Z=k.length;j<Z;j++)k[j]!==E[j]&&(i.disableVertexAttribArray(j),k[j]=0)}function T(E,k,j,Z,it,wt,ot){ot===!0?i.vertexAttribIPointer(E,k,j,it,wt):i.vertexAttribPointer(E,k,j,Z,it,wt)}function b(E,k,j,Z){y();let it=Z.attributes,wt=j.getAttributes(),ot=k.defaultAttributeValues;for(let Dt in wt){let tt=wt[Dt];if(tt.location>=0){let Wt=it[Dt];if(Wt===void 0&&(Dt==="instanceMatrix"&&E.instanceMatrix&&(Wt=E.instanceMatrix),Dt==="instanceColor"&&E.instanceColor&&(Wt=E.instanceColor)),Wt!==void 0){let ce=Wt.normalized,me=Wt.itemSize,Pe=t.get(Wt);if(Pe===void 0)continue;let Ge=Pe.buffer,yt=Pe.type,Lt=Pe.bytesPerElement,It=yt===i.INT||yt===i.UNSIGNED_INT||Wt.gpuType===xu;if(Wt.isInterleavedBufferAttribute){let Et=Wt.data,he=Et.stride,ne=Wt.offset;if(Et.isInstancedInterleavedBuffer){for(let Te=0;Te<tt.locationSize;Te++)p(tt.location+Te,Et.meshPerAttribute);E.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let Te=0;Te<tt.locationSize;Te++)m(tt.location+Te);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let Te=0;Te<tt.locationSize;Te++)T(tt.location+Te,me/tt.locationSize,yt,ce,he*Lt,(ne+me/tt.locationSize*Te)*Lt,It)}else{if(Wt.isInstancedBufferAttribute){for(let Et=0;Et<tt.locationSize;Et++)p(tt.location+Et,Wt.meshPerAttribute);E.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Wt.meshPerAttribute*Wt.count)}else for(let Et=0;Et<tt.locationSize;Et++)m(tt.location+Et);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let Et=0;Et<tt.locationSize;Et++)T(tt.location+Et,me/tt.locationSize,yt,ce,me*Lt,me/tt.locationSize*Et*Lt,It)}}else if(ot!==void 0){let ce=ot[Dt];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(tt.location,ce);break;case 3:i.vertexAttrib3fv(tt.location,ce);break;case 4:i.vertexAttrib4fv(tt.location,ce);break;default:i.vertexAttrib1fv(tt.location,ce)}}}}I()}function F(){D();for(let E in n){let k=n[E];for(let j in k){let Z=k[j];for(let it in Z)f(Z[it].object),delete Z[it];delete k[j]}delete n[E]}}function z(E){if(n[E.id]===void 0)return;let k=n[E.id];for(let j in k){let Z=k[j];for(let it in Z)f(Z[it].object),delete Z[it];delete k[j]}delete n[E.id]}function M(E){for(let k in n){let j=n[k];if(j[E.id]===void 0)continue;let Z=j[E.id];for(let it in Z)f(Z[it].object),delete Z[it];delete j[E.id]}}function D(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:F,releaseStatesOfGeometry:z,releaseStatesOfProgram:M,initAttributes:y,enableAttribute:m,disableUnusedAttributes:I}}function y1(i,t,e){let n;function s(l){n=l}function r(l,f){i.drawArrays(n,l,f),e.update(f,n,1)}function a(l,f,d){d!==0&&(i.drawArraysInstanced(n,l,f,d),e.update(f,n,d))}function o(l,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,d);let u=0;for(let v=0;v<d;v++)u+=f[v];e.update(u,n,1)}function c(l,f,d,h){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let v=0;v<l.length;v++)a(l[v],f[v],h[v]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,f,0,h,0,d);let v=0;for(let y=0;y<d;y++)v+=f[y]*h[y];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function M1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==rs&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let D=M===go&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Gs&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Ss&&!D)}function c(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let d=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=v>0,z=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:u,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:I,maxVaryings:T,maxFragmentUniforms:b,vertexTextures:F,maxSamples:z}}function b1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Os,o=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let u=d.length!==0||h||n!==0||s;return s=h,n=d.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=f(d,h,0)},this.setState=function(d,h,u){let v=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||v===null||v.length===0||r&&!m)r?f(null):l();else{let I=r?0:n,T=I*4,b=p.clippingState||null;c.value=b,b=f(v,h,T,u);for(let F=0;F!==T;++F)b[F]=e[F];p.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=I}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,h,u,v){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=c.value,v!==!0||m===null){let p=u+y*4,I=h.matrixWorldInverse;o.getNormalMatrix(I),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,b=u;T!==y;++T,b+=4)a.copy(d[T]).applyMatrix4(I,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function S1(i){let t=new WeakMap;function e(a,o){return o===nh?a.mapping=va:o===ih&&(a.mapping=_a),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===nh||o===ih)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new kh(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Tc=class extends Sc{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ua=4,Df=[.125,.215,.35,.446,.526,.582],Ir=20,zl=new Tc,Uf=new Ne,Fl=null,kl=0,Ol=0,Bl=!1,Cr=(1+Math.sqrt(5))/2,ra=1/Cr,Nf=[new G(-Cr,ra,0),new G(Cr,ra,0),new G(-ra,0,Cr),new G(ra,0,Cr),new G(0,Cr,-ra),new G(0,Cr,ra),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],ur=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Fl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fl,kl,Ol),this._renderer.xr.enabled=Bl,t.scissorTest=!1,$o(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===va||t.mapping===_a?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bs,minFilter:bs,generateMipmaps:!1,type:go,format:rs,colorSpace:Ca,depthBuffer:!1},s=zf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=w1(r)),this._blurMaterial=T1(r,t,e)}return s}_compileMaterial(t){let e=new Fn(this._lodPlanes[0],t);this._renderer.compile(e,zl)}_sceneToCubeUV(t,e,n,s){let o=new ni(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(Uf),f.toneMapping=ar,f.autoClear=!1;let u=new Pi({name:"PMREM.Background",side:ii,depthWrite:!1,depthTest:!1}),v=new Fn(new hr,u),y=!1,m=t.background;m?m.isColor&&(u.color.copy(m),t.background=null,y=!0):(u.color.copy(Uf),y=!0);for(let p=0;p<6;p++){let I=p%3;I===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):I===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let T=this._cubeSize;$o(s,I*T,p>2?T:0,T,T),f.setRenderTarget(s),y&&f.render(v,o),f.render(t,o)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=h,f.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===va||t.mapping===_a;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ff());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Fn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;$o(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,zl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Nf[(s-r-1)%Nf.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new Fn(this._lodPlanes[s],l),h=l.uniforms,u=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Ir-1),y=r/v,m=isFinite(r)?1+Math.floor(f*y):Ir;m>Ir&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ir}`);let p=[],I=0;for(let M=0;M<Ir;++M){let D=M/y,C=Math.exp(-D*D/2);p.push(C),M===0?I+=C:M<m&&(I+=2*C)}for(let M=0;M<p.length;M++)p[M]=p[M]/I;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:T}=this;h.dTheta.value=v,h.mipInt.value=T-n;let b=this._sizeLods[s],F=3*b*(s>T-ua?s-T+ua:0),z=4*(this._cubeSize-b);$o(e,F,z,3*b,2*b),c.setRenderTarget(e),c.render(d,zl)}};function w1(i){let t=[],e=[],n=[],s=i,r=i-ua+1+Df.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-ua?c=Df[a-i+ua-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),f=-l,d=1+l,h=[f,f,d,f,d,d,f,f,d,d,f,d],u=6,v=6,y=3,m=2,p=1,I=new Float32Array(y*v*u),T=new Float32Array(m*v*u),b=new Float32Array(p*v*u);for(let z=0;z<u;z++){let M=z%3*2/3-1,D=z>2?0:-1,C=[M,D,0,M+2/3,D,0,M+2/3,D+1,0,M,D,0,M+2/3,D+1,0,M,D+1,0];I.set(C,y*v*z),T.set(h,m*v*z);let E=[z,z,z,z,z,z];b.set(E,p*v*z)}let F=new Un;F.setAttribute("position",new En(I,y)),F.setAttribute("uv",new En(T,m)),F.setAttribute("faceIndex",new En(b,p)),t.push(F),s>ua&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function zf(i,t,e){let n=new Ws(i,t,e);return n.texture.mapping=Wc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $o(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function T1(i,t,e){let n=new Float32Array(Ir),s=new G(0,1,0);return new Li({name:"SphericalGaussianBlur",defines:{n:Ir,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wu(),fragmentShader:`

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
		`,blending:rr,depthTest:!1,depthWrite:!1})}function Ff(){return new Li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wu(),fragmentShader:`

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
		`,blending:rr,depthTest:!1,depthWrite:!1})}function kf(){return new Li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rr,depthTest:!1,depthWrite:!1})}function wu(){return`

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
	`}function E1(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===nh||c===ih,f=c===va||c===_a;if(l||f){let d=t.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new ur(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let u=o.image;return l&&u&&u.height>0||f&&u&&s(u)?(e===null&&(e=new ur(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let f=0;f<l;f++)o[f]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function A1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$a("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function C1(i,t,e,n){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let v in h.attributes)t.remove(h.attributes[v]);for(let v in h.morphAttributes){let y=h.morphAttributes[v];for(let m=0,p=y.length;m<p;m++)t.remove(y[m])}h.removeEventListener("dispose",a),delete s[h.id];let u=r.get(h);u&&(t.remove(u),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function c(d){let h=d.attributes;for(let v in h)t.update(h[v],i.ARRAY_BUFFER);let u=d.morphAttributes;for(let v in u){let y=u[v];for(let m=0,p=y.length;m<p;m++)t.update(y[m],i.ARRAY_BUFFER)}}function l(d){let h=[],u=d.index,v=d.attributes.position,y=0;if(u!==null){let I=u.array;y=u.version;for(let T=0,b=I.length;T<b;T+=3){let F=I[T+0],z=I[T+1],M=I[T+2];h.push(F,z,z,M,M,F)}}else if(v!==void 0){let I=v.array;y=v.version;for(let T=0,b=I.length/3-1;T<b;T+=3){let F=T+0,z=T+1,M=T+2;h.push(F,z,z,M,M,F)}}else return;let m=new(Rd(h)?bc:Mc)(h,1);m.version=y;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function f(d){let h=r.get(d);if(h){let u=d.index;u!==null&&h.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:f}}function R1(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,u){i.drawElements(n,u,r,h*a),e.update(u,n,1)}function l(h,u,v){v!==0&&(i.drawElementsInstanced(n,u,r,h*a,v),e.update(u,n,v))}function f(h,u,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,v);let m=0;for(let p=0;p<v;p++)m+=u[p];e.update(m,n,1)}function d(h,u,v,y){if(v===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/a,u[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,h,0,y,0,v);let p=0;for(let I=0;I<v;I++)p+=u[I]*y[I];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function I1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function P1(i,t,e){let n=new WeakMap,s=new zn;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==d){let C=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let u=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],I=o.morphAttributes.color||[],T=0;u===!0&&(T=1),v===!0&&(T=2),y===!0&&(T=3);let b=o.attributes.position.count*T,F=1;b>t.maxTextureSize&&(F=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let z=new Float32Array(b*F*4*d),M=new vc(z,b,F,d);M.type=Ss,M.needsUpdate=!0;let D=T*4;for(let E=0;E<d;E++){let k=m[E],j=p[E],Z=I[E],it=b*F*4*E;for(let wt=0;wt<k.count;wt++){let ot=wt*D;u===!0&&(s.fromBufferAttribute(k,wt),z[it+ot+0]=s.x,z[it+ot+1]=s.y,z[it+ot+2]=s.z,z[it+ot+3]=0),v===!0&&(s.fromBufferAttribute(j,wt),z[it+ot+4]=s.x,z[it+ot+5]=s.y,z[it+ot+6]=s.z,z[it+ot+7]=0),y===!0&&(s.fromBufferAttribute(Z,wt),z[it+ot+8]=s.x,z[it+ot+9]=s.y,z[it+ot+10]=s.z,z[it+ot+11]=Z.itemSize===4?s.w:1)}}h={count:d,texture:M,size:new oe(b,F)},n.set(o,h),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let y=0;y<l.length;y++)u+=l[y];let v=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function L1(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,f=c.geometry,d=t.get(c,f);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Ec=class extends Ii{constructor(t,e,n,s,r,a,o,c,l,f=pa){if(f!==pa&&f!==Ma)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===pa&&(n=Dr),n===void 0&&f===Ma&&(n=ya),super(null,s,r,a,o,c,f,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ni,this.minFilter=c!==void 0?c:Ni,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Dd=new Ii,Of=new Ec(1,1),Ud=new vc,Nd=new zh,zd=new wc,Bf=[],Vf=[],Hf=new Float32Array(16),Gf=new Float32Array(9),Wf=new Float32Array(4);function Ra(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bf[s];if(r===void 0&&(r=new Float32Array(s),Bf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Jn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qc(i,t){let e=Vf[t];e===void 0&&(e=new Int32Array(t),Vf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function D1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Jn(e,t))return;i.uniform2fv(this.addr,t),$n(e,t)}}function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Jn(e,t))return;i.uniform3fv(this.addr,t),$n(e,t)}}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Jn(e,t))return;i.uniform4fv(this.addr,t),$n(e,t)}}function F1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Jn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$n(e,t)}else{if(Jn(e,n))return;Wf.set(n),i.uniformMatrix2fv(this.addr,!1,Wf),$n(e,n)}}function k1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Jn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$n(e,t)}else{if(Jn(e,n))return;Gf.set(n),i.uniformMatrix3fv(this.addr,!1,Gf),$n(e,n)}}function O1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Jn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$n(e,t)}else{if(Jn(e,n))return;Hf.set(n),i.uniformMatrix4fv(this.addr,!1,Hf),$n(e,n)}}function B1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Jn(e,t))return;i.uniform2iv(this.addr,t),$n(e,t)}}function H1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Jn(e,t))return;i.uniform3iv(this.addr,t),$n(e,t)}}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Jn(e,t))return;i.uniform4iv(this.addr,t),$n(e,t)}}function W1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function X1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Jn(e,t))return;i.uniform2uiv(this.addr,t),$n(e,t)}}function q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Jn(e,t))return;i.uniform3uiv(this.addr,t),$n(e,t)}}function Y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Jn(e,t))return;i.uniform4uiv(this.addr,t),$n(e,t)}}function Z1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Of.compareFunction=Cd,r=Of):r=Dd,e.setTexture2D(t||r,s)}function K1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Nd,s)}function J1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||zd,s)}function $1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ud,s)}function j1(i){switch(i){case 5126:return D1;case 35664:return U1;case 35665:return N1;case 35666:return z1;case 35674:return F1;case 35675:return k1;case 35676:return O1;case 5124:case 35670:return B1;case 35667:case 35671:return V1;case 35668:case 35672:return H1;case 35669:case 35673:return G1;case 5125:return W1;case 36294:return X1;case 36295:return q1;case 36296:return Y1;case 35678:case 36198:case 36298:case 36306:case 35682:return Z1;case 35679:case 36299:case 36307:return K1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return $1}}function Q1(i,t){i.uniform1fv(this.addr,t)}function tx(i,t){let e=Ra(t,this.size,2);i.uniform2fv(this.addr,e)}function ex(i,t){let e=Ra(t,this.size,3);i.uniform3fv(this.addr,e)}function nx(i,t){let e=Ra(t,this.size,4);i.uniform4fv(this.addr,e)}function ix(i,t){let e=Ra(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function sx(i,t){let e=Ra(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rx(i,t){let e=Ra(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ax(i,t){i.uniform1iv(this.addr,t)}function ox(i,t){i.uniform2iv(this.addr,t)}function cx(i,t){i.uniform3iv(this.addr,t)}function lx(i,t){i.uniform4iv(this.addr,t)}function hx(i,t){i.uniform1uiv(this.addr,t)}function ux(i,t){i.uniform2uiv(this.addr,t)}function fx(i,t){i.uniform3uiv(this.addr,t)}function dx(i,t){i.uniform4uiv(this.addr,t)}function px(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);Jn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Dd,r[a])}function mx(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);Jn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Nd,r[a])}function gx(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);Jn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||zd,r[a])}function xx(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);Jn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ud,r[a])}function vx(i){switch(i){case 5126:return Q1;case 35664:return tx;case 35665:return ex;case 35666:return nx;case 35674:return ix;case 35675:return sx;case 35676:return rx;case 5124:case 35670:return ax;case 35667:case 35671:return ox;case 35668:case 35672:return cx;case 35669:case 35673:return lx;case 5125:return hx;case 36294:return ux;case 36295:return fx;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return mx;case 35680:case 36300:case 36308:case 36293:return gx;case 36289:case 36303:case 36311:case 36292:return xx}}var Oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=j1(e.type)}},Bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vx(e.type)}},Vh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Vl=/(\w+)(\])?(\[|\.)?/g;function Xf(i,t){i.seq.push(t),i.map[t.id]=t}function _x(i,t,e){let n=i.name,s=n.length;for(Vl.lastIndex=0;;){let r=Vl.exec(n),a=Vl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Xf(e,l===void 0?new Oh(o,i,t):new Bh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Vh(o),Xf(e,d)),e=d}}}var ga=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);_x(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function qf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var yx=37297,Mx=0;function bx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Yf=new $e;function Sx(i){hn._getMatrix(Yf,hn.workingColorSpace,i);let t=`mat3( ${Yf.elements.map(e=>e.toFixed(4))} )`;switch(hn.getTransfer(i)){case Xc:return[t,"LinearTransferOETF"];case _n:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+bx(i.getShaderSource(t),a)}else return s}function wx(i,t){let e=Sx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Tx(i,t){let e;switch(t){case $p:e="Linear";break;case jp:e="Reinhard";break;case Qp:e="Cineon";break;case mo:e="ACESFilmic";break;case em:e="AgX";break;case nm:e="Neutral";break;case tm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jo=new G;function Ex(){hn.getLuminanceCoefficients(jo);let i=jo.x.toFixed(4),t=jo.y.toFixed(4),e=jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ax(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function Cx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ja(i){return i!==""}function Kf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(i){return i.replace(Ix,Lx)}var Px=new Map;function Lx(i,t){let e=en[t];if(e===void 0){let n=Px.get(t);if(n!==void 0)e=en[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Hh(e)}var Dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(i){return i.replace(Dx,Ux)}function Ux(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Nx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===md?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ip?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ks&&(t="SHADOWMAP_TYPE_VSM"),t}function zx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case va:case _a:t="ENVMAP_TYPE_CUBE";break;case Wc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Fx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===_a&&(t="ENVMAP_MODE_REFRACTION"),t}function kx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gd:t="ENVMAP_BLENDING_MULTIPLY";break;case Kp:t="ENVMAP_BLENDING_MIX";break;case Jp:t="ENVMAP_BLENDING_ADD";break}return t}function Ox(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Bx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Nx(e),l=zx(e),f=Fx(e),d=kx(e),h=Ox(e),u=Ax(e),v=Cx(r),y=s.createProgram(),m,p,I=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(ja).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(ja).join(`
`),p.length>0&&(p+=`
`)):(m=[jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),p=[jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ar?"#define TONE_MAPPING":"",e.toneMapping!==ar?en.tonemapping_pars_fragment:"",e.toneMapping!==ar?Tx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",en.colorspace_pars_fragment,wx("linearToOutputTexel",e.outputColorSpace),Ex(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ja).join(`
`)),a=Hh(a),a=Kf(a,e),a=Jf(a,e),o=Hh(o),o=Kf(o,e),o=Jf(o,e),a=$f(a),o=$f(o),e.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ff?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ff?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=I+m+a,b=I+p+o,F=qf(s,s.VERTEX_SHADER,T),z=qf(s,s.FRAGMENT_SHADER,b);s.attachShader(y,F),s.attachShader(y,z),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function M(k){if(i.debug.checkShaderErrors){let j=s.getProgramInfoLog(y).trim(),Z=s.getShaderInfoLog(F).trim(),it=s.getShaderInfoLog(z).trim(),wt=!0,ot=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(wt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,F,z);else{let Dt=Zf(s,F,"vertex"),tt=Zf(s,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+j+`
`+Dt+`
`+tt)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(Z===""||it==="")&&(ot=!1);ot&&(k.diagnostics={runnable:wt,programLog:j,vertexShader:{log:Z,prefix:m},fragmentShader:{log:it,prefix:p}})}s.deleteShader(F),s.deleteShader(z),D=new ga(s,y),C=Rx(s,y)}let D;this.getUniforms=function(){return D===void 0&&M(this),D};let C;this.getAttributes=function(){return C===void 0&&M(this),C};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(y,yx)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mx++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=F,this.fragmentShader=z,this}var Vx=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wh(t),e.set(t,n)),n}},Wh=class{constructor(t){this.id=Vx++,this.code=t,this.usedTimes=0}};function Hx(i,t,e,n,s,r,a){let o=new yc,c=new Gh,l=new Set,f=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,u=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(C){return l.add(C),C===0?"uv":`uv${C}`}function m(C,E,k,j,Z){let it=j.fog,wt=Z.geometry,ot=C.isMeshStandardMaterial?j.environment:null,Dt=(C.isMeshStandardMaterial?e:t).get(C.envMap||ot),tt=Dt&&Dt.mapping===Wc?Dt.image.height:null,Wt=v[C.type];C.precision!==null&&(u=s.getMaxPrecision(C.precision),u!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",u,"instead."));let ce=wt.morphAttributes.position||wt.morphAttributes.normal||wt.morphAttributes.color,me=ce!==void 0?ce.length:0,Pe=0;wt.morphAttributes.position!==void 0&&(Pe=1),wt.morphAttributes.normal!==void 0&&(Pe=2),wt.morphAttributes.color!==void 0&&(Pe=3);let Ge,yt,Lt,It;if(Wt){let Ee=ys[Wt];Ge=Ee.vertexShader,yt=Ee.fragmentShader}else Ge=C.vertexShader,yt=C.fragmentShader,c.update(C),Lt=c.getVertexShaderID(C),It=c.getFragmentShaderID(C);let Et=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),ne=Z.isInstancedMesh===!0,Te=Z.isBatchedMesh===!0,Ue=!!C.map,W=!!C.matcap,Gt=!!Dt,U=!!C.aoMap,st=!!C.lightMap,et=!!C.bumpMap,ct=!!C.normalMap,Q=!!C.displacementMap,Se=!!C.emissiveMap,ie=!!C.metalnessMap,R=!!C.roughnessMap,w=C.anisotropy>0,V=C.clearcoat>0,nt=C.dispersion>0,Mt=C.iridescence>0,vt=C.sheen>0,fe=C.transmission>0,At=w&&!!C.anisotropyMap,Xt=V&&!!C.clearcoatMap,Le=V&&!!C.clearcoatNormalMap,zt=V&&!!C.clearcoatRoughnessMap,jt=Mt&&!!C.iridescenceMap,Re=Mt&&!!C.iridescenceThicknessMap,ue=vt&&!!C.sheenColorMap,qt=vt&&!!C.sheenRoughnessMap,we=!!C.specularMap,Fe=!!C.specularColorMap,je=!!C.specularIntensityMap,H=fe&&!!C.transmissionMap,Ft=fe&&!!C.thicknessMap,ut=!!C.gradientMap,bt=!!C.alphaMap,te=C.alphaTest>0,re=!!C.alphaHash,Oe=!!C.extensions,pn=ar;C.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(pn=i.toneMapping);let rn={shaderID:Wt,shaderType:C.type,shaderName:C.name,vertexShader:Ge,fragmentShader:yt,defines:C.defines,customVertexShaderID:Lt,customFragmentShaderID:It,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:u,batching:Te,batchingColor:Te&&Z._colorsTexture!==null,instancing:ne,instancingColor:ne&&Z.instanceColor!==null,instancingMorph:ne&&Z.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Ca,alphaToCoverage:!!C.alphaToCoverage,map:Ue,matcap:W,envMap:Gt,envMapMode:Gt&&Dt.mapping,envMapCubeUVHeight:tt,aoMap:U,lightMap:st,bumpMap:et,normalMap:ct,displacementMap:h&&Q,emissiveMap:Se,normalMapObjectSpace:ct&&C.normalMapType===am,normalMapTangentSpace:ct&&C.normalMapType===Ad,metalnessMap:ie,roughnessMap:R,anisotropy:w,anisotropyMap:At,clearcoat:V,clearcoatMap:Xt,clearcoatNormalMap:Le,clearcoatRoughnessMap:zt,dispersion:nt,iridescence:Mt,iridescenceMap:jt,iridescenceThicknessMap:Re,sheen:vt,sheenColorMap:ue,sheenRoughnessMap:qt,specularMap:we,specularColorMap:Fe,specularIntensityMap:je,transmission:fe,transmissionMap:H,thicknessMap:Ft,gradientMap:ut,opaque:C.transparent===!1&&C.blending===da&&C.alphaToCoverage===!1,alphaMap:bt,alphaTest:te,alphaHash:re,combine:C.combine,mapUv:Ue&&y(C.map.channel),aoMapUv:U&&y(C.aoMap.channel),lightMapUv:st&&y(C.lightMap.channel),bumpMapUv:et&&y(C.bumpMap.channel),normalMapUv:ct&&y(C.normalMap.channel),displacementMapUv:Q&&y(C.displacementMap.channel),emissiveMapUv:Se&&y(C.emissiveMap.channel),metalnessMapUv:ie&&y(C.metalnessMap.channel),roughnessMapUv:R&&y(C.roughnessMap.channel),anisotropyMapUv:At&&y(C.anisotropyMap.channel),clearcoatMapUv:Xt&&y(C.clearcoatMap.channel),clearcoatNormalMapUv:Le&&y(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:zt&&y(C.clearcoatRoughnessMap.channel),iridescenceMapUv:jt&&y(C.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&y(C.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&y(C.sheenColorMap.channel),sheenRoughnessMapUv:qt&&y(C.sheenRoughnessMap.channel),specularMapUv:we&&y(C.specularMap.channel),specularColorMapUv:Fe&&y(C.specularColorMap.channel),specularIntensityMapUv:je&&y(C.specularIntensityMap.channel),transmissionMapUv:H&&y(C.transmissionMap.channel),thicknessMapUv:Ft&&y(C.thicknessMap.channel),alphaMapUv:bt&&y(C.alphaMap.channel),vertexTangents:!!wt.attributes.tangent&&(ct||w),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!wt.attributes.color&&wt.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!wt.attributes.uv&&(Ue||bt),fog:!!it,useFog:C.fog===!0,fogExp2:!!it&&it.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:he,skinning:Z.isSkinnedMesh===!0,morphTargets:wt.morphAttributes.position!==void 0,morphNormals:wt.morphAttributes.normal!==void 0,morphColors:wt.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Pe,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:pn,decodeVideoTexture:Ue&&C.map.isVideoTexture===!0&&hn.getTransfer(C.map.colorSpace)===_n,decodeVideoTextureEmissive:Se&&C.emissiveMap.isVideoTexture===!0&&hn.getTransfer(C.emissiveMap.colorSpace)===_n,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===wi,flipSided:C.side===ii,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:Oe&&C.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&C.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return rn.vertexUv1s=l.has(1),rn.vertexUv2s=l.has(2),rn.vertexUv3s=l.has(3),l.clear(),rn}function p(C){let E=[];if(C.shaderID?E.push(C.shaderID):(E.push(C.customVertexShaderID),E.push(C.customFragmentShaderID)),C.defines!==void 0)for(let k in C.defines)E.push(k),E.push(C.defines[k]);return C.isRawShaderMaterial===!1&&(I(E,C),T(E,C),E.push(i.outputColorSpace)),E.push(C.customProgramCacheKey),E.join()}function I(C,E){C.push(E.precision),C.push(E.outputColorSpace),C.push(E.envMapMode),C.push(E.envMapCubeUVHeight),C.push(E.mapUv),C.push(E.alphaMapUv),C.push(E.lightMapUv),C.push(E.aoMapUv),C.push(E.bumpMapUv),C.push(E.normalMapUv),C.push(E.displacementMapUv),C.push(E.emissiveMapUv),C.push(E.metalnessMapUv),C.push(E.roughnessMapUv),C.push(E.anisotropyMapUv),C.push(E.clearcoatMapUv),C.push(E.clearcoatNormalMapUv),C.push(E.clearcoatRoughnessMapUv),C.push(E.iridescenceMapUv),C.push(E.iridescenceThicknessMapUv),C.push(E.sheenColorMapUv),C.push(E.sheenRoughnessMapUv),C.push(E.specularMapUv),C.push(E.specularColorMapUv),C.push(E.specularIntensityMapUv),C.push(E.transmissionMapUv),C.push(E.thicknessMapUv),C.push(E.combine),C.push(E.fogExp2),C.push(E.sizeAttenuation),C.push(E.morphTargetsCount),C.push(E.morphAttributeCount),C.push(E.numDirLights),C.push(E.numPointLights),C.push(E.numSpotLights),C.push(E.numSpotLightMaps),C.push(E.numHemiLights),C.push(E.numRectAreaLights),C.push(E.numDirLightShadows),C.push(E.numPointLightShadows),C.push(E.numSpotLightShadows),C.push(E.numSpotLightShadowsWithMaps),C.push(E.numLightProbes),C.push(E.shadowMapType),C.push(E.toneMapping),C.push(E.numClippingPlanes),C.push(E.numClipIntersection),C.push(E.depthPacking)}function T(C,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),C.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),C.push(o.mask)}function b(C){let E=v[C.type],k;if(E){let j=ys[E];k=Lm.clone(j.uniforms)}else k=C.uniforms;return k}function F(C,E){let k;for(let j=0,Z=f.length;j<Z;j++){let it=f[j];if(it.cacheKey===E){k=it,++k.usedTimes;break}}return k===void 0&&(k=new Bx(i,E,C,r),f.push(k)),k}function z(C){if(--C.usedTimes===0){let E=f.indexOf(C);f[E]=f[f.length-1],f.pop(),C.destroy()}}function M(C){c.remove(C)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:F,releaseProgram:z,releaseShaderCache:M,programs:f,dispose:D}}function Gx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Wx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Qf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function td(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,h,u,v,y,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:h,material:u,groupOrder:v,renderOrder:d.renderOrder,z:y,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=u,p.groupOrder=v,p.renderOrder=d.renderOrder,p.z=y,p.group=m),t++,p}function o(d,h,u,v,y,m){let p=a(d,h,u,v,y,m);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function c(d,h,u,v,y,m){let p=a(d,h,u,v,y,m);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,h){e.length>1&&e.sort(d||Wx),n.length>1&&n.sort(h||Qf),s.length>1&&s.sort(h||Qf)}function f(){for(let d=t,h=i.length;d<h;d++){let u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:f,sort:l}}function Xx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new td,i.set(n,[a])):s>=r.length?(a=new td,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function qx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new Ne};break;case"SpotLight":e={position:new G,direction:new G,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":e={color:new Ne,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Yx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Zx=0;function Kx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Jx(i){let t=new qx,e=Yx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let s=new G,r=new gn,a=new gn;function o(l){let f=0,d=0,h=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let u=0,v=0,y=0,m=0,p=0,I=0,T=0,b=0,F=0,z=0,M=0;l.sort(Kx);for(let C=0,E=l.length;C<E;C++){let k=l[C],j=k.color,Z=k.intensity,it=k.distance,wt=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)f+=j.r*Z,d+=j.g*Z,h+=j.b*Z;else if(k.isLightProbe){for(let ot=0;ot<9;ot++)n.probe[ot].addScaledVector(k.sh.coefficients[ot],Z);M++}else if(k.isDirectionalLight){let ot=t.get(k);if(ot.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Dt=k.shadow,tt=e.get(k);tt.shadowIntensity=Dt.intensity,tt.shadowBias=Dt.bias,tt.shadowNormalBias=Dt.normalBias,tt.shadowRadius=Dt.radius,tt.shadowMapSize=Dt.mapSize,n.directionalShadow[u]=tt,n.directionalShadowMap[u]=wt,n.directionalShadowMatrix[u]=k.shadow.matrix,I++}n.directional[u]=ot,u++}else if(k.isSpotLight){let ot=t.get(k);ot.position.setFromMatrixPosition(k.matrixWorld),ot.color.copy(j).multiplyScalar(Z),ot.distance=it,ot.coneCos=Math.cos(k.angle),ot.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ot.decay=k.decay,n.spot[y]=ot;let Dt=k.shadow;if(k.map&&(n.spotLightMap[F]=k.map,F++,Dt.updateMatrices(k),k.castShadow&&z++),n.spotLightMatrix[y]=Dt.matrix,k.castShadow){let tt=e.get(k);tt.shadowIntensity=Dt.intensity,tt.shadowBias=Dt.bias,tt.shadowNormalBias=Dt.normalBias,tt.shadowRadius=Dt.radius,tt.shadowMapSize=Dt.mapSize,n.spotShadow[y]=tt,n.spotShadowMap[y]=wt,b++}y++}else if(k.isRectAreaLight){let ot=t.get(k);ot.color.copy(j).multiplyScalar(Z),ot.halfWidth.set(k.width*.5,0,0),ot.halfHeight.set(0,k.height*.5,0),n.rectArea[m]=ot,m++}else if(k.isPointLight){let ot=t.get(k);if(ot.color.copy(k.color).multiplyScalar(k.intensity),ot.distance=k.distance,ot.decay=k.decay,k.castShadow){let Dt=k.shadow,tt=e.get(k);tt.shadowIntensity=Dt.intensity,tt.shadowBias=Dt.bias,tt.shadowNormalBias=Dt.normalBias,tt.shadowRadius=Dt.radius,tt.shadowMapSize=Dt.mapSize,tt.shadowCameraNear=Dt.camera.near,tt.shadowCameraFar=Dt.camera.far,n.pointShadow[v]=tt,n.pointShadowMap[v]=wt,n.pointShadowMatrix[v]=k.shadow.matrix,T++}n.point[v]=ot,v++}else if(k.isHemisphereLight){let ot=t.get(k);ot.skyColor.copy(k.color).multiplyScalar(Z),ot.groundColor.copy(k.groundColor).multiplyScalar(Z),n.hemi[p]=ot,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;let D=n.hash;(D.directionalLength!==u||D.pointLength!==v||D.spotLength!==y||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==I||D.numPointShadows!==T||D.numSpotShadows!==b||D.numSpotMaps!==F||D.numLightProbes!==M)&&(n.directional.length=u,n.spot.length=y,n.rectArea.length=m,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=I,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=b+F-z,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=M,D.directionalLength=u,D.pointLength=v,D.spotLength=y,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=I,D.numPointShadows=T,D.numSpotShadows=b,D.numSpotMaps=F,D.numLightProbes=M,n.version=Zx++)}function c(l,f){let d=0,h=0,u=0,v=0,y=0,m=f.matrixWorldInverse;for(let p=0,I=l.length;p<I;p++){let T=l[p];if(T.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(T.isSpotLight){let b=n.spot[u];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(T.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(T.width*.5,0,0),b.halfHeight.set(0,T.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(T.isPointLight){let b=n.point[h];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(m),h++}else if(T.isHemisphereLight){let b=n.hemi[y];b.direction.setFromMatrixPosition(T.matrixWorld),b.direction.transformDirection(m),y++}}}return{setup:o,setupView:c,state:n}}function ed(i){let t=new Jx(i),e=[],n=[];function s(f){l.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function a(f){n.push(f)}function o(){t.setup(e)}function c(f){t.setupView(e,f)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function $x(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ed(i),t.set(s,[o])):r>=a.length?(o=new ed(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Xh=class extends qs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=sm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qh=class extends qs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qx=`uniform sampler2D shadow_pass;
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
}`;function tv(i,t,e){let n=new ro,s=new oe,r=new oe,a=new zn,o=new Xh({depthPacking:rm}),c=new qh,l={},f=e.maxTextureSize,d={[or]:ii,[ii]:or,[wi]:wi},h=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:jx,fragmentShader:Qx}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let v=new Un;v.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Fn(v,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=md;let p=this.type;this.render=function(z,M,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||z.length===0)return;let C=i.getRenderTarget(),E=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),j=i.state;j.setBlending(rr),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let Z=p!==ks&&this.type===ks,it=p===ks&&this.type!==ks;for(let wt=0,ot=z.length;wt<ot;wt++){let Dt=z[wt],tt=Dt.shadow;if(tt===void 0){console.warn("THREE.WebGLShadowMap:",Dt,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let Wt=tt.getFrameExtents();if(s.multiply(Wt),r.copy(tt.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Wt.x),s.x=r.x*Wt.x,tt.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Wt.y),s.y=r.y*Wt.y,tt.mapSize.y=r.y)),tt.map===null||Z===!0||it===!0){let me=this.type!==ks?{minFilter:Ni,magFilter:Ni}:{};tt.map!==null&&tt.map.dispose(),tt.map=new Ws(s.x,s.y,me),tt.map.texture.name=Dt.name+".shadowMap",tt.camera.updateProjectionMatrix()}i.setRenderTarget(tt.map),i.clear();let ce=tt.getViewportCount();for(let me=0;me<ce;me++){let Pe=tt.getViewport(me);a.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),j.viewport(a),tt.updateMatrices(Dt,me),n=tt.getFrustum(),b(M,D,tt.camera,Dt,this.type)}tt.isPointLightShadow!==!0&&this.type===ks&&I(tt,D),tt.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(C,E,k)};function I(z,M){let D=t.update(y);h.defines.VSM_SAMPLES!==z.blurSamples&&(h.defines.VSM_SAMPLES=z.blurSamples,u.defines.VSM_SAMPLES=z.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new Ws(s.x,s.y)),h.uniforms.shadow_pass.value=z.map.texture,h.uniforms.resolution.value=z.mapSize,h.uniforms.radius.value=z.radius,i.setRenderTarget(z.mapPass),i.clear(),i.renderBufferDirect(M,null,D,h,y,null),u.uniforms.shadow_pass.value=z.mapPass.texture,u.uniforms.resolution.value=z.mapSize,u.uniforms.radius.value=z.radius,i.setRenderTarget(z.map),i.clear(),i.renderBufferDirect(M,null,D,u,y,null)}function T(z,M,D,C){let E=null,k=D.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(k!==void 0)E=k;else if(E=D.isPointLight===!0?c:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let j=E.uuid,Z=M.uuid,it=l[j];it===void 0&&(it={},l[j]=it);let wt=it[Z];wt===void 0&&(wt=E.clone(),it[Z]=wt,M.addEventListener("dispose",F)),E=wt}if(E.visible=M.visible,E.wireframe=M.wireframe,C===ks?E.side=M.shadowSide!==null?M.shadowSide:M.side:E.side=M.shadowSide!==null?M.shadowSide:d[M.side],E.alphaMap=M.alphaMap,E.alphaTest=M.alphaTest,E.map=M.map,E.clipShadows=M.clipShadows,E.clippingPlanes=M.clippingPlanes,E.clipIntersection=M.clipIntersection,E.displacementMap=M.displacementMap,E.displacementScale=M.displacementScale,E.displacementBias=M.displacementBias,E.wireframeLinewidth=M.wireframeLinewidth,E.linewidth=M.linewidth,D.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let j=i.properties.get(E);j.light=D}return E}function b(z,M,D,C,E){if(z.visible===!1)return;if(z.layers.test(M.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&E===ks)&&(!z.frustumCulled||n.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,z.matrixWorld);let Z=t.update(z),it=z.material;if(Array.isArray(it)){let wt=Z.groups;for(let ot=0,Dt=wt.length;ot<Dt;ot++){let tt=wt[ot],Wt=it[tt.materialIndex];if(Wt&&Wt.visible){let ce=T(z,Wt,C,E);z.onBeforeShadow(i,z,M,D,Z,ce,tt),i.renderBufferDirect(D,null,Z,ce,z,tt),z.onAfterShadow(i,z,M,D,Z,ce,tt)}}}else if(it.visible){let wt=T(z,it,C,E);z.onBeforeShadow(i,z,M,D,Z,wt,null),i.renderBufferDirect(D,null,Z,wt,z,null),z.onAfterShadow(i,z,M,D,Z,wt,null)}}let j=z.children;for(let Z=0,it=j.length;Z<it;Z++)b(j[Z],M,D,C,E)}function F(z){z.target.removeEventListener("dispose",F);for(let D in l){let C=l[D],E=z.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}var ev={[Kl]:Jl,[$l]:th,[jl]:eh,[xa]:Ql,[Jl]:Kl,[th]:$l,[eh]:jl,[Ql]:xa};function nv(i,t){function e(){let H=!1,Ft=new zn,ut=null,bt=new zn(0,0,0,0);return{setMask:function(te){ut!==te&&!H&&(i.colorMask(te,te,te,te),ut=te)},setLocked:function(te){H=te},setClear:function(te,re,Oe,pn,rn){rn===!0&&(te*=pn,re*=pn,Oe*=pn),Ft.set(te,re,Oe,pn),bt.equals(Ft)===!1&&(i.clearColor(te,re,Oe,pn),bt.copy(Ft))},reset:function(){H=!1,ut=null,bt.set(-1,0,0,0)}}}function n(){let H=!1,Ft=!1,ut=null,bt=null,te=null;return{setReversed:function(re){if(Ft!==re){let Oe=t.get("EXT_clip_control");Ft?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT);let pn=te;te=null,this.setClear(pn)}Ft=re},getReversed:function(){return Ft},setTest:function(re){re?Et(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(re){ut!==re&&!H&&(i.depthMask(re),ut=re)},setFunc:function(re){if(Ft&&(re=ev[re]),bt!==re){switch(re){case Kl:i.depthFunc(i.NEVER);break;case Jl:i.depthFunc(i.ALWAYS);break;case $l:i.depthFunc(i.LESS);break;case xa:i.depthFunc(i.LEQUAL);break;case jl:i.depthFunc(i.EQUAL);break;case Ql:i.depthFunc(i.GEQUAL);break;case th:i.depthFunc(i.GREATER);break;case eh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=re}},setLocked:function(re){H=re},setClear:function(re){te!==re&&(Ft&&(re=1-re),i.clearDepth(re),te=re)},reset:function(){H=!1,ut=null,bt=null,te=null,Ft=!1}}}function s(){let H=!1,Ft=null,ut=null,bt=null,te=null,re=null,Oe=null,pn=null,rn=null;return{setTest:function(Ee){H||(Ee?Et(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(Ee){Ft!==Ee&&!H&&(i.stencilMask(Ee),Ft=Ee)},setFunc:function(Ee,An,Nn){(ut!==Ee||bt!==An||te!==Nn)&&(i.stencilFunc(Ee,An,Nn),ut=Ee,bt=An,te=Nn)},setOp:function(Ee,An,Nn){(re!==Ee||Oe!==An||pn!==Nn)&&(i.stencilOp(Ee,An,Nn),re=Ee,Oe=An,pn=Nn)},setLocked:function(Ee){H=Ee},setClear:function(Ee){rn!==Ee&&(i.clearStencil(Ee),rn=Ee)},reset:function(){H=!1,Ft=null,ut=null,bt=null,te=null,re=null,Oe=null,pn=null,rn=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,f={},d={},h=new WeakMap,u=[],v=null,y=!1,m=null,p=null,I=null,T=null,b=null,F=null,z=null,M=new Ne(0,0,0),D=0,C=!1,E=null,k=null,j=null,Z=null,it=null,wt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ot=!1,Dt=0,tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(Dt=parseFloat(/^WebGL (\d)/.exec(tt)[1]),ot=Dt>=1):tt.indexOf("OpenGL ES")!==-1&&(Dt=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),ot=Dt>=2);let Wt=null,ce={},me=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),Ge=new zn().fromArray(me),yt=new zn().fromArray(Pe);function Lt(H,Ft,ut,bt){let te=new Uint8Array(4),re=i.createTexture();i.bindTexture(H,re),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<ut;Oe++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Ft,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(Ft+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return re}let It={};It[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Et(i.DEPTH_TEST),a.setFunc(xa),et(!1),ct(sf),Et(i.CULL_FACE),U(rr);function Et(H){f[H]!==!0&&(i.enable(H),f[H]=!0)}function he(H){f[H]!==!1&&(i.disable(H),f[H]=!1)}function ne(H,Ft){return d[H]!==Ft?(i.bindFramebuffer(H,Ft),d[H]=Ft,H===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ft),H===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ft),!0):!1}function Te(H,Ft){let ut=u,bt=!1;if(H){ut=h.get(Ft),ut===void 0&&(ut=[],h.set(Ft,ut));let te=H.textures;if(ut.length!==te.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let re=0,Oe=te.length;re<Oe;re++)ut[re]=i.COLOR_ATTACHMENT0+re;ut.length=te.length,bt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,bt=!0);bt&&i.drawBuffers(ut)}function Ue(H){return v!==H?(i.useProgram(H),v=H,!0):!1}let W={[Rr]:i.FUNC_ADD,[Lp]:i.FUNC_SUBTRACT,[Dp]:i.FUNC_REVERSE_SUBTRACT};W[Up]=i.MIN,W[Np]=i.MAX;let Gt={[zp]:i.ZERO,[Fp]:i.ONE,[kp]:i.SRC_COLOR,[Yl]:i.SRC_ALPHA,[Wp]:i.SRC_ALPHA_SATURATE,[Hp]:i.DST_COLOR,[Bp]:i.DST_ALPHA,[Op]:i.ONE_MINUS_SRC_COLOR,[Zl]:i.ONE_MINUS_SRC_ALPHA,[Gp]:i.ONE_MINUS_DST_COLOR,[Vp]:i.ONE_MINUS_DST_ALPHA,[Xp]:i.CONSTANT_COLOR,[qp]:i.ONE_MINUS_CONSTANT_COLOR,[Yp]:i.CONSTANT_ALPHA,[Zp]:i.ONE_MINUS_CONSTANT_ALPHA};function U(H,Ft,ut,bt,te,re,Oe,pn,rn,Ee){if(H===rr){y===!0&&(he(i.BLEND),y=!1);return}if(y===!1&&(Et(i.BLEND),y=!0),H!==Pp){if(H!==m||Ee!==C){if((p!==Rr||b!==Rr)&&(i.blendEquation(i.FUNC_ADD),p=Rr,b=Rr),Ee)switch(H){case da:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rf:i.blendFunc(i.ONE,i.ONE);break;case af:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case of:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case da:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rf:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case af:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case of:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}I=null,T=null,F=null,z=null,M.set(0,0,0),D=0,m=H,C=Ee}return}te=te||Ft,re=re||ut,Oe=Oe||bt,(Ft!==p||te!==b)&&(i.blendEquationSeparate(W[Ft],W[te]),p=Ft,b=te),(ut!==I||bt!==T||re!==F||Oe!==z)&&(i.blendFuncSeparate(Gt[ut],Gt[bt],Gt[re],Gt[Oe]),I=ut,T=bt,F=re,z=Oe),(pn.equals(M)===!1||rn!==D)&&(i.blendColor(pn.r,pn.g,pn.b,rn),M.copy(pn),D=rn),m=H,C=!1}function st(H,Ft){H.side===wi?he(i.CULL_FACE):Et(i.CULL_FACE);let ut=H.side===ii;Ft&&(ut=!ut),et(ut),H.blending===da&&H.transparent===!1?U(rr):U(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let bt=H.stencilWrite;o.setTest(bt),bt&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Se(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Et(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(H){E!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),E=H)}function ct(H){H!==Cp?(Et(i.CULL_FACE),H!==k&&(H===sf?i.cullFace(i.BACK):H===Rp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),k=H}function Q(H){H!==j&&(ot&&i.lineWidth(H),j=H)}function Se(H,Ft,ut){H?(Et(i.POLYGON_OFFSET_FILL),(Z!==Ft||it!==ut)&&(i.polygonOffset(Ft,ut),Z=Ft,it=ut)):he(i.POLYGON_OFFSET_FILL)}function ie(H){H?Et(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function R(H){H===void 0&&(H=i.TEXTURE0+wt-1),Wt!==H&&(i.activeTexture(H),Wt=H)}function w(H,Ft,ut){ut===void 0&&(Wt===null?ut=i.TEXTURE0+wt-1:ut=Wt);let bt=ce[ut];bt===void 0&&(bt={type:void 0,texture:void 0},ce[ut]=bt),(bt.type!==H||bt.texture!==Ft)&&(Wt!==ut&&(i.activeTexture(ut),Wt=ut),i.bindTexture(H,Ft||It[H]),bt.type=H,bt.texture=Ft)}function V(){let H=ce[Wt];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function nt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Mt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function vt(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function fe(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function At(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Le(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function zt(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function jt(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Re(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ue(H){Ge.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Ge.copy(H))}function qt(H){yt.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),yt.copy(H))}function we(H,Ft){let ut=l.get(Ft);ut===void 0&&(ut=new WeakMap,l.set(Ft,ut));let bt=ut.get(H);bt===void 0&&(bt=i.getUniformBlockIndex(Ft,H.name),ut.set(H,bt))}function Fe(H,Ft){let bt=l.get(Ft).get(H);c.get(Ft)!==bt&&(i.uniformBlockBinding(Ft,bt,H.__bindingPointIndex),c.set(Ft,bt))}function je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},Wt=null,ce={},d={},h=new WeakMap,u=[],v=null,y=!1,m=null,p=null,I=null,T=null,b=null,F=null,z=null,M=new Ne(0,0,0),D=0,C=!1,E=null,k=null,j=null,Z=null,it=null,Ge.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Et,disable:he,bindFramebuffer:ne,drawBuffers:Te,useProgram:Ue,setBlending:U,setMaterial:st,setFlipSided:et,setCullFace:ct,setLineWidth:Q,setPolygonOffset:Se,setScissorTest:ie,activeTexture:R,bindTexture:w,unbindTexture:V,compressedTexImage2D:nt,compressedTexImage3D:Mt,texImage2D:jt,texImage3D:Re,updateUBOMapping:we,uniformBlockBinding:Fe,texStorage2D:Le,texStorage3D:zt,texSubImage2D:vt,texSubImage3D:fe,compressedTexSubImage2D:At,compressedTexSubImage3D:Xt,scissor:ue,viewport:qt,reset:je}}function nd(i,t,e,n){let s=iv(n);switch(e){case Md:return i*t;case Sd:return i*t;case wd:return i*t*2;case yu:return i*t/s.components*s.byteLength;case Mu:return i*t/s.components*s.byteLength;case Td:return i*t*2/s.components*s.byteLength;case bu:return i*t*2/s.components*s.byteLength;case bd:return i*t*3/s.components*s.byteLength;case rs:return i*t*4/s.components*s.byteLength;case Su:return i*t*4/s.components*s.byteLength;case lc:case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uc:case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ah:case ch:return Math.max(i,16)*Math.max(t,8)/4;case rh:case oh:return Math.max(i,8)*Math.max(t,8)/2;case lh:case hh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ph:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case mh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case gh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _h:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Th:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case dc:case Eh:case Ah:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ed:case Ch:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rh:case Ih:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function iv(i){switch(i){case Gs:case vd:return{byteLength:1,components:1};case so:case _d:case go:return{byteLength:2,components:1};case vu:case _u:return{byteLength:2,components:4};case Dr:case xu:case Ss:return{byteLength:4,components:1};case yd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function sv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new oe,f=new WeakMap,d,h=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,w){return u?new OffscreenCanvas(R,w):gc("canvas")}function y(R,w,V){let nt=1,Mt=ie(R);if((Mt.width>V||Mt.height>V)&&(nt=V/Math.max(Mt.width,Mt.height)),nt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let vt=Math.floor(nt*Mt.width),fe=Math.floor(nt*Mt.height);d===void 0&&(d=v(vt,fe));let At=w?v(vt,fe):d;return At.width=vt,At.height=fe,At.getContext("2d").drawImage(R,0,0,vt,fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+vt+"x"+fe+")."),At}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function I(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(R,w,V,nt,Mt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let vt=w;if(w===i.RED&&(V===i.FLOAT&&(vt=i.R32F),V===i.HALF_FLOAT&&(vt=i.R16F),V===i.UNSIGNED_BYTE&&(vt=i.R8)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(vt=i.R8UI),V===i.UNSIGNED_SHORT&&(vt=i.R16UI),V===i.UNSIGNED_INT&&(vt=i.R32UI),V===i.BYTE&&(vt=i.R8I),V===i.SHORT&&(vt=i.R16I),V===i.INT&&(vt=i.R32I)),w===i.RG&&(V===i.FLOAT&&(vt=i.RG32F),V===i.HALF_FLOAT&&(vt=i.RG16F),V===i.UNSIGNED_BYTE&&(vt=i.RG8)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(vt=i.RG8UI),V===i.UNSIGNED_SHORT&&(vt=i.RG16UI),V===i.UNSIGNED_INT&&(vt=i.RG32UI),V===i.BYTE&&(vt=i.RG8I),V===i.SHORT&&(vt=i.RG16I),V===i.INT&&(vt=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(vt=i.RGB8UI),V===i.UNSIGNED_SHORT&&(vt=i.RGB16UI),V===i.UNSIGNED_INT&&(vt=i.RGB32UI),V===i.BYTE&&(vt=i.RGB8I),V===i.SHORT&&(vt=i.RGB16I),V===i.INT&&(vt=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(vt=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(vt=i.RGBA16UI),V===i.UNSIGNED_INT&&(vt=i.RGBA32UI),V===i.BYTE&&(vt=i.RGBA8I),V===i.SHORT&&(vt=i.RGBA16I),V===i.INT&&(vt=i.RGBA32I)),w===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(vt=i.RGB9_E5),w===i.RGBA){let fe=Mt?Xc:hn.getTransfer(nt);V===i.FLOAT&&(vt=i.RGBA32F),V===i.HALF_FLOAT&&(vt=i.RGBA16F),V===i.UNSIGNED_BYTE&&(vt=fe===_n?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(vt=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(vt=i.RGB5_A1)}return(vt===i.R16F||vt===i.R32F||vt===i.RG16F||vt===i.RG32F||vt===i.RGBA16F||vt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),vt}function b(R,w){let V;return R?w===null||w===Dr||w===ya?V=i.DEPTH24_STENCIL8:w===Ss?V=i.DEPTH32F_STENCIL8:w===so&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Dr||w===ya?V=i.DEPTH_COMPONENT24:w===Ss?V=i.DEPTH_COMPONENT32F:w===so&&(V=i.DEPTH_COMPONENT16),V}function F(R,w){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ni&&R.minFilter!==bs?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function z(R){let w=R.target;w.removeEventListener("dispose",z),D(w),w.isVideoTexture&&f.delete(w)}function M(R){let w=R.target;w.removeEventListener("dispose",M),E(w)}function D(R){let w=n.get(R);if(w.__webglInit===void 0)return;let V=R.source,nt=h.get(V);if(nt){let Mt=nt[w.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&C(R),Object.keys(nt).length===0&&h.delete(V)}n.remove(R)}function C(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let V=R.source,nt=h.get(V);delete nt[w.__cacheKey],a.memory.textures--}function E(R){let w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(w.__webglFramebuffer[nt]))for(let Mt=0;Mt<w.__webglFramebuffer[nt].length;Mt++)i.deleteFramebuffer(w.__webglFramebuffer[nt][Mt]);else i.deleteFramebuffer(w.__webglFramebuffer[nt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[nt])}else{if(Array.isArray(w.__webglFramebuffer))for(let nt=0;nt<w.__webglFramebuffer.length;nt++)i.deleteFramebuffer(w.__webglFramebuffer[nt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let nt=0;nt<w.__webglColorRenderbuffer.length;nt++)w.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[nt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V=R.textures;for(let nt=0,Mt=V.length;nt<Mt;nt++){let vt=n.get(V[nt]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),a.memory.textures--),n.remove(V[nt])}n.remove(R)}let k=0;function j(){k=0}function Z(){let R=k;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),k+=1,R}function it(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function wt(R,w){let V=n.get(R);if(R.isVideoTexture&&Q(R),R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){let nt=R.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{yt(V,R,w);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function ot(R,w){let V=n.get(R);if(R.version>0&&V.__version!==R.version){yt(V,R,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function Dt(R,w){let V=n.get(R);if(R.version>0&&V.__version!==R.version){yt(V,R,w);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function tt(R,w){let V=n.get(R);if(R.version>0&&V.__version!==R.version){Lt(V,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}let Wt={[io]:i.REPEAT,[Pr]:i.CLAMP_TO_EDGE,[sh]:i.MIRRORED_REPEAT},ce={[Ni]:i.NEAREST,[im]:i.NEAREST_MIPMAP_NEAREST,[Lo]:i.NEAREST_MIPMAP_LINEAR,[bs]:i.LINEAR,[fl]:i.LINEAR_MIPMAP_NEAREST,[Lr]:i.LINEAR_MIPMAP_LINEAR},me={[om]:i.NEVER,[dm]:i.ALWAYS,[cm]:i.LESS,[Cd]:i.LEQUAL,[lm]:i.EQUAL,[fm]:i.GEQUAL,[hm]:i.GREATER,[um]:i.NOTEQUAL};function Pe(R,w){if(w.type===Ss&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===bs||w.magFilter===fl||w.magFilter===Lo||w.magFilter===Lr||w.minFilter===bs||w.minFilter===fl||w.minFilter===Lo||w.minFilter===Lr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Wt[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Wt[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Wt[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ce[w.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ce[w.minFilter]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,me[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ni||w.minFilter!==Lo&&w.minFilter!==Lr||w.type===Ss&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ge(R,w){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",z));let nt=w.source,Mt=h.get(nt);Mt===void 0&&(Mt={},h.set(nt,Mt));let vt=it(w);if(vt!==R.__cacheKey){Mt[vt]===void 0&&(Mt[vt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Mt[vt].usedTimes++;let fe=Mt[R.__cacheKey];fe!==void 0&&(Mt[R.__cacheKey].usedTimes--,fe.usedTimes===0&&C(w)),R.__cacheKey=vt,R.__webglTexture=Mt[vt].texture}return V}function yt(R,w,V){let nt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(nt=i.TEXTURE_3D);let Mt=Ge(R,w),vt=w.source;e.bindTexture(nt,R.__webglTexture,i.TEXTURE0+V);let fe=n.get(vt);if(vt.version!==fe.__version||Mt===!0){e.activeTexture(i.TEXTURE0+V);let At=hn.getPrimaries(hn.workingColorSpace),Xt=w.colorSpace===ir?null:hn.getPrimaries(w.colorSpace),Le=w.colorSpace===ir||At===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let zt=y(w.image,!1,s.maxTextureSize);zt=Se(w,zt);let jt=r.convert(w.format,w.colorSpace),Re=r.convert(w.type),ue=T(w.internalFormat,jt,Re,w.colorSpace,w.isVideoTexture);Pe(nt,w);let qt,we=w.mipmaps,Fe=w.isVideoTexture!==!0,je=fe.__version===void 0||Mt===!0,H=vt.dataReady,Ft=F(w,zt);if(w.isDepthTexture)ue=b(w.format===Ma,w.type),je&&(Fe?e.texStorage2D(i.TEXTURE_2D,1,ue,zt.width,zt.height):e.texImage2D(i.TEXTURE_2D,0,ue,zt.width,zt.height,0,jt,Re,null));else if(w.isDataTexture)if(we.length>0){Fe&&je&&e.texStorage2D(i.TEXTURE_2D,Ft,ue,we[0].width,we[0].height);for(let ut=0,bt=we.length;ut<bt;ut++)qt=we[ut],Fe?H&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,qt.width,qt.height,jt,Re,qt.data):e.texImage2D(i.TEXTURE_2D,ut,ue,qt.width,qt.height,0,jt,Re,qt.data);w.generateMipmaps=!1}else Fe?(je&&e.texStorage2D(i.TEXTURE_2D,Ft,ue,zt.width,zt.height),H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,zt.width,zt.height,jt,Re,zt.data)):e.texImage2D(i.TEXTURE_2D,0,ue,zt.width,zt.height,0,jt,Re,zt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Fe&&je&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,ue,we[0].width,we[0].height,zt.depth);for(let ut=0,bt=we.length;ut<bt;ut++)if(qt=we[ut],w.format!==rs)if(jt!==null)if(Fe){if(H)if(w.layerUpdates.size>0){let te=nd(qt.width,qt.height,w.format,w.type);for(let re of w.layerUpdates){let Oe=qt.data.subarray(re*te/qt.data.BYTES_PER_ELEMENT,(re+1)*te/qt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,re,qt.width,qt.height,1,jt,Oe)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,qt.width,qt.height,zt.depth,jt,qt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,ue,qt.width,qt.height,zt.depth,0,qt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,qt.width,qt.height,zt.depth,jt,Re,qt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,ue,qt.width,qt.height,zt.depth,0,jt,Re,qt.data)}else{Fe&&je&&e.texStorage2D(i.TEXTURE_2D,Ft,ue,we[0].width,we[0].height);for(let ut=0,bt=we.length;ut<bt;ut++)qt=we[ut],w.format!==rs?jt!==null?Fe?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,qt.width,qt.height,jt,qt.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,ue,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?H&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,qt.width,qt.height,jt,Re,qt.data):e.texImage2D(i.TEXTURE_2D,ut,ue,qt.width,qt.height,0,jt,Re,qt.data)}else if(w.isDataArrayTexture)if(Fe){if(je&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,ue,zt.width,zt.height,zt.depth),H)if(w.layerUpdates.size>0){let ut=nd(zt.width,zt.height,w.format,w.type);for(let bt of w.layerUpdates){let te=zt.data.subarray(bt*ut/zt.data.BYTES_PER_ELEMENT,(bt+1)*ut/zt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,bt,zt.width,zt.height,1,jt,Re,te)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,zt.width,zt.height,zt.depth,jt,Re,zt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ue,zt.width,zt.height,zt.depth,0,jt,Re,zt.data);else if(w.isData3DTexture)Fe?(je&&e.texStorage3D(i.TEXTURE_3D,Ft,ue,zt.width,zt.height,zt.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,zt.width,zt.height,zt.depth,jt,Re,zt.data)):e.texImage3D(i.TEXTURE_3D,0,ue,zt.width,zt.height,zt.depth,0,jt,Re,zt.data);else if(w.isFramebufferTexture){if(je)if(Fe)e.texStorage2D(i.TEXTURE_2D,Ft,ue,zt.width,zt.height);else{let ut=zt.width,bt=zt.height;for(let te=0;te<Ft;te++)e.texImage2D(i.TEXTURE_2D,te,ue,ut,bt,0,jt,Re,null),ut>>=1,bt>>=1}}else if(we.length>0){if(Fe&&je){let ut=ie(we[0]);e.texStorage2D(i.TEXTURE_2D,Ft,ue,ut.width,ut.height)}for(let ut=0,bt=we.length;ut<bt;ut++)qt=we[ut],Fe?H&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,jt,Re,qt):e.texImage2D(i.TEXTURE_2D,ut,ue,jt,Re,qt);w.generateMipmaps=!1}else if(Fe){if(je){let ut=ie(zt);e.texStorage2D(i.TEXTURE_2D,Ft,ue,ut.width,ut.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,jt,Re,zt)}else e.texImage2D(i.TEXTURE_2D,0,ue,jt,Re,zt);m(w)&&p(nt),fe.__version=vt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Lt(R,w,V){if(w.image.length!==6)return;let nt=Ge(R,w),Mt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);let vt=n.get(Mt);if(Mt.version!==vt.__version||nt===!0){e.activeTexture(i.TEXTURE0+V);let fe=hn.getPrimaries(hn.workingColorSpace),At=w.colorSpace===ir?null:hn.getPrimaries(w.colorSpace),Xt=w.colorSpace===ir||fe===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let Le=w.isCompressedTexture||w.image[0].isCompressedTexture,zt=w.image[0]&&w.image[0].isDataTexture,jt=[];for(let bt=0;bt<6;bt++)!Le&&!zt?jt[bt]=y(w.image[bt],!0,s.maxCubemapSize):jt[bt]=zt?w.image[bt].image:w.image[bt],jt[bt]=Se(w,jt[bt]);let Re=jt[0],ue=r.convert(w.format,w.colorSpace),qt=r.convert(w.type),we=T(w.internalFormat,ue,qt,w.colorSpace),Fe=w.isVideoTexture!==!0,je=vt.__version===void 0||nt===!0,H=Mt.dataReady,Ft=F(w,Re);Pe(i.TEXTURE_CUBE_MAP,w);let ut;if(Le){Fe&&je&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,we,Re.width,Re.height);for(let bt=0;bt<6;bt++){ut=jt[bt].mipmaps;for(let te=0;te<ut.length;te++){let re=ut[te];w.format!==rs?ue!==null?Fe?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te,0,0,re.width,re.height,ue,re.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te,we,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te,0,0,re.width,re.height,ue,qt,re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te,we,re.width,re.height,0,ue,qt,re.data)}}}else{if(ut=w.mipmaps,Fe&&je){ut.length>0&&Ft++;let bt=ie(jt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,we,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(zt){Fe?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,jt[bt].width,jt[bt].height,ue,qt,jt[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,we,jt[bt].width,jt[bt].height,0,ue,qt,jt[bt].data);for(let te=0;te<ut.length;te++){let Oe=ut[te].image[bt].image;Fe?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te+1,0,0,Oe.width,Oe.height,ue,qt,Oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te+1,we,Oe.width,Oe.height,0,ue,qt,Oe.data)}}else{Fe?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,ue,qt,jt[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,we,ue,qt,jt[bt]);for(let te=0;te<ut.length;te++){let re=ut[te];Fe?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te+1,0,0,ue,qt,re.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,te+1,we,ue,qt,re.image[bt])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),vt.__version=Mt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function It(R,w,V,nt,Mt,vt){let fe=r.convert(V.format,V.colorSpace),At=r.convert(V.type),Xt=T(V.internalFormat,fe,At,V.colorSpace),Le=n.get(w),zt=n.get(V);if(zt.__renderTarget=w,!Le.__hasExternalTextures){let jt=Math.max(1,w.width>>vt),Re=Math.max(1,w.height>>vt);Mt===i.TEXTURE_3D||Mt===i.TEXTURE_2D_ARRAY?e.texImage3D(Mt,vt,Xt,jt,Re,w.depth,0,fe,At,null):e.texImage2D(Mt,vt,Xt,jt,Re,0,fe,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ct(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,Mt,zt.__webglTexture,0,et(w)):(Mt===i.TEXTURE_2D||Mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,Mt,zt.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(R,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let nt=w.depthTexture,Mt=nt&&nt.isDepthTexture?nt.type:null,vt=b(w.stencilBuffer,Mt),fe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=et(w);ct(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,vt,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,vt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,vt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,R)}else{let nt=w.textures;for(let Mt=0;Mt<nt.length;Mt++){let vt=nt[Mt],fe=r.convert(vt.format,vt.colorSpace),At=r.convert(vt.type),Xt=T(vt.internalFormat,fe,At,vt.colorSpace),Le=et(w);V&&ct(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,Xt,w.width,w.height):ct(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le,Xt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Xt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=n.get(w.depthTexture);nt.__renderTarget=w,(!nt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),wt(w.depthTexture,0);let Mt=nt.__webglTexture,vt=et(w);if(w.depthTexture.format===pa)ct(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Mt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Mt,0);else if(w.depthTexture.format===Ma)ct(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Mt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function ne(R){let w=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let nt=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),nt){let Mt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,nt.removeEventListener("dispose",Mt)};nt.addEventListener("dispose",Mt),w.__depthDisposeCallback=Mt}w.__boundDepthTexture=nt}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");he(w.__webglFramebuffer,R)}else if(V){w.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[nt]),w.__webglDepthbuffer[nt]===void 0)w.__webglDepthbuffer[nt]=i.createRenderbuffer(),Et(w.__webglDepthbuffer[nt],R,!1);else{let Mt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=w.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,vt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Et(w.__webglDepthbuffer,R,!1);else{let nt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(R,w,V){let nt=n.get(R);w!==void 0&&It(nt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ne(R)}function Ue(R){let w=R.texture,V=n.get(R),nt=n.get(w);R.addEventListener("dispose",M);let Mt=R.textures,vt=R.isWebGLCubeRenderTarget===!0,fe=Mt.length>1;if(fe||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=w.version,a.memory.textures++),vt){V.__webglFramebuffer=[];for(let At=0;At<6;At++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[At]=[];for(let Xt=0;Xt<w.mipmaps.length;Xt++)V.__webglFramebuffer[At][Xt]=i.createFramebuffer()}else V.__webglFramebuffer[At]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let At=0;At<w.mipmaps.length;At++)V.__webglFramebuffer[At]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(fe)for(let At=0,Xt=Mt.length;At<Xt;At++){let Le=n.get(Mt[At]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ct(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let At=0;At<Mt.length;At++){let Xt=Mt[At];V.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[At]);let Le=r.convert(Xt.format,Xt.colorSpace),zt=r.convert(Xt.type),jt=T(Xt.internalFormat,Le,zt,Xt.colorSpace,R.isXRRenderTarget===!0),Re=et(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,jt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,V.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Et(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,w);for(let At=0;At<6;At++)if(w.mipmaps&&w.mipmaps.length>0)for(let Xt=0;Xt<w.mipmaps.length;Xt++)It(V.__webglFramebuffer[At][Xt],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Xt);else It(V.__webglFramebuffer[At],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);m(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(fe){for(let At=0,Xt=Mt.length;At<Xt;At++){let Le=Mt[At],zt=n.get(Le);e.bindTexture(i.TEXTURE_2D,zt.__webglTexture),Pe(i.TEXTURE_2D,Le),It(V.__webglFramebuffer,R,Le,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,0),m(Le)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(At=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,nt.__webglTexture),Pe(At,w),w.mipmaps&&w.mipmaps.length>0)for(let Xt=0;Xt<w.mipmaps.length;Xt++)It(V.__webglFramebuffer[Xt],R,w,i.COLOR_ATTACHMENT0,At,Xt);else It(V.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,At,0);m(w)&&p(At),e.unbindTexture()}R.depthBuffer&&ne(R)}function W(R){let w=R.textures;for(let V=0,nt=w.length;V<nt;V++){let Mt=w[V];if(m(Mt)){let vt=I(R),fe=n.get(Mt).__webglTexture;e.bindTexture(vt,fe),p(vt),e.unbindTexture()}}}let Gt=[],U=[];function st(R){if(R.samples>0){if(ct(R)===!1){let w=R.textures,V=R.width,nt=R.height,Mt=i.COLOR_BUFFER_BIT,vt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(R),At=w.length>1;if(At)for(let Xt=0;Xt<w.length;Xt++)e.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Xt=0;Xt<w.length;Xt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Mt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Mt|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[Xt]);let Le=n.get(w[Xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Le,0)}i.blitFramebuffer(0,0,V,nt,0,0,V,nt,Mt,i.NEAREST),c===!0&&(Gt.length=0,U.length=0,Gt.push(i.COLOR_ATTACHMENT0+Xt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Gt.push(vt),U.push(vt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let Xt=0;Xt<w.length;Xt++){e.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,fe.__webglColorRenderbuffer[Xt]);let Le=n.get(w[Xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,Le,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function et(R){return Math.min(s.maxSamples,R.samples)}function ct(R){let w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Q(R){let w=a.render.frame;f.get(R)!==w&&(f.set(R,w),R.update())}function Se(R,w){let V=R.colorSpace,nt=R.format,Mt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Ca&&V!==ir&&(hn.getTransfer(V)===_n?(nt!==rs||Mt!==Gs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function ie(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Z,this.resetTextureUnits=j,this.setTexture2D=wt,this.setTexture2DArray=ot,this.setTexture3D=Dt,this.setTextureCube=tt,this.rebindTextures=Te,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=It,this.useMultisampledRTT=ct}function rv(i,t){function e(n,s=ir){let r,a=hn.getTransfer(s);if(n===Gs)return i.UNSIGNED_BYTE;if(n===vu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_u)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vd)return i.BYTE;if(n===_d)return i.SHORT;if(n===so)return i.UNSIGNED_SHORT;if(n===xu)return i.INT;if(n===Dr)return i.UNSIGNED_INT;if(n===Ss)return i.FLOAT;if(n===go)return i.HALF_FLOAT;if(n===Md)return i.ALPHA;if(n===bd)return i.RGB;if(n===rs)return i.RGBA;if(n===Sd)return i.LUMINANCE;if(n===wd)return i.LUMINANCE_ALPHA;if(n===pa)return i.DEPTH_COMPONENT;if(n===Ma)return i.DEPTH_STENCIL;if(n===yu)return i.RED;if(n===Mu)return i.RED_INTEGER;if(n===Td)return i.RG;if(n===bu)return i.RG_INTEGER;if(n===Su)return i.RGBA_INTEGER;if(n===lc||n===hc||n===uc||n===fc)if(a===_n)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rh||n===ah||n===oh||n===ch)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ch)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lh||n===hh||n===uh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lh||n===hh)return a===_n?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uh)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fh||n===dh||n===ph||n===mh||n===gh||n===xh||n===vh||n===_h||n===yh||n===Mh||n===bh||n===Sh||n===wh||n===Th)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fh)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dh)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ph)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mh)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gh)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xh)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vh)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_h)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yh)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mh)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bh)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sh)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wh)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Th)return a===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dc||n===Eh||n===Ah)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===dc)return a===_n?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Eh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ed||n===Ch||n===Rh||n===Ih)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ih)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ya?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Yh=class extends ni{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Dn=class extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},av={type:"move"},Qa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let f=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=f.position.distanceTo(d.position),u=.02,v=.005;l.inputState.pinching&&h>u+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=u-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(av)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cv=`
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

}`,Zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ii,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Li({vertexShader:ov,fragmentShader:cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fn(new as(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kh=class extends cr{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,d=null,h=null,u=null,v=null,y=new Zh,m=e.getContextAttributes(),p=null,I=null,T=[],b=[],F=new oe,z=null,M=new ni;M.viewport=new zn;let D=new ni;D.viewport=new zn;let C=[M,D],E=new Yh,k=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(yt){let Lt=T[yt];return Lt===void 0&&(Lt=new Qa,T[yt]=Lt),Lt.getTargetRaySpace()},this.getControllerGrip=function(yt){let Lt=T[yt];return Lt===void 0&&(Lt=new Qa,T[yt]=Lt),Lt.getGripSpace()},this.getHand=function(yt){let Lt=T[yt];return Lt===void 0&&(Lt=new Qa,T[yt]=Lt),Lt.getHandSpace()};function Z(yt){let Lt=b.indexOf(yt.inputSource);if(Lt===-1)return;let It=T[Lt];It!==void 0&&(It.update(yt.inputSource,yt.frame,l||a),It.dispatchEvent({type:yt.type,data:yt.inputSource}))}function it(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",it),s.removeEventListener("inputsourceschange",wt);for(let yt=0;yt<T.length;yt++){let Lt=b[yt];Lt!==null&&(b[yt]=null,T[yt].disconnect(Lt))}k=null,j=null,y.reset(),t.setRenderTarget(p),u=null,h=null,d=null,s=null,I=null,Ge.stop(),n.isPresenting=!1,t.setPixelRatio(z),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(yt){r=yt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(yt){o=yt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(yt){l=yt},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(yt){if(s=yt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",it),s.addEventListener("inputsourceschange",wt),m.xrCompatible!==!0&&await e.makeXRCompatible(),z=t.getPixelRatio(),t.getSize(F),s.renderState.layers===void 0){let Lt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),I=new Ws(u.framebufferWidth,u.framebufferHeight,{format:rs,type:Gs,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Lt=null,It=null,Et=null;m.depth&&(Et=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=m.stencil?Ma:pa,It=m.stencil?ya:Dr);let he={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};d=new XRWebGLBinding(s,e),h=d.createProjectionLayer(he),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),I=new Ws(h.textureWidth,h.textureHeight,{format:rs,type:Gs,depthTexture:new Ec(h.textureWidth,h.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ge.setContext(s),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function wt(yt){for(let Lt=0;Lt<yt.removed.length;Lt++){let It=yt.removed[Lt],Et=b.indexOf(It);Et>=0&&(b[Et]=null,T[Et].disconnect(It))}for(let Lt=0;Lt<yt.added.length;Lt++){let It=yt.added[Lt],Et=b.indexOf(It);if(Et===-1){for(let ne=0;ne<T.length;ne++)if(ne>=b.length){b.push(It),Et=ne;break}else if(b[ne]===null){b[ne]=It,Et=ne;break}if(Et===-1)break}let he=T[Et];he&&he.connect(It)}}let ot=new G,Dt=new G;function tt(yt,Lt,It){ot.setFromMatrixPosition(Lt.matrixWorld),Dt.setFromMatrixPosition(It.matrixWorld);let Et=ot.distanceTo(Dt),he=Lt.projectionMatrix.elements,ne=It.projectionMatrix.elements,Te=he[14]/(he[10]-1),Ue=he[14]/(he[10]+1),W=(he[9]+1)/he[5],Gt=(he[9]-1)/he[5],U=(he[8]-1)/he[0],st=(ne[8]+1)/ne[0],et=Te*U,ct=Te*st,Q=Et/(-U+st),Se=Q*-U;if(Lt.matrixWorld.decompose(yt.position,yt.quaternion,yt.scale),yt.translateX(Se),yt.translateZ(Q),yt.matrixWorld.compose(yt.position,yt.quaternion,yt.scale),yt.matrixWorldInverse.copy(yt.matrixWorld).invert(),he[10]===-1)yt.projectionMatrix.copy(Lt.projectionMatrix),yt.projectionMatrixInverse.copy(Lt.projectionMatrixInverse);else{let ie=Te+Q,R=Ue+Q,w=et-Se,V=ct+(Et-Se),nt=W*Ue/R*ie,Mt=Gt*Ue/R*ie;yt.projectionMatrix.makePerspective(w,V,nt,Mt,ie,R),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert()}}function Wt(yt,Lt){Lt===null?yt.matrixWorld.copy(yt.matrix):yt.matrixWorld.multiplyMatrices(Lt.matrixWorld,yt.matrix),yt.matrixWorldInverse.copy(yt.matrixWorld).invert()}this.updateCamera=function(yt){if(s===null)return;let Lt=yt.near,It=yt.far;y.texture!==null&&(y.depthNear>0&&(Lt=y.depthNear),y.depthFar>0&&(It=y.depthFar)),E.near=D.near=M.near=Lt,E.far=D.far=M.far=It,(k!==E.near||j!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),k=E.near,j=E.far),M.layers.mask=yt.layers.mask|2,D.layers.mask=yt.layers.mask|4,E.layers.mask=M.layers.mask|D.layers.mask;let Et=yt.parent,he=E.cameras;Wt(E,Et);for(let ne=0;ne<he.length;ne++)Wt(he[ne],Et);he.length===2?tt(E,M,D):E.projectionMatrix.copy(M.projectionMatrix),ce(yt,E,Et)};function ce(yt,Lt,It){It===null?yt.matrix.copy(Lt.matrixWorld):(yt.matrix.copy(It.matrixWorld),yt.matrix.invert(),yt.matrix.multiply(Lt.matrixWorld)),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.updateMatrixWorld(!0),yt.projectionMatrix.copy(Lt.projectionMatrix),yt.projectionMatrixInverse.copy(Lt.projectionMatrixInverse),yt.isPerspectiveCamera&&(yt.fov=Dh*2*Math.atan(1/yt.projectionMatrix.elements[5]),yt.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(h===null&&u===null))return c},this.setFoveation=function(yt){c=yt,h!==null&&(h.fixedFoveation=yt),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=yt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(E)};let me=null;function Pe(yt,Lt){if(f=Lt.getViewerPose(l||a),v=Lt,f!==null){let It=f.views;u!==null&&(t.setRenderTargetFramebuffer(I,u.framebuffer),t.setRenderTarget(I));let Et=!1;It.length!==E.cameras.length&&(E.cameras.length=0,Et=!0);for(let ne=0;ne<It.length;ne++){let Te=It[ne],Ue=null;if(u!==null)Ue=u.getViewport(Te);else{let Gt=d.getViewSubImage(h,Te);Ue=Gt.viewport,ne===0&&(t.setRenderTargetTextures(I,Gt.colorTexture,h.ignoreDepthValues?void 0:Gt.depthStencilTexture),t.setRenderTarget(I))}let W=C[ne];W===void 0&&(W=new ni,W.layers.enable(ne),W.viewport=new zn,C[ne]=W),W.matrix.fromArray(Te.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(Te.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),ne===0&&(E.matrix.copy(W.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Et===!0&&E.cameras.push(W)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")){let ne=d.getDepthInformation(It[0]);ne&&ne.isValid&&ne.texture&&y.init(t,ne,s.renderState)}}for(let It=0;It<T.length;It++){let Et=b[It],he=T[It];Et!==null&&he!==void 0&&he.update(Et,Lt,l||a)}me&&me(yt,Lt),Lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Lt}),v=null}let Ge=new Ld;Ge.setAnimationLoop(Pe),this.setAnimationLoop=function(yt){me=yt},this.dispose=function(){}}},Ar=new zi,lv=new gn;function hv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Pd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,I,T,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),f(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&u(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),v(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,I,T):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ii&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ii&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let I=t.get(p),T=I.envMap,b=I.envMapRotation;T&&(m.envMap.value=T,Ar.copy(b),Ar.x*=-1,Ar.y*=-1,Ar.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ar.y*=-1,Ar.z*=-1),m.envMapRotation.value.setFromMatrix4(lv.makeRotationFromEuler(Ar)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,I,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*I,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,I){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ii&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=I.texture,m.transmissionSamplerSize.value.set(I.width,I.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let I=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(I.matrixWorld),m.nearDistance.value=I.shadow.camera.near,m.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function uv(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(I,T){let b=T.program;n.uniformBlockBinding(I,b)}function l(I,T){let b=s[I.id];b===void 0&&(v(I),b=f(I),s[I.id]=b,I.addEventListener("dispose",m));let F=T.program;n.updateUBOMapping(I,F);let z=t.render.frame;r[I.id]!==z&&(h(I),r[I.id]=z)}function f(I){let T=d();I.__bindingPointIndex=T;let b=i.createBuffer(),F=I.__size,z=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,F,z),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,b),b}function d(){for(let I=0;I<o;I++)if(a.indexOf(I)===-1)return a.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(I){let T=s[I.id],b=I.uniforms,F=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let z=0,M=b.length;z<M;z++){let D=Array.isArray(b[z])?b[z]:[b[z]];for(let C=0,E=D.length;C<E;C++){let k=D[C];if(u(k,z,C,F)===!0){let j=k.__offset,Z=Array.isArray(k.value)?k.value:[k.value],it=0;for(let wt=0;wt<Z.length;wt++){let ot=Z[wt],Dt=y(ot);typeof ot=="number"||typeof ot=="boolean"?(k.__data[0]=ot,i.bufferSubData(i.UNIFORM_BUFFER,j+it,k.__data)):ot.isMatrix3?(k.__data[0]=ot.elements[0],k.__data[1]=ot.elements[1],k.__data[2]=ot.elements[2],k.__data[3]=0,k.__data[4]=ot.elements[3],k.__data[5]=ot.elements[4],k.__data[6]=ot.elements[5],k.__data[7]=0,k.__data[8]=ot.elements[6],k.__data[9]=ot.elements[7],k.__data[10]=ot.elements[8],k.__data[11]=0):(ot.toArray(k.__data,it),it+=Dt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,j,k.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(I,T,b,F){let z=I.value,M=T+"_"+b;if(F[M]===void 0)return typeof z=="number"||typeof z=="boolean"?F[M]=z:F[M]=z.clone(),!0;{let D=F[M];if(typeof z=="number"||typeof z=="boolean"){if(D!==z)return F[M]=z,!0}else if(D.equals(z)===!1)return D.copy(z),!0}return!1}function v(I){let T=I.uniforms,b=0,F=16;for(let M=0,D=T.length;M<D;M++){let C=Array.isArray(T[M])?T[M]:[T[M]];for(let E=0,k=C.length;E<k;E++){let j=C[E],Z=Array.isArray(j.value)?j.value:[j.value];for(let it=0,wt=Z.length;it<wt;it++){let ot=Z[it],Dt=y(ot),tt=b%F,Wt=tt%Dt.boundary,ce=tt+Wt;b+=Wt,ce!==0&&F-ce<Dt.storage&&(b+=F-ce),j.__data=new Float32Array(Dt.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=b,b+=Dt.storage}}}let z=b%F;return z>0&&(b+=F-z),I.__size=b,I.__cache={},this}function y(I){let T={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(T.boundary=4,T.storage=4):I.isVector2?(T.boundary=8,T.storage=8):I.isVector3||I.isColor?(T.boundary=16,T.storage=12):I.isVector4?(T.boundary=16,T.storage=16):I.isMatrix3?(T.boundary=48,T.storage=48):I.isMatrix4?(T.boundary=64,T.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),T}function m(I){let T=I.target;T.removeEventListener("dispose",m);let b=a.indexOf(T.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let I in s)i.deleteBuffer(s[I]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Sa=class{constructor(t={}){let{canvas:e=mm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let v=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,I=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=li,this.toneMapping=ar,this.toneMappingExposure=1;let b=this,F=!1,z=0,M=0,D=null,C=-1,E=null,k=new zn,j=new zn,Z=null,it=new Ne(0),wt=0,ot=e.width,Dt=e.height,tt=1,Wt=null,ce=null,me=new zn(0,0,ot,Dt),Pe=new zn(0,0,ot,Dt),Ge=!1,yt=new ro,Lt=!1,It=!1,Et=new gn,he=new gn,ne=new G,Te=new zn,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},W=!1;function Gt(){return D===null?tt:1}let U=n;function st(P,q){return e.getContext(P,q)}try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",te,!1),e.addEventListener("webglcontextcreationerror",re,!1),U===null){let q="webgl2";if(U=st(q,P),U===null)throw st(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let et,ct,Q,Se,ie,R,w,V,nt,Mt,vt,fe,At,Xt,Le,zt,jt,Re,ue,qt,we,Fe,je,H;function Ft(){et=new A1(U),et.init(),Fe=new rv(U,et),ct=new M1(U,et,t,Fe),Q=new nv(U,et),ct.reverseDepthBuffer&&h&&Q.buffers.depth.setReversed(!0),Se=new I1(U),ie=new Gx,R=new sv(U,et,Q,ie,ct,Fe,Se),w=new S1(b),V=new E1(b),nt=new Fm(U),je=new _1(U,nt),Mt=new C1(U,nt,Se,je),vt=new L1(U,Mt,nt,Se),ue=new P1(U,ct,R),zt=new b1(ie),fe=new Hx(b,w,V,et,ct,je,zt),At=new hv(b,ie),Xt=new Xx,Le=new $x(et),Re=new v1(b,w,V,Q,vt,u,c),jt=new tv(b,vt,ct),H=new uv(U,Se,ct,Q),qt=new y1(U,et,Se),we=new R1(U,et,Se),Se.programs=fe.programs,b.capabilities=ct,b.extensions=et,b.properties=ie,b.renderLists=Xt,b.shadowMap=jt,b.state=Q,b.info=Se}Ft();let ut=new Kh(b,U);this.xr=ut,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let P=et.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=et.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(P){P!==void 0&&(tt=P,this.setSize(ot,Dt,!1))},this.getSize=function(P){return P.set(ot,Dt)},this.setSize=function(P,q,ft=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ot=P,Dt=q,e.width=Math.floor(P*tt),e.height=Math.floor(q*tt),ft===!0&&(e.style.width=P+"px",e.style.height=q+"px"),this.setViewport(0,0,P,q)},this.getDrawingBufferSize=function(P){return P.set(ot*tt,Dt*tt).floor()},this.setDrawingBufferSize=function(P,q,ft){ot=P,Dt=q,tt=ft,e.width=Math.floor(P*ft),e.height=Math.floor(q*ft),this.setViewport(0,0,P,q)},this.getCurrentViewport=function(P){return P.copy(k)},this.getViewport=function(P){return P.copy(me)},this.setViewport=function(P,q,ft,rt){P.isVector4?me.set(P.x,P.y,P.z,P.w):me.set(P,q,ft,rt),Q.viewport(k.copy(me).multiplyScalar(tt).round())},this.getScissor=function(P){return P.copy(Pe)},this.setScissor=function(P,q,ft,rt){P.isVector4?Pe.set(P.x,P.y,P.z,P.w):Pe.set(P,q,ft,rt),Q.scissor(j.copy(Pe).multiplyScalar(tt).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(P){Q.setScissorTest(Ge=P)},this.setOpaqueSort=function(P){Wt=P},this.setTransparentSort=function(P){ce=P},this.getClearColor=function(P){return P.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(P=!0,q=!0,ft=!0){let rt=0;if(P){let K=!1;if(D!==null){let Ht=D.texture.format;K=Ht===Su||Ht===bu||Ht===Mu}if(K){let Ht=D.texture.type,$t=Ht===Gs||Ht===Dr||Ht===so||Ht===ya||Ht===vu||Ht===_u,be=Re.getClearColor(),de=Re.getClearAlpha(),ve=be.r,_e=be.g,Ae=be.b;$t?(v[0]=ve,v[1]=_e,v[2]=Ae,v[3]=de,U.clearBufferuiv(U.COLOR,0,v)):(y[0]=ve,y[1]=_e,y[2]=Ae,y[3]=de,U.clearBufferiv(U.COLOR,0,y))}else rt|=U.COLOR_BUFFER_BIT}q&&(rt|=U.DEPTH_BUFFER_BIT),ft&&(rt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",re,!1),Xt.dispose(),Le.dispose(),ie.dispose(),w.dispose(),V.dispose(),vt.dispose(),je.dispose(),H.dispose(),fe.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",mr),ut.removeEventListener("sessionend",bn),fi.stop()};function bt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function te(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let P=Se.autoReset,q=jt.enabled,ft=jt.autoUpdate,rt=jt.needsUpdate,K=jt.type;Ft(),Se.autoReset=P,jt.enabled=q,jt.autoUpdate=ft,jt.needsUpdate=rt,jt.type=K}function re(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Oe(P){let q=P.target;q.removeEventListener("dispose",Oe),pn(q)}function pn(P){rn(P),ie.remove(P)}function rn(P){let q=ie.get(P).programs;q!==void 0&&(q.forEach(function(ft){fe.releaseProgram(ft)}),P.isShaderMaterial&&fe.releaseShaderCache(P))}this.renderBufferDirect=function(P,q,ft,rt,K,Ht){q===null&&(q=Ue);let $t=K.isMesh&&K.matrixWorld.determinant()<0,be=fs(P,q,ft,rt,K);Q.setMaterial(rt,$t);let de=ft.index,ve=1;if(rt.wireframe===!0){if(de=Mt.getWireframeAttribute(ft),de===void 0)return;ve=2}let _e=ft.drawRange,Ae=ft.attributes.position,qe=_e.start*ve,S=(_e.start+_e.count)*ve;Ht!==null&&(qe=Math.max(qe,Ht.start*ve),S=Math.min(S,(Ht.start+Ht.count)*ve)),de!==null?(qe=Math.max(qe,0),S=Math.min(S,de.count)):Ae!=null&&(qe=Math.max(qe,0),S=Math.min(S,Ae.count));let X=S-qe;if(X<0||X===1/0)return;je.setup(K,rt,be,ft,de);let ht,Ct=qt;if(de!==null&&(ht=nt.get(de),Ct=we,Ct.setIndex(ht)),K.isMesh)rt.wireframe===!0?(Q.setLineWidth(rt.wireframeLinewidth*Gt()),Ct.setMode(U.LINES)):Ct.setMode(U.TRIANGLES);else if(K.isLine){let at=rt.linewidth;at===void 0&&(at=1),Q.setLineWidth(at*Gt()),K.isLineSegments?Ct.setMode(U.LINES):K.isLineLoop?Ct.setMode(U.LINE_LOOP):Ct.setMode(U.LINE_STRIP)}else K.isPoints?Ct.setMode(U.POINTS):K.isSprite&&Ct.setMode(U.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Ct.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))Ct.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let at=K._multiDrawStarts,Pt=K._multiDrawCounts,Vt=K._multiDrawCount,St=de?nt.get(de).bytesPerElement:1,Qt=ie.get(rt).currentProgram.getUniforms();for(let ye=0;ye<Vt;ye++)Qt.setValue(U,"_gl_DrawID",ye),Ct.render(at[ye]/St,Pt[ye])}else if(K.isInstancedMesh)Ct.renderInstances(qe,X,K.count);else if(ft.isInstancedBufferGeometry){let at=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,Pt=Math.min(ft.instanceCount,at);Ct.renderInstances(qe,X,Pt)}else Ct.render(qe,X)};function Ee(P,q,ft){P.transparent===!0&&P.side===wi&&P.forceSinglePass===!1?(P.side=ii,P.needsUpdate=!0,ae(P,q,ft),P.side=or,P.needsUpdate=!0,ae(P,q,ft),P.side=wi):ae(P,q,ft)}this.compile=function(P,q,ft=null){ft===null&&(ft=P),p=Le.get(ft),p.init(q),T.push(p),ft.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),P!==ft&&P.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();let rt=new Set;return P.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ht=K.material;if(Ht)if(Array.isArray(Ht))for(let $t=0;$t<Ht.length;$t++){let be=Ht[$t];Ee(be,ft,K),rt.add(be)}else Ee(Ht,ft,K),rt.add(Ht)}),T.pop(),p=null,rt},this.compileAsync=function(P,q,ft=null){let rt=this.compile(P,q,ft);return new Promise(K=>{function Ht(){if(rt.forEach(function($t){ie.get($t).currentProgram.isReady()&&rt.delete($t)}),rt.size===0){K(P);return}setTimeout(Ht,10)}et.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let An=null;function Nn(P){An&&An(P)}function mr(){fi.stop()}function bn(){fi.start()}let fi=new Ld;fi.setAnimationLoop(Nn),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(P){An=P,ut.setAnimationLoop(P),P===null?fi.stop():fi.start()},ut.addEventListener("sessionstart",mr),ut.addEventListener("sessionend",bn),this.render=function(P,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(q),q=ut.getCamera()),P.isScene===!0&&P.onBeforeRender(b,P,q,D),p=Le.get(P,T.length),p.init(q),T.push(p),he.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),yt.setFromProjectionMatrix(he),It=this.localClippingEnabled,Lt=zt.init(this.clippingPlanes,It),m=Xt.get(P,I.length),m.init(),I.push(m),ut.enabled===!0&&ut.isPresenting===!0){let Ht=b.xr.getDepthSensingMesh();Ht!==null&&$i(Ht,q,-1/0,b.sortObjects)}$i(P,q,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(Wt,ce),W=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,W&&Re.addToRenderList(m,P),this.info.render.frame++,Lt===!0&&zt.beginShadows();let ft=p.state.shadowsArray;jt.render(ft,P,q),Lt===!0&&zt.endShadows(),this.info.autoReset===!0&&this.info.reset();let rt=m.opaque,K=m.transmissive;if(p.setupLights(),q.isArrayCamera){let Ht=q.cameras;if(K.length>0)for(let $t=0,be=Ht.length;$t<be;$t++){let de=Ht[$t];Ut(rt,K,P,de)}W&&Re.render(P);for(let $t=0,be=Ht.length;$t<be;$t++){let de=Ht[$t];gr(m,P,de,de.viewport)}}else K.length>0&&Ut(rt,K,P,q),W&&Re.render(P),gr(m,P,q);D!==null&&(R.updateMultisampleRenderTarget(D),R.updateRenderTargetMipmap(D)),P.isScene===!0&&P.onAfterRender(b,P,q),je.resetDefaultState(),C=-1,E=null,T.pop(),T.length>0?(p=T[T.length-1],Lt===!0&&zt.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,I.pop(),I.length>0?m=I[I.length-1]:m=null};function $i(P,q,ft,rt){if(P.visible===!1)return;if(P.layers.test(q.layers)){if(P.isGroup)ft=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(q);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||yt.intersectsSprite(P)){rt&&Te.setFromMatrixPosition(P.matrixWorld).applyMatrix4(he);let $t=vt.update(P),be=P.material;be.visible&&m.push(P,$t,be,ft,Te.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||yt.intersectsObject(P))){let $t=vt.update(P),be=P.material;if(rt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Te.copy(P.boundingSphere.center)):($t.boundingSphere===null&&$t.computeBoundingSphere(),Te.copy($t.boundingSphere.center)),Te.applyMatrix4(P.matrixWorld).applyMatrix4(he)),Array.isArray(be)){let de=$t.groups;for(let ve=0,_e=de.length;ve<_e;ve++){let Ae=de[ve],qe=be[Ae.materialIndex];qe&&qe.visible&&m.push(P,$t,qe,ft,Te.z,Ae)}}else be.visible&&m.push(P,$t,be,ft,Te.z,null)}}let Ht=P.children;for(let $t=0,be=Ht.length;$t<be;$t++)$i(Ht[$t],q,ft,rt)}function gr(P,q,ft,rt){let K=P.opaque,Ht=P.transmissive,$t=P.transparent;p.setupLightsView(ft),Lt===!0&&zt.setGlobalState(b.clippingPlanes,ft),rt&&Q.viewport(k.copy(rt)),K.length>0&&Ie(K,q,ft),Ht.length>0&&Ie(Ht,q,ft),$t.length>0&&Ie($t,q,ft),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Ut(P,q,ft,rt){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[rt.id]===void 0&&(p.state.transmissionRenderTarget[rt.id]=new Ws(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?go:Gs,minFilter:Lr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:hn.workingColorSpace}));let Ht=p.state.transmissionRenderTarget[rt.id],$t=rt.viewport||k;Ht.setSize($t.z,$t.w);let be=b.getRenderTarget();b.setRenderTarget(Ht),b.getClearColor(it),wt=b.getClearAlpha(),wt<1&&b.setClearColor(16777215,.5),b.clear(),W&&Re.render(ft);let de=b.toneMapping;b.toneMapping=ar;let ve=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),p.setupLightsView(rt),Lt===!0&&zt.setGlobalState(b.clippingPlanes,rt),Ie(P,ft,rt),R.updateMultisampleRenderTarget(Ht),R.updateRenderTargetMipmap(Ht),et.has("WEBGL_multisampled_render_to_texture")===!1){let _e=!1;for(let Ae=0,qe=q.length;Ae<qe;Ae++){let S=q[Ae],X=S.object,ht=S.geometry,Ct=S.material,at=S.group;if(Ct.side===wi&&X.layers.test(rt.layers)){let Pt=Ct.side;Ct.side=ii,Ct.needsUpdate=!0,Cs(X,ft,rt,ht,Ct,at),Ct.side=Pt,Ct.needsUpdate=!0,_e=!0}}_e===!0&&(R.updateMultisampleRenderTarget(Ht),R.updateRenderTargetMipmap(Ht))}b.setRenderTarget(be),b.setClearColor(it,wt),ve!==void 0&&(rt.viewport=ve),b.toneMapping=de}function Ie(P,q,ft){let rt=q.isScene===!0?q.overrideMaterial:null;for(let K=0,Ht=P.length;K<Ht;K++){let $t=P[K],be=$t.object,de=$t.geometry,ve=rt===null?$t.material:rt,_e=$t.group;be.layers.test(ft.layers)&&Cs(be,q,ft,de,ve,_e)}}function Cs(P,q,ft,rt,K,Ht){P.onBeforeRender(b,q,ft,rt,K,Ht),P.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),K.onBeforeRender(b,q,ft,rt,P,Ht),K.transparent===!0&&K.side===wi&&K.forceSinglePass===!1?(K.side=ii,K.needsUpdate=!0,b.renderBufferDirect(ft,q,rt,K,P,Ht),K.side=or,K.needsUpdate=!0,b.renderBufferDirect(ft,q,rt,K,P,Ht),K.side=wi):b.renderBufferDirect(ft,q,rt,K,P,Ht),P.onAfterRender(b,q,ft,rt,K,Ht)}function ae(P,q,ft){q.isScene!==!0&&(q=Ue);let rt=ie.get(P),K=p.state.lights,Ht=p.state.shadowsArray,$t=K.state.version,be=fe.getParameters(P,K.state,Ht,q,ft),de=fe.getProgramCacheKey(be),ve=rt.programs;rt.environment=P.isMeshStandardMaterial?q.environment:null,rt.fog=q.fog,rt.envMap=(P.isMeshStandardMaterial?V:w).get(P.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&P.envMap===null?q.environmentRotation:P.envMapRotation,ve===void 0&&(P.addEventListener("dispose",Oe),ve=new Map,rt.programs=ve);let _e=ve.get(de);if(_e!==void 0){if(rt.currentProgram===_e&&rt.lightsStateVersion===$t)return Xn(P,be),_e}else be.uniforms=fe.getUniforms(P),P.onBeforeCompile(be,b),_e=fe.acquireProgram(be,de),ve.set(de,_e),rt.uniforms=be.uniforms;let Ae=rt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ae.clippingPlanes=zt.uniform),Xn(P,be),rt.needsLights=Rs(P),rt.lightsStateVersion=$t,rt.needsLights&&(Ae.ambientLightColor.value=K.state.ambient,Ae.lightProbe.value=K.state.probe,Ae.directionalLights.value=K.state.directional,Ae.directionalLightShadows.value=K.state.directionalShadow,Ae.spotLights.value=K.state.spot,Ae.spotLightShadows.value=K.state.spotShadow,Ae.rectAreaLights.value=K.state.rectArea,Ae.ltc_1.value=K.state.rectAreaLTC1,Ae.ltc_2.value=K.state.rectAreaLTC2,Ae.pointLights.value=K.state.point,Ae.pointLightShadows.value=K.state.pointShadow,Ae.hemisphereLights.value=K.state.hemi,Ae.directionalShadowMap.value=K.state.directionalShadowMap,Ae.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ae.spotShadowMap.value=K.state.spotShadowMap,Ae.spotLightMatrix.value=K.state.spotLightMatrix,Ae.spotLightMap.value=K.state.spotLightMap,Ae.pointShadowMap.value=K.state.pointShadowMap,Ae.pointShadowMatrix.value=K.state.pointShadowMatrix),rt.currentProgram=_e,rt.uniformsList=null,_e}function Y(P){if(P.uniformsList===null){let q=P.currentProgram.getUniforms();P.uniformsList=ga.seqWithValue(q.seq,P.uniforms)}return P.uniformsList}function Xn(P,q){let ft=ie.get(P);ft.outputColorSpace=q.outputColorSpace,ft.batching=q.batching,ft.batchingColor=q.batchingColor,ft.instancing=q.instancing,ft.instancingColor=q.instancingColor,ft.instancingMorph=q.instancingMorph,ft.skinning=q.skinning,ft.morphTargets=q.morphTargets,ft.morphNormals=q.morphNormals,ft.morphColors=q.morphColors,ft.morphTargetsCount=q.morphTargetsCount,ft.numClippingPlanes=q.numClippingPlanes,ft.numIntersection=q.numClipIntersection,ft.vertexAlphas=q.vertexAlphas,ft.vertexTangents=q.vertexTangents,ft.toneMapping=q.toneMapping}function fs(P,q,ft,rt,K){q.isScene!==!0&&(q=Ue),R.resetTextureUnits();let Ht=q.fog,$t=rt.isMeshStandardMaterial?q.environment:null,be=D===null?b.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ca,de=(rt.isMeshStandardMaterial?V:w).get(rt.envMap||$t),ve=rt.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,_e=!!ft.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Ae=!!ft.morphAttributes.position,qe=!!ft.morphAttributes.normal,S=!!ft.morphAttributes.color,X=ar;rt.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(X=b.toneMapping);let ht=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Ct=ht!==void 0?ht.length:0,at=ie.get(rt),Pt=p.state.lights;if(Lt===!0&&(It===!0||P!==E)){let We=P===E&&rt.id===C;zt.setState(rt,P,We)}let Vt=!1;rt.version===at.__version?(at.needsLights&&at.lightsStateVersion!==Pt.state.version||at.outputColorSpace!==be||K.isBatchedMesh&&at.batching===!1||!K.isBatchedMesh&&at.batching===!0||K.isBatchedMesh&&at.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&at.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&at.instancing===!1||!K.isInstancedMesh&&at.instancing===!0||K.isSkinnedMesh&&at.skinning===!1||!K.isSkinnedMesh&&at.skinning===!0||K.isInstancedMesh&&at.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&at.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&at.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&at.instancingMorph===!1&&K.morphTexture!==null||at.envMap!==de||rt.fog===!0&&at.fog!==Ht||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==zt.numPlanes||at.numIntersection!==zt.numIntersection)||at.vertexAlphas!==ve||at.vertexTangents!==_e||at.morphTargets!==Ae||at.morphNormals!==qe||at.morphColors!==S||at.toneMapping!==X||at.morphTargetsCount!==Ct)&&(Vt=!0):(Vt=!0,at.__version=rt.version);let St=at.currentProgram;Vt===!0&&(St=ae(rt,q,K));let Qt=!1,ye=!1,pt=!1,Kt=St.getUniforms(),le=at.uniforms;if(Q.useProgram(St.program)&&(Qt=!0,ye=!0,pt=!0),rt.id!==C&&(C=rt.id,ye=!0),Qt||E!==P){Q.buffers.depth.getReversed()?(Et.copy(P.projectionMatrix),xm(Et),vm(Et),Kt.setValue(U,"projectionMatrix",Et)):Kt.setValue(U,"projectionMatrix",P.projectionMatrix),Kt.setValue(U,"viewMatrix",P.matrixWorldInverse);let Xe=Kt.map.cameraPosition;Xe!==void 0&&Xe.setValue(U,ne.setFromMatrixPosition(P.matrixWorld)),ct.logarithmicDepthBuffer&&Kt.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Kt.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),E!==P&&(E=P,ye=!0,pt=!0)}if(K.isSkinnedMesh){Kt.setOptional(U,K,"bindMatrix"),Kt.setOptional(U,K,"bindMatrixInverse");let We=K.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Kt.setValue(U,"boneTexture",We.boneTexture,R))}K.isBatchedMesh&&(Kt.setOptional(U,K,"batchingTexture"),Kt.setValue(U,"batchingTexture",K._matricesTexture,R),Kt.setOptional(U,K,"batchingIdTexture"),Kt.setValue(U,"batchingIdTexture",K._indirectTexture,R),Kt.setOptional(U,K,"batchingColorTexture"),K._colorsTexture!==null&&Kt.setValue(U,"batchingColorTexture",K._colorsTexture,R));let ke=ft.morphAttributes;if((ke.position!==void 0||ke.normal!==void 0||ke.color!==void 0)&&ue.update(K,ft,St),(ye||at.receiveShadow!==K.receiveShadow)&&(at.receiveShadow=K.receiveShadow,Kt.setValue(U,"receiveShadow",K.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(le.envMap.value=de,le.flipEnvMap.value=de.isCubeTexture&&de.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&q.environment!==null&&(le.envMapIntensity.value=q.environmentIntensity),ye&&(Kt.setValue(U,"toneMappingExposure",b.toneMappingExposure),at.needsLights&&Bi(le,pt),Ht&&rt.fog===!0&&At.refreshFogUniforms(le,Ht),At.refreshMaterialUniforms(le,rt,tt,Dt,p.state.transmissionRenderTarget[P.id]),ga.upload(U,Y(at),le,R)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(ga.upload(U,Y(at),le,R),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Kt.setValue(U,"center",K.center),Kt.setValue(U,"modelViewMatrix",K.modelViewMatrix),Kt.setValue(U,"normalMatrix",K.normalMatrix),Kt.setValue(U,"modelMatrix",K.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){let We=rt.uniformsGroups;for(let Xe=0,Qe=We.length;Xe<Qe;Xe++){let qn=We[Xe];H.update(qn,St),H.bind(qn,St)}}return St}function Bi(P,q){P.ambientLightColor.needsUpdate=q,P.lightProbe.needsUpdate=q,P.directionalLights.needsUpdate=q,P.directionalLightShadows.needsUpdate=q,P.pointLights.needsUpdate=q,P.pointLightShadows.needsUpdate=q,P.spotLights.needsUpdate=q,P.spotLightShadows.needsUpdate=q,P.rectAreaLights.needsUpdate=q,P.hemisphereLights.needsUpdate=q}function Rs(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(P,q,ft){ie.get(P.texture).__webglTexture=q,ie.get(P.depthTexture).__webglTexture=ft;let rt=ie.get(P);rt.__hasExternalTextures=!0,rt.__autoAllocateDepthBuffer=ft===void 0,rt.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,q){let ft=ie.get(P);ft.__webglFramebuffer=q,ft.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(P,q=0,ft=0){D=P,z=q,M=ft;let rt=!0,K=null,Ht=!1,$t=!1;if(P){let de=ie.get(P);if(de.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(U.FRAMEBUFFER,null),rt=!1;else if(de.__webglFramebuffer===void 0)R.setupRenderTarget(P);else if(de.__hasExternalTextures)R.rebindTextures(P,ie.get(P.texture).__webglTexture,ie.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Ae=P.depthTexture;if(de.__boundDepthTexture!==Ae){if(Ae!==null&&ie.has(Ae)&&(P.width!==Ae.image.width||P.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(P)}}let ve=P.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&($t=!0);let _e=ie.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(_e[q])?K=_e[q][ft]:K=_e[q],Ht=!0):P.samples>0&&R.useMultisampledRTT(P)===!1?K=ie.get(P).__webglMultisampledFramebuffer:Array.isArray(_e)?K=_e[ft]:K=_e,k.copy(P.viewport),j.copy(P.scissor),Z=P.scissorTest}else k.copy(me).multiplyScalar(tt).floor(),j.copy(Pe).multiplyScalar(tt).floor(),Z=Ge;if(Q.bindFramebuffer(U.FRAMEBUFFER,K)&&rt&&Q.drawBuffers(P,K),Q.viewport(k),Q.scissor(j),Q.setScissorTest(Z),Ht){let de=ie.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+q,de.__webglTexture,ft)}else if($t){let de=ie.get(P.texture),ve=q||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,de.__webglTexture,ft||0,ve)}C=-1},this.readRenderTargetPixels=function(P,q,ft,rt,K,Ht,$t){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=ie.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&$t!==void 0&&(be=be[$t]),be){Q.bindFramebuffer(U.FRAMEBUFFER,be);try{let de=P.texture,ve=de.format,_e=de.type;if(!ct.textureFormatReadable(ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(_e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=P.width-rt&&ft>=0&&ft<=P.height-K&&U.readPixels(q,ft,rt,K,Fe.convert(ve),Fe.convert(_e),Ht)}finally{let de=D!==null?ie.get(D).__webglFramebuffer:null;Q.bindFramebuffer(U.FRAMEBUFFER,de)}}},this.readRenderTargetPixelsAsync=async function(P,q,ft,rt,K,Ht,$t){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=ie.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&$t!==void 0&&(be=be[$t]),be){let de=P.texture,ve=de.format,_e=de.type;if(!ct.textureFormatReadable(ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(_e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=P.width-rt&&ft>=0&&ft<=P.height-K){Q.bindFramebuffer(U.FRAMEBUFFER,be);let Ae=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ae),U.bufferData(U.PIXEL_PACK_BUFFER,Ht.byteLength,U.STREAM_READ),U.readPixels(q,ft,rt,K,Fe.convert(ve),Fe.convert(_e),0);let qe=D!==null?ie.get(D).__webglFramebuffer:null;Q.bindFramebuffer(U.FRAMEBUFFER,qe);let S=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await gm(U,S,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ae),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ht),U.deleteBuffer(Ae),U.deleteSync(S),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,q=null,ft=0){P.isTexture!==!0&&($a("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,P=arguments[1]);let rt=Math.pow(2,-ft),K=Math.floor(P.image.width*rt),Ht=Math.floor(P.image.height*rt),$t=q!==null?q.x:0,be=q!==null?q.y:0;R.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,ft,0,0,$t,be,K,Ht),Q.unbindTexture()},this.copyTextureToTexture=function(P,q,ft=null,rt=null,K=0){P.isTexture!==!0&&($a("WebGLRenderer: copyTextureToTexture function signature has changed."),rt=arguments[0]||null,P=arguments[1],q=arguments[2],K=arguments[3]||0,ft=null);let Ht,$t,be,de,ve,_e,Ae,qe,S,X=P.isCompressedTexture?P.mipmaps[K]:P.image;ft!==null?(Ht=ft.max.x-ft.min.x,$t=ft.max.y-ft.min.y,be=ft.isBox3?ft.max.z-ft.min.z:1,de=ft.min.x,ve=ft.min.y,_e=ft.isBox3?ft.min.z:0):(Ht=X.width,$t=X.height,be=X.depth||1,de=0,ve=0,_e=0),rt!==null?(Ae=rt.x,qe=rt.y,S=rt.z):(Ae=0,qe=0,S=0);let ht=Fe.convert(q.format),Ct=Fe.convert(q.type),at;q.isData3DTexture?(R.setTexture3D(q,0),at=U.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(R.setTexture2DArray(q,0),at=U.TEXTURE_2D_ARRAY):(R.setTexture2D(q,0),at=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,q.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,q.unpackAlignment);let Pt=U.getParameter(U.UNPACK_ROW_LENGTH),Vt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),St=U.getParameter(U.UNPACK_SKIP_PIXELS),Qt=U.getParameter(U.UNPACK_SKIP_ROWS),ye=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,X.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,X.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,de),U.pixelStorei(U.UNPACK_SKIP_ROWS,ve),U.pixelStorei(U.UNPACK_SKIP_IMAGES,_e);let pt=P.isDataArrayTexture||P.isData3DTexture,Kt=q.isDataArrayTexture||q.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let le=ie.get(P),ke=ie.get(q),We=ie.get(le.__renderTarget),Xe=ie.get(ke.__renderTarget);Q.bindFramebuffer(U.READ_FRAMEBUFFER,We.__webglFramebuffer),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let Qe=0;Qe<be;Qe++)pt&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ie.get(P).__webglTexture,K,_e+Qe),P.isDepthTexture?(Kt&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ie.get(q).__webglTexture,K,S+Qe),U.blitFramebuffer(de,ve,Ht,$t,Ae,qe,Ht,$t,U.DEPTH_BUFFER_BIT,U.NEAREST)):Kt?U.copyTexSubImage3D(at,K,Ae,qe,S+Qe,de,ve,Ht,$t):U.copyTexSubImage2D(at,K,Ae,qe,S+Qe,de,ve,Ht,$t);Q.bindFramebuffer(U.READ_FRAMEBUFFER,null),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Kt?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(at,K,Ae,qe,S,Ht,$t,be,ht,Ct,X.data):q.isCompressedArrayTexture?U.compressedTexSubImage3D(at,K,Ae,qe,S,Ht,$t,be,ht,X.data):U.texSubImage3D(at,K,Ae,qe,S,Ht,$t,be,ht,Ct,X):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,K,Ae,qe,Ht,$t,ht,Ct,X.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,K,Ae,qe,X.width,X.height,ht,X.data):U.texSubImage2D(U.TEXTURE_2D,K,Ae,qe,Ht,$t,ht,Ct,X);U.pixelStorei(U.UNPACK_ROW_LENGTH,Pt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Vt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,St),U.pixelStorei(U.UNPACK_SKIP_ROWS,Qt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ye),K===0&&q.generateMipmaps&&U.generateMipmap(at),Q.unbindTexture()},this.copyTextureToTexture3D=function(P,q,ft=null,rt=null,K=0){return P.isTexture!==!0&&($a("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ft=arguments[0]||null,rt=arguments[1]||null,P=arguments[2],q=arguments[3],K=arguments[4]||0),$a('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,q,ft,rt,K)},this.initRenderTarget=function(P){ie.get(P).__webglFramebuffer===void 0&&R.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?R.setTextureCube(P,0):P.isData3DTexture?R.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?R.setTexture2DArray(P,0):R.setTexture2D(P,0),Q.unbindTexture()},this.resetState=function(){z=0,M=0,D=null,Q.reset(),je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=hn._getDrawingBufferColorSpace(t),e.unpackColorSpace=hn._getUnpackColorSpace()}};var Ac=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ne(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},fr=class extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Jh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Lh,this.updateRanges=[],this.version=0,this.uuid=Vs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bi=new G,Cc=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)bi.fromBufferAttribute(this,e),bi.applyMatrix4(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bi.fromBufferAttribute(this,e),bi.applyNormalMatrix(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bi.fromBufferAttribute(this,e),bi.transformDirection(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ms(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=yn(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=yn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=yn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=yn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=yn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ms(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ms(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ms(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ms(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),s=yn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),s=yn(s,this.array),r=yn(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new En(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ao=class extends qs{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},aa,qa=new G,oa=new G,ca=new G,la=new oe,Ya=new oe,Fd=new gn,Qo=new G,Za=new G,tc=new G,id=new oe,Hl=new oe,sd=new oe,Rc=class extends Bn{constructor(t=new ao){if(super(),this.isSprite=!0,this.type="Sprite",aa===void 0){aa=new Un;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Jh(e,5);aa.setIndex([0,1,2,0,2,3]),aa.setAttribute("position",new Cc(n,3,0,!1)),aa.setAttribute("uv",new Cc(n,2,3,!1))}this.geometry=aa,this.material=t,this.center=new oe(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),oa.setFromMatrixScale(this.matrixWorld),Fd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ca.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&oa.multiplyScalar(-ca.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ec(Qo.set(-.5,-.5,0),ca,a,oa,s,r),ec(Za.set(.5,-.5,0),ca,a,oa,s,r),ec(tc.set(.5,.5,0),ca,a,oa,s,r),id.set(0,0),Hl.set(1,0),sd.set(1,1);let o=t.ray.intersectTriangle(Qo,Za,tc,!1,qa);if(o===null&&(ec(Za.set(-.5,.5,0),ca,a,oa,s,r),Hl.set(0,1),o=t.ray.intersectTriangle(Qo,tc,Za,!1,qa),o===null))return;let c=t.ray.origin.distanceTo(qa);c<t.near||c>t.far||e.push({distance:c,point:qa.clone(),uv:sr.getInterpolation(qa,Qo,Za,tc,id,Hl,sd,new oe),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ec(i,t,e,n,s,r){la.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ya.x=r*la.x-s*la.y,Ya.y=s*la.x+r*la.y):Ya.copy(la),i.copy(t),i.x+=Ya.x,i.y+=Ya.y,i.applyMatrix4(Fd)}var $h=class extends Ii{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ni,f=Ni,d,h){super(null,a,o,c,l,f,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ic=class extends En{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ha=new gn,rd=new gn,nc=[],ad=new Xs,fv=new gn,Ka=new Fn,Ja=new lr,wa=class extends Fn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ic(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ha),ad.copy(t.boundingBox).applyMatrix4(ha),this.boundingBox.union(ad)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new lr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ha),Ja.copy(t.boundingSphere).applyMatrix4(ha),this.boundingSphere.union(Ja)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ka.geometry=this.geometry,Ka.material=this.material,Ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ja.copy(this.boundingSphere),Ja.applyMatrix4(n),t.ray.intersectsSphere(Ja)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ha),rd.multiplyMatrices(n,ha),Ka.matrixWorld=rd,Ka.raycast(t,nc);for(let a=0,o=nc.length;a<o;a++){let c=nc[a];c.instanceId=r,c.object=this,e.push(c)}nc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ic(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $h(new Float32Array(s*this.count),s,this.count,yu,Ss));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var oo=class extends qs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},od=new gn,jh=new _c,ic=new lr,sc=new G,Pc=class extends Bn{constructor(t=new Un,e=new oo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(s),ic.radius+=r,t.ray.intersectsSphere(ic)===!1)return;od.copy(s).invert(),jh.copy(t.ray).applyMatrix4(od);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let v=h,y=u;v<y;v++){let m=l.getX(v);sc.fromBufferAttribute(d,m),cd(sc,m,c,s,t,e,this)}}else{let h=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let v=h,y=u;v<y;v++)sc.fromBufferAttribute(d,v),cd(sc,v,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function cd(i,t,e,n,s,r,a){let o=jh.distanceSqToPoint(i);if(o<e){let c=new G;jh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ur=class extends Ii{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let f=n[s],h=n[s+1]-f,u=(a-f)/h;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new oe:new G);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new G,s=[],r=[],a=[],o=new G,c=new gn;for(let u=0;u<=t;u++){let v=u/t;s[u]=this.getTangentAt(v,new G)}r[0]=new G,a[0]=new G;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=l&&(l=f,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(mi(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,v))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(mi(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let v=1;v<=t;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],u*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},co=class extends Yi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new oe){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,u=l-this.aY;c=h*f-u*d+this.aX,l=h*d+u*f+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qh=class extends co{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Tu(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,f,d){let h=(a-r)/l-(o-r)/(l+f)+(o-a)/f,u=(o-a)/f-(c-a)/(f+d)+(c-o)/d;h*=f,u*=f,s(a,o,h,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var rc=new G,Gl=new Tu,Wl=new Tu,Xl=new Tu,Nr=class extends Yi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,f;this.closed||o>0?l=s[(o-1)%r]:(rc.subVectors(s[0],s[1]).add(s[0]),l=rc);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(rc.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=rc),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(h),u),m=Math.pow(h.distanceToSquared(f),u);y<1e-4&&(y=1),v<1e-4&&(v=y),m<1e-4&&(m=y),Gl.initNonuniformCatmullRom(l.x,d.x,h.x,f.x,v,y,m),Wl.initNonuniformCatmullRom(l.y,d.y,h.y,f.y,v,y,m),Xl.initNonuniformCatmullRom(l.z,d.z,h.z,f.z,v,y,m)}else this.curveType==="catmullrom"&&(Gl.initCatmullRom(l.x,d.x,h.x,f.x,this.tension),Wl.initCatmullRom(l.y,d.y,h.y,f.y,this.tension),Xl.initCatmullRom(l.z,d.z,h.z,f.z,this.tension));return n.set(Gl.calc(c),Wl.calc(c),Xl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ld(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function dv(i,t){let e=1-i;return e*e*t}function pv(i,t){return 2*(1-i)*i*t}function mv(i,t){return i*i*t}function to(i,t,e,n){return dv(i,t)+pv(i,e)+mv(i,n)}function gv(i,t){let e=1-i;return e*e*e*t}function xv(i,t){let e=1-i;return 3*e*e*i*t}function vv(i,t){return 3*(1-i)*i*i*t}function _v(i,t){return i*i*i*t}function eo(i,t,e,n,s){return gv(i,t)+xv(i,e)+vv(i,n)+_v(i,s)}var Lc=class extends Yi{constructor(t=new oe,e=new oe,n=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new oe){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(eo(t,s.x,r.x,a.x,o.x),eo(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tu=class extends Yi{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(eo(t,s.x,r.x,a.x,o.x),eo(t,s.y,r.y,a.y,o.y),eo(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dc=class extends Yi{constructor(t=new oe,e=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new oe){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new oe){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eu=class extends Yi{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uc=class extends Yi{constructor(t=new oe,e=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new oe){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(to(t,s.x,r.x,a.x),to(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nc=class extends Yi{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(to(t,s.x,r.x,a.x),to(t,s.y,r.y,a.y),to(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zc=class extends Yi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new oe){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],f=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(ld(o,c.x,l.x,f.x,d.x),ld(o,c.y,l.y,f.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new oe().fromArray(s))}return this}},Fc=Object.freeze({__proto__:null,ArcCurve:Qh,CatmullRomCurve3:Nr,CubicBezierCurve:Lc,CubicBezierCurve3:tu,EllipseCurve:co,LineCurve:Dc,LineCurve3:eu,QuadraticBezierCurve:Uc,QuadraticBezierCurve3:Nc,SplineCurve:zc}),nu=class extends Yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let f=c[l];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Fc[s.type]().fromJSON(s))}return this}},kc=class extends nu{constructor(t){super(),this.type="Path",this.currentPoint=new oe,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Dc(this.currentPoint.clone(),new oe(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Uc(this.currentPoint.clone(),new oe(t,e),new oe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Lc(this.currentPoint.clone(),new oe(t,e),new oe(n,s),new oe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new zc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,e+f,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new co(t,e,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Oc=class i extends Un{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new G,f=new oe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let u=n+d/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),f.x=(a[h]/t+1)/2,f.y=(a[h+1]/t+1)/2,c.push(f.x,f.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new fn(a,3)),this.setAttribute("normal",new fn(o,3)),this.setAttribute("uv",new fn(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gi=class i extends Un{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],h=[],u=[],v=0,y=[],m=n/2,p=0;I(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(f),this.setAttribute("position",new fn(d,3)),this.setAttribute("normal",new fn(h,3)),this.setAttribute("uv",new fn(u,2));function I(){let b=new G,F=new G,z=0,M=(e-t)/n;for(let D=0;D<=r;D++){let C=[],E=D/r,k=E*(e-t)+t;for(let j=0;j<=s;j++){let Z=j/s,it=Z*c+o,wt=Math.sin(it),ot=Math.cos(it);F.x=k*wt,F.y=-E*n+m,F.z=k*ot,d.push(F.x,F.y,F.z),b.set(wt,M,ot).normalize(),h.push(b.x,b.y,b.z),u.push(Z,1-E),C.push(v++)}y.push(C)}for(let D=0;D<s;D++)for(let C=0;C<r;C++){let E=y[C][D],k=y[C+1][D],j=y[C+1][D+1],Z=y[C][D+1];(t>0||C!==0)&&(f.push(E,k,Z),z+=3),(e>0||C!==r-1)&&(f.push(k,j,Z),z+=3)}l.addGroup(p,z,0),p+=z}function T(b){let F=v,z=new oe,M=new G,D=0,C=b===!0?t:e,E=b===!0?1:-1;for(let j=1;j<=s;j++)d.push(0,m*E,0),h.push(0,E,0),u.push(.5,.5),v++;let k=v;for(let j=0;j<=s;j++){let it=j/s*c+o,wt=Math.cos(it),ot=Math.sin(it);M.x=C*ot,M.y=m*E,M.z=C*wt,d.push(M.x,M.y,M.z),h.push(0,E,0),z.x=wt*.5+.5,z.y=ot*.5*E+.5,u.push(z.x,z.y),v++}for(let j=0;j<s;j++){let Z=F+j,it=k+j;b===!0?f.push(it,it+1,Z):f.push(it+1,it,Z),D+=3}l.addGroup(p,D,b===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var lo=class extends kc{constructor(t){super(t),this.uuid=Vs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new kc().fromJSON(s))}return this}},yv={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=kd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,f,d,h,u;if(n&&(r=Tv(i,t,r,e)),i.length>80*e){o=l=i[0],c=f=i[1];for(let v=e;v<s;v+=e)d=i[v],h=i[v+1],d<o&&(o=d),h<c&&(c=h),d>l&&(l=d),h>f&&(f=h);u=Math.max(l-o,f-c),u=u!==0?32767/u:0}return ho(r,a,e,o,c,u,0),a}};function kd(i,t,e,n,s){let r,a;if(s===zv(i,t,e,n)>0)for(r=t;r<e;r+=n)a=hd(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=hd(r,i[r],i[r+1],a);return a&&Yc(a,a.next)&&(fo(a),a=a.next),a}function zr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Yc(e,e.next)||Ln(e.prev,e,e.next)===0)){if(fo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ho(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Iv(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?bv(i,n,s,r):Mv(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),fo(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Sv(zr(i),t,e),ho(i,t,e,n,s,r,2)):a===2&&wv(i,t,e,n,s,r):ho(zr(i),t,e,n,s,r,1);break}}}function Mv(i){let t=i.prev,e=i,n=i.next;if(Ln(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,f=s<r?s<a?s:a:r<a?r:a,d=o<c?o<l?o:l:c<l?c:l,h=s>r?s>a?s:a:r>a?r:a,u=o>c?o>l?o:l:c>l?c:l,v=n.next;for(;v!==t;){if(v.x>=f&&v.x<=h&&v.y>=d&&v.y<=u&&fa(s,o,r,c,a,l,v.x,v.y)&&Ln(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function bv(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ln(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,f=s.y,d=r.y,h=a.y,u=o<c?o<l?o:l:c<l?c:l,v=f<d?f<h?f:h:d<h?d:h,y=o>c?o>l?o:l:c>l?c:l,m=f>d?f>h?f:h:d>h?d:h,p=iu(u,v,t,e,n),I=iu(y,m,t,e,n),T=i.prevZ,b=i.nextZ;for(;T&&T.z>=p&&b&&b.z<=I;){if(T.x>=u&&T.x<=y&&T.y>=v&&T.y<=m&&T!==s&&T!==a&&fa(o,f,c,d,l,h,T.x,T.y)&&Ln(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=u&&b.x<=y&&b.y>=v&&b.y<=m&&b!==s&&b!==a&&fa(o,f,c,d,l,h,b.x,b.y)&&Ln(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=p;){if(T.x>=u&&T.x<=y&&T.y>=v&&T.y<=m&&T!==s&&T!==a&&fa(o,f,c,d,l,h,T.x,T.y)&&Ln(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=I;){if(b.x>=u&&b.x<=y&&b.y>=v&&b.y<=m&&b!==s&&b!==a&&fa(o,f,c,d,l,h,b.x,b.y)&&Ln(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Sv(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Yc(s,r)&&Od(s,n,n.next,r)&&uo(s,r)&&uo(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),fo(n),fo(n.next),n=i=r),n=n.next}while(n!==i);return zr(n)}function wv(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Dv(a,o)){let c=Bd(a,o);a=zr(a,a.next),c=zr(c,c.next),ho(a,t,e,n,s,r,0),ho(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Tv(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=kd(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Lv(l));for(s.sort(Ev),r=0;r<s.length;r++)e=Av(s[r],e);return e}function Ev(i,t){return i.x-t.x}function Av(i,t){let e=Cv(i,t);if(!e)return t;let n=Bd(e,i);return zr(n,n.next),zr(e,e.next)}function Cv(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let h=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=r&&h>n&&(n=h,s=e.x<e.next.x?e:e.next,h===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,f=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&fa(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),uo(e,i)&&(d<f||d===f&&(e.x>s.x||e.x===s.x&&Rv(s,e)))&&(s=e,f=d)),e=e.next;while(e!==o);return s}function Rv(i,t){return Ln(i.prev,i,t.prev)<0&&Ln(t.next,i,i.next)<0}function Iv(i,t,e,n){let s=i;do s.z===0&&(s.z=iu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Pv(s)}function Pv(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function iu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Lv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function fa(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Dv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Uv(i,t)&&(uo(i,t)&&uo(t,i)&&Nv(i,t)&&(Ln(i.prev,i,t.prev)||Ln(i,t.prev,t))||Yc(i,t)&&Ln(i.prev,i,i.next)>0&&Ln(t.prev,t,t.next)>0)}function Ln(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Yc(i,t){return i.x===t.x&&i.y===t.y}function Od(i,t,e,n){let s=oc(Ln(i,t,e)),r=oc(Ln(i,t,n)),a=oc(Ln(e,n,i)),o=oc(Ln(e,n,t));return!!(s!==r&&a!==o||s===0&&ac(i,e,t)||r===0&&ac(i,n,t)||a===0&&ac(e,i,n)||o===0&&ac(e,t,n))}function ac(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function oc(i){return i>0?1:i<0?-1:0}function Uv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Od(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function uo(i,t){return Ln(i.prev,i,i.next)<0?Ln(i,t,i.next)>=0&&Ln(i,i.prev,t)>=0:Ln(i,t,i.prev)<0||Ln(i,i.next,t)<0}function Nv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Bd(i,t){let e=new su(i.i,i.x,i.y),n=new su(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hd(i,t,e,n){let s=new su(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function su(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function zv(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var no=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ud(t),fd(n,t);let a=t.length;e.forEach(ud);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,fd(n,e[c]);let o=yv.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function ud(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function fd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Bc=class i extends Un{constructor(t=new lo([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new fn(s,3)),this.setAttribute("uv",new fn(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:u-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,I=e.UVGenerator!==void 0?e.UVGenerator:Fv,T,b=!1,F,z,M,D;p&&(T=p.getSpacedPoints(f),b=!0,h=!1,F=p.computeFrenetFrames(f,!1),z=new G,M=new G,D=new G),h||(m=0,u=0,v=0,y=0);let C=o.extractPoints(l),E=C.shape,k=C.holes;if(!no.isClockWise(E)){E=E.reverse();for(let W=0,Gt=k.length;W<Gt;W++){let U=k[W];no.isClockWise(U)&&(k[W]=U.reverse())}}let Z=no.triangulateShape(E,k),it=E;for(let W=0,Gt=k.length;W<Gt;W++){let U=k[W];E=E.concat(U)}function wt(W,Gt,U){return Gt||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(Gt,U)}let ot=E.length,Dt=Z.length;function tt(W,Gt,U){let st,et,ct,Q=W.x-Gt.x,Se=W.y-Gt.y,ie=U.x-W.x,R=U.y-W.y,w=Q*Q+Se*Se,V=Q*R-Se*ie;if(Math.abs(V)>Number.EPSILON){let nt=Math.sqrt(w),Mt=Math.sqrt(ie*ie+R*R),vt=Gt.x-Se/nt,fe=Gt.y+Q/nt,At=U.x-R/Mt,Xt=U.y+ie/Mt,Le=((At-vt)*R-(Xt-fe)*ie)/(Q*R-Se*ie);st=vt+Q*Le-W.x,et=fe+Se*Le-W.y;let zt=st*st+et*et;if(zt<=2)return new oe(st,et);ct=Math.sqrt(zt/2)}else{let nt=!1;Q>Number.EPSILON?ie>Number.EPSILON&&(nt=!0):Q<-Number.EPSILON?ie<-Number.EPSILON&&(nt=!0):Math.sign(Se)===Math.sign(R)&&(nt=!0),nt?(st=-Se,et=Q,ct=Math.sqrt(w)):(st=Q,et=Se,ct=Math.sqrt(w/2))}return new oe(st/ct,et/ct)}let Wt=[];for(let W=0,Gt=it.length,U=Gt-1,st=W+1;W<Gt;W++,U++,st++)U===Gt&&(U=0),st===Gt&&(st=0),Wt[W]=tt(it[W],it[U],it[st]);let ce=[],me,Pe=Wt.concat();for(let W=0,Gt=k.length;W<Gt;W++){let U=k[W];me=[];for(let st=0,et=U.length,ct=et-1,Q=st+1;st<et;st++,ct++,Q++)ct===et&&(ct=0),Q===et&&(Q=0),me[st]=tt(U[st],U[ct],U[Q]);ce.push(me),Pe=Pe.concat(me)}for(let W=0;W<m;W++){let Gt=W/m,U=u*Math.cos(Gt*Math.PI/2),st=v*Math.sin(Gt*Math.PI/2)+y;for(let et=0,ct=it.length;et<ct;et++){let Q=wt(it[et],Wt[et],st);Et(Q.x,Q.y,-U)}for(let et=0,ct=k.length;et<ct;et++){let Q=k[et];me=ce[et];for(let Se=0,ie=Q.length;Se<ie;Se++){let R=wt(Q[Se],me[Se],st);Et(R.x,R.y,-U)}}}let Ge=v+y;for(let W=0;W<ot;W++){let Gt=h?wt(E[W],Pe[W],Ge):E[W];b?(M.copy(F.normals[0]).multiplyScalar(Gt.x),z.copy(F.binormals[0]).multiplyScalar(Gt.y),D.copy(T[0]).add(M).add(z),Et(D.x,D.y,D.z)):Et(Gt.x,Gt.y,0)}for(let W=1;W<=f;W++)for(let Gt=0;Gt<ot;Gt++){let U=h?wt(E[Gt],Pe[Gt],Ge):E[Gt];b?(M.copy(F.normals[W]).multiplyScalar(U.x),z.copy(F.binormals[W]).multiplyScalar(U.y),D.copy(T[W]).add(M).add(z),Et(D.x,D.y,D.z)):Et(U.x,U.y,d/f*W)}for(let W=m-1;W>=0;W--){let Gt=W/m,U=u*Math.cos(Gt*Math.PI/2),st=v*Math.sin(Gt*Math.PI/2)+y;for(let et=0,ct=it.length;et<ct;et++){let Q=wt(it[et],Wt[et],st);Et(Q.x,Q.y,d+U)}for(let et=0,ct=k.length;et<ct;et++){let Q=k[et];me=ce[et];for(let Se=0,ie=Q.length;Se<ie;Se++){let R=wt(Q[Se],me[Se],st);b?Et(R.x,R.y+T[f-1].y,T[f-1].x+U):Et(R.x,R.y,d+U)}}}yt(),Lt();function yt(){let W=s.length/3;if(h){let Gt=0,U=ot*Gt;for(let st=0;st<Dt;st++){let et=Z[st];he(et[2]+U,et[1]+U,et[0]+U)}Gt=f+m*2,U=ot*Gt;for(let st=0;st<Dt;st++){let et=Z[st];he(et[0]+U,et[1]+U,et[2]+U)}}else{for(let Gt=0;Gt<Dt;Gt++){let U=Z[Gt];he(U[2],U[1],U[0])}for(let Gt=0;Gt<Dt;Gt++){let U=Z[Gt];he(U[0]+ot*f,U[1]+ot*f,U[2]+ot*f)}}n.addGroup(W,s.length/3-W,0)}function Lt(){let W=s.length/3,Gt=0;It(it,Gt),Gt+=it.length;for(let U=0,st=k.length;U<st;U++){let et=k[U];It(et,Gt),Gt+=et.length}n.addGroup(W,s.length/3-W,1)}function It(W,Gt){let U=W.length;for(;--U>=0;){let st=U,et=U-1;et<0&&(et=W.length-1);for(let ct=0,Q=f+m*2;ct<Q;ct++){let Se=ot*ct,ie=ot*(ct+1),R=Gt+st+Se,w=Gt+et+Se,V=Gt+et+ie,nt=Gt+st+ie;ne(R,w,V,nt)}}}function Et(W,Gt,U){c.push(W),c.push(Gt),c.push(U)}function he(W,Gt,U){Te(W),Te(Gt),Te(U);let st=s.length/3,et=I.generateTopUV(n,s,st-3,st-2,st-1);Ue(et[0]),Ue(et[1]),Ue(et[2])}function ne(W,Gt,U,st){Te(W),Te(Gt),Te(st),Te(Gt),Te(U),Te(st);let et=s.length/3,ct=I.generateSideWallUV(n,s,et-6,et-3,et-2,et-1);Ue(ct[0]),Ue(ct[1]),Ue(ct[3]),Ue(ct[1]),Ue(ct[2]),Ue(ct[3])}function Te(W){s.push(c[W*3+0]),s.push(c[W*3+1]),s.push(c[W*3+2])}function Ue(W){r.push(W.x),r.push(W.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return kv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Fc[s.type]().fromJSON(s)),new i(n,t.options)}},Fv={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],f=t[s*3+1];return[new oe(r,a),new oe(o,c),new oe(l,f)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],f=t[n*3+1],d=t[n*3+2],h=t[s*3],u=t[s*3+1],v=t[s*3+2],y=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-f)<Math.abs(a-l)?[new oe(a,1-c),new oe(l,1-d),new oe(h,1-v),new oe(y,1-p)]:[new oe(o,1-c),new oe(f,1-d),new oe(u,1-v),new oe(m,1-p)]}};function kv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var po=class i extends Un{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],f=[],d=t,h=(e-t)/s,u=new G,v=new oe;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let p=r+m/n*a;u.x=d*Math.cos(p),u.y=d*Math.sin(p),c.push(u.x,u.y,u.z),l.push(0,0,1),v.x=(u.x/e+1)/2,v.y=(u.y/e+1)/2,f.push(v.x,v.y)}d+=h}for(let y=0;y<s;y++){let m=y*(n+1);for(let p=0;p<n;p++){let I=p+m,T=I,b=I+n+1,F=I+n+2,z=I+1;o.push(T,b,z),o.push(b,F,z)}}this.setIndex(o),this.setAttribute("position",new fn(c,3)),this.setAttribute("normal",new fn(l,3)),this.setAttribute("uv",new fn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var os=class i extends Un{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,f=[],d=new G,h=new G,u=[],v=[],y=[],m=[];for(let p=0;p<=n;p++){let I=[],T=p/n,b=0;p===0&&a===0?b=.5/e:p===n&&c===Math.PI&&(b=-.5/e);for(let F=0;F<=e;F++){let z=F/e;d.x=-t*Math.cos(s+z*r)*Math.sin(a+T*o),d.y=t*Math.cos(a+T*o),d.z=t*Math.sin(s+z*r)*Math.sin(a+T*o),v.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),m.push(z+b,1-T),I.push(l++)}f.push(I)}for(let p=0;p<n;p++)for(let I=0;I<e;I++){let T=f[p][I+1],b=f[p][I],F=f[p+1][I],z=f[p+1][I+1];(p!==0||a>0)&&u.push(T,b,z),(p!==n-1||c<Math.PI)&&u.push(b,F,z)}this.setIndex(u),this.setAttribute("position",new fn(v,3)),this.setAttribute("normal",new fn(y,3)),this.setAttribute("uv",new fn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var dr=class i extends Un{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],f=new G,d=new G,h=new G;for(let u=0;u<=n;u++)for(let v=0;v<=s;v++){let y=v/s*r,m=u/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),h.subVectors(d,f).normalize(),c.push(h.x,h.y,h.z),l.push(v/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let v=1;v<=s;v++){let y=(s+1)*u+v-1,m=(s+1)*(u-1)+v-1,p=(s+1)*(u-1)+v,I=(s+1)*u+v;a.push(y,m,I),a.push(m,p,I)}this.setIndex(a),this.setAttribute("position",new fn(o,3)),this.setAttribute("normal",new fn(c,3)),this.setAttribute("uv",new fn(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Vc=class i extends Un{constructor(t=new Nc(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,c=new G,l=new oe,f=new G,d=[],h=[],u=[],v=[];y(),this.setIndex(v),this.setAttribute("position",new fn(d,3)),this.setAttribute("normal",new fn(h,3)),this.setAttribute("uv",new fn(u,2));function y(){for(let T=0;T<e;T++)m(T);m(r===!1?e:0),I(),p()}function m(T){f=t.getPointAt(T/e,f);let b=a.normals[T],F=a.binormals[T];for(let z=0;z<=s;z++){let M=z/s*Math.PI*2,D=Math.sin(M),C=-Math.cos(M);c.x=C*b.x+D*F.x,c.y=C*b.y+D*F.y,c.z=C*b.z+D*F.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=f.x+n*c.x,o.y=f.y+n*c.y,o.z=f.z+n*c.z,d.push(o.x,o.y,o.z)}}function p(){for(let T=1;T<=e;T++)for(let b=1;b<=s;b++){let F=(s+1)*(T-1)+(b-1),z=(s+1)*T+(b-1),M=(s+1)*T+b,D=(s+1)*(T-1)+b;v.push(F,z,D),v.push(z,M,D)}}function I(){for(let T=0;T<=e;T++)for(let b=0;b<=s;b++)l.x=T/e,l.y=b/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Fc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ws=class extends qs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ad,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function cc(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ov(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ta=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ru=class extends Ta{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cf,endingEnd:cf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case lf:r=t,o=2*e-n;break;case hf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case lf:a=t,c=2*n-e;break;case hf:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,f=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,u=this._weightNext,v=(n-e)/(s-e),y=v*v,m=y*v,p=-h*m+2*h*y-h*v,I=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*v+1,T=(-1-u)*m+(1.5+u)*y+.5*v,b=u*m-u*y;for(let F=0;F!==o;++F)r[F]=p*a[f+F]+I*a[l+F]+T*a[c+F]+b*a[d+F];return r}},au=class extends Ta{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=(n-e)/(s-e),d=1-f;for(let h=0;h!==o;++h)r[h]=a[l+h]*d+a[c+h]*f;return r}},ou=class extends Ta{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},cs=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cc(e,this.TimeBufferType),this.values=cc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:cc(t.times,Array),values:cc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ou(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new au(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ru(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case pc:e=this.InterpolantFactoryMethodDiscrete;break;case Ph:e=this.InterpolantFactoryMethodLinear;break;case dl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pc;case this.InterpolantFactoryMethodLinear:return Ph;case this.InterpolantFactoryMethodSmooth:return dl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Ov(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===dl,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],f=t[o+1];if(l!==f&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,h=d-n,u=d+n;for(let v=0;v!==n;++v){let y=e[d+v];if(y!==e[h+v]||y!==e[u+v]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let u=0;u!==n;++u)e[h+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};cs.prototype.TimeBufferType=Float32Array;cs.prototype.ValueBufferType=Float32Array;cs.prototype.DefaultInterpolation=Ph;var Fr=class extends cs{constructor(t,e,n){super(t,e,n)}};Fr.prototype.ValueTypeName="bool";Fr.prototype.ValueBufferType=Array;Fr.prototype.DefaultInterpolation=pc;Fr.prototype.InterpolantFactoryMethodLinear=void 0;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var cu=class extends cs{};cu.prototype.ValueTypeName="color";var lu=class extends cs{};lu.prototype.ValueTypeName="number";var hu=class extends Ta{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let f=l+o;l!==f;l+=4)kn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Hc=class extends cs{InterpolantFactoryMethodLinear(t){return new hu(this.times,this.values,this.getValueSize(),t)}};Hc.prototype.ValueTypeName="quaternion";Hc.prototype.InterpolantFactoryMethodSmooth=void 0;var kr=class extends cs{constructor(t,e,n){super(t,e,n)}};kr.prototype.ValueTypeName="string";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=pc;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;var uu=class extends cs{};uu.prototype.ValueTypeName="vector";var fu=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return l.push(f,d),this},this.removeHandler=function(f){let d=l.indexOf(f);return d!==-1&&l.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=l.length;d<h;d+=2){let u=l[d],v=l[d+1];if(u.global&&(u.lastIndex=0),u.test(f))return v}return null}}},Bv=new fu,du=class{constructor(t){this.manager=t!==void 0?t:Bv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};du.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gc=class extends Bn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ea=class extends Gc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ql=new gn,dd=new G,pd=new G,pu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new gn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ro,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new zn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;dd.setFromMatrixPosition(t.matrixWorld),e.position.copy(dd),pd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pd),e.updateMatrixWorld(),ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ql)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var mu=class extends pu{constructor(){super(new Tc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Aa=class extends Gc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.target=new Bn,this.shadow=new mu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Eu="\\[\\]\\.:\\/",Vv=new RegExp("["+Eu+"]","g"),Au="[^"+Eu+"]",Hv="[^"+Eu.replace("\\.","")+"]",Gv=/((?:WC+[\/:])*)/.source.replace("WC",Au),Wv=/(WCOD+)?/.source.replace("WCOD",Hv),Xv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Au),qv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Au),Yv=new RegExp("^"+Gv+Wv+Xv+qv+"$"),Zv=["material","materials","bones","map"],gu=class{constructor(t,e,n){let s=n||Tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Tn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vv,"")}static parseTrackName(t){let e=Yv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tn.Composite=gu;Tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tn.prototype.GetterByBindingType=[Tn.prototype._getValue_direct,Tn.prototype._getValue_array,Tn.prototype._getValue_arrayElement,Tn.prototype._getValue_toArray];Tn.prototype.SetterByBindingTypeAndVersioning=[[Tn.prototype._setValue_direct,Tn.prototype._setValue_direct_setNeedsUpdate,Tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_array,Tn.prototype._setValue_array_setNeedsUpdate,Tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_arrayElement,Tn.prototype._setValue_arrayElement_setNeedsUpdate,Tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_fromArray,Tn.prototype._setValue_fromArray_setNeedsUpdate,Tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var S_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Kc=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Vn="#ff2f9a",Ki="#19d3ff",si="#ffc21e",Es="#ff2a1e",pr="#3dff7a",Kv="#9a4dff",Ru={stolper:["Stolpergasse","Renn ins Ziel. H\xE4mmer, Balken und L\xF6cher sind gegen dich.",90,0],fass:["Fasslawine","Rauf auf den H\xFCgel. Was runterkommt, hat Vorfahrt.",90,0],tuer:["Falsche T\xFCren","Manche T\xFCren sind Karton, manche Beton. Finde den Weg.",90,0],boden:["Wackelboden","Jede Platte bricht unter dir weg. Bleib in Bewegung, bleib oben.",60,1],dreh:["Todes\xADkarussell","Spring \xFCber die Balken und weich den Ambossen aus.",60,1],flut:["Finale: Bierflut","Das Bier steigt. Klettere zum goldenen Humpen, sonst ers\xE4ufst du.",100,0],schub:["Eisrinne","Auf dem Bauch ins Tal. Lenken hilft, bremsen nicht.",90,0],sumo:["Schubsring","Der Ring wird kleiner, die Kugeln nicht. Schubs alle runter und bleib oben.",60,1]};function Yd(i,t){let e=Kc(t),n={type:i,seed:t,pl:[],ob:[],mg:[],way:[],limit:Ru[i][2],surv:!!Ru[i][3],fin:null,flood:null,floor:-9,av:[],pr:[]},s=4,r=0,a=(h,u,v,y,m,p={})=>{let I={x:h,y:u,z:v,w:y,d:m,h:p.h||1,ox:0,oy:0,oz:0,dx:0,dz:0,on:!0,...p};return n.pl.push(I),I},o=(h,u,v={})=>{s-=v.gap||0,r+=v.up||0;let y=a(v.x||0,r,s-h/2,u,h,v);return s-=h,v.ramp&&(r+=v.ramp),v.noway||n.way.push(y),y},c=(h,u,v,y=1)=>n.mg.push({x:h,y:u,z:v,v:y,got:!1}),l=(h=7,u=5,v={})=>o(u,h,{cp:!0,c:"#2a2450",e:Ki,...v}),f={hammer(h=3){let u=h*6.5+2,v=o(u,6.4,{e:Vn});for(let y=0;y<h;y++){let m=v.z+u/2-4-y*6.5;n.ob.push({k:"ham",x:0,y:r,z:m,len:5.2,A:1.05,w:1.7+e()*.7,ph:e()*6}),y<h-1&&e()<.75&&c((e()-.5)*4.4,r+.9,m-3.2)}},bars(){let u=o(19,8,{e:si});for(let v of[0,1])n.ob.push({k:"bar",x:0,y:r+.55,z:u.z+4.7-v*9.4,L:3.9,n:2,w:(e()<.5?-1:1)*(1.35+e()*.45),ph:e()*6});c(-3.1,r+.9,u.z+4.7),c(3.1,r+.9,u.z-4.7)},movers(){for(let u=0;u<4;u++)o(3.4,3.6,{gap:u?1.7:1.5,e:Ki,mv:{a:1.9,w:.9+e()*.4,ph:e()*6}});let h=n.pl[n.pl.length-2];c(0,r+1.9,h.z,2),s-=1.5},steps(){let h=0;for(let u=0;u<5;u++)h=Math.max(-2.4,Math.min(2.4,h+(e()<.5?-1:1)*(1+e()*1.1))),o(2.7,2.9,{gap:1.7,x:h,e:Kv}),(u===1||u===3)&&c(h,r+.9,s+1.35);s-=1.6},narrow(){for(let u of[-1,1])a(u*1.9,r,s-13/2,1.5,13,{e:u<0?Vn:si});n.way.push({x:-1.9,y:r,z:s-2,w:1.5,d:3,ox:0,oz:0},{x:-1.9,y:r,z:s-13+1,w:1.5,d:3,ox:0,oz:0}),n.ob.push({k:"ham",x:1.9,y:r,z:s-13/2,len:5.2,A:1.1,w:2,ph:e()*6}),c(1.9,r+.9,s-13/2-2.5,2),s-=13},barrels(h=24,u=5,v=3){let y=o(h,7.6,{ramp:u,e:si});for(let m=0;m<v;m++)for(let p of[0,.5])n.ob.push({k:"fass",x:(m-(v-1)/2)*(7/v),z0:y.z-h/2-1,z1:y.z+h/2+1,y0:r,y1:r-u,per:7.4+e()*1.4,ph:p*8+e()*2});for(let m=0;m<2;m++){let p=.35+m*.35;c((e()-.5)*5,r-u+u*p+.95,y.z+h/2-h*p)}},doors(h=2){let u=h*8+2,v=o(u,8.4,{e:pr});for(let y=0;y<h;y++){let m=v.z+u/2-5-y*8,p=4,I=new Set([Math.floor(e()*p)]);e()<.45&&I.add(Math.floor(e()*p));for(let T=0;T<p;T++)n.ob.push({k:"tuer",x:(T-1.5)*2.1,y:r,z:m,w:2,h:2.6,soft:I.has(T),open:0});(y<h-1||e()<.5)&&c(([...I][0]-1.5)*-2.1,r+.9,m-3)}},anvils(h=3){let u=h*4+2,v=o(u,6.6,{e:Es});for(let y=0;y<h;y++)n.ob.push({k:"amb",x:(e()-.5)*3.6,y:r,z:v.z+u/2-3-y*4,per:2.6+e(),ph:e()*3,rad:1.35});c(0,r+.9,v.z)}},d=h=>{h=[...h];for(let u=h.length;u>1;){let v=Math.floor(e()*u--);[h[u],h[v]]=[h[v],h[u]]}return h};if(i==="stolper"){l(8,9);for(let h of d(["hammer","bars","movers","steps","narrow","anvils"]))f[h](),l()}if(i==="fass"&&(l(8,9),f.barrels(24,5),l(7.6),f.anvils(3),l(7.6),f.barrels(28,7,3),l(7.6),f.barrels(20,6,3),l(7.6)),i==="tuer"&&(l(8.4,9),f.doors(3),l(8.4),f[e()<.5?"hammer":"bars"](),l(8.4),f.doors(3),l(8.4),f.steps(),l(8.4),f.doors(2),l(8.4)),i==="flut"){l(8,8);let h=(u,v)=>{for(let y=0;y<u;y++){let m=(y%2?-1:1)*(1+e()*.9);o(3,3.2,{gap:1.1,up:v,x:m,e:[Vn,si,Ki][y%3]}),y%2&&c(m,r+.9,s+1.5)}};h(5,1.15),l(7,5,{gap:.9,up:.9}),f.barrels(18,5,3),l(7);for(let u=0;u<4;u++)o(3.2,3.4,{gap:1.5,up:.9,e:Ki,mv:{a:1.7,w:1,ph:e()*6}});l(7,5,{gap:1.2,up:.5}),f.hammer(2),l(7,4),h(5,1.2),n.flood={y0:-5,v:.42,d:7}}if(i==="schub"){l(8,9);let h=300+e()*30,u=s,v=3.6+e()*1.6,y=.085+e()*.012,m=1.5+e(),p=.15+e()*.03,I=e()*6,T=e()<.5?-1:1,b=[];for(let M=62+e()*14;M<h-45;M+=66+e()*18)b.push(M);let F=n.rin={ice:1,rin:1,z0:u,L:h,hw:3.7,KI:b,cx:M=>{let D=Math.min(1,M/30,(h-M)/30);return D<=0?0:D*D*(3-2*D)*(T*v*Math.sin(M*y)+m*Math.sin(M*p+I))},by:M=>-(.165*M+.45*Math.sin(M*.09+I)-.45*Math.sin(I)),cy:M=>{let D=F.by(M);for(let C of b)M>C-6&&M<=C&&(D+=1.55*((M-C+6)/6)**2);return D},wall:M=>(M=Math.max(0,Math.abs(M)-.35)/.65,1.5*M*M)},z=(M,D,C,E)=>({x:F.cx(M)+D*F.hw,y:F.cy(M)+F.wall(D)+C,z:u-M,...E});for(let M=34+e()*6;M<h-22;M+=19+e()*9)b.some(D=>M>D-12&&M<D+17)||n.ob.push({k:"pf",...z(M,(e()-.5)*1.15,0)});for(let M=0;M<5;M++)n.ob.push({k:"fass",rin:1,sp:5+e()*1.2,ph:M*h/5+e()*20,sw:e()*6});for(let M of b){let D=z(M+4.5,0,0);n.mg.push({x:D.x,y:D.y+2.5,z:D.z,v:2,got:!1})}for(let M=24;M<h-12;M+=30+e()*8)if(!b.some(D=>Math.abs(M-D-3)<9)){let D=z(M,(e()-.5)*1.3,.85);n.mg.push({x:D.x,y:D.y,z:D.z,v:1,got:!1})}s=u-h,r=F.cy(h),l(9,14)}if(n.surv){if(n.start=[0,0,3],i==="boden")for(let[h,u]of[[0,7],[-5,7],[-10,6]])for(let v=0;v<u;v++)for(let y=0;y<u;y++)a((v-3)*2.3,h,(y-3)*2.3-1,2.2,2.2,{h:.5,tile:0,e:h<-6?si:h?Ki:Vn,c:h<-6?"#4a3410":h?"#15304a":"#3a1640"});else if(i==="sumo"){n.disc={r:8.6,r0:8.6,y:0,x:0,z:-1,sumo:1,tx:0,tz:0,wx:.5+e()*.2,wz:.42+e()*.2,p1:e()*6,p2:e()*6},n.ku=[];let h=6;for(;h<59;)n.ku.push({t:h,a:e()*6.2832,off:(e()-.5)*1.3,v:6.5+h*.05+e()*2,r:.95}),h+=Math.max(1.5,4.4-h*.045)*(.8+e()*.4)}else n.disc={r:9.2,y:0,x:0,z:-1},n.ob.push({k:"bar",x:0,y:.55,z:-1,L:9,n:2,w:1,ph:.4,acc:.028,main:1},{k:"bar",x:0,y:.55,z:-1,L:9,n:1,w:-.62,ph:2,acc:.016,from:16});for(let h=0;h<9;h++){let u=e()*6.28,v=i==="sumo"?e()*Math.max(1.5,6.5-h*.7):2+e()*4.8;n.mg.push({x:Math.cos(u)*v,y:.9,z:-1+Math.sin(u)*v,v:h%4===3?2:1,got:!1,at:3+h*6,end:3+h*6+9})}if(i==="dreh")for(let h=0;h<34;h++){let u=e()*6.28,v=1.5+e()*6.5;n.av.push({x:Math.cos(u)*v,z:-1+Math.sin(u)*v,t:7+h*(1.7-h*.012),y:0,rad:1.3,me:e()<.4})}n.floor=i==="boden"?-17:-8}else n.start=[0,0,2],n.fin=s+3.2,n.end=[0,r,s+2],n.len=2-n.fin;{let h=Kc(t^1540483477),u=(v,y,m,p,I=h()*6)=>n.pr.push({k:v,x:y,y:m+Pa[v].h/2,z:p,vx:0,vy:0,vz:0,wx:0,wy:0,wz:0,q:new kn().setFromAxisAngle(new G(0,1,0),I),on:!0,s:1});if(n.fin!==null){n.pl.filter(y=>y.cp).forEach((y,m)=>{let p=h()<.5?-1:1,I=p*(y.w/2-.75),T=y.z+(m?0:-1.5);m%2===0?(u("kiste",I,y.y,T,.2),u("kiste",I-p*.75,y.y,T+.15,-.15),u("kiste",I-p*.35,y.y+.62,T,.1)):(u("fassl",I,y.y,T),u("fassl",I-p*.8,y.y,T-.5));for(let b=0;b<3;b++)u("flasche",-p*(y.w/2-.6-b*.42),y.y,T+(h()-.5)*1.2)});for(let y of n.pl)if(!y.cp&&!y.mv&&!y.ramp&&y.d>9)for(let m=0;m<4;m++)u(m%2?"flasche":"fassl",(h()<.5?-1:1)*(y.w/2-.45),y.y,y.z+(h()-.5)*(y.d-3))}else if(n.disc)for(let v=0;v<8;v++){let y=v*.785+h()*.3,m=i==="sumo"?7:8;u(["fassl","flasche","kiste"][v%3],Math.cos(y)*m,0,-1+Math.sin(y)*m)}}return n}var Pa={kiste:{h:.62,r:.34,m:.7,e:.25},flasche:{h:.72,r:.13,m:.22,e:.42},fassl:{h:.7,r:.25,m:.45,e:.4}},Lu=(i,t,e)=>i.y+(i.tx||0)*(t-i.x)+(i.tz||0)*(e-i.z),ls=(i,t,e,n)=>{let s=null,r=-1e9;for(let o of i.pl){if(!o.on)continue;let c=t-o.x-o.ox,l=e-o.z-o.oz;if(Math.abs(c)>o.w/2+.22||Math.abs(l)>o.d/2+.22)continue;let f=o.y+o.oy+(o.ramp?o.ramp*Math.max(0,Math.min(1,.5-l/o.d)):0);f<=n&&f>r&&(r=f,s=o)}if(i.disc){let o=Math.hypot(t-i.disc.x,e-i.disc.z),c=Lu(i.disc,t,e);o<i.disc.r+.2&&c<=n&&c>r&&(r=c,s=i.disc)}let a=i.rin;if(a){let o=a.z0-e;if(o>-.2&&o<a.L+.2){let c=(t-a.cx(o))/a.hw;if(Math.abs(c)<1.06){let l=a.cy(o)+a.wall(c);l<=n&&l>r&&(r=l,s=a)}}}return s&&{p:s,y:r}},Zd=(i,t=0)=>({x:i.start[0]+[0,-1.6,1.6,-3,3,-.8,.8][t%7],y:i.start[1],z:i.start[2]+(t>4?1.4:0),vx:0,vy:0,vz:0,yaw:Math.PI,on:!0,co:0,stun:0,stT:0,gu:0,dive:0,slide:0,gv:0,yo:0,inv:0,sq:0,sv:0,sips:0,cp:null,dead:0,out:!1,fin:0,lives:i.surv?2:99,best:0,ev:[]}),vo=i=>{let t=Math.sin(i*127.1)*43758.5453;return t-Math.floor(t)},Hd=(i,t)=>{let e=Math.floor(i/2.4),n=i/2.4-e,s=vo(e+Math.floor(t*97));return(s<.35?.05:.12+s*.3)*4*n*(1-n)};function Iu(i,t,e){i.t=t;for(let n of i.pl){if(n.mv){let s=Math.sin(t*n.mv.w+n.mv.ph)*n.mv.a;n.dx=e?s-n.ox:0,n.ox=s,n.vx=Math.cos(t*n.mv.w+n.mv.ph)*n.mv.a*n.mv.w}n.tile>0&&(n.tile-=e,n.kx===void 0&&(n.kx=vo(n.x+n.z*3)*1.6-.8,n.kz=vo(n.z-n.x*7)*1.6-.8),n.ti=n.tile<.3?.05+(.3-n.tile)*.85:.05*Math.abs(Math.sin(t*26+n.x)),n.oy=n.tile<.25?-(.25-n.tile)*1.2:Math.sin(t*60+n.x)*.03,n.tile<=0&&(n.on=!1,n.fall=.001)),n.fall&&(n.fall+=e,n.ti+=e*(1.2+n.fall*3.4),n.oy-=e*26*n.fall)}if(i.type==="boden"&&t>8&&(i.dk=(i.dk||0)-e,i.dk<=0)){i.dk=Math.max(.16,.8-t*.011),i.ord=i.ord||(()=>{let s=Kc(i.seed+5),r=i.pl.map((a,o)=>o);for(let a=r.length;a>1;){let o=Math.floor(s()*a--);[r[a],r[o]]=[r[o],r[a]]}return r})();let n=i.pl[i.ord.pop()];n&&n.on&&!n.tile&&(n.tile=.9)}for(let n of i.ob){if(n.k==="bar"){let s=!n.from||t>n.from;n.live=s;let r=n.w+Math.sign(n.w)*(n.acc||0)*t;n.cw=r,n.a=(n.a??n.ph)+(s?r*e:0),n.rise=s?Math.min(1,(t-(n.from||-9))/1.2):0}if(n.k==="ham"){let s=t*n.w+n.ph;n.a=Math.sin(s)*n.A,n.da=Math.cos(s);let r=s/Math.PI-.5,a=Math.floor(r),o=(r-a)*Math.PI/n.w;n.lag=(a%2?-1:1)*.3*Math.exp(-2.6*o)*Math.sin(8.5*o)-.1*n.da}if(n.k==="fass"){let s=(t+n.ph)%n.per/n.per;if(n.rin){let r=i.rin,a=(t*n.sp+n.ph)%r.L,o=l=>r.cx(l)+Math.sin(l*.13+n.sw)*1.5,c=o(a);n.cz=r.z0-a,n.vz=-n.sp,n.vx=(o(a+.1)-c)*10*n.sp,n.x=c,n.h=Hd(a,n.sw),n.cy=r.cy(a)+r.wall((c-r.cx(a))/r.hw)+.7+n.h,n.sc=Math.min(1,a/4,(r.L-a)/4),n.rl=-a/.7}else{let r=s*(.62+.38*s),a=n.z1-n.z0,o=Math.abs(a)*r;n.cz=n.z0+a*r,n.vz=a*(.62+.76*s)/n.per,n.vx=0,n.h=Hd(o,n.ph),n.cy=n.y0+(n.y1-n.y0)*r+.7+n.h,n.sc=Math.min(1,s*14,(1-s)*14),n.rl=o/.7}(n.kh||n.kv)&&(n.kv-=25*e,n.kh=Math.max(0,(n.kh||0)+n.kv*e),n.kh||(n.kv=n.kv<-2?-n.kv*.4:0))}n.k==="amb"&&(n.f=Gd((t+n.ph)%n.per/n.per)),n.k==="tuer"&&(n.sh&&(n.sh=Math.max(0,n.sh-e*2.5)),n.open&&(n.open+=e,n.ha===void 0&&(n.ha=0,n.hv=n.hv||12),n.hv+=(-9*(n.ha-1.45)-1.5*n.hv)*e,n.ha+=n.hv*e,n.ha>2.5&&(n.ha=2.5,n.hv*=-.45)))}if(i.disc&&i.disc.sumo){let n=i.disc,s=Math.min(1,t/20)*(.05+t*.0011);n.tx=Math.sin(t*n.wx+n.p1)*s,n.tz=Math.sin(t*n.wz+n.p2)*s,n.sh=0,n.r=n.r0;for(let[r,a]of[11,22,33,44].entries())if(t>a)n.r=n.r0-(r+1)*1.35;else if(t>a-2.6){n.sh=1-(a-t)/2.6;break}for(let r of i.ku){let a=t-r.t;if(r.on=a>-1.5&&a<5,!r.on)continue;let o=Math.cos(r.a),c=Math.sin(r.a),l=(a-0)*r.v-11,f=r.off*n.r*.75;r.dx=o,r.dz=c,r.x=n.x+o*l-c*f,r.z=n.z+c*l+o*f;let d=Math.hypot(r.x-n.x,r.z-n.z),h=Lu(n,r.x,r.z)+r.r;d<n.r+.3&&!r.fa?r.y=h:l>0?(r.fa=(r.fa||0)+e,r.y-=r.fa*25*e):r.y=h+Math.max(0,d-n.r)*.55,r.live=a>0&&!r.fa}}for(let n of i.av)n.f=t<n.t-1.3||t>n.t+1.1?null:Gd(.35+(t-(n.t-1.3))/2.4*.65);i.flood&&(i.flood.y=i.flood.y0+Math.max(0,t-i.flood.d)*i.flood.v)}var Gd=i=>i<.35?{h:9,w:0}:i<.7?{h:9-(i>.6?(i-.6)*10:0),w:(i-.35)/.35}:i<.77?{h:8*(1-(i-.7)/.07),w:1,hot:1}:{h:0,w:0,rest:i>.95?1-(i-.95)*20:1,hit:i<.83},hi=(i,t,e)=>i<t?t:i>e?e:i,Jv=6.5,$v=9.5,La=(i,t,e,n,s)=>{i.vx=t,i.vy=e,i.vz=n,i.y+=.05,i.on=!1,i.stun=s?.85:.55,i.stT=0,i.gu=i.dive=i.slide=0,i.inv=1.3,i.spin=1,i.kn=(i.kn||0)+1},Zc=(i,t,e,n,s,r,a,o=0,c=0)=>{let l=n-(i.vx*t+i.vz*e);if(l<=0)return 0;let f=hi((1+r)*l*s/(1+s),5.5,15);return{r:l,vx:i.vx*.35+t*f+o,vz:i.vz*.35+e*f+c,vy:hi(a+l*.16,3,7.5)}};function Kd(i,t,e,n){let s=i.t,r=t.ev;if(t.out)return;if(t.inv=Math.max(0,t.inv-n),t.sv+=(-340*t.sq-19*t.sv)*n,t.sq=hi(t.sq+t.sv*n,-.32,.62),t.yo*=Math.pow(1e-6,n),t.dead){if(t.dead+=n,t.dead>.75){if(t.lives<=0||i.flood&&(t.cp?t.cp.y:0)<i.flood.y+.4){t.out=!0,r.push("out");return}let M=t.cp;if(t.x=M?M.x+(Math.random()-.5)*2:0,t.z=M?M.z:i.surv?-1:i.start[2],t.y=(M?M.y:0)+4,i.type==="boden"){let D=i.pl.filter(E=>E.on&&!E.tile&&E.y>-1),C=D[Math.floor(Math.random()*D.length)]||i.pl.find(E=>E.on);C&&(t.x=C.x,t.z=C.z,t.y=C.y+4)}t.vx=t.vz=t.vy=t.dead=t.stun=t.gu=t.dive=t.slide=t.gv=t.sq=t.sv=t.yo=0,t.gd=null,t.inv=1.8,t.on=!1}return}t.fin&&(t.vx*=.9,t.vz*=.9,e={x:0,z:0,j:t.on&&Math.sin(s*3)>.6,d:!1});let a=e.j&&!t.pj;t.pj=e.j;let o=t.on?t.gd:null,c=!!(o&&o.ice),l=o&&o.ramp?o.ramp/o.d:0,f=t.stun>0;t.gu=Math.max(0,t.gu-n);let d=Math.hypot(e.x,e.z),h=d>1?1/d:1,u=e.x*h,v=e.z*h;if(d=Math.min(1,d),f){if(t.stun-=n,t.stT+=n,t.on&&!c){let M=Math.hypot(t.vx,t.vz),D=Math.max(0,M-12*n)/(M||1);t.vx*=D,t.vz*=D}t.stun<=0&&(t.stT<(i.rin?.9:1.5)&&(!t.on||Math.hypot(t.vx,t.vz)>2.6)?t.stun=.02:(t.stun=0,f=!1,t.gu=.32,t.inv=Math.max(t.inv,.75),r.push("up")))}else if(c){t.slide=0,t.vx+=u*17*n,t.vz+=v*(v>0?4:2.6)*n;let M=Math.hypot(t.vx,t.vz),D=1-Math.min(.5,.031*M*n);t.vx*=D,t.vz*=D,t.vx*=1-.5*n}else if(t.slide>0){t.slide-=n;let M=Math.hypot(t.vx,t.vz),D=Math.max(0,M-8*n)/(M||1);t.vx=t.vx*D+u*5*n,t.vz=t.vz*D+v*5*n,(t.slide<=0||M<1.2)&&(t.slide=0,t.gu=.2)}else if(!t.dive||t.on){let M=Jv*(t.gu>0?.35:1)*(1+hi(v*l*.6,-.2,.15)),D=u*M-t.vx,C=v*M-t.vz,E=Math.hypot(D,C),k=Math.hypot(t.vx,t.vz),j=t.vx*u+t.vz*v<0,Z=o&&o.sumo?.55:1,it=(t.on?d<.12?27:j?46:k>M+.6?16:31:d<.12?2.5:j?23:k>M+.6?6:18)*Z,wt=E?Math.min(1,it*n/E):0;t.vx+=D*wt,t.vz+=C*wt}else t.vx+=u*4*n,t.vz+=v*4*n;if(t.on&&o){if(l&&(t.vz+=25*l*(f||t.slide>0?.9:.3)*n),c){let D=(C,E)=>{let k=o.z0-E;return o.by(k)+o.wall((C-o.cx(k))/o.hw)};t.vx-=25*.8*hi((D(t.x+.15,t.z)-D(t.x-.15,t.z))/(2*.15),-1.3,1.3)*n,t.vz-=25*hi((D(t.x,t.z+.15)-D(t.x,t.z-.15))/(2*.15),-.6,.6)*n}o.sumo&&(t.vx-=25*o.tx*n,t.vz-=25*o.tz*n),o.ti&&o.tile>0&&(t.vx-=o.kz*o.ti*24*n,t.vz+=o.kx*o.ti*24*n)}if(!f)if(d>.15&&!t.dive){let M=Math.atan2(c?t.vx+u*4:t.vx*.4+u*4,c?t.vz:t.vz*.4+v*4)-t.yaw;M=Math.atan2(Math.sin(M),Math.cos(M)),t.lean=M,t.yaw+=M*Math.min(1,n*(t.on?15:7))}else t.lean=0;if(t.co=t.on?.12:t.co-n,t.jb=a?.15:(t.jb||0)-n,e.j&&e.d===!1&&(t.jb=.05),t.jb>0&&t.co>0&&!f&&t.gu<.12&&!(t.slide>.38))t.vy=$v+hi(t.gv,0,4)*.6,o&&o.mv&&(t.vx+=o.vx),t.on=!1,t.co=0,t.jb=0,t.cut=!0,t.slide=t.dive=0,t.sv=-5,r.push("jump");else if(a&&!t.on&&t.co<=0&&!f&&!t.dive&&e.d!==!1){let M=ls(i,t.x+t.vx*.1,t.z+t.vz*.1,t.y+.2);if(!(M&&t.vy<0&&t.y-M.y<.75)){let D=d>.2?Math.atan2(u,v):t.yaw,C=Math.sin(D),E=Math.cos(D),k=Math.min(10.5,Math.max(4.6,t.vx*C+t.vz*E)+3.6);t.vx=C*k,t.vz=E*k,t.vy=Math.max(0,t.vy)*.3+3.5,t.yaw=D,t.dive=1,t.cut=!1,t.jb=0,t.sv=-4,r.push("dive")}}t.cut&&t.vy<=0&&(t.cut=!1),t.cut&&e.h===!1&&t.vy<8.4&&(t.vy*=.45,t.cut=!1),t.vy=Math.max(-26,t.vy-(t.vy>0?25:f?26:30)*n);let y=t.y;t.x+=t.vx*n,t.z+=t.vz*n,t.y+=t.vy*n;for(let M of i.pl){if(!M.on||M.ramp)continue;let D=M.y+M.oy;if(t.y>D-.38||t.y+1.2<D-M.h)continue;let C=t.x-M.x-M.ox,E=t.z-M.z-M.oz,k=!f&&D-t.y<1.05?.44:.3,j=M.w/2+k-Math.abs(C),Z=M.d/2+k-Math.abs(E);if(j<=0||Z<=0)continue;let it=j<Z,wt=Math.sign(it?C:E)||1,ot=(it?t.vx:t.vz)*wt,Dt=(it?u:v)*wt;if(!f&&!t.fin&&D-t.y<1.05&&Dt<-.25&&t.vy<5&&(t.cl||(r.push("climb"),t.sv=3),t.cl=.12,t.vy=Math.max(t.vy,5.6),t.dive=0),it?t.x+=wt*Math.max(0,j-k+.3):t.z+=wt*Math.max(0,Z-k+.3),(it?j:Z)>k-.3&&ot<0){let tt=f?-.5:t.dive&&ot<-6?-.35:0;tt&&ot<-4&&r.push("thud"),it?t.vx*=tt:t.vz*=tt,t.dive&&ot<-6&&(La(t,t.vx,2.5,t.vz),f=!0)}}t.cl=Math.max(0,(t.cl||0)-n);let m=ls(i,t.x,t.z,Math.max(y,t.y)+.38),p=t.on,I=p&&t.vy<=.01&&t.vy>-3?o&&o.rin?.07:.3:0;if(t.on=!1,m&&t.vy<=Math.max(0,(o===m.p,0))&&t.y<=m.y+I){let M=m.p,D=t.vy;if(p&&M===o){let C=(m.y-t.gy)/n;Math.abs(m.y-t.gy)<.3&&(t.gv+=(C-t.gv)*.5)}else t.gv=0;if(f&&D<-3.5&&!p?(t.y=m.y,t.vy=-D*.4,t.vx*=.72,t.vz*=.72,t.sv=-D*.25,r.push("thud")):((p||D>-12)&&(t.yo=hi(t.yo-(m.y-t.y>.12?m.y-t.y:0),-.5,0)),p||(D<-4&&(t.sv+=hi(-D*.55,2,9),r.push(D<-15?"landh":"land"),D<-15&&!f&&(t.vx*=.6,t.vz*=.6)),M.mv&&(t.vx-=M.vx),t.dive&&!f&&(t.dive=0,t.slide=.55,r.push("slide"))),t.y=m.y,t.vy=0,t.on=!0,M.mv&&(t.x+=M.dx)),t.gy=m.y,t.gd=M,M.tile===0&&(M.tile=.55,M.kx=hi((t.z-M.z)/1.1,-1,1),M.kz=-hi((t.x-M.x)/1.1,-1,1),r.push("tile")),M.cp&&(!t.cp||M.z<t.cp.z-1)&&(t.cp={x:M.x,y:M.y,z:M.z},!i.surv&&M!==i.pl[0]&&r.push("cp")),M.rin){let C=Math.floor((M.z0-t.z)/40);if(C>0&&C>(t.cn||0)){t.cn=C;let E=M.KI.some(k=>C*40>k-9&&C*40<k+9)?C*40+12:C*40;t.cp={x:M.cx(E),y:M.cy(E),z:M.z0-E},r.push("cp")}}}else p&&o&&(o.mv&&t.vy<=0&&(t.vx+=o.vx),t.vy<=.01&&(t.vy=hi(t.gv,-7,8.5)),t.gd=null);let T=()=>!(t.inv>0||t.stun>0),b=(M,D,C)=>{La(t,M.vx,M.vy,M.vz,D),C&&(C.kick=1),r.push(D?"squash":"hit")};for(let M of i.ob){if(M.k==="bar"&&M.live&&M.rise>=1)for(let D=0;D<M.n;D++){let C=M.a+D*6.2832/M.n,E=Math.cos(C),k=-Math.sin(C),j=t.x-M.x,Z=t.z-M.z,it=hi(j*E+Z*k,.4,M.L);if(Math.hypot(j-E*it,Z-k*it)<.62&&t.y<M.y+.2&&t.y+1.3>M.y-.3&&T()){let wt=M.cw*it,ot=Math.sign(M.cw),Dt=Zc(t,-Math.sin(C)*ot,-Math.cos(C)*ot,Math.abs(wt),2,.3,3.8,-E*1.2,-k*1.2);Dt&&b(Dt);break}}if(M.k==="ham"&&Math.abs(t.z-M.z)<1.5){let D=M.a+(M.lag||0)*.35,C=M.x+Math.sin(D)*M.len,E=M.y+1.05+M.len*(1-Math.cos(D)),k=t.x-C,j=(t.y+.7-E)*.9,Z=t.z-M.z,it=Math.hypot(k,j,Z);if(it<1.42){let wt=M.A*M.w*M.da*M.len,ot=Math.sign(wt)||1,Dt=Math.abs(wt)>2.6&&k*ot>-.9&&T()&&Zc(t,ot,0,Math.abs(wt),5,.35,4,0,Z*2.5);if(Dt)b(Dt,0,M);else if(t.stun<=0&&it>.01){let tt=Math.hypot(k,Z)||1;t.x+=k/tt*(1.42-it)*.6,t.z+=Z/tt*(1.42-it)*.6}}}if(M.k==="fass"&&M.sc>.6&&Math.abs(t.x-M.x)<.96&&Math.abs(t.z-M.cz)<.8&&t.y<M.cy+.22&&t.y>M.cy-1.6-M.h&&T()){let D=t.x-M.x,C=t.z-M.cz,E=Math.hypot(D*.6,C)||1,k=D*.6/E,j=C/E,Z=Zc(t,k,j,M.vx*k+M.vz*j,1.7,.5,4);Z&&(Z.r<3.2?(t.x+=k*.1,t.z+=j*.1,t.vx+=k*3,t.vz+=j*3):(b(Z),M.kv=3.5+Z.r*.2,M.kh=.01))}if(M.k==="pf"){let D=t.x-M.x,C=t.z-M.z,E=Math.hypot(D,C);if(E<.82&&E>.01&&t.y<M.y+1.25&&t.y>M.y-1.6){let k=D/E,j=C/E,Z=t.vx*k+t.vz*j;t.x+=k*(.82-E),t.z+=j*(.82-E),Z<0&&(M.kick=1,Z<-6.5&&T()?b({vx:hi(t.vx-k*Z*1.4,-4.5,4.5),vz:(t.vz-j*Z*1.4)*.6,vy:3.6}):(t.vx-=k*Z*1.4,t.vz-=j*Z*1.4))}}if(M.k==="amb"){let D=Math.hypot(t.x-M.x,t.z-M.z);M.f.hot&&M.f.h<1.6&&D<M.rad&&t.y<M.y+1.6?T()&&b({vx:(t.x-M.x)*4,vy:3,vz:(t.z-M.z)*4+2},1):!M.f.hot&&M.f.h===0&&D<1.05&&t.y<M.y+.9&&D>.01&&(t.x+=(t.x-M.x)/D*(1.05-D),t.z+=(t.z-M.z)/D*(1.05-D))}if(M.k==="tuer"&&!M.open&&Math.abs(t.z-M.z)<.5&&Math.abs(t.x-M.x)<1.05&&t.y<M.y+2.4)if(M.soft)M.open=.001,M.hv=5+Math.abs(t.vz)*1.5,t.vz*=t.dive||t.slide>0?.92:.72,r.push("door");else{let D=t.z>M.z?1:-1,C=t.vz*D;t.z=M.z+D*.5,C<-3?(M.sh=1,t.stun<=0?(La(t,t.vx*.4,2.6,-C*.62),t.stun=.3,t.inv=.4,r.push("bonk")):t.vz*=-.5):C<0&&(t.vz=0)}}for(let M of i.av)M.f&&M.f.hot&&M.f.h<1.6&&Math.hypot(t.x-M.x,t.z-M.z)<M.rad&&t.y<1.6&&T()&&b({vx:(t.x-M.x)*4,vy:3,vz:(t.z-M.z)*4},1);if(i.ku){for(let M of i.ku)if(M.on&&M.live){let D=t.x-M.x,C=t.z-M.z,E=Math.hypot(D,C);if(E<M.r+.42&&E>.01&&t.y<M.y+.55&&t.y>M.y-1.9){let k=D/E,j=C/E,Z=T()&&Zc(t,k,j,M.v*(M.dx*k+M.dz*j),4,.45,3.6);Z&&Z.r>2?b(Z):(t.x+=k*(M.r+.42-E),t.z+=j*(M.r+.42-E))}}}if(!t.bot)for(let M of i.mg)!M.got&&(M.at===void 0||s>M.at&&s<M.end)&&Math.hypot(t.x-M.x,(t.y+.7-M.y)*.8,t.z-M.z)<1.15&&(M.got=M.mine=!0,t.sips+=M.v,r.push(M.v>1?"mug2":"mug"));i.fin!==null&&(t.best=Math.max(t.best,(2-t.z)/i.len),!t.fin&&t.z<i.fin&&t.y>i.end[1]-1&&(t.fin=s,r.push("fin")));let F=i.rin?i.rin.z0-t.z:0,z=i.rin?(F>0?i.rin.by(Math.min(F,i.rin.L)):0)-5:(t.cp&&!i.surv?t.cp.y:0)+i.floor;(i.flood&&t.y<i.flood.y-.5||t.y<z)&&(t.dead=.001,t.lives--,t.cl=0,r.push(i.flood&&t.y<i.flood.y?"sink":"fall"))}function Jd(i,t,e){let n=t.x-e.x,s=t.z-e.z,r=Math.hypot(n,s),a=t.y-e.y;if(r>=.86||r<.01||Math.abs(a)>=1.35)return 0;let o=n/r,c=s/r;if(a>.75&&t.vy<0&&t.stun<=0)return t.vy=7.2,t.on=!1,t.cut=!1,t.dive=0,t.vx+=o*1.5,t.vz+=c*1.5,t.sv=-4,t.ev.push("boing"),0;t.x+=o*(.86-r)*.6,t.z+=c*(.86-r)*.6;let l=(e.vx-t.vx)*o+(e.vz-t.vz)*c;if(l<=0)return 0;if((e.dive&&!t.dive&&l>4.5||l>11)&&!(t.inv>0)&&t.stun<=0)return La(t,t.vx*.3+o*l*.95,4.2,t.vz*.3+c*l*.95),t.ev.push("hit"),l;let d=l*.5*1.45;return t.vx+=o*d,t.vz+=c*d,t.sq=Math.max(-.25,t.sq-l*.012),l}var Fi=new G,Zi=new G,Ts=new kn,jv=new G(0,1,0),Qv=[new G(1,0,0),new G(0,1,0),new G(0,0,1)];function $d(i,t,e){let n=t[0];for(let s of i.pr){if(!s.on)continue;let r=Pa[s.k];if(Math.abs(s.z-n.z)<30)for(let d of t){if(d.out||d.dead)continue;let h=s.x-d.x,u=s.z-d.z,v=Math.hypot(h,u),y=r.r+.4;if(v<y&&v>.001&&s.y>d.y-.3&&s.y<d.y+1.5){let m=h/v,p=u/v,I=(d.vx-s.vx)*m+(d.vz-s.vz)*p;if(s.s=0,s.x+=m*(y-v)*.7,s.z+=p*(y-v)*.7,I>0){let T=I*1.4/(1+r.m);s.vx+=m*T,s.vz+=p*T,s.vy+=Math.min(4.5,I*.42),s.wx+=p*I*1.7,s.wz-=m*I*1.7,s.wy+=(d.vx*p-d.vz*m)*.8,d===n&&(d.vx-=m*T*r.m*.3,d.vz-=p*T*r.m*.3,I>3&&d.ev.push("klirr"));for(let b of i.pr)b!==s&&b.s&&Math.hypot(b.x-s.x,b.y-s.y,b.z-s.z)<1.05&&(b.s=0,b.vx+=m*T*.35,b.vz+=p*T*.35,b.vy+=.6)}}}if(i.disc&&i.disc.sumo&&i.t>1&&(s.s=0),s.s)continue;for(let d of i.ob)if(d.k==="ham"&&Math.abs(s.z-d.z)<1.2){let h=d.x+Math.sin(d.a)*d.len,u=d.y+1.05+d.len*(1-Math.cos(d.a));if(Math.hypot(s.x-h,s.y-u)<1.2){let v=d.A*d.w*d.da*d.len;s.vx=v*1.2,s.vy=5,s.wz=-v}}s.vy-=25*e;let a=1-.25*e;s.vx*=a,s.vz*=a,s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e;let o=Math.hypot(s.wx,s.wy,s.wz);o>.01&&(Ts.setFromAxisAngle(Fi.set(s.wx/o,s.wy/o,s.wz/o),o*e),s.q.premultiply(Ts).normalize()),Zi.set(0,1,0).applyQuaternion(s.q);let c=s.k==="kiste",l=c?r.h/2*(1+.35*(1-Math.max(Math.abs(Zi.y),Math.abs(Fi.set(1,0,0).applyQuaternion(s.q).y),Math.abs(Fi.set(0,0,1).applyQuaternion(s.q).y)))):r.r+(r.h/2-r.r)*Math.abs(Zi.y),f=ls(i,s.x,s.z,s.y+.1);if(f&&s.y-l<f.y){s.y=f.y+l;let d=s.vy;s.vy=d<-1.4?-d*r.e:0;let h=f.p,u=!c&&Math.abs(Zi.y)<.5,v=Math.pow(u?.45:.02,e);s.vx*=v,s.vz*=v,h.ramp&&(s.vz+=16*h.ramp/h.d*e*(u?1:.3)),h.mv&&(s.x+=h.dx),h.sumo&&(s.vx-=16*h.tx*e,s.vz-=16*h.tz*e),h.ice&&(s.vz-=3*e);let y=1-Math.exp(-e*(u?14:9));if(s.wx+=(s.vz/r.r*(c?.25:1)-s.wx)*y,s.wz+=(-s.vx/r.r*(c?.25:1)-s.wz)*y,s.wy*=1-y*.4,!s.vy){let m=jv,p=-1;if(c)for(let T of Qv)Fi.copy(T).applyQuaternion(s.q),Math.abs(Fi.y)>p&&(p=Math.abs(Fi.y),Zi.copy(Fi),m=Fi.y<0?-1:1);c?Ts.setFromUnitVectors(Zi,Fi.set(0,m,0)):Math.abs(Zi.y)>.82?Ts.setFromUnitVectors(Zi,Fi.set(0,Math.sign(Zi.y),0)):Ts.setFromUnitVectors(Zi,Fi.set(Zi.x,0,Zi.z).normalize()),Fi.set(Ts.x,Ts.y,Ts.z);let I=Math.min(1,e*9);Ts.slerp(t_,1-I),s.q.premultiply(Ts).normalize(),Math.hypot(s.vx,s.vz)<.12&&Fi.length()<.02&&!h.mv&&!h.sumo&&(s.s=1,s.vx=s.vz=s.vy=s.wx=s.wy=s.wz=0)}}s.y<(i.rin?i.rin.by(hi(i.rin.z0-s.z,0,i.rin.L)):n.y)-40&&(s.on=!1)}for(let s=0;s<i.pr.length;s++){let r=i.pr[s];if(!(!r.on||r.s))for(let a of i.pr){if(r===a||!a.on)continue;let o=a.x-r.x,c=a.y-r.y,l=a.z-r.z,f=Pa[r.k].r+Pa[a.k].r,d=Math.hypot(o,c,l);if(d<f&&d>.01){let h=o/d,u=l/d,v=(f-d)*.5;r.x-=h*v,r.z-=u*v,a.x+=h*v,a.z+=u*v;let y=(r.vx-a.vx)*h+(r.vz-a.vz)*u;y>.3&&(r.vx-=h*y*.6,r.vz-=u*y*.6,a.vx+=h*y*.6,a.vz+=u*y*.6,a.wx+=u*y,a.wz-=h*y,a.s=0)}}}}var t_=new kn;function jd(i,t,e){e.n=e.n||0;let n=i.way,s=i.t;if(i.surv){let y=i.disc||{x:0,z:-1,r:7},m=Math.hypot(t.x-y.x,t.z-y.z),p=0,I=0,T=!1;m>(i.ku?1.2:4)&&(p=-(t.x-y.x)/m,I=-(t.z-y.z)/m);for(let b of i.ob)if(b.k==="bar"&&b.live)for(let F=0;F<b.n;F++){let z=b.a+F*6.2832/b.n,D=(Math.atan2(-(t.z-b.z),t.x-b.x)-z)*Math.sign(b.cw);D=Math.atan2(Math.sin(D),Math.cos(D)),D>0&&D/Math.abs(b.cw)<.26&&(T=!0)}for(let b of i.av)if(b.f&&(b.f.w>0||b.f.hot)){let F=Math.hypot(t.x-b.x,t.z-b.z);F<2&&(p=(t.x-b.x)/(F||1),I=(t.z-b.z)/(F||1),m>7&&(p-=(t.x-y.x)/m,I-=(t.z-y.z)/m))}if(i.ku){for(let b of i.ku)if(b.on&&!b.fa){let F=t.x-b.x,z=t.z-b.z,M=F*b.dx+z*b.dz,D=-F*b.dz+z*b.dx;if(M>-.5&&M<6.5&&Math.abs(D)<1.9){let C=D<0?-1:1,E=t.x-y.x-b.dz*C*1.8,k=t.z-y.z+b.dx*C*1.8;Math.hypot(E,k)>y.r-.6&&(C=-C),p=-b.dz*C,I=b.dx*C,M<2.1&&Math.abs(D)<1.4&&(T=!0)}}}if(i.type==="boden"){let b=e.T;if(!b||!b.on||b.tile||Math.hypot(t.x-b.x,t.z-b.z)<.5){let z=null,M=1e9;for(let D of i.pl){if(!D.on||D.tile||Math.abs(D.y-t.y)>1.6)continue;let C=Math.hypot(D.x-t.x,D.z-t.z);if(C<.6||C>5.2)continue;let E=0;for(let j of i.pl)j.on&&!j.tile&&j.y===D.y&&Math.hypot(j.x-D.x,j.z-D.z)<3.4&&E++;let k=C*1.4-E*.45+Math.hypot(D.x,D.z+1)*.1;k<M&&(M=k,z=D)}e.T=z}let F=e.T;if(F){let z=Math.hypot(F.x-t.x,F.z-t.z)||1;p=(F.x-t.x)/z,I=(F.z-t.z)/z;let M=ls(i,t.x+p*.55,t.z+I*.55,t.y+.3);T=t.on&&(!M||M.y<t.y-1||M.p.tile>0&&z>2.6),z<1.6&&!t.on&&(p*=z/1.6,I*=z/1.6),t.on&&z<2.4&&Wd(i,t)&&!Wd(i,t).tile&&(p=I=0)}}return{x:p,z:I,j:T,d:!1}}if(i.rin&&t.z<i.rin.z0&&t.z>i.rin.z0-i.rin.L){let y=i.rin,m=y.z0-t.z,p=Math.max(4,-t.vz),I=(e.s||0)*.15;for(let b of i.ob){let F=b.k==="fass"?b.cz:b.z,z=t.z-F,M=z/(b.k==="fass"?Math.max(1,p+b.vz):p);if(z>-.5&&M<1.25&&(b.k==="pf"||b.sc>.5)){let D=b.k==="fass"?y.z0-F+-b.vz*M:y.z0-F,C=(b.x-y.cx(y.z0-F))/y.hw,E=(t.x-y.cx(m))/y.hw;Math.abs(C-E)<.5&&(I=C>0?C-.62:C+.62)}}let T=y.cx(Math.min(y.L,m+p*.32))+I*y.hw;return{x:hi((T-t.x)*.9-(t.vx-(y.cx(m+1)-y.cx(m))*p)*.16,-1,1),z:-1,j:!1,d:!1}}let r=n.findIndex(y=>y.z+y.oz-y.d/2+.35<t.z);r<0&&(r=n.length-1);let a=n[r],o=n[r+1]||a,c=a.x+a.ox+(a.w>4?(e.s||0)*1.6:0),l=t.z-(a.z-a.d/2)<1.5;l&&(c=o.x+o.ox);for(let y of i.ob)if(y.k==="tuer"&&t.z-y.z<6&&t.z>y.z){let m=i.ob.filter(p=>p.k==="tuer"&&Math.abs(p.z-y.z)<.1&&p.soft)[0];m&&(c=m.x)}let f=-1,d=!1,h=ls(i,t.x,t.z-.75,t.y+.4),u=o.y+(o.oy||0)>t.y+.3&&l;if(t.on&&(!h||u)&&(u&&Math.abs(t.x-c)>1&&o.mv&&(f=0),d=!0,!h&&Math.abs(o.x+o.ox-t.x)>(o.mv?1.9:2.7)&&(d=!1,f=t.vz<-1?.6:0)),t.on)e.tg=d?l?o:a:null;else if(e.tg&&e.tg.d<4&&t.vy>-9){let y=e.tg;c=y.x+y.ox,f=t.z<y.z-.5?.8:t.z<y.z+.4?0:-1}let v=i.ob.filter(y=>y.k==="fass"&&y.sc>.6&&t.z-y.cz<9&&t.z-y.cz>-1);v.length&&(c=[-2.33,0,2.33].map(m=>[m,Math.min(9,...v.filter(p=>Math.abs(p.x-m)<1).map(p=>t.z-p.cz))]).sort((m,p)=>p[1]-m[1]||Math.abs(m[0]-t.x)-Math.abs(p[0]-t.x))[0][0],v.some(m=>Math.abs(m.x-t.x)<1.15&&t.z-m.cz>0&&t.z-m.cz<(-m.vz+4)*.36)&&(d=!0));for(let y of i.ob){let m=t.z-y.z;if(y.k==="ham"&&m>1.3&&m<2.9&&Math.abs(t.x-y.x)<3.4){let p=y.a*Math.sign(y.da||1);p>.05&&p<.8||(f=t.vz<-2?.7:0)}if(y.k==="bar"&&Math.hypot(t.x-y.x,m)<y.L+.3)for(let p=0;p<y.n;p++){let I=y.a+p*6.2832/y.n,b=(Math.atan2(-(t.z-y.z),t.x-y.x)-I)*Math.sign(y.cw);b=Math.atan2(Math.sin(b),Math.cos(b)),b>0&&b/Math.abs(y.cw)<.26&&(d=!0)}y.k==="amb"&&Math.hypot(t.x-y.x,m)<3&&m>0&&(c=y.x>0?y.x-2.6:y.x+2.6)}return{x:hi((c-t.x)*1.4-t.vx*.08,-1,1),z:f,j:d,d:!1}}var Wd=(i,t)=>{let e=ls(i,t.x,t.z,t.y+.4);return e&&e.p},xo=null,Cu=null,Pu=null,Xd={},qd=async(i,t)=>Xd[t]||(Xd[t]=(async()=>{let e=await(await fetch(i+t+".bin")).arrayBuffer(),n=new DataView(e),s=n.getUint32(4,!0),r=n.getUint32(8,!0),a=[12,16,20].map(T=>n.getFloat32(T,!0)),o=n.getFloat32(24,!0),c=28,l=new Uint16Array(e,c,s*4);c+=s*8;let f=new Int8Array(e,c,s*4);c+=s*4;let d=new Uint8Array(e,c,s*4);c+=s*4;let h=new Uint16Array(e.slice(c,c+r*2)),u=new Float32Array(s*3),v=new Float32Array(s*3),y=new Float32Array(s*3),m=new Float32Array(s),p=new Ne;for(let T=0;T<s;T++){for(let b=0;b<3;b++)u[T*3+b]=l[T*4+b]/65535*o+a[b],v[T*3+b]=f[T*4+b]/127;p.setRGB(d[T*4]/255,d[T*4+1]/255,d[T*4+2]/255,li),p.toArray(y,T*3),m[T]=d[T*4+3]}let I=new Un;return I.setAttribute("position",new En(u,3)),I.setAttribute("normal",new En(v,3)),I.setAttribute("color",new En(y,3)),I.setAttribute("kd",new En(m,1)),I.setIndex(new En(h,1)),I.userData.lo=a[1],I})()),e_=`attribute float kd;varying float vk;
`,n_=`attribute float wb;attribute vec2 gl;uniform float uG,uL,uP,uR,uA,uT,uB,uS;uniform vec3 uW;
`,i_=`
{float h=position.y-uL,s=smoothstep(-.12,.12,position.x)*2.-1.,ax=abs(position.x);
float lg=1.-smoothstep(.25,.95,h),am=smoothstep(.5,.85,ax)*smoothstep(.45,.8,h)*(1.-smoothstep(1.2,1.55,h)),sw=s*sin(uP),cw=s*cos(uP);lg=mix(lg,gl.x,uG);am=mix(am,gl.y,uG);
transformed.z+=lg*uR*sw*.62-am*uR*sw*.6;transformed.y+=lg*(uR*max(0.,cw)*.42+uA*.16*(.6+.4*s))+am*(uA*.6+uR*abs(sw)*.14);transformed.x+=am*uA*s*.16;
transformed+=uT*vec3(0.,am*sin(uP*2.3+s*1.7)*.5+lg*sin(uP*2.9+s)*.2,am*cos(uP*2.1+s)*.5+lg*sin(uP*2.7+s*2.)*.38);
float u=max(0.,h-.7);transformed.z+=uB*u*u*.13;transformed.x+=uS*u*u*.13;transformed+=uW*wb;}`,Qd=i=>{let t=new ws({vertexColors:!0,roughness:.34,metalness:0,envMapIntensity:.9});return t.customProgramCacheKey=()=>i?"fig":"ding",t.onBeforeCompile=e=>{i&&Object.assign(e.uniforms,i),e.vertexShader=e_+(i?n_:"")+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vk=kd;`+(i?i_:"")),e.fragmentShader=`varying float vk;
`+e.fragmentShader.replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=(vk>.5&&vk<1.5)?.85:0.;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(vk>1.5)totalEmissiveRadiance+=vColor.rgb*1.6;`)},t},Ia=()=>Pu||(Pu=Qd(null)),s_=(i,t)=>{let e=document.createElement("canvas");e.width=256,e.height=64;let n=e.getContext("2d");n.font='400 40px "Lilita One",sans-serif',n.textAlign="center",n.lineWidth=9,n.lineJoin="round",n.strokeStyle="#0c0816",n.strokeText(i,128,46),n.fillStyle=t,n.fillText(i,128,46);let s=new Rc(new ao({map:new Ur(e),transparent:!0,depthWrite:!1}));return s.scale.set(2.2,.55,1),s};async function r_(i,t){let e=Yd(t.type,t.seed),n=t.base||"assets/",s=matchMedia("(prefers-reduced-motion:reduce)").matches,r=!1;t.onStop&&t.onStop(()=>{r=!0,ve()}),i.innerHTML='<canvas></canvas><div class="rc-h"><span class="rc-m"></span><span class="rc-t"></span><span class="rc-p"></span></div><div class="rc-b"></div><div class="rc-x"></div><div class="rc-j"><i></i></div><button class="rc-k">Sprung</button><button class="rc-s">Schubs</button><div class="rc-w"></div>';let a=S=>i.querySelector(S),o=a("canvas");(!xo||xo.getContext().isContextLost())&&(xo=new Sa({antialias:!0,powerPreference:"high-performance"})),o.replaceWith(xo.domElement);let c=xo;c.toneMapping=mo,c.toneMappingExposure=1.12;let l=Math.min(1.75,devicePixelRatio||1),f=new fr,d=new Ne("#220a30");f.background=d,f.fog=new Ac(d,30,95);let h=new ni(66,1,.1,200);if(!Cu){let S=new fr;S.background=new Ne("#1a1230");let X=(Ct,at,Pt,Vt,St,Qt,ye)=>{let pt=new Fn(new as(Qt,ye),new Pi({color:new Ne(Ct).multiplyScalar(at),side:wi}));pt.position.set(Pt,Vt,St),pt.lookAt(0,0,0),S.add(pt)};X("#ffffff",6,0,9,3,7,5),X(Vn,2.4,9,2,0,5,8),X(Ki,2,-9,2,0,5,8),X("#ffd9a0",2.5,0,2,10,8,3),Cu=new ur(c).fromScene(S,.03).texture}f.environment=Cu,f.add(new Ea("#b9a8ff","#3a1230",1.1));let u=new Aa("#fff0e0",2.2);u.position.set(5,14,8),f.add(u);let v={},y=new Set,m=async(S,X)=>{if(X&&typeof t.geo=="function")try{let ht=await t.geo(X);if(ht&&ht.attributes&&ht.attributes.position)return ht.userData.lo===void 0&&(ht.computeBoundingBox(),ht.userData.lo=ht.boundingBox.min.y),ht}catch{}return qd(n,"c"+S)},p;if(await Promise.all([m(t.a,t.f).then(S=>p=S),...["g_mug","g_anvil","g_fass","g_bottle"].map(async S=>{v[S]=await qd(n,S),y.add(v[S])})]),r)return{sips:0,t:0,fin:!1,best:0};let I=(S,X={})=>new ws({color:S,roughness:.62,metalness:.05,...X}),T=S=>new Pi({color:S,fog:!0,toneMapped:!1}),b={},F=S=>b[S]||(b[S]=T(S)),z=new hr(1,1,1),M=(S,X,ht=f)=>{let Ct=new Fn(S,X);return ht.add(Ct),Ct},D=(()=>{let S=document.createElement("canvas");S.width=S.height=64;let X=S.getContext("2d");X.fillStyle="#fff",X.fillRect(0,0,64,64),X.fillStyle="#dcd6ee",X.fillRect(0,0,32,32),X.fillRect(32,32,32,32);let ht=new Ur(S);return ht.wrapS=ht.wrapT=io,ht.colorSpace=li,ht})(),C=["#5a3f9e","#8a2f6e","#2f5a9e","#9e5a2a","#3a7a5a"],E=0,k=[];for(let S of e.pl){let X=new Dn;f.add(X);let ht=S.ramp?Math.hypot(S.d,S.ramp):S.d,Ct=S.c||C[E++%5],at=M(z,I("#1d1633"),X);at.scale.set(S.w,S.h,ht),at.position.y=-S.h/2-.08;let Pt=D.clone();Pt.repeat.set(S.w/2,ht/2),Pt.needsUpdate=!0;let Vt=M(z,I(Ct,{map:Pt}),X);Vt.scale.set(S.w,.16,ht),Vt.position.y=-.08;let St=F(S.e||Vn);if(S.tile===void 0)for(let Qt of[-1,1]){let ye=M(z,St,X);ye.scale.set(.11,.12,ht+.1),ye.position.set(Qt*S.w/2,-.06,0);let pt=M(z,St,X);pt.scale.set(S.w+.1,.12,.11),pt.position.set(0,-.06,Qt*ht/2)}else at.material.color.set(S.e).multiplyScalar(.4);S.ramp&&(X.rotation.x=Math.atan2(S.ramp,S.d)),S.m=X,S.tm=Vt.material,k.push(S)}if(e.disc&&e.disc.sumo){let S=e.disc,X=S.m=new Dn;X.position.set(S.x,S.y,S.z),f.add(X),S.rg=[];let ht=["#8a2f6e","#5a3f9e","#2f5a9e","#8a2f6e"],Ct=(St,Qt,ye,pt)=>{let Kt=new lo;Kt.absarc(0,0,Qt,ye,pt,!1),Kt.absarc(0,0,St,pt,ye,!0);let le=new Bc(Kt,{depth:.8,bevelEnabled:!1,curveSegments:8});le.rotateX(-Math.PI/2);let ke=(ye+pt)/2,We=(St+Qt)/2,Xe=Math.cos(ke)*We,Qe=-Math.sin(ke)*We;return le.translate(-Xe,-.8,-Qe),[le,Xe,Qe]};for(let St=0;St<4;St++){let Qt=S.r0-St*1.35,ye=Qt-1.35,pt=I(ht[St]),Kt=M(new dr(Qt,.09,8,90),F([Vn,si,Ki,Vn][St]),X),le=[];Kt.rotation.x=Math.PI/2;for(let ke=0;ke<12;ke++){let[We,Xe,Qe]=Ct(ye+.03,Qt,ke*.5236+.005,(ke+1)*.5236-.005),qn=M(We,pt,X);qn.position.set(Xe,0,Qe),qn.u=[Xe,Qe,vo(ke+St*13),vo(ke*3+St)],le.push(qn)}S.rg.push({mt:pt,ed:Kt,ps:le,t:[11,22,33,44][St]})}let at=S.r0-5.4,Pt=M(new gi(at,at-.5,1.3,48),I("#1d1633"),X);Pt.position.y=-.67;for(let[St,Qt,ye]of[[0,1.1,Vn],[1.16,2.1,"#2f5a9e"],[2.16,at,"#5a3f9e"]]){let pt=M(new po(St,Qt,48),ye===Vn?F(Vn):I(ye),X);pt.rotation.x=-Math.PI/2,pt.position.y=.012}let Vt=M(new dr(at,.09,8,80),F(Es),X);Vt.rotation.x=Math.PI/2;for(let St of e.ku){let Qt=St.m=new Dn;f.add(Qt),M(new os(St.r,28,20),I("#20222c",{metalness:.85,roughness:.22}),Qt);for(let pt of[0,1]){let Kt=M(new dr(St.r*.99,.06,8,40),F(pt?si:Es),Qt);Kt.rotation.y=pt*Math.PI/2}Qt.visible=!1;let ye=St.w=M(new as(1,1),new Pi({color:"#ff1a10",transparent:!0,opacity:0,depthWrite:!1}),X);ye.rotation.set(-Math.PI/2,0,-St.a),ye.position.set(-Math.sin(St.a)*St.off*S.r0*.6,.03,Math.cos(St.a)*St.off*S.r0*.6),ye.visible=!1,St.sd=null}}else if(e.disc){let S=new Dn;S.position.set(e.disc.x,e.disc.y,e.disc.z),f.add(S);let X=M(new gi(e.disc.r,e.disc.r-.8,1.4,64),I("#1d1633"),S);X.position.y=-.75;for(let at=0;at<6;at++){let Pt=M(new po(at?at*1.55:0,(at+1)*1.55-.06,64),I(["#8a2f6e","#5a3f9e"][at%2]),S);Pt.rotation.x=-Math.PI/2,Pt.position.y=.01}let ht=M(new dr(e.disc.r,.1,10,90),F(Vn),S);ht.rotation.x=Math.PI/2;let Ct=M(new gi(.55,.75,1.1,24),I("#c7cedd",{metalness:.9,roughness:.2}),S);Ct.position.y=.55}if(e.rin){let S=e.rin,X=[];for(let le=0;le<=S.L;le+=1.25)X.push(le);for(let le of S.KI)X.push(le-6,le,le+.001);X.sort((le,ke)=>le-ke);let ht=17,Ct=[],at=[],Pt=[],Vt=new Ne,St=new Ne("#2b6fae"),Qt=new Ne("#123a70"),ye=new Ne("#c98a10"),pt=new Ne("#5fc4ff");X.forEach((le,ke)=>{let We=S.KI.some(Xe=>le>=Xe-6&&le<=Xe);for(let Xe=0;Xe<ht;Xe++){let Qe=(Xe/(ht-1)*2-1)*1.06,qn=S.cx(le)+Qe*S.hw;if(Ct.push(qn,S.cy(le)+S.wall(Qe),S.z0-le),Vt.copy(We?ye:Math.floor(le/5)%2?St:Qt),We||Vt.lerp(pt,Math.abs(Qe)**3*.5),at.push(Vt.r,Vt.g,Vt.b),ke&&Xe){let ai=ke*ht+Xe;Pt.push(ai-ht-1,ai-ht,ai-1,ai-1,ai-ht,ai)}}});let Kt=new Un;Kt.setAttribute("position",new fn(Ct,3)),Kt.setAttribute("color",new fn(at,3)),Kt.setIndex(Pt),Kt.computeVertexNormals(),M(Kt,new ws({vertexColors:!0,roughness:.62,metalness:0,envMapIntensity:.35,side:wi}));for(let le of[-1,1]){let ke=[];for(let We=0;We<=S.L;We+=2.5)ke.push(new G(S.cx(We)+le*1.06*S.hw,S.by(We)+S.wall(1.06),S.z0-We));M(new Vc(new Nr(ke),ke.length*2,.09,6),F(le<0?Vn:Ki))}for(let le of S.KI)for(let ke=0;ke<3;ke++){let We=le-4.6+ke*1.7,Xe=M(z,F("#fff"));Xe.scale.set(1.5-ke*.25,.03,.28),Xe.position.set(S.cx(We),S.cy(We)+.05,S.z0-We),Xe.rotation.x=Math.atan((S.cy(We+.2)-S.cy(We-.2))/.4)}for(let le=6;le<S.L;le+=26)for(let ke of[-1,1])M(new gi(.16,.22,16,8),I("#2a2148")).position.set(S.cx(le)+ke*S.hw,S.by(le)-7,S.z0-le)}let j=I("#aab2c6",{metalness:.9,roughness:.24}),Z=I("#d11a2e",{roughness:.3}),it=I("#7a4420"),wt=new Pi({color:"#000",transparent:!0,opacity:.42,depthWrite:!1}),ot=new Oc(1,28),Dt=()=>{let S=M(ot,wt.clone());return S.rotation.x=-Math.PI/2,S},tt=()=>{let S=M(ot,new Pi({color:"#ff1a10",transparent:!0,opacity:0,depthWrite:!1}));return S.rotation.x=-Math.PI/2,S};for(let S of e.ob){let X=S.m=new Dn;if(f.add(X),S.k==="bar"){X.position.set(S.x,S.y,S.z);for(let ht=0;ht<S.n;ht++){let Ct=new Dn;Ct.rotation.y=ht*6.2832/S.n,X.add(Ct);let at=M(new gi(.27,.27,S.L,16),Z,Ct);at.rotation.z=Math.PI/2,at.position.x=S.L/2;for(let Vt=.8;Vt<S.L;Vt+=1.3){let St=M(new gi(.285,.285,.42,16),I("#fff"),Ct);St.rotation.z=Math.PI/2,St.position.x=Vt}let Pt=M(new os(.4,18,12),F(si),Ct);Pt.position.x=S.L}if(S.L<8){let ht=M(new gi(.4,.55,.9,20),j,X);ht.position.y=-.1}}if(S.k==="ham"){X.position.set(S.x,S.y+1.05+S.len,S.z);let ht=M(new gi(.11,.11,S.len,10),it,X);ht.position.y=-S.len/2;let Ct=S.hd=new Dn;Ct.position.y=-S.len,X.add(Ct);let at=M(new gi(.82,.82,1.9,28),j,Ct);at.rotation.z=Math.PI/2;for(let Vt of[-1,1]){let St=M(new gi(.92,.92,.3,28),Z,Ct);St.rotation.z=Math.PI/2,St.position.set(Vt*.85,0,0)}S.ex=[];let Pt=M(z,j);S.ex.push(Pt),Pt.scale.set(8,.22,.22),Pt.position.set(S.x,S.y+1.05+S.len,S.z);for(let Vt of[-1,1]){let St=M(z,I("#2a2148"));St.scale.set(.3,S.len+3,.3),St.position.set(S.x+Vt*4,S.y+S.len/2-.4,S.z);let Qt=M(z,F(Vn));Qt.scale.set(.1,S.len+1,.1),Qt.position.set(S.x+Vt*4,S.y+S.len/2+.4,S.z+.2),S.ex.push(St,Qt)}}if(S.k==="fass"){let ht=M(v.g_fass,Ia(),X);ht.rotation.z=Math.PI/2,S.sd=Dt()}if(S.k==="pf"){X.position.set(S.x,S.y,S.z);let ht=M(new gi(.34,.4,1.5,18),Z,X);ht.position.y=.6;for(let at of[.35,.85]){let Pt=M(new gi(.385,.395,.2,18),I("#fff"),X);Pt.position.y=at}let Ct=M(new os(.3,16,12),F(si),X);Ct.position.y=1.4}if(S.k==="amb"){let ht=M(v.g_anvil,Ia(),X);ht.scale.setScalar(.72),ht.position.y=.72,S.w=tt(),S.w.position.set(S.x,S.y+.03,S.z),S.w.scale.setScalar(S.rad)}if(S.k==="tuer"){X.position.set(S.x,S.y,S.z);let ht=S.dm=new Dn,Ct=S.dn=new Dn;ht.position.x=-S.w/2,Ct.position.x=S.w/2,ht.add(Ct),X.add(ht),S.pn=[];let at=M(z,I("#a8322a",{roughness:.5}),Ct);at.scale.set(S.w-.12,S.h,.2),at.position.y=S.h/2;for(let[Qt,ye,pt,Kt]of[[0,1.85,1.3,.9],[0,.75,1.3,.9]]){let le=M(z,I("#7a1d1a"),Ct);le.scale.set(pt,Kt,.26),le.position.set(Qt,ye,0),S.pn.push(le)}M(new os(.1,12,8),I(si,{metalness:.8}),Ct).position.set(.72,1.25,.2);let Vt=M(z,F(pr),X);Vt.scale.set(.1,S.h+.2,.24),Vt.position.set(S.w/2+.05,S.h/2,0);let St=M(z,F(pr),X);St.scale.set(S.w+.1,.1,.24),St.position.set(0,S.h+.1,0)}}for(let S of e.av){let X=S.m=new Dn;f.add(X);let ht=M(v.g_anvil,Ia(),X);ht.scale.setScalar(.72),ht.position.y=.72,X.visible=!1,S.w=tt(),S.w.position.set(S.x,.05,S.z),S.w.scale.setScalar(S.rad)}for(let S of e.mg){let X=S.m=new Dn;f.add(X),M(v.g_mug,Ia(),X).scale.setScalar(S.v>1?.52:.36);let Ct=M(new dr(S.v>1?.95:.7,.045,8,40),F(S.v>1?Vn:si),X);Ct.rotation.x=Math.PI/2,S.r=Ct}if(e.fin!==null){let S=new Dn;S.position.set(e.end[0],e.end[1],e.fin),f.add(S);for(let Vt of[-1,1])M(new gi(.22,.28,5,14),j,S).position.set(Vt*3.2,2.5,0),M(new os(.4,16,12),F(si),S).position.set(Vt*3.2,5.1,0);let X=document.createElement("canvas");X.width=512,X.height=96;let ht=X.getContext("2d");for(let Vt=0;Vt<32;Vt++)for(let St=0;St<6;St++)ht.fillStyle=(Vt+St)%2?"#fff":"#14101f",ht.fillRect(Vt*16,St*16,16,16);ht.fillStyle="#c2122a",ht.fillRect(110,8,292,80),ht.font='400 64px "Lilita One",sans-serif',ht.textAlign="center",ht.fillStyle="#fff",ht.fillText(e.type==="flut"?"FREIBIER":"ZIEL",256,71);let Ct=new Ur(X);Ct.colorSpace=li;let at=M(new as(6.4,1.2),new Pi({map:Ct,side:wi}),S);at.position.y=4.4;let Pt=M(v.g_mug,Ia(),S);Pt.scale.setScalar(e.type==="flut"?1.1:.8),Pt.position.set(0,1.6,-2.6),e.tr=Pt}let Wt=null;if(e.flood){Wt=M(new as(260,260,1,1),new ws({color:"#e09010",emissive:"#a85a00",emissiveIntensity:.7,roughness:.12,transparent:!0,opacity:.93})),Wt.rotation.x=-Math.PI/2,Wt.foam=[];for(let S=0;S<46;S++){let X=M(new os(1,10,8),I("#fff6e0",{roughness:.8}));X.u=[(Math.random()-.5)*34,Math.random()*-110+14,.3+Math.random()*1.1,Math.random()*6],Wt.foam.push(X)}}{let S=new Un,X=new Float32Array(360),ht=Kc(3);for(let Pt=0;Pt<120;Pt++){let Vt=ht()*6.28,St=ht()*1.2+.05;X.set([Math.cos(Vt)*Math.cos(St)*150,Math.sin(St)*150,Math.sin(Vt)*Math.cos(St)*150],Pt*3)}S.setAttribute("position",new En(X,3));let Ct=new Pc(S,new oo({color:"#cfc4ff",size:.8,fog:!1}));f.add(Ct),e.sky=Ct;let at=new Fn(new os(170,24,20),new Li({side:ii,depthWrite:!1,vertexShader:"varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float h;void main(){vec3 a=vec3(.02,.008,.045),b=vec3(.24,.015,.17),c=vec3(.012,.006,.035);float u=clamp(h*2.4,0.,1.);vec3 m=mix(b,mix(vec3(.13,.02,.24),c,smoothstep(.25,1.,u)),smoothstep(0.,.42,u));gl_FragColor=vec4(h<0.?mix(b,a,clamp(-h*3.,0.,1.)):m,1.);
#include <colorspace_fragment>
}`}));at.renderOrder=-2,Ct.add(at)}let ce=S=>{let X={uG:{value:S.attributes.gl?1:0},uL:{value:S.userData.lo??-2.36},uP:{value:0},uR:{value:0},uA:{value:0},uT:{value:0},uB:{value:0},uS:{value:0},uW:{value:new G}},ht=Qd(X);return{u:X,m:ht}},me=.8,Pe=new kn,Ge=new kn,yt=new kn,Lt=new G,It=new G(1,0,0),Et=new G(0,1,0),he=new G(0,0,1),ne=(S,X,ht)=>S<X?X:S>ht?ht:S,Te=(S,X,ht)=>{let Ct=new Dn,at=new Dn,{u:Pt,m:Vt}=ce(S),St=new Fn(S,Vt);y.add(S),St.scale.setScalar(.43),St.position.y=-Pt.uL.value*.43-me,at.add(St),Ct.add(at),f.add(Ct);let Qt=Dt(),ye=null;return X&&(ye=s_(X,ht||"#fff"),ye.position.y=2.15,Ct.add(ye)),at.quaternion.setFromAxisAngle(Et,Math.PI),{r:Ct,t:at,s:Qt,u:Pt,ph:Math.random()*6,w:new G,wv:new G,ac:new G,lv:new G,h:me,run:0,air:0,fl:0,lay:0}},Ue=(S,X,ht)=>{let Ct=S.u,at=S.t,Pt=Math.hypot(X.vx,X.vz),Vt=X.stun>0,St=e.rin&&X.z<e.rin.z0&&X.z>e.rin.z0-e.rin.L,Qt=!Vt&&(St||X.slide>0),ye=ne(Pt/6,0,1.15),pt=X.on;if(S.r.visible=!X.out&&!(X.dead>.1)&&!(X.inv>0&&!Vt&&!(X.gu>0)&&Math.sin(e.t*34)>.6),S.r.position.set(X.x,X.y+(X.yo||0),X.z),!(ht>0))return;let Kt=Math.cos(X.yaw),le=Math.sin(X.yaw),ke=1/Math.max(ht,.008),We=ne((X.vx-S.lv.x)*ke,-120,120),Xe=ne((X.vy-S.lv.y)*ke,-260,420),Qe=ne((X.vz-S.lv.z)*ke,-120,120);S.lv.set(X.vx,X.vy,X.vz);let qn=We*le+Qe*Kt,ai=We*Kt-Qe*le,Cn=1-Math.exp(-ht*9);S.ac.x+=(ai-S.ac.x)*Cn,S.ac.z+=(qn-S.ac.z)*Cn,S.ph+=ht*(Vt?9:Qt?6:pt?Pt*1.95+.6:5);let Rn=Math.sin(S.ph),jn=1-Math.exp(-ht*14);if(S.run+=((pt&&!Vt&&!Qt?Math.min(1,Pt/5):0)-S.run)*jn,S.air+=((!pt&&!Vt?1:Qt?.9:0)-S.air)*jn,S.fl+=((Vt?1:Qt?.22:0)-S.fl)*jn,Vt){S.rg||(S.rg=1,S.w.set(X.vz,(Math.random()-.5)*5,-X.vx).multiplyScalar(1.15),S.w.length()<5&&S.w.setLength(5)),pt&&(Pt>1.6?S.w.lerp(Lt.set(X.vz,0,-X.vx).multiplyScalar(2.1),1-Math.exp(-ht*10)):(S.w.multiplyScalar(Math.pow(.001,ht)),Lt.set(0,0,1).applyQuaternion(at.quaternion),Pe.setFromAxisAngle(Et,X.yaw).multiply(Ge.setFromAxisAngle(It,Lt.y<0?1.5:-1.5)),at.quaternion.slerp(Pe,1-Math.exp(-ht*8))));let sn=S.w.length();sn>.05&&at.quaternion.premultiply(Pe.setFromAxisAngle(Lt.copy(S.w).divideScalar(sn),sn*ht)).normalize(),S.h+=((pt?.46:.8)-S.h)*(1-Math.exp(-ht*12))}else{S.rg=0;let sn,tn=0;if(St){let Vi=e.rin.z0-X.z,Ve=(e.rin.by(Vi+.6)-e.rin.by(Vi-.6))/1.2;sn=1.42-Math.atan(Ve)+(pt?0:ne(-X.vy*.03,-.25,.35)),tn=ne(-(X.lean||0)*.4-S.ac.x*.015,-.7,.7)}else X.slide>0?sn=1.5:X.dive?sn=1.15+ne(-X.vy*.05,-.25,.45):(sn=pt?.13*ye+ne(S.ac.z*.011,-.3,.28):ne(-X.vy*.022,-.2,.2)+.05*ye,tn=(pt?Rn*.09*Math.min(1,ye):0)-ne((X.lean||0)*ye*.35+S.ac.x*.006,-.32,.32));Pe.setFromAxisAngle(Et,X.yaw).multiply(Ge.setFromAxisAngle(It,sn)).multiply(yt.setFromAxisAngle(he,tn)),at.quaternion.slerp(Pe,1-Math.exp(-ht*(X.gu>0?11:20))),S.h+=((Qt?.4:X.dive?.7:me)-S.h)*(1-Math.exp(-ht*(X.gu>0?12:18)))}let B=!pt&&!Vt?ne(Math.abs(X.vy)*.011,0,.16):0,$=ne(1-X.sq+B,.35,1.35),ee=1/Math.sqrt($);at.scale.set(ee,$,ee),!Vt&&!Qt&&!X.dive&&pt?(Lt.set(0,S.h*$,0).applyQuaternion(at.quaternion),at.position.set(Lt.x*.6,S.h*$*(.5+.5*Lt.y/(S.h*$))+Math.abs(Rn)*.1*S.run,Lt.z*.6)):(at.position.x*=1-jn,at.position.z*=1-jn,at.position.y=S.h*(Qt||Vt?1:$)),Ct.uP.value=S.ph,Ct.uR.value=S.run,Ct.uA.value=S.air,Ct.uT.value=S.fl,Ct.uB.value=ne(S.ac.z*.02+S.run*.25-S.air*.2,-.8,.9),Ct.uS.value=ne(-S.ac.x*.018+Rn*.12*S.run,-.7,.7);let On=Xe+Math.sin(S.ph*2)*70*S.run,Mn=Ct.uW.value,un=ht/3;for(let sn=0;sn<3;sn++)S.wv.x+=(-230*Mn.x-6.5*S.wv.x-ai*.8)*un,S.wv.y+=(-260*Mn.y-5.5*S.wv.y-On*.62)*un,S.wv.z+=(-230*Mn.z-6*S.wv.z-qn*1.1)*un,Mn.addScaledVector(S.wv,un);Mn.x=ne(Mn.x,-.35,.35),Mn.y=ne(Mn.y,-.55,.6),Mn.z=ne(Mn.z,-.45,.45),pt&&!Vt&&!Qt&&Pt>4.5&&Math.sign(Rn)!==S.ss&&(S.ss=Math.sign(Rn),Math.random()<.6&&R(X.x,X.y+.06,X.z,1,["#b9add8"],1.4));let vi=ls(e,X.x,X.z,X.y+.4);if(S.s.visible=!!vi&&S.r.visible,vi){S.s.position.set(X.x,vi.y+.04,X.z);let sn=Math.max(.25,1-(X.y-vi.y)*.14);S.s.scale.setScalar((Qt||Vt?.8:.62)*sn),S.s.material.opacity=.5*sn}},W=Zd(e,0);W.x=(Math.random()-.5)*5.6,W.z+=(Math.random()-.5)*1.4;let Gt=Te(p),U=new Map,st=90,et=new wa(new os(.13,8,6),new Pi({color:"#fff"}),st),ct=Array.from({length:st},()=>({l:0,x:0,y:-99,z:0})),Q=new Bn;et.frustumCulled=!1;let Se=0;f.add(et);let ie=new Ne;for(let S=0;S<st;S++)et.setColorAt(S,ie);let R=(S,X,ht,Ct,at,Pt=6)=>{let Vt=ls(e,S,ht,X+.6),St=Vt?Vt.y:-1e9;for(let Qt=0;Qt<Ct;Qt++){let ye=Se++%st,pt=Math.random()*6.28,Kt=Math.random();Object.assign(ct[ye],{x:S,y:X,z:ht,vx:Math.cos(pt)*Pt*Kt,vy:Pt*(.5+Math.random()*.8),vz:Math.sin(pt)*Pt*Kt,l:.6+Math.random()*.8,s:(.5+Math.random())*Math.min(1,.35+Pt/8),f:St}),et.setColorAt(ye,ie.set(at[Qt%at.length]))}et.instanceColor.needsUpdate=!0},w=54,V=new wa(z,new ws({color:"#fff",roughness:.7}),w),nt=Array.from({length:w},()=>({l:0,q:new kn,w:new G}));V.frustumCulled=!1,f.add(V);let Mt=0;for(let S=0;S<w;S++)V.setColorAt(S,ie);let vt=(S,X,ht,Ct,at,Pt,Vt,St=1)=>{let Qt=ls(e,S,ht,X+.6),ye=Qt?Qt.y:-1e9;for(let pt=0;pt<Ct;pt++){let Kt=Mt++%w,le=nt[Kt];Object.assign(le,{x:S+(Math.random()-.5)*1.5,y:X+(Math.random()-.4)*1.6,z:ht,vx:at+(Math.random()-.5)*7,vy:2+Math.random()*5,vz:Pt*(.5+Math.random()*.8)+(Math.random()-.5)*3,l:1.3+Math.random()*.9,f:ye,sx:(.08+Math.random()*.16)*St,sy:(.3+Math.random()*.55)*St,sz:.07*St}),le.q.set(Math.random()-.5,Math.random()-.5,Math.random()-.5,Math.random()).normalize(),le.w.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(26),V.setColorAt(Kt,ie.set(Vt[pt%Vt.length]))}V.instanceColor.needsUpdate=!0},fe={};{let S=(()=>{let X=document.createElement("canvas");X.width=X.height=64;let ht=X.getContext("2d");ht.fillStyle="#9a6330",ht.fillRect(0,0,64,64),ht.fillStyle="#7a4a20";for(let at=0;at<4;at++)ht.fillRect(0,at*16+14,64,2);ht.strokeStyle="#5a3414",ht.lineWidth=9,ht.strokeRect(4,4,56,56),ht.lineWidth=7,ht.beginPath(),ht.moveTo(8,56),ht.lineTo(56,8),ht.stroke();let Ct=new Ur(X);return Ct.colorSpace=li,Ct})();for(let X of Object.keys(Pa)){let ht=e.pr.filter(Pt=>Pt.k===X);if(!ht.length)continue;let Ct=X==="kiste"?new hr(.62,.62,.62):X==="flasche"?v.g_bottle.clone().translate(0,-.2,0).scale(.275,.275,.275):v.g_fass.clone().scale(.35,.35,.35),at=new wa(Ct,X==="kiste"?I("#fff",{map:S}):Ia(),ht.length);at.frustumCulled=!1,f.add(at),fe[X]={m:at,L:ht}}}let At={x:0,z:0,j:!1},Xt={},Le=null,zt=0,jt=0,Re=a(".rc-j"),ue=a(".rc-j i"),qt=a(".rc-k"),we=a(".rc-s"),Fe=null,je=0,H=0,Ft=!1,ut=S=>{if(S.target===qt||S.target===we||Le!==null)return;S.preventDefault(),Le=S.pointerId;let X=i.getBoundingClientRect();zt=S.clientX,jt=S.clientY,Re.style.left=zt-X.left+"px",Re.style.top=jt-X.top+"px",Re.classList.add("on")},bt=S=>{if(S.pointerId!==Le)return;let X=(S.clientX-zt)/46,ht=(S.clientY-jt)/46,Ct=Math.hypot(X,ht);Ct>1&&(X/=Ct,ht/=Ct),At.x=X,At.z=ht,ue.style.transform=`translate(${X*36}px,${ht*36}px)`},te=S=>{S.pointerId===Le&&(Le=null,At.x=At.z=0,ue.style.transform="",Re.classList.remove("on"))};i.addEventListener("pointerdown",ut),addEventListener("pointermove",bt),addEventListener("pointerup",te),addEventListener("pointercancel",te);let re=S=>S.preventDefault();i.addEventListener("touchstart",re,{passive:!1}),i.addEventListener("contextmenu",re),qt.onpointerdown=S=>{S.preventDefault(),S.stopPropagation(),At.j=At.h=!0,qt.classList.add("on")},qt.onpointerup=qt.onpointercancel=qt.onlostpointercapture=()=>{At.h=!1,qt.classList.remove("on")};let Oe=()=>{if(Ie<0||H>0||P||W.stun>0||W.dead||W.out)return;H=t.type==="sumo"?1.3:2.2,we.classList.add("cd");let S=null,X=2.5;for(let[ht,Ct]of U)if(Ct.on&&!Ct.p.out&&!Ct.end){let at=Math.hypot(Ct.p.x-W.x,Ct.p.z-W.z);at<X&&Math.abs(Ct.p.y-W.y)<1.6&&(X=at,S=[ht,Ct])}if(W.sv=-6,S){let ht=S[1],Ct=Math.max(.01,X),at=(ht.p.x-W.x)/Ct,Pt=(ht.p.z-W.z)/Ct;Fe=[S[0],Math.round(at*100),Math.round(Pt*100),++je],Ft=!0,W.vx+=at*3,W.vz+=Pt*3,W.yaw=Math.atan2(at,Pt),rn("SCHUBS!",Vn,1),Ee(150,.15),bn=.25,R(ht.p.x,ht.p.y+.8,ht.p.z,14,[Vn,"#fff"],6)}else W.vx+=Math.sin(W.yaw)*4,W.vz+=Math.cos(W.yaw)*4,Ee(260,.08)};we.onpointerdown=S=>{S.preventDefault(),S.stopPropagation(),Oe()};let pn=S=>{(S.code==="KeyE"||S.code==="ShiftLeft")&&S.type==="keydown"&&Oe(),Xt[S.code]=S.type==="keydown",S.code==="Space"&&(S.preventDefault(),S.type==="keyup"?At.h=!1:S.repeat||(At.j=At.h=!0)),/Arrow|Key[WASD]/.test(S.code)&&(S.preventDefault(),At.x=(Xt.ArrowRight||Xt.KeyD?1:0)-(Xt.ArrowLeft||Xt.KeyA?1:0),At.z=(Xt.ArrowDown||Xt.KeyS?1:0)-(Xt.ArrowUp||Xt.KeyW?1:0))};addEventListener("keydown",pn),addEventListener("keyup",pn);let rn=(S,X=si,ht)=>{let Ct=document.createElement("b");Ct.textContent=S,Ct.style.color=X,ht&&(Ct.className="big"),a(".rc-x").append(Ct),setTimeout(()=>Ct.remove(),1e3)},Ee=t.beep||(()=>{}),An=t.buzz||(()=>{}),Nn=S=>S[Math.floor(Math.random()*S.length)],mr=["#c2122a","#ff3b4a","#8a0d1c"],bn=0,fi=0,$i=0,gr={jump:()=>Ee(420,.07),dive:S=>{Ee(300,.12),R(S.x,S.y+.5,S.z,4,["#fff"],2.5)},slide:S=>{Ee(150,.12),R(S.x,S.y,S.z,9,["#cfc4ff","#8f84b8"],3.5)},thud:S=>{Ee(95,.09),bn=Math.max(bn,.16),R(S.x,S.y,S.z,6,["#cfc4ff"],3)},land:S=>{R(S.x,S.y,S.z,5,["#cfc4ff"],2.5)},landh:S=>{Ee(90,.1),bn=Math.max(bn,.22),R(S.x,S.y,S.z,12,["#cfc4ff","#8f84b8"],4)},climb:()=>Ee(260,.05),boing:S=>{Ee(520,.1),Ee(760,.14),rn("BOING!",Ki),R(S.x,S.y,S.z,8,[Ki,"#fff"],4)},klirr:()=>{let S=performance.now();S-$i>160&&($i=S,Ee(1200+Math.random()*700,.04))},cp:()=>{Ee(780,.12),rn("Sicher",Ki)},tile:()=>Ee(200,.03),mug:S=>{Ee(980,.1),Ee(1300,.14),rn("+1 Schluck"),R(S.x,S.y+1,S.z,12,[si,"#fff"],5)},mug2:S=>{Ee(980,.1),Ee(1560,.2),rn("+2 Schl\xFCcke",Vn,1),R(S.x,S.y+1,S.z,20,[si,Vn,"#fff"],6)},hit:S=>{Ee(80,.2),bn=.55,fi=.07,An(90),rn(Nn(["B\xC4M!","ZACK!","AUA!","KNACK!","WUMMS!"]),Es,1),R(S.x,S.y+.8,S.z,16,[...mr,"#fff"],7)},squash:S=>{Ee(55,.4),bn=.9,fi=.1,An(160),S.sq=.6,S.sv=3,rn("PLATT!",Es,1),R(S.x,S.y+.3,S.z,24,mr,7)},bonk:()=>{Ee(130,.12),bn=.25,An(40),rn("BETON!","#aab2c6")},door:S=>{Ee(240,.1),bn=.3,fi=.035,An(35),vt(S.x,S.y+1.2,S.z-.5,16,S.vx*.4,S.vz*1.1-2,["#a8322a","#d98a4a","#7a1d1a","#e0a060"]),R(S.x,S.y+1,S.z-1,8,["#e0a060"],5)},fall:()=>{Ee(300,.4),An(60),rn(Nn(["Tsch\xFCss!","Abgest\xFCrzt!","Und weg."]),"#fff")},sink:S=>{Ee(120,.5),An(120),rn("Blubb \u2026",si,1),R(S.x,e.flood.y,S.z,26,["#ffc21e","#fff"],7)},out:()=>{rn(e.surv?"Ausgeschieden":"Ersoffen",Es,1)},fin:S=>{[523,659,784,1047].forEach((X,ht)=>setTimeout(()=>Ee(X,.25),ht*110)),rn("IM ZIEL!",pr,1),R(S.x,S.y+2,S.z,60,[si,Vn,Ki,pr],10)}},Ut=performance.now(),Ie=-3.3,Cs=0,ae=4,Y=0,Xn=0,fs=0,Bi=0,Rs,P=0,q="",ft=new Promise(S=>Rs=S),rt=[W],K=new G(0,7,14),Ht=new G(0,1,0),$t=new G,be=new G,de={gy:0,fov:66,ro:0};function ve(){cancelAnimationFrame(Bi),removeEventListener("pointermove",bt),removeEventListener("pointerup",te),removeEventListener("pointercancel",te),removeEventListener("keydown",pn),removeEventListener("keyup",pn),f.traverse(S=>{S.isInstancedMesh&&S.dispose(),S.geometry&&!y.has(S.geometry)&&S.geometry!==z&&S.geometry.dispose();let X=S.material;X&&X!==Pu&&(X.map&&X.map.dispose(),X.dispose())}),c.renderLists.dispose()}let _e=0,Ae=()=>({sips:W.sips,t:W.fin||_e||Ie,fin:!!W.fin,best:Math.max(0,Math.min(1,W.best)),alive:!W.out});function qe(S){if(r)return;Bi=requestAnimationFrame(qe);let X=(S-Ut)/1e3;if(Ut=S,!i.isConnected)return r=!0,ve(),Rs(Ae());let ht=i.clientWidth,Ct=i.clientHeight,at=ht+"x"+Ct+"x"+l;at!==q&&(q=at,c.setPixelRatio(l),c.setSize(ht,Ct,!1),h.aspect=ht/Ct,h.updateProjectionMatrix()),Ie>1&&(fs++,Xn+=X,fs===50&&(Xn/fs>.03&&l>1&&(l=Math.max(1,l*.75)),fs=0,Xn=0));let Pt=Math.min(.1,Math.max(0,X));if(Math.abs(Pt-1/60)<.0016&&(Pt=1/60),fi>0&&(fi-=Pt,Pt*=.12),Ie<0){let B=Math.ceil(-Ie);B!==ae&&B<4&&B>0&&(ae=B,rn(String(B),"#fff",1),Ee(440,.12)),Ie+=Pt,Ie>=0&&(rn("LOS!",pr,1),Ee(880,.35),An(60)),e.t=0,Iu(e,0,0),At.j=!1}else for(Cs+=Pt;Cs>1/60;){Cs-=1/60,Ie+=1/60,Iu(e,Ie,1/60);let B=t.bot?jd(e,W,t.bot):At;Kd(e,W,B,1/60),At.j=!1,rt.length=1;for(let $ of U.values())$.on&&$.f&&!$.p.out&&rt.push($.p);$d(e,rt,1/60)}for(let B of W.ev.splice(0))gr[B]&&gr[B](W);for(let B of k){let $=B.m;$.position.set(B.x+B.ox,B.y+(B.ramp?B.ramp/2:0)+B.oy,B.z+B.oz),$.visible=B.oy>-26,B.ti&&($.rotation.set((B.kx||0)*B.ti,0,(B.kz||0)*B.ti),B.tm.color.set(Es))}let Vt=e.watch?e.watch.p.z:W.z;for(let B of e.ob){let $=B.m;if(B.k==="pf"&&(B.kick=(B.kick||0)*Math.pow(.03,Pt),$.rotation.z=Math.sin(S/26)*B.kick*.3,$.visible=B.z<Vt+7),B.k==="bar"&&($.rotation.y=B.a,$.visible=B.rise>0,$.position.y=B.y+(1-B.rise)*7),B.k==="ham"){B.kick=(B.kick||0)*Math.pow(.02,Pt),$.rotation.z=B.a+B.lag*.35,B.hd.rotation.z=B.lag*1.5+Math.sin(S/28)*B.kick*.35;let ee=B.z<Vt+1.6;$.visible=ee;for(let Je of B.ex)Je.visible=ee}if(B.k==="fass"){$.position.set(B.x,B.cy+(B.kh||0),B.cz),$.rotation.set(B.rl,0,Math.sin(B.rl*.7)*.06*(B.h>.05?1:.2)),$.scale.setScalar(Math.max(.01,B.sc));let ee=B.cy-.7-B.h;B.sd.position.set(B.x,ee+.05,B.cz),B.sd.rotation.x=-Math.PI/2+(B.rin?0:Math.atan2(B.y0-B.y1,B.z1-B.z0)),B.sd.scale.set(.85*B.sc,.62*B.sc,1),B.sd.material.opacity=.42*Math.max(.3,1-B.h)}B.k==="amb"&&($.position.set(B.x,B.y+B.f.h,B.z),$.visible=B.f.rest===void 0||B.f.rest>0,$.scale.setScalar(B.f.rest??1),B.w.material.opacity=B.f.w*.75,B.f.hit&&!B.hh&&(B.hh=1,Math.abs(B.z-W.z)<9&&(bn=Math.max(bn,.25),Ee(70,.15)),R(B.x,B.y,B.z,8,["#8d96a8"],4)),B.f.hit||(B.hh=0)),B.k==="tuer"&&($.visible=B.z<Vt+1.5,B.open?(B.dm.rotation.y=B.ha||0,B.dm.rotation.z=-.05*Math.min(1,B.open*3),B.pn[0].visible=!1):B.sh&&(B.dn.position.z=Math.sin(S/16)*B.sh*.07,B.dn.rotation.z=Math.sin(S/21)*B.sh*.035))}if(e.disc&&e.disc.sumo){let B=e.disc;B.m.quaternion.setFromUnitVectors(Et,Lt.set(-B.tx,1,-B.tz).normalize()),B.rg.forEach(($,ee)=>{let Je=Ie-$.t,On=Je<0,Mn=On&&(ee===0||Ie>B.rg[ee-1].t);if($.ed.visible=Mn,Mn&&B.sh){let un=B.sh;$.mt.emissive.set(Es).multiplyScalar(.25+.35*Math.sin(S/60)*un)}else On&&$.mt.emissive.set(0);for(let un of $.ps){let[vi,sn,tn,Vi]=un.u;if(On)un.position.set(vi,Mn&&B.sh?Math.sin(S/22+tn*9)*.045*B.sh:0,sn);else{let Ve=Math.max(0,Je-tn*.35);un.position.set(vi*(1+Ve*.12),-13*Ve*Ve,sn*(1+Ve*.12)),un.rotation.set((tn-.5)*Ve*4,0,(Vi-.5)*Ve*4),un.visible=Ve<1.8}}Je>=0&&!$.br&&($.br=1,bn=Math.max(bn,.45),Ee(60,.35),An(60))});for(let $ of e.ku)$.m.visible=!!$.on&&Ie-$.t>0&&$.y>-24,$.w.visible=!!$.on&&!$.live&&!$.fa,$.w.visible&&($.w.scale.set(B.r*2,1.7,1),$.w.material.opacity=.16+.2*Math.max(0,Math.sin(S/70))),$.m.visible&&($.m.position.set($.x,$.y,$.z),$.m.quaternion.premultiply(Pe.setFromAxisAngle(Lt.set($.dz,0,-$.dx),$.v*Pt/$.r)))}for(let B of e.av)B.m.visible=!!B.f&&(B.f.w>0||B.f.rest>0),B.f?(B.m.position.set(B.x,B.f.h,B.z),B.m.scale.setScalar(B.f.rest??1),B.w.material.opacity=B.f.w*.8,B.f.hit&&!B.hh&&(B.hh=1,bn=Math.max(bn,.3),Ee(70,.15),R(B.x,0,B.z,10,["#8d96a8",si],5))):B.w.material.opacity=0;for(let B of e.mg){let $=!B.got&&(B.at===void 0||Ie>B.at&&Ie<B.end);B.m.visible=$,$&&(B.m.position.set(B.x,B.y+Math.sin(S/300+B.x)*.14,B.z),B.m.rotation.y=S/600+B.z,B.r.scale.setScalar(1+Math.sin(S/200)*.08),B.end&&B.end-Ie<2&&(B.m.visible=Math.sin(S/60)>0))}if(e.tr&&(e.tr.rotation.y=S/900,e.tr.position.y=1.7+Math.sin(S/400)*.15),Wt){Wt.position.y=e.flood.y??e.flood.y0;for(let B of Wt.foam){let $=B.u;B.position.set($[0]+Math.sin(S/1500+$[3])*.6,Wt.position.y,W.z+(($[1]-W.z)%62+62)%62-44),B.scale.set($[2],$[2]*.5,$[2])}}Ie<=0||!W.out?Ue(Gt,W,Pt):Gt.r.visible=Gt.s.visible=!1,W.slide>0&&W.on&&Math.random()<Pt*40&&R(W.x,W.y+.05,W.z,1,["#b9add8"],2),e.rin&&W.on&&W.gd===e.rin&&Math.random()<Pt*Math.hypot(W.vx,W.vz)*3&&R(W.x+(Math.random()-.5)*.8,W.y+.1,W.z+.5,1,["#dff4ff","#8fd8ff"],2.2),t.bot&&Math.random()<.02&&Oe();let St=t.peers?t.peers():[],Qt=new Set;for(let B of St){if(!Array.isArray(B.p)||B.p.length<6)continue;Qt.add(B.id);let $=U.get(B.id);$||($={p:{x:B.p[0]/10,y:B.p[1]/10,z:B.p[2]/10,vx:0,vy:0,vz:0,yaw:Math.PI,on:!0,sq:0,sv:0,yo:0,gu:0,dive:0,slide:0,stun:0,inv:0},f:null},U.set(B.id,$),m(B.a,typeof B.f=="string"?B.f:"").then(In=>{r||($.f=Te(In,B.n,"#19d3ff"))}).catch(()=>{}));let ee=$.p,Je=B.p,On=Je[0]+","+Je[1]+","+Je[2]+","+Je[5];On!==$.sg&&($.sg=On,$.rt=S);let Mn=Je.length>8,un=Mn?Math.min(.26,(S-$.rt)/1e3+.05):0,vi=Je[5]&1,sn=1-Math.exp(-Pt*(Mn?11:7)),tn=Je[0]/10+(Mn?Je[6]/10*un:0),Vi=Je[1]/10+(Mn&&vi?Je[7]/10*un-12*un*un:0),Ve=Je[2]/10+(Mn?Je[8]/10*un:0),xr=ee.x+(tn-ee.x)*sn,vr=ee.z+(Ve-ee.z)*sn,ji=ee.y;if(Math.hypot(tn-ee.x,Ve-ee.z)>14)ee.x=tn,ee.z=Ve,ee.y=Vi;else{let In=1/Math.max(Pt,.001),ds=1-Math.exp(-Pt*12);ee.vx+=((Mn?Je[6]/10:(xr-ee.x)*In)-ee.vx)*ds,ee.vz+=((Mn?Je[8]/10:(vr-ee.z)*In)-ee.vz)*ds,ee.x=xr,ee.z=vr}ee.y+=(Vi-ee.y)*sn;let To=ee.on;ee.on=!vi,Mn?ee.vy=vi?Je[7]/10:0:ee.vy=vi?(ee.y-ji)/Math.max(Pt,.001):0,ee.on&&!To&&(ee.sv+=4),ee.sv+=(-340*ee.sq-19*ee.sv)*Math.min(Pt,.05),ee.sq=Math.max(-.3,Math.min(.5,ee.sq+ee.sv*Math.min(Pt,.05))),ee.stun=Je[5]&2?1:0,ee.dive=Je[5]&32?1:0,ee.slide=Je[5]&64?1:0,ee.gu=Je[5]&128?1:0,ee.out=!!(Je[5]&4),$.on=!0,$.end=!!(B.p[5]&16),$.n=B.n,$.at=S;let Vr=B.p[3]/100-ee.yaw;if(ee.yaw+=Math.atan2(Math.sin(Vr),Math.cos(Vr))*sn,$.s=B.p[4],$.fin=!!(B.p[5]&8),$.f&&Ue($.f,ee,Pt),!(Ie<0||ee.out)){if(ee.on&&e.type==="boden"){let In=ls(e,ee.x,ee.z,ee.y+.5);In&&In.p.tile===0&&Math.abs(In.y-ee.y)<.6&&(In.p.tile=.5)}for(let In of e.ob)In.k==="tuer"&&In.soft&&!In.open&&Math.abs(ee.z-In.z)<.6&&Math.abs(ee.x-In.x)<1&&(In.open=.001);if(e.surv&&B.m&&e.mg.forEach((In,ds)=>{B.m>>ds&1&&(In.got=!0)}),!P&&!W.dead&&!W.out&&(Jd(e,W,ee),Array.isArray(B.s)&&B.s[0]===t.id&&B.s[3]!==$.sn)){let In=$.sn===void 0&&B.s[3]>1;if($.sn=B.s[3],!In&&!(W.inv>0)){let ds=Math.hypot(+B.s[1]||0,+B.s[2]||0)||1;La(W,W.vx*.25+B.s[1]/ds*10.5,5,W.vz*.25+B.s[2]/ds*10.5),W.inv=t.type==="sumo"?.9:1.5,bn=.6,fi=.06,An(100),Ee(80,.2),rn(B.n+" schubst dich!",Es),R(W.x,W.y+.8,W.z,14,[Vn,"#fff"],6)}}}}for(let[B,$]of U)Qt.has(B)||($.on=!1,$.f&&($.f.r.visible=$.f.s.visible=!1));if(H>0&&(H-=Pt,H<=0&&we.classList.remove("cd")),t.send&&(Ft||S-Y>170)){Y=S,Ft=!1;let B=0;e.mg.forEach(($,ee)=>{$.mine&&ee<30&&(B|=1<<ee)}),t.send([Math.round(W.x*10),Math.round(W.y*10),Math.round(W.z*10),Math.round(W.yaw*100),W.sips,(W.on?0:1)|(W.stun>0?2:0)|(W.out||W.dead?4:0)|(W.fin?8:0)|(P?16:0)|(W.dive?32:0)|(W.slide>0?64:0)|(W.gu>0?128:0),Math.round(W.vx*10),Math.round(W.vy*10),Math.round(W.vz*10)],Fe,B)}for(let B in fe){let{m:$,L:ee}=fe[B];for(let Je=0;Je<ee.length;Je++){let On=ee[Je];Q.position.set(On.x,On.y,On.z),Q.quaternion.copy(On.q),Q.scale.setScalar(On.on?1:0),Q.updateMatrix(),$.setMatrixAt(Je,Q.matrix)}$.instanceMatrix.needsUpdate=!0}for(let B=0;B<w;B++){let $=nt[B];if($.l>0){$.l-=Pt,$.vy-=22*Pt;let ee=1-.6*Pt;$.vx*=ee,$.vz*=ee,$.x+=$.vx*Pt,$.y+=$.vy*Pt,$.z+=$.vz*Pt,$.y<$.f+.06&&$.vy<0&&$.y>$.f-.7&&($.y=$.f+.06,$.vy=$.vy<-2?-$.vy*.38:0,$.vx*=.6,$.vz*=.6,$.w.multiplyScalar(.5));let Je=$.w.length();Je>.1&&$.q.premultiply(Pe.setFromAxisAngle(Lt.copy($.w).divideScalar(Je),Je*Pt)).normalize(),Q.position.set($.x,$.y,$.z),Q.quaternion.copy($.q);let On=Math.min(1,$.l*3);Q.scale.set($.sx*On,$.sy*On,$.sz*On)}else Q.scale.setScalar(0);Q.updateMatrix(),V.setMatrixAt(B,Q.matrix)}V.instanceMatrix.needsUpdate=!0,Q.quaternion.identity();for(let B=0;B<st;B++){let $=ct[B];if($.l>0){$.l-=Pt,$.vy-=18*Pt;let ee=1-1.3*Pt;$.vx*=ee,$.vz*=ee,$.x+=$.vx*Pt,$.y+=$.vy*Pt,$.z+=$.vz*Pt,$.y<$.f+.08&&$.vy<0&&$.y>$.f-.6&&($.y=$.f+.08,$.vy=$.vy<-1.5?-$.vy*.45:0,$.vx*=.65,$.vz*=.65)}Q.position.set($.x,$.y,$.z),Q.scale.setScalar($.l>0?Math.min(1,$.l*3)*($.s||1):0),Q.updateMatrix(),et.setMatrixAt(B,Q.matrix)}et.instanceMatrix.needsUpdate=!0;let ye=[...U.values()].filter(B=>B.on&&!B.end&&B.f),pt=W;if(P&&S-P>1700&&ye.length){ye.sort(($,ee)=>$.p.z-ee.p.z);let B=ye.find($=>$===e.watch&&!$.p.out)||ye.find($=>!$.p.out)||ye[0];e.watch!==B&&(de.gy=B.p.y),e.watch=B,pt=B.p,i.classList.add("sp"),a(".rc-w").textContent="Live: "+B.n}let Kt=e.surv,le=1-Math.exp(-Pt*(Ie<0?1.6:6.5)),ke=Math.hypot(pt.vx,pt.vz),We=1-Math.exp(-Pt*3.2);(pt.on||pt.y<de.gy-1.2||pt.y>de.gy+3)&&(de.gy=pt.y);let Xe=pt===W&&W.dead?Math.max(W.y,(W.cp?W.cp.y:0)-(e.rin?45:1.2)):de.gy+(pt.y-de.gy)*.35,Qe=e.rin?e.rin.z0-pt.z:-1,qn=Qe>-4&&e.rin&&Qe<e.rin.L;if($t.x+=(ne(pt.vx,-9,9)-$t.x)*We,$t.z+=(ne(pt.vz,-16,9)-$t.z)*We,Ie<0){let B=Math.max(0,Math.min(1,(-Ie-.4)/2.9));K.set(Math.sin(B*2.4)*7*B,Xe+5+B*2.5,pt.z+(Kt?13:10.5)-B*(Kt?0:16))}else qn?K.lerp(be.set(pt.x*.9+e.rin.cx(Math.max(0,Qe))*.1-$t.x*.12,Xe+5.4,pt.z+7.8),1-Math.exp(-Pt*9)):K.lerp(be.set((Kt?pt.x*.55:pt.x*.62)+$t.x*.12,Xe+(Kt?9.2:5.1),pt.z+(Kt?10.8:9.4)),le);qn?Ht.lerp(be.set(e.rin.cx(Math.min(e.rin.L,Qe+9))*.55+pt.x*.45,Xe-1.6,pt.z-7),1-Math.exp(-Pt*7)):Ht.lerp(be.set((Kt?pt.x*.7:pt.x*.8)+$t.x*(Kt?.1:.22),Xe+(Kt?0:.9),pt.z-(Kt?1.6:4.6)+$t.z*(Kt?.08:.16)),Ie<0?1:le);let ai=s?66:ne(64+Math.max(0,ke-4)*(qn?1.15:1.5)+(pt.dive?3:0),64,80);de.fov+=(ai-de.fov)*(1-Math.exp(-Pt*4)),Math.abs(h.fov-de.fov)>.05&&(h.fov=de.fov,h.updateProjectionMatrix()),bn*=Math.pow(.006,Pt);let Cn=s?0:Math.min(1,bn)*.55;h.position.copy(K),h.position.x+=(Math.sin(S*.071)+Math.sin(S*.113+1))*.5*Cn,h.position.y+=(Math.sin(S*.083+2)+Math.sin(S*.131))*.5*Cn-ne(pt.sq||0,-.2,.4)*.5,h.lookAt(Ht),s||(de.ro+=(ne(-$t.x*(qn?.014:.005),-.12,.12)-de.ro)*We,h.rotateZ(de.ro+Math.sin(S*.05)*.02*Cn)),e.sky.position.copy(h.position),u.position.set(W.x+5,W.y+14,pt.z+8),c.render(f,h);let Rn=Math.max(0,Math.ceil(e.limit-Math.max(0,Ie))),jn=[...U.values()].filter(B=>B.f);if(a(".rc-m").textContent=W.sips,a(".rc-t").textContent=Rn+" s",a(".rc-t").classList.toggle("lo",Rn<11),a(".rc-p").textContent=Kt?"\u2665".repeat(Math.max(0,W.lives)):Math.round(Math.max(0,Math.min(1,W.best))*100)+" %",!Kt){let B=a(".rc-b");for(B.me||(B.me=document.createElement("img"),B.me.className="me",B.me.src=t.head||n+"h"+t.a+".webp",B.me.onerror=()=>{B.me.onerror=null,B.me.src=n+"h"+t.a+".webp"},B.ot=[]);B.ot.length<jn.length;){let ee=document.createElement("i");B.ot.push(ee),B.append(ee)}B.lastChild!==B.me&&B.append(B.me);let $=ee=>Math.max(0,Math.min(1,ee))*88+"%";jn.forEach((ee,Je)=>B.ot[Je].style.bottom=$(ee.fin?1:(2-ee.p.z)/e.len)),B.me.style.bottom=$(W.best)}t.type==="sumo"&&!P&&!W.out&&t.count>1&&U.size>=t.count-1&&[...U.values()].every(B=>B.end)&&(e.last=e.last||Ie,Ie-e.last>1.5&&(P=S,_e=Ie,Ft=!0,rn("LETZTER IM RING!",pr,1))),!P&&(W.fin||W.out||Ie>=e.limit)&&(P=S,_e=Ie,Ft=!0,!W.fin&&!W.out&&rn(Kt?"\xDCBERLEBT!":"Zeit ist um",Kt?pr:Es,1)),P&&S-P>(W.fin?2300:1700)&&(!ye.length||Ie>e.limit+1.5)&&(r=!0,ve(),Rs(Ae()))}return Bi=requestAnimationFrame(qe),ft}var qu={};nf(qu,{_t:()=>M_,editor:()=>y_,geometry:()=>Gu,kontur:()=>Xu,material:()=>Wu,portrait:()=>g_,pruefe:()=>Vu,spitzname:()=>Fu,standard:()=>wo,wabbler:()=>pp,zufall:()=>lp});var za=["#e23b34","#ff7a1a","#ffc21e","#3fae49","#0f8f86","#2b6fe0","#3a2fa0","#8a35c9","#ff3f9c","#f3eee4","#7a4a26","#24222c"],Uu=["Ketchuprot","Aperol","Senfgelb","Wiesengr\xFCn","Bergsee","Blauer Montag","Mitternacht","Gl\xFChwein","Kitschpink","Vereinsweiss","Kakao","Kneipenschwarz"],Jc=["#1d1a22","#4a2a16","#8a5426","#e8b83f","#f4ecd6","#c8431c","#a3a6b0","#ff3f9c","#29c7e8","#4fd14a","#8a35c9","#fff7d0"],tp=["Rabenschwarz","Kaffeesatz","Haselnuss","Blond","Wasserstoff","Karotte","Grossvater","Kaugummi","Schwimmbad","Giftgr\xFCn","Lila Laune","Senior"],Bu=[["K\xE4sebleich","#f6d8c2"],["Rosig","#f2a98a"],["Solarium","#e07a30"],["Oliv","#c08a56"],["Braun","#8d5532"],["Dunkelbraun","#5a3322"],["Sonnenbrand","#ee5a48"],["Sumpfgr\xFCn","#6fb03a"],["Blau gemacht","#4a8fe0"],["Emmentaler","#ffc93c"],["Fell","#8a5530"],["Gold","#ffb52e"],["Granit","#8d94a3"],["Kuhfleck","#f4efe8"],["Aubergine","#8b46b8"],["Zombie","#9db58c"]],a_=["Goldkette","Zigarre","Pflaster","Tattoo","Rucksack-Fass","Fl\xFCgel","Teufelsschwanz","Gipsarm","Schwimmring","Sonnenbrille","Bier in der Hand","Heldenumhang"],ep=["Uni","Leopard","Neon","Bierdeckel","Geh\xE4kelt","Streifen","Punkte","Bl\xFCemli"],o_=["fein","tri","band","balk","retro","suit","shirt","hawaii","dirndl","smok","jack","weste","ringel","latz","ritter","fummel"],c_=["bshort","eng","bhose","jogg","herz","jeans","leder","mini","tutu","kilt","tanga","schlag"],So=[["kf","Figur","l",["Birne","Fass","Spargel","Muskelberg","Kugel","Wurst","K\xFChlschrank","Humpen","Sanduhr","Kartoffel","Normal"]],["gr","Gr\xF6sse","s",["Gartenzwerg","T\xFCrrahmen"]],["sk","Haut","l",Bu.map(i=>i[0])],["ba","Bierbauch","s",["Fastenzeit","Drillinge"]],["br","Oberweite","s",["B\xFCgelbrett","Airbags"]],["hi","Hintern","s",["Brettflach","Sofa"]],["mu","Muskeln","s",["Pudding","Beton"]],["al","Arme","s",["T-Rex","Gorilla"]],["bl","Beine","s",["Dackel","Giraffe"]],["ko","Kopf","s",["Erbse","Planet"]],["ha","Hals","s",["Kein Hals","Schwan"]],["kp","Kopfform","l",["Murmel","Ei","Hamster","Klotz","Gurke","K\xFCrbis","Zipfel","Kinnlade"]],["au","Augen","l",["B\xF6ser Blick","Schielend","Veilchen","Zyklop","Glubsch","Laserblick","Schlafzimmer","Stielaugen","Verkatert","K.O.","Augenklappe","Gross und klein","Treuherzig"]],["bu","Brauen","l",["Keine","Stinksauer","Monobraue","Urwald","Gezupft","Skeptisch","Schlicht"]],["na","Nase","l",["Stups","Kartoffel","S\xE4ufernase","R\xFCssel","Schweiner\xFCssel","Hexe","Clown","L\xFCgner","Boxer","Schnabel"]],["ng","Nasengr\xF6sse","s",["Pickel","Vorbau"]],["mo","Mund","l",["Fieses Grinsen","Goldzahn","Zahnl\xFCcke","\xDCberbiss","Schlauchboot","Zunge raus","Reissz\xE4hne","Beleidigt","Gebr\xFCll","Goldgrill","L\xE4cheln"]],["oh","Ohren","l",["Normal","Segelohren","Elf","Schwein","Esel","Blumenkohl","Weggebissen"]],["hr","Haare","l",["Glatze","Vokuhila","Irokese","Halbglatze","Dutt","Dauerwelle","Topfschnitt","Z\xF6pfe","Schmalzlocke","Steckdose","Afro","Matte"]],["hc","Haarfarbe","c",tp,Jc],["bt","Bart","l",["Keiner","Dreitagebart","Schnauz","Vollbart","Vikingerzopf","Ziegenbart","Balken","Koteletten"]],["kb","K\xF6rperhaar","s",["Glatt wie ein Aal","Gorilla"]],["bf","Haarkleid","l",["\xDCberall","Brustteppich","Herz-Frisur","Rasierte Linie","R\xFCckenpelz","Pelzbeine","Achselwald","Bauchlocken"]],["bc","Farbe K\xF6rperhaar","c",tp,Jc],["hu","Hut","l",["Nichts","Bierhelm","Wikinger","P\xF6mpel","Krone","Verkehrskegel","Fondue-Topf","Sombrero","Zylinder","Unterhose","Klobrille","Ananas"]],["ob","Oberteil","l",["Tr\xE4gershirt","Triangel-Bikini","Bandeau-Bikini","R\xFCschen-Bikini","Retro-Badeanzug","Badeanzug","T-Shirt","Hawaiihemd","Dirndl","Smoking","Lederjacke","Warnweste","Strickpulli","Latzhose","Ritter","Leofummel"]],["om","Muster oben","l",ep],["oc","Farbe oben","c",Uu,za],["un","Unterteil","l",["Badeshorts","Enge Badehose","Bikinihose","Jogginghose","Herzchen-Boxer","Jeans","Lederhose","Minirock","Tutu","Schottenrock","Tanga \xFCber Leggins","Schlaghose"]],["um","Muster unten","l",ep],["uc","Farbe unten","c",Uu,za],["sc","Schuhe","l",["Turnschuhe","Gummistiefel","Sandalen mit Socken","High Heels","Clownlatschen","Barfuss","Flossen","Pl\xFCschfinken","Cowboystiefel"]],["sf","Schuhfarbe","c",Uu,za],["ex","Extras","x",a_]],Nu=[["K\xF6rper",[["Form",["kf"]],["Masse",["gr","ko","ha","al","bl"]]]],["Kurven",[["",["ba","br","hi","mu"]]]],["Gesicht",[["Augen",["au"]],["Brauen",["bu"]],["Nase",["ng","na"]],["Mund",["mo"]],["Ohren",["oh"]],["Kopfform",["kp"]]]],["Haare",[["Kopf",["hr"]],["Bart",["bt"]],["K\xF6rper",["kb","bf"]]]],["Kleider",[["Oben",["ob","om"]],["Unten",["un","um"]],["Schuhe",["sc"]],["Hut",["hu"]]]],["Farben",[["",["sk","hc","oc","uc","sf","bc"]]]],["Extras",[["",["ex"]]]]],l_={kf:10,au:12,bu:0,na:0,mo:10,oh:0,kp:0,hr:0,bt:0,bf:0,ob:0,om:0,un:0,um:0,sc:5,hu:0},h_={hc:"Haare",bc:"K\xF6rperhaar",oc:"Oben",uc:"Unten",sf:"Schuhe",sk:"Haut"},np=new Set(["kp","oh","au","bu","na","ng","mo","hr","bt","hu"]),Br="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-",ip=So.length+3,cp=i=>{let t=7;for(let e=0;e<i.length;e++)t=(t*31+i.charCodeAt(e))%4093;return Br[t&63]},Mo=i=>{let t="1";for(let e of So){let n=i[e[0]]|0;t+=e[2]==="x"?Br[n&63]+Br[n>>6&63]:Br[n]}return t+cp(t)},Ji=i=>{if(typeof i!="string"||i.length!==ip||i[0]!=="1"||!/^[A-Za-z0-9_-]+$/.test(i)||cp(i.slice(0,-1))!==i[ip-1])return null;let t={},e=1;for(let n of So)if(n[2]==="x"){let s=Br.indexOf(i[e])+Br.indexOf(i[e+1])*64;if(s>=1<<n[3].length)return null;t[n[0]]=s,e+=2}else{let s=Br.indexOf(i[e++]);if(s>=(n[2]==="s"?21:n[3].length))return null;t[n[0]]=s}return t},Vu=i=>Ji(i)?i:null,u_={kf:10,gr:12,sk:1,ba:9,br:2,hi:7,mu:7,al:11,bl:12,ko:5,ha:6,kp:7,au:12,bu:6,na:1,ng:9,mo:10,oh:0,hr:3,hc:1,bt:2,kb:7,bf:1,bc:1,hu:0,ob:0,om:0,oc:9,un:0,um:0,uc:5,sc:2,sf:5,ex:0},wo=i=>Mo({...u_,...i==="w"?{kf:8,ba:5,br:9,hi:10,mu:5,kp:1,hr:5,hc:2,bt:0,kb:0,bc:2,na:0,mo:4,ob:1,oc:0,un:2,uc:0,sc:3,sf:0}:i==="d"?{ba:7,br:6,hi:9,hr:2,hc:7,bt:1,bc:7,mo:0,oc:4,uc:2,sc:8}:{}}),f_=[[9,5,0],[0,9,5],[2,5,9],[8,4,9],[3,2,9],[1,6,9],[7,2,9],[4,1,9],[11,0,9],[9,0,11],[5,1,9],[8,11,9],[2,11,0],[4,9,1],[6,2,9],[9,3,2]],lp=()=>{let i=Math.random,t=f=>Math.floor(i()*f),e=f=>f[t(f.length)],n=Ji(wo(e(["m","w","d"]))),s={...n};s.kf=e([10,10,0,1,3,4,5,6,8,9,2,7]);for(let f of["gr","al","bl","ko","ha","mu","hi","ba"])s[f]=Math.max(0,Math.min(f==="ko"?8:14,n[f]-3+t(7)));n.br&&(s.br=5+t(6)),s.sk=i()<.7?t(6):6+t(10),i()<.4&&(s.kp=t(8)),s.oh=i()<.65?0:t(7),s.bu=e([0,6,6,6,1,3,5]);let r=["ba","br","hi","mu","al","bl","ha","ng","kb"],a=1+t(2);for(;a>0;a--){let f=r.splice(t(r.length),1)[0];f==="kb"?(s.kb=13+t(8),s.bf=t(8)):f==="ng"?(s.ng=17+t(4),s.na=1+t(9)):(f==="al"||f==="bl")&&i()<.35?s[f]=t(2):s[f]=16+t(5)}i()<.55?s.au=t(12):i()<.6&&(s.mo=t(10)),!s.na&&i()<.5&&(s.na=1+t(9)),s.hr=i()<.25?0:1+t(11),s.hc=e([0,1,2,3,5,6,0,1,2,3,7,8]),s.bc=s.hc,i()<.35&&(s.bt=1+t(7)),(s.sk===4||s.sk===5)&&[0,4,5,8].includes(s.mo)&&(s.mo=10);let o=e(f_);s.oc=o[0],s.uc=o[1],s.sf=o[2],(s.sk<2||s.sk===12||s.sk===13)&&(s.oc===9&&(s.oc=s.sf===9?0:s.sf),s.uc===9&&(s.uc=s.oc===5?0:5));let c=t(5);if(c===0?(s.ob=1+t(3),s.un=2,s.uc=s.oc):c===1?s.ob=4+t(2):c===2?(s.ob=0,s.un=t(2)):(s.ob=e([6,7,8,9,10,11,12,13,14]),s.un=e(s.ob===8?[7,9]:s.ob===9?[3,5]:s.ob===6?[0,3,5,6]:[0,3,5,9])),i()<.4&&s.ob!==4&&s.ob!==7){let f=1+t(7);c===0?s.om=s.um=f:s.ob<7||s.ob===12?s.om=f:s.un<3&&(s.um=f)}s.sc=e([5,0,0,1,2,3,4,6,7,8]);let l=i();return l<.32?s.hu=1+t(11):l<.6&&(s.ex=1<<t(12)),Mo(s)},sp={A:["Alois","Anni"],B:["Beat","Berta","Bruno"],D:["Dora","D\xF6lf","Dorli"],E:["Edi","Elsi"],F:["Fritz","Frieda"],G:["Gusti","Gerda"],H:["Hansruedi","Heidi","Housi"],I:["Ida","Igor"],J:["Jakob","Jolanda"],K:["Kari","K\xE4thi","K\xF6bi"],L:["Luggi","Lisbeth"],M:["Max","Margrit","Migg"],N:["Noldi","Nelly"],O:["Otto","Olga"],P:["P\xE4uli","Petra","Pius"],R:["Ruedi","R\xF6sli","Rolf"],S:["Sepp","Susi","S\xE4mi"],T:["Toni","Trudi"],U:["Ueli","Ursi"],V:["Vreni","Viktor"],W:["Werni","Walti","Wilma"],Z:["Zita","Zeno"]},Fu=i=>{let t=Ji(i);if(!t)return"Niemand";let e=0;for(let d of i)e=e*33+d.charCodeAt(0)>>>0;let n=[],s=(d,h)=>n.push([d,h]),r=(d,h,u,v)=>{let y=t[d];y>=15?s(y-9,h):u!==void 0&&y<=u&&s(6-y,v)};r("ba","Bierbauch"),r("br","Airbag"),r("hi","Sofa",0,"Flachland"),r("mu","Beton",1,"Pudding"),r("al","Gorilla",1,"T-Rex"),r("bl","Giraffen",1,"Dackel"),r("ko","Planeten",1,"Erbsen"),r("ha","Schwanen"),r("ng","Zinken"),r("gr","Leuchtturm",1,"Zwergen"),r("kb",["Pelzmantel","Teppich","Herzblatt","Rasierklingen","R\xFCckenpelz","Pelzbein","Achselwald","L\xF6ckli"][t.bf]);let a=(d,h,u)=>{let v=h[t[d]];v&&s(u+(e>>t[d]&3),v)};a("hu",[0,"Bierhelm","Wikinger","P\xF6mpel","Kr\xF6nchen","Kegel","Fondue","Sombrero","Zylinder","Unterhosen","Klobrillen","Ananas"],6),a("ob",[0,"Bikini","Bandeau","R\xFCschen","Badi","Badi",0,"Hawaii","Dirndl","Gala","Rocker","Baustellen",0,0,"Ritter","Leo"],3),a("au",[0,"Schiel","Veilchen","Zyklopen","Glubsch","Laser","Schlummer","Stielaugen","Kater","K.O.","Piraten","Wackel"],4),a("na",[0,"Kartoffel","Schnaps","R\xFCssel","S\xE4uli","Hexen","Clown","L\xFCgen","Boxer","Schnabel"],4),a("hr",[0,"Vokuhila","Iro","Tonsur","Dutt","Dauerwellen","Topf","Z\xF6pfli","Schmalz","Steckdosen","Afro","Matten"],3),a("sk",[0,0,"Solarium",0,0,0,"Sonnenbrand","Sumpf","Blaumacher","Emmentaler","Zottel","Goldbarren","Granit","Milchkuh","Auberginen","Zombie"],5),a("mo",[0,"Goldzahn","Zahnl\xFCcken","Biber","Schlauchboot","Schlabber","Beisser","Schmoll","Br\xFCll","Goldgrill"],3),a("kf",["Birnen","Fass","Spargel","Schrank","Kugel","Wurst","K\xFChlschrank","Humpen","Kurven","H\xE4rd\xF6pfel"],2),s(.5,["Normalo","Muster","Standard","Otto"][e%4]),n.sort((d,h)=>h[0]-d[0]);let o=n[0][1],c=sp[o[0].replace("\xC4","A").replace("\xD6","O")]||sp.H,l=c[e%c.length],f=["",""," der Dritte"," von Durst"," forte"," brutal"," vom Stammtisch"," im Ruhestand"," XXL"," von Sinnen"," senior"," ohne Plan"," aus der Badi"," mit Folgen"," daselbst"," vom Fach"][(e>>>7)%16];return o+"-"+l+(o.length+l.length<17?f:"")},nn=Math.PI,vn=i=>i<0?0:i>1?1:i,Me=(i,t,e)=>i+(t-i)*e,ki=(i,t,e)=>(e=vn((e-i)/(t-i)),e*e*(3-2*e)),Da=(i,t,e)=>{let n=e-Math.abs(i-t);return n>0?Math.min(i,t)-n*n/(4*e):Math.min(i,t)},gt=i=>{let t=new Ne(i);return[t.r,t.g,t.b]},ze=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],He=(i,t,e)=>[Me(i[0],t[0],e),Me(i[1],t[1],e),Me(i[2],t[2],e)],zu=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},xn=0,Hu=1,rp=2,xi=(i,t,e,n)=>{let s=1e3;for(let r=0;r<i.length;r++){let a=i[r],o;if(a[0]===xn){let c=t-a[2],l=e-a[3],f=n-a[4],d=a[5],h=a[6],u=a[7],v=c/d,y=l/h,m=f/u,p=Math.sqrt(v*v+y*y+m*m),I=v/d,T=y/h,b=m/u,F=Math.sqrt(I*I+T*T+b*b);o=F<1e-6?-Math.min(d,h,u):p*(p-1)/F}else if(a[0]===Hu){let c=t-a[2],l=e-a[3],f=n-a[4],d=a[5],h=a[6],u=a[7],v=(c*d+l*h+f*u)*a[10];v=v<0?0:v>1?1:v;let y=c-d*v,m=l-h*v,p=f-u*v;o=Math.sqrt(y*y+m*m+p*p)-a[8]-(a[9]-a[8])*v}else{let c=a[8],l=Math.abs(t-a[2])-a[5]+c,f=Math.abs(e-a[3])-a[6]+c,d=Math.abs(n-a[4])-a[7]+c,h=l>0?l:0,u=f>0?f:0,v=d>0?d:0;o=Math.sqrt(h*h+u*u+v*v)+Math.min(0,Math.max(l,f,d))-c}s=r?Da(s,o,a[1]):o}return s},hs=(i,t,e,n,s)=>{let r=[e[0]-t[0],e[1]-t[1],e[2]-t[2]];return[Hu,i,t[0],t[1],t[2],r[0],r[1],r[2],n,s,1/Math.max(1e-6,r[0]*r[0]+r[1]*r[1]+r[2]*r[2])]},Wn=(i,t,e)=>new G(i,t,e),$c=()=>new gn,Be=(i,t=[0,0,0],e=1)=>$c().compose(Wn(...i),new kn().setFromEuler(new zi(...t)),typeof e=="number"?Wn(e,e,e):Wn(...e)),ri=(i,t,e=1,n=0)=>{let s=new kn().setFromUnitVectors(Wn(0,0,1),Wn(...t).normalize());return n&&s.multiply(new kn().setFromAxisAngle(Wn(0,0,1),n)),$c().compose(Wn(...i),s,typeof e=="number"?Wn(e,e,e):Wn(...e))},Oi=(i,t)=>Wn(...t).applyMatrix4(i).toArray(),Ti=i=>{let t=Math.hypot(...i)||1;return i.map(e=>e/t)},us=Wn(0,0,0),ap=new $e,ku=class{constructor(t){this.p=[],this.n=[],this.c=[],this.k=[],this.w=[],this.i=[],this.o=[],this.ko=.85,this.q=t}put(t,e,n,s,r=0,a=null,o=0){let c=this.p.length/3,l=[9,9,9],f=[-9,-9,-9];a&&ap.getNormalMatrix(a);let d=a&&a.determinant()<0;for(let u=0;u<t.length;u++){us.set(t[u][0],t[u][1],t[u][2]),a&&us.applyMatrix4(a);let v=us.x,y=us.y,m=us.z;this.p.push(v,y,m),l[0]=Math.min(l[0],v),l[1]=Math.min(l[1],y),l[2]=Math.min(l[2],m),f[0]=Math.max(f[0],v),f[1]=Math.max(f[1],y),f[2]=Math.max(f[2],m),us.set(e[u][0],e[u][1],e[u][2]),a&&us.applyMatrix3(ap),us.normalize(),this.n.push(us.x,us.y,us.z);let p=typeof s=="function"?s(t[u],u):s;this.c.push(p[0],p[1],p[2]),this.k.push(r),this.w.push(typeof o=="function"?o(v,y,m):o)}let h=Math.min(1,this.ko)*vn((Math.hypot(f[0]-l[0],f[1]-l[1],f[2]-l[2])-.14)/.4);for(let u=0;u<t.length;u++)this.o.push(h);for(let u=0;u<n.length;u+=3)d?this.i.push(c+n[u],c+n[u+2],c+n[u+1]):this.i.push(c+n[u],c+n[u+1],c+n[u+2])}sph(t,e,n={}){let s=n.s||this.q(12),r=n.r||Math.max(4,Math.round(s*.6)),a=n.ang||nn,o=n.e||1,c=[],l=[],f=[],d=(h,u)=>Math.sign(h)*Math.pow(Math.abs(h),u);for(let h=0;h<=r;h++)for(let u=0;u<=s;u++){let v=a*h/r,y=u/s*2*nn,m=Math.sin(v)*Math.cos(y),p=Math.cos(v),I=Math.sin(v)*Math.sin(y);c.push(o<1?[d(m,o),d(p,o),d(I,o)]:[m,p,I]),l.push(o<1?[d(m,2-o),d(p,2-o),d(I,2-o)]:[m,p,I])}for(let h=0;h<r;h++)for(let u=0;u<s;u++){let v=h*(s+1)+u,y=v+s+1;h&&f.push(v,v+1,y),(h<r-1||a<nn-.01)&&f.push(v+1,y+1,y)}this.put(c,l,f,e,n.kd||0,t,n.wb||0)}ball(t,e,n,s={}){this.sph(Be(t,s.rot||[0,0,0],e),n,s)}lathe(t,e,n,s={}){let r=this.ko;this.ko*=1.6;let a=s.s||this.q(18),o=e.length-1,c=[];for(let l=0;l<o;l++){let f=e[l],d=e[l+1],h=Math.hypot(d[0]-f[0],d[1]-f[1])||1;c.push([(d[1]-f[1])/h,-(d[0]-f[0])/h])}for(let l=0;l<o;l++){let f=[],d=[],h=[],u=e[l],v=e[l+1],y=c[l],m=T=>{let b=c[T];return b&&b[0]*y[0]+b[1]*y[1]>.62?[b[0]+y[0],b[1]+y[1]]:y},p=m(l-1),I=m(l+1);for(let T=0;T<=a;T++){let b=T/a*2*nn,F=Math.sin(b),z=Math.cos(b);if(f.push([u[0]*F,u[1],u[0]*z],[v[0]*F,v[1],v[0]*z]),d.push([p[0]*F,p[1],p[0]*z],[I[0]*F,I[1],I[0]*z]),T<a){let M=T*2;u[0]>1e-4&&h.push(M,M+2,M+1),v[0]>1e-4&&h.push(M+2,M+3,M+1)}}this.put(f,d,h,v[2]||n,v[3]??(s.kd||0),t,s.wb||0)}this.ko=r}tube(t,e,n,s={}){let r=s.n||this.q(Math.max(6,t.length*3)),a=s.s||this.q(8),o=!!s.closed,c=new Nr(t.map(m=>Wn(...m)),o,"centripetal"),l=typeof e=="number"?()=>e:m=>{let p=m*(e.length-1),I=Math.min(e.length-2,p|0);return Me(e[I],e[I+1],p-I)},f=[],d=[],h=[],u=null,v=0,y=(m,p,I,T)=>{let b=u?u.clone():Math.abs(p.y)>.9?Wn(1,0,0):Wn(0,1,0);b.sub(p.clone().multiplyScalar(b.dot(p))).normalize(),u=b.clone();let F=p.clone().cross(b);for(let z=0;z<=a;z++){let M=z/a*2*nn,D=b.clone().multiplyScalar(Math.cos(M)).add(F.clone().multiplyScalar(Math.sin(M))),C=s.fl?b.clone().multiplyScalar(Math.cos(M)*s.fl).add(F.clone().multiplyScalar(Math.sin(M))):D;f.push(m.clone().addScaledVector(C,I).toArray());let E=D.clone();T&&E.multiplyScalar(.5).addScaledVector(p,T),d.push(E.normalize().toArray())}v++};for(let m=0;m<=r;m++){let p=m/r,I=c.getPoint(p),T=c.getTangent(p),b=l(p);!o&&!m&&b>.004&&(y(I.clone().addScaledVector(T,-b),T,b*.05,-2),y(I.clone().addScaledVector(T,-b*.65),T,b*.72,-.8)),y(I,T,b),!o&&m===r&&b>.004&&(y(I.clone().addScaledVector(T,b*.65),T,b*.72,.8),y(I.clone().addScaledVector(T,b),T,b*.05,2))}for(let m=0;m<v-1;m++)for(let p=0;p<a;p++){let I=m*(a+1)+p,T=I+a+1;h.push(I,I+1,T,I+1,T+1,T)}this.put(f,d,h,s.cf?(m,p)=>s.cf(Math.floor(p/(a+1))/(v-1)):n,s.kd||0,s.m||null,s.wb||0)}torus(t,e,n,s,r={}){this.tube(Array.from({length:8},(a,o)=>[Math.cos(o*nn/4)*e,0,Math.sin(o*nn/4)*e]),n,s,{...r,closed:!0,n:r.n||this.q(18),m:t})}tuft(t,e,n,s,r,a,o){let c=Ti([e[1]*n[2]-e[2]*n[1],e[2]*n[0]-e[0]*n[2],e[0]*n[1]-e[1]*n[0]]),l=Ti([c[1]*e[2]-c[2]*e[1],c[2]*e[0]-c[0]*e[2],c[0]*e[1]-c[1]*e[0]]),f=[],d=[],h=[0,1,2].map(y=>t[y]+e[y]*s*.5+n[y]*s*.32),u=[0,1,2].map(y=>t[y]+e[y]*s*.46+n[y]*s*1.05);for(let[y,m]of[[t.map((p,I)=>p-e[I]*.015),r],[h,r*.78]])for(let p=0;p<3;p++){let I=p/3*2*nn+.5,T=[0,1,2].map(b=>c[b]*Math.cos(I)+l[b]*Math.sin(I));f.push(y.map((b,F)=>b+T[F]*m)),d.push(T.map((b,F)=>b+e[F]*.7))}f.push(u),d.push(n);let v=[];for(let y=0;y<3;y++){let m=(y+1)%3;v.push(y,3+y,m,m,3+y,3+m,3+y,6,3+m)}this.put(f,d,v,(y,m)=>m<3?ze(a,.75):m<6?a:ze(a,1.35),.4,null,o)}sheet(t,e,n={}){let s=t.length,r=t[0].length,a=t.flat(),o=a.map(()=>[0,0,0]),c=[];for(let d=0;d<s-1;d++)for(let h=0;h<r-1;h++){let u=d*r+h;c.push(u,u+r,u+1,u+1,u+r,u+r+1)}for(let d=0;d<c.length;d+=3){let h=a[c[d]],u=a[c[d+1]],v=a[c[d+2]],y=u.map((I,T)=>I-h[T]),m=v.map((I,T)=>I-h[T]),p=[y[1]*m[2]-y[2]*m[1],y[2]*m[0]-y[0]*m[2],y[0]*m[1]-y[1]*m[0]];for(let I=0;I<3;I++)for(let T=0;T<3;T++)o[c[d+I]][T]+=p[T]}if(n.wrap)for(let d=0;d<s;d++){let h=o[d*r],u=o[d*r+r-1];for(let v=0;v<3;v++)h[v]=u[v]=h[v]+u[v]}for(let d of o){let h=Math.hypot(...d)||1;d[0]/=h,d[1]/=h,d[2]/=h}let l=a.map(()=>null);if(n.two&&!n.roh)for(let d=0;d<s;d++)for(let h=0;h<r;h++){let u=d*r+h,v=d===s-1?[u,u-r]:!n.wrap&&h===0?[u,u+1]:!n.wrap&&h===r-1?[u,u-1]:null;v&&(l[u]=Ti(a[v[0]].map((y,m)=>y-a[v[1]][m])))}let f=d=>o.map((h,u)=>l[u]?h.map((v,y)=>v*d+l[u][y]*.9):h.map(v=>v*d));this.put(a,f(1),c,e,n.kd||0,null,n.wb||0),n.two&&this.put(a.map((d,h)=>d.map((u,v)=>u-o[h][v]*.012)),f(-1),c.map((d,h)=>h%3===1?c[h+1]:h%3===2?c[h-1]:d),n.two,n.kd||0,null,n.wb||0)}},d_=[[1.1,.36,.29,.47,.39,.62,.46],[1.15,.54,.43,.66,.55,.55,.45],[1.42,.27,.2,.23,.18,.28,.2],[1.28,.7,.4,.46,.32,.4,.3],[1.2,.5,.46,.78,.72,.5,.46],[1.5,.44,.38,.46,.4,.44,.38],[1.35,.62,.4,.62,.4,.62,.4],[1.25,.55,.5,.57,.52,.62,.56],[1.3,.45,.32,.27,.23,.54,.37],[1.2,.5,.4,.6,.46,.48,.42],[1.22,.46,.35,.45,.36,.47,.37]],op=12e3,dn=17,kt=.3;function bo(i,t={}){let e=!!t.kopf,n=g=>i.ex>>g&1,s=g=>i[g]/20,r=d_[i.kf],a=zu(i.kf*97+i.sk*13+i.na),o=t.h>.11||t.gr>1.3,c=g=>Math.max(3,Math.round(g*(o?.62:t.sp||.86))),l=s("mu"),f=s("ba"),d=s("br"),h=s("hi"),u=o_[i.ob],v=c_[i.un],y=u==="latz"||u==="retro"||u==="suit",m=Me(.3,1.45,s("bl")),p=r[0],I=Me(-.12,.85,s("ha")*s("ha")*.75+s("ha")*.25),T=Me(.62,1.5,s("ko")<.5?s("ko")*.9:Me(.45,1,(s("ko")-.5)*2)),b=m+p*.86,F=m+p,z=[],M=[],D=[],[,C,E,k,j,Z,it]=r,wt=1+l*.18;i.kf===6?z.push([rp,.1,0,m+p*.5,0,.62,p*.54,.4,.2]):i.kf===7?z.push(hs(.1,[0,m+.42,0],[0,m+p-.34,0],.58,.54),[xn,.08,0,m+.2,0,.66,.24,.6]):i.kf===4?z.push([xn,.15,0,m+p*.5,0,.78,.7,.72],[xn,.2,0,m+p*.84,0,.42,.24,.36]):(z.push([xn,.2,0,m+p*.76,0,C*wt,p*.3,E],[xn,.28,0,m+p*.45,0,k,p*.34,j],[xn,.24,0,m+p*.17,0,Z,p*.27,it]),i.kf===5&&z.push([xn,.2,0,m+p*.6,0,.45,p*.3,.39]),i.kf===9&&z.push([xn,.15,.3,m+p*.62,.12,.32,.3,.3],[xn,.12,.36,m+p*.24,-.05,.3,.26,.3]));let ot=g=>{let x=0,_=2;for(let A=0;A<14;A++){let L=(x+_)/2;xi(z,0,g,L)<0?x=L:_=L}return x},Dt=g=>{let x=0,_=2;for(let A=0;A<14;A++){let L=(x+_)/2;xi(z,L,g,0)<0?x=L:_=L}return x},tt=Dt(m+p*.74),Wt=Dt(m+p*.4),ce=ot(m+p*.4),me=ot(m+p*.72),Pe=ot(m+p*.17),Ge=m+p*.4,yt=Me(0,.78,f),Lt=[0,Ge-yt*.12,ce-.12+yt*.38];f>.04&&z.push([xn,.22,...Lt,Math.max(Wt*.86,yt*1.02)+.02,Math.max(.3,yt*.92),yt*.82+.1]),l>.35&&d<.35&&z.push([xn,.09,tt*.42,m+p*.76,me-.06,tt*.42,.17,.1+l*.08]);let It=d<.04?0:Me(.13,.56,d),Et=[Math.max(It*.82,tt*.42),m+p*.74-It*.42,me-.05+It*.52];It&&z.push([xn,Me(.12,.07,d),...Et,It,It*1.04,It*.98]);let he=Me(0,.62,h),ne=[Math.max(he*.78,.16),m+p*.12+he*.22,-Pe+.1-he*.45];h>.04&&z.push([xn,.09,...ne,he+.03,he+.02,he+.02]);let Te=.15+l*.12+T*.03,Ue=i.kp,W=.6*T,Gt=[[1,1,.95],[.92,1.14,.93],[1.05,1.02,.95],[.94,.98,.86],[.74,1.32,.78],[1.3,.88,1.02],[.98,1.2,.93],[.97,1.05,.93]][Ue],U=W*Gt[0],st=W*Gt[1],et=W*Gt[2],ct=F+I+st*.86,Q=[0,ct,.04+W*.06],Se=W*.35;Ue===1?D.push([xn,Se,0,ct+st*.2,Q[2],U,st*.8,et],[xn,Se,0,ct-st*.35,Q[2]+.02,U*.74,st*.65,et*.8]):Ue===2?D.push([xn,Se,0,ct+st*.35,Q[2],U*.74,st*.65,et*.8],[xn,Se,0,ct-st*.35,Q[2],U*.92,st*.6,et*.92],[xn,Se*.5,U*.55,ct-st*.42,Q[2]+et*.4,U*.44,st*.36,et*.42]):Ue===3?D.push([rp,.1,0,ct,Q[2],U,st,et,W*.34]):Ue===6?D.push([xn,Se,0,ct-st*.25,Q[2],U,st*.75,et],hs(Se,[0,ct,Q[2]],[0,ct+st*.85,Q[2]-et*.12],U*.7,U*.2)):Ue===7?D.push([xn,Se,0,ct+st*.18,Q[2],U*.92,st*.82,et],[xn,Se,0,ct-st*.58,Q[2]+et*.3,U*.78,st*.42,et*.72],[xn,Se*.3,U*.24,ct-st*.7,Q[2]+et*.88,U*.22,st*.2,et*.16]):D.push([xn,Se,0,ct,Q[2],U,st,et]),z.push(hs(.12,[0,m+p*.84,0],[0,ct-st*.55,Q[2]*.6],Te*1.25,Te)),l>.5&&z.push(hs(.12,[0,F+.05,-.02],[tt*.75,b+.02,-.02],.1+l*.08,.1));let ie=.15+l*.08+Math.min(.09,Z*.12),R=Math.max(ie+.03,Math.min(Z*.55,.34)),w=R+.05,V=i.sc,nt=V===3?.27:0,Mt=V===4?.62:V===6?.78:V===7?.42:.36,vt=V===4?.17:V===6?.13:V===7?.19:.145,fe=[w,.16+nt,-.03],At=[w+Mt*.32,vt*(V===6?.5:.8),-.03+Mt*.95];M.push(hs(.05,[R,m+.12,0],[Me(R,w,.5),Me(m,.16,.5),.03],ie*1.3,ie),hs(.08,[Me(R,w,.5),Me(m,.16,.5),.03],fe,ie,V===1||V===8?ie*1.05:ie*.78),hs(.08,fe,At,vt*.95,vt*1.12)),V===4&&M.push([xn,.08,At[0],.2,At[2]-.02,.24,.21,.26]),V===6&&M.push([xn,.1,At[0],.05,At[2]+.02,.3,.09,.3]),V===8&&M.push(hs(.06,At,[At[0]+.05,.09,At[2]+.14],vt*.8,.05));let Xt=n(10),Le=n(7),zt=Me(.42,1.75,s("al")),jt=.1+l*.09,Re=tt*.86-.02,ue=[Re,b-.06,-.02],qt=(g,x,_)=>(g=Math.abs(g),Da(xi(z,g,x,_),xi(M,g,x,_),.14)),we=.175+l*.05+(zt>1.2?.03:0),Fe=g=>{let x,_;for(let Rt=24;Rt<96;Rt+=6){let Yt=Rt*nn/180,mt=Rt*.45*nn/180,Tt=zt*.48,Jt=zt*.52;if(x=[Re+Math.sin(Yt)*Tt,ue[1]-Math.cos(Yt)*Tt,-.02],g===1?_=[x[0]+Jt*.42,x[1]+Jt*.62,.02+Jt*.6]:g===2?_=[x[0]-Jt*.1,x[1]+Jt*.12,Jt*.95]:_=[x[0]+Math.sin(mt)*Jt,x[1]-Math.cos(mt)*Jt,.02+Jt*.28],_[1]<we+.03&&(_[0]+=(we+.03-_[1])*.5,_[1]=we+.03),x[1]<.3&&(x[1]=.3),qt(..._)>we+.05&&qt(...x)>jt*.8&&qt((x[0]+_[0])/2,(x[1]+_[1])/2,(x[2]+_[2])/2)>jt+.02)break}let A=Ti([_[0]-x[0],_[1]-x[1],_[2]-x[2]]),L=[0,1,2].map(Rt=>_[Rt]+A[Rt]*we*.7),N=[hs(.06,ue,x,jt*1.28,jt),hs(.05,x,_,jt*1.02,jt*.8)];l>.3&&N.push([xn,.05,Me(ue[0],x[0],.55),Me(ue[1],x[1],.55),.04,.09+l*.13,.1+l*.13,.09+l*.13]),l>.4&&N.push([xn,.08,ue[0]+.02,ue[1],0,.13+l*.12,.12+l*.1,.13+l*.1]),N.push([xn,.07,...L,we*1.02,we*1.08,we*1.02],hs(.06,[L[0]-.02,L[1]+.02,L[2]+we*.45],[L[0]-we*.45,L[1]+we*.6,L[2]+we*.95],we*.42,we*.4));let J=(Rt,Yt)=>Math.hypot(Yt[0]-Rt[0],Yt[1]-Rt[1],Yt[2]-Rt[2]),dt=J(ue,x),_t=J(x,_),lt=(Rt,Yt,mt,Tt,Jt)=>{let Bt=Yt[0]-Rt[0],Zt=Yt[1]-Rt[1],ge=Yt[2]-Rt[2],Ze=((mt-Rt[0])*Bt+(Tt-Rt[1])*Zt+(Jt-Rt[2])*ge)/(Bt*Bt+Zt*Zt+ge*ge),cn=vn(Ze);return[Ze,Math.hypot(mt-Rt[0]-Bt*cn,Tt-Rt[1]-Zt*cn,Jt-Rt[2]-ge*cn)]};return{G:N,E:x,W:_,H:L,ta:(Rt,Yt,mt)=>{let Tt=lt(ue,x,Rt,Yt,mt),Jt=lt(x,_,Rt,Yt,mt);return Tt[1]<Jt[1]?Math.min(1,Tt[0])*dt/(dt+_t):(dt+Math.max(0,Jt[0])*_t)/(dt+_t)}}},je=Fe(Xt?1:0),H=Fe(Le?2:0),Ft=(g,x,_)=>g<0?xi(H.G,-g,x,_):xi(je.G,g,x,_),ut=(g,x,_)=>xi(D,Math.abs(g),x,_),bt=i.sk,te=[];if(bt===9){let g=(x,_,A,L)=>te.push([x,_,A,L]);g(-U*.62,ct+st*.62,Q[2]+et*.45,W*.2),g(U*.75,ct-st*.05,Q[2]+et*.62,W*.13),g(U*.35,ct+st*.86,Q[2]+et*.25,W*.15),g(-U*.9,ct-st*.25,Q[2]+et*.2,W*.17),g(0,ct+st*.3,Q[2]-et,W*.25),g(.2,Ge,ce+yt*.8,.12),g(-.28,Ge-.1,ce+yt*.6,.09);for(let[x,_]of[[je,1],[H,-1]])g(_*x.E[0],x.E[1],jt,.09),g(_*Me(x.E[0],x.W[0],.6),Me(x.E[1],x.W[1],.6),Me(x.E[2],x.W[2],.6)+jt,.07);g(R+.02,m*.55,ie,.09),g(-R-.05,m*.35,ie,.08)}let re=g=>{let x=[9,9,9],_=[-9,-9,-9],A=(L,N,J,dt,_t,lt)=>[L,N,J].forEach((xt,Rt)=>{let Yt=[dt,_t,lt][Rt];x[Rt]=Math.min(x[Rt],xt-Yt),_[Rt]=Math.max(_[Rt],xt+Yt)});for(let L of g)if(L[0]===Hu){let N=Math.max(L[8],L[9]);A(L[2],L[3],L[4],N,N,N),A(L[2]+L[5],L[3]+L[6],L[4]+L[7],N,N,N)}else A(L[2],L[3],L[4],L[5],L[6],L[7]);return[...x,..._].map((L,N)=>N<3?L-.06:L+.06)},Oe=(g,x,_,A)=>{let L=Math.max(g[0]-x,0,x-g[3]),N=Math.max(g[1]-_,0,_-g[4]),J=Math.max(g[2]-A,0,A-g[5]);return Math.sqrt(L*L+N*N+J*J)},pn=re(z),rn=re(M),Ee=re(D),An=[re(H.G),re(je.G)];pn[0]=rn[0]=Ee[0]=-9;let Nn=(g,x,_)=>{let A=Math.abs(g),L=9,N=Oe(pn,A,x,_),J=Oe(rn,A,x,_);(N<.6||N<J+.2)&&(L=xi(z,A,x,_)),J<L+.12&&(L=Da(L,xi(M,A,x,_),.12)),Oe(An[g<0?0:1],A,x,_)<L+.07&&(L=Da(L,Ft(g,x,_),.07)),Oe(Ee,A,x,_)<L+.09&&(L=Da(L,xi(D,A,x,_),.09));for(let dt=0;dt<te.length;dt++){let _t=te[dt],lt=_t[3]-Math.hypot(g-_t[0],x-_t[1],_-_t[2]);lt>-.1&&(L=-Da(-L,-lt,.05))}return bt===12&&L<.3&&(L+=.016*Math.sin(g*11+x*5)*Math.sin(x*12-_*4)*Math.sin(_*12+g*3)),L>-x?L:-x},mr=Math.max(je.H[0],H.H[0],U*1.05,Wt,he+ne[0],Et[0]+It,At[0]+.2)+we*2+.1,bn=e?ct-st*1.25-.2:-.12,fi=ct+Math.max(st,W)*1.15+.15,$i=Math.min(-.75,ne[2]-he-.15,Q[2]-et-.15),gr=Math.max(At[2]+.4,Lt[2]+yt+.25,Et[2]+It+.15,Q[2]+et*1.4+.1,je.H[2]+we*2.2,H.H[2]+we*2.2),Ut=[],Ie=[],Cs=(g,x,_)=>{let A=0,L=Math.abs(g);if(It>.16){let N=Math.hypot(L-Et[0],x-Et[1],_-Et[2])/It;A=Math.max(A,vn(1.5-N)*vn((_-Et[2]+It*.75)/It)*vn(.35+d*.8))}if(f>.2){let N=Math.hypot(g-Lt[0],x-Lt[1],_-Lt[2])/yt;A=Math.max(A,.62*f*vn(1.55-N)*vn((_-Lt[2]+yt*.6)/yt))}if(h>.2){let N=Math.hypot(L-ne[0],x-ne[1],_-ne[2])/(he+.02);A=Math.max(A,.9*vn(.2+h)*vn(1.55-N)*vn((ne[2]+he*.75-_)/he))}return vn(A)};{let g=xe=>[2*Math.ceil(mr/xe/4)*4,Math.ceil((fi-bn)/xe/4)*4,Math.ceil((gr-$i)/xe/4)*4],x=xe=>{let[De,Ke,Nt]=g(xe),Ot=xe*4*.87*1.3+.02,se=-De/2*xe,Ce=[];for(let an=0;an<Nt;an+=4)for(let Sn=0;Sn<Ke;Sn+=4)for(let Yn=0;Yn<De;Yn+=4)Math.abs(Nn(se+(Yn+2)*xe,bn+(Sn+2)*xe,$i+(an+2)*xe))<Ot&&Ce.push(Yn,Sn,an);return Ce},_=t.h;_||(_=Math.max(.06,Math.min(.105,(i.kb||i.om||i.um||i.ex||bt>8?.0077:.0067)*Math.sqrt(x(.13).length/3)))*(t.gr||1));let[A,L,N]=g(_),J=-A/2*_,dt=A+1,_t=L+1,lt=new Float32Array(dt*_t*(N+1)).fill(NaN),xt=(xe,De,Ke)=>xe+dt*(De+_t*Ke),Rt=x(_),Yt=new Int32Array(dt*_t*(N+1)).fill(-1),mt=(xe,De,Ke)=>{let Nt=xt(xe,De,Ke),Ot=lt[Nt];return Ot!==Ot&&(Ot=lt[Nt]=Nn(J+xe*_,bn+De*_,$i+Ke*_)),Ot},Tt=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],Jt=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],Bt=new Float64Array(8),Zt=[],ge=.012,Ze=(xe,De,Ke)=>{let Nt=Nn(xe+ge,De-ge,Ke-ge),Ot=Nn(xe-ge,De-ge,Ke+ge),se=Nn(xe-ge,De+ge,Ke-ge),Ce=Nn(xe+ge,De+ge,Ke+ge),an=Nt-Ot-se+Ce,Sn=-Nt-Ot+se+Ce,Yn=-Nt+Ot-se+Ce,Hn=Math.hypot(an,Sn,Yn)||1;return[an/Hn,Sn/Hn,Yn/Hn,(Nt+Ot+se+Ce)/4]};for(let xe=0;xe<Rt.length;xe+=3)for(let De=Rt[xe+2];De<Rt[xe+2]+4;De++)for(let Ke=Rt[xe+1];Ke<Rt[xe+1]+4;Ke++)for(let Nt=Rt[xe];Nt<Rt[xe]+4;Nt++){let Ot=0;for(let es=0;es<8;es++)(Bt[es]=mt(Nt+Tt[es][0],Ke+Tt[es][1],De+Tt[es][2]))<0&&Ot++;if(!Ot||Ot===8)continue;let se=0,Ce=0,an=0,Sn=0;for(let[es,Po]of Jt){let hl=Bt[es],ef=Bt[Po];if(hl<0==ef<0)continue;let ul=hl/(hl-ef);se+=Me(Tt[es][0],Tt[Po][0],ul),Ce+=Me(Tt[es][1],Tt[Po][1],ul),an+=Me(Tt[es][2],Tt[Po][2],ul),Sn++}se=J+(Nt+se/Sn)*_,Ce=bn+(Ke+Ce/Sn)*_,an=$i+(De+an/Sn)*_;let Yn=Math.max(-_,Math.min(_,Nn(se,Ce,an))),Hn=Bt[1]+Bt[3]+Bt[5]+Bt[7]-Bt[0]-Bt[2]-Bt[4]-Bt[6],yi=Bt[2]+Bt[3]+Bt[6]+Bt[7]-Bt[0]-Bt[1]-Bt[4]-Bt[5],ti=Bt[4]+Bt[5]+Bt[6]+Bt[7]-Bt[0]-Bt[1]-Bt[2]-Bt[3],Mi=Yn/(Math.hypot(Hn,yi,ti)||1);se-=Hn*Mi,Ce-=yi*Mi,an-=ti*Mi;let Pn=Ze(se,Ce,an);Ce<.02&&Pn[1]<-.4&&(Ce=0);let _s=Math.abs(se),Zn=xi(z,_s,Ce,an),Kn=xi(M,_s,Ce,an),Ri=Ft(se,Ce,an),Xi=ut(se,Ce,an),Xr=Ce<.03?.5:Me(.55,1,vn(vn(Nn(se+Pn[0]*.24,Ce+Pn[1]*.24,an+Pn[2]*.24)/.2)*vn(Nn(se+Pn[0]*.1,Ce+Pn[1]*.1,an+Pn[2]*.1)/.085)));Yt[xt(Nt,Ke,De)]=Ut.length/dn,Zt.push(Nt,Ke,De),Ut.push(se,Ce,an,Pn[0],Pn[1],Pn[2],0,1,1,1,0,Math.min(Zn,Kn)-Ri,Math.min(Zn,Ri)-Xi,Zn-Kn,(se<0?H:je).ta(_s,Ce,an),Xr,0)}for(let xe=0;xe<Zt.length;xe+=3){let De=Zt[xe],Ke=Zt[xe+1],Nt=Zt[xe+2],Ot=mt(De,Ke,Nt)<0,se=(Ce,an,Sn,Yn,Hn)=>{let yi=Yt[Ce],ti=Yt[an],Mi=Yt[Sn],Pn=Yt[Yn];yi<0||ti<0||Mi<0||Pn<0||(Hn?Ie.push(yi,Mi,ti,yi,Pn,Mi):Ie.push(yi,ti,Mi,yi,Mi,Pn))};Ke&&Nt&&Ot!==mt(De+1,Ke,Nt)<0&&se(xt(De,Ke,Nt),xt(De,Ke-1,Nt),xt(De,Ke-1,Nt-1),xt(De,Ke,Nt-1),Ot),De&&Nt&&Ot!==mt(De,Ke+1,Nt)<0&&se(xt(De,Ke,Nt),xt(De,Ke,Nt-1),xt(De-1,Ke,Nt-1),xt(De-1,Ke,Nt),Ot),De&&Ke&&Ot!==mt(De,Ke,Nt+1)<0&&se(xt(De,Ke,Nt),xt(De-1,Ke,Nt),xt(De-1,Ke-1,Nt),xt(De,Ke-1,Nt),Ot)}let cn=0;for(let xe=0;xe<Math.min(Ie.length,300);xe+=3){let De=Ie[xe]*dn,Ke=Ie[xe+1]*dn,Nt=Ie[xe+2]*dn,Ot=[0,1,2].map(Ce=>Ut[Ke+Ce]-Ut[De+Ce]),se=[0,1,2].map(Ce=>Ut[Nt+Ce]-Ut[De+Ce]);cn+=(Ot[1]*se[2]-Ot[2]*se[1])*Ut[De+3]+(Ot[2]*se[0]-Ot[0]*se[2])*Ut[De+4]+(Ot[0]*se[1]-Ot[1]*se[0])*Ut[De+5]}if(cn<0)for(let xe=0;xe<Ie.length;xe+=3){let De=Ie[xe+1];Ie[xe+1]=Ie[xe+2],Ie[xe+2]=De}}let ae=(g,x,_=0,A=0,L=!0)=>{let N=Ut.length/dn,J=new Float64Array(N),dt=new Uint8Array(N),_t=!1;for(let Nt=0;Nt<N;Nt++){let Ot=Nt*dn,se=g(Ut[Ot],Ut[Ot+1],Ut[Ot+2],Ut[Ot+11],Ut[Ot+12],Ut[Ot+14],Ut[Ot+13]);Math.abs(se)<1e-5&&(se=1e-5),J[Nt]=se,se<0&&(_t=!0)}if(!_t)return;let lt=new Float32Array(N).fill(.3),xt=new Int32Array(N).fill(-1),Rt=[0,1,1,2,2,0];for(let Nt=0;Nt<Ie.length;Nt+=3)for(let Ot=0;Ot<6;Ot+=2){let se=Ie[Nt+Rt[Ot]],Ce=Ie[Nt+Rt[Ot+1]];if(J[se]<0==J[Ce]<0)continue;let an=J[se]/(J[se]-J[Ce]);an<lt[se]&&!Ut[se*dn+16]&&(lt[se]=an,xt[se]=Ce),1-an<lt[Ce]&&!Ut[Ce*dn+16]&&(lt[Ce]=1-an,xt[Ce]=se)}let Yt=[];for(let Nt=0;Nt<N;Nt++)if(xt[Nt]>=0){let Ot=xt[Nt];if(xt[Ot]>=0&&(lt[Ot]<lt[Nt]||lt[Ot]===lt[Nt]&&Ot<Nt)){xt[Nt]=-2;continue}let se=[Nt];for(let Ce=0;Ce<16;Ce++)se.push(Ce>5&&Ce<11?Ut[Nt*dn+Ce]:Me(Ut[Nt*dn+Ce],Ut[Ot*dn+Ce],lt[Nt]));Yt.push(se)}let mt=new Uint8Array(N);for(let Nt of Yt){let Ot=Nt[0]*dn;for(let se=0;se<16;se++)Ut[Ot+se]=Nt[se+1];Ut[Ot+16]=1,mt[Nt[0]]=1}let Tt=Nt=>{let Ot=Ut.length/dn;for(let se=0;se<dn;se++)Ut.push(Ut[Nt+se]);return Ot},Jt=Nt=>{let Ot=Nt*dn;Ut[Ot+6]+=_;let se=typeof x=="function"?x(Ut[Ot],Ut[Ot+1],Ut[Ot+2]):x;return Ut[Ot+7]=se[0],Ut[Ot+8]=se[1],Ut[Ot+9]=se[2],Ut[Ot+10]=A,Nt},Bt=new Map,Zt=Nt=>{if(mt[Nt]){let Ot=Bt.get(Nt);return Ot===void 0&&Bt.set(Nt,Ot=Jt(Tt(Nt*dn))),Ot}return dt[Nt]||(dt[Nt]=1,Jt(Nt)),Nt},ge=new Map,Ze=(Nt,Ot)=>{let se=Nt<Ot?Nt*1e6+Ot:Ot*1e6+Nt,Ce=ge.get(se);if(Ce)return Ce;Nt>Ot&&([Nt,Ot]=[Ot,Nt]);let an=J[Nt]/(J[Nt]-J[Ot]),Sn=Nt*dn,Yn=Ot*dn,Hn=Ut.length,yi=J[Nt]>0?Sn:Yn;for(let ti=0;ti<16;ti++)Ut.push(ti>5&&ti<11?Ut[yi+ti]:Me(Ut[Sn+ti],Ut[Yn+ti],an));return Ut.push(1),ge.set(se,Ce=[Hn/dn,Jt(Tt(Hn))]),Ce},cn=[],xe=(Nt,Ot)=>{if(!L||_<=.0045)return;let se=[Nt[0],Ot[0],Nt[1],Ot[1]].map(Ce=>Tt(Ce*dn));for(let[Ce,an]of[[0,2],[1,3],[2,2],[3,3]]){let Sn=se[Ce]*dn,Yn=(an===2?Nt[1]:Ot[1])*dn;for(let Hn=7;Hn<10;Hn++)Ut[Sn+Hn]=Ut[Yn+Hn]*.62;Ut[Sn+10]=.34}cn.push(se[0],se[1],se[2],se[1],se[3],se[2])},De=new Set,Ke=[];for(let Nt=0;Nt<Ie.length;Nt+=3){let Ot=[Ie[Nt],Ie[Nt+1],Ie[Nt+2]],se=Ot.map(Zn=>mt[Zn]?0:J[Zn]<0?-1:1),Ce=se.includes(-1),an=se.includes(1);if(!Ce||!an){let Zn=Ce;if(!Ce&&!an){let Kn=Ri=>(Ut[Ot[0]*dn+Ri]+Ut[Ot[1]*dn+Ri]+Ut[Ot[2]*dn+Ri])/3;Zn=g(Kn(0),Kn(1),Kn(2),Kn(11),Kn(12),Kn(14),Kn(13))<0}for(let Kn=0;Kn<3;Kn++){let Ri=Ot[Kn],Xi=Ot[(Kn+1)%3];mt[Ri]&&mt[Xi]&&(Zn?Ke.push(Ri,Xi):De.add(Xi*1e6+Ri))}Zn?cn.push(Zt(Ot[0]),Zt(Ot[1]),Zt(Ot[2])):cn.push(Ot[0],Ot[1],Ot[2]);continue}let Sn=se.indexOf(0);if(Sn>=0){let Zn=Ot[Sn],Kn=Ot[(Sn+1)%3],Ri=Ot[(Sn+2)%3],Xi=Ze(Kn,Ri),Xr=[Zn,Zt(Zn)];se[(Sn+1)%3]<0?(cn.push(Xr[1],Zt(Kn),Xi[1],Zn,Xi[0],Ri),xe(Xi,Xr)):(cn.push(Zn,Kn,Xi[0],Xr[1],Xi[1],Zt(Ri)),xe(Xr,Xi));continue}let Yn=se.filter(Zn=>Zn<0).length===1,Hn=se.findIndex(Zn=>Zn<0===Yn),yi=Ot[Hn],ti=Ot[(Hn+1)%3],Mi=Ot[(Hn+2)%3],Pn=Ze(yi,ti),_s=Ze(yi,Mi);Yn?(cn.push(Zt(yi),Pn[1],_s[1],Pn[0],ti,Mi,Pn[0],Mi,_s[0]),xe(Pn,_s)):(cn.push(yi,Pn[0],_s[0],Pn[1],Zt(ti),Zt(Mi),Pn[1],Zt(Mi),_s[1]),xe(_s,Pn))}for(let Nt=0;Nt<Ke.length;Nt+=2){let Ot=Ke[Nt],se=Ke[Nt+1];De.has(Ot*1e6+se)&&xe([Ot,Zt(Ot)],[se,Zt(se)])}Ie=cn},Y=new ku(c),Xn=(g,x,_,A,L,N,J,dt=6)=>{let _t=0;for(let lt=0;lt<70;lt++){let xt=g(x+L*_t,_+N*_t,A+J*_t);if(xt<.002)break;if(_t+=xt*.85,_t>dt)return null}return[x+L*_t,_+N*_t,A+J*_t]},fs=(g,x)=>Ti([g(x[0]+.01,x[1],x[2])-g(x[0]-.01,x[1],x[2]),g(x[0],x[1]+.01,x[2])-g(x[0],x[1]-.01,x[2]),g(x[0],x[1],x[2]+.01)-g(x[0],x[1],x[2]-.01)]),Bi=(g,x,_)=>[g[0]+x[0]*_,g[1]+x[1]*_,g[2]+x[2]*_],Rs=0,P=(g,x,_=0)=>{let A=g*U,L=ct+x*st,N=null;for(let dt=0;dt<8&&!N;dt++)N=Xn(ut,A,L,Q[2]+et*2.5,0,0,-1,et*2.7),N||(A*=.93,L=ct+(L-ct)*.95);N=N||[A,L,Q[2]];let J=fs(ut,N);return{p:Bi(N,J,_+Rs),n:J}},q=(g,x,_=.02,A=1)=>{let L=Xn(qt,g,x,3*A,0,0,-A,3.2);if(!L)return null;let N=fs(qt,L);return{p:Bi(L,N,_),n:N,o:L}},ft=(g,x,_)=>xi(z,Math.abs(g),x,_),rt=(g,x,_=.02,A=qt)=>{let L=Xn(A,Math.sin(g)*2.4,x,Math.cos(g)*2.4,-Math.sin(g),0,-Math.cos(g),2.4);return L?Bi(L,[Math.sin(g),0,Math.cos(g)],_):null},K=[],Ht=(g,x,_,A,L=kt,N=qt,J=0)=>K.push(()=>{let dt=c(J?26:42),_t=[];for(let lt of[.5,.4,-.4,-.5])_t.push(Array.from({length:dt+1},(xt,Rt)=>{let Yt=J?(Rt/dt-.5)*3:Rt/dt*2*nn;return rt(Yt,g(Yt)+lt*x,_+(Math.abs(lt)>.4?-.025:.022),N)||[Math.sin(Yt)*.1,g(Yt),Math.cos(Yt)*.1]}));Y.sheet(_t,A,{wrap:!J,kd:L,wb:ve})}),$t=(g,x,_,A,L=kt)=>K.push(()=>{for(let N of[1,-1]){let J=c(16),dt=[],_t=N*Me(Me(R,w,.5),w,vn((m*.5-g)/Math.max(.1,m*.5-.16))),lt=(xt,Rt,Yt)=>xi(M,xt*N,Rt,Yt);for(let xt of[.5,.4,-.4,-.5])dt.push(Array.from({length:J+1},(Rt,Yt)=>{let mt=Yt/J*2*nn,Tt=Math.sin(mt),Jt=Math.cos(mt),Bt=Xn(lt,_t+Tt*.7,g+xt*x,Jt*.7,-Tt,0,-Jt,.75)||[_t+Tt*.2,g,Jt*.2],Zt=_+(Math.abs(xt)>.4?-.03:0);return[Bt[0]+Tt*Zt,g+xt*x,Bt[2]+Jt*Zt]}));Y.sheet(dt,A,{wrap:1,kd:L,wb:0})}}),be=(g,x,_,A,L,N,J=kt)=>K.push(()=>{for(let dt of[1,-1]){let _t=[],lt=Math.max(b-.12,Math.min(L,F-.04));for(let Rt=0;Rt<=5;Rt++)_t.push([Me(L,lt,Rt/6),1,0,0]);for(let Rt=0;Rt<=6;Rt++){let Yt=Rt/6*nn;_t.push([lt,Math.cos(Yt),Math.sin(Yt),1])}for(let Rt=1;Rt<=5;Rt++)_t.push([Me(lt,N,Rt/5),-1,0,2]);let xt=[[],[],[]];for(let[Rt,Yt,mt,Tt]of _t){let Jt=dt*g(Rt,Tt),Bt=!0,Zt=[];for(let ge of[-.5,0,.5]){let Ze=Jt+ge*x,cn=Xn(qt,Ze,Rt+mt*2.4,Yt*2.4,0,-mt,-Yt,2.5);if(!cn){Bt=!1;break}let xe=Tt===1?[0,mt,Yt]:[0,0,Yt];Zt.push([cn[0],cn[1]+xe[1]*(_-(ge?.022:0)),cn[2]+xe[2]*(_-(ge?.022:0))])}Bt&&Zt.forEach((ge,Ze)=>xt[Ze].push(ge))}xt[0].length>2&&Y.sheet(xt[0].map((Rt,Yt)=>[xt[0][Yt],xt[1][Yt],xt[2][Yt]]).reverse(),A,{kd:J,wb:ve})}}),de=g=>{let x=Math.abs(g[0]),_=xi(z,x,g[1],g[2]),A=xi(M,x,g[1],g[2]),L=Ft(...g);return[Math.min(_,A)-L,Math.min(_,L)-ut(...g),(g[0]<0?H:je).ta(x,g[1],g[2]),_-A]},ve=Cs,_e=(...g)=>{let x=Y.ko;Y.ko=0,Ae(...g),Y.ko=x},Ae=(g,x,_,A,L,N={})=>{let J=A(x[0],x[1]);if(!J)return;let dt=[J.p],_t=[J.n],lt=[],xt=g.length,Rt=N.rot||0,Yt=Math.cos(Rt),mt=Math.sin(Rt),Tt=_<.09;for(let Zt of Tt?[1]:[.5,1])for(let ge of g){let Ze=ge[0]*_*Zt,cn=ge[1]*_*Zt*(N.sy||1),xe=A(x[0]+Ze*Yt-cn*mt,x[1]+Ze*mt+cn*Yt);if(!xe||Math.abs(xe.p[2]-J.p[2])>_*3)return;dt.push(xe.p),_t.push(xe.n)}for(let Zt=0;Zt<xt;Zt++){let ge=(Zt+1)%xt;lt.push(0,1+Zt,1+ge),Tt||lt.push(1+Zt,1+xt+Zt,1+ge,1+ge,1+xt+Zt,1+xt+ge)}let Jt=dt[1].map((Zt,ge)=>Zt-dt[0][ge]),Bt=dt[2].map((Zt,ge)=>Zt-dt[0][ge]);if((Jt[1]*Bt[2]-Jt[2]*Bt[1])*J.n[0]+(Jt[2]*Bt[0]-Jt[0]*Bt[2])*J.n[1]+(Jt[0]*Bt[1]-Jt[1]*Bt[0])*J.n[2]<0)for(let Zt=0;Zt<lt.length;Zt+=3){let ge=lt[Zt+1];lt[Zt+1]=lt[Zt+2],lt[Zt+2]=ge}Y.put(dt,_t,lt,L,N.kd||0,null,ve)},qe=(g,x)=>Array.from({length:g},(_,A)=>{let L=A/g*2*nn,N=x?x(L):1;return[Math.cos(L)*N,Math.sin(L)*N]}),S=qe(c(13)),X=qe(c(20),g=>.62+.38*Math.abs(Math.cos(g*2.5))),ht=Array.from({length:18},(g,x)=>{let _=-x/18*2*nn;return[Math.pow(Math.sin(_),3),(13*Math.cos(_)-5*Math.cos(2*_)-2*Math.cos(3*_)-Math.cos(4*_))/16]}),Ct=qe(10,g=>Math.round(g/(nn/5))%2?.45:1),at=gt(Bu[bt][1]),Pt=gt(Jc[i.hc]),Vt=g=>Math.hypot(...[0,1,2].map(_=>Math.sqrt(g[_])-Math.sqrt(at[_])))>.36?g:at[0]+at[1]+at[2]>1.1?He(g,[.03,.02,.06],.86):He(g,[1,.95,.85],.68),St=Vt(gt(za[i.oc])),Qt=Vt(gt(za[i.uc])),ye=gt(za[i.sf]),pt=gt("#f7f3ea"),Kt=gt("#17141d"),le=gt("#ffb326"),ke=gt("#b8c4d6"),We=gt("#6b3a1c"),Xe=gt("#ffae1a"),Qe=bt===11?1:0,qn=ze(at,Qe?.8:.72);ae(()=>-1,at,0,Qe,!1);let ai=(g,x,_,A)=>Math.sin(g*A+1.3)*Math.sin(x*A*.9+.4)*Math.sin(_*A+2.1)+.5*Math.sin(g*A*1.9+x*A)*Math.sin(_*A*1.7-x*A*.8);if(bt===13&&ae((g,x,_)=>.17-ai(g,x,_,3.4/Math.max(.8,T)),Kt,0,0,!1),bt===15&&(ae((g,x,_)=>.42-ai(g,x,_,4.4),gt("#6d8a4f"),0,0,!1),ae((g,x,_)=>.72-ai(_,g,x,5),gt("#8a3a4a"),0,0,!1)),bt===9)for(let g of te)ae((x,_,A)=>Math.hypot(x-g[0],_-g[1],A-g[2])-g[3]*1.02,gt("#d98a10"),0,0,!1);bt===6&&ae((g,x,_,A,L)=>Math.max(-L,-(_-Q[2])+et*.2,Math.abs(x-ct-st*.14)-st*.27),gt("#f7d3bd"),0,0,!1),bt===10&&ae((g,x,_,A,L)=>Math.max(-L,Math.hypot(g/U,(x-ct+st*.12)/st)-.74,-(_-Q[2])),gt("#d9a874"),0,0,!1),bt===12&&ae((g,x,_)=>.4-ai(g,x,_,4.5),gt("#6f7686"),0,0,!1);let Cn=i.hr,Rn=i.hu,jn=Rn&&Rn!==10,B=g=>(g-ct)/st,$=g=>(g-Q[2])/et,ee=.035*T,Je={1:[-.42,.1,1.35],3:[-.62,.25,1.25],4:[-.25,.2,.95],5:[-.3,.1,1.2],7:[-.3,.2,1.02],8:[-.3,.2,1],9:[-.15,.2,.95],10:[-.2,.15,1.1],11:[-.6,.15,1.42]}[Cn],On=Cn===6?(g,x,_)=>-.12+ki(-.1,.35,$(_))*.52-B(x):Je&&((g,x,_)=>Math.max(Je[0]+Math.max(0,$(_)+Je[1])*Je[2]-B(x),Cn===3?B(x)-.42:-9)),Mn=(g,x,_)=>ze(Pt,.86+.2*Math.sin(Math.atan2(g,_-Q[2])*26+x*4));On&&ae((g,x,_,A,L)=>Math.max(-L,On(g,x,_)),Mn,Cn===6?ee*2:ee,kt),Cn===2&&ae((g,x,_,A,L)=>Math.max(-L,Math.abs(g)-U*.16,.1-Math.max(0,$(_))*-.45-B(x),-.2-B(x)),ze(Pt,.8),ee*.6,kt);let un=i.bt,vi=(g,x,_)=>{let A=Math.abs(g)/U;return Math.max(B(x)+.16-ki(.35,.9,A)*.32,-$(_)-.02)};un===1&&ae((g,x,_,A,L)=>Math.max(-L,vi(g,x,_)),He(at,Kt,.42),0,Qe?1:kt,!1),(un===3||un===4)&&ae((g,x,_,A,L)=>Math.max(-L,vi(g,x,_)),Mn,.05*T,kt),un===7&&ae((g,x,_,A,L)=>Math.max(-L,Math.abs($(_)-.18-Math.max(0,-B(x)-.1)*.5)-.2,B(x)-.25,-.62-B(x)),Mn,.06*T,kt);let sn=s("kb"),tn=i.bf,Vi=gt(Jc[i.bc]),Ve=m+p*(v==="bshort"||v==="herz"||v==="tanga"?.24:v==="bhose"?.2:.3),xr=h>.04?Math.min(F-.12,ne[1]+he*1.06+.03):0,vr=xr>Ve+.12,ji=(g,x)=>x>0?Ve-f*.24*ki(0,.35,x):Math.max(Ve,Me(Ve,xr,ki(0,-.2,x))),To=u==="tri"||u==="band"||u==="balk",Vr=tn===2&&To?Me(Ve,It?Et[1]-It:m+p*.6,.62):m+p*.72+(It?.06:0),In=To?Math.max(.2,Wt*.5):Math.max(.24,tt*.62),ds=(g,x,_,A,L,N)=>{if(L>0)return-1;let J=Math.abs(g);if(A>0)return(tn===0||tn===3||tn===5)&&sn>.2?Math.min(N-.1,.84-N)*(tn===3?vn(Math.abs(N-.55)*30-1.5)*2-1e-4:1):-1;if(x<m*.96)return tn===0||tn===5||tn===3?Math.min(m*.88-x,x-.2)*(tn===3&&Math.abs(x-m*.45)<.05?-1:1):-1;let dt=Math.min(x-ji(g,_)-.05,F-x+.03);if(dt<0)return dt;let _t=-1,lt=.62-Math.hypot(g/tt,(x-Vr)/(p*.42)),xt=.8-Math.hypot(g/(Wt*.95+.01),(x-Ge)/(p*.42)),Rt=.09+sn*.05-J;if(_>-.02?1:0){if(tn===0&&(_t=Math.max(lt,Rt,sn>.4?xt:-1)),tn===1&&(_t=lt+.12),tn===2){let mt=g/In,Tt=(x-Vr+.02)/In;_t=(.62-mt*mt-Math.pow(Tt*1.12-.62*Math.sqrt(Math.abs(mt)),2))*.6}tn===3&&(_t=Math.max(lt+.1,sn>.3?xt:-1),_t=Math.min(_t,Math.abs(g-.09)-.05,Math.abs(x-Vr+.13+g*.35)-.045)),tn===7&&(_t=Math.max(xt+.05,Rt))}else(tn===4||tn===0&&sn>.5||tn===3&&sn>.6)&&(_t=.8-Math.hypot(g/tt,(x-m-p*.66)/(p*.48))+(tn===4?.2:0));return Math.min(_t,dt+.02)};sn&&ae((g,x,_,A,L,N)=>-ds(g,x,_,A,L,N),He(at,Vi,tn===2?.8:.22+.4*sn),0,Qe,!1);let Is=g=>(x,_,A,L)=>Math.max(L,_-ji(x,A),g-_),Hi=g=>m*g,Yu=g=>(x,_,A,L)=>Math.max(L,_-ji(x,A),Me(m-.06+Math.max(0,Math.abs(x)-R*.5)*g,Math.min(m-.07,ne[1]-he-.06),ki(.08,-.1,A))-_),tl=(g,x)=>{let _=1,A=0;for(g++;g;g=g/x|0)_/=x,A+=_*(g%x);return A},Hr=(g,x,_,A,L,N,J)=>{let dt=0;for(let _t=0;_t<x*4&&dt<x;_t++){let lt=tl(_t,5)<.62?1:-1,xt=(tl(_t,2)-.5)*2*Math.max(tt,Z,Wt)*.95,Rt=Me(A,L,tl(_t,3)),Yt=q(xt,Rt,N,lt);if(!Yt||Math.abs(Yt.n[2])<.42)continue;let mt=de(Yt.o);g(...Yt.o,...mt)>-_||It&&lt>0&&Math.hypot(Math.abs(xt)-Et[0],Rt-Et[1])<It*.55||J(xt,Rt,lt,dt++)}},Zu=(g,x)=>{ae(g,[gt("#ffb81f"),gt("#ff4fa8"),gt("#25c4bb")].find(_=>Math.hypot(...[0,1,2].map(A=>Math.sqrt(_[A])-Math.sqrt(at[A])))>.4)||x,.001,kt,!1),ae((_,A,L,...N)=>Math.max(g(_,A,L,...N),(.3-ai(_,A,L,11.5))*.1,It&&L>0?It*.42-Math.hypot(Math.abs(_)-Et[0],A-Et[1]):-9),gt("#3a1c0c"),.003,kt,!1)},Gi=(g,x,_,A,L,N)=>{let J=_[0]+_[1]+_[2]>1.5?gt("#e2232e"):pt;if(g===1&&Zu(x,_),g===2){let dt=[gt("#39ff5a"),gt("#ff2fd0"),gt("#eaff1f"),gt("#ff6a1f")],_t=i.oc%4;ae(x,ze(dt[_t],.95),.001,kt,!1),ae((lt,xt,Rt,...Yt)=>Math.max(x(lt,xt,Rt,...Yt),(Math.abs((xt*3.2+Math.abs((lt*2.2+9)%1-.5)*.9+9)%1-.5)-.15)*.3),dt[(_t+1)%4],.004,2,!1)}g===3&&(ae(x,Vt(gt("#1f7a4c")),.001,kt,!1),Hr(x,o?7:10,.05,A,L,0,(dt,_t,lt)=>{let xt=Yt=>(mt,Tt)=>q(mt,Tt,N+.006+Yt,lt);_e(S,[dt,_t],.105,xt(0),pt,{kd:kt}),_e(S,[dt,_t],.105*.82,xt(.004),_,{kd:kt}),_e([[-.5,-.55],[.32,-.55],[.32,.35],[-.5,.35]],[dt,_t],.105*.75,xt(.008),Xe,{kd:kt}),_e(qe(8),[dt-.1*.105,_t+.105*.36],.105*.42,xt(.011),pt,{kd:kt,sy:.55})})),g===4&&(ae((dt,_t,lt,...xt)=>Math.max(x(dt,_t,lt,...xt),(.12-Math.sin((dt+_t)*24)*Math.sin((dt-_t)*24+lt*6))*.04),ze(_,.45),.001,kt,!1),ae((dt,_t,lt,...xt)=>Math.max(x(dt,_t,lt,...xt),(Math.abs((_t*4+9)%1-.5)-.1)*.25),He(_,pt,.55),.004,kt,!1)),g===5&&ae((dt,_t,lt,...xt)=>Math.max(x(dt,_t,lt,...xt),Math.sin(_t*18)*.05),J,.004,kt,!1),g===6&&Hr(x,o?14:28,.03,A,L,0,(dt,_t,lt)=>_e(qe(8),[dt,_t],.05,(xt,Rt)=>q(xt,Rt,N+.006,lt),J===pt?pt:gt("#2b6fe0"),{kd:kt})),g===7&&Hr(x,o?8:13,.04,A,L,0,(dt,_t,lt,xt)=>{_e(X,[dt,_t],.1,(Rt,Yt)=>q(Rt,Yt,N+.006,lt),[pt,gt("#ffd23e"),gt("#ff6fb0")].filter(Rt=>Math.hypot(...[0,1,2].map(Yt=>Math.sqrt(Rt[Yt])-Math.sqrt(_[Yt])))>.35)[xt%2],{kd:kt,rot:xt}),_e(qe(6),[dt,_t],.032,(Rt,Yt)=>q(Rt,Yt,N+.012,lt),gt("#ff7a1a"),{kd:kt})})},vp=g=>Vt(He(gt("#2f5f9e"),g,.22));if(!y){let g=v,x=m*.45,_=Math.max(Ve+.05,xr),A=N=>i.um?N:ze(Qt,.72),L=N=>J=>ji(Math.sin(J)*.4,Math.cos(J)*.4)-N/2+.01;if(g==="bshort"){let N=Is(Hi(.5));ae(N,Qt,.06,kt),Gi(i.um,N,Qt,x,_,.06),Ht(L(.09),.09,.062,A(He(Qt,pt,.75)),kt,qt,vr)}if(g==="eng"){let N=Yu(.4);ae(N,Qt,.028,0),Gi(i.um||(i.uc===10?6:0),N,Qt,m,_,.028),Ht(L(.075),.075,.05,A(He(Qt,Kt,.4)),kt,qt,vr)}if(g==="bhose"){let N=Yu(.8);ae(N,Qt,.026,0),Gi(i.um||(i.uc===10?6:0),N,Qt,m,_,.026),Ht(L(.06),.06,.045,A(He(Qt,pt,.45)),kt,qt,vr)}if(g==="jogg"&&(ae(Is((V===5?.31:.24)+nt),Qt,.05,kt),$t((V===5?.35:.28)+nt,.1,.07,ze(Qt,.6))),g==="herz"&&ae(Is(Hi(.45)),pt,.055,kt),g==="jeans"){let N=vp(Qt);ae(Is((V===5?.33:.24)+nt),N,.03,kt),$t((V===5?.37:.29)+nt,.09,.05,He(N,pt,.45));for(let J of[1,-1])K.push(()=>_e([[-1,-1],[1,-.9],[.9,1],[-.9,.9]],[J*Me(R,w,.5),m*.5],.1,(dt,_t)=>q(dt,_t,.04),He(N,pt,.5),{kd:kt,rot:J*.2}))}if(g==="leder"&&(ae(Is(Hi(.42)),Vt(gt("#8a5a2a")),.045,kt),$t(Hi(.42)+.035,.075,.065,Qt)),(g==="mini"||g==="tutu"||g==="kilt")&&ae(Is(Hi(.72)),ze(Qt,.45),.012,kt),g==="tanga"){ae(Is(.12+nt),He(Qt,Kt,.55),.014,0);let N=(dt,_t,lt,xt)=>Math.max(xt,_t-ji(dt,lt),m+.02+Math.abs(dt)*.6-(lt<0?.1:0)-_t),J=i.oc===i.uc?gt("#ff3f9c"):St;ae(N,J,.03,0),Gi(i.um,N,J,m,_,.044)}g==="schlag"&&ae(Is(.14+nt),Qt,.03,kt)}let _p=It?Et[1]-It-.05:9,yp=(g,x,_)=>_<=0?g+.035:Math.min(g,x-_),Ku=(g,x,_)=>{let A=F-.03-_*ki(-.05,.3,x)*(1-Math.min(1,Math.abs(g)/(tt*.75)));return It?A+ki(-.02,.14,x)*Math.max(0,Et[1]+It*.86-A):A},Gr=Math.max(m+p*.8,It?Et[1]+It*.88:0),Ju=g=>be(()=>tt*.45,g,.05,i.om===1?gt("#3a1c0c"):St,Gr-.012,m+p*.78),_i=(g,x,_,A)=>(L,N,J,dt,_t,lt)=>Math.max(_t,N-Ku(L,J,_)-2*vn(dt*9),Math.min(g,_p)-N-2*vn(dt*9),yp(dt,lt,x),A?A(L,N,J):-9),Ys=Me(Ve-.04,Ge+yt*.12-.12,ki(.35,.9,f)),Mp=(g,x)=>x-Gr,_r=.03,bp={fein:.3,shirt:.08,hawaii:.32,dirndl:.42,weste:.1,latz:.12,fummel:.4,retro:.34,suit:.4}[u]??0;if(u==="fein"){let g=_i(Ys,0,.3,Mp);ae(g,St,_r,kt),Gi(i.om,g,St,Ys,F,_r),Ju(.17)}let oi=Math.max(.17,It*1.03),Qn=[Et[0],Et[1]+It*.02];if(u==="tri"){let g=(x,_,A,L,N)=>{let J=Math.abs(x)-Qn[0],dt=_-Qn[1];return Math.max(L+.02,N,-A+.02,Math.hypot(J*(1+Math.max(0,dt/oi)*.55*vn(1-d*2.2)),dt)-oi*1.02)};Ht(()=>Qn[1]-oi*.8,.06,.045,i.om?He(St,pt,.2):ze(St,.8),0,ft),ae(g,St,.032,0),Gi(i.om||(i.oc===10?6:0),g,St,Qn[1]-oi,Qn[1]+oi,.032)}if(u==="band"){let g=(x,_,A,L,N)=>Math.max(L+.02,N,Math.abs(_-Qn[1])-Math.max(.17,It*.82));ae(g,St,.034,kt),Gi(i.om||(i.oc===10?6:0),g,St,Qn[1]-oi,Qn[1]+oi,.034);for(let x of[1,-1])Ht(()=>Qn[1]+x*(Math.max(.17,It*.82)-.02),.05,.06,i.om?He(St,pt,.55):ze(St,.75),kt,ft)}if(u==="balk"){let g=(x,_,A,L,N)=>Math.max(L+.02,N,-A+.02,Math.hypot((Math.abs(x)-Qn[0])*.92,_-Qn[1])-oi*1.05);Ht(()=>Qn[1]-oi*.55,.13,.045,St,0,ft),ae(g,St,.036,0),Gi(i.om||(i.oc===10?6:0),g,St,Qn[1]-oi,Qn[1]+oi,.036),be((x,_)=>tt*.45,.08,.05,He(St,pt,.3),Qn[1]+oi*.5,Qn[1]-oi*.55,0)}if(u==="retro"||u==="suit"){let g=u==="retro",x=(_,A,L,N,J,dt)=>{let _t=g?Hi(.5)-A:Me(m-.06+Math.max(0,Math.abs(_)-R*.5)*.55,Math.min(m-.07,ne[1]-he-.06),ki(.08,-.1,L))-A;return Math.max(N+.02,J,A-Gr+(L<0&&!g?ki(0,-.2,L)*Math.min(.25,Gr-xr):0),_t)};Ju(g?.17:.12),ae(x,St,.032,g?kt:0),g&&!i.om&&ae((_,A,L,...N)=>Math.max(x(_,A,L,...N),Math.cos((Gr-A)*17)*-.05),pt,.004,kt,!1),Gi(i.om,x,St,m*.6,F,.032),g?$t(Hi(.5)+.03,.06,.055,ze(St,.6)):ae((_,A,L,...N)=>{let J=x(_,A,L,...N);return Math.max(J,-.035-J)},St[0]+St[1]+St[2]>1.6?gt("#ff7a1a"):He(St,pt,.7),.004,0,!1)}if(u==="shirt"){let g=_i(Ys,.34,.08);ae(g,St,_r,kt),Gi(i.om,g,St,Ys,F,_r)}if(u==="hawaii"&&ae(_i(Ve-.12,.4,.32),St,.04,kt),u==="dirndl"){ae(_i(Ve-.02,.3,.42),pt,_r,kt);let g=_i(Ve-.05,0,.4);ae((x,_,A,L,N,J)=>Math.max(g(x,_,A,L,N,J),_-(It?Et[1]+It*.5:m+p*.72)-(Math.abs(x)>tt*.5?.3:0)),St,.03,kt)}if(u==="smok"||u==="jack"){let g=u==="smok",x=He(Kt,St,g&&i.oc<10?.16:.05),_=_i(Ve-.15,.9,0),A=L=>.3*ki(Ge,F,L)*(1+d*.6);ae(_i(Ve-.13,.93,0),pt,_r,kt),ae((L,N,J,...dt)=>Math.max(_(L,N,J,...dt),J>0?(g?.02:.05)+A(N)-Math.abs(L):-1),x,.045,g?kt:0),ae((L,N,J,...dt)=>Math.max(_(L,N,J,...dt),J>0?Math.abs(Math.abs(L)-.09-A(N))-.055:9,Ge+.12-N),g?He(St,Kt,.15):ze(x,2.2),.02,0)}if(u==="weste"){let g=Vt(gt("#ff7a12"));ae(_i(Ve-.05,.4,.1),pt,.02,kt);let x=_i(Ve-.1,.08,.25);ae(x,g,.05,kt);for(let _ of[m+p*.36,m+p*.62])Ht(()=>_,.12,.085+It*.07,gt("#e9f0f5"),1,ft);ae((_,A,L,...N)=>Math.max(x(_,A,L,...N),Math.abs(_)-.02,-L),ze(g,.4),.004,kt,!1)}if(u==="ringel"){let g=_i(Ve-.12,.94,0);ae(g,St,.055,kt),i.om?Gi(i.om,g,St,Ve,F,.055):ae((x,_,A,L,N,J)=>Math.max(g(x,_,A,L,N,J),L>0?Math.sin(J*zt*17)*.05:Math.cos((Gr-_)*17)*-.05),pt,.004,kt,!1),ae((x,_,A,L,N)=>Math.max(N,Math.abs(_-F+.02)-.06,Math.hypot(x,A)-Te*1.9),ze(St,.75),.05,kt)}if(u==="latz"){let g=Vt(He(gt("#2f5f9e"),Qt,.24)),x=_i(Ve-.12,.36,.12);ae(x,St,.02,kt),Gi(i.om,x,St,Ve,F,.02),ae((L,N,J,dt)=>Math.max(dt,N-Math.max(ji(L,J),J>0?Ve+f*.25:0,Ve+.05),(V===5?.33:.24)+nt-N),g,.04,kt);let _=It?Math.max(F-p*.24,Et[1]+It*.8):F-p*.24,A=Math.max(tt*.62,It?Et[0]+It*.4:0);ae((L,N,J,dt,_t)=>Math.max(dt,_t,-J,Math.abs(L)-A,N-_,Ve-.05-N),g,.045,kt),be(()=>tt*.45,.13,.1,ze(g,.85),_-.08,Ve+.05),$t((V===5?.37:.29)+nt,.09,.06,He(g,pt,.4));for(let L of[1,-1]){let N=q(L*tt*.45,_-.04,.11);N&&Y.sph(ri(N.p,N.n,[.055,.055,.03]),le,{kd:1,s:10,wb:ve})}_e([[-1,.8],[-1,-.4],[-.6,-.9],[.6,-.9],[1,-.4],[1,.8]],[0,Me(Ve,_,.45)],.15,(L,N)=>q(L,N,.112),ze(g,.72),{kd:kt})}if(u==="ritter"){let g=_i(Ve-.08,.94,0);ae(g,ke,.05,1),Ht(x=>Ve+.04,.1,.075,le,1,ft)}if(u==="fummel"){let g=_i(Ys-.03,.9,.4);ae(g,St,_r,kt),Zu(g,St)}if(!y&&(v==="jeans"||v==="leder")&&Ht(g=>ji(Math.sin(g)*.4,Math.cos(g)*.4)-.04,.1,.065,v==="leder"?We:Kt,0,qt,vr),v==="leder"&&!y&&u!=="smok"){be(()=>tt*.42,.1,.075,gt("#8a5a2a"),Ve,Ve);let g=m+p*.62;K.push(()=>{let x=[[],[]];for(let _=0;_<=6;_++){let A=(_/6*2-1)*tt*.42;for(let L of[0,1]){let N=q(A,g+.06-L*.12,.07);N&&x[L].push(N.p)}}x[0].length===7&&x[1].length===7&&Y.sheet(x,gt("#8a5a2a"),{kd:kt,wb:ve})})}let Qi=g=>(x,_,A,L)=>Math.max(L,_-g);if(V===0&&(ae(Qi(.25),ye,.035,0),ae(Qi(.08),pt,.025,0)),V===1){let g=Math.max(.3,Math.min(.62,m*.62));ae(Qi(g),ye,.06,0),$t(g-.02,.08,.09,He(ye,pt,.5),0),ae(Qi(.06),ze(ye,.35),.02,0)}if(V===2){let g=Math.max(.34,m*.42);ae(Qi(g),pt,.03,kt),$t(g-.05,.045,.05,ye),$t(g-.13,.045,.05,ye),ae((x,_,A,L)=>Math.max(L,_-.32,Math.min(Math.abs(A-.2)-.045,Math.max(Math.abs(_-.2)-.035,A-.1)),.03-_),We,.025,0),ae(Qi(.06),We,.03,0)}if(V===3){ae((g,x,_,A)=>Math.max(A,x-(.36-ki(0,.12,_)*.17)),ye,.02,0);for(let g of[1,-1])Y.tube([[g*w,.2,-.12],[g*w,.1,-.13],[g*w,.01,-.13]],[.06,.028,.032],Kt,{s:7,n:4})}if(V===4&&(ae(Qi(.33),ye,.03,0),ae((g,x,_,A)=>Math.max(A,x-.5,.42-_),He(ye,pt,.85),.015,0),ae(Qi(.06),Kt,.02,0)),V===5)for(let g of[1,-1])for(let x=0;x<4;x++){let _=(x-1.4)*.34+.25,A=.06-x*.009;Y.ball([g*(At[0]+Math.sin(_)*.16),A*.95,At[2]+Math.cos(_)*.15],[A,A,A*1.25],at,{s:8,kd:Qe})}if(V===6&&ae(Qi(.24),ye,.025,0),V===7){ae(Qi(.3),ye,.05,kt);let g=He(ye,pt,.45);for(let x of[1,-1]){let _=[x*At[0],.24,At[2]-.02];Y.ball([_[0],_[1]+.08,_[2]],[.17,.13,.15],g,{kd:kt});for(let A of[1,-1])Y.tube([[_[0]+A*.07,_[1]+.12,_[2]],[_[0]+A*.09,_[1]+.3,_[2]-.05]],[.045,.05],g,{s:6,n:3,kd:kt}),Y.ball([_[0]+A*.06,_[1]+.13,_[2]+.125],.025,Kt,{s:6})}}if(V===8){let g=Math.max(.32,Math.min(.6,m*.6));ae((x,_,A,L)=>Math.max(L,_-g-Math.abs(Math.cos(Math.atan2(A,Math.abs(x)-w)))*.06),He(We,ye,.25),.045,0),$t(g-.08,.06,.07,le,1),ae(Qi(.05),Kt,.02,0)}if(n(4)&&be(()=>tt*.62,.13,.12,We,It?Math.min(m+p*.45,Et[1]-It*.75):m+p*.45,m+p*.5,0),Le&&ae((g,x,_,A,L,N)=>Math.max(-A,g,.36-N,N-.93),(g,x,_)=>ze(pt,.92+.08*Math.sin((g+x+_)*40)),.065,kt),sn&&!e){let g=zu(77),x=Ut.length/dn,_=[],A=Me(.1,.24,sn),L=tn===2?.085:Me(.2,tn===0||tn===3?.115:.095,sn)*(o?1.35:1),N=o?110:200,J=[],dt=new Uint8Array(x);for(let lt of Ie)if(!dt[lt]){dt[lt]=1;let xt=lt*dn;Ut[xt+6]===0&&ds(Ut[xt],Ut[xt+1],Ut[xt+2],Ut[xt+11],Ut[xt+12],Ut[xt+14])>.005&&_.push(lt)}for(let lt=_.length-1;lt>0;lt--){let xt=g()*(lt+1)|0;[_[lt],_[xt]]=[_[xt],_[lt]]}let _t=(lt,xt,Rt,Yt=.9)=>{let mt=(g()-.5)*1.5,Tt=Ti([xt[0]*.25+mt*.8,-Yt+xt[1]*.2+Math.abs(mt)*.3,xt[2]*.25+(g()-.5)*.6]);Y.tuft(lt,xt,Tt,Rt*(.75+g()*.55),Rt*.27,ze(Vi,.75+g()*.5),ve)};for(let lt of _){if(J.length>=N)break;let xt=lt*dn,Rt=Ut[xt],Yt=Ut[xt+1],mt=Ut[xt+2],Tt=!0;for(let Jt of J)if((Jt[0]-Rt)**2+(Jt[1]-Yt)**2+(Jt[2]-mt)**2<L*L){Tt=!1;break}Tt&&(J.push([Rt,Yt,mt]),_t([Rt,Yt,mt],[Ut[xt+3],Ut[xt+4],Ut[xt+5]],A*(Yt<m?.8:1)*(tn===2?.55:1)))}if((tn<2||tn===3)&&sn>.22&&u!=="tri"&&u!=="band"&&u!=="balk")for(let lt=-3;lt<4;lt++){let xt=lt*.065,Rt=Ku(xt,.4,bp),Yt=q(xt,Math.min(Rt,F-.05)+.015,.03);if(Yt){let mt=Ti([xt*2,1-g()*.7,.9]);Y.tuft(Yt.p,Ti([xt,.55,1]),Ti([mt[0]+(g()-.5),mt[1]-.7,.3]),A*1.35,A*.32,ze(Vi,.8+g()*.4),ve)}}if((tn===0||tn===6||tn===3)&&sn>.15&&["fein","tri","band","balk","retro","suit"].includes(u))for(let[lt,xt]of[[1,je],[-1,H]]){let Rt=Ti([xt.E[0]-ue[0],xt.E[1]-ue[1],0]),Yt=[Rt[1],-Rt[0]],mt=Me(.16,tn===6?.5:.3,sn),Tt=tn===6?10:6;for(let Jt=0;Jt<Tt;Jt++){let Bt=.1+Jt/Tt*.16,Zt=Jt%5<3?1:-1,ge=[lt*(ue[0]+Rt[0]*Bt+Yt[0]*jt*.7),ue[1]+Rt[1]*Bt+Yt[1]*jt*.7],Ze=Xn(Ft,ge[0],ge[1],.9*Zt,0,0,-Zt,1.1);!Ze||qt(...Ze)<.01||Y.tuft(Ze,Ti([lt*.2,-.3,Zt]),Ti([lt*(g()-.3)*.7,-1,Zt*.35]),mt*(.7+g()*.5),mt*.2,ze(Vi,.8+g()*.4),.2)}}}if(Y.ko=0,!e)for(let g of K)g();Y.ko=.85;let Eo=(g,x,_,A,L,N,J={})=>{let dt=c(J.n||44),_t=J.rows||6,lt=[],xt=[];for(let mt=0;mt<=dt;mt++){let Tt=mt/dt*2*nn;xt.push(rt(Tt,g(Tt),.05)||[Math.sin(Tt)*Z,g(Tt),Math.cos(Tt)*it])}let Rt=xt.map(mt=>Math.hypot(mt[0],mt[2]));for(let mt=0;mt<_t;mt++){let Tt=mt/(_t-1),Jt=[];for(let Bt=0;Bt<=dt;Bt++){let Zt=Bt/dt*2*nn,ge=Me(g(Zt),x,Tt),Ze=mt?rt(Zt,ge,.05):null,cn=Math.max(Rt[Bt]+_*Math.pow(Tt,.8)/_t*1.6,Ze?Math.hypot(Ze[0],Ze[2]):0);mt&&(Rt[Bt]=cn);let xe=cn+L*Math.cos(Zt*A)*Tt;Jt.push([Math.sin(Zt)*xe,ge+(J.up||0)*Tt*Tt,Math.cos(Zt)*xe])}lt.push(Jt)}let Yt=(mt,Tt,Jt)=>Math.max(ve(mt,Tt,Jt)*.8,.25*vn((g(0)-Tt)*2));if(J.col2)for(let mt=0;mt<_t-1;mt++)Y.sheet([lt[mt],lt[mt+1]],J.col2(mt),{two:ze(N,.35),wrap:1,kd:kt,wb:Yt,roh:mt<_t-2});else Y.sheet(lt,N,{two:ze(N,.35),wrap:1,kd:kt,wb:Yt});return lt},Ps=g=>ji(Math.sin(g)*.4,Math.cos(g)*.4)-.03;if(!e){if(!y){if(v==="mini"){let g=i.um,x=g===1?gt("#e8a23a"):g===2?gt("#39ff5a"):Qt,_=g===2?gt("#ff2fd0"):pt,A=Eo(Ps,Math.min(Hi(.62),m-.12),.5,8,.035,x,{rows:5,col2:g===5||g===2||g===4?L=>L%2?_:x:null});if(g===1||g===6||g===7||g===3)for(let L=1;L<5;L++)for(let N=L%2;N<A[0].length-1;N+=o?4:3){let J=A[L][N].map((_t,lt)=>(_t+A[L-1][N][lt])/2),dt=Ti([J[0],.15,J[2]]);Y.sph(ri(Bi(J,dt,.008),dt,[.055,.055,.012]),g===1?gt("#3a1c0c"):g===3?Xe:pt,{s:7,r:4,kd:kt,wb:.15})}}if(v==="kilt"){let g=He(Qt,Kt,.45),x=He(Qt,pt,.55);Eo(Ps,Hi(.45),.42,14,.03,Qt,{rows:7,n:42,col2:_=>[Qt,g,Qt,x,Qt,g][_%6]})}if(v==="tutu")for(let g=0;g<3;g++)Eo(x=>Ps(x)-.02+g*.01,m-.02-g*.09,.8-g*.17,9+g*2,.075,He(Qt,pt,.1+g*.25),{rows:4,n:36,up:.1});if(v==="schlag")for(let g of[1,-1]){let x=[],_=c(16);for(let A=0;A<4;A++){let L=A/3,N=Me(Math.max(.42,m*.5),.09,L),J=Me(ie*1.2+.06,.37,L*L*.6+L*.4),dt=Me(Me(R,w,.6),w,L);x.push(Array.from({length:_+1},(_t,lt)=>{let xt=lt/_*2*nn;return[g*dt+Math.sin(xt)*J,N,Math.cos(xt)*J*1.05+L*.05]}))}Y.sheet(x,Qt,{wrap:1,two:ze(Qt,.35),kd:kt})}if(v==="herz"&&Hr(Is(Hi(.45)),o?8:14,.04,m*.5,Ve,0,(g,x,_,A)=>_e(ht,[g,x],.075,(L,N)=>q(L,N,.062,_),Qt,{kd:kt,rot:(A%3-1)*.3})),v==="jeans"||v==="leder"){let g=rt(0,Ps(0)-.02,.06);g&&Y.sph(Be(g,[0,0,0],[.09,.065,.03]),le,{kd:1,e:.4,s:12,wb:ve})}if(v==="leder")for(let g of[1,-1])_e(Ct,[g*R*1.1,m-.02],.07,(x,_)=>q(x,_,.055),gt("#e8d9b0"),{kd:kt});if(v==="jogg"){let g=Ps(0)-.02;for(let x of[1,-1]){let _=rt(0,g,.09);_&&Y.tube([[x*.02,_[1],_[2]],[x*.07,_[1]-.07,_[2]+.03],[x*.08,_[1]-.15,_[2]+.03]],.015,pt,{s:5,n:5,wb:.35})}}if(v==="bhose")for(let g of[1,-1]){let x=rt(g*nn/2,Ve-.02,.05);if(x)for(let[_,A]of[[.16,.1],[.17,-.08],[.07,-.24],[0,-.2]])Y.tube([x,[x[0]+g*_*.6,x[1]+A*.7+.02,x[2]+.05],[x[0]+g*_,x[1]+A,x[2]+.03]],[.028,.034,.02],i.um?He(Qt,pt,.35):ze(Qt,.8),{s:5,n:4,wb:.4})}}if(u==="tri"||u==="balk"){if(u==="tri")for(let x of[1,-1]){let _=[];for(let A=0;A<=4;A++){let L=A/4,N=q(x*Me(Et[0],Te*.9,L),Me(Et[1]+oi*.85,F-.05,L),.03);N&&_.push(N.p)}_.length>2&&Y.tube(_,.03,i.om?He(St,pt,.35):ze(St,.85),{s:6,n:8,wb:ve})}let g=q(0,Et[1]-oi*.3,.05);if(g&&(u==="tri"?i.om&&Y.torus(ri(g.p,[0,0,1]).multiply(Be([0,0,0],[nn/2,0,0])),.05,.018,le,{kd:1,s:5,n:10,wb:.6}):[1,-1].map(x=>Y.sph(Be([x*.075,g.p[1],g.p[2]+.03],[0,0,x*.35],[.085,.055,.04]),He(St,pt,.6),{s:8,wb:.6}))),u==="balk"||i.om===4)for(let x of[1,-1])for(let _=0;_<(o?6:10);_++){let A=nn+(_+.5)/(o?6:10)*nn,L=x*Qn[0]+Math.cos(A)*oi*.98,N=Qn[1]+Math.sin(A)*oi*.98,J=q(L,N,.03);!J||J.n[2]<.1&&J.p[2]<0||(u==="balk"?Y.sph(ri(J.p,J.n,[.06,.06,.04]),He(St,pt,.6),{s:7,r:4,kd:kt,wb:ve}):Y.tube([J.p,[J.p[0],J.p[1]-.14,J.p[2]+.02]],[.02,.026],He(St,pt,.55),{s:5,n:2,kd:kt,wb:.6}))}}if(u==="suit"){let g=It>.2?m+p*.3:m+p*.6;if(!i.om){let x=_=>(A,L)=>q(A,L,.04+_);_e(S,[0,g],.15,x(0),pt,{kd:kt});for(let _ of[0,nn/2])_e([[-1,-.28],[1,-.28],[1,.28],[-1,.28]],[0,g],.105,x(.006+_*.002),i.oc===0?Kt:gt("#ff8a12"),{kd:kt,rot:_})}}if(u==="retro")for(let g=0;g<3;g++){let x=q(0,Me(F-.42,Ge+.1,g/2),.045);x&&Y.sph(ri(x.p,x.n,[.055,.055,.025]),He(St,pt,.75),{s:9,wb:ve})}if(u==="shirt"&&!i.om&&It>.22)Hr(_i(Ys,.34,.08),o?6:11,.05,Ys,F,0,(g,x,_)=>{let A=N=>(J,dt)=>q(J,dt,.045+N,_);_e([[.2,-.35],[.62,-.35],[.62,.3],[.2,.3]],[g,x],.1,A(0),pt,{kd:kt}),_e([[-.55,-.6],[.35,-.6],[.35,.45],[-.55,.45]],[g,x],.1,A(.005),Xe,{kd:kt}),_e(qe(8),[g-.1*.1,x+.1*.45],.1*.55,A(.01),pt,{kd:kt,sy:.5})});else if((u==="shirt"||u==="fein")&&!i.om){let g=It?Et[1]:m+p*.6,x=_=>(A,L)=>q(A,L,.056+_);if(u==="shirt"){let _=.18+It*.12;_e(S,[0,g],_,x(0),He(St,i.oc===9?Kt:pt,.88),{kd:kt}),_e([[-.55,-.6],[.35,-.6],[.35,.45],[-.55,.45]],[0,g],_*.95,x(.009),Xe,{kd:kt}),_e(qe(10),[-.09*_,g+_*.45],_*.5,x(.014),pt,{kd:kt,sy:.5}),_e([[0,-.35],[.32,-.35],[.32,.3],[0,.3]],[_*.33,g-_*.03],_*.95,x(.006),Xe,{kd:kt})}}if(u==="hawaii"){Hr(_i(Ve-.12,.4,.32),o?9:18,.06,Ve-.05,F-.12,0,(g,x,_,A)=>{_e(X,[g,x],.115,(L,N)=>q(L,N,.05,_),[pt,gt("#ffd23e"),He(St,Kt,.55)][A%3],{kd:kt,rot:A}),_e(qe(7),[g,x],.035,(L,N)=>q(L,N,.056,_),gt("#ff7a1a"),{kd:kt})});for(let g=0;g<4;g++){let x=q(0,Me(F-p*.32,Ve,g/3.2),.05);x&&Y.sph(ri(x.p,x.n,[.03,.03,.015]),pt,{s:7,wb:ve})}}if(u==="dirndl"){let g=It?Et[1]-It*.3:m+p*.6;for(let _=0;_<4;_++){let A=Me(g,Ve+.06,_/3.4),L=(lt,xt)=>q(lt,xt,.08),N=L(-.09,A),J=L(.09,A-.07),dt=L(.09,A),_t=L(-.09,A-.07);N&&J&&dt&&_t&&(Y.tube([N.p,J.p],.016,pt,{s:5,n:2,wb:ve}),Y.tube([dt.p,_t.p],.016,pt,{s:5,n:2,wb:ve}))}v!=="mini"&&v!=="tutu"&&v!=="kilt"&&Eo(Ps,Hi(.5),.5,10,.045,He(St,Kt,.15),{rows:5});let x=[];for(let _=0;_<5;_++){let A=_/4,L=[];for(let N=0;N<=8;N++){let J=(N/8-.5)*Me(.5,.85,A)*Math.max(.8,Z*1.7),dt=Me(Ps(0)+.01,Hi(.6),A),_t=rt(Math.atan2(J,.5),dt,.12+.13*A)||[J,dt,.4+A*.2];L.push([_t[0],dt,Math.max(_t[2]+.012*Math.sin(N*2)*A,x[_-1]?x[_-1][N][2]:-9)])}x.push(L)}Y.sheet(x,pt,{two:ze(pt,.7),kd:kt,wb:.25});for(let _ of[-1,1])Y.sph(Be([_*.1,Ps(0),(rt(0,Ps(0),.12)||[0,0,.5])[2]],[0,0,_*.4],[.1,.055,.04]),pt,{s:8,wb:ve})}if(u==="smok"){let g=q(0,F-.1,.07)||{p:[0,F-.1,.3]};for(let x of[1,-1])Y.sph(Be([x*.1,g.p[1],g.p[2]+.02],[0,0,x*.15],[.12,.085,.05]),St,{s:10});Y.ball([0,g.p[1],g.p[2]+.04],.045,ze(St,.6),{s:8});for(let x=0;x<3;x++){let _=q(0,Me(F-.32,Ge+.05,x/2),.045);_&&Y.sph(ri(_.p,_.n,[.028,.028,.015]),Kt,{s:7,wb:ve})}}if(u==="jack")for(let g of[1,-1])for(let x=0;x<4;x++){let _=Xn(qt,g*tt*(.45+x*.13),F+.4,-.02,0,-1,0,1.2);_&&Y.tube([_,[_[0],_[1]+.15,_[2]]],[.05,.004],ke,{kd:1,s:6,n:2})}if(u==="ritter")for(let g of[1,-1]){let x=[g*(ue[0]+.02),ue[1]+.03,0];Y.sph(Be(x,[0,0,-g*.5],[.27+l*.1,.2+l*.08,.27+l*.1]),ke,{kd:1,ang:1.75}),Y.torus(Be([x[0]+g*.02,x[1]-.02,0],[0,0,-g*.5]),.265+l*.1,.025,le,{kd:1,s:6,n:16})}if(["fein","tri","band","balk","shirt","fummel"].includes(u)){let g=Ge-yt*.3,x=q(0,g,0);x&&g>ji(0,.5)+.06&&(u==="tri"||u==="band"||u==="balk"||g<Ys-.03)&&Y.sph(ri(x.p,x.n,[.035,.045,.012]),ze(at,.4),{s:8,wb:ve})}if(n(0)){let g=F-.5-d*.1,x=[],_=o?6:10;for(let L=0;L<=_;L++){let N=L/_,J=q(Te*1.35*(1-N),Me(F-.02,g,Math.pow(N,1.5)),.1);J&&x.push(J.p)}for(let L of[1,-1])x.forEach((N,J)=>{L<0&&J===x.length-1||Y.sph(Be([L*N[0],N[1],N[2]],[0,0,L*(J%2?.9:-.5)],[.072,.05,.045]),le,{kd:1,s:7,r:4,wb:ve})});let A=x[x.length-1];A&&(Y.sph(Be([0,A[1]-.13,A[2]+.03],[-.1,0,0],[.15,.15,.04]),le,{kd:1,s:14,wb:ve}),Y.sph(Be([0,A[1]-.13,A[2]+.065],[-.1,0,0],[.06,.085,.025]),gt("#ff2f5a"),{s:8,wb:ve}))}if(n(3)){let g=["fein","tri","band","balk","retro","suit","shirt","weste","latz","dirndl"].includes(u),x=g&&u!=="shirt"&&u!=="weste"&&u!=="dirndl"&&u!=="latz",_=x?[Me(ue[0],H.E[0],.62),Me(ue[1],H.E[1],.62)]:Le?null:[H.H[0],H.H[1]];if(_&&!(Le&&!x)){let A=N=>(J,dt)=>{let _t=Xn(Ft,-_[0]+J,_[1]+dt,2.6,0,0,-1,2.9);if(!_t)return null;let lt=fs(Ft,_t);return{p:Bi(_t,lt,.012+N),n:lt}},L=x?Math.min(.13,jt*.95):.1;_e(ht,[0,0],L,A(0),gt("#d4122e")),_e([[-1,-.18],[1,-.18],[1,.18],[-1,.18]],[0,.1*L],L*.8,A(.007),gt("#ffe9a8"),{rot:.25})}}if(n(4)){let g=-ot(m+p*.6),x=[0,m+p*.62,Math.min(g-.36,ne[1]+he>m+p*.4?ne[2]-he*.6:9)],_=gt("#a0602a"),A=Be(x,[-.08,0,0],1.12);Y.lathe(A,[[0,-.45],[.26,-.45,ze(_,.8)],[.3,-.34,_],[.315,-.33,ke,1],[.345,-.2,ke,1],[.335,-.19,_],[.37,0,_],[.335,.19,_],[.345,.2,ke,1],[.315,.33,ke,1],[.3,.34,_],[.26,.45,_],[0,.45,ze(_,.7)]],_,{s:c(20)}),Y.tube([[x[0]+.12,x[1]-.4,x[2]+.1],[tt+.12,x[1]-.3,0],[tt*.7,m+p*.5,ot(m+p*.5)+.14]],.03,Kt,{s:6,n:10})}if(n(5)){let g=-ot(m+p*.75)-.02;for(let x of[1,-1])for(let _=0;_<5;_++){let A=.95-_*.36,L=.62-_*.055;Y.sph(Be([x*(.14+Math.cos(A)*L*.95),m+p*.76+Math.sin(A)*L*.95,g-.1+_*.018],[0,x*.25,x*A],[L*.62,.125,.05]),He(pt,gt("#bfe4ff"),_*.13),{s:10,r:7,wb:.35})}}if(n(6)){let g=Math.min(-ot(m+.15),ne[2]-he*.55),x=m+p*.16,_=[[0,x,g+.05],[-.2,x-.12,g-.3],[-.6,x+.02,g-.42],[-.95,x+.42,g-.3],[-.85,x+.78,g-.2]],A=gt("#c21a2c");Y.tube(_,[.075,.065,.055,.045,.035],A,{s:8,n:18,wb:.3}),Y.lathe(Be([-.83,x+.74,g-.19],[0,0,.25],[1,1,.45]),[[0,-.06],[.17,-.02],[.09,.1],[0,.26]],A,{s:10,wb:.4})}if(n(8)){let g=m+p*.24,x=[],_=c(28);for(let N=0;N<_;N++){let J=N/_*2*nn;x.push(rt(J,g,.12)||[Math.sin(J)*.5,g,Math.cos(J)*.4])}Y.tube(x,.17,pt,{closed:!0,n:_,s:c(9),cf:N=>Math.floor(N*12)%2?gt("#e8202e"):pt,wb:.2});let A=x[0][2]+.08,L=gt("#ffd21e");Y.tube([[0,g+.05,A],[0,g+.28,A+.09],[0,g+.38,A+.12]],[.1,.075,.1],L,{s:8,n:7,wb:.25}),Y.sph(Be([0,g+.37,A+.25],[.2,0,0],[.075,.035,.09]),gt("#ff7a1a"),{s:8,wb:.25});for(let N of[1,-1])Y.ball([N*.055,g+.43,A+.2],.026,Kt,{s:6,wb:.25})}if(Xt){let g=je.H,x=Be([g[0]+.02,g[1]+.1,g[2]+.1+we*.4],[.1,0,-.12],1.1);Y.lathe(x,[[0,-.24],[.2,-.24],[.215,-.2,He(Xe,pt,.5)],[.19,-.17,Xe],[.2,.18,Xe],[.215,.2,pt],[.23,.24,pt],[0,.3,pt]],Xe,{s:c(16)});for(let _ of[[-.1,.27,.08],[.1,.28,.05],[0,.3,-.09],[.02,.3,.02]])Y.sph(x.clone().multiply(Be(_,[0,0,0],.11)),pt,{s:8});Y.tube([[.19,.13,.02],[.36,.1,.02],[.36,-.12,.02],[.19,-.15,.02]],.035,He(Xe,pt,.45),{m:x,s:7,n:12}),Y.sph(x.clone().multiply(Be([.12,.13,.17],[0,0,0],[.035,.1,.03])),pt,{s:7})}if(n(11)){let g=[],_=-ot(m+p*.8)-.04,A=i.oc===i.uc||i.oc===9?gt("#d4122e"):St,L=Math.max(.12,m*.35);for(let J=0;J<7;J++){let dt=J/6,_t=[];for(let lt=0;lt<=12;lt++){let xt=lt/12*2-1,Rt=-xt*Me(tt*.95,tt*1.15+.45,dt),Yt=Me(F-.08,L,dt),mt=Xn(qt,Rt,Yt,-2.4,0,0,1,2.4),Tt=Math.min(mt?mt[2]-.15-.15*h:9,_-dt*.34-.02+Math.cos(xt*9)*.06*dt+xt*xt*.12*(1-dt));J&&(Tt=Math.min(Tt,g[J-1][lt][2]+.05)),_t.push([Rt,Yt+xt*xt*.05,Tt])}g.push(_t)}Y.sheet(g,A,{two:ze(A,.6),kd:kt,wb:(J,dt)=>.5*vn((F-dt)/(F-L))});let N=[];for(let J=0;J<=8;J++){let dt=rt(-1.9+J/8*3.8,F-.1,.07,ft);dt&&N.push(dt)}N.length>4&&Y.tube(N,.055,A,{s:7,n:12,kd:kt})}}let Sp=Y.p.length/3,O=W,wn=i.au,Ei=(g,x={})=>{Y.ko=.9;let _=O*(x.r||.31),A=x.p||P(g*(x.x??.37),x.y??.14),L=x.out??-.25,N=x.c||Bi(A.p,[A.n[0]*.5,A.n[1]*.3,1],_*L),J=x.i||gt("#4a7a2a"),dt=x.dx||0,_t=x.dy??-.05,lt=(...Tt)=>new kn().setFromUnitVectors(Wn(0,1,0),Wn(...Tt).normalize());Y.sph(Be(N,[0,0,0],_),x.w||gt("#fbf7ef"),{s:c(18),r:c(9),kd:x.kd||0}),Y.ko=0;let xt=(Tt,Jt,Bt,Zt=0)=>Y.sph($c().compose(Wn(...N),lt(dt,_t,1),Wn(_*Jt,_*Jt,_*Jt)),Bt,{ang:Tt,s:c(18),r:2,kd:Zt}),Rt=x.ia||.62;x.kd?xt(.42,1.03,gt("#fff2a0"),2):(xt(Rt,1.025,ze(J,.55)),xt(Rt*.82,1.035,J),xt(Rt*.48,1.05,Kt),Y.ball([N[0]+_*(dt*.7+.2),N[1]+_*(_t*.7+.3),N[2]+_*.93],_*.13,[1.2,1.2,1.2],{s:8}));let Yt=(Tt,Jt,Bt)=>Y.sph($c().compose(Wn(...N),lt(...Tt),Wn(_*1.1,_*1.1,_*1.1)),Bt,{ang:Jt,s:c(18),r:c(6),kd:x.lc?0:Qe}),mt=x.lid??1;return mt&&Yt([-g*(x.til??.38),1,-.1+(mt-1)*.8],1.42,x.lc||qn),x.low&&Yt([0,-1,-.02],1.25,x.lc||qn),Y.ko=.85,{c:N,er:_}};if(wn===12)for(let g of[1,-1])Ei(g,{r:.31,x:.36,y:.15,out:-.32,ia:.36,dx:-g*.2,dy:g>0?.06:-.06,til:-.1,lid:.82,i:gt("#2f7fae")});if(wn===0)for(let g of[1,-1])Ei(g,{i:gt("#c2421a"),til:.55,lid:1.08});if(wn===1)for(let g of[1,-1])Ei(g,{r:.31,dx:-g*.72,dy:g*.12,i:gt("#2b8fd0"),ia:.45,lid:.85,til:0});if(wn===2){Ei(-1,{til:.45,i:gt("#3f8f4a")});let g=P(.38,.12,-.05*O);Y.sph(ri(g.p,g.n,[O*.36,O*.36,O*.13]),gt("#6a2a8a"),{s:c(14)}),Ei(1,{r:.24,out:.12,til:-.15,lid:1.45,low:1,lc:gt("#8c3fa8"),i:gt("#3f8f4a")})}if(wn===3&&Ei(1,{x:0,y:.2,r:.42,til:0,i:gt("#d8a01a"),out:-.3}),wn===4)for(let g of[1,-1])Ei(g,{r:.4,x:.42,y:.2,out:.25,lid:.62,til:0,ia:.36,dx:g*.12,i:gt("#6a4a2a")});if(wn===5)for(let g of[1,-1])Ei(g,{w:gt("#ff1a24"),kd:2,til:.6,lid:1.15,r:.28});if(wn===6)for(let g of[1,-1]){let x=Ei(g,{r:.3,til:-.12,lid:1.5,i:gt("#2f6fd0"),lc:gt("#5a48c8"),dx:.15});for(let _=0;_<4;_++){let A=.35+_*.42;Y.tube([[x.c[0]+g*Math.cos(A)*x.er*.75,x.c[1]+x.er*.28,x.c[2]+x.er*.95],[x.c[0]+g*Math.cos(A)*x.er*1.25,x.c[1]+x.er*.62,x.c[2]+x.er*1.25]],[.02*T,.006],Kt,{s:4,n:2})}}if(wn===7)for(let g of[1,-1]){let x=P(g*.34,.3,-.08),_=[x.p[0]+g*O*.22,x.p[1]+O*.78,x.p[2]+O*.35];Y.tube([x.p,[x.p[0]+g*O*.02,x.p[1]+O*.3,x.p[2]+O*.4],_],[O*.13,O*.09,O*.1],at,{kd:Qe,s:9,n:9}),Ei(g,{c:_,r:.27,lid:.8,til:.1*g,dx:g*.2,dy:-.1,i:gt("#8f4fc0"),ia:.5})}if(wn===8)for(let g of[1,-1]){Ei(g,{r:.29,w:gt("#ff9a94"),til:-.3,lid:1.3,low:1,i:gt("#7a5a3a"),ia:.45});let x=P(g*.4,-.14,-.02);Y.sph(ri(x.p,x.n,[O*.24,O*.1,O*.07]),He(at,gt("#7a3a8a"),.5),{s:10})}if(wn===9)for(let g of[1,-1]){let x=O*.17,_=P(g*.38,.14,.03).p;for(let A of[1,-1])Y.tube([[_[0]-x,_[1]-x*A,_[2]],[_[0],_[1],_[2]+.04],[_[0]+x,_[1]+x*A,_[2]]],O*.055,Kt,{s:7,n:5})}if(wn===10){Ei(-1,{til:.5,i:gt("#2b8fd0")});let g=P(.38,.13,.05);Y.sph(ri(g.p,g.n,[O*.3,O*.29,O*.1]),Kt,{s:c(16)});let x=[];for(let _=0;_<16;_++){let A=_/16*2*nn,L=rt(A,ct+st*(.22-.22*Math.sin(A)),.02,ut);L&&x.push(L)}x.length>12&&Y.tube(x,.03*T,Kt,{closed:!0,s:5,n:c(26)})}if(wn===11&&(Ei(-1,{r:.4,lid:.65,til:0,ia:.4,i:gt("#3f9f6a"),x:.36,y:.18}),Ei(1,{r:.19,lid:1.1,til:.4,ia:.7,i:gt("#3f9f6a")})),n(9)){let g=[];for(let x of[1,-1]){let _=P(x*.36,.13,O*(wn===4||wn===11?.5:.22)),A=[x*O*.36,_.p[1],Math.max(_.p[2],Q[2]+et*1.02)];Y.sph(Be(A,[0,x*.12,0],[O*.34,O*.21,O*.05]),gt("#0a0a12"),{e:.45,s:c(18)}),Y.sph(Be([A[0]-O*.1,A[1]+O*.08,A[2]+O*.045],[0,0,-.6],[O*.12,O*.02,O*.012]),[1,1,1],{s:6}),g.push(A),Y.tube([[A[0]+x*O*.3,A[1]+O*.08,A[2]-O*.02],[x*U*1.04,A[1]+O*.1,A[2]-O*.35],[x*U*1.04,A[1]+O*.08,Q[2]]],O*.035,Kt,{s:5,n:6})}Y.tube([g[1],[0,g[0][1]+O*.06,g[0][2]+.02],g[0]],O*.04,Kt,{s:6,n:5})}Y.ko=.5;let Zs=i.bu,Ks=(g,x,_)=>{let A=wn===7?-.12:wn===4||wn===3||wn===11&&g<0?.2:wn===12?.08:0;Y.tube(x.map(L=>P(g*L[0],Math.min(.86,L[1]+A),O*.09).p),_.map(L=>L*O),ze(Pt,.75),{s:c(8),n:c(9),kd:kt})};if(Zs&&wn===3&&Zs!==2)Ks(1,[[-.42,.72],[0,.8],[.42,.72]],[.05,.1,.05]);else if(Zs===1)for(let g of[1,-1])Ks(g,[[.08,.32],[.36,.47],[.68,.62]],[.095,.1,.03]);else if(Zs===2)Ks(1,[[-.7,.4],[-.36,.54],[0,.4],[.36,.54],[.7,.4]],[.05,.11,.1,.11,.05]);else if(Zs===3)for(let g of[1,-1]){Ks(g,[[.12,.42],[.38,.52],[.7,.5]],[.12,.15,.1]);for(let x=0;x<5;x++){let _=P(g*(.2+x*.12),.55,O*.1).p;Y.tube([_,[_[0]+g*O*(.02+x*.02),_[1]+O*.16,_[2]+O*.08]],[O*.07,O*.006],ze(Pt,.85),{s:5,n:2,kd:kt})}}else if(Zs===4)for(let g of[1,-1])Ks(g,[[.14,.52],[.4,.76],[.72,.55]],[.03,.035,.012]);else if(Zs===6)for(let g of[1,-1])Ks(g,[[.2,.6],[.4,.67],[.6,.61]],[.045,.055,.045]);else Zs===5&&(Ks(-1,[[.12,.36],[.4,.4],[.7,.38]],[.07,.08,.03]),Ks(1,[[.12,.55],[.4,.8],[.72,.62]],[.07,.08,.03]));Y.ko=.85;let Ai=i.na,wp=Me(.55,1.75,s("ng")),$u=P(0,wn===3?-.24:-.13).p,on=O*.19*wp,ps=Qe?at:[Math.min(1,at[0]*1.12),at[1]*.66,at[2]*.68],mn=(g,x,_)=>[g*on,$u[1]+x*on,$u[2]+_*on],ms=(g,x,_)=>[g*on,x*on,_*on],Ls=Qe;if(Ai===0&&Y.ball(mn(0,0,.35),ms(.85,.7,.8),ps,{kd:Ls}),Ai===1){Y.ball(mn(0,0,.5),ms(1.25,1.05,1.15),ps,{s:c(14),kd:Ls});for(let g of[1,-1])Y.ball(mn(g*.95,-.25,.25),on*.62,ps,{s:10,kd:Ls})}if(Ai===2){let g=gt("#e0203a");Y.ball(mn(0,-.1,.6),ms(1.35,1.2,1.25),g,{s:c(14)});for(let[x,_,A,L]of[[.9,-.3,.4,.7],[-.9,-.25,.45,.65],[.5,.6,1.2,.35],[-.45,.2,1.6,.3],[.3,-.7,1.3,.4]])Y.ball(mn(x,_,A),L*on,He(g,gt("#8a1a5a"),L<.5?.45:.12),{s:8})}if(Ai===3&&Y.tube([mn(0,.3,-.3),mn(0,-3.2*.1,3.2*.5),mn(3.2*.12,-3.2*.62,3.2*.72),mn(3.2*.32,-3.2*.72,3.2*1.05),mn(3.2*.36,-3.2*.38,3.2*1.25)],[on*1.05,on*.85,on*.66,on*.56,on*.62],ps,{s:c(12),n:c(20),kd:Ls,wb:.12,cf:x=>ze(ps,Math.sin(x*70)>.3?.78:1)}),Ai===4){let g=ri(mn(0,0,.2),[0,.12,1]);Y.lathe(g.clone().multiply(Be([0,0,0],[nn/2,0,0])),[[on*1.05,-on*.6],[on*1.12,on*.35],[on*1.2,on*.5],[on*1.1,on*.68],[0,on*.62]],He(ps,gt("#ff8fa8"),.5),{s:c(16),kd:Ls});for(let x of[1,-1])Y.sph(g.clone().multiply(Be([x*on*.42,0,on*.64],[0,0,0],ms(.2,.36,.08))),gt("#4a1220"),{s:9})}if(Ai===5&&(Y.tube([mn(0,.9,-.2),mn(0,.4,1.3),mn(0,-.4,1.9),mn(0,-1.3,1.6)],[on*.5,on*.75,on*.55,on*.12],ps,{s:c(10),n:c(10),kd:Ls}),Y.ball(mn(.45,.35,1.55),on*.26,gt("#5a7a2a"),{s:8})),Ai===6&&Y.ball(mn(0,0,.6),on*1.35,gt("#ff1428"),{s:c(16)}),Ai===7&&(Y.tube([mn(0,0,-.2),mn(0,.4,2.6),mn(.3,.5,4.6)],[on*.62,on*.42,on*.36],ps,{s:c(10),n:c(9),kd:Ls}),Y.tube([mn(.3,.6,4.2),mn(.4,1.5,4.3)],on*.13,gt("#6a4a22"),{s:5,n:3,kd:.4}),Y.sph(Be(mn(.65,1.6,4.3),[0,0,.5],ms(.75,.16,.45)),gt("#58c83f"),{s:9,kd:.4})),Ai===8&&(Y.ball(mn(.12,.4,.2),ms(.5,.9,.6),ps,{kd:Ls,rot:[0,0,.35]}),Y.ball(mn(0,-.25,.4),ms(1.45,.62,.7),ps,{kd:Ls,rot:[0,0,-.12]}),Y.sph(Be(mn(.1,.42,.68),[-.2,0,-.15],ms(1.15,.3,.16)),gt("#f0cfa0"),{e:.5,s:10,kd:kt})),Ai===9){let g=gt("#ff9a1a");Y.sph(Be(mn(0,.1,.6),[.28,0,0],ms(1.35,.55,1.9)),g,{s:c(14)}),Y.sph(Be(mn(0,-.35,.4),[.45,0,0],ms(1.1,.35,1.4)),ze(g,.7),{s:c(12)});for(let x of[1,-1])Y.ball(mn(x*.4,.45,1.3),on*.1,ze(g,.25),{s:6})}Rs=un===3||un===4?.055*T:0,Y.ko=0;let ci=i.mo,ln=(Ue===7?-.5:-.52)+(Ai===3||Ai===5?-.06:0)-(Ai>0&&s("ng")>.6&&Ai<3?.05:0),Ao=He(at,gt("#a81e34"),Qe?.25:.55),el=gt("#2c0610"),Ye=(g,x,_)=>P(g,x,_*O).p,ka=(g,x,_,A)=>{let L=c(14),N=lt=>{let xt=Math.sqrt(Math.max(0,1-lt*lt)),Rt=ln+A*lt*lt;return[lt*g,Rt+x*xt,Rt-_*xt]},J=Array.from({length:L+1},(lt,xt)=>N(xt/L*2-1)),dt=[];for(let lt=0;lt<=4;lt++)dt.push(J.map(xt=>P(xt[0],Me(xt[1],xt[2],lt/4),.012).p));Y.sheet(dt,el);let _t=[];for(let lt=0;lt<=L;lt++)_t.push(P(J[lt][0],J[lt][1],.02).p);for(let lt=L-1;lt>0;lt--)_t.push(P(J[lt][0],J[lt][2],.02).p);return Y.tube(_t,O*.045,Ao,{closed:!0,n:c(30),s:c(6)}),N},Wr=(g,x,_,A,L,N=0)=>{let J=P(g,x,O*.025);Y.sph(ri(J.p,[J.n[0],J.n[1]*.3,J.n[2]],[O*_,O*A,O*.045]),L,{e:.5,s:8,r:5,kd:N})},yr=gt("#fff6dc"),ju=(g,x,_,A)=>{let L=P(g,x,O*.03).p;Y.tube([L,[L[0],L[1]-_*O*(A?-1:1),L[2]+O*.05]],[O*.06,O*.006],yr,{s:7,n:3})};if(ci<3||ci===9){let g=ka(.5,.1,.17,.17);for(let x=0;x<6;x++){let _=g((x-2.5)/3.1),A=ci===9||ci===1&&x===3;if(ci===2&&(x===2||x===3))continue;let L=(_[1]+_[2])/2,N=(_[1]-_[2])*.25*(st/O);Wr(_[0],Me(_[1],L,.5),.072,N,A?le:ci===2&&x===4?gt("#d8c070"):yr,A?1:0),(ci!==2||x===1||x===4)&&Wr(_[0],Me(_[2],L,.5),.068,N*.92,ci===9?le:yr,ci===9?1:0)}if(ci===9){let x=g(.16);Y.sph(ri(Ye(x[0],x[1]-.05,.08),[0,0,1],O*.03),gt("#7af0ff"),{kd:2,s:6})}}if(bt!==12){let g=ze(at,.7),x={s:5,n:c(10),kd:kt},_=O*.016;if(Y.ko=0,!i.hu)for(let[A,L]of[[.5,.2],[.6,.15]])Y.tube([Ye(-L,A,.004),Ye(0,A+.03,.006),Ye(L,A,.004)],[_*.5,_,_*.5],g,x);for(let A of[1,-1])wn!==3&&wn!==7&&Y.tube([Ye(A*.17,-.12,.012),Ye(A*.35,-.2,.02),Ye(A*.53,-.11,.012)],[_*.5,_*1.3,_*.5],g,x),Y.tube([Ye(A*.25,-.24,.008),Ye(A*.4,-.38,.012),Ye(A*.43,-.56,.006)],[_*.5,_*1.2,_*.5],g,x)}if(ci===10&&Y.tube([Ye(-.36,ln+.1,.01),Ye(-.19,ln-.02,.025),Ye(0,ln-.06,.03),Ye(.19,ln-.02,.025),Ye(.36,ln+.1,.01)],[O*.035,O*.045,O*.045,O*.045,O*.035],He(Ao,el,.55),{s:7,n:c(16)}),ci===3){ka(.36,.05,.08,.1);for(let g of[1,-1])Wr(g*.105,ln-.1,.095,.17,yr)}if(ci===4){let g=gt("#ff1f4a");Y.tube([Ye(-.4,ln,0),Ye(0,ln-.02,.02),Ye(.4,ln,0)],O*.05,el,{s:6,n:c(9)}),Y.tube([Ye(-.42,ln+.01,.02),Ye(-.18,ln+.12,.08),Ye(0,ln+.07,.09),Ye(.18,ln+.12,.08),Ye(.42,ln+.01,.02)],[O*.03,O*.12,O*.1,O*.12,O*.03],g,{s:c(9),n:c(14)}),Y.tube([Ye(-.42,ln,.02),Ye(-.2,ln-.12,.08),Ye(0,ln-.15,.1),Ye(.2,ln-.12,.08),Ye(.42,ln,.02)],[O*.03,O*.13,O*.15,O*.13,O*.03],g,{s:c(9),n:c(14)})}if(ci===5){let g=ka(.42,.07,.16,.12);for(let _=0;_<4;_++){let A=g((_-1.5)/2.6);Wr(A[0],A[1]-.05,.075,.06,yr)}let x=P(.08,ln-.08,.02).p;Y.tube([[x[0],x[1],x[2]-.05],[x[0]+O*.02,x[1]-O*.08,x[2]+O*.18],[x[0]+O*.06,x[1]-O*.34,x[2]+O*.22],[x[0]+O*.08,x[1]-O*.52,x[2]+O*.17]],[O*.13,O*.15,O*.16,O*.12],gt("#ff5a78"),{s:c(10),n:c(12),fl:.45,wb:(_,A)=>.6*vn((x[1]-A)/(O*.5))})}if(ci===6){let g=ka(.52,.1,.18,.15);for(let x=0;x<6;x++){let _=g((x-2.5)/3);if(ju(_[0],_[1]-.01,x===1||x===4?.24:.13),x<5){let A=g((x-2)/3);ju(A[0],A[2]+.01,.12,1)}}}if(ci===7&&(Y.tube([Ye(-.32,ln-.12,.02),Ye(-.14,ln,.04),Ye(.14,ln,.04),Ye(.32,ln-.12,.02)],[O*.03,O*.055,O*.055,O*.03],ze(Ao,.55),{s:7,n:c(12)}),Y.tube([Ye(-.2,ln-.1,.03),Ye(0,ln-.13,.09),Ye(.2,ln-.1,.03)],[O*.03,O*.08,O*.03],Ao,{s:7,n:c(9)})),ci===8){let g=ka(.38,.17,.3,0);for(let _=0;_<4;_++){let A=g((_-1.5)/2.7);Wr(A[0],A[1]-.05,.08,.07,yr)}for(let _=0;_<3;_++){let A=g((_-1)/2.7);Wr(A[0],A[2]+.05,.07,.055,yr)}let x=P(0,ln-.16,.01);Y.sph(ri(x.p,x.n,[O*.2,O*.09,O*.05]),gt("#ff5a78"),{s:10})}if(Rs=0,Y.ko=.85,n(1)){let g=Ye(.24,ln-.02,un===3||un===4?.08:0),x=_=>[g[0]+.55*_*O,g[1]-.12*_*O,g[2]+.83*_*O];Y.tube([x(0),x(.62)],O*.075,gt("#6a3a1a"),{s:c(9),n:3}),Y.tube([x(.2),x(.28)],O*.082,le,{s:c(9),n:2,kd:1}),Y.tube([x(.63),x(.7)],[O*.077,O*.06],gt("#ff6a1a"),{s:c(9),n:2,kd:2});for(let _=0;_<3;_++){let A=x(.76+_*.05);Y.ball([A[0]+Math.sin(_*2)*.04,A[1]+O*(.12+_*.16),A[2]],O*(.05+_*.025),gt("#b9b4c8"),{s:7,kd:kt})}}let Mr=i.oh,Tp=He(at,gt("#d0506a"),Qe?0:.35);for(let g of[1,-1]){let x=Xn(ut,g*U*1.8,ct+st*.05,Q[2]-et*.08,-g,0,0,U*2)||[g*U,ct,Q[2]],_=(A,L,N)=>{let J=[x[0]+g*O*A[0],x[1]+O*A[1],x[2]+O*A[2]];Y.sph(Be(J,N,L.map(dt=>dt*O)),at,{kd:Qe,s:c(12)}),Y.sph(Be([J[0],J[1],J[2]+O*L[2]*.62],N,[L[0]*.62*O,L[1]*.66*O,L[2]*.6*O]),Tp,{kd:Qe,s:c(10)})};if(Mr===0&&_([.07,0,0],[.16,.22,.08],[0,-g*.35,-g*.15]),Mr===1&&_([.28,.06,0],[.36,.42,.08],[0,-g*.25,-g*.1]),Mr===3&&_([.12,.42,0],[.2,.3,.07],[.35,-g*.2,-g*.65]),Mr===4&&_([.12,.72,-.05],[.17,.56,.09],[0,-g*.2,-g*.38]),Mr===2){let A=[x[0]-g*O*.02,x[1],x[2]],L=[x[0]+g*O*.72,x[1]+O*.34,x[2]-O*.15];Y.tube([A,[Me(A[0],L[0],.45),A[1]+O*.06,A[2]],L],[O*.13,O*.17,O*.02],at,{s:c(9),n:c(8),kd:Qe})}if(Mr===5)for(let[A,L,N]of[[.08,.1,.15],[.14,-.02,.14],[.07,-.14,.12],[.17,.12,.1],[.02,0,.16]])Y.ball([x[0]+g*O*A,x[1]+O*L,x[2]+O*.02],O*N,He(at,gt("#d0506a"),A),{s:8,kd:Qe});Mr===6&&(Y.ball([x[0]+g*O*.02,x[1],x[2]],[O*.08,O*.12,O*.09],gt("#b81a2a"),{s:8}),g>0&&Y.sph(Be([x[0]+O*.05,x[1]+O*.02,x[2]+O*.03],[0,g*.9,.5],[O*.2,O*.065,O*.04]),gt("#f0cfa0"),{e:.5,s:8,kd:kt}))}let Oa=(g,x)=>{for(let _=0;_<g;_++)x(_,_/(g-1))},Ci=(g,x,_={})=>Y.tube(g,x,Pt,{s:c(8),n:c(9),kd:kt,..._,cf:A=>ze(Pt,.72+.4*A)}),Co=gt("#ff3f9c");if(Cn===1&&(Oa(o?6:9,(g,x)=>{let _=(x-.5)*2.5+nn,A=Math.sin(_),L=Math.cos(_);Ci([[A*U*.92,ct-st*.1,Q[2]+L*et*.95],[A*U*1.12,ct-st*.75,Q[2]+L*et*1.15],[A*U*1.02,ct-st*1.25-g%2*.06,Q[2]+L*et*1.05],[A*U*1.35,ct-st*1.55-g%2*.09,Q[2]+L*et*1.4]],[O*.12,O*.19,O*.16,O*.006],{wb:.25})}),jn||Oa(5,(g,x)=>{let _=(x-.5)*2;Ci([[_*U*.55,ct+st*.8,Q[2]+et*.1],[_*U*.6,ct+st*1.12,Q[2]+et*.6],[_*U*.62,ct+st*.82,Q[2]+et*.98]],[O*.16,O*.2,O*.03])})),Cn===2&&!jn&&Oa(o?7:9,(g,x)=>{let _=-.75+x*2.5,A=ct+Math.cos(_)*st*.92,L=Q[2]-Math.sin(_)*et*.92,N=O*(.85-Math.abs(x-.35)*.45);Ci([[0,A,L],[0,A+Math.cos(_)*N*.55,L-Math.sin(_)*N*.6-.03],[0,A+Math.cos(_-.1)*N,L-Math.sin(_+.15)*N]],[O*.2,O*.15,O*.006])}),Cn===3&&!jn)for(let g of[-.18,.02,.2])Ci([[g*U,ct+st*.93,Q[2]],[g*U+O*.05,ct+st*1.22,Q[2]+et*.1],[g*U+O*.22,ct+st*1.2,Q[2]+et*.25]],[O*.022,O*.018,O*.008],{s:5,n:6,wb:.2});if(Cn===4&&!jn){let g=ct+st*1.12,x=Q[2]-et*.2;Y.ball([0,g+O*.12,x],[O*.42,O*.38,O*.42],Pt,{kd:kt,s:c(16)});for(let _=0;_<3;_++)Y.torus(Be([0,g+O*_*.13,x],[.25*(_-1),0,.2]),O*(.4-_*.03),O*.05,ze(Pt,.75),{s:6,n:c(16),kd:kt});Y.torus(Be([0,g-O*.17,x]),O*.28,O*.07,Co,{s:6,n:c(14)});for(let _ of[1,-1])Y.tube([[_*O*.55,g+O*.42,x+.05],[-_*O*.5,g-O*.08,x+.1]],O*.028,gt("#c21a2c"),{s:5,n:2})}if(Cn===5||Cn===10){let g=Cn===10,x=g?o?22:34:o?26:40;for(let _=0;_<x;_++){let A=(_+.5)/x,L=Math.acos(1-A*(g?1.5:1.6)),N=_*2.39996,J=Math.sin(L)*Math.cos(N),dt=Math.cos(L),_t=Math.sin(L)*Math.sin(N);if(_t>.3&&dt<.42+(_t-.3)*.55||jn&&dt>.3)continue;let lt=g?1.34:1.05;Y.ball([J*U*lt,ct+st*.12+dt*st*lt,Q[2]+_t*et*lt-et*.06],O*(g?.42:.23+.05*Math.sin(_*5)),ze(Pt,.8+.22*(_*7%5)/5),{s:g?10:9,r:g?7:6,kd:kt})}!jn&&g&&Y.sph(Be([U*.75,ct+st*1.55,Q[2]+et*.35],[0,0,-.6],[O*.03,O*.5,O*.09]),gt("#ff5a1e"),{s:8})}if(Cn===7)for(let g of[1,-1]){let x=g*U*1.2,_=Q[2]-et*.12;Y.torus(Be([g*U*1.1,ct+st*.1,_],[0,0,g*1.2]),O*.13,O*.06,Co,{s:6,n:12});for(let A=0;A<5;A++)Y.ball([x+g*O*(.12+.1*A-.02*A*A),ct+st*.02-O*A*.27,_+(A%2?.02:-.02)],[O*(.21-A*.012),O*.19,O*.19],ze(Pt,A%2?.8:1),{s:c(10),kd:kt,wb:A*.12});Ci([[x+g*O*.18,ct-O*1.3,_],[x+g*O*.3,ct-O*1.65,_]],[O*.14,O*.006],{n:3,wb:.6}),Y.torus(Be([x+g*O*.2,ct-O*1.28,_]),O*.12,O*.05,Co,{s:6,n:10,wb:.55})}if(Cn===8&&!jn){Ci([[-U*.5,ct+st*.72,Q[2]+et*.45],[-U*.1,ct+st*1.12,Q[2]+et*.75],[U*.4,ct+st*1.15,Q[2]+et*.7],[U*.5,ct+st*.92,Q[2]+et],[U*.2,ct+st*.8,Q[2]+et*1.12],[U*.12,ct+st*.95,Q[2]+et*1.1]],[O*.1,O*.24,O*.27,O*.2,O*.12,O*.03],{s:c(10),n:c(20),kd:0});for(let g=0;g<4;g++){let x=(g-1.5)*.4*U;Ci([[x,ct+st*.85,Q[2]+et*.45],[x*1.05,ct+st*1.12,Q[2]-et*.1],[x*.9,ct+st*.7,Q[2]-et*.85]],[O*.13,O*.2,O*.05],{kd:0})}}if(Cn===9){let g=o?18:30;for(let x=0;x<g;x++){let _=(x+.5)/g,A=Math.acos(1-_*1.15),L=x*2.39996,N=[Math.sin(A)*Math.cos(L),Math.cos(A),Math.sin(A)*Math.sin(L)];if(N[2]>.35&&N[1]<.4+(N[2]-.3)*.6||jn&&N[1]>.45)continue;let J=1.55+.25*Math.sin(x*4),dt=lt=>[N[0]*U*lt,ct+st*.05+N[1]*st*lt,Q[2]+N[2]*et*lt],_t=dt(1.25);_t[0]+=Math.sin(x*3)*.05,_t[1]+=Math.cos(x*5)*.05,Ci([dt(.9),_t,dt(J)],[O*.13,O*.1,O*.006],{s:c(6),n:c(5)})}}if(Cn===11&&Oa(o?9:13,(g,x)=>{let _=(x-.5)*4+nn,A=Math.sin(_)*U,L=Math.cos(_)*et;Ci([[A*.8,ct+st*.45,Q[2]+L*.8],[A*1.12,ct-st*.25,Q[2]+L*1.1],[A*1.1,ct-st,Q[2]+L*1.12],[A*1.25,ct-st*1.95-g%2*.1,Q[2]+L*1.25]],[O*.12,O*.2,O*.18,O*.02],{wb:(N,J)=>.4*vn((ct-J)/st*.6)})}),un===2){let g=ln+.2;for(let x of[1,-1]){let _=Ye(x*.5,g,.1)[2];Ci([Ye(0,g+.03,.05),Ye(x*.24,g,.13),Ye(x*.5,g-.1,.12),[x*O*.85,ct+st*(g+.02),_-.02],[x*O*.88,ct+st*(g+.24),_]],[O*.09,O*.13,O*.09,O*.05,O*.006],{n:c(14)})}}if(un===6){let g=ln+.22;Ci([Ye(-.4,g-.02,.04),Ye(0,g+.02,.09),Ye(.4,g-.02,.04)],[O*.1,O*.12,O*.1])}if(un===3&&Oa(o?7:10,(g,x)=>{let _=(x-.5)*2,A=_*1.35,L=Math.sin(A)*U,N=Math.cos(A)*et,J=Math.abs(_);Ci([[L*.92,ct-st*(.62-J*.3),Q[2]+N*.92],[L*.98,ct-st*(1.02-J*.3),Q[2]+N*1.05],[L*.6,ct-st*(1.62-J*.45),Q[2]+N*1.05]],[O*.15,O*.24,O*.006],{wb:.12})}),un===4)for(let g of[-.45,0,.45]){let x=g*U,_=ct-st*.98,A=Q[2]+et*(.85-Math.abs(g)*.2);for(let L=0;L<4;L++)Y.ball([x+g*O*.08*L,_-O*.2*L,A+O*.06*L],[O*(.18-L*.018),O*.15,O*.16],ze(Pt,L%2?.78:1),{s:c(9),kd:kt,wb:.1*L});Y.torus(Be([x+g*O*.32,_-O*.74,A+O*.22]),O*.11,O*.04,le,{kd:1,s:6,n:10,wb:.35}),Ci([[x+g*O*.32,_-O*.76,A+O*.22],[x+g*O*.36,_-O*1.02,A+O*.26]],[O*.12,O*.006],{n:3,wb:.4})}if(un===5&&Ci([Ye(0,ln-.26,0),[0,ct-st*1.02,Q[2]+et*.95],[0,ct-st*1.5,Q[2]+et*1.1]],[O*.2,O*.17,O*.006],{wb:.15}),n(2)){let g=gt("#f2c896");for(let x of[.7,-.8]){let _=P(-.5,-.2,.03);Y.sph(ri(_.p,_.n,[O*.25,O*.075,O*.035],x),g,{e:.5,s:10,kd:kt})}if(!jn){let x=P(.42,.66,.03);Y.sph(ri(x.p,x.n,[O*.2,O*.07,O*.03],-.4),g,{e:.5,s:10,kd:kt})}}if(bt===10){let g=zu(5),x=[],_=new Uint8Array(Ut.length/dn),A=o?130:260;for(let L of Ie)if(!_[L]){_[L]=1;let N=L*dn;Ut[N+6]===0&&Ut[N+7]===at[0]&&Ut[N+1]>.12&&x.push(N)}for(let L=0;L<A&&x.length;L++){let N=x.splice(g()*x.length|0,1)[0],J=[Ut[N+3],Ut[N+4],Ut[N+5]];Y.tuft([Ut[N],Ut[N+1],Ut[N+2]],J,Ti([(g()-.5)*.7+J[0]*.3,-1,J[2]*.3+(g()-.5)*.4]),.15,.05,ze(at,.75+.55*g()),ve)}}if(Rn){let g=ct+st*.42,x=Xn(ut,U*2,g,Q[2],-1,0,0,U*2.2)||[U*.8],_=Xn(ut,0,g,Q[2]+et*2,0,0,-1,et*2.2)||[0,0,et*.8+Q[2]],A=Math.abs(x[0])*1.09+.01,L=(_[2]-Q[2])*1.09+.01,N=(A+L)/2,J=(ct+st*(Ue===6?.98:1)-g)/N,dt=Be([0,g,Q[2]],[-.1,0,.07],[A,N,L]),_t=(mt,Tt=[0,0,0],Jt=1)=>dt.clone().multiply(Be(mt,Tt,Jt)),lt=c(22),xt=(mt,Tt,Jt)=>[[1,0],[1,mt*.25],[.93,mt*.55],[.72,mt*.82],[.4,mt*.96],[0,mt]].map(Bt=>[Bt[0],Bt[1],Tt,Jt]),Rt=Math.max(.75,J+.08),Yt=(mt,Tt=.1,Jt=.92)=>Be([0,ct+st*mt,Q[2]],[-.1,0,Tt],[A*Jt,N,L*Jt]);if(Rn===1){let mt=gt("#ffd21e");Y.lathe(dt,[[1.02,-.06],[1.16,-.05],[1.16,.02],...xt(Rt,mt)],mt,{s:lt}),Y.sph(_t([0,.02,1],[.25,0,0],[.7,.06,.38]),mt,{s:c(14)});for(let Tt of[1,-1]){let Jt=_t([Tt*1.28,.28,.1],[0,0,-Tt*.06]);Y.lathe(Jt,[[0,-.38],[.21,-.38,ke,1],[.25,-.32,ke,1],[.25,.28,gt("#e2232e")],[.21,.36,ke,1],[0,.36,ke,1]],mt,{s:c(14)}),Y.torus(Jt.clone().multiply(Be([0,-.02,0])),.255,.05,pt,{s:6,n:c(14)}),Y.tube([[Tt*1.28,.62,.1],[Tt*1.25,.95,.3],[Tt*1.18,.3,.95],[Tt*.7,-.45,1.2],[Tt*.22,-.95,1.22]].map(Bt=>Oi(dt,Bt)),.026*T+.006,He(pt,gt("#ff5a8a"),Tt>0?.7:0),{s:6,n:c(18)})}}if(Rn===2){let mt=gt("#8d99ad");Y.lathe(dt,xt(Rt,mt,1),mt,{s:lt,kd:1}),Y.torus(_t([0,.05,0]),1.03,.1,le,{kd:1,s:7,n:c(26)}),Y.tube([[0,.08,1.04],[0,Rt*.75,.72],[0,Rt+.02,0],[0,Rt*.75,-.72]].map(Tt=>Oi(dt,Tt)),.06*T,le,{kd:1,s:6,n:c(14)});for(let Tt of[1,-1])Y.tube([[Tt*.9,.25,0],[Tt*1.5,.32,0],[Tt*1.85,.8,.05],[Tt*1.7,1.45,.12]].map(Jt=>Oi(dt,Jt)),[N*.24,N*.21,N*.14,N*.01],0,{cf:Jt=>He(gt("#6a4a2a"),gt("#fff0d0"),vn(Jt*2)),s:c(10),n:c(14)})}if(Rn===3){let mt=gt("#d42a22"),Tt=Be([0,ct+st*(Ue===3?.96:.86),Q[2]],[-.12,0,.12],N);Y.lathe(Tt,[[.78,-.12],[.86,-.1],[.8,.1],[.6,.38],[.34,.56],[.26,.62],[.26,.78],[.2,.82],[0,.82]],mt,{s:lt}),Y.tube([Oi(Tt,[0,.8,0]),Oi(Tt,[0,2.25,0])],.1*N,gt("#d9a45a"),{s:c(9),n:3})}if(Rn===4){let mt=Yt(.62,.12,.88),Tt=[],Jt=c(40);for(let Bt=0;Bt<3;Bt++)Tt.push(Array.from({length:Jt+1},(Zt,ge)=>{let Ze=ge/Jt*2*nn,cn=Math.abs(ge/Jt*7%1*2-1),xe=Bt===0?0:Bt===1?.32:.38+cn*.62,De=1+xe*.16;return Oi(mt,[Math.sin(Ze)*De,xe,Math.cos(Ze)*De])}));Y.sheet(Tt.reverse(),le,{kd:1,two:ze(le,.55),wrap:1}),Y.torus(mt.clone().multiply(Be([0,.04,0])),1.02,.07,le,{kd:1,s:6,n:c(26)});for(let Bt=0;Bt<7;Bt++){let Zt=Bt/7*2*nn,ge=Zt+.45;Y.sph(mt.clone().multiply(Be([Math.sin(Zt)*1.17,1.03,Math.cos(Zt)*1.17],[0,0,0],.095)),Bt%2?gt("#ff2f5a"):gt("#2fc8ff"),{s:8}),Y.sph(mt.clone().multiply(Be([Math.sin(ge)*1.06,.2,Math.cos(ge)*1.06],[0,0,0],.08)),Bt%2?gt("#4fe06a"):gt("#ff2f5a"),{s:7})}Y.lathe(mt,[[.98,.1],[.7,.5],[0,.62]],gt("#7a1230"),{s:lt})}if(Rn===5){let mt=gt("#ff5a12"),Tt=Yt(.52);Y.sph(Tt.clone().multiply(Be([0,.02,0],[0,.2,0],[1.32,.07,1.32])),mt,{e:.35,s:c(20)}),Y.lathe(Tt,[[1,.08,mt],[.79,.62,mt],[.785,.63,pt],[.6,1.1,pt],[.595,1.11,mt],[.44,1.5,mt],[.435,1.51,pt],[.3,1.85,pt],[.295,1.86,mt],[.2,2.1,mt],[.14,2.14,mt],[0,2.14,mt]],mt,{s:lt})}if(Rn===6){let mt=gt("#c21a22"),Tt=gt("#ffd45a");Y.lathe(dt,[[.8,-.06],[1.02,0],[1.16,.35],[1.14,.72],[1.2,.78],[1.12,.86],[1.02,.8,ze(mt,.7)],[1,.72,Tt],[.6,.79,Tt],[0,.8,Tt]],mt,{s:lt});for(let Jt=0;Jt<7;Jt++){let Bt=Jt*.9+.3,Zt=.25+.3*(Jt*3%4)/3,ge=Math.sin(Bt),Ze=Math.cos(Bt);Y.tube([[ge*1.08,.86,Ze*1.08],[ge*1.24,.74,Ze*1.24],[ge*1.23,.72-Zt,Ze*1.23]].map(cn=>Oi(dt,cn)),[.1*N,.1*N,.13*N],Tt,{s:7,n:6})}Y.tube([[-1.15,.45,0],[-1.7,.55,0],[-2.05,.52,0]].map(Jt=>Oi(dt,Jt)),[.13*N,.12*N,.15*N],ze(mt,.6),{s:c(9),n:6}),Y.tube([[.3,.75,.2],[.95,1.75,.4]].map(Jt=>Oi(dt,Jt)),.035*N,ke,{kd:1,s:6,n:2}),Y.sph(_t([.98,1.8,.4],[0,0,-.5],[.08,.2,.08]),gt("#2f8fe0"),{s:8}),Y.sph(_t([.32,.92,.25],[.3,.3,.4],[.2,.17,.18]),gt("#e0a050"),{e:.5,s:8,kd:kt})}if(Rn===7){let mt=gt("#e8b85a"),Tt=ze(mt,.7),Jt=gt("#d42a4a");Y.lathe(dt,[[0,-.02],[1.6,-.06,Tt],[2.05,.2,Tt],[2.08,.27,Jt],[1.98,.27,Jt],[1.6,.06,mt],[1.25,0,mt],[1.04,.05,mt],[.98,.3,gt("#0f8f86")],[.8,Rt*.95,mt],[.5,Rt*1.3,mt],[0,Rt*1.42,mt]],mt,{s:c(28),kd:kt});for(let Bt=0;Bt<14;Bt++){let Zt=Bt/14*2*nn;Y.sph(_t([Math.sin(Zt)*2.05,.14,Math.cos(Zt)*2.05],[0,0,0],[.09,.12,.09]),Bt%2?Co:gt("#2fc8ff"),{s:7,kd:kt})}}if(Rn===8){let mt=gt("#221c30"),Tt=gt("#c21a4a");Y.lathe(Yt(.55,.14),[[0,-.03],[1.42,.02],[1.5,.1],[1.42,.12],[1,.06],[.95,.12,Tt],[.94,.38,Tt],[.93,.39,mt],[1.05,1.42,mt],[1,1.5,mt],[0,1.5,mt]],mt,{s:lt})}if(Rn===9){let mt=Yt(.36,.06,1),Tt=c(30),Jt=[],Bt=Zt=>.35*vn(Math.abs(Math.sin(Zt))*1.6-.7);for(let Zt=0;Zt<7;Zt++){let ge=Zt/6;Jt.push(Array.from({length:Tt+1},(Ze,cn)=>{let xe=cn/Tt*2*nn,De=Math.sqrt(Math.max(0,1-Math.pow(ge*.985,2.4)))*1.03;return Oi(mt,[Math.sin(xe)*De,-.12+ge*Rt*1.12+Bt(xe)*(1-ge)*1.2,Math.cos(xe)*De])}))}Y.sheet(Jt.reverse(),pt,{two:ze(pt,.6),wrap:1,kd:kt}),Y.tube(Array.from({length:12},(Zt,ge)=>{let Ze=ge/12*2*nn;return Oi(mt,[Math.sin(Ze)*1.05,-.12+Bt(Ze)*1.2,Math.cos(Ze)*1.05])}),N*.06,gt("#2b6fe0"),{closed:!0,s:6,n:c(36),kd:kt});for(let[Zt,ge]of[[-.42,.4],[.36,.55],[.05,.18],[-.05,.72]])Y.sph(ri(Oi(mt,[Zt,ge,Math.sqrt(Math.max(.05,1.09-Zt*Zt-Math.pow(ge+.1,2)*.95))]),[Zt,ge*.6,1],N*.085),gt("#ff3f6a"),{s:8,kd:kt})}if(Rn===10){let mt=gt("#f4f1ea"),Tt=Math.max(U,st)*1.18;Y.torus(Be([0,ct+st*.05,Q[2]-et*.15],[nn/2-.12,0,0],[1,1,1.12]),Tt,O*.22,mt,{s:c(10),n:c(30)}),Y.sph(Be([0,ct+st*.05+Tt*1.55,Q[2]-et*.4],[-.35,0,0],[Tt*.85,Tt*.72,O*.08]),mt,{e:.8,s:c(20)}),Y.sph(Be([0,ct+st*.05+Tt*2.2,Q[2]-et*.5],[-.35,0,0],[O*.3,O*.05,O*.12]),ke,{kd:1,e:.6,s:10})}if(Rn===11){let mt=gt("#f0a01e"),Tt=Yt(.55,.1,.86);Y.lathe(Tt,[[.85,-.05],[1,.2],[1.02,.6],[.88,1.05],[.6,1.35],[0,1.45]],mt,{s:c(18)});let Jt=o?16:26;for(let Bt=0;Bt<Jt;Bt++){let Zt=.08+(Bt+.5)/Jt*1.12,ge=1.03*Math.sqrt(Math.max(.1,1-Math.pow((Zt-.42)/1.12,2))),Ze=Bt*2.39996;Y.sph(Tt.clone().multiply(Be([Math.sin(Ze)*ge,Zt,Math.cos(Ze)*ge],[0,Ze,0],[.15,.13,.08])),Bt%2?gt("#c8701a"):gt("#e08a1a"),{s:6,r:4})}for(let Bt=0;Bt<11;Bt++){let Zt=Bt*2.39996,ge=.71+Bt*.036,Ze=.55-Bt*.045;Y.tube([[0,1.3,0],[Math.sin(Zt)*Ze*.7,1.3+ge*.6,Math.cos(Zt)*Ze*.7],[Math.sin(Zt)*Ze*1.5,1.3+ge,Math.cos(Zt)*Ze*1.5]].map(cn=>Oi(Tt,cn)),[N*.13,N*.12,N*.005],Bt%2?gt("#2f8f3a"):gt("#4fb84a"),{s:6,n:4})}}}let Qu=Ut.length/dn,Ep=Y.p.length/3,Ro=new Int32Array(Qu).fill(-1),gs=0;for(let g of Ie)Ro[g]<0&&(Ro[g]=gs++);let xs=gs+Ep,ts=new Float32Array(xs*3),nl=new Float32Array(xs*3),Ba=new Float32Array(xs*3),il=new Float32Array(xs),sl=new Float32Array(xs),rl=new Float32Array(xs*2),al=new Float32Array(xs);al.set(Y.o,gs);let tf=(g,x,_,A,L)=>{if(A>0)return;let N=vn(_*12+.5)*vn(L*2.2);rl[g*2+1]=N,rl[g*2]=(1-vn(_*12+.5))*ki(m*1.02,m*.45,x)};for(let g=0;g<Qu;g++){let x=Ro[g];if(x<0)continue;let _=g*dn,A=Ut[_+6];ts[x*3]=Ut[_]+Ut[_+3]*A,ts[x*3+1]=Math.max(0,Ut[_+1]+Ut[_+4]*A),ts[x*3+2]=Ut[_+2]+Ut[_+5]*A;let L=[Ut[_+3],Ut[_+4],Ut[_+5]];bt===12&&A===0&&(L=Ti(L.map(J=>Math.round(J*2.3)/2.3+J*.25))),nl.set(L,x*3);let N=Ut[_+15];Ba[x*3]=Ut[_+7]*Me(N,1,.12),Ba[x*3+1]=Ut[_+8]*N,Ba[x*3+2]=Ut[_+9]*N,il[x]=Ut[_+10],al[x]=Ut[_+10]===Math.fround(.34)||Ut[_+10]===.34?0:1,sl[x]=Ut[_+11]>.02||Ut[_+12]>.02?0:Cs(Ut[_],Ut[_+1],Ut[_+2]),tf(x,Ut[_+1],Ut[_+11],Ut[_+12],Ut[_+14])}if(!e)for(let g=0;g<Sp;g++){let x=[Y.p[g*3],Y.p[g*3+1],Y.p[g*3+2]],_=de(x);tf(gs+g,x[1],_[0],_[1],_[2])}ts.set(Y.p,gs*3),nl.set(Y.n,gs*3),Ba.set(Y.c,gs*3),il.set(Y.k,gs),sl.set(Y.w,gs);let vs=0,Io=-9,ol=0;for(let g=0;g<xs;g++){let x=ts[g*3+1];!e&&x<vs&&(vs=x),x>Io&&(Io=x)}let Wi=Math.min(3.3*Me(.78,1.16,s("gr"))/Math.max(2.2,ct+st),4.7/(Io-vs)),Js=-1.9;for(let g=0;g<xs;g++)ts[g*3]*=Wi,ts[g*3+1]=(ts[g*3+1]-vs)*Wi+Js,ts[g*3+2]*=Wi,ol=Math.max(ol,Math.abs(ts[g*3]));let cl=Ie.length+Y.i.length,ll=xs>65535?new Uint32Array(cl):new Uint16Array(cl);for(let g=0;g<Ie.length;g++)ll[g]=Ro[Ie[g]];for(let g=0;g<Y.i.length;g++)ll[Ie.length+g]=Y.i[g]+gs;let Va=new Un;for(let[g,x,_]of[["position",ts,3],["normal",nl,3],["color",Ba,3],["kd",il,1],["wb",sl,1],["gl",rl,2],["ko",al,1]])Va.setAttribute(g,new En(x,_));return Va.setIndex(new En(ll,1)),Va.userData={lo:Js,hi:(Io-vs)*Wi+Js,br:ol,ky:(ct-vs)*Wi+Js,kr:Math.max(U,st)*Wi,kz:Q[2]*Wi,yt:(Ve-vs)*Wi+Js,huefte:(m-vs)*Wi+Js,schulter:(ue[1]-vs)*Wi+Js,schulterX:ue[0]*Wi,yn:(F-vs)*Wi+Js,tri:cl/3,koerper:Ie.length/3},Va.computeBoundingSphere(),Va}var hp=(i,t={})=>{let e=bo(i,t),n=1;for(let s=0;s<4&&e.userData.tri>op;s++)n=Math.min(1.5,n*Math.pow(e.userData.tri/op,.8)*1.03),e.dispose(),e=bo(i,{...t,gr:n,sp:Math.max(.55,.86/n)});return e},up=(i,t,e,n)=>{if(i.has(t)){let r=i.get(t);return i.delete(t),i.set(t,r),r}let s=e();if(i.set(t,s),i.size>n){let r=i.keys().next().value,a=i.get(r);i.delete(r),i===fp&&a.then(o=>o.dispose())}return s},fp=new Map,Gu=async i=>{let t=Vu(i)||wo("m");return up(fp,t,()=>hp(Ji(t)),40)},p_=`attribute float kd;attribute float wb;uniform vec3 uW;uniform vec3 uX;varying float vk;
`,dp="transformed+=wb*(uW+uX*clamp(position.x*6.,-1.,1.));",Wu=()=>{let i={uW:{value:new G},uX:{value:new G}},t=new ws({vertexColors:!0,roughness:.36,metalness:0,envMapIntensity:.9});return t.userData.u=i,t.customProgramCacheKey=()=>"figur1",t.onBeforeCompile=e=>{e.uniforms.uW=i.uW,e.uniforms.uX=i.uX,e.vertexShader=p_+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vk=kd;`+dp),e.fragmentShader=`varying float vk;
`+e.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if(vk>.15&&vk<.5)roughnessFactor=.72;if(vk>.5&&vk<1.5)roughnessFactor=.24;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=(vk>.5&&vk<1.5)?.85:0.;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(vk>1.5)totalEmissiveRadiance+=vColor.rgb*1.6;`)},t},Xu=(i,t=.032,e="#0a0612")=>{let n=i?i.userData.u:{uW:{value:new G},uX:{value:new G}};return new Li({side:ii,uniforms:{uW:n.uW,uX:n.uX,uD:{value:t},uC:{value:new Ne(e)}},vertexShader:"attribute float wb;attribute float ko;uniform vec3 uW;uniform vec3 uX;uniform float uD;void main(){vec3 transformed=position+normal*uD*ko;"+dp+"gl_Position=ko<.03?vec4(9.,9.,9.,1.):projectionMatrix*modelViewMatrix*vec4(transformed,1.);}",fragmentShader:"uniform vec3 uC;void main(){gl_FragColor=linearToOutputTexel(vec4(uC,1.));}"})},pp=(i,t=i.material)=>{let e=t.userData.u,n=()=>new G,s=n(),r=n(),a=n(),o=n(),c=n(),l=n(),f=new kn,d=[n(),n()],h=[n(),n()],u=!0;return{step(v){if(v>0){v=Math.min(v,.05),i.updateWorldMatrix(!0,!1),i.matrixWorld.decompose(s,f,l),u&&(r.copy(s),u=!1),a.copy(s).sub(r).divideScalar(v),a.length()>40&&a.set(0,0,0),r.copy(s),c.copy(a).sub(o),o.copy(a),c.applyQuaternion(f.invert()).divideScalar(l.x||1);for(let y=0;y<2;y++){h[y].addScaledVector(c,-.55*(y?.75:1));let m=Math.max(1,Math.ceil(v/.012)),p=v/m;for(let I=0;I<m;I++)h[y].addScaledVector(d[y],-(y?150:210)*p).multiplyScalar(Math.exp(-(y?4.2:5)*p)),d[y].addScaledVector(h[y],p);d[y].clampLength(0,.42)}e.uW.value.copy(d[0]).add(d[1]).multiplyScalar(.5),e.uX.value.copy(d[0]).sub(d[1]).multiplyScalar(.5)}},kick(v,y,m){h[0].add(a.set(v,y,m)),h[1].add(a.set(-v*.55,y*.6,m*.55))}}},ui=null,Or=null,mp=null,As=null,Ua=null,yo=null,Fa=null,jc=null,_o=0,Na=0,Qc=()=>{if(ui&&!ui.getContext().isContextLost())return;if(ui)try{ui.dispose()}catch{}ui=new Sa({antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0}),ui.toneMapping=mo,ui.toneMappingExposure=1.16,ui.setPixelRatio(1),_o=Na=0;let i=new fr;i.background=new Ne("#241a38");let t=(r,a,o,c,l,f,d)=>{let h=new Fn(new as(f,d),new Pi({color:new Ne(r).multiplyScalar(a),side:wi}));h.position.set(o,c,l),h.lookAt(0,0,0),i.add(h)};t("#ffffff",5.5,-3,8,4,6,4),t("#ff2f9a",3,9,2,-2,4,8),t("#19d3ff",2.6,-9,1,-2,4,8),t("#ffe2b8",2.2,2,2,10,7,3);let e=new ur(ui),n=e.fromScene(i,.03).texture;e.dispose(),Or=new fr,Or.environment=n,Or.environmentIntensity=.8;let s=(r,a,o,c,l)=>{let f=new Aa(r,a);f.position.set(o,c,l),Or.add(f)};s("#fff3e2",2.5,-2.4,4,5),s("#ff2f9a",4.4,5,1.2,-3.2),s("#19d3ff",3.6,-5,.8,-3.2),Or.add(new Ea("#cfc4ff","#3a1a40",.7)),mp=new ni(24,1,.1,60),Fa=Wu(),jc=Xu(Fa),As=new Dn,Ua=new Fn(new Un,Fa),yo=new Fn(Ua.geometry,jc),Ua.frustumCulled=yo.frustumCulled=!1,As.add(Ua,yo),Or.add(As)},gp=(i,t,e,n,s,r)=>{(n>_o||s>Na)&&(_o=Math.max(_o,n),Na=Math.max(Na,s),ui.setSize(_o,Na,!1)),Ua.geometry=yo.geometry=i,Ua.material=t,yo.material=e,ui.setScissorTest(!0),ui.setViewport(0,0,n,s),ui.setScissor(0,0,n,s),ui.setClearColor(0,0),ui.clear(),ui.render(Or,r)},Ou=(i,t,e)=>{let n=i.getContext("2d");n.clearRect(0,0,i.width,i.height),n.drawImage(ui.domElement,0,Na-e,t,e,0,0,i.width,i.height)},xp=(i,t,e,n,s=-.3)=>{Qc();let r=i.userData,a=mp,o=Math.tan(a.fov*nn/360);a.aspect=e/n,As.position.set(0,0,0),As.scale.set(1,1,1),As.rotation.set(0,s,0);let c,l;if(t==="h"){let h=Math.min(r.hi,r.ky+r.kr*2.9),u=r.ky-r.kr*1.55;l=Math.max(h-u,r.kr*2.75/a.aspect)*1.05,c=(h+u)/2}else if(t==="o"||t==="u"||t==="s"){let h=t==="o"?r.yt-.45:r.lo-.05,u=t==="o"?r.yn+.25:t==="u"?r.yt+.35:r.lo+.75;l=Math.max(u-h,t==="s"?1.1:1.5)*1.05,c=(h+u)/2}else l=Math.max(3.6,(r.hi-r.lo)*1.03,Math.min(r.br,2.8)*2/a.aspect)*1.07,c=r.lo+l/2-l*.062;jc.uniforms.uD.value=l*.0085;let f=l/2/o,d=t==="h"?r.kz:0;a.position.set(0,c+(t==="h"?l*.04:f*.07),f+d),a.lookAt(0,c,d),a.updateProjectionMatrix(),gp(i,Fa,jc,e,n,a)},m_=new Map,g_=(i,t="h",e=256,n=-.3)=>{let s=Vu(i)||wo("m");return up(m_,s+t+e+"_"+n,()=>Gu(s).then(r=>{let a=Math.max(32,Math.min(1024,e|0)),o=document.createElement("canvas"),c=a<=512?2:1;o.width=o.height=a,xp(r,t,a*c,a*c,n),o.getContext("2d").imageSmoothingQuality="high",Ou(o,a*c,a*c);let l=o.toDataURL("image/webp",.9);return l.startsWith("data:image/webp")?l:o.toDataURL("image/png")}),160)},x_=`.fg-w{--a:var(--ac,#ff2f9a);display:flex;flex-direction:column;height:100%;min-height:540px;color:#fff;font:600 14px Figtree,system-ui,sans-serif;background:#0c0816;overflow:hidden;user-select:none;-webkit-user-select:none;text-align:left}
.fg-w *{box-sizing:border-box}.fg-w button{all:unset;box-sizing:border-box;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;border-radius:0}
.fg-w button:focus-visible{outline:2px solid #fff;outline-offset:-2px}
.fg-v{position:relative;flex:1 1 0;min-height:190px;background:radial-gradient(60% 40% at 50% 96%,color-mix(in srgb,var(--a),#0000 66%),#0000),#120b20;touch-action:pan-y;cursor:grab}
.fg-v canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fg-n{position:absolute;left:10px;right:58px;top:8px;font:400 23px/1.05 "Lilita One",Figtree,sans-serif;text-shadow:0 2px 0 #000,0 0 6px #000;pointer-events:none;overflow-wrap:anywhere}
.fg-w .fg-u{position:absolute;right:8px;top:8px;width:44px;height:44px;display:grid;place-content:center;background:#1c1430;border:2px solid #ffffff2e}.fg-u[disabled]{opacity:.3}
.fg-t{display:flex;overflow-x:auto;flex:none;scrollbar-width:none;border-top:2px solid #ffffff1c;border-bottom:2px solid #ffffff1c;background:#120b20;scroll-behavior:smooth}.fg-t::-webkit-scrollbar{display:none}
.fg-w .fg-t button{flex:1 0 auto;text-align:center;font-size:13px;padding:0 4px;height:44px;line-height:44px;color:#b8aecb;white-space:nowrap}.fg-w .fg-t [aria-selected=true]{background:var(--a);color:#12081a;font-weight:800}
.fg-j{display:flex;gap:6px;flex:none;overflow-x:auto;scrollbar-width:none;padding:8px 10px 0;background:#0f0a1b}.fg-j:empty{display:none}.fg-j::-webkit-scrollbar{display:none}
.fg-w .fg-j button{flex:1 0 auto;height:40px;padding:0 11px;display:grid;place-items:center;background:#1a1230;border:2px solid #ffffff1f;color:#cfc6e0;font-size:13.5px;white-space:nowrap}.fg-w .fg-j [aria-selected=true]{border-color:var(--a);color:#fff;background:color-mix(in srgb,var(--a),#1a1230 74%)}
.fg-p{flex:none;height:clamp(196px,36vh,310px);overflow-y:auto;overscroll-behavior:contain;padding:10px;background:#0f0a1b;scrollbar-width:thin;scrollbar-color:#4a3a66 #0000}
.fg-h{display:flex;justify-content:space-between;margin:2px 0 6px;font-size:14px;color:#cfc6e0}.fg-h b{color:#fff}
.fg-g{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px}
.fg-w .fg-k{position:relative;background:#1a1230;border:2px solid #ffffff1f;height:122px;display:flex;flex-direction:column;overflow:hidden}.fg-k canvas{width:100%;height:88px;flex:none;object-fit:contain}.fg-k span{flex:1;display:grid;place-items:center;font-size:12.5px;line-height:1.05;text-align:center;padding:0 3px 3px;overflow-wrap:anywhere;hyphens:auto}
.fg-w .fg-k[aria-pressed=true]{border-color:var(--a);background:color-mix(in srgb,var(--a),#1a1230 74%);box-shadow:inset 0 0 0 1px var(--a)}
.fg-c{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-bottom:14px}.fg-c.fg-8{grid-template-columns:repeat(8,1fr);gap:5px}.fg-w .fg-c button{height:42px;border:2px solid #ffffff2e}.fg-w .fg-c [aria-pressed=true]{border-color:#fff;box-shadow:0 0 0 2px var(--a)}
.fg-s{margin-bottom:9px;display:block}.fg-s div{display:flex;justify-content:space-between;font-size:11.5px;color:#a99fbe}.fg-s .fg-h{margin:0;font-size:14px}
.fg-s input{-webkit-appearance:none;appearance:none;width:100%;height:34px;margin:0;padding:0;border:0;background:none;touch-action:pan-y;display:block}
.fg-s input::-webkit-slider-runnable-track{height:10px;background:linear-gradient(90deg,var(--a) var(--f),#2a2042 var(--f));border:1px solid #ffffff2e}.fg-s input::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:30px;margin-top:-11px;background:#fff;border:3px solid #0c0816;box-shadow:0 0 0 2px var(--a);border-radius:0}
.fg-s input::-moz-range-track{height:10px;background:linear-gradient(90deg,var(--a) var(--f),#2a2042 var(--f))}.fg-s input::-moz-range-thumb{width:20px;height:26px;background:#fff;border:3px solid #0c0816;border-radius:0}
.fg-b{flex:none;display:grid;grid-template-columns:1fr 1.25fr 1.25fr;gap:6px;padding:8px 10px calc(8px + env(safe-area-inset-bottom));background:#120b20;border-top:2px solid #ffffff1c}.fg-w .fg-b button{height:50px;display:flex;gap:8px;align-items:center;justify-content:center;background:#231940;border:2px solid #ffffff2e;font-weight:800;font-size:16px}.fg-w .fg-b .fg-ok{background:var(--a);color:#12081a;border-color:#ffffff66}
.fg-w button:active{transform:translateY(2px)}`,v_={kf:"Schlicht",au:"Schlicht",bu:"Keine",na:"Schlicht",mo:"Schlicht",oh:"Schlicht",kp:"Schlicht",ob:"Schlicht",un:"Schlicht",om:"Einfarbig",um:"Einfarbig"},__=Bu.map((i,t)=>t===9?"radial-gradient(circle at 30% 35%,#d98a10 18%,#0000 20%),radial-gradient(circle at 72% 70%,#d98a10 15%,#0000 17%),#ffc93c":t===10?"repeating-linear-gradient(115deg,#8a5530 0 4px,#5e371c 4px 7px)":t===11?"linear-gradient(135deg,#ffe9a0,#c97a00 55%,#ffd76a)":t===12?"conic-gradient(from 40deg,#a3aab8,#6f7686,#8d94a3,#5f6676,#a3aab8)":t===13?"radial-gradient(circle at 25% 30%,#17141d 24%,#0000 26%),radial-gradient(circle at 78% 72%,#17141d 22%,#0000 24%),#f4efe8":t===15?"radial-gradient(circle at 65% 35%,#6d8a4f 28%,#0000 30%),#9db58c":i[1]);function y_(i,t,e=()=>{}){if(!document.getElementById("fg-css")){let R=document.createElement("style");R.id="fg-css",R.textContent=x_,document.head.append(R)}let n=Ji(t);n||(t=wo("m"),n=Ji(t));let s=t,r=t,a=0,o=0,c=!1,l=[],f=0;i.innerHTML='<div class="fg-w"><div class="fg-v"><canvas></canvas><div class="fg-n" aria-live="polite"></div><button type="button" class="fg-u" aria-label="R\xFCckg\xE4ngig" disabled><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3"><path d="M9 4 3 10l6 6M3 10h11a6 6 0 0 1 0 11h-3"/></svg></button></div><div class="fg-t" role="tablist"></div><div class="fg-j" role="tablist"></div><div class="fg-p"></div><div class="fg-b"><button type="button" class="fg-zr">Zur\xFCck</button><button type="button" class="fg-zf"><svg width="22" height="22" viewBox="0 0 24 24"><path fill="none" stroke="#fff" stroke-width="2.6" d="M3 3h18v18H3z"/><path fill="#fff" d="M6.5 6.5h3.4v3.4H6.5zM14.1 14.1h3.4v3.4h-3.4zM10.3 10.3h3.4v3.4h-3.4z"/></svg>Zufall</button><button type="button" class="fg-ok">Fertig</button></div></div>';let d=R=>i.querySelector(R),h=d(".fg-v canvas"),u=d(".fg-n"),v=d(".fg-p"),y=d(".fg-t"),m=d(".fg-j"),p=d(".fg-u");Qc();let I=Wu(),T=Xu(I),b=new ni(24,1,.1,60),F=new Bn,z=pp(F,I),M=null,D=null,C=-.35,E=0,k=0,j=0,Z=0,it=0,wt=0,ot=0,Dt=performance.now(),tt=null,Wt=0,ce=(R,w)=>{D&&D!==R&&D.dispose(),D=w?R:null,M=R},me=0,Pe=0,Ge=()=>{me=0,c||ce(bo(n,{h:.125}),!0)},yt=()=>{clearTimeout(Pe),Pe=setTimeout(async()=>{let R=r,w=await Gu(R);!c&&R===r&&ce(w,!1)},170)},Lt=()=>{let R=Mo(n);R!==r&&(r=R,u.textContent=Fu(R),me||(me=requestAnimationFrame(Ge)),yt(),e(R,"aendern"))},It=()=>{l[l.length-1]!==r&&(l.push(r),l.length>40&&l.shift()),p.disabled=!1},Et=null,he=(R=520)=>{try{Et=Et||new(window.AudioContext||window.webkitAudioContext),Et.resume&&Et.resume();let w=Et.currentTime,V=Et.createOscillator(),nt=Et.createGain();V.type="triangle",V.frequency.setValueAtTime(R,w),V.frequency.exponentialRampToValueAtTime(R*2.3,w+.09),V.frequency.exponentialRampToValueAtTime(R*1.1,w+.24),nt.gain.setValueAtTime(1e-4,w),nt.gain.exponentialRampToValueAtTime(.12,w+.02),nt.gain.exponentialRampToValueAtTime(1e-4,w+.27),V.connect(nt).connect(Et.destination),V.start(w),V.stop(w+.3)}catch{}},ne=(R=5.2)=>{j<=.01&&(k=R,it=-3)},Te=[],Ue=new Map,W=(R,w,V)=>{let nt={...n,[w]:V},Mt=np.has(w);(w==="hr"||w==="kp")&&(nt.hu=0),w==="bf"&&(nt.kb=Math.max(nt.kb,13),nt.ob=V===5?nt.ob:2,nt.un=0),w==="om"&&nt.ob>6&&nt.ob!==12&&nt.ob!==13&&(nt.ob=2),w==="um"&&nt.un>2&&(nt.un=0);let vt=Mt?"h":{ob:"o",om:"o",un:"u",um:"u",sc:"s",bf:V===5?"u":"o"}[w]||"b",fe=w==="ex"&&V&2160||w==="bf"&&V===4;Te.push(()=>{let At=Mo(nt)+vt,Xt=Ue.get(At);if(!Xt){let Le=bo(nt,{h:Mt?.115:.15,kopf:Mt});Xt=document.createElement("canvas"),Xt.width=208,Xt.height=176,xp(Le,vt,208,176,fe?-2.6:Mt?-.28:-.35),Ou(Xt,208,176),Le.dispose(),Ue.set(At,Xt),Ue.size>220&&Ue.delete(Ue.keys().next().value)}R.width=208,R.height=176,R.getContext("2d").drawImage(Xt,0,0)})},Gt=R=>{let w=R?v.scrollTop:0;Te=[],v.textContent="";for(let V of Nu[a][1][o][1]){let[,nt,Mt,vt,fe]=So.find(H=>H[0]===V),At=V==="sk",Xt=Mt==="c"||At,Le=Xt?h_[V]:nt,zt=At?__:fe;if(Mt==="s"){let H=document.createElement("label");H.className="fg-s",H.innerHTML=`<div class="fg-h"><b>${Le}</b><span></span></div><input type="range" min="0" max="20" step="1" aria-label="${Le}"><div><span>${vt[0]}</span><span>${vt[1]}</span></div>`;let Ft=H.querySelector("input"),ut=H.querySelector(".fg-h span"),bt=()=>{Ft.style.setProperty("--f",n[V]*5+"%"),ut.textContent=n[V]};Ft.value=n[V],bt();let te=!1;Ft.oninput=()=>{te||(It(),te=!0);let re=n[V];n[V]=Math.max(0,Math.min(20,+Ft.value|0)),bt(),it+=(n[V]-re)*.25,z.kick(0,(n[V]-re)*.5,.6),Lt()},Ft.onchange=()=>{te=!1},v.append(H);continue}let jt=document.createElement("div");jt.className="fg-h",jt.innerHTML=`<b>${Le}</b><span></span>`;let Re=jt.lastChild;v.append(jt);let ue=document.createElement("div");ue.className=Xt?At?"fg-c fg-8":"fg-c":"fg-g",v.append(ue);let qt=[],we=()=>{qt.forEach((H,Ft)=>H.setAttribute("aria-pressed",Mt==="x"?!!(n.ex>>Ft&1):n[V]===Ft)),qt.leer&&qt.leer.setAttribute("aria-pressed",!n.ex),Re.textContent=Mt==="x"?"mehrere m\xF6glich":vt[n[V]]},Fe=l_[V]??0,je=vt.map((H,Ft)=>Ft);if(!Xt&&Mt!=="x"&&(je.splice(Fe,1),je.unshift(Fe)),je.forEach(H=>{let Ft=vt[H],ut=document.createElement("button");if(ut.type="button",Xt)ut.style.background=zt[H],ut.setAttribute("aria-label",Ft);else{ut.className="fg-k";let bt=document.createElement("canvas"),te=document.createElement("span");te.lang="de",te.textContent=Mt!=="x"&&H===Fe&&v_[V]||Ft,ut.append(bt,te),W(bt,V,Mt==="x"?1<<H:H)}ut.onclick=()=>{It(),Mt==="x"?n.ex^=1<<H:n[V]=H,we(),ne(3.6),he(420+H*28),Lt()},qt[H]=ut,ue.append(ut)}),Mt==="x"){let H=document.createElement("button"),Ft=document.createElement("canvas"),ut=document.createElement("span");H.type="button",H.className="fg-k",ut.textContent="Nichts",H.append(Ft,ut),W(Ft,V,0),H.onclick=()=>{It(),n.ex=0,we(),Lt()},ue.prepend(H),qt.leer=H}we()}v.scrollTop=w},U=R=>{o=R,[...m.children].forEach((nt,Mt)=>nt.setAttribute("aria-selected",Mt===R)),ot=Nu[a][1][R][1].some(nt=>np.has(nt))?1:0;let V=m.children[R];V&&(m.scrollLeft=V.offsetLeft-i.clientWidth/2+V.offsetWidth/2),Gt()},st=(R,w,V)=>{let nt=document.createElement("button");return nt.type="button",nt.setAttribute("role","tab"),nt.textContent=w,nt.onclick=V,R.append(nt),nt};Nu.forEach((R,w)=>{let V=st(y,R[0],()=>{a=w,[...y.children].forEach((nt,Mt)=>nt.setAttribute("aria-selected",Mt===w)),y.scrollLeft=V.offsetLeft-i.clientWidth/2+V.offsetWidth/2,m.textContent="",R[1].length>1&&R[1].forEach((nt,Mt)=>st(m,nt[0],()=>U(Mt))),U(0)})});let et=d(".fg-v");et.onpointerdown=R=>{if(!R.target.closest("button")){tt={x:R.clientX,m:0};try{et.setPointerCapture(R.pointerId)}catch{}}},et.onpointermove=R=>{if(!tt)return;let w=R.clientX-tt.x;tt.x=R.clientX,tt.m+=Math.abs(w),C+=w*.012,E=w*.72,Wt=0},et.onpointerup=()=>{tt&&(tt.m<7&&(ne(),he(),z.kick((Math.random()-.5)*4,2,3)),tt=null,Wt=0)},et.onpointercancel=()=>tt=null,p.onclick=()=>{let R=l.pop();R&&(n=Ji(R),p.disabled=!l.length,Gt(!0),Lt())},d(".fg-zf").onclick=()=>{It(),n=Ji(lp()),Gt(!0),ne(5.6),E=9,he(330),Lt()},d(".fg-ok").onclick=()=>e(r,"fertig"),d(".fg-zr").onclick=()=>{r=s,n=Ji(s),e(s,"zurueck")};let ct=0,Q=new zi,Se=R=>{if(c)return;if(f=requestAnimationFrame(Se),!i.isConnected){ie();return}let w=Math.min(.05,(R-Dt)/1e3);if(Dt=R,document.hidden)return;let V=et.clientWidth,nt=et.clientHeight;if(!V||!nt||!M)return;let Mt=Math.min(2,devicePixelRatio||1),vt=Math.round(V*Mt),fe=Math.round(nt*Mt);(h.width!==vt||h.height!==fe)&&(h.width=vt,h.height=fe),tt||(C+=E*w,E*=Math.exp(-3.2*w),Wt+=w,Wt>2.5&&Math.abs(E)<.05&&(C+=(Math.round((C+.35)/(2*nn))*2*nn-.35+Math.sin(R/1400)*.35-C)*Math.min(1,w*1.6))),k-=17*w,j+=k*w,j<0&&(k<-1.5?(it+=-k*1.4,k=-k*.28):k=0,j=0),it+=(-Z*230-it*11)*w,Z+=it*w,Z=Math.max(-.28,Math.min(.35,Z)),wt+=(ot-wt)*Math.min(1,w*7),Qc();let At=M.userData,Xt=Math.sin(R/620)*.006;As.rotation.set(0,C,Math.sin(R/900)*.012),As.scale.set(1+Z*.5-Xt,1-Z*.75+Xt,1+Z*.5-Xt),As.position.set(0,j+At.lo*(1-As.scale.y),0),F.position.set(Math.sin(C)*.25,j+Z*.55,Math.cos(C)*.25),F.quaternion.setFromEuler(Q.set(0,C,0)),z.step(w);let Le=Math.tan(b.fov*nn/360),zt=V/nt,jt=Math.max(3.75,At.hi-At.lo+.1,Math.min(At.br,2.2)*2/zt)*1.17,Re=Math.min(At.hi-At.ky,At.kr*3),ue=Me(jt,Math.min(jt,Math.max(At.kr*4.6,Re+At.kr*2)*1.05),wt),qt=Me(At.lo+jt*.435,At.ky+(Re-At.kr*1.5)/2+ue*.035,wt),we=ue/2/Le;if(b.aspect=zt,b.position.set(0,qt+we*.06,we),b.lookAt(0,qt,0),b.updateProjectionMatrix(),T.uniforms.uD.value=ue*.0062,gp(M,I,T,vt,fe,b),Ou(h,vt,fe),Te.length&&R-ct>30&&!tt){let Fe=performance.now();do Te.shift()();while(Te.length&&performance.now()-Fe<9);ct=performance.now()}};function ie(){if(!c&&(c=!0,cancelAnimationFrame(f),cancelAnimationFrame(me),clearTimeout(Pe),Te=[],Ue.clear(),D&&D.dispose(),I.dispose(),T.dispose(),Et))try{Et.close()}catch{}}return u.textContent=Fu(r),y.children[0].onclick(),Ge(),yt(),f=requestAnimationFrame(Se),{stop:ie,code:()=>r}}var M_={wackel:(i,t)=>{Qc(),Fa.userData.u.uW.value.set(...i),Fa.userData.u.uX.value.set(...t)},bau:(i,t)=>t?bo(Ji(i),t):hp(Ji(i)),enc:Mo,dec:Ji,F:So};window.FIGUR=qu;window.PARC=Du;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
